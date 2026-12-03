# Technical Analysis Report

**Campus Data Orchestrator — prototype comparisons behind the main technology decisions**

| | |
| --- | --- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Group** | Group-ASYM |
| **Author** | **Arda Çelik** (241101065) |
| **Reviewer of §4 (Fastify vs. Express)** | Ahmet Sefa Efendioğlu (241101066), author of that prototype |
| **Version / Date** | **1.1, 1 December 2026** (5 December closure, Sprint 4). Version 1.0: 30 November 2026, PR #76 |
| **Code basis** | `dev` @ `5d1d47a` (30 Nov 2026) |
| **Related documents** | Design Document v1.8 §4 (design decisions), SAD v1.2 (Design Decisions section refers to this report), Requirements v1.3 (Constraints section, FR/NFR), QA Plan v1.10 §2, Test Results Report v1.6 §2.4, `docs/_sections/dec5-arda-constraints.md` |

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
| --- | --- | --- | --- | --- |
| 1.0 | 30.11.2026 | All | First version: the two prototype comparisons (`comparisons/Redis-vs-memory`, `comparisons/Fastify-vs-Express`) collected in one report with code paths and commits, method, measured results and decisions; new connector-tier benchmark (Redis vs. Map latency, real-Redis sharing, NFR-03 isolation) | Arda Çelik |
| 1.1 | 01.12.2026 | Header, §4.5, §7 | References updated to the current document versions (Requirements v1.3, Design Document v1.7, SAD v1.1, QA Plan v1.9, Test Results Report v1.5); RV-08 marked as closed (Fastify README aligned in PR #84) | Arda Çelik |
| 1.1 (editorial) | 03.12.2026 | Header, §3.5, §4.5, §7 | References updated to the current document versions (Design Document v1.8, SAD v1.2, QA Plan v1.10, Test Results Report v1.6); content unchanged | Murat Can Işık |

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| --- | --- | --- |
| 1–2 Purpose, scope and common method | Arda Çelik | Written for this report |
| 3 TAR-1 Redis vs. in-memory `Map` | Arda Çelik | Prototype and comparison (15 Nov), production adapters (PR #31), connector benchmark and evidence (30 Nov) |
| 4 TAR-2 Fastify vs. Express | Ahmet Sefa Efendioğlu (prototype, comparison, review of this section); Arda Çelik (summary, results check) | Prototype `comparisons/Fastify-vs-Express` (15 Nov); NFR-01 end-to-end benchmark (22 Nov) by Ahmet Sefa Efendioğlu; gateway test run (30 Nov) by Arda Çelik |
| 5–7 Decision summary, limitations, references | Arda Çelik | Written for this report |
| Appendix A Reproduction commands | Arda Çelik | Commands of the runs in §3.5 and §4.5 |

## Table of Contents

1. [Purpose and Scope](#1-purpose-and-scope)
2. [Common Method](#2-common-method)
3. [TAR-1 Redis vs. Process In-Memory Map (tool cache)](#3-tar-1-redis-vs-process-in-memory-map-tool-cache)
4. [TAR-2 Fastify vs. Express (API gateway)](#4-tar-2-fastify-vs-express-api-gateway)
5. [Decision Summary](#5-decision-summary)
6. [Limitations and Open Items](#6-limitations-and-open-items)
7. [References](#7-references)
- [Appendix A — Reproduction Commands](#appendix-a--reproduction-commands)

---

## 1. Purpose and Scope

During Assignment 2 the team built two small prototypes to choose technologies for the two components that sit on
the critical path of every request: the **tool cache** in the connector tier and the **HTTP framework** of the API
gateway. Their results were written in two separate READMEs under `comparisons/` and summarised in Design Document §4.
This report puts both analyses in one place, adds what was measured after Assignment 2 (Redis was wired in PA3 and the
system was measured on the Compose stack), and states for every number **where it comes from**. The SAD's Design
Decisions section refers to this report instead of repeating it.

Out of scope: the other architecture decisions (MCP protocol, Gemini as LLM, Next.js rewrite, synthetic data). They
were not prototyped against alternatives; they are recorded in the SAD and in the constraints (`DC-02`, `DC-06`,
`DC-07`, `DC-09`).

## 2. Common Method

Every comparison follows the same steps: (1) the problem and the requirements it affects, (2) the alternatives,
(3) a prototype in `comparisons/`, (4) evaluation criteria, (5) results, (6) decision and accepted trade-offs.

Results are labelled by how they were obtained:

| Label | Meaning |
| --- | --- |
| **Measured** | Produced by a run of our code; the evidence file and its environment are named |
| **Demonstrated** | A functional test shows the behaviour (pass/fail), without performance numbers |
| **Published** | A number from external documentation; not reproduced by the team |
| **Qualitative** | Judgment from documentation and code structure; no number |

Environments used: the **Compose stack** (4 services on the QA owner's machine, 22 Nov 2026) and a **Linux development
environment** (Node.js 22, Redis 7.0.15 on the same host, separate from team hardware). Numbers from the two
environments are not mixed in one comparison.

---

## 3. TAR-1 Redis vs. Process In-Memory Map (tool cache)

### 3.1 Problem

Every MCP tool result is cached with a tool-specific TTL (menu 3600 s, shuttle 120 s, library 60 s, course schedule
300 s) and must stay available for 3 × TTL as the stale-if-error fallback. The MCP server has to be stateless so that
two instances can run behind the gateway, the cache must reach a ≥ 90 % hit ratio under dashboard load, and cached
calls must stay under P95 250 ms. *Where do cached tool results live?*

| Related requirement | Why it matters for the choice |
| --- | --- |
| FR-09 TTL cache | per-key expiry and 3 × TTL retention |
| FR-10 stale-if-error | fallback data must still exist right after a failure or a restart |
| NFR-01 latency | the cache lookup is part of every cached call |
| NFR-02 hit ratio ≥ 90 % | a per-instance cache multiplies misses by the number of instances |
| NFR-04 stateless instances | shared state must live outside the Node.js process |
| NFR-08 offline tests | unit tests must run without a server |

### 3.2 Alternatives

| Option | Description |
| --- | --- |
| **A — process `Map`** | each MCP server process keeps `Map<string, entry>` in memory |
| **B — Redis** (single instance) | all MCP instances share one Redis; entries are stored as JSON with `SET … PX` expiry |

A Redis Cluster was not considered (removed from scope in Project Definition §11).

### 3.3 Prototype code

| Item | Path | Commit (author, date) |
| --- | --- | --- |
| Comparison and minimal prototypes of A and B | `comparisons/Redis-vs-memory/README.md`, `in-memory-map-cache.ts`, `redis-cache.ts` | `29314f2` (Arda Çelik, 15 Nov 2026) |
| Production adapters behind one interface | `packages/connectors/src/cache/CacheStore.ts`, `InMemoryCacheStore.ts`, `RedisCacheStore.ts` | `f3ae357` (Arda Çelik, 15 Nov 2026) |
| Demonstration test (two instances + restart, fake Redis client) | `tests/connectors/redisVsMemory.demo.test.ts` | `1d9af1d` (Arda Çelik, 15 Nov 2026) |
| Real Redis client, runtime selection by `REDIS_URL` | `packages/connectors/src/cache/redisClient.ts`, `packages/connectors/src/runtime.ts` | `7d52000`, `3786afb` (Arda Çelik, 20 Nov 2026; PR #30, PR #31) |
| Connector-tier evidence script (real Redis) | `packages/connectors/scripts/connector-evidence.mjs` | `3786afb` (PR #31) |
| Connector benchmark (B-1 – B-3) | `packages/connectors/scripts/connector-benchmark.mjs` | added with this report (branch `docs/dec5-arda-closure`) |

### 3.4 Evaluation criteria and method

| Criterion | Method | Label |
| --- | --- | --- |
| Sharing between instances, survival of restarts | Two executors / runtimes on the same store; instance restarted while the upstream fails | Demonstrated (15 Nov, fake client) and Measured (30 Nov, real Redis, B-2) |
| Cost per lookup | `performance.now()` around 5,000 sequential calls after 500 warm-up calls: raw `CacheStore.get()` and full tool handler served as `CACHE_HIT` | Measured (B-1) |
| Hit ratio and cached latency under load | 20 concurrent authenticated users × 25 requests through gateway → MCP → Redis | Measured (Compose, 22 Nov) |
| Fault isolation with the shared cache | p95 of healthy tools with and without a hanging cafeteria upstream, equal paced load, 3 rounds × 10 s | Measured (B-3) |
| Expiry, memory bound, infrastructure, reuse | Documentation and code | Qualitative |

### 3.5 Results

**Measured and demonstrated results**

| # | Result | Value | Environment / evidence |
| --- | --- | --- | --- |
| R1 | Two instances, same query (A) | instance 2 also `LIVE`; **2** upstream calls | Linux dev env, real Redis 7.0.15, 30 Nov — `evidence/connectors/connector-benchmark.txt` B-2 (same result with the fake client on 15 Nov, test re-run 30 Nov: 2/2 passed) |
| R2 | Two instances, same query (B) | instance 2 `CACHE_HIT`; **1** upstream call | same |
| R3 | Instance restarted, upstream down, entry expired but retained (A) | `ERROR` — fallback lost | same |
| R4 | Same situation (B) | `STALE`, `isStale: true`, original timestamp | same; in Compose: AT-03 step 7 PASS (`evidence/AT-03/network-and-logs.txt`) |
| R5 | `CacheStore.get()` p95 / p99 | Map **0.005 / 0.006 ms**; Redis **0.071 / 0.131 ms** | B-1a, 5,000 samples |
| R6 | Tool handler as `CACHE_HIT`, p95 / p99 | Map **0.005 / 0.013 ms**; Redis **0.096 / 0.131 ms** | B-1b, 5,000 samples |
| R7 | Extra cost of Redis at p95 on the handler path | **+0.090 ms** = 0.04 % of the 250 ms NFR-01 budget | B-1 |
| R8 | Hit ratio, dashboard pattern simulated at the connector tier | **98.7 %** (3,554 / 3,600), handler p95 0.16 ms | Linux dev env, real Redis, 20 Nov — `evidence/connectors/connector-tier-real-redis.txt` A-09 |
| R9 | Hit ratio and cached latency end to end (gateway → MCP → Redis), 500-request burst | **99.4 %** (497 hits, 3 live); cached **p95 44.41 ms** | Compose stack, 22 Nov — `evidence/deployment/nfr-e2e-latency-cache-benchmark.txt` (TRR v1.6 §2.4) |
| R10 | Healthy tools' p95 with a hanging cafeteria upstream (D_cascade) | baseline 1.085 ms, fault 1.101 ms → **1.4 %** (target ≤ 10 %); round-to-round spread larger than the difference | B-3, 3 rounds × 10 s, 20 + 5 callers |

**Qualitative results** (unchanged from the Assignment 2 comparison)

| Criterion | A — `Map` | B — Redis |
| --- | --- | --- |
| Expiry | hand-written lazy cleanup | native per-key expiry (`PX` = 3 × TTL) |
| Memory | grows inside the Node.js heap | separate process with its own limit |
| Infrastructure | none | one more container (accepted, NFR-09 still one command) |
| Reuse | none | gateway already needs Redis for rate-limit counters (FR-08) |
| Offline tests | trivial | kept possible by `InMemoryCacheStore` behind the same interface |

**Interpretation.** Redis is about 10–20 times slower per lookup than a `Map` (R5, R6), but in absolute terms the
difference is below 0.1 ms, while the end-to-end cached p95 is 44.41 ms and the budget is 250 ms (R7, R9). The cost is
therefore negligible for NFR-01. What decides the question is behaviour, not speed: with a `Map` every instance calls
the upstream itself (R1) and the stale fallback disappears with a restart (R3), which breaks NFR-04 and FR-10 exactly in
the situation they are written for. The benchmark also showed one weakness that applies to both options: parallel
misses for the same key are not combined (review finding RV-11).

### 3.6 Decision

**Selected: Redis 7, single instance, as the production cache. Kept: `InMemoryCacheStore` behind the same
`CacheStore` interface** for unit tests and offline development; it is refused under `NODE_ENV=production`.

Accepted trade-offs: one more container and one network hop; a Redis outage must not break tool calls — handled by a
200 ms per-operation timeout and by treating read errors as misses and skipping failed writes (`TK-02`).

Status compared with the Assignment 2 README (`comparisons/Redis-vs-memory/README.md` §6): the Redis client,
container and bootstrap are **implemented** (client and bootstrap in PR #30 and #31, `redis` service in `compose.yaml` since commit `3079d4e`), and the latency comparison is
**measured** (R5–R7). The README is kept as the Assignment 2 record; this report holds the current state.

### 3.7 Related IDs

| Type | IDs |
| --- | --- |
| Requirements | FR-09, FR-10, FR-11, NFR-01, NFR-02, NFR-03, NFR-04, NFR-08 |
| Components | `CacheStore`, `RedisCacheStore`, `InMemoryCacheStore`, `createCacheStoreFromEnv[Sync]` (`packages/connectors/src/cache/`), `ResilientConnectorExecutor`, Compose service `redis` |
| Tests / evidence | TC-06, AT-03 (AC-03.7), `redisVsMemory.demo.test.ts`, `redisIntegration.test.ts`, `connector-tier-real-redis.txt`, `connector-benchmark.txt`, `nfr-e2e-latency-cache-benchmark.txt` |
| Constraints / risks | DC-04, TK-02, OP-02, OP-03, LG-03; R-2 (outage), R-8 (unfamiliar technology) |

---

## 4. TAR-2 Fastify vs. Express (API gateway)

*Prototype and comparison by Ahmet Sefa Efendioğlu (`comparisons/Fastify-vs-Express`, 15 Nov 2026); this section
summarises it and adds the results available after PA3. Reviewed by Ahmet Sefa Efendioğlu.*

### 4.1 Problem

The gateway handles every browser request: it removes spoofed identity headers, verifies the JWT, deletes the raw
token, applies the sliding-window rate limit and forwards to the MCP server or the agent stream. Its overhead counts
against the same P95 250 ms budget, and its security logic must be easy to test without network ports.

| Related requirement | Why it matters for the choice |
| --- | --- |
| FR-07 token termination | hook order: verify and strip the token before any handler runs |
| FR-08 rate limiting | async store calls (Redis) inside the request lifecycle |
| FR-19 error contract | one error format for all failures, including async ones |
| NFR-01 latency | framework overhead on every request |
| NFR-05 token isolation | invalid payloads and headers rejected at the perimeter |
| NFR-08 offline tests | security tests without binding ports |

### 4.2 Alternatives

| Option | Version considered |
| --- | --- |
| **Fastify** | 4.28 (installed: 4.29.1) |
| **Express** | 4.19 |

### 4.3 Prototype code

| Item | Path | Commit (author, date) |
| --- | --- | --- |
| Comparison | `comparisons/Fastify-vs-Express/README.md` | `70fa622` (Ahmet Sefa Efendioğlu, 15 Nov 2026) |
| Fastify sample: `preHandler` token termination, schema-validated route, `app.inject()` | `comparisons/Fastify-vs-Express/fastify-gateway-sample.ts` | `70fa622` |
| Express counterpart: manual validation, `try / next(err)` | `comparisons/Fastify-vs-Express/express-gateway-sample.ts` | `70fa622` |
| Production gateway built on the decision | `apps/api-gateway/src/` (`buildGateway`, `authenticateAndTerminateToken`, `createRateLimiterMiddleware`) | PR #22 and later |

The Express sample is a structural illustration with mock request/response types; it does not import Express and
cannot be run or benchmarked. The comparison is therefore about structure and test style, not a head-to-head run.

### 4.4 Evaluation criteria and method

| Criterion | Method | Label |
| --- | --- | --- |
| Framework overhead | Fastify's published benchmark; project-level latency of the chosen framework measured end to end | Published + Measured (Fastify only) |
| Schema validation, hook lifecycle, async errors, TypeScript typing | Code structure of the two samples and framework documentation | Qualitative |
| Testability without sockets | Run of the gateway test suite, which uses `app.inject()` | Measured |

### 4.5 Results

| # | Result | Value | Source |
| --- | --- | --- | --- |
| G1 | Published framework throughput | Fastify **77,193 req/s**, Express **14,200 req/s** (autocannon `-c 100 -d 40 -p 10`, "hello world") | **Published**: Fastify benchmark table, as cited in Design Document §4.2. Not reproduced by the team; measured with Fastify 5, not with our 4.x version |
| G2 | End-to-end cached latency through the Fastify gateway (gateway → MCP → Redis), 20 users × 25 requests | **p95 44.41 ms**, 574.8 req/s, 0 errors | **Measured**, Compose stack, 22 Nov (TRR v1.6 §2.4). Includes MCP and Redis; it shows that the framework leaves the NFR-01 budget mostly unused, not how Express would perform |
| G3 | Gateway tests run with `app.inject()` (no ports) | **25 tests in 5 files passed**, whole run 1.95 s; each TC-07 case 2–23 ms | **Measured**, Linux dev env, `npx vitest run apps/api-gateway`, 30 Nov |
| G4 | Schema validation, hook lifecycle, async error handling, typed requests | Fastify: built in; Express 4: extra middleware, `try / next(err)` wrappers, untyped request mutation | **Qualitative** (`comparisons/Fastify-vs-Express/README.md` §2) |

**Interpretation.** The decision rests mainly on structure (G4) and testability (G3): token termination is a
`preHandler` hook that always runs before the route, and every security case of TC-07 is tested in-process. The
throughput advantage (G1) is real in published benchmarks, but our own measurement (G2) only shows that the gateway
is far from the latency limit; we did not measure Express. The throughput range originally in the comparison README (≈ 65–75 k
vs. 25–30 k req/s) had no source and differed from G1; it was recorded as review finding RV-08 and has been aligned
with G1 in the README (§5 there, PR #84, 1 Dec 2026).

### 4.6 Decision

**Selected: Fastify 4 for `apps/api-gateway`. Rejected: Express 4.** Accepted trade-off: Fastify's plugin and hook
model is less widely known than Express middleware, so the gateway code follows the sample's pattern (one global
`preHandler` chain: token termination, then rate limit) to keep the hook order easy to review.

### 4.7 Related IDs

| Type | IDs |
| --- | --- |
| Requirements | FR-07, FR-08, FR-15, FR-17, FR-19, NFR-01, NFR-05, NFR-08 |
| Components | `buildGateway`, `authenticateAndTerminateToken`, `createRateLimiterMiddleware`, `forwardToolQuery`, `handleChatStream` (`apps/api-gateway/src/`) |
| Tests / evidence | TC-07 (`jwtAuth.test.ts`), `queryProxy.test.ts`, `rateLimiter.test.ts`, `nfr-e2e-latency-cache-benchmark.txt` |
| Constraints / risks | DC-03, OP-04; RV-15 (Fastify 4 out of support) |

---

## 5. Decision Summary

| Decision | Selected | Rejected | Deciding evidence | Status |
| --- | --- | --- | --- | --- |
| **TAR-1** Tool cache | Redis 7, single instance (`RedisCacheStore`); `InMemoryCacheStore` for offline tests | Process `Map` as production cache | R1–R4 (sharing, restart), R7 (+0.09 ms only), R9 (99.4 %, p95 44.41 ms) | Implemented (PR #30, #31); measured |
| **TAR-2** Gateway framework | Fastify 4 | Express 4 | G3, G4 (hooks, validation, in-process tests); G2 shows the latency budget is kept | Implemented (PR #22 and later); framework overhead not compared by our own run |

## 6. Limitations and Open Items

| Item | Effect | Follow-up |
| --- | --- | --- |
| B-1 and B-3 ran in one Node.js process with Redis on the same host; no Docker network hop | Absolute numbers are lower than in Compose | G2 / R9 give the Compose values |
| R9 / G2 are a 500-request burst, not the 5-minute (NFR-01) and 30-minute (NFR-02) runs | Requirement wording not fully met | RV-12 (not selected for the demo) |
| D_cascade (R10) measured at the connector tier only | End-to-end isolation through gateway and MCP HTTP not measured | Stays "not measured" end to end in the QA Plan |
| No head-to-head Fastify vs. Express measurement | G1 is published, not ours | Would need a runnable Express sample |
| The TAR-2 criteria did not include support status. Fastify 4 has been out of support since 30 Jun 2025, and `npm audit` (1 Dec) lists gateway advisories whose fix is Fastify 5 | The decision for the framework still holds, the chosen major version does not | RV-15: migration to Fastify 5 after the demo; add "support status, known vulnerabilities, licence" to the comparison criteria |
| Parallel misses for one key are not combined | More upstream calls right after expiry under burst load | RV-11 |
| NFR-04 (two MCP instances, 100 users) not load-tested | Sharing shown functionally (R1–R2), not under load | Outside PA3 scope (traceability Matrix A) |

## 7. References

1. `comparisons/Redis-vs-memory/README.md` (Arda Çelik, 15 Nov 2026) and `comparisons/Fastify-vs-Express/README.md` (Ahmet Sefa Efendioğlu, 15 Nov 2026).
2. Design Document v1.8, §4 Design Decisions; SAD v1.2, Design Decisions.
3. Test Results Report v1.6, §2.4; `docs/assignment3/evidence/deployment/nfr-e2e-latency-cache-benchmark.txt`.
4. `docs/assignment3/evidence/connectors/connector-tier-real-redis.txt` (20 Nov 2026) and `connector-benchmark.txt` (30 Nov 2026).
5. Requirements Document v1.3, FR-07 – FR-11, NFR-01 – NFR-05, NFR-08, Constraints section.
6. Fastify benchmarks, as cited in Design Document §4.2: <https://cdn.jsdelivr.net/npm/fastify@5.12.5/README.md>.
7. Redis documentation, `SET` with `PX`: <https://redis.io/docs/latest/commands/set/>.
8. Constraints section input: `docs/_sections/dec5-arda-constraints.md`; review findings: `docs/_sections/dec5-arda-review-prioritization.md`.

---

## Appendix A — Reproduction Commands

From the repository root, after `npm ci`:

```bash
# Build the packages the scripts import
npm run build --workspace @campus-orchestrator/shared
npm run build --workspace @campus-orchestrator/connectors

# TAR-1 demonstration test (fake Redis client, offline)
npx vitest run tests/connectors/redisVsMemory.demo.test.ts

# TAR-1 benchmark B-1 – B-3 (needs a throwaway Redis; deletes cache:* keys in the chosen database)
REDIS_URL=redis://localhost:6379/15 EVIDENCE_EXECUTOR="<who / where>" \
  node packages/connectors/scripts/connector-benchmark.mjs > connector-benchmark.txt

# TAR-2 gateway test suite (app.inject, no ports)
npx vitest run apps/api-gateway --reporter=verbose
```

The Compose measurement (R9, G2) is described in Deployment Plan §2.4 and the evidence file header.
