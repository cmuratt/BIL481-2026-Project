// FR-13 benchmark runner: asks each question once against POST /internal/agent/stream.
// Only an `error` event (provider failure) or a transport failure is retried, at most twice.
// Usage: node run-benchmark.mjs questions.json results.json   (MCP server on :3001)
import { readFileSync, writeFileSync } from 'node:fs';

const [questionsFile, resultsFile] = process.argv.slice(2);
const URL_ = 'http://127.0.0.1:3001/internal/agent/stream';
const HEADERS = {
  'Content-Type': 'application/json',
  'X-Authenticated-Student-Id': 'demo-student-01',
  'X-Authenticated-User-Role': 'STUDENT',
};
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ask(message) {
  const startedAt = new Date().toISOString();
  const t0 = Date.now();
  try {
    const res = await fetch(URL_, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ message }),
      signal: AbortSignal.timeout(90_000),
    });
    const text = await res.text();
    const events = text
      .split('\n\n')
      .filter((frame) => frame.startsWith('event: '))
      .map((frame) => {
        const [eventLine, dataLine] = frame.split('\n');
        return { event: eventLine.slice(7), data: JSON.parse(dataLine.slice(6)) };
      });
    const done = events.find((e) => e.event === 'done')?.data;
    const error = events.find((e) => e.event === 'error')?.data;
    return {
      startedAt,
      ms: Date.now() - t0,
      httpStatus: res.status,
      toolEvents: events.filter((e) => e.event === 'tool').map((e) => e.data),
      answer: done?.answer ?? null,
      error: error ?? (done ? null : { code: 'NO_DONE_EVENT', message: text.slice(0, 300) }),
    };
  } catch (err) {
    return { startedAt, ms: Date.now() - t0, toolEvents: [], answer: null, error: { code: 'TRANSPORT', message: String(err) } };
  }
}

const results = [];
for (const q of JSON.parse(readFileSync(questionsFile, 'utf8'))) {
  const attempts = [];
  for (let i = 0; i < 3; i += 1) {
    const attempt = await ask(q.question);
    attempts.push(attempt);
    if (attempt.answer !== null) break;
    await pause(15_000);
  }
  results.push({ ...q, attempts });
  writeFileSync(resultsFile, `${JSON.stringify(results, null, 2)}\n`, 'utf8');
  const last = attempts.at(-1);
  console.log(`\n#${q.id} [${q.lang}] attempts=${attempts.length} ${last.ms} ms`);
  console.log(`tools: ${last.toolEvents.map((t) => `${t.toolName}(${t.status})`).join(', ') || 'none'}`);
  console.log(last.answer ?? `ERROR ${JSON.stringify(last.error)}`);
  await pause(8_000);
}
