# Technology Comparison: Fastify vs. Express for API Gateway Tier

| Field | Detail |
| :--- | :--- |
| **Author & Evaluator** | **Ahmet Sefa Efendioğlu** (241101066) — `@Sefa-Efendioglu` |
| **Target Tier** | Tier 2: API Gateway & Security Perimeter (`apps/api-gateway`) |
| **Linked Requirements** | FR-07 (Token Termination), FR-08 (Rate Limiting), NFR-01 (P95 Latency < 250 ms) |
| **Decision Outcome** | **Selected: Fastify v4** (Rejected: Express v4) |

---

## 1. Context & Architectural Problem

The **API Gateway** sits directly on the critical path of every client request (both Direct Dashboard lookups and Conversational AI Agent turns). Every request must undergo:
1. Header sanitization (stripping spoofed `X-Authenticated-*` headers).
2. Cryptographic JWT signature and expiry verification.
3. Atomic sliding-window rate limit verification.
4. Request payload validation and serialization before forwarding to the MCP Server.

Because **NFR-01** mandates that cached tool calls complete within a 95th percentile (P95) latency of **under 250 ms** across 20 concurrent users, the HTTP framework overhead at the gateway layer must be minimal.

---

## 2. Side-by-Side Technical Evaluation Matrix

| Evaluation Criterion | Fastify (v4.x) — **Selected** | Express (v4.x) — **Alternative** | Impact on Campus Data Orchestrator |
| :--- | :--- | :--- | :--- |
| **Request Throughput (Published)** | `77,193 req/sec` *(published Fastify 5 benchmark, `autocannon -c 100 -d 40 -p 10`, "hello world")* | `14,200 req/sec` *(same published benchmark table)* | Published benchmark shows `~5.4×` higher raw throughput and lower event-loop overhead. *(Source: [Fastify README](https://cdn.jsdelivr.net/npm/fastify@5.12.5/README.md); not reproduced head-to-head by the team; aligned with `Design_Document.md §4.2` and `Technical_Analysis_Report.md §4.5 G1` per `RV-08`.)* |
| **JSON Serialization** | `fast-json-stringify` (2–3x faster than `JSON.stringify`) | Standard `JSON.stringify` | Accelerates serialization of MCP JSON-RPC envelopes and telemetry badges. |
| **Input Schema Validation** | Built-in **Ajv** compiler out of the box | None (Requires external middleware + boilerplate) | Automatically rejects malformed login or query payloads before reaching handler logic. |
| **TypeScript Integration** | First-class generic route typing (`FastifyRequest<{ Body: T }>`) | Loose typings; requires global namespace augmentation (`req as any`) | Eliminates type-casting bugs when attaching `AuthenticatedRequestContext`. |
| **Lifecycle & Hooks** | Structured lifecycle (`onRequest`, `preValidation`, `preHandler`, `onSend`) | Linear, untyped `next()` callback middleware chain | Enables deterministic separation between Token Termination (`preHandler`) and proxying. |
| **Async / Promise Support** | Native `async/await` error catching | Requires `express-async-errors` wrapper in v4 to prevent unhandled rejections | Prevents server crashes if an async Redis rate-limit check rejects. |
| **Testing Utilities** | Built-in `app.inject()` (lightweight, zero-socket HTTP injection) | Requires spinning up ephemeral TCP sockets via `supertest` | Allows gateway security unit tests (`TC-07`) to execute in `< 50 ms` in CI. |

---

## 3. Code Comparison Snippets

### 3.1 Fastify Implementation (`fastify-gateway-sample.ts`)
Fastify natively compiles JSON schemas into high-speed validators and provides strongly typed lifecycle hooks and zero-socket test injection (`app.inject`).

### 3.2 Express Implementation (`express-gateway-sample.ts`)
Express requires manual status/type validation inside handlers (or third-party middleware wrappers), untyped request mutations, and manual `try/catch/next(err)` error forwarding for asynchronous security hooks.

---

## 4. Final Decision Justification

**Fastify** was selected over **Express** for the API Gateway tier because:
1. **Performance Margin (NFR-01):** Low serialization and routing latency preserves the 250 ms P95 budget for downstream Redis and MCP tool lookups.
2. **Security by Default (FR-07):** Native Ajv schema validation strips unknown properties and rejects invalid payloads at the perimeter before execution reaches business handlers.
3. **Zero-Socket Testability (NFR-08):** Fastify's built-in `.inject()` method allows our security test suite (`apps/api-gateway/tests/jwtAuth.test.ts`) to simulate tampered tokens, expired JWTs, and spoofed headers without binding network ports.

---

## 5. Post-PA3 Closure Notes (`RV-08`, `RV-15`, 1 Dec 2026)

- **Throughput Alignment (`RV-08`):** The original Assignment 2 rough throughput range (`≈ 65–75 k` vs. `25–30 k req/sec`) lacked a source citation and differed from `Design_Document.md §4.2`; Section 2 above is now aligned with the cited Fastify benchmark (`77,193` vs. `14,200 req/sec`, published for Fastify 5) and [`docs/Technical_Analysis_Report.md`](../../docs/Technical_Analysis_Report.md) §4.5 (`G1`–`G4`), which also records our measured Compose end-to-end cached latency (`p95 = 44.41 ms`, `574.8 req/s`, `0` errors) and in-process `app.inject()` gateway tests (`25/25` passed).
- **Support Lifecycle & Security Follow-up (`RV-15`):** Fastify 4 reached end-of-life on 30 June 2025, and `npm audit --omit=dev` (1 Dec 2026) flagged Fastify 4 advisories resolved in Fastify 5. While the framework choice (Fastify over Express) still holds, upgrading `apps/api-gateway` to Fastify 5 is recorded as the first post-demo hardening item (`docs/_sections/dec5-arda-review-prioritization.md`, `RV-15`).

