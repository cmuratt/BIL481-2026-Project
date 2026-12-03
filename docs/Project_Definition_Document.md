# Project Definition Document

**Campus Data Orchestrator — An MCP-Based Campus Data Orchestrator**

| | |
| --- | --- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Assignment** | Project Assignment 1 |
| **Group** | Group-ASYM |
| **Group members** | Arda Çelik (241101065), Murat Can Işık (241101013), Yunus Emre Biçer (241101009), Ahmet Sefa Efendioğlu (241101066) |
| **Contributors to this document** | **Arda Çelik** (author, all content sections; Version 1.1 – 1.3 updates), **Murat Can Işık** (Version 1.4 update), **Ahmet Sefa Efendioğlu** (cross-review, table of contents, PDF conversion; 5 December compliance audit) |
| **Version / Date** | **1.4, 3 December 2026** (5 December closure). Version 1.0 (final for Project Assignment 1, 1 November 2026) is kept in the Git history and as PDF in `docs/PA-1-01-11-2026/`; see the [Change Record](#change-record) |
| **Related documents** | Concept Notes (`docs/Concept Notes.pdf`), Requirements Document, Project Plan Document, Design Document, [Technical Analysis Report](Technical_Analysis_Report.md), constraints input [`docs/_sections/dec5-arda-constraints.md`](_sections/dec5-arda-constraints.md), data note [`docs/assignment3/piazza/arda-data-quality.md`](assignment3/piazza/arda-data-quality.md) |

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
| --- | --- | --- | --- | --- |
| 1.0 | 01.11.2026 | All | Final version for Project Assignment 1 | Arda Çelik; reviewed by Ahmet Sefa Efendioğlu |
| 1.1 | 30.11.2026 | Header, Change Record, Contribution Table, TOC, 4.3, 4.4 (new), 4.5 (new), 11, 12, 13, 14 (new), Appendix A (new) | 5 December closure: access status of external sources updated; synthetic data source stated; feature set (included / excluded with rationale) added with details in Appendix A; constraint summary added; Section 11 extended with the changes made in Assignments 2 and 3; references and data sources listed; section-based Contribution Table; Concept Notes file name and Assignment 1 folder path (D-2) corrected | Arda Çelik |
| 1.2 | 01.12.2026 | Header, 11.3, 11.4 (SC-1), 13, Appendix A.2 (F-2), Contribution Table | Card-to-chat action implemented in the Delta (PR #80, review finding RV-01): no longer listed as missing. SC-1 and F-2 stay partly met / partly included because the connector health card (and, for SC-1, FR-20) is still missing | Arda Çelik |
| 1.3 | 01.12.2026 | Header, 11.3, 11.4, 13, 14 | References to other documents updated to their current versions (Requirements v1.3, Project Plan v1.3, Design Document v1.7, SAD v1.1, QA Plan v1.9, Test Results Report v1.5, Technical Analysis Report v1.1); content unchanged | Arda Çelik |
| 1.4 | 03.12.2026 | Header, 11.3, 11.4 (SC-1), 13, 14, Appendix A.2 (F-2), Contribution Table | Card-to-chat action listed as missing again: PR #80 was reverted, because changes after Assignment 3 are not accepted. Document references updated | Murat Can Işık |

**How to read Versions 1.1 – 1.4.** Sections 1–10 keep the 1 November 2026 baseline text so that the original definition
stays visible. Everything that changed after that date is listed in [Section 11](#11-changes-since-the-concept-notes-and-since-version-10);
Sections 4.4, 4.5, 14 and Appendix A are new.

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| --- | --- | --- |
| 1–3 Project name, summary, objectives | Arda Çelik | Written for Version 1.0 |
| 4.1–4.3 Scope, external dependencies | Arda Çelik (author); Murat Can Işık (technical check, v1.0) | Written for Version 1.0; access status updated in Version 1.1 |
| 4.4 Data source and feature set; Appendix A | Arda Çelik | New in Version 1.1, from the connector data note (`arda-data-quality.md` §1–§2) |
| 4.5 Constraint summary | Arda Çelik | New in Version 1.1, summary of `docs/_sections/dec5-arda-constraints.md` |
| 5–7 Target audience, key features, deliverables | Arda Çelik | Written for Version 1.0 |
| 8–9 Budget and resources, risks | Arda Çelik (author); Yunus Emre Biçer (consistency with the Project Plan, v1.0) | Written for Version 1.0 |
| 10 Success criteria | Arda Çelik | Written for Version 1.0; status in Section 11.4 (Version 1.1) |
| 11 Changes since the Concept Notes and since Version 1.0 | Arda Çelik | 11.1 from Version 1.0; 11.2–11.4 new in Version 1.1; 11.3 and 11.4 (SC-1) updated in Version 1.2 and, by Murat Can Işık, in Version 1.4 |
| 12–14 Task matrix, revision history, references | Arda Çelik; Ahmet Sefa Efendioğlu (guideline check, TOC, PDF in v1.0; compliance audit in v1.1) | Updated in Versions 1.1 – 1.3 |

## Table of Contents

1. [Project Name](#1-project-name)
2. [Project Summary](#2-project-summary)
3. [Objectives](#3-objectives)
4. [Scope](#4-scope)
   - 4.1 [In Scope](#41-in-scope)
   - 4.2 [Out of Scope](#42-out-of-scope)
   - 4.3 [External Dependencies and Access Status](#43-external-dependencies-and-access-status)
   - 4.4 [Data Source and Feature Set](#44-data-source-and-feature-set)
   - 4.5 [Constraint Summary](#45-constraint-summary)
5. [Target Audience](#5-target-audience)
6. [Key Features](#6-key-features)
7. [Deliverables](#7-deliverables)
8. [Budget and Resources](#8-budget-and-resources)
9. [Risks and Mitigation Strategies](#9-risks-and-mitigation-strategies)
10. [Project Success Criteria](#10-project-success-criteria)
11. [Changes Since the Concept Notes and Since Version 1.0](#11-changes-since-the-concept-notes-and-since-version-10)
    - 11.1 [Concept Notes → Version 1.0](#111-concept-notes--version-10)
    - 11.2 [Changes in Assignment 2 (2–15 November 2026)](#112-changes-in-assignment-2-215-november-2026)
    - 11.3 [Changes in Assignment 3 and the 5 December closure (16 November – 5 December 2026)](#113-changes-in-assignment-3-and-the-5-december-closure-16-november--5-december-2026)
    - 11.4 [Status of the success criteria (30 November 2026)](#114-status-of-the-success-criteria-30-november-2026)
12. [Document-Specific Task Matrix](#12-document-specific-task-matrix)
13. [Revision History](#13-revision-history)
14. [References and Data Sources](#14-references-and-data-sources)
- [Appendix A — Feature Set Details](#appendix-a--feature-set-details)

---

## 1. Project Name

**Campus Data Orchestrator** (full title: *Model Context Protocol (MCP) Based Campus Data Orchestrator*).

The name describes what the system does: it *orchestrates* data from several separate campus services and exposes it through one open standard, the Model Context Protocol (MCP), so that both a web client and AI assistants can use it.

## 2. Project Summary

Students and staff at a university campus depend on several unconnected digital systems for everyday decisions: the Student Information System (SIS) for class schedules, the dining portal for the daily cafeteria menu, the library portal for seat occupancy, and the transport portal for campus shuttle ("ring") times. Each system has its own web page and data format, so answering a simple question such as *"What is for lunch today, and can I catch a ring after my 10:30 class?"* requires opening three or four different pages and combining the information by hand.

Campus Data Orchestrator solves this fragmentation by placing an MCP server between campus data sources and their users. Each campus service is wrapped by a connector and exposed as a standardized MCP *tool* with a strict JSON Schema. A web client offers two ways to use these tools: a **Campus at a Glance dashboard** that shows frequently needed information (menu, shuttles, library occupancy) instantly without calling an AI model, and a **conversational assistant** that uses a Large Language Model (LLM) to combine several tools and answer multi-service questions in one reply. The system is designed to stay useful when a campus service is down (cached data with a clear "stale" notice), to keep student credentials away from the LLM, and to run fully on synthetic (mock) data when real campus interfaces are not accessible.

## 3. Objectives

By the end of the project (15 January 2027) the team aims to achieve the following product objectives:

| ID | Objective | Linked features |
| --- | --- | --- |
| O-1 | Expose four campus services (cafeteria menu, shuttle schedule, library occupancy, personal course schedule) as MCP tools that any MCP-compatible client can discover and call. | F-1 |
| O-2 | Provide a web dashboard that shows the four most frequently needed pieces of campus information in a single screen without LLM cost or delay. | F-2, F-6 |
| O-3 | Provide a conversational assistant that answers compound, multi-service questions in a single turn, in Turkish or English. | F-3, F-6 |
| O-4 | Keep the service usable during upstream outages through caching, stale-if-error fallback, and circuit breaking, and tell the user clearly when data is not fresh. | F-4 |
| O-5 | Protect student identity: authenticate at an API gateway, never pass tokens to the LLM, and remove personally identifiable information (PII) from prompts. | F-5 |
| O-6 | Make the whole system runnable and testable without access to real campus systems, using connectors with synthetic data generators. | F-7 |

## 4. Scope

The scope is deliberately limited to a **small, complete version** that four members can implement, test, and demonstrate within the planned 70 person-hours (see the Project Plan Document). Essential functions are separated from optional extensions; the priority of each requirement is given in the Requirements Document.

### 4.1 In Scope

- An MCP server (TypeScript/Node.js) registering four tools: `get_cafeteria_menu`, `get_shuttle_schedule`, `get_library_occupancy`, `get_course_schedule`, available over Streamable HTTP (and stdio for local MCP clients).
- One connector per service behind a common connector interface, each with a **mock mode** that returns realistic synthetic data. Live mode is implemented only for sources whose access is confirmed (see 4.3).
- Caching in a single Redis instance with per-tool TTLs, stale-if-error fallback, and a circuit breaker per connector.
- An API gateway (Fastify) that verifies JWTs issued by a **local mock SSO issuer**, applies rate limiting, removes the token, and injects the verified student ID into an internal header.
- An AI agent component that uses an LLM API (Gemini by default, behind a provider adapter) to plan tool calls and write the combined answer.
- A Next.js web client with two views: the conversational assistant (with streamed answers and tool-call badges) and the Campus at a Glance dashboard, plus a rule-based Turkish/English intent router that sends simple queries straight to the dashboard data path.
- Clear user-facing handling of errors, missing information, slow responses, and interrupted connections.
- PostgreSQL (via Prisma) for tool-call telemetry and audit logs.
- Local deployment with Docker Compose, automated tests (unit, integration, load), and project documentation.

### 4.2 Out of Scope

- Real integration with TOBB ETÜ's production SIS, SSO, shuttle GPS, or library turnstile systems. These are replaced by mock connectors unless official access is granted.
- Production hosting, high availability, Redis Cluster mode, and Kubernetes. The system runs locally (optionally a free-tier demo host); multi-instance scaling is only demonstrated with two local containers.
- Mutual TLS between all internal services (optional extension; TLS is used on the public endpoint only).
- Native mobile applications, push notifications, and offline mode.
- Write operations on campus systems (e.g., booking a library seat, registering for courses, paying for meals).
- Training or fine-tuning an LLM, and voice input/output.
- Personalization beyond the student's own course schedule (no recommendation engine).

### 4.3 External Dependencies and Access Status

Following the TA's guidance to verify external dependencies early, each dependency is labeled as **confirmed** or **planned**. Anything not confirmed is implemented with representative mock data, and the mock is used in all automated tests regardless of status.

| Dependency | Used by | Access status (27 Oct 2026) | Approach |
| --- | --- | --- | --- |
| LLM API (Google Gemini API key from Google AI Studio) | AI agent (F-3) | **Confirmed**: team members can create API keys; free tier is rate-limited | Use free tier during development; provider adapter allows switching provider |
| TOBB ETÜ cafeteria menu web page | Cafeteria connector | **Planned**: public page, scraping terms and page structure to be checked by 2 Nov 2026 | Mock connector first; live scraper only if access is confirmed |
| Campus shuttle (ring) timetable | Shuttle connector | **Planned**: no public API known; a published timetable may be transcribed | Mock connector with timetable-based synthetic departures |
| Library occupancy feed | Library connector | **Unavailable**: no public feed | Mock connector only (`isSimulated: true` in responses) |
| Student Information System (course schedule) | Schedule connector | **Unavailable**: no student API access | Mock connector with synthetic student schedules |
| University SSO (OAuth2/OIDC) | API gateway | **Unavailable** | Local mock SSO issuer that signs test JWTs with the same claims structure |
| Redis, PostgreSQL, Node.js libraries | All back-end components | **Confirmed**: open source, run locally via Docker | Docker Compose |

Where mock data is used, the user interface and the API responses mark it as simulated so that demonstrations never present synthetic data as real campus data.

**Status update (Version 1.1, 30 Nov 2026).** None of the four campus sources became available. The cafeteria page was
not scraped: the page content belongs to the university (constraint LG-02), and a scraper would have given a live mode
that looks official without permission. All four connectors therefore run in mock mode. The `live` mode exists only as
an explicit "unavailable" placeholder (`UnavailableLiveConnector`). The Gemini API key, Redis and the open-source
libraries were used as planned; the mock SSO issuer replaced the university SSO. PostgreSQL was not used (Section 11.3).

### 4.4 Data Source and Feature Set

**Data source.** All campus data in the prototype are **synthetic** and are labelled as synthetic; no official API was
available. Live mode is an explicit unavailable placeholder. The connectors generate data from a fixed seed
(`481-FALL-2026`) and the clock, so the same request gives the same answer. Every response carries
`isSimulated: true`, and the web client shows "Sentetik veri". `meta.source` (`LIVE`, `CACHE_HIT`, `STALE`) says *how* a
result was obtained, not *whether it is real*; the two fields are kept separate.

**Feature set (short).** The table lists what each data domain includes and what was left out on purpose. Field-level
details and the generation rules are in [Appendix A](#appendix-a--feature-set-details).

| Domain (MCP tool) | Included | Excluded, with the main reason |
| --- | --- | --- |
| Cafeteria menu (`get_cafeteria_menu`) | lunch and dinner dishes, calories, allergens, weekend closure | prices and the real daily menu — no source; invented values would look official |
| Shuttle (`get_shuttle_schedule`) | route, next ≤ 3 departures, active vehicles | GPS positions and live delays — no telematics source |
| Library (`get_library_occupancy`) | occupancy and capacity per floor, quiet areas, totals | turnstile counts, bookings, per-seat state — no access; privacy |
| Course schedule (`get_course_schedule`) | course code and title, instructor, room, day and time of the signed-in student | grades, transcripts, names and any other identity data — privacy; not needed |

At system level, Appendix A.2 shows which of the key features F-1 – F-7 (Section 6) are included, partly included or
excluded in the delivered version, and why.

### 4.5 Constraint Summary

The full list (16 requirement constraints, 12 design constraints, technical, operational and legal constraints, each
with ID, rationale and affected FR/NFR) is in `docs/_sections/dec5-arda-constraints.md` and is integrated into the
Requirements Document (Constraints section). The constraints that most shape this project are:

| ID | Constraint | Consequence |
| --- | --- | --- |
| DC-07 | No official TOBB ETÜ API for menu, shuttle, library or SIS | Synthetic data only (Section 4.4); RC-10: every answer says so |
| DC-06, TK-01, LG-04 | Gemini free tier: quotas set by Google; no personal data may be sent to the unpaid service | Intent router keeps simple queries away from the LLM; PII scrubber before every prompt |
| RC-01, RC-02 | Cached calls P95 < 250 ms; upstream cut off after 800 ms | Redis cache, timeout and circuit breaker in the connector tier ([Technical Analysis Report](Technical_Analysis_Report.md) TAR-1) |
| RC-06, RC-07, RC-08 | Token ends at the gateway; identity only from the verified header; no PII in prompts or logs | Fastify gateway (TAR-2), hashed IDs in cache keys, scrubbed prompts |
| LG-01 | KVKK: a student ID is personal data | Data minimisation; synthetic IDs in tests; Redis internal-only |
| DC-12 | 0 TL cash budget, 70 planned person-hours | Free tiers and open-source software only; optional items dropped first |

## 5. Target Audience

| Audience | Needs | How the project serves them |
| --- | --- | --- |
| **Undergraduate and graduate students** (primary users) | Quick answers about meals, shuttles, study space, and their own classes, often on a phone between classes | Dashboard for one-glance answers; assistant for combined questions in Turkish or English |
| **Faculty and staff** | Shuttle times, cafeteria menu, library availability | Dashboard and assistant (without personal schedule data) |
| **Campus IT and developers** | A standard way to expose campus data to AI tools and applications | MCP server with documented tool schemas and a pluggable connector interface |
| **Course staff (instructor, TA)** | Evaluation of a well-engineered, demonstrable system | Mock mode makes every feature demonstrable without campus credentials |

## 6. Key Features

| ID | Feature | Description |
| --- | --- | --- |
| F-1 | **Campus MCP Tool Server** | Exposes four campus services as MCP tools with strict JSON Schemas; any MCP client (e.g., MCP Inspector or a desktop AI assistant) can list and call them. |
| F-2 | **Campus at a Glance Dashboard** | Four widget cards (cafeteria menu, next shuttles, library occupancy, service status) with manual refresh and "last updated" times, served from cache without LLM calls. |
| F-3 | **Conversational Campus Assistant** | Chat interface where an LLM agent plans multiple tool calls and returns one combined, streamed answer, with badges showing each tool call's status and duration. |
| F-4 | **Resilient Data Access** | Per-tool caching, stale-if-error fallback with an `isStale` flag and timestamp, and a circuit breaker that isolates a failing service. |
| F-5 | **Secure Identity Handling** | API gateway verifies the student's token, strips it, and passes only a verified student ID; PII is removed before any prompt reaches the LLM; per-student rate limiting. |
| F-6 | **Bilingual Intent Router** | Client-side rule-based router that recognizes simple Turkish and English queries (e.g., "yemekte ne var", "next ring") and answers them directly; compound or ambiguous queries go to the assistant. |
| F-7 | **Pluggable Connectors with Mock Mode** | Common connector interface; each connector can switch between live and mock mode through configuration, without code changes. |

## 7. Deliverables

| # | Deliverable | Format / location | Planned date |
| --- | --- | --- | --- |
| D-1 | Concept Notes (Assignment 0) | PDF in `docs/` and Google Drive | Completed (October 2026) |
| D-2 | Project Definition, Requirements, and Project Plan documents (Assignment 1) | Markdown in `docs/`, PDFs in `docs/PA-1-01-11-2026/` and in Drive folder `PA-1-01-11-2026` | 1 Nov 2026 |
| D-3 | Design documentation (architecture, interface and data design) and repository skeleton | Markdown/PDF in `docs/`, code skeleton in repository | 20 Nov 2026 (exact Assignment 2 date to be announced by course staff) |
| D-4 | Working software: MCP server, gateway, agent, connectors, web client | Source code in GitHub repository, `docker-compose.yml` | 25 Dec 2026 |
| D-5 | Test suite and test report (unit, integration, load, usability results) | Code in repository, report in `docs/` | 15 Jan 2027 |
| D-6 | Final project documentation, user/installation guide, and demo | PDF in `docs/`, README, live demo | 15 Jan 2027 |

## 8. Budget and Resources

**Human resources.** Four team members, each planning 17.5 hours over the term (70 person-hours in total). Roles and the effort breakdown are given in the Project Plan Document.

**Software tools (all free or open source).**

- Languages and frameworks: TypeScript, Node.js, Fastify, `@modelcontextprotocol/sdk`, Next.js, React, Tailwind CSS.
- Data: Redis (single instance), PostgreSQL with Prisma ORM.
- Testing: Jest, Supertest, MCP Inspector, a load-testing tool (k6 or autocannon).
- Collaboration: GitHub (repository, Issues, Projects board, pull requests), Google Drive, Google Meet, WhatsApp.
- Development: VS Code, Docker Desktop.

**Hardware.** Members' own laptops. No servers are purchased; all services run locally in Docker containers.

**Learning resources.** MCP specification and SDK documentation, Fastify and Next.js documentation, course lecture notes, TA office hours (Thursday and Friday, 16:30–18:20, TM-213).

**Time.** 19 October 2026 to 15 January 2027 (about 13 weeks), divided into four phases (see Project Plan Document).

**Budget considerations.**

| Cost item | Planned approach | Expected cost |
| --- | --- | --- |
| LLM API usage (tokens) | Free tier for development; intent router keeps simple queries away from the LLM; short system prompts; usage monitored weekly | 0 TL planned |
| Server infrastructure | Local Docker Compose; optional free-tier host for the demo | 0 TL |
| Software licenses | Open-source tools only | 0 TL |
| Contingency | If the free LLM tier is not sufficient for testing and the demo, the team may enable a paid key with a spending cap agreed in advance by all members | Small, capped; only with team approval |

## 9. Risks and Mitigation Strategies

Likelihood (L) and impact (I) are rated Low / Medium / High. The same risk IDs are used in the Project Plan Document.

| ID | Risk | L | I | Mitigation strategy |
| --- | --- | --- | --- | --- |
| R-1 | No access to real campus data sources (SIS, library, shuttle, SSO) | High | Medium | Mock connectors and mock SSO from the start (F-7); live mode only for confirmed sources; all tests run in mock mode |
| R-2 | External service outage or slow response during use or demo | Medium | High | Caching with stale-if-error, 800 ms upstream timeout, circuit breaker; demo runs in mock mode |
| R-3 | LLM API cost, quota limits, or rate limiting | Medium | Medium | Free tier, intent router bypass for simple queries, response caching for tools, provider adapter to switch LLM provider |
| R-4 | LLM gives wrong or invented answers (hallucination) | Medium | High | Agent answers only from tool results; low temperature; tool results shown as badges; scripted compound-query tests |
| R-5 | Leakage of student tokens or PII to the LLM provider | Low | High | Token termination at the gateway; PII scrubbing; automated test that checks logged prompts contain no IDs, names, or e-mails |
| R-6 | Scope too large for 70 person-hours | High | High | Must/Should/Could priorities; optional items (mTLS, Redis Cluster, live scrapers) are dropped first; scope reviewed at the end of each phase |
| R-7 | Team member unavailable (illness, exams, other course load) | Medium | Medium | Every module has a secondary reviewer who knows it through code review; tasks tracked on the GitHub Projects board |
| R-8 | Unfamiliar technologies (MCP SDK, SSE, Redis) slow development | Medium | Medium | Early technical spike in the Design phase; small vertical prototype (one tool end-to-end) before full development |
| R-9 | Integration problems between separately developed components | Medium | Medium | Interfaces and JSON Schemas fixed in the Design phase; small, frequent pull requests into `dev`; integration tests in CI on every pull request |
| R-10 | Merge conflicts or lost work in GitHub | Low | Medium | Feature branches, pull requests into `dev` with review, no direct commits to `main` |

## 10. Project Success Criteria

The project will be considered successful if the following measurable criteria are met at the final evaluation (15 January 2027):

| ID | Success criterion | How it is measured |
| --- | --- | --- |
| SC-1 | All 7 key features (F-1 to F-7) are implemented and all **Must** requirements in the Requirements Document pass their acceptance tests. | Acceptance test checklist in the test report |
| SC-2 | Cached tool calls complete in under 250 ms at the 95th percentile (P95) with 20 concurrent simulated users. | Load test report |
| SC-3 | At least 80% of student testers (minimum 5 students) find the application easy to use, and the average System Usability Scale (SUS) score is at least 70. | Usability test with SUS questionnaire |
| SC-4 | The assistant answers at least 8 of 10 scripted compound (multi-service) questions correctly and calls the correct tools. | Scripted scenario test |
| SC-5 | No student token, student ID, name, or e-mail address appears in any prompt sent to the LLM during the test runs. | Automated prompt-log inspection test |
| SC-6 | A new user can start the full system with one command (`docker compose up`) on a clean machine by following the README. | Fresh-install check by a member who did not write the setup |
| SC-7 | Every assignment is delivered on time, and the total effort stays within 70 person-hours ± 10%. | Submission dates and effort log |

## 11. Changes Since the Concept Notes and Since Version 1.0

### 11.1 Concept Notes → Version 1.0

The concept was refined after the TA's general feedback on project concepts (keep scope achievable, verify external dependencies early, consider the user experience):

| Concept Notes | This document | Reason |
| --- | --- | --- |
| Redis Cluster mode | Single Redis instance | Cluster adds operational work without changing the demonstrated behavior; moved out of scope (R-6) |
| Student SSO / OAuth2 | Local mock SSO issuer with the same JWT claims | Real SSO access is not available (Section 4.3) |
| TLS/mTLS between all services | TLS on the public endpoint; mTLS as optional extension | Keeps the core scope achievable |
| Several possible LLM providers | Gemini by default behind a provider adapter | One confirmed provider; adapter keeps the option to switch |
| Connectors to live campus systems | Mock mode by default; live mode only for confirmed sources | Distinguishes confirmed integrations from planned ones |
| Error handling mainly on the server | Explicit user-facing handling of outages, missing data, slow responses, and lost connections | User experience feedback |

### 11.2 Changes in Assignment 2 (2–15 November 2026)

| Version 1.0 said | What was done | Reason / reference |
| --- | --- | --- |
| Redis for caching (assumed) | Redis confirmed after a prototype comparison with an in-memory `Map`; the `Map` kept behind the same interface for offline tests | Technical Analysis Report TAR-1 |
| Fastify for the gateway (assumed) | Confirmed after a comparison with Express | Technical Analysis Report TAR-2 |
| Testing with Jest and Supertest (Section 8) | Vitest for all workspaces; gateway tests with Fastify `app.inject()` instead of Supertest | One test runner for the TypeScript monorepo; tests without network ports |
| Live mode "only for confirmed sources" | `isSimulated` flag defined in the shared types and the API contract; `meta.source` kept separate from it | Avoid presenting synthetic data as real |
| Assignment 2 design review planned for 20 Nov (D-3) | Delivered 15 Nov | Course deadline (Project Plan deviation D1) |

### 11.3 Changes in Assignment 3 and the 5 December closure (16 November – 5 December 2026)

| Version 1.0 said | What was done | Reason / reference |
| --- | --- | --- |
| Live connectors for confirmed sources; cafeteria scraper possible (Section 4.3) | No source confirmed; all connectors mock; `live` = explicit unavailable placeholder | Section 4.3 update; LG-02 |
| PostgreSQL (Prisma) for telemetry and audit logs (Section 4.1, FR-20) | Not implemented; not in the Compose stack. Each connector call writes one JSON log line instead | Assignment 3 covered the four selected use cases (Project Plan deviations D4, D5) |
| Four dashboard cards incl. service status; clicking a card fills the chat (F-2) | Three cards (menu, shuttle, library); the connector health card and the card-to-chat action are not implemented. The dashboard query box offers example questions instead | Health card: team decision 19 Nov, recorded as a gap in Acceptance Tests §7. Card-to-chat: open review finding RV-01 (`docs/_sections/dec5-arda-review-prioritization.md`) |
| TLS on the public endpoint (Section 4.2) | Local Compose deployment with 4 services and 3 isolated networks; no public endpoint; outbound Gemini call over TLS 1.3 | No public hosting (OP-05) |
| Live demonstration (D-6) | Recorded demo video, 5 Dec 2026 | Course requirement (Project Plan deviation D6) |
| Working software 25 Dec, tests 15 Jan, final documentation 15 Jan 2027 (D-4 – D-6) | Working software and acceptance tests (AT-01 – AT-04, 4/4 PASS) on 22 Nov; final documentation and video 5 Dec 2026 | Assignment 3 deadline and 5 December closure (Project Plan deviations D2, D3, D9) |
| Load test with k6 or autocannon (Section 8) | 500-request burst with 20 concurrent users on the Compose stack; connector-tier benchmark | Time; results and limits in the Test Results Report §2.4 and the Technical Analysis Report |
| Usability test with at least 5 students (SC-3) | Not conducted | Not possible in the time frame; reported as "not measured" (QA Plan v1.10) |
| Constraints only implicit (Sections 4.2–4.3) | Explicit constraint list with IDs (Section 4.5) | Instructor's Piazza announcements for the 5 December closure |

### 11.4 Status of the success criteria (30 November 2026)

*SC-1 row updated on 3 December 2026 (Version 1.4) after PR #80 was reverted; the other rows describe the state on 30 November 2026.*

| ID | Status | Evidence |
| --- | --- | --- |
| SC-1 | **Partly met** (updated 3 Dec 2026). The four selected use cases pass their acceptance tests; F-2 is incomplete (three of four cards; the connector health card and the card-to-chat action are missing) and FR-20 is not implemented | Test Results Report v1.6 §1.2, Acceptance Tests §7 |
| SC-2 | **Met for a burst** (cached p95 44.41 ms, 20 concurrent users, 500 requests); the 5-minute run was not done | Test Results Report v1.6 §2.4 |
| SC-3 | **Not measured** (no SUS session) | QA Plan v1.10 §1.2.1 |
| SC-4 | **Met at agent level: 9 / 10** with real Gemini (1 Dec, run by Murat Can Işık; the gateway and web client were not part of that run). End to end, the compound scenario AT-04 passed | `docs/assignment3/evidence/FR-13/README.md`, AT-04 |
| SC-5 | **Met in the recorded runs**: 0 student IDs, tokens, keys or PII in the outbound prompts of AT-04 and the Gemini Compose trace | `evidence/AT-04/` |
| SC-6 | **Partly verified**: the stack starts with `docker compose up` on the QA owner's machine; a fresh-install check by a member who did not write the setup is not recorded | Deployment Plan v1.5 §2.2 |
| SC-7 | **Assignments on time; effort not verifiable** (hours were not logged) | Project Plan v1.4 §12.3, deviation D7 |

## 12. Document-Specific Task Matrix

| Task in creating this document | Responsible | Support / review | Effort (h) |
| --- | --- | --- | --- |
| Project name, summary, objectives | Arda Çelik | — | 0.5 |
| Scope (in/out), dependency access status | Arda Çelik | Murat Can Işık (technical check) | 0.5 |
| Target audience, key features, deliverables | Arda Çelik | — | 0.5 |
| Budget and resources, risks and mitigation | Arda Çelik | Yunus Emre Biçer (consistency with plan) | 0.5 |
| Success criteria, changes since Concept Notes | Arda Çelik | — | 0.5 |
| Guideline check (5+ features, 3+ success criteria), table of contents, author list, PDF conversion | Ahmet Sefa Efendioğlu | — | 0.5 |
| **Total** | | | **3.0** |

The 2.5 hours of Arda Çelik and the 0.5 hours of Ahmet Sefa Efendioğlu are part of their Analysis & Plan phase effort in the Project Plan Document.

**Version 1.1 update (Sprint 4):**

| Task in updating this document | Responsible | Support / review | Effort (h) |
| --- | --- | --- | --- |
| Access status update (4.3), data source and feature set (4.4, Appendix A), constraint summary (4.5) | Arda Çelik | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded |
| Changes since Version 1.0 and success-criteria status (11.2–11.4) | Arda Çelik | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded |
| Change Record, Contribution Table, TOC, references (14) | Arda Çelik | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded |

*Effort for Version 1.1 was not time-logged (Project Plan deviation D7), so no hours are reported.*

## 13. Revision History

| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 1 Nov 2026 | Arda Çelik; reviewed by Ahmet Sefa Efendioğlu | Final version for Project Assignment 1 |
| 1.1 | 30 Nov 2026 | Arda Çelik | 5 December closure update; details in the [Change Record](#change-record) |
| 1.2 | 1 Dec 2026 | Arda Çelik | Card-to-chat action (PR #80) reflected in 11.3, 11.4 and Appendix A.2 |
| 1.3 | 1 Dec 2026 | Arda Çelik | Document references updated to current versions |
| 1.4 | 3 Dec 2026 | Murat Can Işık | Card-to-chat action not implemented (PR #80 reverted); document references updated |

---

**Effort reconciliation across Assignment 1 documents**

The three document-specific task matrices report 3.0 person-hours per document (9.0 hours total). The Project Plan separately allocates 10.0 estimated person-hours to Phase 1 (2.5 per member). These are reported document efforts versus planning allocations, not two actual-work totals. The 1.0-hour difference is planned capacity not accounted for in the three document matrices; it must not be counted as completed effort without a corresponding work record.


---

## 14. References and Data Sources

**Project documents**

1. Group-ASYM, *Concept Notes*, October 2026 (`docs/Concept Notes.pdf`).
2. Requirements Document (FR-01 – FR-20, NFR-01 – NFR-09) and its Constraints section (Version 1.3).
3. Project Plan Document, Version 1.4 (timeline, Gantt chart, sprint plan, deviations D1 – D9, effort method).
4. Design Document / SDD (Version 1.8) and the Software Architecture Document (`docs/SAD.md`, Version 1.2).
5. API Contract v1.1 (`docs/assignment3/contracts/API_CONTRACT.md`).
6. Acceptance Tests and Criteria v1.0, Test Results Report v1.6, Deployment Plan v1.5, QA Plan v1.10, traceability matrix v0.8, Delta Design and Implementation Report v2.0.
7. [Technical Analysis Report](Technical_Analysis_Report.md) v1.1 (Redis vs. `Map`, Fastify vs. Express).
8. Data features, constraints and connector quality note (`docs/assignment3/piazza/arda-data-quality.md`) and constraints input (`docs/_sections/dec5-arda-constraints.md`).

**Data sources used by the prototype**

| Domain | Source | Notes |
| --- | --- | --- |
| Cafeteria, shuttle, library, course schedule | Synthetic generators in `packages/connectors/src/connectors/` with fixtures in `packages/connectors/src/mock/fixtures/` (`cafeteriaFixtures.ts`, `shuttleFixtures.ts`, `libraryFixtures.ts`, `courseFixtures.ts`) | Seed `481-FALL-2026`; invented dish, route, floor and course data; no copied university material |
| Test identities | Mock SSO issuer of the gateway; synthetic student IDs such as `demo-student-01` | No real student data |
| LLM answers (UC-04) | Google Gemini API (unpaid tier), model set by `GEMINI_MODEL` | Only scrubbed, synthetic content is sent |

**External standards, laws and terms**

1. Model Context Protocol specification and TypeScript SDK (`@modelcontextprotocol/sdk`).
2. Law No. 6698 on the Protection of Personal Data (KVKK).
3. Gemini API Additional Terms of Service: <https://ai.google.dev/gemini-api/terms>; Gemini API rate limits: <https://ai.google.dev/gemini-api/docs/rate-limits>.
4. Redis licensing (RSALv2 / SSPLv1 from Redis 7.4): <https://redis.io/blog/redis-adopts-dual-source-available-licensing/>.

---

## Appendix A — Feature Set Details

### A.1 Data domains: included and excluded fields

| Domain / tool | Included features | Excluded (and why) | Generation rule |
| :--- | :--- | :--- | :--- |
| Cafeteria — `get_cafeteria_menu` | date, `available`, lunch (soup, main dish, vegetarian option, side dish, calories, allergens), dinner (soup, main dish, side dish, calories), `unavailableReason` | prices, portion sizes, real daily menu, nutrition beyond calories (no source; would look authoritative) | pure function of (seed, date); weekends `available: false` with a bilingual reason |
| Shuttle — `get_shuttle_schedule` | route id/name, next ≤ 3 departures (`HH:mm`, strictly after "now"), active vehicles, `lastUpdated` | GPS positions, live delays, stop-level times (no telematics source; would imply real tracking) | fixed weekday/weekend timetables per route; vehicles from (seed, route, date, hour) |
| Library — `get_library_occupancy` | per floor: id, name, occupied seats, capacity, quiet-area flag; totals; `isSimulated` | turnstile counts, room bookings, per-seat state (no access; privacy) | occupancy curve by hour × noise from (seed, floor, date, 15-min bucket); 0 outside opening hours |
| Course schedule — `get_course_schedule` | course code/title, instructor, classroom, day, start/end time | grades, transcripts, student names, any identity data (privacy; not needed by UC-04) | course set from (seed, student ID); identity only from the verified gateway header, never from tool arguments |

Source: `docs/assignment3/piazza/arda-data-quality.md` §2 (v1.0, 21 Nov 2026).

### A.2 Key features in the delivered version

| ID | Feature (Section 6) | Status on 30 Nov 2026 | Included | Excluded or open, with rationale |
| --- | --- | --- | --- | --- |
| F-1 | Campus MCP Tool Server | Included, with gaps | four tools with JSON Schemas over stdio, HTTP with SSE and the JSON-RPC `POST /mcp` endpoint; `tools/list` works with MCP Inspector | `tools/call` through standard MCP clients fails because results use a `json` content block (TK-04), planned after the demo (RV-03); Streamable HTTP transport not implemented (FR-02 partial) |
| F-2 | Campus at a Glance Dashboard | Partly included | menu, shuttle and library cards from the cache without LLM calls; refresh; stale banner | connector health card (needs a new endpoint in three tiers); card-to-chat action (RV-01) |
| F-3 | Conversational Campus Assistant | Included | streamed answers (SSE), tool badges, real Gemini in AT-04 | — |
| F-4 | Resilient Data Access | Included | per-tool TTL cache in Redis, stale-if-error with `isStale` and timestamp, circuit breaker per connector, 800 ms cutoff | — |
| F-5 | Secure Identity Handling | Included | JWT verification and token termination at the gateway, verified identity header, PII scrubbing, per-identity rate limit | real university SSO (not available; mock issuer) |
| F-6 | Bilingual Intent Router | Included | rule-based TR/EN router; unseen-query gap found and fixed in PA3 | — |
| F-7 | Pluggable Connectors with Mock Mode | Included | common connector interface; `mock` / `live` per connector by environment variable | real live connectors (no access, DC-07); `live` is an unavailable placeholder |
