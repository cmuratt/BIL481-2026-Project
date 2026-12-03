# Requirements Document

**Campus Data Orchestrator — An MCP-Based Campus Data Orchestrator**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Assignment** | Project Assignment 1 (SALT Documentation / No Code Submission) |
| **Group Name** | Group-ASYM |
| **Group Members** | Murat Can Işık, Arda Çelik, Yunus Emre Biçer, Ahmet Sefa Efendioğlu |
| **Document Lead & Primary Author** | **Murat Can Işık** (Requirements Lead & Full-Stack Developer) |
| **Quality Reviewer & Release Lead** | **Ahmet Sefa Efendioğlu** (QA Lead & Cross-Audit Verification) |
| **Document Version / Date** | **Version 1.3** (5 December closure), 1 December 2026. Version 1.0: 1 November 2026 |
| **Repository Filepath** | `docs/Requirements_Document.md` |
| **Related Documents** | `docs/Concept Notes.pdf`, `Project_Definition_Document.md`, `Project_Plan_Document.md`, `assignment3/traceability.md` |

---

## Change Record

The Version 1.0 text is preserved in Git (tag `pa3-final`). Earlier drafts are listed in [Section 9](#9-revision-history).

| Version | Date | Updated Section | Description of Changes | Updated By |
| :--- | :--- | :--- | :--- | :--- |
| **1.0** | 1 Nov 2026 | All | Assignment 1 submission: FR-01 to FR-20, NFR-01 to NFR-09 and the traceability matrix. | Murat Can Işık |
| **1.1** | 1 Dec 2026 | Header, Change Record, Contribution Table, Table of Contents, 4.1 (new), FR-19 (note), 8 | Added the requirement hierarchy: five high-level functional and five high-level non-functional requirements mapped to the existing detailed requirements. No FR or NFR ID, text, priority or acceptance criterion was changed. A revision note under FR-19 records that automatic SSE reconnection was replaced in PA3 by an explicit retry. | Murat Can Işık |
| **1.2** | 1 Dec 2026 | Header, Change Record, Contribution Table, Table of Contents, 8 (new), 9 (renumbered from 8) | Added Section 8, Constraints: requirement, design, technical, operational and legal constraints with rationale and affected FR/NFR. No FR or NFR ID, text, priority or acceptance criterion was changed. | Arda Çelik (content), Murat Can Işık (integration) |
| **1.3** | 1 Dec 2026 | Header, 8.1 (RC-01), 9 | Test Results Report version in the RC-01 status column updated from v1.2 to v1.5 (same section and measured value). No requirement or constraint changed. | Murat Can Işık |
| **1.3 (editorial)** | 3 Dec 2026 | 8.1 (RC-01) | Test Results Report reference updated to v1.6 (same section and measured value). No requirement or constraint changed. | Murat Can Işık |

---

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| :--- | :--- | :--- |
| 1–3. Introduction, Users and Stakeholders, Assumptions | Murat Can Işık; scope check: Arda Çelik | Written for Version 1.0 |
| 4. Requirement Conventions and Notation | Murat Can Işık | Written for Version 1.0 |
| 4.1 Requirement Hierarchy | Murat Can Işık | Added in Version 1.1 |
| 5–6. Functional and Non-Functional Requirements | Murat Can Işık; cross-audit: Ahmet Sefa Efendioğlu | Written for Version 1.0; FR-19 revision note in Version 1.1 |
| 7. Requirements Traceability Matrix | Murat Can Işık; effort and budget check: Yunus Emre Biçer | Written for Version 1.0 |
| 8. Constraints | Arda Çelik; integration: Murat Can Işık | Added in Version 1.2 |
| 9. Revision History | Murat Can Işık | Updated in Versions 1.0 to 1.3 |

---

## Document Authorship & Team Attribution

As required by the BIL 481 Project Assignment 1 specification, each document must identify all contributors, their project roles, and their specific responsibilities in producing this deliverable:

| Member Name | Student ID | GitHub Account | Primary Project Role | Contribution to this Document |
| :--- | :--- | :--- | :--- | :--- |
| **Murat Can Işık** | 241101013 | `@cmuratt` | Requirements Engineer & Lead Developer | **Primary Author & Sole Owner:** Authored the entire document from scratch; drafted sections 1–6 (FR-01 to FR-20, NFR-01 to NFR-09), defined acceptance criteria, I/O schemas, and traceability tables. |
| **Ahmet Sefa Efendioğlu** | 241101066 | `@Sefa-Efendioglu` | QA & Release Lead | **Cross-Audit & Verification:** Performed guideline compliance checks (10+ FR, 5+ NFR check), verified document-specific task matrix, audited Table of Contents, and verified PDF compile pipeline. |
| **Arda Çelik** | 241101065 | `@ardacelik11` | Project Definition Lead | **Scope Synchronization:** Verified alignment between Project Definition Key Features (F-1 to F-7) and functional requirement declarations. |
| **Yunus Emre Biçer** | 241101009 | `@YunusEmre113` | Project Planner & Architect | **Schedule & Effort Verification:** Validated the 3.0-hour document creation effort and mapped requirements against the 70-hour project budget. |

---

## Document-Specific Task Matrix

The task matrix below outlines the isolated work packages executed to research, specify, review, and finalize this Requirements Document for Assignment 1:

| Task ID | Task Description | Assignee | Reviewer | Allocated Effort | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TSK-REQ-01** | Analysis of Concept Note baseline (FR-1 to FR-6, NFR-1 to NFR-4) and system pseudocode contracts | Murat Can Işık | Ahmet Sefa Efendioğlu | 0.50 h | Completed |
| **TSK-REQ-02** | Formalization of system definitions, user classes, operational assumptions, and verification conventions | Murat Can Işık | Arda Çelik | 0.40 h | Completed |
| **TSK-REQ-03** | Specification of Functional Requirements FR-01 to FR-12 (MCP Server, Tools, Gateway, Data Resilience) | Murat Can Işık | Yunus Emre Biçer | 0.85 h | Completed |
| **TSK-REQ-04** | Specification of Functional Requirements FR-13 to FR-20 (AI Agent, Client Views, UX Error Handling, Audit) | Murat Can Işık | Arda Çelik | 0.50 h | Completed |
| **TSK-REQ-05** | Formulation of Non-Functional Requirements NFR-01 to NFR-09 with measurable metrics | Murat Can Işık | Ahmet Sefa Efendioğlu | 0.25 h | Completed |
| **TSK-REQ-06** | Construction of Requirements Traceability Matrix (RTM) and Concept Note cross-mapping | Murat Can Işık | Yunus Emre Biçer | 0.20 h | Completed |
| **TSK-REQ-07** | Quality assurance checklist audit, Markdown formatting validation, and PDF conversion review | Ahmet Sefa Efendioğlu | Murat Can Işık | 0.30 h | Completed |
| **Total Effort** | **Collaborative Authoring & Review Effort** | | | **3.00 h** | **Completed** |

*Note on Effort Accounting:* Murat Can Işık spent 2.70 hours on direct document drafting, and Ahmet Sefa Efendioğlu spent 0.30 hours on formal QA review. Both efforts fall under the 10.0-hour "Analysis & Plan" milestone (19 Oct – 1 Nov) defined in the project plan.

---

## Table of Contents

- [Change Record](#change-record)
- [Contribution Table](#contribution-table)

1. [Introduction](#1-introduction)
   - 1.1 [Purpose](#11-purpose)
   - 1.2 [System Overview & Architecture Context](#12-system-overview--architecture-context)
   - 1.3 [Definitions, Acronyms, and Abbreviations](#13-definitions-acronyms-and-abbreviations)
2. [Users and Stakeholders](#2-users-and-stakeholders)
3. [Assumptions and Dependencies](#3-assumptions-and-dependencies)
4. [Requirement Conventions and Notation](#4-requirement-conventions-and-notation)
   - 4.1 [Requirement Hierarchy (HL_FR → DT_FR)](#41-requirement-hierarchy-hl_fr--dt_fr)
5. [Functional Requirements (FR)](#5-functional-requirements-fr)
   - 5.1 [Core MCP Server and Tool Registry](#51-core-mcp-server-and-tool-registry)
     - [FR-01: MCP Protocol Compliance and Strict Schema Validation](#fr-01-mcp-protocol-compliance-and-strict-schema-validation)
     - [FR-02: Transport Layer Support (Streamable HTTP and Stdio)](#fr-02-transport-layer-support-streamable-http-and-stdio)
     - [FR-03: Cafeteria Daily Menu Retrieval Service](#fr-03-cafeteria-daily-menu-retrieval-service)
     - [FR-04: Campus Shuttle Ring Schedule and Departures](#fr-04-campus-shuttle-ring-schedule-and-departures)
     - [FR-05: Real-Time Library Occupancy Tracking](#fr-05-real-time-library-occupancy-tracking)
     - [FR-06: Student Information System (SIS) Course Timetable](#fr-06-student-information-system-sis-course-timetable)
   - 5.2 [API Gateway, Perimeter Security, and Identity](#52-api-gateway-perimeter-security-and-identity)
     - [FR-07: Authentication Verification and Perimeter Token Termination](#fr-07-authentication-verification-and-perimeter-token-termination)
     - [FR-08: Per-Identity Tiered Rate Limiting](#fr-08-per-identity-tiered-rate-limiting)
   - 5.3 [Data Resilience, Caching, and Connector Architecture](#53-data-resilience-caching-and-connector-architecture)
     - [FR-09: Multi-Tiered Redis Caching with Granular TTLs](#fr-09-multi-tiered-redis-caching-with-granular-ttls)
     - [FR-10: Automated Stale-If-Error Fallback Mechanism](#fr-10-automated-stale-if-error-fallback-mechanism)
     - [FR-11: Connector-Level Isolated Circuit Breaking](#fr-11-connector-level-isolated-circuit-breaking)
     - [FR-12: Unified Connector Interface and Hot-Swappable Mock Modes](#fr-12-unified-connector-interface-and-hot-swappable-mock-modes)
   - 5.4 [AI Agent and Orchestration Intelligence](#54-ai-agent-and-orchestration-intelligence)
     - [FR-13: Autonomous Multi-Tool Planning and Contextual Synthesis](#fr-13-autonomous-multi-tool-planning-and-contextual-synthesis)
     - [FR-14: Zero-Leakage PII Scrubbing in Agent Prompts](#fr-14-zero-leakage-pii-scrubbing-in-agent-prompts)
   - 5.5 [Web Client Presentation and UX Interaction](#55-web-client-presentation-and-ux-interaction)
     - [FR-15: Authentication State and Session Profile Management](#fr-15-authentication-state-and-session-profile-management)
     - [FR-16: Client-Side Bilingual Deterministic Intent Router](#fr-16-client-side-bilingual-deterministic-intent-router)
     - [FR-17: Conversational Assistant View with SSE Streaming & Telemetry Badges](#fr-17-conversational-assistant-view-with-sse-streaming--telemetry-badges)
     - [FR-18: Fast-Access Campus at a Glance Dashboard](#fr-18-fast-access-campus-at-a-glance-dashboard)
     - [FR-19: Comprehensive Visual Error, Latency, and SSE Reconnection Handling](#fr-19-comprehensive-visual-error-latency-and-sse-reconnection-handling)
     - [FR-20: PostgreSQL Telemetry Auditing and Latency Logging](#fr-20-postgresql-telemetry-auditing-and-latency-logging)
6. [Non-Functional Requirements (NFR)](#6-non-functional-requirements-nfr)
   - [NFR-01: Performance — Layered Latency Bounds and Decoupled Inference](#nfr-01-performance--layered-latency-bounds-and-decoupled-inference)
   - [NFR-02: Efficiency — Redis Cache Hit Ratio](#nfr-02-efficiency--redis-cache-hit-ratio)
   - [NFR-03: Reliability — Fault Isolation and Cascading Failure Prevention](#nfr-03-reliability--fault-isolation-and-cascading-failure-prevention)
   - [NFR-04: Scalability — Stateless Concurrency and Load Distribution](#nfr-04-scalability--stateless-concurrency-and-load-distribution)
   - [NFR-05: Security — Perimeter Token Isolation and Public TLS](#nfr-05-security--perimeter-token-isolation-and-public-tls)
   - [NFR-06: Usability — Navigational Efficiency and Usability Standards](#nfr-06-usability--navigational-efficiency-and-usability-standards)
   - [NFR-07: Portability & Responsive Viewport Compatibility](#nfr-07-portability--responsive-viewport-compatibility)
   - [NFR-08: Maintainability & Offline Test Coverage](#nfr-08-maintainability--offline-test-coverage)
   - [NFR-09: Deployability — Single-Command Container Orchestration](#nfr-09-deployability--single-command-container-orchestration)
7. [Requirements Traceability Matrix (RTM)](#7-requirements-traceability-matrix-rtm)
8. [Constraints](#8-constraints)
   - 8.1 [Requirement Constraints](#81-requirement-constraints)
   - 8.2 [Design Constraints](#82-design-constraints)
   - 8.3 [Technical, Operational and Legal Constraints](#83-technical-operational-and-legal-constraints)
9. [Revision History](#9-revision-history)

---

## 1. Introduction

### 1.1 Purpose

This document establishes the comprehensive functional and non-functional requirements for the **Campus Data Orchestrator** project. It serves as the baseline contract for system design, implementation, and subsequent test suites in BIL 481 (Fall 2026). Each requirement is uniquely identified, prioritized via the MoSCoW methodology, specified with explicit inputs, processes, and outputs, and paired with verifiable acceptance criteria.

### 1.2 System Overview & Architecture Context

Campus operations in modern universities are digitally fragmented: daily cafeteria menus are published on catering CMS portals, lecture schedules reside inside proprietary Student Information Systems (SIS), library seat utilization is tracked across turnstile hardware feeds, and campus shuttle rings are monitored through third-party GPS systems.

The Campus Data Orchestrator bridges these silos using the open-standard **Model Context Protocol (MCP)** over JSON-RPC 2.0. The system decouples presentation, reasoning, and data integration across five primary architectural tiers:

1. **Presentation Tier (Next.js):** Hosts the dual-view interface (Conversational Assistant and Live Campus Glance Dashboard) accompanied by a lightweight deterministic intent router.
2. **API Gateway Tier (Fastify):** Enforces zero-trust perimeter security, terminates OAuth2/JWT tokens, scrubs claims, and executes per-student rate limiting.
3. **AI Agent Tier (MCP Client SDK):** Orchestrates multi-step reasoning plans, invokes MCP tools via standardized schemas, and synthesizes answers without retaining student credentials.
4. **Middleware Tier (MCP Server):** A stateless Node.js engine executing tool dispatching, Redis caching, circuit breaking, and PostgreSQL telemetry logging.
5. **Connector Tier:** Pluggable integration adapters paired with deterministic synthetic test stubs for air-gapped CI/CD execution.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Formal Definition |
| :--- | :--- |
| **MCP** | Model Context Protocol; an open architectural protocol utilizing JSON-RPC 2.0 to expose tools and contextual data to AI agents. |
| **JSON-RPC 2.0** | A stateless, lightweight remote procedure call (RPC) protocol specifying structured JSON request and response envelopes. |
| **JWT** | JSON Web Token; a compact, URL-safe means of representing claims securely between two parties. |
| **SSE** | Server-Sent Events; an HTTP standard enabling unidirectional real-time data streaming from server to client. |
| **TTL** | Time-To-Live; the lifespan in seconds that an item resides in Redis before being marked expired. |
| **Stale-If-Error** | A cache fault-tolerance strategy where expired data is served with an `"isStale": true` flag if upstream data retrieval fails. |
| **Circuit Breaker** | A resilience pattern that arrests outbound requests to an unhealthy service once failure thresholds are tripped. |
| **PII** | Personally Identifiable Information; data fields that can directly identify an individual (e.g., student name, ID number, email). |
| **P95** | 95th Percentile; the statistical threshold under which 95% of measured latency observations fall. |
| **SUS** | System Usability Scale; a standardized, reliable 10-item Likert scale tool for measuring the usability of software systems. |
| **SIS** | Student Information System; university database storing student course registrations and academic timetables. |

---

## 2. Users and Stakeholders

| User Class | Description | Scope of Interaction | Relevant Requirements |
| :--- | :--- | :--- | :--- |
| **Authenticated Student** | Enrolled university student holding a valid SSO identity token. | Accesses public tools and private academic timetable data (`get_course_schedule`). Uses conversational assistant and personalized dashboard. | All FRs and NFRs |
| **Guest User (Faculty / Visitor)** | Unauthenticated user accessing the platform without SSO credentials. | Can access only public tools (`cafeteria`, `shuttle`, `library`). Blocked from invoking private student endpoints. | FR-01 to FR-05, FR-08 to FR-12, FR-16 to FR-19 |
| **MCP Client Developer** | External software engineer integrating an external AI agent or IDE via MCP. | Interacts directly with the MCP server over Streamable HTTP or standard I/O using MCP specification standards. | FR-01, FR-02, NFR-01, NFR-04 |
| **System Administrator / Course Staff** | Course instructor, teaching assistant, or operations maintainer evaluating quality. | Evaluates system uptime, verifies telemetry logs, measures cache ratios, and inspects mock-mode pipelines. | FR-20, NFR-01 to NFR-09 |

---

## 3. Assumptions and Dependencies

- **A-1 (Mock Data Dependency):** Production campus database credentials and live university turnstile hardware are inaccessible to students. Therefore, primary verification relies on **synthetic test stubs** providing deterministic mock data. Connectors implement live scraping as an experimental extension only.
- **A-2 (Identity Token Baseline):** Authentication is verified against a local mock SSO token issuer generating RSA-signed JWTs containing the standard claims `sub` (Student ID), `name`, `email`, `role`, and `exp`.
- **A-3 (LLM Provider Key Handling):** AI Agent orchestration utilizes the Google Gemini API. The API key resides strictly in local `.env` files (excluded via `.gitignore`) and is never committed to GitHub or leaked to client browsers.
- **A-4 (Standardized Benchmark Environment):** All numeric performance targets (sub-250ms P95, 100 concurrent requests) are calibrated for local multi-container execution inside Docker Compose on standard developer hardware (Apple Silicon / x86_64, minimum 16GB RAM) with synthetic upstream connector delays simulated at 100–300 ms.
- **A-5 (Timezone and Locale Standards):** All scheduling calculations assume Türkiye Time (UTC+3). All exchange dates conform strictly to ISO-8601 (`YYYY-MM-DD`).

---

## 4. Requirement Conventions and Notation

Each requirement in this specification is documented according to the following conventions:

- **Identifier:** `FR-xx` for Functional Requirements; `NFR-xx` for Non-Functional Requirements.
- **Priority (MoSCoW):**
  - **Must:** Absolute baseline requirement; necessary for Assignment 1 deliverable completeness.
  - **Should:** Highly recommended; planned for core delivery unless severe timeline blockers emerge.
  - **Could:** Optional extension or advanced enhancement (e.g., internal service mTLS).
- **Verification Methods:**
  - **T (Automated Test):** Unit, integration, or schema test executable in automated CI pipelines (Jest/Supertest).
  - **D (Demonstration):** Observable operational workflow in the user interface or MCP Inspector.
  - **I (Inspection):** Manual code review, database audit, or network packet inspection.
  - **M (Measurement):** Quantitative metric captured via load generators (K6/Autocannon) or telemetry logs.

### 4.1 Requirement Hierarchy (HL_FR → DT_FR)

*Added in Version 1.1.* The requirements are organised on two levels:

- **High-level requirements (`HL_FR`, `HL_NFR`)** state what the system must offer to its users and stakeholders.
- **Detailed requirements (`DT_FR`, `DT_NFR`)** are the existing `FR-xx` and `NFR-xx` items in Sections 5 and 6. Their IDs are unchanged, so design, test and traceability documents keep referring to them.

Every detailed requirement has exactly one parent. Where it also serves another high-level requirement, that link is listed separately. A high-level requirement is verified through the acceptance criteria of its detailed requirements.

#### High-level functional requirements

| ID | High-level requirement | Detailed requirements (DT_FR) | Project Definition features |
| :--- | :--- | :--- | :--- |
| **HL_FR1** | **Unified campus data access:** the system shall expose cafeteria, shuttle, library and course timetable data through one standard MCP tool interface. | FR-01, FR-02, FR-03, FR-04, FR-05, FR-06 | F-1, F-5, F-7 |
| **HL_FR2** | **Secure identity and privacy:** the system shall verify student identity at the perimeter, limit request rates and keep tokens and personal data away from downstream and external services. | FR-07, FR-08, FR-14 | F-5 |
| **HL_FR3** | **Resilient and observable data layer:** the system shall keep serving campus data when an upstream source is slow or unavailable, and shall record tool telemetry. | FR-09, FR-10, FR-11, FR-12, FR-20 | F-4, F-7 |
| **HL_FR4** | **Intelligent query answering:** the system shall answer simple questions directly and compound questions through an AI agent that combines several tools. | FR-13, FR-16 | F-3, F-6 |
| **HL_FR5** | **Student web experience:** the system shall offer sign-in, a chat assistant and a dashboard that show loading, error and stale states clearly. | FR-15, FR-17, FR-18, FR-19 | F-2, F-3, F-4, F-5 |

#### Secondary links

| Detailed requirement | Parent | Also supports |
| :--- | :--- | :--- |
| FR-06 (personal timetable) | HL_FR1 | HL_FR2 (identity comes only from the gateway) |
| FR-14 (PII scrubbing) | HL_FR2 | HL_FR4 (applies to every agent prompt) |
| FR-19 (error and stale states) | HL_FR5 | HL_FR3 (makes stale fallback visible) |

#### High-level non-functional requirements

| ID | High-level requirement | Detailed requirements (DT_NFR) |
| :--- | :--- | :--- |
| **HL_NFR1** | **Performance and efficiency:** cached campus data shall be served quickly and with few upstream calls. | NFR-01, NFR-02 |
| **HL_NFR2** | **Reliability and scalability:** failures shall stay isolated and the server tier shall scale without shared in-process state. | NFR-03, NFR-04 |
| **HL_NFR3** | **Security and privacy:** traffic, secrets, tokens and personal data shall be protected. | NFR-05 |
| **HL_NFR4** | **Usability and portability:** students shall reach campus information easily on common browsers and screen sizes. | NFR-06, NFR-07 |
| **HL_NFR5** | **Maintainability and deployability:** the system shall be testable offline and start with a single command. | NFR-08, NFR-09 |

---

## 5. Functional Requirements (FR)

### 5.1 Core MCP Server and Tool Registry

#### FR-01: MCP Protocol Compliance and Strict Schema Validation
- **Priority:** Must | **Verification:** T, D
- **Description:** The core middleware server shall implement the official Model Context Protocol (MCP) specification over JSON-RPC 2.0. It shall register exactly four tools: `get_cafeteria_menu`, `get_shuttle_schedule`, `get_library_occupancy`, and `get_course_schedule`.
- **Inputs:** JSON-RPC 2.0 discovery requests (`tools/list`) and invocation requests (`tools/call`) containing tool name and argument JSON objects.
- **Processing:** The server registers each tool with a type-safe JSON Schema specifying property types, mandatory parameters, and field descriptions. Upon receiving a call, the incoming payload is validated against the schema before dispatching to connector handlers.
- **Outputs:** MCP standard JSON envelope containing structured result blocks (`MCPToolResponse`) or standardized JSON-RPC error codes.
- **Acceptance Criteria:**
  1. A `tools/list` request returns all four registered tools with valid JSON Schema definitions.
  2. Submitting a tool invocation with invalid parameters (e.g., an invalid date format or string instead of integer) fails validation and immediately returns JSON-RPC error code `-32602 (Invalid params)` without triggering upstream connector calls.

#### FR-02: Transport Layer Support (Streamable HTTP and Stdio)
- **Priority:** Must (Streamable HTTP), Should (stdio) | **Verification:** T, D
- **Description:** The MCP server shall be accessible over Streamable HTTP (enabling Server-Sent Events for client-server bidirectional flows) and standard input/output (`stdio`) for local MCP clients.
- **Inputs:** HTTP POST connections to `/mcp` or input pipes over process `process.stdin`.
- **Processing:** The server inspects the transport interface and binds JSON-RPC listeners to the active stream.
- **Outputs:** Piped standard output or chunked HTTP SSE stream.
- **Acceptance Criteria:** The official MCP Inspector GUI can successfully attach to the server over Streamable HTTP, list all registered tools, and execute test invocations.

#### FR-03: Cafeteria Daily Menu Retrieval Service
- **Priority:** Must | **Verification:** T
- **Description:** The server shall provide the tool `get_cafeteria_menu` to return daily cafeteria nutritional details.
- **Inputs:** `date` (String, ISO `YYYY-MM-DD`, optional; defaults to today's date).
- **Processing:** Validates date format. Checks Redis for key `cache:dining:<date>`. On a cache miss, calls the cafeteria connector to fetch/parse the menu, caches the result for 3600 seconds, and formats the output.
- **Outputs:** JSON object containing:
  - `lunch`: `{ soup: string, mainDish: string, vegOption: string, sideDish: string, calories: number, allergens: string[] }`
  - `dinner`: `{ soup: string, mainDish: string, sideDish: string, calories: number }`
  - `available`: `true` (or `false` with a descriptive string for weekends/holidays).
- **Acceptance Criteria:** Querying a valid weekday returns both lunch and dinner fields with calorie totals > 0. Querying a weekend returns `"available": false` with a clear explanation without throwing an unhandled exception.

#### FR-04: Campus Shuttle Ring Schedule and Departures
- **Priority:** Must | **Verification:** T
- **Description:** The server shall provide the tool `get_shuttle_schedule` to return live departures and upcoming timetable slots.
- **Inputs:** `route` (Enum: `MAIN_RING`, `METRO_LINE`, `DORMITORY_LINE`; defaults to `MAIN_RING`).
- **Processing:** Validates route enum. Evaluates scheduled timetable departures against current system time (UTC+3), discards past departures, checks active GPS fleet counts, and caches data in Redis for 120 seconds.
- **Outputs:** JSON object containing:
  - `routeId` (String), `routeName` (String).
  - `nextDepartures`: Chronologically sorted array of departure strings (e.g., `["12:35", "12:50", "13:05"]`).
  - `activeVehicles` (Integer), `lastUpdated` (ISO timestamp).
- **Acceptance Criteria:** All times in `nextDepartures` must be strictly later than the request execution timestamp. Submitting an invalid route name returns an invalid-params error listing valid enum options.

#### FR-05: Real-Time Library Occupancy Tracking
- **Priority:** Must | **Verification:** T
- **Description:** The server shall provide the tool `get_library_occupancy` to expose real-time seat availability across library study floors.
- **Inputs:** `floor` (Enum: `FLOOR_1`, `FLOOR_2`, `FLOOR_3`, or `ALL`; defaults to `ALL`).
- **Processing:** Queries the library IoT connector. If a specific floor is requested, isolates that floor; otherwise, aggregates total building metrics. Caches data in Redis for 60 seconds.
- **Outputs:** JSON object containing:
  - `timestamp` (ISO string), `isSimulated` (Boolean).
  - `totalCapacity` (Integer), `totalOccupied` (Integer).
  - `floors`: Array of `{ floorId, name, occupiedSeats, maxSeats, isQuietArea }`.
- **Acceptance Criteria:** 0 ≤ occupiedSeats ≤ maxSeats for all floors. The sum of per-floor `occupiedSeats` equals `totalOccupied`. In mock mode, `isSimulated` must be `true`.

#### FR-06: Student Information System (SIS) Course Timetable
- **Priority:** Must | **Verification:** T
- **Description:** The server shall provide the tool `get_course_schedule` to return personal daily schedules for authenticated students.
- **Inputs:** `day` (String: `TODAY`, `MONDAY`, `TUESDAY`, etc., defaults to `TODAY`) and injected internal header `X-Authenticated-Student-Id`.
- **Processing:** The server inspects request context for a verified student ID. If absent, execution halts with an authorization error. When present, it retrieves the student's enrolled courses, filters by the specified day, and caches the result for 300 seconds per student.
- **Outputs:** Array of `{ courseCode, courseTitle, instructor, classroom, startTime, endTime }`.
- **Acceptance Criteria:**
  1. Requests executed without a verified student identity fail deterministically with an "Authentication required" error.
  2. Tool arguments attempting to pass arbitrary student IDs are rejected by JSON Schema enforcement (identity can only be sourced via gateway headers).
  3. Classes for the authenticated student are returned sorted chronologically by `startTime`.

---

### 5.2 API Gateway, Perimeter Security, and Identity

#### FR-07: Authentication Verification and Perimeter Token Termination
- **Priority:** Must | **Verification:** T, I
- **Description:** The Fastify API Gateway shall terminate external student authentication (OAuth2 / SSO JWT) at the perimeter.
- **Inputs:** Inbound HTTP header `Authorization: Bearer <JWT>`.
- **Processing:** The gateway verifies token signature, expiry, and issuer against public keys. If valid, the gateway strips the raw `Authorization` header, strips any spoofed inbound `X-Authenticated-*` headers, and injects verified internal headers: `X-Authenticated-Student-Id` and `X-Authenticated-User-Role`.
- **Outputs:** Sanitized internal HTTP request forwarded downstream, or HTTP 401 Unauthorized for invalid/expired tokens.
- **Acceptance Criteria:** Network packet inspection between Gateway, MCP Server, and LLM confirms a complete absence of raw JWT bearer tokens (100% token isolation). Tampered or expired tokens receive HTTP 401.

#### FR-08: Per-Identity Tiered Rate Limiting
- **Priority:** Must | **Verification:** T
- **Description:** The gateway shall enforce rate limits using Redis atomic counters to prevent denial-of-service and abuse.
- **Inputs:** Authenticated student ID (or client IP address for guest users).
- **Processing:** Tracks requests within a sliding 60-second window. The rate ceiling is set to 30 requests per minute per authenticated student, and 30 requests per minute per IP for guest routes.
- **Outputs:** Forwarded request, or HTTP 429 Too Many Requests with a `Retry-After` header.
- **Acceptance Criteria:** The 31st request within a 60-second window returns HTTP 429. Subsequent requests succeed once the rate window resets.

---

### 5.3 Data Resilience, Caching, and Connector Architecture

#### FR-09: Multi-Tiered Redis Caching with Granular TTLs
- **Priority:** Must | **Verification:** T
- **Description:** The MCP server shall cache tool results in Redis with fine-grained TTLs matching the volatility of underlying campus data feeds.
- **Inputs:** Cache key (`cache:<tool>:<params>`), computed payload, and TTL duration.
- **Processing:** Stores serialized JSON payloads in Redis with specific TTLs:
  - Cafeteria Menu: 3600 seconds (1 hour).
  - Shuttle Timetables: 120 seconds (2 minutes).
  - Library Occupancy: 60 seconds (1 minute).
  - Student Timetable: 300 seconds (5 minutes, isolated per student).
  Physical Redis retention is configured to 3 × TTL to maintain fallback data for stale recovery.
- **Outputs:** Cache hit payload served in < 15 ms, or fallback on cache miss.
- **Acceptance Criteria:** Repeated queries within the active TTL window do not increment upstream connector call counters and return cached payloads with `"isStale": false`.

#### FR-10: Automated Stale-If-Error Fallback Mechanism
- **Priority:** Must | **Verification:** T
- **Description:** If an upstream campus service times out or fails, the server shall serve the last cached record with an explicit staleness indicator.
- **Inputs:** Upstream network timeout (cutoff at 800 ms) or HTTP 5xx error.
- **Processing:** The server catches the exception, checks Redis for expired cached entries, and if found, returns the data flagged with `"isStale": true` alongside its original creation ISO timestamp. If no cache exists, it returns a structured JSON error.
- **Outputs:** JSON response: `{ isError: false, content: [{ type: "json", data: {...}, isStale: true, timestamp: "..." }] }`.
- **Acceptance Criteria:** In a test with an upstream cafeteria failure, the server returns the cached menu with `"isStale": true` in under 50 ms. With an empty cache, it returns a structured user-readable error within 1 second without crashing.

#### FR-11: Connector-Level Isolated Circuit Breaking
- **Priority:** Must | **Verification:** T
- **Description:** To prevent cascading failures, the MCP server shall implement an automated circuit breaker per connector.
- **Inputs:** Consecutive failure counts from individual campus connectors.
- **Processing:** If a connector experiences 3 consecutive failures (timeouts or errors), its circuit opens for a 60-second cooldown period. While open, calls to that connector immediately return stale cache or error responses without making network calls. After 60 seconds, one probe request is permitted (half-open state).
- **Outputs:** Immediate circuit-tripped fallback response during the open window.
- **Acceptance Criteria:** Inducing failures on the dining connector trips its circuit breaker after 3 calls. Subsequent dining queries make zero network attempts for 60 seconds, while concurrent calls to library and shuttle tools continue executing normally.

#### FR-12: Unified Connector Interface and Hot-Swappable Mock Modes
- **Priority:** Must | **Verification:** T, I
- **Description:** Every data connector shall implement the TypeScript interface `ICampusConnector<T>` and provide both live and deterministic synthetic mock modes.
- **Inputs:** Environment configuration flags (e.g., `CAFETERIA_CONNECTOR_MODE=mock|live`).
- **Processing:** Connectors switch between live scraping/APIs and synthetic generators based on environment configuration without code changes. Mock generators use deterministic seeds to produce reproducible data.
- **Outputs:** Domain objects conforming to core TypeScript interfaces (`CafeteriaDailyMenu`, `ShuttleRouteData`, `LibraryOccupancyReport`, `StudentClassEntry`).
- **Acceptance Criteria:** Toggling connector mode from `mock` to `live` alters data source behavior after restart with zero code modifications. Two successive runs with the same mock seed generate identical data.

---

### 5.4 AI Agent and Orchestration Intelligence

#### FR-13: Autonomous Multi-Tool Planning and Contextual Synthesis
- **Priority:** Must | **Verification:** T, D
- **Description:** For compound natural language queries, the AI Agent shall formulate multi-step execution plans, invoke MCP tools, and synthesize a single coherent response.
- **Inputs:** Compound student query (e.g., *"What is for lunch today, and can I catch a ring after my 10:30 class?"*).
- **Processing:** The LLM inspects registered tool schemas, extracts parameters, and executes required tool calls (`get_course_schedule`, `get_cafeteria_menu`, `get_shuttle_schedule`). It matches the course end time (e.g., 12:20) against upcoming shuttle departures (e.g., 12:35) and combines the results with the dining menu.
- **Outputs:** Natural language Markdown response synthesizing data from all invoked tools, explicitly flagging any stale or simulated data sources.
- **Acceptance Criteria:** On a benchmark suite of 10 scripted compound questions (bilingual: Turkish and English), the agent correctly invokes the required tools and produces accurate answers in at least 8 out of 10 cases.

#### FR-14: Zero-Leakage PII Scrubbing in Agent Prompts
- **Priority:** Must | **Verification:** T, I
- **Description:** The system shall scrub student Personally Identifiable Information (PII) before transmitting context to external LLM providers.
- **Inputs:** Prompts containing student academic schedules or user metadata.
- **Processing:** In-memory regex filters detect student names, university ID numbers, and email addresses, replacing them with anonymous placeholders (e.g., `<STUDENT_ID>`, `<STUDENT_NAME>`). Raw authentication tokens are never passed to the agent context.
- **Outputs:** Sanitized prompt dispatched to the LLM API.
- **Acceptance Criteria:** Automated audit tests injecting student names and ID numbers into prompt pipelines verify that 0% of outbound HTTP requests to the Gemini API contain cleartext personal identity strings.

---

### 5.5 Web Client Presentation and UX Interaction

#### FR-15: Authentication State and Session Profile Management
- **Priority:** Must | **Verification:** D
- **Description:** The Next.js web application shall manage user login states via a mock SSO interface, display active student badges, and support guest access.
- **Inputs:** User login interactions and session tokens.
- **Processing:** Stores session state in secure browser cookies/local storage. Renders authenticated user headers including name and student ID badge (e.g., "Murat Can Işık - ID: 241101013"). Supports one-click sign-out.
- **Outputs:** Dynamic navigation bar reflecting authenticated or guest status.
- **Acceptance Criteria:** Upon sign-in, the student profile badge appears and the personal course timetable becomes visible. Upon sign-out, the schedule view prompts for authentication, while public widgets remain accessible.

#### FR-16: Client-Side Bilingual Deterministic Intent Router
- **Priority:** Must | **Verification:** T
- **Description:** The web client shall evaluate incoming queries using a lightweight rule-based router to bypass LLM inference for single-domain queries.
- **Inputs:** Raw natural language text query entered by the user.
- **Processing:** Applies regular expressions matching common Turkish and English query patterns for cafeteria, shuttle, and library lookups. If the query is single-domain and contains no conjunctions (`and`, `then`, `after`, `ve`, `sonra`, commas), it is routed directly to the tool cache. Compound, ambiguous, or unmatched queries route to the AI Agent.
- **Outputs:** Route classification: `DIRECT_WIDGET` or `LLM_AGENT`.
- **Acceptance Criteria:** On a labeled benchmark of 40 test queries (20 Turkish, 20 English), at least 90% are routed correctly. 100% of compound queries are routed to the AI Agent, ensuring zero false-positive direct routings for complex inquiries.

#### FR-17: Conversational Assistant View with SSE Streaming & Telemetry Badges
- **Priority:** Must | **Verification:** D, T
- **Description:** The chat view shall render real-time responses streamed over Server-Sent Events (SSE) alongside dynamic tool execution badges.
- **Inputs:** User submission in the conversational assistant input field.
- **Processing:** Listens to SSE event frames. Displays execution badges above the response area indicating active tool names, result statuses (Cache Hit, Live, Stale), and duration in milliseconds (e.g., `[Tool: get_cafeteria_menu | Cache Hit 10ms]`). Streams assistant text tokens into the view.
- **Outputs:** Interactive chat stream with collapsible telemetry chips and suggestion shortcut buttons.
- **Acceptance Criteria:** The first response characters render in the browser before generation concludes. Exactly one execution badge is displayed per invoked tool call.

#### FR-18: Fast-Access Campus at a Glance Dashboard
- **Priority:** Must | **Verification:** D
- **Description:** The web client shall provide an instant dashboard view displaying four core telemetry cards powered directly by cached tools without triggering LLM calls.
- **Inputs:** Dashboard navigation or manual refresh actions.
- **Processing:** Dispatches concurrent queries to tool endpoints and populates responsive card components.
- **Outputs:** Four responsive dashboard cards:
  - *Card A (Library Occupancy):* Circular capacity gauge and per-floor breakdowns.
  - *Card B (Campus Shuttles):* Next departure countdowns by route with walking-time buffer indicators.
  - *Card C (Today's Cafeteria Menu):* Tabbed Lunch/Dinner cards with calorie and allergen tags.
  - *Card D (Connector Telemetry):* Live latency badges and service health indicators for SIS, Dining, Shuttle, and Library feeds.
- **Acceptance Criteria:** All four cards load via direct tool routes without generating outbound LLM requests. Clicking any card populates the conversational input field with a related inquiry.

#### FR-19: Comprehensive Visual Error, Latency, and SSE Reconnection Handling
- **Priority:** Must | **Verification:** T, D
- **Description:** The client interface shall handle network latency, service outages, and connection drops gracefully.
- **Inputs:** Network disconnects, slow server responses, and connector failure payloads.
- **Processing & Outputs:**
  - *Stale Notice:* Renders an amber banner when data is stale (e.g., *"Serving cached menu from 10:15 — Dining service unavailable"*).
  - *Empty State:* Renders structured notices for empty datasets (e.g., *"No classes scheduled for today"*).
  - *Latency Warning:* If a query takes > 5 s, displays a "Still processing..." indicator; at 20 s, cancels the request with a retry option.
  - *SSE Auto-Reconnect:* If an SSE connection drops, retries up to 3 times with exponential backoff (1s, 2s, 4s) while displaying a reconnecting banner without clearing the user's typed input.
- **Acceptance Criteria:** Inducing simulated disconnections and service failures in mock mode confirms that each visual state (amber banner, empty state, timeout button, retry banner) renders as specified.
- **Revision note (decided in PA3, recorded in Version 1.1):** the *SSE Auto-Reconnect* item above is superseded. The client does not reconnect or resend automatically after an SSE drop: the partial answer and the typed input are kept, and the user retries explicitly with "Tekrar dene" (retry), so the tool chain is never run a second time without the user knowing. See API Contract v1.1 §3.3 and Design Document, "SSE Connection Drop". The other items of FR-19 are unchanged.

#### FR-20: PostgreSQL Telemetry Auditing and Latency Logging
- **Priority:** Should | **Verification:** T, I
- **Description:** The system shall persist operational telemetry records in PostgreSQL for auditing, monitoring, and performance analytics.
- **Inputs:** Tool execution metrics from the MCP server.
- **Processing:** Logs every tool execution with tool name, execution status, latency duration, cache hit flag, staleness flag, timestamp, and a one-way hashed student ID (plain student IDs are never logged).
- **Outputs:** Structured rows in the PostgreSQL telemetry table.
- **Acceptance Criteria:** Executing 10 tool invocations results in exactly 10 corresponding audit log rows. Inspection confirms that student identifiers are stored as irreversible cryptographic hashes.

---

## 6. Non-Functional Requirements (NFR)

### NFR-01: Performance — Layered Latency Bounds and Decoupled Inference
- **Category:** Performance & Efficiency | **Priority:** Must | **Verification:** M
- **Specification:**
  1. Internal tool dispatching, cache lookups, and in-memory execution shall resolve with a 95th percentile (P95) latency of < 250 ms under normal load (measured across 20 simulated concurrent users over 5 minutes).
  2. Upstream live connector queries shall enforce a strict 800 ms **timeout**.
  3. External LLM inference latency shall be decoupled, tracked independently, and isolated from server-side tool execution telemetries.
- **Acceptance Criteria:** Automated Autocannon/K6 benchmark reports confirm cached P95 latency < 250 ms, with zero connector timeouts exceeding 800 ms.

### NFR-02: Efficiency — Redis Cache Hit Ratio
- **Category:** Efficiency & Cost Optimization | **Priority:** Should | **Verification:** M
- **Specification:** Under normal campus usage patterns (simulated by 20 active users refreshing the dashboard every 30 seconds over a 30-minute period), the shared Redis cache hit ratio shall meet or exceed 90%.
- **Acceptance Criteria:** Telemetry analysis derived from audit logs across the 30-minute test demonstrates an aggregate cache hit ratio ≥ 90%.

### NFR-03: Reliability — Fault Isolation and Cascading Failure Prevention
- **Category:** Reliability & Resilience | **Priority:** Must | **Verification:** T
- **Specification:** The total outage or network blackholing of an upstream data source (e.g., dining portal downtime) shall remain strictly isolated. A failure in one connector shall not increase the P95 latency of independent connectors by more than 10%.
- **Acceptance Criteria:** Injecting total failure into the cafeteria connector does not prevent library or shuttle tools from executing within baseline latency limits.

### NFR-04: Scalability — Stateless Concurrency and Load Distribution
- **Category:** Scalability & Concurrency | **Priority:** Should | **Verification:** M
- **Specification:** The MCP server instances shall be completely stateless, persisting shared state exclusively in Redis and PostgreSQL. Two containerized server instances deployed behind the API gateway shall sustain 100 concurrent requests with an overall HTTP error rate below 1%.
- **Acceptance Criteria:** Load test execution with 100 concurrent virtual users completes with < 1% error rate. Stopping one server instance mid-test does not interrupt active sessions beyond requests in flight.

### NFR-05: Security — Perimeter Token Isolation and Public TLS
- **Category:** Security & Privacy | **Priority:** Must (TLS, Secrets), Could (mTLS) | **Verification:** T, I
- **Specification:**
  1. All external web traffic shall be encrypted via HTTPS/TLS 1.3.
  2. Raw student authentication tokens and private API keys shall be loaded exclusively from environment variables, never committed to git repositories.
  3. External LLM providers shall never receive raw session tokens or unmasked PII.
- **Acceptance Criteria:** Automated repository secret scans identify zero committed credentials. Inspection confirms that outbound requests to Gemini contain only masked placeholder tokens.

### NFR-06: Usability — Navigational Efficiency and Usability Standards
- **Category:** Usability & Interface Design | **Priority:** Must | **Verification:** M, D
- **Specification:** All primary campus metrics (menu, shuttles, library occupancy) shall be accessible from the dashboard within **one click** from the landing screen. In a formal usability evaluation conducted with student users, the system must demonstrate high intuitive usability and clear navigation.
- **Acceptance Criteria:** In a structured usability test conducted with at least 5 student testers:
  1. The mean System Usability Scale (SUS) score shall be ≥ 70 (indicating acceptable to good usability).
  2. At least 80% of participants shall report that the application is easy to use and intuitive in post-test assessments.
  3. 100% of primary metrics on the Campus at a Glance Dashboard are reachable in exactly one click from the initial landing view without scrolling on desktop screens.

### NFR-07: Portability & Responsive Viewport Compatibility
- **Category:** Portability & UI Responsiveness | **Priority:** Must | **Verification:** D
- **Specification:** The web application shall operate across the latest stable releases of Google Chrome, Mozilla Firefox, and Apple Safari. The user interface layout shall adapt responsively across viewport widths from 375 px **(mobile phones)** to 1920 px **(desktop displays)** without introducing horizontal scrollbars.
- **Acceptance Criteria:** Visual inspection across 375 px, 768 px, and 1440 px responsive viewports confirms that all cards and chat bubbles fit within the viewport width.

### NFR-08: Maintainability & Offline Test Coverage
- **Category:** Maintainability & Software Quality | **Priority:** Should | **Verification:** M, I
- **Specification:** The MCP server, connectors, and routing modules shall achieve an automated unit test line coverage of at least 70%. All test suites shall execute completely in mock mode without requiring an active internet connection.
- **Acceptance Criteria:** Running `npm test` with external network interfaces disabled executes in < 15 seconds with ≥ 70% line coverage reported by Jest.

### NFR-09: Deployability — Single-Command Container Orchestration
- **Category:** Deployability & DevOps | **Priority:** Must | **Verification:** D
- **Specification:** The full multi-tier architecture (Web Client, API Gateway, MCP Server, Redis, PostgreSQL) shall start cleanly on any host system with Docker installed using a single command (`docker compose up`), referencing a documented `.env.example` template.
- **Acceptance Criteria:** A reviewer pulls the repository onto a fresh environment, executes `docker compose up`, and accesses both the web client and MCP server health endpoints without manual intervention.

---

## 7. Requirements Traceability Matrix (RTM)

The matrix below maps each Functional and Non-Functional Requirement to its origin in the initial Project Concept Proposal (Concept Notes), its architectural tier, its verification method, and its corresponding feature code in the Project Definition Document:

| Req ID | Target Subsystem / Tier | Concept Proposal Origin | Project Definition Feature | Verification Method | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FR-01** | MCP Server Core / Registry | Section 3.1 - FR-1 | F-1: Campus MCP Tool Server | T, D | Must |
| **FR-02** | MCP Server Transport Layer | Section 3.1 - FR-1 | F-1: Campus MCP Tool Server | T, D | Must |
| **FR-03** | Connector Tier / Dining Module | Section 3.1 - FR-1 & Sec. 4 | F-1 & F-7: Pluggable Connectors | T | Must |
| **FR-04** | Connector Tier / Shuttle Transit | Section 3.1 - FR-1 & Sec. 4 | F-1 & F-7: Pluggable Connectors | T | Must |
| **FR-05** | Connector Tier / Library Feed | Section 3.1 - FR-1 & Sec. 4 | F-1 & F-7: Pluggable Connectors | T | Must |
| **FR-06** | Connector Tier / SIS Adapter | Section 3.1 - FR-1 & FR-2 | F-1 & F-5: Identity Handling | T | Must |
| **FR-07** | Fastify API Gateway / JWT | Section 3.1 - FR-2 | F-5: Secure Identity Handling | T, I | Must |
| **FR-08** | API Gateway / Redis Counters | Section 3.2 - NFR-4 | F-5: Secure Identity Handling | T | Must |
| **FR-09** | Redis Cache Store | Section 3.1 - FR-3 & Sec. 4 | F-4: Resilient Data Access | T | Must |
| **FR-10** | MCP Core / Stale Fallback | Section 3.1 - FR-3 & Sec. 4 | F-4: Resilient Data Access | T | Must |
| **FR-11** | MCP Core / Circuit Breaker | Section 3.2 - NFR-2 | F-4: Resilient Data Access | T | Must |
| **FR-12** | Connector Abstract Interface | Section 3.1 - FR-5 | F-7: Connectors & Mock Mode | T, I | Must |
| **FR-13** | AI Agent / MCP Client SDK | Section 3.1 - FR-6 | F-3: Conversational Assistant | T, D | Must |
| **FR-14** | AI Agent Prompt Sanitizer | Section 3.2 - NFR-4 | F-5: Secure Identity Handling | T, I | Must |
| **FR-15** | Next.js Client Auth State | Section 5.1 - View 1 | F-5: Secure Identity Handling | D | Must |
| **FR-16** | Client-Side Intent Router | Section 3.1 - FR-4 & Sec. 4 | F-6: Bilingual Intent Router | T | Must |
| **FR-17** | Next.js SSE Stream Assistant | Section 5.1 - View 1 | F-3: Conversational Assistant | D, T | Must |
| **FR-18** | Next.js Glance Dashboard | Section 5.2 - View 2 | F-2: Campus Glance Dashboard | D | Must |
| **FR-19** | Client Error Boundaries & UX | Section 5.1, 5.2, & Sec. 7 | F-2, F-3, F-4 UX Resilience | T, D | Must |
| **FR-20** | PostgreSQL Telemetry Store | Section 6.2 - Tech Stack | F-4: Resilient Data Access | T, I | Should |
| **NFR-01** | Redis & Fastify Core Engine | Section 3.2 - NFR-1 | Performance Metric | M | Must |
| **NFR-02** | Redis Cache Store | Section 3.1 - FR-3 | Efficiency Metric | M | Should |
| **NFR-03** | MCP Server Circuit Breaker | Section 3.2 - NFR-2 | Reliability Metric | T | Must |
| **NFR-04** | Containerized Node.js Tier | Section 3.2 - NFR-3 | Scalability Metric | M | Should |
| **NFR-05** | Gateway Perimeter & TLS | Section 3.2 - NFR-4 | Security Metric | T, I | Must |
| **NFR-06** | UI Navigation & Cards | Section 5.1 & 5.2 | Usability Metric | M, D | Must |
| **NFR-07** | Responsive Web Layout | Section 5.1 & 5.2 | Portability Metric | D | Must |
| **NFR-08** | Jest & Synthetic Mock Stubs | Section 6.2 - Tech Stack | Maintainability Metric | M, I | Should |
| **NFR-09** | Docker Compose Architecture | Section 6.1 - System Arch | Deployability Metric | D | Must |

**Summary Totals:**
- **Functional Requirements:** 20 Total (19 Must, 1 Should)
- **Non-Functional Requirements:** 9 Total (6 Must, 3 Should, 1 Could extension)
- **Compliance Status:** Fully satisfies the course criteria (minimum 10 FRs and 5 NFRs).

---

## 8. Constraints

*Added in Version 1.2.* Written by Arda Çelik and integrated by Murat Can Işık. A **requirement constraint** is a condition the delivered system must satisfy (it narrows *what* is acceptable). A **design constraint** is a decision or external fact that limits *how* the system can be built. Technical, operational and legal constraints come from the environment (third-party services, runtime, law, licences). The IDs `RC-xx`, `DC-xx`, `TK-xx`, `OP-xx` and `LG-xx` are new; no existing FR, NFR, TC or AT ID is changed. `TK-` is used for technical constraints because `TC-xx` already means a test case in the QA Plan.

The "How it is met", "Consequence" and "Handling" columns record the state on `dev` @ `5d1d47a` (30 November 2026). They do not change any requirement or acceptance criterion in Sections 5 and 6.

### 8.1 Requirement Constraints

| ID | Constraint | Rationale / source | Affected FR / NFR | How it is met (status on `dev` @ `5d1d47a`) |
| :--- | :--- | :--- | :--- | :--- |
| **RC-01** | Cached tool calls must answer with **P95 < 250 ms** (20 concurrent users) | Dashboard must feel instant; LLM latency is tracked separately | NFR-01 (1, 3), FR-09, FR-18 | Redis cache in front of every connector. End-to-end burst on the 4-service stack: cached p95 **44.41 ms** (TRR v1.6 §2.4). The 5-minute soak is not run |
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
| **RC-13** | Questions in **Turkish and English** | Users are Turkish- and English-speaking students | FR-16, FR-17 | Rule-based TR/EN intent router; the agent is instructed to answer in the question's language, but in the [FR-13 benchmark](assignment3/evidence/FR-13/README.md) one English question was answered in Turkish |
| **RC-14** | "Today" and "now" are **Türkiye time** (UTC+3, no daylight saving) | Menus and departures depend on the local day | FR-03 – FR-06 | `toTurkeyLocalTime`; date boundary 21:00 UTC tested |
| **RC-15** | All automated tests must run **offline in mock mode** | CI and grading without campus access or API keys | NFR-08 | Vitest suites use mock connectors, `InMemoryCacheStore` and `FakeProvider`; real-Redis tests are opt-in (`REDIS_TEST_URL`) |
| **RC-16** | The system must start with **one command** | Reviewers must be able to run it | NFR-09 | `docker compose up` (4 services); PostgreSQL is not part of the stack (FR-20 deferred) |

### 8.2 Design Constraints

| ID | Constraint (decision or external fact) | Rationale | Affected FR / NFR | Consequence for the design |
| :--- | :--- | :--- | :--- | :--- |
| **DC-01** | **TypeScript on Node.js**, one npm-workspaces monorepo (`apps/*`, `packages/*`) | One language for all tiers; shared types in `packages/shared` | all | `ICampusConnector`, tool schemas and API types are shared and compile-checked |
| **DC-02** | Tools are exposed with the **Model Context Protocol** (`@modelcontextprotocol/sdk`; stdio, HTTP with SSE, and the JSON-RPC `POST /mcp` endpoint used by the gateway) | Core idea of the project: any MCP client can use campus data | FR-01, FR-02, FR-13 | Strict JSON Schema per tool; the tool result uses a `json` content block, so standard MCP clients cannot call tools yet (TK-04); Streamable HTTP is not implemented (FR-02 partial, Project Plan deviation D4) |
| **DC-03** | **Fastify 4.28** for the API gateway | Hook lifecycle for token termination, built-in schema validation, `app.inject()` tests | FR-07, FR-08, NFR-01 | Decision record: [Technical Analysis Report](Technical_Analysis_Report.md) TAR-2. Fastify 4 has been out of support since 30 Jun 2025; `npm audit` lists advisories whose fix is Fastify 5 (review finding RV-15) |
| **DC-04** | **One Redis 7 instance** is the shared cache and the rate-limit store; no Redis Cluster | Shared state for stateless MCP instances, survives restarts; Cluster removed from scope (PDD §11) | FR-08, FR-09, FR-10, NFR-02, NFR-04 | `RedisCacheStore` behind the `CacheStore` interface; `InMemoryCacheStore` only offline. Decision record: TAR-1 |
| **DC-05** | **Docker Compose**: 4 services (`web`, `api-gateway`, `mcp-server`, `redis`) on 3 networks (`edge`, `internal`, `egress`) | Single-command start; network isolation instead of mTLS | NFR-05, NFR-09 | `redis` and `mcp-server` publish no host port; only `mcp-server` reaches the Internet (Gemini) |
| **DC-06** | **Google Gemini API** behind the `LlmProvider` adapter (model from `GEMINI_MODEL`) | Only LLM with a confirmed free key for the team (PDD §4.3) | FR-13, FR-14, NFR-01 (3) | Quotas and terms of the free tier apply (TK-01, LG-04); `FakeProvider` for tests |
| **DC-07** | **No official TOBB ETÜ API** for menu, shuttle, library or SIS → **synthetic data** | Access was never granted (risk R-1) | FR-03 – FR-06, FR-12 | Seeded mock connectors; `live` mode is `UnavailableLiveConnector`, an explicit "unavailable" placeholder — no scraping |
| **DC-08** | **Mock SSO issuer** (HS256 JWT) instead of the university SSO | University SSO not available | FR-07, FR-15 | Same claim structure as a real token; development-only, documented in Deployment Plan §3.2 |
| **DC-09** | **Next.js** web client; browser calls go through the Next.js `/api/v1/*` rewrite to the gateway | Browser never talks to internal services | FR-15 – FR-19 | Session JWT kept in `sessionStorage`; guests share one rate-limit bucket (OP-04) |
| **DC-10** | One **common connector interface** with a per-connector `mock` / `live` switch by environment variable | Hot-swappable sources without code changes | FR-12 | `ManagedCampusConnector`, `createCampusConnectors(config)`, `*_CONNECTOR_MODE` variables |
| **DC-11** | **Rule-based** intent router on the client (no ML model) | Deterministic, testable, no LLM cost for simple queries | FR-16 | Accuracy limited by the patterns (82.5 % on unseen queries before the PA3 fix, Design §2.2) |
| **DC-12** | **Budget: 0 TL cash, 70 planned person-hours** | Student project (Project Plan §9–10) | all | Free tiers and open-source tools only; PostgreSQL telemetry (FR-20), connector health card (FR-18 D) and NFR-04 scaling test deferred |

### 8.3 Technical, Operational and Legal Constraints

#### Technical (TK)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **TK-01** | **Gemini free-tier quotas** (requests per minute / per day, tokens per minute) are set by Google per model and can change without notice; a key may lose access to a model | FR-13, NFR-01 (3) | Intent router keeps card queries away from the LLM; gateway rate limit (RC-11); model name configurable (`GEMINI_MODEL`); limits are not hard-coded. Source: [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) |
| **TK-02** | A Redis outage must not fail tool calls | NFR-03, FR-09 | 200 ms per-operation timeout; read error = cache miss, write error = skipped (`ResilientConnectorExecutor`) |
| **TK-03** | All our measurements come from one machine per run (Compose host or a Linux development environment); no separate load generator | NFR-01 – NFR-04 | Every evidence file states its environment; results are not presented as production capacity |
| **TK-04** | The `json` content type in tool results is not a standard MCP content type | FR-01 | `tools/list` works with MCP Inspector, `tools/call` does not; gateway and agent are not affected (open gap M-09) |

#### Operational (OP)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **OP-01** | Upstream timeout 800 ms; circuit opens after 3 consecutive failures for 60 s, then one half-open probe | FR-10, FR-11 | Constants in `packages/connectors/src/config.ts`; timeout configurable by `UPSTREAM_TIMEOUT_MS` |
| **OP-02** | Cache TTLs 3600 / 120 / 60 / 300 s (menu / shuttle / library / course schedule), retention 3 × TTL | FR-09, FR-10 | `CACHE_TTL_*` variables; acceptance runs start from an empty cache and a pinned `CONNECTOR_FIXED_NOW` (Deployment Plan §2.3) |
| **OP-03** | With `NODE_ENV=production` the MCP server refuses to start without `REDIS_URL` | NFR-04 | Prevents a silent per-process cache in a multi-instance setup |
| **OP-04** | Guests behind the Next.js rewrite share one rate-limit bucket (`trustProxy: false`) | FR-08 | Accepted for the demo; a trusted reverse proxy is needed for production (Deployment Plan §3.5 item 4) |
| **OP-05** | Local deployment only: no public hosting, so no public TLS endpoint; only the outbound Gemini call uses TLS 1.3 | NFR-05 (1) | Recorded as a limitation; verified outbound TLS in the Compose egress test |

#### Legal and licensing (LG)

| ID | Constraint | Affected FR / NFR | Handling |
| :--- | :--- | :--- | :--- |
| **LG-01** | **KVKK (Law No. 6698)**: a student ID is personal data. The 16-hex SHA-256 prefix used in cache keys is pseudonymisation, not anonymisation | FR-06, FR-14, FR-20, NFR-05 | Data minimisation (only course schedule needs the ID); Redis internal-only; synthetic IDs in tests (`demo-student-01`); a keyed hash is the next step |
| **LG-02** | Real menus, timetables and floor plans belong to the university | FR-03 – FR-05 | Invented dish names, routes and floor names; no copied or scraped material |
| **LG-03** | Licences of used software: Fastify, Next.js, React, MCP SDK, `redis` client, `jose`, `zod`, Vitest are **MIT**; TypeScript is **Apache-2.0**. The `redis:7-alpine` image follows the newest 7.x release; Redis 7.4 and later are dual-licensed **RSALv2 / SSPLv1** (7.2 and earlier: BSD-3) | DC-04, DC-05 | Internal, non-commercial use in a course project is allowed by all of these; offering Redis itself as a managed service would not be. Sources: package metadata in `node_modules`, [Redis licensing announcement](https://redis.io/blog/redis-adopts-dual-source-available-licensing/) |
| **LG-04** | **Gemini API terms (unpaid tier)**: submitted content may be used to improve Google products and read by human reviewers; personal or sensitive information must not be submitted; users must be 18+ | FR-13, FR-14, NFR-05 (3) | PII scrubber before every prompt (RC-08); only synthetic data reaches the model. Source: [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms) |

---

## 9. Revision History

| Revision | Date | Lead Author | Reviewer | Summary of Changes |
| :--- | :--- | :--- | :--- | :--- |
| **v0.1** | 22 Oct 2026 | Murat Can Işık | — | Initial draft based on Concept Notes and core pseudocode. |
| **v0.5** | 26 Oct 2026 | Murat Can Işık | Ahmet Sefa Efendioğlu | Expanded functional requirements to 12 items; drafted preliminary NFRs. |
| **v0.9** | 30 Oct 2026 | Murat Can Işık | Yunus Emre Biçer | Integrated stakeholder classes, mock-mode assumptions, and acceptance criteria. |
| **v1.0** | 1 Nov 2026 | Murat Can Işık | Ahmet Sefa Efendioğlu | Final deliverable compiled for Assignment 1 submission; cross-audit and consistency verified. |
| **v1.1** | 1 Dec 2026 | Murat Can Işık | — | Added Section 4.1 (HL_FR → DT_FR and HL_NFR → NFR mapping), Change Record and section-based Contribution Table; revision note under FR-19. |
| **v1.2** | 1 Dec 2026 | Murat Can Işık | — | Added Section 8, Constraints (content by Arda Çelik); Revision History renumbered to Section 9. |
| **v1.3** | 1 Dec 2026 | Murat Can Işık | — | Updated a Test Results Report version reference in Section 8.1. |

*This document constitutes the official Requirements Document deliverable for Group-ASYM in BIL 481 Software Engineering, Fall 2026, authored by Murat Can Işık and reviewed/verified by Ahmet Sefa Efendioğlu.*

---

**Effort reconciliation across Assignment 1 documents**

The three document-specific task matrices report 3.0 person-hours per document (9.0 hours total). The Project Plan separately allocates 10.0 estimated person-hours to Phase 1 (2.5 per member). These are reported document efforts versus planning allocations, not two actual-work totals. The 1.0-hour difference is planned capacity not accounted for in the three document matrices; it must not be counted as completed effort without a corresponding work record.

