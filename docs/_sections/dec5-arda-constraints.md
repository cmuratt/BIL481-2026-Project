# Section: Constraints — Requirement, Design, Technical, Operational and Legal (Requirements v1.1 input)

| Field | Detail |
| :--- | :--- |
| **Author** | **Arda Çelik** (241101065) — `@ardacelik11`, Connector & Data Lead |
| **Purpose** | New "Constraints" main section for the Requirements Document v1.1 (5 December closure, Sprint 4). Summary also used in Project Definition v1.1 §4.4 |
| **Based on** | `docs/assignment3/piazza/arda-data-quality.md` §1 and §3 (v1.0, 21 Nov 2026), Requirements v1.0 §3 and §5–6, Deployment Plan v1.5 §3, `compose.yaml`, `packages/connectors/src/config.ts` |
| **Code basis** | `dev` @ `5d1d47a` (30 Nov 2026) |
| **Version / Date** | 1.0, 30 November 2026 |

> **Integration note (for Murat Can Işık, Requirements owner):** Section 1 and Section 2 are meant to be copied as
> "Requirement Constraints" and "Design Constraints" sub-sections of the new Constraints section. Section 3 can stay
> as a third sub-section ("Technical, Operational and Legal Constraints") or go to an appendix with a reference from
> the main text. IDs are new (`RC-xx`, `DC-xx`, `TK-xx`, `OP-xx`, `LG-xx`); no existing FR/NFR/TC/AT ID is changed.
> `TK-` is used instead of `TC-` because `TC-xx` already means a test case in the QA Plan.

**Definitions used here.** A *requirement constraint* is a condition the delivered system must satisfy (it narrows
*what* is acceptable). A *design constraint* is a decision or external fact that limits *how* the system can be built.
Technical, operational and legal constraints come from the environment (third-party services, runtime, law, licences)
and are listed separately, as asked in the instructor's second Piazza announcement.

---

## 1. Requirement Constraints (RC)

| ID | Constraint | Rationale / source | Affected FR / NFR | How it is met (status on `dev` @ `5d1d47a`) |
| :--- | :--- | :--- | :--- | :--- |
| **RC-01** | Cached tool calls must answer with **P95 < 250 ms** (20 concurrent users) | Dashboard must feel instant; LLM latency is tracked separately | NFR-01 (1, 3), FR-09, FR-18 | Redis cache in front of every connector. End-to-end burst on the 4-service stack: cached p95 **44.41 ms** (TRR v1.2 §2.4). The 5-minute soak is not run |
| **RC-02** | An upstream campus call must be **cut off after 800 ms** | A slow source must not block the answer | NFR-01 (2), FR-10 | `UPSTREAM_TIMEOUT_MS` (default 800) in `ResilientConnectorExecutor`; measured ≈ 800 ms (TC-06) |
| **RC-03** | Shared cache **hit ratio ≥ 90 %** under dashboard load | Fewer upstream calls, lower latency, lower load on campus systems | NFR-02, FR-09 | Measured **99.4 %** end to end (TRR §2.4) and 98.7 % at the connector tier (`evidence/connectors/connector-tier-real-redis.txt`) |
| **RC-04** | A failing source must **not slow other tools by more than 10 %** (p95) | One campus service outage must not take the whole dashboard down | NFR-03, FR-11 | One `CircuitBreaker` per connector. Connector-tier D_cascade **1.4 %** (`evidence/connectors/connector-benchmark.txt`, B-3); end-to-end D_cascade not measured |
| **RC-05** | Data that is not fresh **must be marked**: `isStale: true` + original timestamp; fallback kept for 3 × TTL | The user must not take old data for current data | FR-10, FR-19 | `CacheEntry.cachedAt`, retention `CACHE_RETENTION_MULTIPLIER = 3`; amber stale banner in the web client; AC-03.7 PASS |
| **RC-06** | The raw JWT must **end at the gateway**; MCP server and LLM never see it | Token isolation, smallest trust boundary | FR-07, NFR-05 (3) | `authenticateAndTerminateToken` deletes `Authorization` and spoofed `X-Authenticated-*`; TC-07 PASS |
| **RC-07** | Student identity comes **only from the verified gateway header**, never from tool arguments | Prevents reading another student's timetable | FR-06, FR-07 | Tool schema has no `studentId`; gateway rejects `studentId` / `student_id` / `userId` with 400 (`queryProxy.test.ts`); MCP server not reachable around the gateway (AT-04 step 8 PASS) |
| **RC-08** | **No PII** (student ID, name, e-mail) in LLM prompts or in logs | KVKK (LG-01) and Gemini terms (LG-04) | FR-14, NFR-05 (3), FR-20 | PII scrubber in the agent; connector log has no arguments, auth data or IDs; cache keys hold a hashed ID prefix |
| **RC-09** | Secrets (API keys, JWT secret) **only from environment variables**, never committed | Repository is shared with course staff | NFR-05 (2) | `.env` is gitignored; production gateway refuses to start without `JWT_SECRET` |
| **RC-10** | Every campus answer must say that the **data are synthetic** | No official data source (DC-07); demos must not look like real campus data | FR-03 – FR-06, FR-12, FR-18 | `isSimulated: true` in every response, "Sentetik veri" label in the UI; `meta.source` is kept separate (never `MOCK`) |
| **RC-11** | **30 requests / 60 s** per identity (guest: per IP) | Protect the backend and the free LLM quota (TK-01) | FR-08 | Redis sorted-set sliding window in the gateway; see OP-04 for the shared guest bucket |
| **RC-12** | Primary information **one click** from the landing page; layout works from **375 px to 1920 px** without horizontal scrolling; mean **SUS ≥ 70** | Students use the app on phones between classes | NFR-06, NFR-07, FR-18 | 1 click and 375 px PASS (AT-01, AC-01.8); SUS session not conducted |
| **RC-13** | Questions in **Turkish and English** | Users are Turkish- and English-speaking students | FR-16, FR-17 | Rule-based TR/EN intent router; agent answers in the question's language |
| **RC-14** | "Today" and "now" are **Türkiye time** (UTC+3, no daylight saving) | Menus and departures depend on the local day | FR-03 – FR-06 | `toTurkeyLocalTime`; date boundary 21:00 UTC tested |
| **RC-15** | All automated tests must run **offline in mock mode** | CI and grading without campus access or API keys | NFR-08 | Vitest suites use mock connectors, `InMemoryCacheStore` and `FakeProvider`; real-Redis tests are opt-in (`REDIS_TEST_URL`) |
| **RC-16** | The system must start with **one command** | Reviewers must be able to run it | NFR-09 | `docker compose up` (4 services); PostgreSQL is not part of the stack (FR-20 deferred) |

## 2. Design Constraints (DC)

| ID | Constraint (decision or external fact) | Rationale | Affected FR / NFR | Consequence for the design |
| :--- | :--- | :--- | :--- | :--- |
| **DC-01** | **TypeScript on Node.js**, one npm-workspaces monorepo (`apps/*`, `packages/*`) | One language for all tiers; shared types in `packages/shared` | all | `ICampusConnector`, tool schemas and API types are shared and compile-checked |
| **DC-02** | Tools are exposed with the **Model Context Protocol** (`@modelcontextprotocol/sdk`; stdio, HTTP with SSE, and the JSON-RPC `POST /mcp` endpoint used by the gateway) | Core idea of the project: any MCP client can use campus data | FR-01, FR-02, FR-13 | Strict JSON Schema per tool; the tool result uses a `json` content block, so standard MCP clients cannot call tools yet (TK-04); Streamable HTTP is not implemented (FR-02 partial, Project Plan deviation D4) |
| **DC-03** | **Fastify 4.28** for the API gateway | Hook lifecycle for token termination, built-in schema validation, `app.inject()` tests | FR-07, FR-08, NFR-01 | Decision record: Technical Analysis Report TAR-2. Fastify 4 has been out of support since 30 Jun 2025; `npm audit` lists advisories whose fix is Fastify 5 (review finding RV-15) |
| **DC-04** | **One Redis 7 instance** is the shared cache and the rate-limit store; no Redis Cluster | Shared state for stateless MCP instances, survives restarts; Cluster removed from scope (PDD §11) | FR-08, FR-09, FR-10, NFR-02, NFR-04 | `RedisCacheStore` behind the `CacheStore` interface; `InMemoryCacheStore` only offline. Decision record: TAR-1 |
| **DC-05** | **Docker Compose**: 4 services (`web`, `api-gateway`, `mcp-server`, `redis`) on 3 networks (`edge`, `internal`, `egress`) | Single-command start; network isolation instead of mTLS | NFR-05, NFR-09 | `redis` and `mcp-server` publish no host port; only `mcp-server` reaches the Internet (Gemini) |
| **DC-06** | **Google Gemini API** behind the `LlmProvider` adapter (model from `GEMINI_MODEL`) | Only LLM with a confirmed free key for the team (PDD §4.3) | FR-13, FR-14, NFR-01 (3) | Quotas and terms of the free tier apply (TK-01, LG-04); `FakeProvider` for tests |
| **DC-07** | **No official TOBB ETÜ API** for menu, shuttle, library or SIS → **synthetic data** | Access was never granted (risk R-1) | FR-03 – FR-06, FR-12 | Seeded mock connectors; `live` mode is `UnavailableLiveConnector`, an explicit "unavailable" placeholder — no scraping |
| **DC-08** | **Mock SSO issuer** (HS256 JWT) instead of the university SSO | University SSO not available | FR-07, FR-15 | Same claim structure as a real token; development-only, documented in Deployment Plan §3.2 |
| **DC-09** | **Next.js** web client; browser calls go through the Next.js `/api/v1/*` rewrite to the gateway | Browser never talks to internal services | FR-15 – FR-19 | Session JWT kept in `sessionStorage`; guests share one rate-limit bucket (OP-04) |
| **DC-10** | One **common connector interface** with a per-connector `mock` / `live` switch by environment variable | Hot-swappable sources without code changes | FR-12 | `ManagedCampusConnector`, `createCampusConnectors(config)`, `*_CONNECTOR_MODE` variables |
| **DC-11** | **Rule-based** intent router on the client (no ML model) | Deterministic, testable, no LLM cost for simple queries | FR-16 | Accuracy limited by the patterns (82.5 % on unseen queries before the PA3 fix, Design §2.2) |
| **DC-12** | **Budget: 0 TL cash, 70 planned person-hours** | Student project (Project Plan §9–10) | all | Free tiers and open-source tools only; PostgreSQL telemetry (FR-20), connector health card (FR-18 D) and NFR-04 scaling test deferred |

## 3. Technical, Operational and Legal Constraints

### 3.1 Technical (TK)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **TK-01** | **Gemini free-tier quotas** (requests per minute / per day, tokens per minute) are set by Google per model and can change without notice; a key may lose access to a model | FR-13, NFR-01 (3) | Intent router keeps card queries away from the LLM; gateway rate limit (RC-11); model name configurable (`GEMINI_MODEL`); limits are not hard-coded. Source: [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) |
| **TK-02** | A Redis outage must not fail tool calls | NFR-03, FR-09 | 200 ms per-operation timeout; read error = cache miss, write error = skipped (`ResilientConnectorExecutor`) |
| **TK-03** | All our measurements come from one machine per run (Compose host or a Linux development environment); no separate load generator | NFR-01 – NFR-04 | Every evidence file states its environment; results are not presented as production capacity |
| **TK-04** | The `json` content type in tool results is not a standard MCP content type | FR-01 | `tools/list` works with MCP Inspector, `tools/call` does not; gateway and agent are not affected (open gap M-09) |

### 3.2 Operational (OP)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **OP-01** | Upstream timeout 800 ms; circuit opens after 3 consecutive failures for 60 s, then one half-open probe | FR-10, FR-11 | Constants in `packages/connectors/src/config.ts`; timeout configurable by `UPSTREAM_TIMEOUT_MS` |
| **OP-02** | Cache TTLs 3600 / 120 / 60 / 300 s (menu / shuttle / library / course schedule), retention 3 × TTL | FR-09, FR-10 | `CACHE_TTL_*` variables; acceptance runs start from an empty cache and a pinned `CONNECTOR_FIXED_NOW` (Deployment Plan §2.3) |
| **OP-03** | With `NODE_ENV=production` the MCP server refuses to start without `REDIS_URL` | NFR-04 | Prevents a silent per-process cache in a multi-instance setup |
| **OP-04** | Guests behind the Next.js rewrite share one rate-limit bucket (`trustProxy: false`) | FR-08 | Accepted for the demo; a trusted reverse proxy is needed for production (Deployment Plan §3.5 item 4) |
| **OP-05** | Local deployment only: no public hosting, so no public TLS endpoint; only the outbound Gemini call uses TLS 1.3 | NFR-05 (1) | Recorded as a limitation; verified outbound TLS in the Compose egress test |

### 3.3 Legal and licensing (LG)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **LG-01** | **KVKK (Law No. 6698)**: a student ID is personal data. The 16-hex SHA-256 prefix used in cache keys is pseudonymisation, not anonymisation | FR-06, FR-14, FR-20, NFR-05 | Data minimisation (only course schedule needs the ID); Redis internal-only; synthetic IDs in tests (`demo-student-01`); a keyed hash is the next step |
| **LG-02** | Real menus, timetables and floor plans belong to the university | FR-03 – FR-05 | Invented dish names, routes and floor names; no copied or scraped material |
| **LG-03** | Licences of used software: Fastify, Next.js, React, MCP SDK, `redis` client, `jose`, `zod`, Vitest are **MIT**; TypeScript is **Apache-2.0**. The `redis:7-alpine` image follows the newest 7.x release; Redis 7.4 and later are dual-licensed **RSALv2 / SSPLv1** (7.2 and earlier: BSD-3) | DC-04, DC-05 | Internal, non-commercial use in a course project is allowed by all of these; offering Redis itself as a managed service would not be. Sources: package metadata in `node_modules`, [Redis licensing announcement](https://redis.io/blog/redis-adopts-dual-source-available-licensing/) |
| **LG-04** | **Gemini API terms (unpaid tier)**: submitted content may be used to improve Google products and read by human reviewers; personal or sensitive information must not be submitted; users must be 18+ | FR-13, FR-14, NFR-05 (3) | PII scrubber before every prompt (RC-08); only synthetic data reaches the model. Source: [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms) |

---

## 4. Contribution

| Item | Author | Basis |
| :--- | :--- | :--- |
| Requirement constraints (§1) | Arda Çelik | Requirements v1.0 §5–6, `arda-data-quality.md` §3, TRR v1.2 §2.4, connector evidence |
| Design constraints (§2) | Arda Çelik | Project Definition §4.3 and §11, Design Document §4, `compose.yaml`, repository structure |
| Technical, operational and legal constraints (§3) | Arda Çelik | `packages/connectors/src/config.ts`, Deployment Plan v1.5 §3, package licences, Gemini and Redis terms |
