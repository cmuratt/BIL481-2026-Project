# Delta Design and Implementation Report

**Campus Data Orchestrator — Model Context Protocol (MCP) Based Campus Data Orchestrator**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Deliverable** | 5 December 2026 closure and demo video: "Delta Design and Implementation Report" (demo video task guide, task `D-07`) |
| **Group Name** | Group-ASYM |
| **Document Lead** | **Yunus Emre Biçer** (241101009) — `@YunusEmre113` |
| **Authors** | Yunus Emre Biçer (Versions 1.0 – 1.1, Section 7); Murat Can Işık (241101013, `@cmuratt`; Version 2.0) |
| **Document Version / Date** | **Version 2.0, 3 December 2026** (Versions 1.0 and 1.1: 1 December 2026, PR #81 and #85) — see [Change Record](#change-record) |
| **Repository Filepath** | `docs/Delta_Design_and_Implementation_Report.md` |
| **Related Documents** | [`Design_Document.md`](Design_Document.md) (v1.8), [`SAD.md`](SAD.md) (v1.2), [`QA_Plan.md`](QA_Plan.md) (v1.10), [`assignment3/Test_Results_Report.md`](assignment3/Test_Results_Report.md) (v1.6), [`assignment3/traceability.md`](assignment3/traceability.md) (v0.8), [`assignment3/Acceptance_Tests_and_Criteria.md`](assignment3/Acceptance_Tests_and_Criteria.md) (v1.0), review findings [`_sections/dec5-arda-review-prioritization.md`](_sections/dec5-arda-review-prioritization.md) (`D-05`) |
| **Compared versions** | **PA2:** `main` @ `0ab3cc3` (PR #14, 15 November 2026). **PA3:** `main` @ `5fcf5a9` (tag `pa3-final`, 28 November 2026) |

> **Scope.** The instructor stated on Piazza that the delta means the difference between **Project Assignment 2 and Project Assignment 3**. This report therefore compares the two versions above. No product code was changed after PA3 (Section 8).

> **Source of the review findings.** The team did **not** receive written review feedback from the instructor or the teaching assistant. The findings in this report are **internal**: measurements, integration runs, acceptance tests and pull request reviews made during PA3.

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
|---|---|---|---|---|
| 1.0 | 01/12/2026 | Initial document | First version. It described the changes between PA3 and 5 December: one code change (card-to-chat link, PR #80) and the documentation closure. | Yunus Emre Biçer |
| 1.1 | 01/12/2026 | Header, Section 2, Section 4.3, Section 5 | Follow-ups closed (PR #82, #83, #84); RV-08 done (PR #84). | Yunus Emre Biçer |
| 2.0 | 03/12/2026 | All | Scope corrected to PA2 → PA3 after the instructor's answer on Piazza. Sections 1–6 rewritten from the Git history and the PA3 documents. The documentation closure table is kept as Section 7. PR #80 was reverted and is no longer part of the delta (Section 8). | Murat Can Işık |

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
|---|---|---|
| Header, Change Record, Contribution Table, Sections 1–6, 8 | Murat Can Işık | Version 2.0: comparison of the PA2 and PA3 versions |
| 7. Documentation Closure after PA3 | Yunus Emre Biçer | Audit of 30 November and its summary (Version 1.0) |
| 8. Open findings | Arda Çelik (findings and estimates, `D-05`); Yunus Emre Biçer (summary, Version 1.0) | Source of the list |
| The described PA3 changes | All members, as named in Section 3 | Implementation, tests and evidence |

## Table of Contents

1. [What Changed between PA2 and PA3](#1-what-changed-between-pa2-and-pa3)
2. [Architecture Update](#2-architecture-update)
3. [Findings and Fixes during PA3](#3-findings-and-fixes-during-pa3)
4. [Architecture and Design Decisions](#4-architecture-and-design-decisions)
5. [Effect on Requirements, Quality Metrics, Test Cases and Design Patterns](#5-effect-on-requirements-quality-metrics-test-cases-and-design-patterns)
6. [Traceability of the Delta](#6-traceability-of-the-delta)
7. [Documentation Closure after PA3](#7-documentation-closure-after-pa3)
8. [Changes Not in the Delta and Open Findings](#8-changes-not-in-the-delta-and-open-findings)

The five questions of the demo announcement are answered in these sections: architecture update (2), architecture and design decisions (4), effect on quality factors, metrics, requirements and test cases (5.1 – 5.3), design patterns (5.4) and traceability (6).

---

## 1. What Changed between PA2 and PA3

PA2 delivered the design and code **skeletons**. PA3 turned them into a system in which the four selected use cases (UC-01 – UC-04) work end to end.

| Module (owner) | PA2 (`0ab3cc3`) | PA3 (`pa3-final`) | Main pull requests |
| :--- | :--- | :--- | :--- |
| **Web client** (Yunus Emre Biçer) | Only the intent router; the screens were wireframes | Next.js client: dashboard with three cards, mock-SSO login, streaming chat screen | #15, #16, #18, #19, #20, #32, #33, #48 |
| **API gateway** (Ahmet Sefa Efendioğlu) | JWT check and in-memory rate limiter; `POST /api/v1/query` only echoed the security context | Real proxies to the MCP server and the agent stream, Redis rate limiter with in-memory fallback, common error format | #22 |
| **MCP server and agent** (Murat Can Işık) | Four tools with sample handlers; `AgentOrchestrator` threw `NOT_IMPLEMENTED` | Tools use the connector runtime; agent with Gemini, PII scrubber, outbound log and SSE stream | #26, #28, #29, #34, #35, #36, #39, #40 |
| **Connectors** (Arda Çelik) | Mock connectors, circuit breaker and cache classes; the runtime used the in-memory cache | Redis cache selected by `REDIS_URL`, fixed test clock, execution log, contract metadata | #30, #31 |
| **Deployment** (Ahmet Sefa Efendioğlu; all for their images) | No `compose.yaml` | Four services on three Docker networks | #18, #22, #28, #44 |

| Measure | PA2 | PA3 |
| :--- | :--- | :--- |
| Automated tests passed | 146 (PR #13) | 373, plus 8 real-Redis tests skipped offline |
| QA Plan test cases passed (`TC-01` – `TC-08`) | 5 of 8 | 8 of 8 |
| Acceptance tests | Not defined | `AT-01` – `AT-04`: 4 of 4 PASS |

## 2. Architecture Update

**The architectural style did not change.** The layered, service-based structure of PA2 (web → gateway → MCP server → connectors) was kept; PA3 connected the parts and added the missing ones. The current views are in [SAD §4](SAD.md#4-architecture-views).

| Change | PA2 design | PA3 architecture |
| :--- | :--- | :--- |
| Service connections | Web → gateway and gateway → MCP were planned | Both work over HTTP; formats fixed in [API Contract v1.1](assignment3/contracts/API_CONTRACT.md) (PR #23) |
| Conversational path | Agent contract only | Web → gateway → `POST /internal/agent/stream` → agent → `ToolDispatcher` and Gemini, streamed back as SSE |
| Shared state | In process memory | Redis holds the connector cache and the rate-limit counters |
| Network boundaries | Not defined in code | `edge`, `internal` and `egress` networks. Only the MCP server reaches the internet; the web container cannot reach the MCP server or Redis |
| Persistence | PostgreSQL planned for FR-20 | Not implemented; reported as open |

## 3. Findings and Fixes during PA3

These defects and findings were found after PA2 and fixed before the PA3 submission. Details and severities are in the [bug table of the Test Results Report](assignment3/Test_Results_Report.md#33-identified-and-resolved-bugs-d-04). `BUG-01` is not listed because it was fixed before the PA2 submission.

| ID | Found by | Finding | Change (owner) | Verification |
| :--- | :--- | :--- | :--- | :--- |
| `BUG-02` / RV-06 | Router measurement on unseen queries, 19 Nov | The intent router reached only 82.5 % on 40 unseen queries (FR-16 target: ≥ 90 %) | Suffix-tolerant keywords; personal timetable questions always go to the agent (PR #15, Yunus) | 40 of 40 on the held-out set; 20 of 20 on the validation set |
| `BUG-06` | Live run with Gemini, 21 Nov | The agent could not finish an answer: thought signature not returned, no retry on overload, default model not available | Signature kept, bounded retries, new default model (PR #35, Murat) | Live agent run; later `AT-04` Run 2 |
| `BUG-07` | MCP Inspector, 21 Nov | Every message on the SSE transport was answered with `404` | Sessions keyed by the SDK session ID (PR #36, Murat) | `sseTransport.test.ts`; Inspector lists 4 tools |
| `BUG-08` | Review of the acceptance test document, 21 Nov | Agent tool calls were not logged, so `AC-04.5` could not be shown | One redacted log line per executed tool (PR #39, Murat) | Live run: 3 tool events, 3 log lines, 0 student IDs |
| `BUG-04` | Compose run with Gemini, 22 Nov | The MCP server was only on the internal network and could not reach Gemini | Separate `egress` network for the MCP server only (PR #44, Sefa) | Compose egress smoke test; `AT-04` Run 2 |
| `BUG-03` | Accessibility check, 22 Nov | The shuttle route selector announced keyboard controls that did not work | Labelled group of toggle buttons (PR #33, Yunus) | Browser check, `evidence/y10-responsive/` |
| `BUG-05` | `AT-04` Run 1, 22 Nov | The chat showed raw Markdown characters | Safe rendering of light Markdown (PR #48, Yunus) | 7 new tests; `AT-04` Run 2 |
| `BUG-09` | Check of `/health`, 22 Nov | `/health` reported an in-memory cache although Redis was in use | Reports the configured backend (PR #40, Murat) | Compose run: `"cache":"redis"` |

`AT-04` Run 1 also failed `AC-04.6` because the test day and clock did not fit the question. This was an error in the test data, not in the code. It was corrected in PR #49, and the failed run stays recorded in the Test Results Report.

## 4. Architecture and Design Decisions

Decisions that were made or changed after PA2. ADR numbers refer to [SAD §5](SAD.md#5-design-decisions).

| Topic | PA2 plan | PA3 decision | Reason |
| :--- | :--- | :--- | :--- |
| LLM access (ADR-02) | Google Gen AI SDK, Gemini 1.5 / 2.0 | `LlmProvider` interface; `GeminiProvider` with plain `fetch`, default model `gemini-3.5-flash-lite` | No extra dependency; a fake provider makes offline tests possible |
| Browser → gateway (ADR-03) | CORS listed as a gateway feature | Same-origin rewrite in Next.js instead of CORS | The browser talks to one origin only |
| Session token (ADR-04) | Not decided | Student token in `sessionStorage` | Limited to one browser tab |
| SSE connection drop (FR-19) | Automatic retry with backoff (1 s, 2 s, 4 s) | No automatic reconnect; the user presses "Tekrar dene" (try again) | API Contract v1.1 §3.3: a silent retry could run the same tools twice |
| Shared cache (ADR-06) | Redis chosen, not connected | Redis used whenever `REDIS_URL` is set; in-memory cache for tests and offline work | Same interface, no change in the callers |
| Gateway plugins | `@fastify/jwt`, `@fastify/rate-limit`, `@fastify/http-proxy` | Own JWT check, rate limiter and proxy code | The PA2 modules were kept and extended |
| Outbound access | Not decided | Separate `egress` network for the MCP server | Gemini is reachable without opening Redis or the web container |
| Dashboard (FR-18) | Four cards; a card click fills the chat input | Three cards; the connector health card and the card click were left out | No API endpoint for the health card; not needed by `AT-01` – `AT-04`; both recorded as gaps |

## 5. Effect on Requirements, Quality Metrics, Test Cases and Design Patterns

### 5.1 Requirements

No requirement ID, text, priority or acceptance criterion changed between PA2 and PA3; only links in the table of contents were corrected. What changed is the **implementation status**:

| Requirements | PA2 | PA3 |
| :--- | :--- | :--- |
| FR-13, FR-14, FR-17 (agent, PII scrubbing, chat stream) | Contract or design only | Implemented |
| FR-15, FR-19 (login, client error states) | Design only in the web client | Implemented; SSE reconnect is manual (Section 4) |
| FR-18 (dashboard) | Wireframe | Implemented except the connector health card and the card click |
| FR-08 – FR-11 (rate limit, cache, stale fallback, circuit breaker) | Implemented in process memory | Rate limit and cache also on Redis |
| NFR-09 (Docker Compose) | Planned | Implemented |
| FR-20, NFR-04, NFR-06 | Planned | FR-20 not implemented; NFR-04 and the NFR-06 usability study not evaluated |

### 5.2 Quality factors and metrics

| Quality factor | Metric and target | PA2 | PA3 |
| :--- | :--- | :--- | :--- |
| Performance (NFR-01) | Cached p95 < 250 ms | Not measured | **44.41 ms** (burst of 500 requests, not a 5-minute run) |
| Performance (NFR-02) | Cache hit ratio ≥ 90 % | Not measured | **99.4 %** (same burst) |
| Reliability (NFR-03, FR-10) | Stale data is served when a source fails | Connector tests only | Also shown on the four-service stack (`AT-03`, step 7) |
| Security (NFR-05, FR-14) | No student data or token in outbound prompts | No agent yet | **0 leaks** in `AT-04` |
| Functional correctness (FR-16) | Router ≥ 90 % on unseen queries | Only the original 40-query benchmark | **100 %** on the held-out set after the fix; optimistic, because the rules were adjusted to these queries |
| Usability (NFR-06, NFR-07) | SUS ≥ 70; no overflow at 375 px | Not measured | 375 px passed; **SUS not measured** |

Source: [Test Results Report](assignment3/Test_Results_Report.md) §1 and §2.4, and `evidence/fr16-router/`.

### 5.3 Test cases

- **QA Plan test cases:** `TC-04` (identity), `TC-06` (stale fallback and circuit breaker) and `TC-08` (agent and PII) changed from "Planned / Not Run" to "Pass". `TC-06` was corrected: a hanging source may take up to 850 ms until the fallback, because the upstream timeout is 800 ms.
- **New acceptance tests:** `AT-01` – `AT-04` with measurable criteria, one per use case (PR #17, frozen in PR #51).
- **Automated tests:** 146 → 373. New suites cover the web client, the gateway proxies, the agent, the PII scrubber, the SSE transport and the Redis runtime.

### 5.4 Design patterns

Class and sequence diagrams are in [Design Document §2.6](Design_Document.md#26-design-patterns).

| Pattern | PA2 | PA3 |
| :--- | :--- | :--- |
| Strategy — LLM provider (`LlmProvider`) | — | **New** |
| Strategy — web transports (gateway or fixtures) | — | **New** |
| Composite — agent outbound log | — | **New** |
| API Gateway / Proxy | Token check only | **Extended** with the two downstream proxies |
| Strategy — rate-limiter storage (`RateLimiterStore`) | In-memory store only | **Extended** with `RedisRateLimiterStore` |
| Strategy — cache backend (`CacheStore`) | Both classes existed; only the in-memory one was used | **Extended**: backend chosen from the environment |
| Registry + Dispatcher, Circuit Breaker, Cache-Aside, Decorator (test support) | Present | Kept |

## 6. Traceability of the Delta

Every change can be followed from the requirement to the result:

| Step | Where |
| :--- | :--- |
| Requirement → design component → code | [`traceability.md`](assignment3/traceability.md), Matrix A |
| Requirement → test case, test suite, acceptance test | [`traceability.md`](assignment3/traceability.md), Matrix B |
| Finding → fix → verification | Section 3 and the [bug table](assignment3/Test_Results_Report.md#33-identified-and-resolved-bugs-d-04), with pull request numbers |
| Design change → document version | [Design Document change record](Design_Document.md#change-record), Versions 1.1 – 1.5 |
| Test result → evidence | [`assignment3/evidence/`](assignment3/evidence/) |

**Example (FR-16):** FR-16 → `apps/web/src/router/routeStudentQuery.ts` → finding `BUG-02` / RV-06 → PR #15 → `routeStudentQuery.heldout.test.ts` and `evidence/fr16-router/` → `TC-05` and `AT-01` – `AT-04`.

The complete code difference can be shown with `git diff 0ab3cc3 pa3-final -- apps packages compose.yaml`.

## 7. Documentation Closure after PA3

*This section is not part of the PA2 → PA3 delta. It lists the documentation work for the instructor's 5 December items.*

The 30 November audit compared the repository with the instructor's Piazza announcements and marked each item ✅, ⚠️ or ❌. The table lists the ❌ and ⚠️ rows that were addressed. All listed pull requests are merged into `dev` (status of 1 December 2026).

| Audit row (30 Nov) | Was | Change | Pull request |
| :--- | :---: | :--- | :--- |
| High-level → detailed requirement mapping (HL_FR → DT_FR) | ❌ | Requirements v1.1 §4.1: `HL_FR1` – `HL_FR5`, `HL_NFR1` – `HL_NFR5`; traceability v0.6 uses them | #71, #75 |
| Requirement and design constraints | ❌ | RC-01 – RC-16, DC-01 – DC-12, technical, operational and legal constraints (Arda Çelik) → Requirements v1.2 §8 | #76, #77 |
| Architectural style and its rationale | ❌ | SAD §3: layered, service-based (hybrid), with rejected alternatives and trade-offs | #79 |
| Separate SAD and SDD | ⚠️ | New `SAD.md`; the Design Document becomes the Software Design Description (v1.6) | #79, #78 |
| Quality attribute ↔ architectural decision ↔ risk | ❌ | SAD §6; QA Plan v1.8 metric ↔ NFR ↔ risk mapping | #79, #66 |
| Component diagram, class diagram | ❌ | One UML file per module (web #65/#67, gateway #66, MCP server #73, connectors #76), integrated in SDD §2.5 | #65, #66, #67, #73, #76, #78 |
| Design patterns with class and sequence diagrams (demo item) | — | At least one pattern per module (`D-01`), integrated in SDD §2.6 | as above |
| AI model comparison | ❌ | SAD §7, qualitative (no cross-model benchmark was run); FR-13 agent benchmark with the real Gemini provider, 9/10 | #79, #74 |
| Future technology trends | ❌ | Seven directions mapped to extension points (web handoff) → SAD §8 | #65, #79 |
| Technical Analysis Report | ⚠️ | `Technical_Analysis_Report.md`: Redis vs. Map (with a new measurement), Fastify vs. Express | #76 |
| Quality metrics with formula, target and standard | ⚠️ | QA Plan v1.8: applicable standards, test-case column (`D-03`), observed values with "not measured" where true | #66 |
| Validation approach | ⚠️ | QA Plan v1.8 §1.2.1, domain-specific validation and its limits | #66 |
| Version and date on the first page | ⚠️ | Requirements v1.1, Project Plan v1.2, Project Definition v1.1 | #71, #68, #76 |
| Change Record in the Project Plan | ⚠️ | Change Record and section-level Contribution Table added | #65 |
| Gantt chart (owners, dependencies, deviations) | ⚠️ | Project Plan §12: work packages, milestones, Gantt chart, deviations D1 – D9 | #65 |
| Sprint plan with planned versus actual | ❌ | Project Plan §13: Sprints 1 – 4; Sprint 4 updated with the demo tasks | #65, #68 |
| UML deployment diagram (demo item) | — | Deployment Plan: four containers, three networks, ports, Gemini (`D-02`) | #66 |
| Identified and resolved bugs table (demo item) | — | Test Results Report: bug table with rows from all members (`D-04`) | #69, #72, #75 |

Three ⚠️ rows of the audit were **not checked for this report**: a single feature-set section in the main documents, one combined references list, and wider use of appendices.

## 8. Changes Not in the Delta and Open Findings

**Reverted change.** On 1 December a link from each dashboard card to the chat input was added on `dev` (PR #80, finding RV-01). Changes after PA3 are not accepted, so it was **reverted on 3 December**. It was never on `main` and is not part of the submitted system or the demo. The application code (`apps/`, `packages/*/src`, `compose.yaml`) is identical to `pa3-final`.

**Measurements after PA3.** Two measurements were made after PA3 without changing product code: the connector benchmark (30 November, script `packages/connectors/scripts/connector-benchmark.mjs`) and the FR-13 agent benchmark (1 December). They are dated in their evidence files and are not used as PA3 results in this report.

**Open findings.** Effort and cost estimates are in `D-05` §4.

| ID | Finding | Next step |
| :--- | :--- | :--- |
| RV-01 | FR-18: clicking a dashboard card does not fill the chat input | Future work |
| RV-02 | FR-18: connector health card missing | After the demo; needs a contract change in three tiers |
| RV-03 | Standard MCP clients reject `tools/call` (content type `json`) | After the demo |
| RV-04 | FR-20: PostgreSQL audit log not implemented | Future work |
| RV-05 | NFR-06: SUS session not conducted | Reported as "not measured" |
| RV-07 | The web client uses the browser clock when the test clock is fixed | Future work; a workaround exists |
| RV-11 | Concurrent cache misses for one key are not combined | Future work |
| RV-12 | NFR-01 / NFR-02 measured with a burst, not 5- and 30-minute runs | Result stays labelled as a burst |
| RV-13 | Unkeyed hash of the student ID in cache keys | After the demo |
| RV-15 | Known vulnerabilities in production dependencies (Fastify 4, zod 3) | **First item after the demo** |
