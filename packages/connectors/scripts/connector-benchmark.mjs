#!/usr/bin/env node
/**
 * Connector-tier benchmark for the Technical Analysis Report (TAR-1) and the NFR-03 fault-isolation
 * metric (QA Plan §2, D_cascade). Closes the "latency not measured" item of
 * comparisons/Redis-vs-memory/README.md §6.
 *
 * B-1  Cache read latency: InMemoryCacheStore (process Map) vs. RedisCacheStore (real Redis)
 *      a) raw CacheStore.get() of one populated key
 *      b) full tool handler path served as CACHE_HIT (handler → executor → cache → envelope)
 * B-2  Two MCP instances + restart, repeated with a REAL Redis (the 15 Nov demonstration used a fake client)
 * B-3  Fault isolation (NFR-03): p95 of healthy tools (library, shuttle) without and with a hanging
 *      cafeteria upstream, same paced load in both runs, real Redis, real clock
 *
 * What it does NOT measure: MCP HTTP transport, gateway, web, Docker networking. The end-to-end NFR-01 /
 * NFR-02 numbers are in docs/assignment3/evidence/deployment/nfr-e2e-latency-cache-benchmark.txt.
 *
 * Usage (from the repository root):
 *   npm run build --workspace @campus-orchestrator/shared
 *   npm run build --workspace @campus-orchestrator/connectors
 *   REDIS_URL=redis://localhost:6379/15 EVIDENCE_EXECUTOR="<who / where>" \
 *     node packages/connectors/scripts/connector-benchmark.mjs > benchmark.txt
 *
 * Optional: BENCH_SAMPLES (default 5000), BENCH_SECONDS per B-3 run (default 10), BENCH_ROUNDS (default 3),
 *           BENCH_PAUSE_MS between calls of one B-3 caller (default 10).
 * Safety: deletes `cache:*` keys in the selected Redis database before and after the run.
 * Use a throwaway Redis or a spare database index (e.g. /15).
 */

import { execSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { createClient } from 'redis';
import {
  cafeteriaCacheKey,
  createCacheStoreFromEnv,
  createCampusConnectors,
  createConnectorToolHandlers,
  DEFAULT_MOCK_SEED,
  FaultInjectingConnector,
  InMemoryCacheStore,
  loadConnectorConfig,
  RecordingEventSink,
  redactRedisUrl,
  ResilientConnectorExecutor,
  silentEventSink,
  systemClock,
} from '@campus-orchestrator/connectors';

const REDIS_URL = process.env.REDIS_URL?.trim();
if (!REDIS_URL) {
  console.error('REDIS_URL is required (use a throwaway Redis, e.g. redis://localhost:6379/15).');
  process.exit(2);
}
const SAMPLES = Number(process.env.BENCH_SAMPLES ?? 5000);
const WARMUP = Math.max(100, Math.round(SAMPLES / 10));
const SECONDS = Number(process.env.BENCH_SECONDS ?? 10);
const ROUNDS = Number(process.env.BENCH_ROUNDS ?? 3);
const CONCURRENCY = 20;
const PAUSE_MS = Number(process.env.BENCH_PAUSE_MS ?? 10);

const out = (line = '') => process.stdout.write(`${line}\n`);
const guest = { role: 'GUEST' };
const config = loadConnectorConfig({ CONNECTOR_MOCK_SEED: DEFAULT_MOCK_SEED });
const TOOL = { cafeteria: 'get_cafeteria_menu', shuttle: 'get_shuttle_schedule', library: 'get_library_occupancy' };

// ---------------------------------------------------------------- helpers
function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const rank = (p) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))];
  const mean = sorted.reduce((s, v) => s + v, 0) / sorted.length;
  return { n: sorted.length, min: sorted[0], p50: rank(50), p95: rank(95), p99: rank(99), max: sorted.at(-1), mean };
}
const f3 = (v) => v.toFixed(3);
const line = (s) => `n=${s.n} min=${f3(s.min)} p50=${f3(s.p50)} p95=${f3(s.p95)} p99=${f3(s.p99)} max=${f3(s.max)} mean=${f3(s.mean)} (ms)`;
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const admin = createClient({ url: REDIS_URL });
await admin.connect();
async function cleanCacheKeys() {
  const keys = [];
  for await (const batch of admin.scanIterator({ MATCH: 'cache:*', COUNT: 100 })) {
    keys.push(...(Array.isArray(batch) ? batch : [batch]));
  }
  if (keys.length > 0) await admin.del(keys);
}

const handles = [];
async function redisStore() {
  const handle = await createCacheStoreFromEnv({ REDIS_URL }, systemClock, { warn: () => {} });
  handles.push(handle);
  return handle.store;
}

function wire(store, { faultyCafeteria = false, log = null } = {}) {
  const base = createCampusConnectors(config, systemClock);
  const cafeteria = faultyCafeteria ? new FaultInjectingConnector(base.cafeteria) : base.cafeteria;
  const executor = new ResilientConnectorExecutor({
    cache: store,
    clock: systemClock,
    timeoutMs: config.upstreamTimeoutMs,
    onEvent: log?.sink ?? silentEventSink,
  });
  const handlers = createConnectorToolHandlers({
    connectors: { ...base, cafeteria },
    executor,
    ttlSeconds: config.ttlSeconds,
    clock: systemClock,
  });
  return { handlers, executor, cafeteria };
}

async function timeSequential(fn) {
  for (let i = 0; i < WARMUP; i += 1) await fn();
  const samples = [];
  for (let i = 0; i < SAMPLES; i += 1) {
    const t0 = performance.now();
    await fn();
    samples.push(performance.now() - t0);
  }
  return stats(samples);
}

// ---------------------------------------------------------------- header
let gitSha = 'unknown';
let dirty = '';
let sourceTree = 'unknown';
try {
  gitSha = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
  // Only the measured code counts; this script itself may be newer than HEAD.
  dirty =
    execSync('git status --porcelain -- packages/connectors/src', { encoding: 'utf8' }).trim() === ''
      ? ''
      : ' (packages/connectors/src has uncommitted changes)';
  // Content-addressed tree id: identical on every machine with the same connector source.
  sourceTree = execSync('git rev-parse HEAD:packages/connectors/src', { encoding: 'utf8' }).trim();
} catch {
  // not a git checkout
}
const info = await admin.info('server');
const redisVersion = /redis_version:(\S+)/.exec(info)?.[1] ?? 'unknown';
out('========================================================================');
out('Campus Data Orchestrator — Connector-tier benchmark (Map vs. real Redis, NFR-03 isolation)');
out('========================================================================');
out('SCOPE:        connector package (dist) + real Redis. NOT MCP HTTP, gateway, web or Compose.');
out(`EXECUTED_AT:  ${new Date().toISOString()}`);
out(`GIT_SHA:      ${gitSha}${dirty}`);
out(`SOURCE_TREE:  packages/connectors/src=${sourceTree}`);
out(`EXECUTOR:     ${process.env.EVIDENCE_EXECUTOR ?? 'unspecified (set EVIDENCE_EXECUTOR)'}`);
out(`ENV:          node ${process.version}; redis ${redisVersion} at ${redactRedisUrl(REDIS_URL)} (same host); ${process.platform}/${process.arch}`);
out(`DATA_MODE:    MOCK (synthetic, seed ${config.mockSeed}); real clock`);
out(`PARAMETERS:   samples=${SAMPLES} (+${WARMUP} warm-up); B-3: ${ROUNDS} rounds x ${SECONDS} s per scenario, ${CONCURRENCY} + 5 callers, ${PAUSE_MS} ms pause`);
out('TIMER:        performance.now() around each awaited call (wall time inside one Node.js process)');
out('========================================================================');
out('');

await cleanCacheKeys();

// ---------------------------------------------------------------- B-1
out('--- B-1 Cache read latency: InMemoryCacheStore vs. RedisCacheStore ---');
out('RELATED:    FR-09, NFR-01 (cache-path budget p95 < 250 ms), comparisons/Redis-vs-memory §2 "per-lookup cost"');
{
  const entry = {
    value: { probe: 'benchmark', items: Array.from({ length: 20 }, (_, i) => ({ i, name: `item-${i}` })) },
    cachedAt: new Date().toISOString(),
    freshUntil: new Date(Date.now() + 3_600_000).toISOString(),
    isSimulated: true,
  };
  const key = 'cache:bench:probe';
  const mapStore = new InMemoryCacheStore(systemClock);
  const rStore = await redisStore();
  await mapStore.set(key, entry, 3600);
  await rStore.set(key, entry, 3600);
  const rawMap = await timeSequential(() => mapStore.get(key));
  const rawRedis = await timeSequential(() => rStore.get(key));
  out(`a) CacheStore.get, Map:   ${line(rawMap)}`);
  out(`a) CacheStore.get, Redis: ${line(rawRedis)}`);

  const today = { date: '2026-11-16' };
  const viaMap = wire(new InMemoryCacheStore(systemClock));
  const viaRedis = wire(rStore);
  await viaMap.handlers[TOOL.cafeteria](today, guest); // first call LIVE, fills the cache
  await viaRedis.handlers[TOOL.cafeteria](today, guest);
  const hit = async (h) => {
    const r = await h.handlers[TOOL.cafeteria](today, guest);
    if (r.source !== 'CACHE_HIT') throw new Error(`expected CACHE_HIT, got ${r.source}`);
  };
  const handlerMap = await timeSequential(() => hit(viaMap));
  const handlerRedis = await timeSequential(() => hit(viaRedis));
  out(`b) handler CACHE_HIT, Map:   ${line(handlerMap)}`);
  out(`b) handler CACHE_HIT, Redis: ${line(handlerRedis)}`);
  out(`RESULT:     Redis adds ${f3(handlerRedis.p95 - handlerMap.p95)} ms at p95 on the handler path; ` +
    `${f3(handlerRedis.p95)} ms is ${f3((handlerRedis.p95 / 250) * 100)} % of the 250 ms NFR-01 budget`);
  await mapStore.delete(key);
  await rStore.delete(key);
}
out('');

// ---------------------------------------------------------------- B-2
out('--- B-2 Two MCP instances and a restart, Map vs. REAL Redis ---');
out('RELATED:    NFR-04 (shared state), NFR-02 (hit ratio), FR-10 (stale-if-error after restart)');
{
  const date = { date: '2026-11-16' };
  const run = async (label, makeStore) => {
    await cleanCacheKeys();
    const logA = new RecordingEventSink();
    const logB = new RecordingEventSink();
    const storeA = await makeStore();
    const storeB = await makeStore();
    const a = wire(storeA, { faultyCafeteria: true, log: logA });
    const b = wire(storeB, { faultyCafeteria: true, log: logB });
    const r1 = await a.handlers[TOOL.cafeteria](date, guest);
    const r2 = await b.handlers[TOOL.cafeteria](date, guest);
    const upstream = logA.upstreamCalls('cafeteria') + logB.upstreamCalls('cafeteria');
    // Instance A restarts (new executor, new process-local Map if any) while the upstream is down and the
    // entry has expired (simulated by rewriting freshUntil into the past; retention is still 3 x TTL).
    const key = cafeteriaCacheKey(date.date);
    const storeA2 = await makeStore(); // a restarted process gets a new store object
    const entry = await storeB.get(key);
    if (entry !== null) {
      const expired = { ...entry, freshUntil: new Date(Date.now() - 1000).toISOString() };
      await storeB.set(key, expired, config.ttlSeconds.cafeteria * 3);
    }
    const a2 = wire(storeA2, { faultyCafeteria: true });
    a2.cafeteria.failAlways('error');
    const r3 = await a2.handlers[TOOL.cafeteria](date, guest);
    out(`${label.padEnd(6)} instance A: ${r1.source}; instance B same query: ${r2.source}; upstream calls: ${upstream}; ` +
      `A restarted + upstream down: ${r3.source}${r3.isStale ? ' (isStale=true)' : ''}`);
  };
  await run('Map', async () => new InMemoryCacheStore(systemClock));
  await run('Redis', redisStore);
}
out('');

// ---------------------------------------------------------------- B-3
out('--- B-3 Fault isolation at the connector tier (NFR-03, QA Plan D_cascade) ---');
out('RELATED:    NFR-03 (healthy tools p95 must not grow by more than 10 %), FR-10, FR-11');
out('METHOD:     Same offered load in both scenarios: 20 callers loop over get_library_occupancy(ALL) and');
out('            get_shuttle_schedule(MAIN_RING), 5 callers loop over get_cafeteria_menu; every caller pauses');
out(`            ${PAUSE_MS} ms between calls (paced load, not CPU saturation). "baseline": all upstreams healthy.`);
out('            "fault": the cafeteria upstream hangs (blackhole) and no menu is cached, so the first calls wait');
out('            for the 800 ms cutoff and the circuit then opens. Only library/shuttle calls are measured.');
out('            D_cascade = (p95_fault - p95_baseline) / p95_baseline x 100 % (QA Plan §2, NFR-03).');
{
  const pause = () => new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
  const runScenario = async (withFault) => {
    await cleanCacheKeys();
    const store = await redisStore();
    const log = new RecordingEventSink();
    const w = wire(store, { faultyCafeteria: true, log });
    if (withFault) w.cafeteria.failAlways('hang');
    const healthy = [];
    const cafeteriaOutcomes = {};
    const deadline = performance.now() + SECONDS * 1000;
    const healthyWorker = async (i) => {
      let n = i;
      while (performance.now() < deadline) {
        const useLibrary = n % 2 === 0;
        n += 1;
        const t0 = performance.now();
        const r = useLibrary
          ? await w.handlers[TOOL.library]({ floor: 'ALL' }, guest)
          : await w.handlers[TOOL.shuttle]({ route: 'MAIN_RING' }, guest);
        healthy.push(performance.now() - t0);
        if (r.isError) throw new Error(`healthy tool failed: ${r.message}`);
        await pause();
      }
    };
    const cafeteriaWorker = async () => {
      while (performance.now() < deadline) {
        const r = await w.handlers[TOOL.cafeteria]({ date: '2026-11-16' }, guest);
        cafeteriaOutcomes[r.source] = (cafeteriaOutcomes[r.source] ?? 0) + 1;
        await pause();
      }
    };
    const workers = Array.from({ length: CONCURRENCY }, (_, i) => healthyWorker(i));
    for (let i = 0; i < 5; i += 1) workers.push(cafeteriaWorker());
    await Promise.all(workers);
    return {
      s: stats(healthy),
      cafeteriaOutcomes,
      states: ['library', 'shuttle', 'cafeteria'].map((c) => `${c}=${w.executor.circuitSnapshot(c).state}`).join(' '),
    };
  };
  const base = [];
  const fault = [];
  for (let round = 1; round <= ROUNDS; round += 1) {
    const b = await runScenario(false);
    const f = await runScenario(true);
    base.push(b.s.p95);
    fault.push(f.s.p95);
    out(`round ${round} baseline: ${line(b.s)}; circuits ${b.states}`);
    out(`round ${round} baseline cafeteria outcomes ${JSON.stringify(b.cafeteriaOutcomes)}`);
    out(`round ${round} fault:    ${line(f.s)}; circuits ${f.states}; cafeteria outcomes ${JSON.stringify(f.cafeteriaOutcomes)}`);
  }
  const pb = median(base);
  const pf = median(fault);
  const dCascade = ((pf - pb) / pb) * 100;
  out(`RESULT:     median p95 baseline=${f3(pb)} ms, fault=${f3(pf)} ms, D_cascade=${dCascade.toFixed(1)} % ` +
    `(absolute difference ${f3(pf - pb)} ms); target <= 10 %`);
  out(`STATUS:     ${dCascade <= 10 ? 'PASS' : 'FAIL'} (connector tier only; the end-to-end D_cascade through gateway and MCP HTTP is not measured)`);
}
out('');

await cleanCacheKeys();
for (const h of handles) await h.close();
await admin.quit();
