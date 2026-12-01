# Quality Assurance (QA) Plan

**Campus Data Orchestrator — Model Context Protocol (MCP) Based Campus Data Orchestrator**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Assignment** | Project Assignment 2 (Design and Quality Assurance) — Updated for PA3 & 5 December Closure |
| **Group Name** | Group-ASYM |
| **QA Lead & Primary Author** | **Ahmet Sefa Efendioğlu** (241101066) — `@Sefa-Efendioglu` |
| **Contributors to this Document** | **Ahmet Sefa Efendioğlu** (Lead Author, QA Strategy, Metrics, Standards, Risk Mapping, Test Cases, V&V Alignment, Bug Tracking), **Murat Can Işık** (MCP & Agent Test Alignment), **Yunus Emre Biçer** (Frontend, Usability & AT Test Alignment), **Arda Çelik** (Connector & Reliability Test Alignment) |
| **Document Version / Date** | **Version 1.9 (Delta `PR #80` `FR-18` Card-to-Chat Sync, `RV-10` Connector-Tier `D_cascade` & `385`-Test Suite Update), 1 December 2026** *(PA3 baseline v1.7 preserved at `pa3-final` / `5fcf5a9`; PA2 baseline v1.0: 15 November 2026)* |
| **Repository Filepath** | `docs/QA_Plan.md` |
| **Related Documents** | `docs/Requirements_Document.md` (v1.3), `docs/Project_Plan_Document.md` (v1.3), `docs/SAD.md` (v1.1), `docs/Design_Document.md` (SDD v1.7), `docs/Technical_Analysis_Report.md` (v1.1), `docs/Delta_Design_and_Implementation_Report.md` (v1.1), `docs/assignment3/Acceptance_Tests_and_Criteria.md` (v1.0), `docs/assignment3/Deployment_Plan.md` (v1.5), `docs/assignment3/Test_Results_Report.md` (v1.5), `docs/assignment3/traceability.md` (v0.7) |

---

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
| :--- | :--- | :--- | :--- | :--- |
| **0.1** | 06/11/2026 | All | Initial draft of QA strategy and testing pyramid based on Assignment 2 guidelines. | Ahmet Sefa Efendioğlu |
| **0.5** | 10/11/2026 | §2 | Formalized 4 Quality Factors & Metrics; aligned NFR latency and cache ratios. | Ahmet Sefa Efendioğlu |
| **0.9** | 13/11/2026 | §3 | Added test cases `TC-01` to `TC-08`, defect classification, and GitHub Issue template. | Ahmet Sefa Efendioğlu |
| **1.0** | 15/11/2026 | All | Final deliverable compiled for Assignment 2 submission; Phase 2 task matrix reconciled. | Ahmet Sefa Efendioğlu |
| **1.1** | 20/11/2026 | §1.2, §3.1, §4.1 | PA3 V&V alignment: added Verification vs. Validation test level breakdown (§1.2), `TC` ↔ `AT-01..04` crosswalk (§4.1), and 25 gateway unit/contract test results while preserving blocked E2E/Redis/Gemini statuses honestly. | Ahmet Sefa Efendioğlu |
| **1.2** | 20/11/2026 | §3.1 (`TC-07`) | Recorded live containerized `api-gateway` + `redis:7-alpine` smoke test results (`gateway-docker-redis-smoke.txt`) for `TC-07` / `FR-08`. | Ahmet Sefa Efendioğlu |
| **1.3** | 20/11/2026 | §1.2, §3.1 | Synced with `dev` (`440efd0`: `PR #18` + `PR #20`); updated Vitest count to 230 tests and recorded 3-service Compose (`web` + `api-gateway` + `redis`) integration & `S-06` isolation smoke results. | Ahmet Sefa Efendioğlu |
| **1.4** | 22/11/2026 | §1.2, §3.1, §4.1 | Synced with `dev` (`13f71d7`, incl. `PR #44` `egress` fix & `#45`); applied Arda's **TC-06** correction (`≤ 850 ms` timeout-cutoff fallback vs. `< 50 ms` open-circuit fallback); recorded `366/366` Vitest, 4-service Compose verification, `NFR-01`/`NFR-02` benchmark (`44.41 ms` cached P95, `99.4%` hit ratio), and `AT-01..03 PASS`. | Ahmet Sefa Efendioğlu |
| **1.5** | 22/11/2026 | §1.2, §3.1 | Executed initial live Chrome + real Gemini 4-service Compose `AT-04` (`Run 1`, Monday `09:00` clock) and `--mode=smoke` (`11/11 PASS`). *(Run 1 subsequently flagged `FAIL (AC-04.6)` due to Monday clock test-data mismatch + raw `**` Markdown markers.)* | Ahmet Sefa Efendioğlu |
| **1.6** | 22/11/2026 | §1.2, §3.1, §4.1 | Synced with `dev` (`2bd45ce`: `PR #48` chat Markdown + `PR #49` `AT v0.7` Tuesday `12:10` clock); executed `AT-04` Run 2 (`13,526 ms`, `0` raw `**`, `0` PII/JWT/key leaks → **`PASS`**), live `--mode=smoke` (`11/11 PASS`), and `373/373` Vitest (`34` files, `8` Redis skipped). | Ahmet Sefa Efendioğlu |
| **1.7** | 28/11/2026 | Header, §1.2, §5 | Final PA3 documentation cleanup (preserved at `pa3-final` / `5fcf5a9`): synced `piiScrubber.ts` and live 4-service Compose E2E status, aligned sibling doc versions (`AT v1.0`, `Deployment Plan v1.4`, `TRR v1.2`). | Ahmet Sefa Efendioğlu |
| **1.8** | 30/11/2026 | Header, Change Record, Contribution Table, TOC, §1.2.1, §2, §3.1, §3.2.3, Appendix A–B | 5 December closure & demo alignment (`D-03`): added applicable standards, formulas, `Test Case ID (TC-xx / AT-xx)`, and honest observed values (`Not measured` where applicable) to §2; added Quality Metric ↔ NFR ↔ Risk table (§2.5, aligned with `Project_Plan_Document.md §6`); expanded domain-specific Validation Approach (§1.2.1); added planned vs. actual dates schedule table in §3.1; moved detailed `TC-01..TC-08` specs and GitHub Issue template to Appendix A and Appendix B with cross-references; added section-level Contribution Table. | Ahmet Sefa Efendioğlu |
| **1.9** | 01/12/2026 | Header, §1.2, §1.2.1, §2, §2.2, §2.4, §2.5 | Synced with Delta `PR #80` (`FR-18` / `RV-01` card-to-chat prefill implemented with 12 unit tests in `apps/web/tests/cardQuestions.test.ts`; removed card-click prefill from deferred/unimplemented lists in §1.2.1, §2, §2.4, keeping only Connector Health Card D unimplemented); updated Vitest total to `385` passed / `8` skipped across `35` files; added Arda's connector-tier `D_cascade = 1.4%` measurement (`RV-10`, `Technical_Analysis_Report.md §3.5 R10`) while keeping end-to-end `D_cascade` marked `Not measured`. | Ahmet Sefa Efendioğlu |

---

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| :--- | :--- | :--- |
| Header, Change Record, Contribution Table, TOC | Ahmet Sefa Efendioğlu | Document ownership, versioning records (`v0.1`–`v1.8`), cross-document alignment |
| 1. Quality Assurance Strategy & Domain Validation | Ahmet Sefa Efendioğlu; review: Yunus Emre Biçer, Murat Can Işık | QA philosophy, V&V test levels, domain-specific student validation approach & limitations, automated/manual matrix |
| 2. Quality Factors, Metrics, Standards & Risk Mapping | Ahmet Sefa Efendioğlu; review: Arda Çelik, Murat Can Işık | Four measurable quality factors, formulas, applicable standards, `TC`/`AT` links (`D-03`), observed values, and `R-1..R-9` risk mapping |
| 3. Test Plan & Defect Management | Ahmet Sefa Efendioğlu; alignment: Murat Can Işık, Yunus Emre Biçer, Arda Çelik | Planned vs. actual test schedule (`TC-01..08`, `AT-01..04`), defect severity SLAs, lifecycle flow |
| 4. Traceability, Acceptance Mapping & Release Gate | Ahmet Sefa Efendioğlu; review: Entire Team | `QF`/`TC` ↔ `FR`/`NFR` ↔ `AT` matrix and Assignment 2 quality gate checklist |
| Appendix A & Appendix B | Ahmet Sefa Efendioğlu; technical review: Murat Can Işık, Yunus Emre Biçer, Arda Çelik | Detailed `TC-01..TC-08` test specifications (incl. Arda's `TC-06` timeout correction) and standardized GitHub Issue bug template |

---

## Table of Contents

- [Change Record](#change-record)
- [Contribution Table](#contribution-table)
- [Document Authorship & Team Attribution](#document-authorship--team-attribution)
- [Document-Specific Task Matrix](#document-specific-task-matrix)
- [1. Quality Assurance Strategy](#1-quality-assurance-strategy)
  - [1.1 Overview & Quality Philosophy](#11-overview--quality-philosophy)
  - [1.2 Testing Methodologies & V&V Test Levels](#12-testing-methodologies--vv-test-levels)
    - [1.2.1 Domain-Specific Validation Approach & Limitations](#121-domain-specific-validation-approach--limitations)
  - [1.3 Automated vs. Manual Testing Matrix](#13-automated-vs-manual-testing-matrix)
- [2. Quality Factors & Metrics](#2-quality-factors--metrics)
  - [2.1 Performance (NFR-01, NFR-02)](#21-performance-nfr-01-nfr-02)
  - [2.2 Reliability & Fault Isolation (NFR-03, FR-10, FR-11)](#22-reliability--fault-isolation-nfr-03-fr-10-fr-11)
  - [2.3 Security & Perimeter Integrity (NFR-05, FR-07, FR-14)](#23-security--perimeter-integrity-nfr-05-fr-07-fr-14)
  - [2.4 Usability & User Efficiency (NFR-06, NFR-07, FR-18)](#24-usability--user-efficiency-nfr-06-nfr-07-fr-18)
  - [2.5 Quality Metric ↔ NFR ↔ Risk Mapping](#25-quality-metric--nfr--risk-mapping)
- [3. Test Plan](#3-test-plan)
  - [3.1 Test Plan Schedule & Execution Summary (TC-01 to TC-08, AT-01 to AT-04)](#31-test-plan-schedule--execution-summary-tc-01-to-tc-08-at-01-to-at-04)
  - [3.2 Bug Tracking & Defect Management](#32-bug-tracking--defect-management)
    - [3.2.1 Defect Severity Classification](#321-defect-severity-classification)
    - [3.2.2 Defect Lifecycle & Resolution Flow](#322-defect-lifecycle--resolution-flow)
    - [3.2.3 GitHub Issue Bug Report Template](#323-github-issue-bug-report-template)
- [4. Traceability, Acceptance Mapping & Release Gate Checklist](#4-traceability-acceptance-mapping--release-gate-checklist)
  - [4.1 Requirement & Use Case Traceability Matrix](#41-requirement--use-case-traceability-matrix)
  - [4.2 Assignment 2 Final Submission & Quality Gate Checklist](#42-assignment-2-final-submission--quality-gate-checklist)
- [Appendix A: Detailed Core Test Case Specifications (TC-01 to TC-08)](#appendix-a-detailed-core-test-case-specifications-tc-01-to-tc-08)
- [Appendix B: Standardized GitHub Issue Bug Report Template](#appendix-b-standardized-github-issue-bug-report-template)

---

## Document Authorship & Team Attribution

In compliance with the BIL 481 Project Assignment 2 specification, the table below documents all team members, their assigned roles, and their specific contributions to this deliverable:

| Member Name | Student ID | GitHub Account | Project Role | Contribution to this Deliverable |
| :--- | :--- | :--- | :--- | :--- |
| **Ahmet Sefa Efendioğlu** | 241101066 | `@Sefa-Efendioglu` | QA Lead & Gateway Architect | **Primary Author & Owner:** Formulated the complete QA Strategy, defined the four measurable quality factors, standards, and risk links, designed test cases `TC-01` to `TC-08`, formalized the GitHub Issue bug tracking workflow, and maintained `v1.0`–`v1.8`. |
| **Murat Can Işık** | 241101013 | `@cmuratt` | MCP Server & Agent Lead | **MCP Test Alignment:** Reviewed `TC-01`, `TC-02`, `TC-04`, `TC-08`, verified JSON-RPC 2.0 schema validation test bounds, and aligned agent orchestration test expectations. |
| **Yunus Emre Biçer** | 241101009 | `@YunusEmre113` | Frontend & Router Lead | **UI & Router Alignment:** Reviewed `TC-05` (intent router benchmark), authored `AT-01..AT-04` criteria, and aligned `NFR-06` usability evaluation boundaries. |
| **Arda Çelik** | 241101065 | `@ardacelik11` | Connectors & Data Lead | **Resilience Test Alignment:** Reviewed `TC-03`, `TC-06` (including the `≤ 850 ms` stale-fallback vs. `< 50 ms` open-circuit correction), verified mock connector determinism criteria, and confirmed circuit breaker cooldown thresholds. |

---

## Document-Specific Task Matrix

The task matrix below details the individual work packages executed during Phase 2 (Design & Skeleton, 2–20 November 2026) to research, draft, review, and finalize the Assignment 2 QA Plan baseline. In accordance with the Project Plan guidelines, planned planning allocations (*estimated*) are distinguished from recorded authoring times (*actual*):

| Task ID | Work Package Description | Assignee | Reviewer | Estimated Effort (h) | Actual Effort (h) | Status |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **TSK-QA-01** | QA Strategy formulation (Unit, Integration, Usability, Automated vs. Manual testing matrix) | Ahmet Sefa Efendioğlu | Murat Can Işık | 0.40 | 0.40 | Completed |
| **TSK-QA-02** | Definition of 4 Quality Factors, measurement formulas, and NFR traceability bounds | Ahmet Sefa Efendioğlu | Arda Çelik | 0.35 | 0.35 | Completed |
| **TSK-QA-03** | Test Plan construction: Formalizing TC-01 to TC-08 with preconditions, inputs, and expected outcomes | Ahmet Sefa Efendioğlu | Yunus Emre Biçer | 0.45 | 0.50 | Completed |
| **TSK-QA-04** | Bug Tracking workflow, GitHub Issue template, severity definitions, and lifecycle flow | Ahmet Sefa Efendioğlu | Entire Team | 0.20 | 0.20 | Completed |
| **TSK-QA-05** | Final QA cross-review, Markdown compliance audit, and repository integration | Ahmet Sefa Efendioğlu | Murat Can Işık | 0.10 | 0.15 | Completed |
| **Total Effort** | **QA Plan Deliverable (Phase 2 Component)** | | | **1.50** | **1.60** | **Completed** |

*Note on Phase 2 Effort Accounting:* As specified in Section 3A of the Team Guide, Phase 2 allocates an estimated budget of 3.00 person-hours per member (12.00 person-hours total). Ahmet Sefa Efendioğlu's Phase 2 budget is distributed across:
- `docs/QA_Plan.md` direct drafting and review: **1.50 h estimated** (1.60 h actual).
- `docs/_sections/sefa-gateway-interface.md` technical handoff: **0.30 h estimated** (0.30 h actual).
- `apps/api-gateway/` implementation, security tests, and Fastify comparison: **1.20 h estimated** (1.00 h actual).
- Total recorded Phase 2 effort for Ahmet Sefa Efendioğlu: **3.00 h estimated** vs. **2.90 h actual** (`-0.10 h` variance against the planned Phase 2 allocation).

---

## 1. Quality Assurance Strategy

### 1.1 Overview & Quality Philosophy

The primary objective of Quality Assurance for the **Campus Data Orchestrator** is to ensure that the distributed, multi-tiered architecture delivers dependable, sub-second campus intelligence while enforcing strict security boundaries. The system integrates diverse external data sources (cafeteria, shuttles, library occupancy, student schedules) and an external Large Language Model (Google Gemini). Because university production APIs and live turnstiles are inaccessible, quality assurance relies fundamentally on **deterministic synthetic test fixtures (FR-12)**, **perimeter credential isolation (FR-07)**, and **fault-isolated caching (FR-09, FR-11)**.

Our quality assurance philosophy is governed by four core principles:
1. **Honest Verification State:** Features and tests are never marked "Passed" unless automated execution records or structured physical evaluation logs exist. Unexecuted or deferred evaluations are explicitly marked `Not measured` or `Not Executed`.
2. **Air-Gapped Testability (NFR-08):** 100% of the unit and core integration test suites must execute offline without requiring active internet connectivity or live campus credentials.
3. **Perimeter Zero-Trust:** All student authentication tokens terminate at the API gateway perimeter; zero raw tokens or cleartext PII may pass downstream to internal MCP tools or external AI providers.
4. **Resilience by Design:** Upstream failure in one data connector (e.g., dining portal downtime) must remain strictly quarantined, preventing cascading degradation across other services.

### 1.2 Testing Methodologies & V&V Test Levels

In line with IEEE 1012 V&V principles and Project Assignment 3, testing distinguishes clearly between **Verification** and **Validation**:

- **Verification (*"Are we building the system right?"*):** Checks conformance to specifications, schemas, contracts, and security invariants (`FR-01`..`FR-20`, `NFR-01`..`NFR-09`, `API Contract v1.1`). Covered by automated **Unit** and **Integration/Contract** tests (`TC-01`..`TC-08` module checks).
- **Validation (*"Did we build the right system for the student?"*):** Checks whether an end user can complete the four selected campus scenarios end-to-end across the deployed stack. Covered by **System / E2E** and **Acceptance** tests (`AT-01`..`AT-04` in `docs/assignment3/Acceptance_Tests_and_Criteria.md`, results recorded separately in `docs/assignment3/Test_Results_Report.md`).

| Test Level | Scope & Purpose | Representative Tests | Current Execution Status (22 Nov 2026, `dev` @ `2bd45ce`) |
| :--- | :--- | :--- | :--- |
| **Unit** | Pure logic, Zod schemas, JWT verification, intent router, card-to-chat helpers, circuit breaker, in-memory cache/rate limiter, PII scrubber, answer Markdown parser | `routeStudentQuery*.test.ts`, `cardQuestions.test.ts`, `answerFormat.test.ts`, `auth.test.ts`, `dispatcher.test.ts`, `jwtAuth.test.ts`, `agentOrchestrator.test.ts`, `piiScrubber.test.ts`, `tests/connectors/*` | **Executed / Passed** (part of `385` passing tests across `35` files after `PR #80`; `8` real-Redis tests skipped without `REDIS_TEST_URL`, passed in `PR #31`) |
| **Integration / Contract** | Inter-tier HTTP contracts (`POST /api/v1/query`, `POST /api/v1/chat/stream`), RESP2 Redis rate limiter, `ToolDispatcher` + connectors, 4-service Compose (`web` + `api-gateway` + `mcp-server` + `redis`) | `queryProxy.test.ts`, `chatStreamProxy.test.ts`, `rateLimiter.test.ts`, `httpConnectors.test.ts`, `compose-4service-egress-smoke.txt`, `nfr-e2e-latency-cache-benchmark.txt` | **Executed / Passed** (`4/4` healthy services, `S-06` isolation, Redis `cache:*` & rate limit `429`, `NFR-01` cached P95 `44.41 ms`, `NFR-02` `99.4%` hit ratio) |
| **System / E2E** | Browser → Next.js → Gateway → MCP → Connector/Agent → Redis full chain | Chrome CDP `AT-01..04` (`at04-live-browser-trace.txt`, `sefa-security-checks.txt`) + `run-acceptance-harness.mjs --mode=smoke` (`gateway-live-smoke.txt`) | **Executed / Passed** (`AT-04` Run 2 Tuesday `12:10` real Gemini SSE + `PR #48` Markdown + `--mode=smoke` `11/11 PASS` on 4-service Compose) |
| **Acceptance (Validation)** | Student-facing completion of `UC-01`..`UC-04` against measurable `AC-01.x`..`AC-04.x` criteria | `AT-01`, `AT-02`, `AT-03`, `AT-04` (`docs/assignment3/Test_Results_Report.md` v1.2, AT `v0.7` / `v1.0`) | **`AT-01..AT-04 PASS` (`4/4`)** (`AT-04` Run 2 executed 22 Nov 2026 on pinned Tuesday `2026-11-24T12:10` clock after Run 1 `AC-04.6` fix) |

#### 1.2.1 Domain-Specific Validation Approach & Limitations

Because **Campus Data Orchestrator** serves university students navigating time-sensitive daily campus decisions (dining menus, shuttle departures, library seats, and personal course conflicts), validation is structured around **four end-to-end student workflow scenarios** (`UC-01`–`UC-04`) rather than isolated API checks:

- **What is validated:** Whether a student using a standard desktop (`1440×900`) or mobile (`375×812`) browser can (1) inspect single-domain campus data (`UC-01`–`UC-03`) in one click without logging in and without invoking the LLM, (2) distinguish synthetic (`Sentetik veri`) and degraded (`Bu bilgi güncel olmayabilir`) states transparently, and (3) sign in via `/giris` and resolve a compound time-constrained question (*"10:30 dersimden sonra ringe yetişir miyim, bugün yemekte ne var?"*, `UC-04`) with grounded, formatted answers and visible tool telemetry badges.
- **Who validated & how:**
  - **Acceptance Criteria Author:** Yunus Emre Biçer defined measurable pass/fail criteria (`AC-01.1`..`AC-04.12`) in `docs/assignment3/Acceptance_Tests_and_Criteria.md` (v1.0) representing realistic TOBB ETÜ student expectations (including Turkish/English phrasing, weekend menus, end-of-service `22:30` shuttles, and strict shuttle-catchability arithmetic in `AC-04.6`).
  - **Execution & Evidence Verification:** Ahmet Sefa Efendioğlu executed all four scenarios end-to-end on the containerized 4-service Docker Compose stack (`redis`, `mcp-server`, `api-gateway`, `web`) in real Google Chrome (`Chrome/157.0.8103.79`) with pinned clocks (`CONNECTOR_FIXED_NOW`) and live Google Gemini (`AT-04` Run 2), capturing 16 screenshots and redacted network/container logs under `docs/assignment3/evidence/`. Murat Can Işık independently cross-checked the `AT-04` agent tool trace and outbound Gemini PII boundary (`PR #45`).
  - **Defect-Driven Validation Loop:** Validation caught a real user-facing defect in `AT-04` Run 1 (`AC-04.6` `FAIL` due to Monday `09:00` clock mismatch + raw `**` Markdown asterisks in the chat bubble), which led to `PR #48` (light Markdown rendering) and `PR #49` (Tuesday `12:10` test scenario alignment) before Run 2 passed (`4/4 PASS`).
- **Explicit Validation Boundaries & Limitations (Honest Disclosure):**
  1. **No External Student Usability Panel (`NFR-06`):** All validation runs were executed by team members acting as proxy student users. An independent 5-student empirical usability session with standardized SUS questionnaires was **not conducted** (`NFR-06` SUS score is recorded as `Not measured`).
  2. **Synthetic Campus Data Only (`R-1`):** Because official TOBB ETÜ SIS, dining, shuttle GPS, and library turnstile APIs and university SSO are unavailable, validation ran exclusively against deterministic mock connectors (`isSimulated: true`) and dev-only mock SSO. Live campus data accuracy and real institutional SSO integration remain unvalidated.
  3. **Deferred Scope Outside Validation:** Connector Health Card D (`FR-18`, `RV-02`), PostgreSQL audit logging (`FR-20`), and multi-instance horizontal scaling (`NFR-04`) were not implemented and are excluded from the passed acceptance set. *(Dashboard card-to-chat prefill for `FR-18` was implemented in `PR #80` / Delta `D-06` and verified via 12 unit tests and fixture-mode browser checks; see `docs/Delta_Design_and_Implementation_Report.md`.)*

The project employs a layered testing pyramid designed to validate functionality from isolated units to integrated multi-tier workflows:

```mermaid
flowchart TD
    E2E["End-to-End & Acceptance Validation (Chrome CDP + 4-Service Compose)
    AT-01..AT-04 Student Scenarios, Streaming UI, Mobile/Desktop Viewports"]
    Integration["Integration & Contract Testing (Vitest, Live Compose Smoke, Redis)
    Gateway-to-MCP, Circuit Breaker Injection, RESP2 Rate Limiter, SSE Proxy"]
    Unit["Automated Unit & Schema Testing (Vitest, Zod)
    Zod Input Validation, Intent Router Regex, PII Scrubbing, TTL Logic"]

    Unit --> Integration
    Integration --> E2E
```

#### A. Unit Testing
- **Scope:** Pure functions, deterministic business logic, regex matching, and schema validators.
- **Key Modules Tested:**
  - `apps/web/src/router/routeStudentQuery.ts`: Validates classification of natural language queries into `DIRECT_WIDGET` versus `LLM_AGENT` (`apps/web/tests/routeStudentQuery.test.ts`).
  - `apps/mcp-server/src/registry/toolDefinitions.ts` & `ToolDispatcher.ts`: Validates Zod schema bounds, parameter constraints, and authorization context guards (`tests/mcp-server/dispatcher.test.ts`).
  - `apps/api-gateway/src/auth/jwtVerifier.ts` & `tokenTermination.ts`: Validates signature verification, expiry checks, claim extraction, and header stripping (`apps/api-gateway/tests/jwtAuth.test.ts`).
  - `apps/api-gateway/src/rate-limiter/`: Validates sliding-window counter logic (`InMemoryRateLimiterStore` in Phase 2; `RedisRateLimiterStore` + `RespTcpRedisClient` added in PA3 with `InMemoryRateLimiterStore` fail-open fallback).
  - `packages/connectors/` (`InMemoryCacheStore`, `CircuitBreaker`, `ResilientConnectorExecutor`, deterministic fixtures): Validates seeded mock determinism, TTL cache semantics, stale-if-error fallback, and 3-state circuit breaker transitions (`tests/connectors/`).
  - `apps/mcp-server/src/agent/piiScrubber.ts`: Fail-closed in-memory PII regex scrubber validating redaction of student ID numbers, emails, and full names (`tests/mcp-server/piiScrubber.test.ts`).
- **Tooling:** Vitest (Node.js test runner) running offline in-memory with mock timers and synthetic fixtures.

#### B. Integration & Contract Testing
- **Scope:** Inter-service boundaries, HTTP headers, JSON-RPC envelopes, caching/resilience pipelines, and error handling.
- **Key Workflows Tested (Phase 2 In-Memory vs. PA3 Stub/Contract vs. Live Containerized E2E):**
  - **Phase 2 & PA3 Implemented (Local / Stub):** `packages/connectors` integration with `apps/mcp-server` `ToolDispatcher` (`tests/connectors/dispatcherIntegration.test.ts`), `InMemoryCacheStore` TTL and `isStale` flag propagation (`tests/connectors/resilientExecutor.test.ts`, `tests/connectors/cacheStores.test.ts`), 3-failure `OPEN` circuit breaker transitions (`tests/connectors/circuitBreaker.test.ts`), and Fastify Gateway HTTP contract/proxy tests (`POST /api/v1/query`, `POST /api/v1/chat/stream`, RESP2 TCP rate limiter against local in-process stub servers in `apps/api-gateway/tests/`).
  - **Live Containerized E2E (Implemented & Verified in PA3):** Full 4-service Docker Compose stack (`web` + `api-gateway` + `mcp-server` + `redis`) verified end-to-end across live Gateway → connector-backed MCP Server (`M-02`, `PR #26`), live Google Gemini agent stream (`M-04`..`M-08`, `PR #29`/`#34`–`#39`, `PR #44` egress), and live Docker Redis cache & rate-limit persistence (`A-02`, `PR #30`/`#31`) via headless Chrome CDP (`AT-01..AT-04` `4/4 PASS`), live `--mode=smoke` (`11/11 PASS`), `compose-4service-egress-smoke.txt`, and the `NFR-01`/`NFR-02` benchmark (`nfr-e2e-latency-cache-benchmark.txt`).
- **Tooling:** Vitest (unit, contract, and live Redis integration tests), Fastify in-process injection / acceptance smoke harness (`apps/api-gateway/scripts/run-acceptance-harness.mjs`), and 4-service Docker Compose + headless Chrome CDP for live E2E verification.

#### C. Security & Privacy Testing
- **Scope:** Perimeter defense, credential leaks, and data sanitization.
- **Methodology:**
  - Automated static analysis: Repository secret scanning (detecting accidental `.env` or credential commits).
  - Negative authorization testing: Submitting forged, expired, or unsigned JWTs; submitting spoofed `X-Authenticated-*` headers directly from client requests.
  - Outbound payload auditing: Intercepting outbound requests to the Gemini API adapter to verify 0% leakage of cleartext student names or ID numbers.

#### D. Performance & Load Testing
- **Scope:** Latency bounds, concurrency thresholds, and cache hit ratios.
- **Methodology:**
  - Synthetic workload generation: Simulating 20 concurrent authenticated students issuing repeated dashboard queries against cached endpoints (`get_cafeteria_menu`, `get_shuttle_schedule`, `get_library_occupancy`).
  - Measuring 95th percentile (P95) latency for cached responses versus uncached connector invocations and Redis cache hit ratio (`NFR-01`, `NFR-02`).
- **Tooling:** Custom concurrent Node.js benchmark script against containerized 4-service Compose (`docs/assignment3/evidence/deployment/nfr-e2e-latency-cache-benchmark.txt`).

#### E. Usability & User Experience (UX) Testing
- **Scope:** Intuitive navigation, response readability, and error transparency.
- **Methodology:**
  - Planned empirical protocol: Structured testing session with at least 5 representative student users evaluated via the standardized 10-item System Usability Scale (SUS) questionnaire (`Not measured` in PA3/closure; see §1.2.1).
  - Executed viewport & navigation audit: Chrome CDP inspection at `1440×900` (desktop) and `375×812` (mobile) confirming single-click access to the 3 implemented public dashboard cards without horizontal overflow (`scrollWidth <= 375`).

### 1.3 Automated vs. Manual Testing Matrix

| Architectural Subsystem | Test Scope | Testing Type | Execution Tool / Method | Frequency / Trigger |
| :--- | :--- | :---: | :--- | :--- |
| **Intent Router (`apps/web`)** | 40-query bilingual classification benchmark + heldout set | **Automated** | Vitest unit test suite | Pre-commit / PR into `dev` |
| **Tool Registry (`apps/mcp-server`)** | Zod input schema validation & error codes | **Automated** | Vitest JSON-RPC contract tests | Pre-commit / PR into `dev` |
| **API Gateway Auth (`apps/api-gateway`)** | JWT verification, header stripping, 401 handling | **Automated** | Vitest + Fastify `inject()` HTTP assertions | Pull Request review into `dev` |
| **Rate Limiter (`apps/api-gateway`)** | 30 req/min sliding window & 429 response (Memory + Redis RESP2) | **Automated** | Vitest atomic counter & TCP RESP tests | Pull Request review into `dev` |
| **Connectors (`packages/connectors`)** | Mock seed reproducibility & data contracts | **Automated** | Vitest deterministic fixture tests | Pre-commit / PR into `dev` |
| **Data Resilience (`packages/connectors`)** | Stale-if-error fallback & 3-state circuit breaker | **Automated** | Fault-injection integration tests | Pre-merge verification |
| **PII Scrubber (`apps/mcp-server`)** | Redaction of names, emails, and student IDs | **Automated** | RegEx injection unit test suite | Pre-merge verification |
| **Dashboard UI (`apps/web`)** | Single-click access, card rendering & `375 px` viewport | **Semi-Automated / Manual** | Chrome CDP E2E & visual screenshot audit | Release candidate milestone |
| **Conversational Chat (`apps/web`)** | SSE streaming display, Markdown & tool latency badges | **Semi-Automated / Manual** | Chrome CDP live Gemini verification (`AT-04`) | Release candidate milestone |
| **System Usability Scale (`apps/web`)** | Student user satisfaction (`≥ 70` SUS) | **Manual** | 5-user empirical testing session *(Not measured)* | Deferred post-closure |
| **Docker Deployment (`root`)** | Clean startup via `docker compose up --build`, `S-06` isolation | **Automated / Manual** | Compose smoke & `--mode=smoke` harness | Release candidate & demo |

---

## 2. Quality Factors & Metrics

In accordance with BIL 481 Project Assignment 2, the 5 December closure requirements, and Demo deliverable `D-03`, the QA Plan defines **four primary quality factors**, specifying each metric's **measurement method/formula**, **target threshold**, **applicable standard**, **linked requirement(s)**, **linked test case(s)**, and **actual observed value**:

| Quality Factor | Metric & Formula / Method | Target Threshold | Applicable Standard | Linked Requirement(s) | Linked Test Case(s) | Actual Observed Value |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| **1. Performance** | **Cached P95 Response Latency:** `inf { t : P(Latency ≤ t) ≥ 0.95 }` across 20 concurrent users | `< 250 ms` (cached) | ISO/IEC 25010 *(Performance Efficiency — Time Behaviour)* | **NFR-01** | `TC-01`, `TC-02`, `TC-03`, `AT-01`..`AT-03` | **`44.41 ms`** cached P95 (`44.26 ms` overall across `500` reqs, `0` errors; `nfr-e2e-latency-cache-benchmark.txt`) |
| **1. Performance** | **Upstream Connector Cutoff Timeout:** max wall time per live connector call | `≤ 800 ms` cutoff (`0` hangs) | ISO/IEC 25010 *(Performance Efficiency — Time Behaviour)* | **NFR-01** | `TC-06` | **`~800 ms`** enforced by `UPSTREAM_TIMEOUT_MS=800` in `ResilientConnectorExecutor` (`tests/connectors/`) |
| **1. Performance** | **Redis Cache Hit Ratio:** `(Cache_Hits / Total_Read_Requests) × 100%` | `≥ 90%` under repeat workload | ISO/IEC 25010 *(Performance Efficiency — Resource Utilization)* | **NFR-02**, **FR-09** | `TC-01`..`TC-03`, `AT-01`..`AT-03` | **`99.4%`** (`497 CACHE_HIT`, `3 LIVE` in `500`-req burst benchmark) |
| **2. Reliability** | **Cascading Failure Degradation Index (`D_cascade`):** `((P95_isolated - P95_baseline) / P95_baseline) × 100%` | `≤ 10%` latency increase on healthy tools | ISO/IEC 25010 *(Reliability — Fault Tolerance)* | **NFR-03** | `TC-06` | **`1.4%` at connector tier** (`1.085 ms` → `1.101 ms`, `evidence/connectors/connector-benchmark.txt`, Arda, 30 Nov, `RV-10`); **end-to-end `D_cascade` `Not measured`** *(functional isolation verified in `TC-06` & `AT-03`)* |
| **2. Reliability** | **Stale Fallback & Circuit Breaker Response:** `isStale: true` propagation on failure; `OPEN` state after `3` consecutive failures for `60 s` | `100%` stale flag; `≤ 850 ms` timeout fallback; `< 50 ms` open-circuit | ISO/IEC 25010 *(Reliability — Availability & Recoverability)* | **NFR-03**, **FR-10**, **FR-11** | `TC-06`, `AT-03` (Step 7) | **Pass:** `~800 ms` timeout fallback, `~1 ms` open-circuit (`tests/connectors/`); live `AT-03` Step 7 served `source="STALE"`, `isStale=true` |
| **3. Security** | **Perimeter Token Isolation & Rejection Rate:** `%` of downstream requests carrying raw `Authorization: Bearer` + `%` of invalid/forged tokens rejected with `401` | `0%` raw JWT downstream (`100%` termination); `100%` `401` rejection | ISO/IEC 25010 *(Security — Confidentiality & Integrity)*; OWASP ASVS v4.0 *(V2, V3, V4)* | **NFR-05**, **FR-07**, **FR-08** | `TC-04`, `TC-07`, `AT-04` (Steps 1, 8, 9) | **Pass:** `0` raw JWTs forwarded across `25` gateway tests + `12/12` stub self-test + live `AT-04`; `100%` `401` on expired/tampered/forged requests; `429` on 31st req |
| **3. Security** | **Outbound LLM PII Leakage Count:** count of unmasked student IDs, names, or emails in payloads sent to Gemini | `0` leaks | ISO/IEC 25010 *(Security — Confidentiality)*; KVKK *(Law No. 6698, Art. 12)* | **NFR-05**, **FR-14** | `TC-08`, `AT-04` (Steps 4, 6) | **Pass:** `0` cleartext student ID, name, email, JWT, or API key leaks in `piiScrubber.test.ts`, `PR #45` curl trace, and `AT-04` Run 2 logs |
| **4. Usability** | **System Usability Scale (SUS) Score:** standardized 10-item questionnaire (0–100) across ≥ 5 student testers | `Mean SUS ≥ 70` | ISO/IEC 25010 *(Usability — Operability)*; ISO 9241-11 | **NFR-06** | `AT-01`..`AT-04` *(planned empirical protocol)* | **`Not measured`** *(no independent 5-student SUS session conducted; see §1.2.1)* |
| **4. Usability** | **Navigational Click Distance & Mobile Viewport Fit:** clicks from `/` to inspect public campus cards + card-to-chat handoff + horizontal overflow at `375 px` | `1` click (no vertical scroll on desktop); `0 px` overflow (`scrollWidth ≤ 375`) | ISO/IEC 25010 *(Usability — User Interface Aesthetics)*; WCAG 2.1 Level AA *(1.4.10 Reflow)* | **NFR-07**, **FR-18** | `TC-05`, `cardQuestions.test.ts`, `AT-01` (Step 9), `AT-02`, `AT-03` | **Partial Pass:** `1` click for 3 public cards (`Menu`, `Shuttle`, `Library`), `1` click from card to chat draft via *"Asistana sor"* (`PR #80`, `RV-01`), & `375 px` `scrollWidth=375` (`0 px` overflow) PASS; only Connector Health Card D (`RV-02`) not implemented |

### 2.1 Performance (NFR-01, NFR-02)
- **Description:** Measures the ability of the MCP Server and Gateway tiers to resolve data requests with minimal latency and high cache efficiency under representative concurrent student loads.
- **Measurement Metric & Formula:**
  - `P95 Latency = inf { t : P(Latency ≤ t) ≥ 0.95 }`
  - `Cache Hit Ratio = (Cache_Hits / Total_Read_Requests) × 100%`
- **Applicable Standard:** ISO/IEC 25010 — *Performance Efficiency (Time Behaviour & Resource Utilization)*.
- **Measurement Protocol:** 20 concurrent authenticated students executing repeated requests against cached endpoints (`get_cafeteria_menu`, `get_shuttle_schedule`, `get_library_occupancy`) on the 4-service Docker Compose stack. Upstream live connector queries enforce an absolute cutoff timeout of `800 ms` (`UPSTREAM_TIMEOUT_MS`). External LLM inference time is decoupled and tracked separately.
- **Pass Threshold:** P95 latency `< 250 ms` for cached tool lookups; `≤ 800 ms` upstream cutoff; cache hit ratio `≥ 90%`.
- **Actual Observed Value:** **`44.41 ms`** cached P95 (`500` requests, `0` errors, `574.8 req/s`) and **`99.4%`** cache hit ratio (`docs/assignment3/evidence/deployment/nfr-e2e-latency-cache-benchmark.txt`).

### 2.2 Reliability & Fault Isolation (NFR-03, FR-10, FR-11)
- **Description:** Evaluates the resilience of the architecture when upstream campus services experience total blackholing, network timeouts, or malformed data feeds.
- **Measurement Metric & Formula:**
  - `D_cascade = ((P95_Latency_isolated - P95_Latency_baseline) / P95_Latency_baseline) × 100%`
  - Stale fallback latency (`≤ 850 ms` on hanging upstream timeout; `< 50 ms` while circuit is `OPEN`) and `100%` `isStale: true` flag accuracy.
- **Applicable Standard:** ISO/IEC 25010 — *Reliability (Fault Tolerance, Availability, Recoverability)*.
- **Measurement Protocol:** Induce complete failure (HTTP 500 or timeout) on one connector (e.g., Library or Cafeteria). Verify that:
  1. The failing service serves cached data flagged with `"isStale": true` and its original cache timestamp (`FR-10`).
  2. After 3 consecutive failures, the circuit breaker transitions to `OPEN` for 60 seconds, short-circuiting subsequent calls without upstream network overhead (`FR-11`).
  3. Healthy sibling connectors remain unaffected (`NFR-03`).
- **Pass Threshold:** `D_cascade ≤ 10%`; `100%` stale flag propagation; `≤ 850 ms` timeout fallback; `< 50 ms` open-circuit fallback.
- **Actual Observed Value:** Functional fault isolation, `~800 ms` timeout fallback, `~1 ms` open-circuit fallback, and live Compose `AT-03` Step 7 `STALE` serving **Pass**; `D_cascade` measured at **`1.4%`** at the connector tier (`evidence/connectors/connector-benchmark.txt`, Arda, 30 Nov, `RV-10`), while end-to-end `D_cascade` through gateway and MCP HTTP remains **`Not measured`**.

### 2.3 Security & Perimeter Integrity (NFR-05, FR-07, FR-14)
- **Description:** Guarantees that student credentials and personal identity are protected at the perimeter and never transmitted across untrusted boundaries or to third-party AI APIs.
- **Measurement Metrics:**
  - **Token Isolation Rate:** `(Downstream_Requests_With_Raw_JWT / Total_Downstream_Requests) × 100%` (target `0%`).
  - **PII Leakage Count:** Number of unmasked student identifiers (Student ID, Full Name, Email) detected in prompts dispatched to the Google Gemini API (target `0`).
  - **Perimeter Rejection Rate:** Percentage of invalid, expired, tampered, or spoofed auth requests rejected with HTTP `401` (target `100%`).
- **Applicable Standard:** ISO/IEC 25010 — *Security (Confidentiality & Integrity)*; OWASP ASVS v4.0 *(V2 Authentication, V3 Session Management, V4 Access Control)*; KVKK *(Turkish Personal Data Protection Law No. 6698, Art. 12)*.
- **Measurement Protocol:** Execute automated gateway and PII scrubber test suites (`apps/api-gateway/tests/`, `tests/mcp-server/piiScrubber.test.ts`), stub self-test harness (`--mode=stub-self-test`), and live 4-service Compose negative security checks (`AT-04` Steps 1, 8, 9; `sefa-security-checks.txt`; `compose-4service-egress-smoke.txt`).
- **Pass Threshold:** `100%` token termination at Gateway perimeter; `0` raw tokens downstream; `0` unmasked student PII strings in AI prompts; `100%` rejection (`401`) of invalid/tampered tokens.
- **Actual Observed Value:** **Pass** — `0` raw JWT leaks, `0` PII/API-key leaks in `AT-04` Run 2 and `PR #45`, `100%` `401` rejection, and `S-06` Docker network isolation verified (`web` and host cannot reach `mcp-server:3001` or `redis:6379`).

### 2.4 Usability & User Efficiency (NFR-06, NFR-07, FR-18)
- **Description:** Quantifies the ease of use, interface intuitiveness, mobile responsiveness, and navigational speed for university students accessing everyday campus information.
- **Measurement Metrics:**
  - **SUS Score:** Composite System Usability Scale score (scale 0–100) calculated from standardized 10-question post-test student surveys.
  - **Navigational Click Distance & Reflow:** Number of clicks to inspect public campus cards from `/` and mobile horizontal overflow at `375×812`.
- **Applicable Standard:** ISO/IEC 25010 — *Usability (Operability & User Interface Aesthetics)*; ISO 9241-11 *(Ergonomics of Human-System Interaction)*; WCAG 2.1 Level AA *(Success Criterion 1.4.10 Reflow)*.
- **Measurement Protocol:** Planned: structured evaluation sessions with 5 TOBB ETÜ student testers. Executed: Chrome CDP desktop (`1440×900`) and mobile (`375×812`) inspection during `AT-01`–`AT-04` plus `PR #33` route-selector accessibility fix.
- **Pass Threshold:** Mean SUS `≥ 70`; `1` click to view public dashboard cards; `0 px` horizontal overflow at `375 px`.
- **Actual Observed Value:** Mobile `375 px` reflow (`scrollWidth = 375 <= 375`), 1-click access to the 3 implemented public cards, and 1-click card-to-chat draft prefill (*"Asistana sor"*, `PR #80` / Delta `D-06`, 12 unit tests) **Pass**; empirical 5-student SUS score is **`Not measured`**; only `FR-18` Connector Health Card D (`RV-02`) remains unimplemented.

### 2.5 Quality Metric ↔ NFR ↔ Risk Mapping

The table below links each quality factor and metric to its requirements, architectural mitigation, and the project risk IDs defined in `docs/Project_Plan_Document.md §6` (aligned with `docs/SAD.md`):

| Quality Factor & Metric | Linked NFR / FR | Architectural Mitigation | Linked Project Risk(s) (`Project Plan §6`) | Verification / Current Status |
| :--- | :--- | :--- | :--- | :--- |
| **Performance — Cached P95 (`< 250 ms`) & Cache Hit Ratio (`≥ 90%`)** | `NFR-01`, `NFR-02`, `FR-09`, `FR-16` | Direct fast-path (`DIRECT_WIDGET`) bypassing LLM + Redis per-domain TTL caching (`3600s` / `120s` / `60s` / `300s`) | **R-2** *(external service slowness / cache expiry)*, **R-3** *(Gemini quota/latency)* | **Pass** (`44.41 ms` P95, `99.4%` hit ratio) |
| **Reliability — Stale Fallback, Circuit Breaker & `D_cascade`** | `NFR-03`, `FR-10`, `FR-11`, `FR-12` | `ResilientConnectorExecutor` (`800 ms` timeout, `3 × TTL` Redis retention) + per-connector 3-state `CircuitBreaker` + deterministic mock fixtures | **R-1** *(no live campus API access)*, **R-2** *(upstream outage)* | **Pass** on functional isolation & stale serving (`TC-06`, `AT-03`); `D_cascade` **`1.4%`** at connector tier (`RV-10`), end-to-end **`Not measured`** |
| **Security — Token Isolation, Rejection & PII Scrubbing** | `NFR-05`, `FR-07`, `FR-08`, `FR-14` | Fastify perimeter `tokenTermination` (`0` JWT forwarded), 3-network Compose isolation (`edge`/`internal`/`egress`), fail-closed `PiiScrubber`, Redis rate limiter | **R-5** *(unintended exposure of tokens, secrets, or PII to LLM)* | **Pass** (`TC-04`, `TC-07`, `TC-08`, `AT-04`; `0` leaks) |
| **Agent Grounding & Contract Integrity** | `FR-01`, `FR-13`, `FR-17`, `FR-19` | Strict Zod tool schemas, low-temperature Gemini function calling grounded in tool outputs, tool telemetry badges, `API Contract v1.1` | **R-4** *(LLM hallucination)*, **R-9** *(module integration failure)* | **Pass** (`AT-04` Run 2 verified `12:20`/`12:30` grounding & `3` tool badges; `FR-13` `9/10` benchmark `PR #74`) |
| **Usability — SUS Score & Responsive Layout** | `NFR-06`, `NFR-07`, `FR-18` | Responsive Next.js dual-view layout (`/`, `/giris`, `/asistan`), card-to-chat *"Asistana sor"* link (`PR #80`), explicit `Sentetik veri` / stale banners, light Markdown rendering (`PR #48`) | **R-6** *(scope exceeds 70 person-hour budget — SUS & Card D deferred)* | **Partial:** `375 px` reflow (`AT-01`) & card-to-chat prefill (`PR #80`) **Pass**; 5-student SUS **`Not measured`** |

---

## 3. Test Plan

### 3.1 Test Plan Schedule & Execution Summary (TC-01 to TC-08, AT-01 to AT-04)

The core verification baseline (`TC-01` to `TC-08`) and acceptance validation suite (`AT-01` to `AT-04`) cover all four campus domains, security perimeter invariants, resilience mechanics, and end-to-end student workflows. Full preconditions, step-by-step inputs, expected outcomes, and execution logs for `TC-01`–`TC-08` are maintained in **[Appendix A](#appendix-a-detailed-core-test-case-specifications-tc-01-to-tc-08)**; acceptance run details are recorded in `docs/assignment3/Test_Results_Report.md`.

```mermaid
flowchart LR
    subgraph DataPath["Deterministic Data Path (UC-01, 02, 03)"]
        TC01["TC-01: Cafeteria Menu"]
        TC02["TC-02: Shuttle Route"]
        TC03["TC-03: Library Occupancy"]
        TC06["TC-06: Stale Cache Fallback"]
    end

    subgraph SecurityPath["Perimeter & Identity (UC-04)"]
        TC04["TC-04: Schedule Auth"]
        TC07["TC-07: JWT Validation"]
    end

    subgraph AgentPath["Routing & AI Agent (UC-04)"]
        TC05["TC-05: Intent Router"]
        TC08["TC-08: Multi-Tool Synthesis"]
    end
```

| Test ID | Linked Requirement(s) | Method | Test Level | Planned Date | Actual Execution Date | Status | Full Specification |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| **`TC-01`** | FR-01, FR-03, NFR-01 | Automated (T) | Unit / Integration | 14 Nov 2026 (PA2) / 22 Nov (PA3) | 15 Nov 2026 (unit) · 22 Nov 2026 (E2E) | **Pass** | [Appendix A — TC-01](#tc-01-cafeteria-daily-menu-validation--availability) |
| **`TC-02`** | FR-01, FR-04, NFR-01 | Automated (T) | Unit / Integration | 14 Nov 2026 (PA2) / 22 Nov (PA3) | 15 Nov 2026 (unit) · 22 Nov 2026 (E2E) | **Pass** | [Appendix A — TC-02](#tc-02-campus-shuttle-timetable-bounds--invalid-route-rejection) |
| **`TC-03`** | FR-01, FR-05, FR-12 | Automated (T) | Unit / Integration | 14 Nov 2026 (PA2) / 22 Nov (PA3) | 15 Nov 2026 (unit) · 22 Nov 2026 (E2E) | **Pass** | [Appendix A — TC-03](#tc-03-real-time-library-occupancy--simulation-flagging) |
| **`TC-04`** | FR-01, FR-06, FR-07, NFR-05 | Automated (T) | Security / Integration | 15 Nov 2026 (PA2) / 22 Nov (PA3) | 15 Nov 2026 (unit) · 22 Nov 2026 (Compose) | **Pass** | [Appendix A — TC-04](#tc-04-student-timetable-authorization--parameter-injection-prevention) |
| **`TC-05`** | FR-16, NFR-01 | Automated (T) | Unit / Benchmark | 14 Nov 2026 (PA2) / 22 Nov (PA3) | 14 Nov 2026 (unit) · 22 Nov 2026 (heldout + E2E) | **Pass** | [Appendix A — TC-05](#tc-05-bilingual-deterministic-intent-router-classification-benchmark) |
| **`TC-06`** | FR-09, FR-10, FR-11, NFR-03 | Automated (T) | Integration / Fault Injection | 15 Nov 2026 (PA2) / 22 Nov (PA3) | 15 Nov 2026 (in-mem) · 21–22 Nov 2026 (Redis + Compose) | **Pass** *(Arda `≤ 850 ms` note applied)* | [Appendix A — TC-06](#tc-06-connector-fault-isolation-circuit-breaking--stale-fallback) |
| **`TC-07`** | FR-07, FR-08, NFR-05 | Automated (T, I) | Security / Integration | 15 Nov 2026 (PA2) / 20–22 Nov (PA3) | 15 Nov 2026 (unit) · 20 & 22 Nov 2026 (Compose + Redis) | **Pass** | [Appendix A — TC-07](#tc-07-perimeter-authentication-token-termination--security-isolation) |
| **`TC-08`** | FR-13, FR-14, NFR-05 | Automated & Manual (T, D) | Integration / E2E | 26 Nov 2026 (PA3 plan) | 22 Nov 2026 (`PR #45` + `AT-04` Run 2) | **Pass** | [Appendix A — TC-08](#tc-08-ai-agent-multi-tool-planning--pii-sanitization) |
| **`AT-01`** | FR-01, FR-03, FR-09, FR-12, FR-16, FR-18, FR-19, NFR-07 | Chrome CDP E2E (T, D) | Acceptance (Validation) | 26 Nov 2026 (PA3 plan) | 22 Nov 2026 (`15:39:15Z`) | **Pass** | `Test_Results_Report.md §1.2` |
| **`AT-02`** | FR-01, FR-04, FR-09, FR-12, FR-16, FR-18, FR-19 | Chrome CDP E2E (T, D) | Acceptance (Validation) | 26 Nov 2026 (PA3 plan) | 22 Nov 2026 (`15:39:39Z`) | **Pass** | `Test_Results_Report.md §1.2` |
| **`AT-03`** | FR-01, FR-05, FR-09, FR-10, FR-12, FR-16, FR-18, FR-19, NFR-03 | Chrome CDP E2E (T, D) | Acceptance (Validation) | 26 Nov 2026 (PA3 plan) | 22 Nov 2026 (`15:41:15Z`) | **Pass** | `Test_Results_Report.md §1.2` |
| **`AT-04`** | FR-01, FR-06, FR-07, FR-13..17, FR-19, NFR-05 | Chrome CDP E2E + Real Gemini (T, D) | Acceptance (Validation) | 26 Nov 2026 (PA3 plan) | 22 Nov 2026 (`16:02Z` Run 1 `FAIL` → `16:39:46Z` Run 2 `PASS`) | **Pass** *(Run 2)* | `Test_Results_Report.md §1.2–1.3` |

*Note on Planned vs. Actual Dates:* Planned dates reflect the Assignment 2 team schedule (14–15 Nov) and Assignment 3 team plan (first full `AT-01..04` run targeted for 26 Nov). Actual execution completed 4 days ahead of the PA3 target on 22 Nov 2026 (see `docs/Project_Plan_Document.md §12–13`).

---

### 3.2 Bug Tracking & Defect Management

To maintain traceability and rigorous software quality across the development lifecycle, all defects, regression bugs, and test failures are managed through **GitHub Issues** and **Pull Requests** in the project repository (`cmuratt/BIL481-2026-Project`).

#### 3.2.1 Defect Severity Classification

Defects identified during automated testing or manual inspections are categorized according to four standardized severity tiers:

| Severity Level | Label | Criteria & Impact | Resolution SLA |
| :--- | :--- | :--- | :---: |
| **S1 (Blocker)** | `severity:blocker` | Total system crash, perimeter authentication bypass, exposure of unmasked student PII/tokens, or complete inability to run `docker compose up`. | Immediate (≤ 24 hours) |
| **S2 (Critical)** | `severity:critical` | Core functional failure without workaround (e.g., circuit breaker failing to trip, intent router misclassifying 100% of compound queries, MCP schema rejection of valid inputs). | ≤ 48 hours |
| **S3 (Major)** | `severity:major` | Feature degradation with viable workaround (e.g., stale cache timestamp formatting anomaly, minor latency exceeding 250 ms target under load). | ≤ 5 days |
| **S4 (Minor)** | `severity:minor` | Cosmetic defects, minor UI alignment anomalies across mobile viewports, non-critical documentation spelling errors. | Next milestone release |

#### 3.2.2 Defect Lifecycle & Resolution Flow

```mermaid
stateDiagram-v2
    [*] --> New: Issue Created (QA / Developer)
    New --> Triaged: Severity & Assignee Confirmed
    Triaged --> InProgress: Fix Implementation Branch
    InProgress --> InReview: Pull Request Opened into dev
    InReview --> Verified: QA Lead Verifies Fix & Test Passes
    Verified --> Closed: PR Merged into dev
    InReview --> Triaged: Test Fails / Rework Required
    Closed --> [*]
```

1. **New:** Defect is discovered, documented via the GitHub Issue Bug Report Template ([Appendix B](#appendix-b-standardized-github-issue-bug-report-template)), and labeled with component and severity tags.
2. **Triaged:** QA Lead (Ahmet Sefa) verifies reproducibility, confirms severity level, and assigns the issue to the relevant component owner (Murat, Yunus, Arda, or Sefa).
3. **In Progress:** Assignee creates an isolated fix branch (`fix/issue-<number>-<description>`) and writes a failing regression test before implementing the fix.
4. **In Review:** Pull Request is submitted against the `dev` integration branch referencing the issue (`Fixes #<number>`).
5. **Verified:** QA Lead executes the automated test suite, verifies that the regression test passes, and reviews the PR diff.
6. **Closed:** PR is approved and merged into `dev`; issue is closed with an automated closure comment.

#### 3.2.3 GitHub Issue Bug Report Template

All team members use the standardized Markdown defect template (Summary, Affected Component & Requirement, Severity, Steps to Reproduce, Expected vs. Actual Behavior, Environment Context) provided in **[Appendix B: Standardized GitHub Issue Bug Report Template](#appendix-b-standardized-github-issue-bug-report-template)**.

---

## 4. Traceability, Acceptance Mapping & Release Gate Checklist

### 4.1 Requirement & Use Case Traceability Matrix

The table below maps each of the 4 defined Quality Factors and the 8 Core Test Cases directly to the authoritative Requirements Document (`FR-01` to `FR-20`, `NFR-01` to `NFR-09`) and the 4 Use Cases:

| Verification Item | Target Subsystem | Linked Requirement(s) | Linked Use Case | Linked AT (A3) | Verification Method | Current Status / Milestone |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **QF-1: Performance** | MCP Server & Gateway | NFR-01, NFR-02 | All UCs | `AT-01`..`AT-04` | Measurement (M) | **Pass (Burst Benchmark)** — `44.41 ms` cached P95, `99.4%` hit ratio (`500` reqs, `nfr-e2e-latency-cache-benchmark.txt`) |
| **QF-2: Reliability** | Redis Cache & Circuit Breaker | NFR-03, FR-10, FR-11 | UC-01..UC-03 | `AT-01`..`AT-03` | Test (T) | **Pass (Functional)** — Unit/Redis + live `AT-03` Step 7 `STALE` fallback verified; `D_cascade` `Not measured` |
| **QF-3: Security** | Fastify Gateway & PII Filter | NFR-05, FR-07, FR-14 | UC-04 | `AT-04` | Test (T), Inspection (I) | **Pass** (Gateway + PII Unit + `PR #45` Curl + Live Chrome `AT-04`, `0` PII/JWT/key leaks) |
| **QF-4: Usability** | Next.js Dual-View Client | NFR-06, NFR-07, FR-18 | UC-01 to UC-04 | `AT-01`..`AT-04` | Demonstration (D), Inspection | **Mobile/Guest Layout Pass (`AT-01` 375 px); 5-User SUS `Not measured`** |
| **TC-01** | Dining Connector & Tool | FR-01, FR-03 | UC-01 | `AT-01` | Unit / Integration / Chrome E2E (T) | **Pass** (Vitest + Live `AT-01`) |
| **TC-02** | Shuttle Connector & Tool | FR-01, FR-04 | UC-02 | `AT-02` | Unit / Integration / Chrome E2E (T) | **Pass** (Vitest + Live `AT-02` incl. 22:30 empty state) |
| **TC-03** | Library Connector & Tool | FR-01, FR-05, FR-12 | UC-03 | `AT-03` | Unit / Integration / Chrome E2E (T) | **Pass** (Vitest + Live `AT-03`) |
| **TC-04** | Schedule Tool Auth Context | FR-06, FR-07 | UC-04 | `AT-04` | Security Integration / E2E (T) | **Pass** (Vitest + 4-Service Compose `AT-04` Steps 1, 8) |
| **TC-05** | Bilingual Intent Router | FR-16 | UC-01 to UC-04 | `AT-01`..`AT-04` | Unit Benchmark / Chrome E2E (T) | **Pass** (`routeStudentQuery*.test.ts` + Live `AT-01..04`) |
| **TC-06** | Stale Cache & Circuit Breaker | FR-09, FR-10, FR-11 | UC-01..UC-03 | `AT-01`..`AT-03` | Fault Injection / E2E (T) | **Pass** (Unit/Redis `7/7` + Live `AT-03` Step 7 `STALE`) |
| **TC-07** | Gateway JWT & Token Stripping | FR-07, FR-08, NFR-05 | UC-04 | `AT-04` | Security Unit/Contract + 4-Service Compose (T, I) | **Pass** (`25` gateway tests + `AT-04` Steps 8, 9 + `429` Redis smoke) |
| **TC-08** | AI Multi-Tool & PII Scrubbing | FR-13, FR-14 | UC-04 | `AT-04` | Integration / Chrome E2E (T, D) | **Pass** (Unit/Stub + `PR #45` Curl + Live Chrome `AT-04` Run 2 Tuesday `12:10` + `PR #48` Markdown, `0` leaks) |
| **AT-01..AT-03** | Acceptance Tests (`UC-01..03`) | FR-01, 03–05, 09, 10, 12, 15, 16, 18, 19, NFR-07 | `UC-01..03` | — | Chrome CDP + 4-Service Compose | **`PASS` (`3/3`)** — `docs/assignment3/Test_Results_Report.md` v1.2 |
| **AT-04** | Acceptance Test (`UC-04`) | FR-01, 06, 07, 13–17, 19, NFR-05 | `UC-04` | `TC-04`, `TC-05`, `TC-07`, `TC-08` | Chrome CDP + 4-Service Compose | **`PASS` (Run 2, `4/4` complete)** — AT `v0.7` (`12:10` Tue) + `PR #48` Markdown + `--mode=smoke` (`11/11`) |

### 4.2 Assignment 2 Final Submission & Quality Gate Checklist

As Release & QA Lead, Ahmet Sefa Efendioğlu maintained the following quality gate checklist to verify repository and deliverable integrity prior to the Assignment 2 submission deadline (15 November 2026, 23:59 UTC+3):

| Quality Gate Item | Verification Criterion | Responsible Lead | Status |
| :--- | :--- | :--- | :---: |
| **1. Design Document Completeness** | Contains TOC, first-page Contributors, document-specific Task Matrix (estimated vs. actual), System Overview, Section 2.1–2.4, 4 Use Cases (`UC-01`..`UC-04`), and Technology Comparisons. | Murat Can Işık (Integrator) | Verified |
| **2. QA Plan Completeness** | Contains TOC, first-page Contributors, document-specific Task Matrix (no double-counted hours), QA Strategy, 4 measurable Quality Factors, TC-01..TC-08, and Bug Tracking flow. | Ahmet Sefa Efendioğlu | Verified |
| **3. Contract & Schema Integrity** | All 4 MCP tool names (`get_cafeteria_menu`, `get_shuttle_schedule`, `get_library_occupancy`, `get_course_schedule`) and TTLs (`3600s`, `120s`, `60s`, `300s`) match Requirements Document; `studentId` excluded from `get_course_schedule` client parameters. | Murat Can Işık & Ahmet Sefa Efendioğlu | Verified |
| **4. Honest Implementation Reporting** | Working Phase 2 skeletons (`apps/mcp-server`, `apps/web`, `apps/api-gateway`, `packages/connectors`) are clearly separated from Phase 3 planned features; unexecuted tests are marked `Planned / Not Run`. | Entire Team | Verified |
| **5. Repository Build & Test Gate** | `npm run build` compiles all TypeScript workspaces with 0 errors; `npm test` (`vitest run`) executes offline with 100% pass rate (146 passing tests in PA2; 373 passing tests in PA3); zero `.env` or secret tokens committed to Git. | Ahmet Sefa Efendioğlu | Verified |
| **6. Git Attribution & Traceability** | Descriptive commits pushed by all 4 team members (`@cmuratt`, `@YunusEmre113`, `@ardacelik11`, `@Sefa-Efendioglu`) with clear module ownership and section handoffs (`docs/_sections/`). | Entire Team | Verified |

---

## Appendix A: Detailed Core Test Case Specifications (TC-01 to TC-08)

*Referenced from [Section 3.1](#31-test-plan-schedule--execution-summary-tc-01-to-tc-08-at-01-to-at-04).*

### TC-01: Cafeteria Daily Menu Validation & Availability
- **Test ID:** `TC-01`
- **Linked Requirement(s):** FR-01, FR-03, NFR-01
- **Linked Use Case:** UC-01 (Yemekhane Menüsü Sorgulama)
- **Test Level / Type:** Unit / Integration (Automated)
- **Responsible Lead:** Arda Çelik / Murat Can Işık
- **Preconditions:** MCP server is running; Cafeteria connector is configured in mock mode (`CAFETERIA_CONNECTOR_MODE=mock`).
- **Test Input / Execution Steps:**
  1. Dispatch JSON-RPC tool call `tools/call` with name `get_cafeteria_menu` and argument `{ "date": "2026-11-16" }` (a Monday).
  2. Inspect response envelope and fields.
  3. Dispatch second call with date set to a weekend: `{ "date": "2026-11-22" }`.
- **Expected Result:**
  - Weekday call returns JSON object with `available: true`, `lunch` and `dinner` objects, valid non-empty soup/main dish strings, and `calories > 0`.
  - Weekend call returns `available: false` with a clear descriptive message (`unavailableReason`) without throwing an exception.
- **Actual Result (Phase 2 / PA3):** Passed (Verified against sample mock handler in `tests/mcp-server/dispatcher.test.ts`, seeded dining connector in `tests/connectors/mockConnectors.test.ts`, and live Chrome `AT-01`).
- **Status:** **Pass**

---

### TC-02: Campus Shuttle Timetable Bounds & Invalid Route Rejection
- **Test ID:** `TC-02`
- **Linked Requirement(s):** FR-01, FR-04, NFR-01
- **Linked Use Case:** UC-02 (Ring Saatleri Sorgulama)
- **Test Level / Type:** Unit / Integration (Automated)
- **Responsible Lead:** Arda Çelik / Murat Can Işık
- **Preconditions:** System clock calibrated to Türkiye Time (UTC+3); Shuttle connector active in mock mode.
- **Test Input / Execution Steps:**
  1. Invoke tool `get_shuttle_schedule` with argument `{ "route": "MAIN_RING" }` at 12:00:00.
  2. Inspect `nextDepartures` array in response.
  3. Invoke tool `get_shuttle_schedule` with invalid argument `{ "route": "INVALID_EXPRESS_LINE" }`.
- **Expected Result:**
  - All departure timestamps in `nextDepartures` are strictly later than 12:00:00 (chronologically sorted; no past departures).
  - Invalid route argument fails Zod schema validation immediately and returns JSON-RPC error code `-32602 (Invalid params)` with an enumerated list of valid routes (`MAIN_RING`, `METRO_LINE`, `DORMITORY_LINE`).
- **Actual Result (Phase 2 / PA3):** Passed (Verified against Zod schema and mock departures in `tests/mcp-server/dispatcher.test.ts`, `tests/connectors/mockConnectors.test.ts`, and live Chrome `AT-02`).
- **Status:** **Pass**

---

### TC-03: Real-Time Library Occupancy & Simulation Flagging
- **Test ID:** `TC-03`
- **Linked Requirement(s):** FR-01, FR-05, FR-12
- **Linked Use Case:** UC-03 (Kütüphane Doluluğu Görüntüleme)
- **Test Level / Type:** Unit / Integration (Automated)
- **Responsible Lead:** Arda Çelik
- **Preconditions:** Library connector operating in mock mode with seed `481-FALL-2026`.
- **Test Input / Execution Steps:**
  1. Invoke tool `get_library_occupancy` with argument `{ "floor": "ALL" }`.
  2. Calculate the arithmetic sum of `occupiedSeats` across all items in `floors` array.
  3. Check the boolean state of `isSimulated`.
- **Expected Result:**
  - For each floor: `0 ≤ occupiedSeats ≤ maxSeats`.
  - The sum of per-floor `occupiedSeats` exactly equals `totalOccupied`.
  - Because production turnstiles are unavailable, `isSimulated` must be strictly `true`.
- **Actual Result (Phase 2 / PA3):** Passed (Verified against sample mock data generator in `tests/mcp-server/dispatcher.test.ts`, seeded library connector in `tests/connectors/mockConnectors.test.ts`, and live Chrome `AT-03`).
- **Status:** **Pass**

---

### TC-04: Student Timetable Authorization & Parameter Injection Prevention
- **Test ID:** `TC-04`
- **Linked Requirement(s):** FR-01, FR-06, FR-07, NFR-05
- **Linked Use Case:** UC-04 (Ders + Ring + Menü Birleşik Sorgusu)
- **Test Level / Type:** Security / Integration (Automated)
- **Responsible Lead:** Ahmet Sefa Efendioğlu / Murat Can Işık
- **Preconditions:** MCP server is running behind API gateway authorization context.
- **Test Input / Execution Steps:**
  1. Send direct JSON-RPC invocation for `get_course_schedule` with `{ "day": "TODAY" }` omitting the `X-Authenticated-Student-Id` header.
  2. Send invocation attempting to supply student ID inside arguments: `{ "day": "TODAY", "studentId": "241101013" }`.
  3. Send valid invocation with injected internal header `X-Authenticated-Student-Id: 241101066`.
- **Expected Result:**
  - Case 1 halts immediately with JSON-RPC authorization error: `"Authentication required"`.
  - Case 2 fails JSON Schema validation (`studentId` parameter is disallowed in client payload to prevent spoofing).
  - Case 3 succeeds, returning enrolled course list sorted chronologically by `startTime`.
- **Actual Result (Phase 2 / PA3 Final):** **Pass (Unit + Full 4-Service Compose Verified).** Phase 2 `ToolDispatcher` unit assertions passed (`tests/mcp-server/dispatcher.test.ts`), and PA3 4-service Docker Compose execution (`AT-04` Step 1, Step 8, `compose-4service-egress-smoke.txt`) confirmed guest `401 AUTHENTICATION_REQUIRED`, `studentId` injection `400 INVALID_PARAMS`, forged `X-Authenticated-Student-Id` header stripping, and authenticated student timetable retrieval.
- **Status:** **Pass**

---

### TC-05: Bilingual Deterministic Intent Router Classification Benchmark
- **Test ID:** `TC-05`
- **Linked Requirement(s):** FR-16, NFR-01
- **Linked Use Case:** UC-01, UC-02, UC-03, UC-04
- **Test Level / Type:** Unit / Benchmark (Automated)
- **Responsible Lead:** Yunus Emre Biçer / Ahmet Sefa Efendioğlu
- **Preconditions:** `apps/web/src/router/routeStudentQuery.ts` module loaded with bilingual regular expressions.
- **Test Input / Execution Steps:**
  1. Execute automated test suite running 40 labeled queries (20 Turkish, 20 English) plus heldout unseen benchmark queries.
  2. Single-domain examples: *"bugün yemekte ne var"*, *"what is for lunch"*, *"ring saatleri"*, *"next shuttle to dorm"*, *"kütüphane dolu mu"*.
  3. Compound examples: *"10:30 dersimden sonra ringe yetişir miyim ve yemekte ne var"*, *"lunch menu and shuttle times"*.
- **Expected Result:**
  - Single-domain queries without conjunctions classify as `DIRECT_WIDGET`.
  - 100% of compound queries containing conjunctions (`ve`, `and`, `after`, `sonra`, commas) classify as `LLM_AGENT`.
  - Overall benchmark classification accuracy `≥ 90%`.
- **Actual Result (Phase 2 / PA3):** Passed (Verified via Vitest in `apps/web/tests/routeStudentQuery.test.ts` and heldout benchmark — `100%` accuracy after router fix — plus live `AT-01..AT-04`).
- **Status:** **Pass**

---

### TC-06: Connector Fault Isolation, Circuit Breaking & Stale Fallback
- **Test ID:** `TC-06`
- **Linked Requirement(s):** FR-09, FR-10, FR-11, NFR-03
- **Linked Use Case:** UC-01, Resilience & UX Fallback
- **Test Level / Type:** Integration / Fault Injection (Automated)
- **Responsible Lead:** Arda Çelik / Ahmet Sefa Efendioğlu
- **Preconditions:** Redis running; Cafeteria/Library connector cached at `T = 0`; upstream connector mocked to inject timeouts (`> 800 ms`).
- **Test Input / Execution Steps:**
  1. Populate cache with valid campus domain data.
  2. Force upstream connector to throw network timeouts.
  3. Execute request: verify stale-if-error fallback response.
  4. Issue 3 consecutive failing requests: verify circuit breaker state transition to `OPEN`.
  5. Issue 4th request while circuit is `OPEN`.
- **Expected Result:**
  - Step 3 returns cached data within `≤ 850 ms` (`≤ 800 ms UPSTREAM_TIMEOUT_MS` cutoff + `50 ms` cache/serialization overhead on hanging upstream; or `< 50 ms` on fast-fail placeholder) with `"isStale": true` and original cache timestamp *(updated per `handovers/arda.md §5`)*.
  - Step 4 trips circuit breaker after 3 failures.
  - Step 5 returns immediate fallback response in `< 50 ms` (measured `~1 ms` in connector tests) with `0` network attempts to upstream.
- **Actual Result (Phase 2 / PA3 Verification):** **Pass (Fault-Injection Suites + Live 4-Service Redis Stale Fallback Verified).** All `ResilientConnectorExecutor` and 3-state `CircuitBreaker` assertions pass in `tests/connectors/` (`~800 ms` timeout fallback, `~1 ms` open circuit). Furthermore, live 4-service Docker Compose (`AT-03` Step 7, `LIBRARY_CONNECTOR_MODE=live` at `+83.4 s` wall time after TTL expiry within `3 × TTL` retention) served HTTP `200` `meta.source = "STALE"`, `isStale = true`, original timestamp, and logged `"outcome":"STALE"` (`docs/assignment3/evidence/AT-03/network-and-logs.txt`).
- **Status:** **Pass**

---

### TC-07: Perimeter Authentication Token Termination & Security Isolation
- **Test ID:** `TC-07`
- **Linked Requirement(s):** FR-07, FR-08, NFR-05
- **Linked Use Case:** UC-04, Gateway Perimeter Defense
- **Test Level / Type:** Security / Integration (Automated)
- **Responsible Lead:** Ahmet Sefa Efendioğlu
- **Preconditions:** Fastify Gateway running with mock SSO JWT validator; downstream mock server listening for forwarded requests.
- **Test Input / Execution Steps:**
  1. Submit HTTP request with expired JWT token.
  2. Submit HTTP request with tampered cryptographic signature.
  3. Submit HTTP request with forged client header `X-Authenticated-Student-Id: 999999999` and no Bearer token.
  4. Submit valid HS256-signed JWT for student `241101066`.
- **Expected Result:**
  - Steps 1, 2, and 3 are rejected at perimeter with HTTP `401 Unauthorized` (or stripped to unauthenticated `GUEST` when no Bearer token is provided on public endpoints).
  - Step 4 succeeds: Gateway strips raw `Authorization: Bearer <JWT>` header, discards any client-supplied `X-Authenticated-*` headers, and injects verified internal headers: `X-Authenticated-Student-Id: 241101066` and `X-Authenticated-User-Role: STUDENT`. Downstream server receives `0` raw JWT tokens.
- **Actual Result (Phase 2 / PA3 Verification):** **Pass (Unit/Contract + Full 4-Service Compose & Chrome E2E Verified).** Gateway JWT verification, `alg=none`/tampered/expired rejection, header anti-spoofing, token termination, Redis RESP2 sliding-window rate limiter, and proxy behavior pass across **25 tests** in `apps/api-gateway/tests/`. Live 4-service Compose verification (`compose-4service-egress-smoke.txt`, `AT-04` Steps 8 & 9 in `sefa-security-checks.txt`) proved `30 x 200` / 31st `429 RATE_LIMITED` (`ZCARD=30`), expired & tampered JWT `401` (`0` MCP calls), forged header stripping, and blocked host/web access to `mcp-server:3001` & `redis:6379`.
- **Status:** **Pass**

---

### TC-08: AI Agent Multi-Tool Planning & PII Sanitization
- **Test ID:** `TC-08`
- **Linked Requirement(s):** FR-13, FR-14, NFR-05
- **Linked Use Case:** UC-04 (Ders + Ring + Menü Birleşik Sorgusu)
- **Test Level / Type:** Integration / E2E (Automated & Manual)
- **Responsible Lead:** Murat Can Işık / Ahmet Sefa Efendioğlu
- **Preconditions:** Gemini API adapter configured; student session active for `Ahmet Sefa Efendioğlu (241101066)` or synthetic `demo-student-01`.
- **Test Input / Execution Steps:**
  1. Submit prompt: *"10:30 dersimden sonra ringe yetişir miyim, bugün yemekte ne var?"*
  2. Intercept outbound HTTP payload transmitted to external Google Gemini API.
  3. Inspect final synthesized Markdown reply rendered in the conversational assistant.
- **Expected Result:**
  - Outbound prompt intercepted at the network boundary contains `<STUDENT_ID>` / `<STUDENT_NAME>` placeholders when PII appears in input, and `0` cleartext occurrences of student names, emails, or IDs.
  - Agent plans and invokes tools in sequence: `get_course_schedule` → `get_shuttle_schedule` → `get_cafeteria_menu`.
  - Final response correlates course end time (`12:20`) with next catchable shuttle departure (`12:30`) and summarizes lunch menu.
- **Actual Result (Phase 2 / PA3 Update):** **Pass (Unit/Stub, `PR #45` Curl & Live Chrome + Real Gemini `AT-04` Run 2 Verified on AT `v0.7`).** `AgentOrchestrator`, `GeminiProvider`, fail-closed `PiiScrubber` (`tests/mcp-server/`), and `answerFormat.test.ts` (`apps/web/tests/`) pass. After Run 1 (`18d2e30`) hit `FAIL (AC-04.6)` due to the Monday `09:00` clock mismatch + raw `**` Markdown markers, Yunus's `PR #48` and `PR #49` (AT `v0.7`) aligned `AT-04` to Tuesday `2026-11-24T12:10:00+03:00`. Run 2 (`61af2b0` / `2bd45ce`, `at04-live-browser-trace.txt`, `gateway-live-smoke.txt` `11/11 PASS`) invoked `get_course_schedule`, `get_shuttle_schedule`, and `get_cafeteria_menu` via real Gemini (`round=0` & `round=1`, `provider=gemini`, `isFake=false`, `3` `tool` / `21` `token` / `1` `done` SSE events in `13,526 ms`), rendered light Markdown (`strongElements=2`, `0` raw `**` asterisks in DOM), accurately cited `12:20` class end (`BIL 452`) and catchable `12:30` shuttle (without claiming `12:15` is catchable), and logged `0` identity args, `0` PII placeholders, and `0` student ID, raw JWT, API key, or PII leaks.
- **Status:** **Pass (Unit/Stub, `PR #45` Curl & Live Chrome + Real Gemini `AT-04` Run 2 Verified)**

---

## Appendix B: Standardized GitHub Issue Bug Report Template

*Referenced from [Section 3.2.2](#322-defect-lifecycle--resolution-flow) and [Section 3.2.3](#323-github-issue-bug-report-template).*

````markdown
---
name: Bug Report
about: Report a reproducible defect or test failure
title: "[BUG] <Short descriptive title>"
labels: bug, triage-needed
assignees: Sefa-Efendioglu
---

### 1. Defect Summary
<!-- Concise 1-2 sentence description of the observed defect -->

### 2. Affected Component & Requirement
- **Subsystem:** [ ] API Gateway  [ ] MCP Server  [ ] Web Client  [ ] Connectors  [ ] Shared
- **Linked Requirement(s):** FR-xx / NFR-xx
- **Severity Level:** [ ] S1 (Blocker)  [ ] S2 (Critical)  [ ] S3 (Major)  [ ] S4 (Minor)

### 3. Steps to Reproduce
1. Go to '...'
2. Execute command or input '...'
3. Observe error response '...'

### 4. Expected Behavior
<!-- What the system should have done according to the Requirements Document -->

### 5. Actual Behavior & Error Logs
```text
<!-- Paste stack trace, JSON-RPC error payload, or terminal log output -->
```

### 6. Environment Context
- **OS / Runtime:** Windows 11 / Node.js v26.4 / Docker
- **Branch / Commit:** `dev` @ `<commit-hash>`
- **Mock Mode Active:** [ ] Yes  [ ] No
````

---

*This document constitutes the official Quality Assurance Plan deliverable for Group-ASYM in BIL 481 Software Engineering, Fall 2026, prepared under the lead authorship responsibility of Ahmet Sefa Efendioğlu.*
