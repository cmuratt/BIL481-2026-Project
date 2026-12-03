# Project Plan Document

**Course:** BIL 481 — Software Engineering  
**Project:** Model Context Protocol (MCP) Based Campus Data Orchestrator  
**Official Short Title:** Campus Data Orchestrator  
**Team:** Group-ASYM  
**Document version / date:** Version 1.4 (Sprint 4: no product code change after Assignment 3), 3 December 2026. Version 1.3 (Sprint 4 task status as of 1 December, PR #85), Version 1.2 (Sprint 4 updated with the demo video tasks, PR #68), Version 1.1 (schedule update: actual timeline, Gantt chart and Sprint Plan, PR #65) and Version 1.0 (Assignment 1 final deliverable, 1 November 2026, PR #3) are preserved in the Git history; see the [Change Record](#change-record).  
**Initial assignment due date:** 1 November 2026, 23:59 (Türkiye time)  
**Project closure:** 5 December 2026 (revised in Version 1.1; the Version 1.0 baseline estimated 15 January 2027 — see [Section 12](#12-schedule-update-actual-timeline-and-gantt-chart))

**Project team:** Murat Can Işık (241101013), Yunus Emre Biçer (241101009), Ahmet Sefa Efendioğlu (241101066), Arda Çelik (241101065).

> **Document authorship:** **Yunus Emre Biçer** (Lead Author, document preparation), **Ahmet Sefa Efendioğlu** (QA Reviewer, cross-document audit, submission coordination). Document-writing assignments are separate from later software implementation roles.

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
|---|---|---|---|---|
| 1.0 | 01/11/2026 | Initial document | Assignment 1 final deliverable: scope, organization, baseline timeline, resources, risks, communication, change management, budget, effort estimation and task assignment (PR #3) | Yunus Emre Biçer |
| 1.1 | 30/11/2026 | Header, Change Record, Contribution Table, Table of Contents, Section 4 (note), Sections 12–14 | Added the actual timeline, a Gantt chart with owners, dependencies, milestones and planned-versus-actual deviations (Section 12) and a Sprint Plan for Sprints 1–4 (Section 13). Project closure revised from 15 January 2027 to 5 December 2026. Former Section 12 (task matrix) moved to Section 14 with a section-level Contribution Table. Sections 1–11 keep their Version 1.0 baseline content. | Yunus Emre Biçer |
| 1.2 | 30/11/2026 | Header, Change Record, Contribution Table, Section 12 (D6), Section 13 (summary, 13.4), Section 14 | Sprint 4 updated with the tasks of the team's demo video task guide (design patterns D-01, deployment UML D-02, quality table D-03, bug table D-04, review prioritization D-05, Delta improvement and report D-06/D-07), the 3 December code freeze and the course's demo requirements (15 minutes, every member speaks, link e-mailed to the instructor and the TA). Status of the tasks delivered on 30 November recorded (PR #65, #66, #67). | Yunus Emre Biçer |
| 1.3 | 01/12/2026 | Header, Change Record, Contribution Table, Section 13.4, Section 14 | Sprint 4 task status updated from the merged pull requests of 30 November – 1 December (PR #65 – #84) with the current document versions; recording tool of the demo video recorded. | Yunus Emre Biçer |
| 1.4 | 03/12/2026 | Header, Change Record, Contribution Table, Section 13.4 | Plan change after the instructor's answer on Piazza: the delta is PA2 → PA3 and changes after PA3 are not accepted. D-06 cancelled (PR #80 reverted), D-07 rewritten, code freeze paragraph updated. Planned versus actual of Sprint 4 added (status of 3 December); video recorded in individual parts and delivered outside the repository. | Murat Can Işık |

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
|---|---|---|
| Header, Change Record, Contribution Table | Yunus Emre Biçer | Version 1.0 preparation; Version 1.1 – 1.3 versioning records |
| 1–3. Scope, Organization, Execution Objectives | Yunus Emre Biçer; review: Ahmet Sefa Efendioğlu | Initial preparation (v1.0) |
| 4. Key Phases, Timeline, and Milestones | Yunus Emre Biçer; review: Ahmet Sefa Efendioğlu | Baseline timeline (v1.0); pointer to the actual schedule (v1.1) |
| 5–9. Resources, Risks, Communication, Change Management, Budget | Yunus Emre Biçer; review: Arda Çelik | Initial preparation (v1.0) |
| 10–11. Effort Estimation, Task Assignment Matrix | Yunus Emre Biçer; review: Murat Can Işık | Initial preparation and FR/NFR alignment (v1.0) |
| 12. Schedule Update and Gantt Chart | Yunus Emre Biçer | Actual timeline from the Git/PR history, Gantt chart, deviation analysis (v1.1) |
| 13. Sprint Plan | Yunus Emre Biçer; task status from all members' PRs | Sprint goals, tasks, planned versus actual, retrospectives (v1.1); Sprint 4 demo video tasks (v1.2); Sprint 4 status (v1.3); D-06 / D-07 plan change by Murat Can Işık (v1.4) |
| 14. Document-Specific Task Matrix | Yunus Emre Biçer, Ahmet Sefa Efendioğlu | Authoring and review records (v1.0, v1.1) |

## Table of Contents

1. [Project Scope](#1-project-scope)
2. [Project Organization and Responsibilities](#2-project-organization-and-responsibilities)
3. [Project Execution Objectives](#3-project-execution-objectives)
4. [Key Phases, Timeline, and Milestones](#4-key-phases-timeline-and-milestones)
5. [Resource Planning](#5-resource-planning)
6. [Risk Management](#6-risk-management)
7. [Communication Plan](#7-communication-plan)
8. [Change Management Plan](#8-change-management-plan)
9. [Budget Plan](#9-budget-plan)
10. [Effort Estimation](#10-effort-estimation)
11. [Task Assignment Matrix and Rationale](#11-task-assignment-matrix-and-rationale)
12. [Schedule Update: Actual Timeline and Gantt Chart](#12-schedule-update-actual-timeline-and-gantt-chart)
13. [Sprint Plan](#13-sprint-plan)
14. [Document-Specific Task Matrix](#14-document-specific-task-matrix)

## 1. Project Scope

Campus Data Orchestrator aims to provide a unified interface for selected campus information sources. The planned system exposes data through a Model Context Protocol (MCP) server and allows students to obtain straightforward information through direct dashboard widgets or combine multiple sources through an LLM-assisted conversational interface.

**In scope:**

- A TypeScript/Node.js MCP server with defined tools for cafeteria menus, library occupancy, shuttle schedules, and course schedules.
- A web-based interface with a dashboard and conversational view.
- A deterministic intent router that directs simple, single-service requests to a direct data path and compound requests to the LLM agent.
- An API gateway providing authentication verification and separation of user credentials from LLM prompts.
- Redis-backed caching, stale-if-error responses, and failure isolation for upstream data sources.
- Modular campus connectors accompanied by synthetic/mock implementations for development and testing.
- Automated tests and deployment/documentation artifacts suitable for a project demonstration.

**Out of scope:**

- Modification of university records, course registrations, payments, or other write operations in campus systems.
- Replacement of official university portals or ownership of their underlying data.
- A guaranteed production-grade launch or unrestricted access to private university APIs.
- Features outside the four campus domains identified in the Concept Notes.

**External dependency:** Actual integration with university services depends on authorized access and available endpoints. The previously submitted Concept Notes explicitly include synthetic/mock connector modes; these will allow development, testing, and a demonstration without unauthorized access. If live integrations or university SSO cannot be implemented, the team will document the limitation and use the change-management process rather than claim simulated behavior is a verified live integration.

## 2. Project Organization and Responsibilities

The following implementation allocation is the team's current **planning proposal**, accepted for this draft by the Project Plan author; all four members should acknowledge their assignments before coding starts. These roles concern the *software project*, not Assignment 1 document authorship.

| Team member | Main implementation responsibility | Primary deliverables |
|---|---|---|
| **Murat Can Işık** | MCP server and LLM integration | MCP tool registry, protocol/dispatcher, agent tool orchestration, Gemini integration |
| **Yunus Emre Biçer** | Frontend and deterministic routing | Next.js dashboard, conversational UI and streaming feedback, bilingual intent router |
| **Arda Çelik** | Campus connectors and resilient data access | Four campus data connectors, deterministic synthetic fixtures, Redis caching, stale-if-error and circuit breaking |
| **Ahmet Sefa Efendioğlu** | API gateway, authentication, security, integration QA | JWT/mock-SSO gateway, rate limiting and credential isolation, cross-module integration tests, release checks |

All members will test their own modules and contribute to integration. The QA lead coordinates final verification rather than performing every test alone. Workload aims for **17.5 estimated person-hours per member**, recognizing that task count does not equal task difficulty; the group will redistribute tasks if actual effort becomes uneven.

**Assignment 1 document ownership:** Arda — Project Definition Document; Murat — Requirements Document; Yunus — Project Plan Document; Sefa — cross-document review, PDF conversion, and submission coordination. These ownership assignments do not determine who implements each technical feature.

## 3. Project Execution Objectives

1. Keep the submitted Concept Notes as the initial scope baseline and use the Requirements Document's **FR-01–FR-20** and **NFR-01–NFR-09** as the detailed verification reference.
2. Implement four MCP-exposed campus services (cafeteria, shuttle, library occupancy and course schedules), using reproducible mock data when official campus sources are inaccessible.
3. Demonstrate the client-side direct path for atomic queries and the Gemini-assisted MCP tool orchestration path for compound queries, when the free API quota permits a live demonstration.
4. Maintain the gateway's authentication boundary, protect credentials and personal information, and mark mock or stale results accurately.
5. Integrate work through identifiable GitHub branches and peer-reviewed pull requests; track blockers, decisions and actual effort.
6. Run module tests, integration tests and requirements-based acceptance checks; identify completed, partially implemented and unimplemented requirements in the project evaluation.

**Implementation order (not a reduction of formal requirements):** First establish the MCP server, the four synthetic campus sources and a basic web interface; then connect Gemini and verify multi-tool queries; then integrate cache, gateway, reliability and security behavior; finally run broader performance, usability and deployment checks. Some stages may overlap. The Requirements Document's *Must / Should / Could* levels remain authoritative; this order does not silently downgrade a Must requirement. The course team is understood not to require 100% implementation, so any incomplete features will be explicitly documented rather than presented as completed.

## 4. Key Phases, Timeline, and Milestones

All dates below follow the team's Assignment 1 task-allocation sheet. Dates other than the **1 November 2026 Assignment 1 deadline** are *team planning targets*, not additional official deadlines announced in the course assignment.

| Phase | Planned dates | Estimated effort | Main outputs and internal milestones |
|---|---|---:|---|
| 1. Analysis and planning | 19 Oct – 1 Nov 2026 | 10 person-hours | Project Definition, Requirements, Project Plan; Assignment 1 due **1 Nov** |
| 2. Design and skeleton | 2 – 20 Nov 2026 | 12 person-hours | Architecture, initial interfaces, component skeletons, design review by **20 Nov** |
| 3. Core development | 21 Nov – 25 Dec 2026 | 36 person-hours | MCP server, UI, connectors, gateway and cache integrations; integration checkpoint by **25 Dec** |
| 4. Testing and delivery | 26 Dec 2026 – 15 Jan 2027 | 12 person-hours | Test results, fixes, demonstration, documentation, closure and evaluation by **15 Jan** |
| **Total** | **19 Oct 2026 – 15 Jan 2027** | **70 person-hours** | |

**Simple Gantt chart (approximate):**

| Phase | Oct 2026 | Nov 2026 | Dec 2026 | Jan 2027 |
|---|:---:|:---:|:---:|:---:|
| Analysis and planning | ███ | ▏ | | |
| Design and skeleton | | ███ | | |
| Core development | | ██ | ███ | |
| Testing and delivery | | | █ | ██ |

**Planned handoffs:** Requirements and scope are baselined at the end of Phase 1; APIs, schemas, and component boundaries are agreed by the end of Phase 2; integrated core features are demonstrated by the end of Phase 3; testing evidence and final deliverables are checked in Phase 4. The course's later assignment dates have not been specified in the supplied Assignment 1 instructions and must be added if announced.

**Closure and evaluation:** On 15 January 2027, the team will review completed requirements, outstanding limitations, test evidence, and lessons learned, then archive or tag the demonstrated project state. This is a proposed internal evaluation date.

> **Version 1.1 note:** The table and chart above are the **Version 1.0 baseline** and are kept unchanged for traceability. The course later fixed Project Assignment 2 for 15 November and Project Assignment 3 for 29 November 2026, so the actual work ran well ahead of this baseline, and project closure moved from 15 January 2027 to 5 December 2026. [Section 12](#12-schedule-update-actual-timeline-and-gantt-chart) gives the actual timeline, the detailed Gantt chart and the deviations; [Section 13](#13-sprint-plan) gives the Sprint Plan.

## 5. Resource Planning

| Resource category | Planned resources | Access and purpose |
|---|---|---|
| Team | Four Group-ASYM members | Design, implementation, peer review and testing |
| Collaboration | WhatsApp; the existing GitHub repository, Issues and pull requests | Quick coordination and traceable decisions; no new paid collaboration tools |
| Branch strategy | Stable `main`, integration `dev`, separate named feature branches | After review, merge feature PRs into `dev`; promote tested changes to `main`. Existing Assignment 1 documentation PRs need not be reworked solely to introduce `dev`. |
| Backend and MCP | Node.js, TypeScript, Fastify, MCP SDK | MCP protocol/tools and API gateway |
| Frontend | React, Next.js, Tailwind CSS | Dashboard, chat, route selection and streaming UI |
| Data and infrastructure | Redis, PostgreSQL/Prisma, Docker Compose | Caching, audit records, local multi-container integration |
| LLM | Google Gemini API (free allowance, if available); local mock responses for tests | Multi-tool natural-language response synthesis; no paid API usage is planned |
| Testing | Jest, Supertest, mock fixtures; load-testing utilities if feasible | Unit tests, API/integration tests and quality measurements |
| University services | Only authorized endpoints, plus deterministic mock connectors | Four campus data domains; live endpoints and SSO are not assumed available |
| Hardware | Members' existing computers | Local development and demo; no public deployment planned |

External API credentials must be held in untracked environment configuration, never committed to the repository. Actual free-tier eligibility and limits will be verified at integration time; a mocked AI response tests the application path but does **not** by itself prove the live LLM requirement.

## 6. Risk Management

The risk register below aligns directly with the Risk IDs (R-1 to R-10) defined in Section 9 of the Project Definition Document, mapping each risk to its operational lead and mitigation strategy:

| ID | Risk | Likelihood / Impact | Mitigation and fallback | Responsible lead |
|---|---|:---:|---|---|
| **R-1** | No authorized campus SIS, occupancy or transport API access | High / Medium | Use synthetic connectors explicitly supported by the Concept Notes; label simulated data and record any live integration limitations | Arda / Sefa |
| **R-2** | External service outage, cache expiry, or slow response | Medium / High | Redis caching, stale markers, 800 ms upstream timeout, isolation and circuit breakers, fault-injection tests | Arda / Sefa |
| **R-3** | Free Gemini API quota/key unavailable or rate-limited | Medium / Medium | Verify free availability before integration; intent router bypass for simple queries; mock LLM outputs for offline tests | Murat |
| **R-4** | LLM gives wrong or invented answers (hallucination) | Medium / High | Agent answers strictly from tool outputs; low temperature setting; tool telemetry badges; scripted test suite | Murat |
| **R-5** | Unintended exposure of tokens, secrets, or PII to LLM | Low / High | Gateway perimeter token termination; PII scrubbing; audit tests to verify zero credential leakage | Sefa / Murat |
| **R-6** | Scope exceeds the initial 70 person-hour estimate | High / High | MoSCoW prioritization; drop optional items first; track weekly hours; scope review at phase gates | Yunus / All members |
| **R-7** | Team member unavailable (illness, exams, course load) | Medium / Medium | Secondary code reviewers for each module; transparent task board tracking on GitHub Projects | All members |
| **R-8** | Unfamiliar technologies (MCP SDK, SSE, Redis) slow progress | Medium / Medium | Early technical spike in Phase 2; small vertical prototype (one tool end-to-end) before full implementation | All members |
| **R-9** | Independently developed modules fail to integrate | Medium / Medium | Freeze tool schemas and JSON contracts in Phase 2; small, frequent PRs into `dev`; CI automated tests | Sefa / All members |
| **R-10** | Merge conflicts or lost work in GitHub | Low / Medium | Strictly branch-based workflow; mandatory PR reviews before merging; continuous local rebasing | Sefa / All members |

Risk scores are provisional judgments, not observed failure frequencies. Owners will review the register during weekly coordination and after any significant change.

## 7. Communication Plan

- **Routine communication:** WhatsApp for questions, blockers and brief coordination; a short **weekly written status check** (completed work, next tasks, blockers) rather than mandatory long meetings.
- **Traceability:** GitHub Issues document implementation tasks and important decisions; pull requests carry code review and change history. Each task has a primary owner and an expected outcome.
- **Version control:** Each person works on a named feature branch. For software development, open PRs into `dev` and obtain a teammate's review before merging; when the integrated version is tested, open a PR from `dev` into stable `main`. Assignment 1 documentation PRs already underway may follow the current repository workflow.
- **Shared interfaces:** Affected members agree tool schemas and data contracts in Phase 2; a modification to another person's interface must be discussed before integration.
- **Escalation:** Significant delays or access problems are reported immediately in WhatsApp and recorded in the relevant issue. Scope-changing concerns are handled under Section 8.
- **Course communication:** Questions affecting project scope or official delivery are raised with the instructor or teaching assistant through approved course channels when appropriate.

## 8. Change Management Plan

1. Propose any material change in scope, requirements, ownership, technology or schedule through a GitHub Issue. State the reason and proposed alternative.
2. Identify affected FR/NFR items, dependent modules, tests, deadlines and person-hour estimates.
3. Discuss the impact with the whole team (WhatsApp and the Issue). **Obtain group agreement before applying a material change**; routine implementation details within an approved task can be handled by its owner and reviewer.
4. If the change alters a major commitment in the submitted Concept Notes or a course deliverable, consult the instructor/TA when appropriate rather than silently redefining the project.
5. Record the decision, update the relevant plans/requirements and test criteria, then implement via a reviewed pull request.
6. Reassess risk and actual-vs-estimated effort during the next weekly review.

Paid-service activation requires explicit group approval and an amended budget; the current project cash budget is zero.

## 9. Budget Plan

The working project budget is **70 person-hours** and a planned **cash expenditure of 0 TL**. The schedule assumes existing student computers, open-source tooling, local execution and an available free Gemini API allowance. No public hosting or paid LLM access is planned or required for the classroom-oriented demonstration.

| Budget item | Planned allocation | Control / assumption |
|---|---|---|
| Team effort | 10 h analysis, 12 h design, 36 h core development, 12 h tests/delivery | **70 person-hours** in total; **17.5 h per member** as a preliminary equal target |
| Development tools | 0 TL | Use GitHub and existing free/open-source tooling |
| LLM inference | 0 TL | Gemini free allowance only if accessible; mock test responses when offline; no paid fallback |
| Hosting and infrastructure | 0 TL | Run local Docker containers and demonstrate without publishing a production service |
| Campus data | 0 TL | Use authorized data if available, otherwise clearly labeled synthetic datasets |

If the free Gemini allowance becomes unavailable, the group will record the reduced live demonstration capability instead of incurring an unapproved cost. Actual effort will be tracked separately from estimates; this plan does not imply that all listed implementation work is guaranteed within 70 hours.

## 10. Effort Estimation

### 10.1 Method

The initial estimate uses **expert judgment and analogy with small software-project tasks**, the simple approaches permitted by the assignment. The team allocation sheet provides a provisional top-down baseline of 10 + 12 + 36 + 12 = 70 person-hours. For consistency within Phase 1, each of the four contributors is allocated **2.5 estimated person-hours** for Assignment 1 work (10 person-hours total). Subsequent work is estimated per subsystem and rolled up by phase and person. These are *estimates*, not actual logged work or guaranteed limits. An hour contributed by two people counts as two person-hours. Estimates will be revisited as implementation effort becomes clearer.

### 10.2 Phase-by-person estimate

This is a **proposed distribution** consistent with the group task sheet's 10/12/36/12-hour phase totals and 17.5-hour per-person targets. It is not an already approved technical work assignment; the effort and role allocation are subject to team review.

| Team member | Analysis & plan | Design & skeleton | Core development | Test & delivery | Total |
|---|---:|---:|---:|---:|---:|
| Murat Can Işık | 2.5 | 3 | 9 | 3 | **17.5** |
| Yunus Emre Biçer | 2.5 | 3 | 9 | 3 | **17.5** |
| Arda Çelik | 2.5 | 3 | 9 | 3 | **17.5** |
| Ahmet Sefa Efendioğlu | 2.5 | 3 | 9 | 3 | **17.5** |
| **Phase total** | **10** | **12** | **36** | **12** | **70** |

### 10.3 Task-level effort estimate

| Phase | Owner | Estimated task/deliverable | Person-hours |
|---|---|---|---:|
| Analysis | Arda | Project definition, scope and success criteria | 2.5 |
| Analysis | Murat | Functional/non-functional requirements baseline | 2.5 |
| Analysis | Yunus | Project plan, timeline, risks and allocations | 2.5 |
| Analysis | Sefa | Cross-document review, release and submission checks | 2.5 |
| Design | Arda | Connector contracts, cache keys and mock data schema design | 3 |
| Design | Murat | MCP server/tool and agent integration design | 3 |
| Design | Yunus | UI layouts, widget and intent-router design | 3 |
| Design | Sefa | Gateway, authentication/security and integration-test design | 3 |
| Development | Arda | Connectors, synthetic-data adapters, Redis caching and stale fallback | 9 |
| Development | Murat | MCP registry/dispatcher and multi-tool integration | 9 |
| Development | Yunus | Web dashboard, chat and deterministic router | 9 |
| Development | Sefa | Authentication gateway, security controls and integration checks | 9 |
| Testing | Arda | Connector mock, cache and fallback-path tests | 3 |
| Testing | Murat | MCP tool and orchestration tests | 3 |
| Testing | Yunus | UI, browser and routing tests | 3 |
| Testing | Sefa | End-to-end/authentication/security tests and final release | 3 |
| **Total** | | | **70** |

**Consistency rule:** Phase 1 is budgeted at 2.5 hours per person, for 10 hours total. The remaining 60 hours are distributed as 3 hours of design, 9 hours of core development, and 3 hours of testing/delivery per person. If an individual document lists a different estimate, the team should reconcile it in the final cross-document quality review. Actual time worked may differ from these estimates.

## 11. Task Assignment Matrix and Rationale

### 11.1 Functional requirements by implementation owner

The following matrix maps the **20 functional requirements in Murat's Requirements Document** to the planned implementation owners. Each owner must coordinate with the relevant interfaces and use the requirement's acceptance criteria for verification. These are *proposed team assignments*, not a claim that coding has already taken place.

| Requirements Document ID | Responsible lead | Collaboration / review |
|---|---|---|
| **FR-01:** MCP protocol and schema validation | Murat | Arda (tool schemas), Sefa (integration) |
| **FR-02:** Streamable HTTP and stdio transports | Murat | Sefa (integration tests) |
| **FR-03:** Cafeteria menu service | Arda | Murat (tool registration) |
| **FR-04:** Shuttle schedule service | Arda | Murat (tool registration) |
| **FR-05:** Library occupancy service | Arda | Murat (tool registration) |
| **FR-06:** Course timetable service | Arda | Sefa (authorization), Murat (tool registration) |
| **FR-07:** Gateway authentication and token termination | Sefa | Murat (server identity interface) |
| **FR-08:** Rate limiting | Sefa | Arda (Redis access) |
| **FR-09:** Redis TTL caching | Arda | Murat (server integration) |
| **FR-10:** Stale-if-error fallback | Arda | Sefa (fault tests) |
| **FR-11:** Isolated circuit breaker | Arda | Sefa (fault tests) |
| **FR-12:** Unified connectors and mock modes | Arda | Murat (schema contracts) |
| **FR-13:** LLM multi-tool synthesis | Murat | Yunus (chat interface), Arda (tool data) |
| **FR-14:** PII scrubbing of LLM-bound prompts | Sefa | Murat (prompt pipeline) |
| **FR-15:** Web login/session state | Yunus | Sefa (mock SSO API) |
| **FR-16:** Bilingual deterministic intent router | Yunus | Murat (LLM handoff) |
| **FR-17:** SSE chat and tool telemetry | Yunus | Murat (agent streaming) |
| **FR-18:** Campus dashboard | Yunus | Arda (service responses) |
| **FR-19:** Client errors, timeouts and SSE recovery | Yunus | Sefa (failure tests), Murat (stream behavior) |
| **FR-20:** PostgreSQL telemetry/audit logging | Murat | Sefa (audit/security checks) |

### 11.2 Quality and delivery ownership

| Requirement group | Coordinating lead | Shared verification approach |
|---|---|---|
| **NFR-01:** Tool performance and latency limits | Murat | Sefa runs latency/load tests; Arda validates cache timing |
| **NFR-02:** Redis cache hit ratio | Arda | Sefa reviews simulated workload metrics |
| **NFR-03:** Failure isolation | Arda | Sefa coordinates injected-failure tests |
| **NFR-04:** Stateless scalability and load distribution | Murat | Sefa verifies container/load scenarios |
| **NFR-05:** Token/secret isolation and TLS | Sefa | Murat verifies LLM prompt boundary |
| **NFR-06:** Usability evaluation | Yunus | Team conducts student-user checks where feasible |
| **NFR-07:** Browser/viewport portability | Yunus | Team assists with cross-browser checks |
| **NFR-08:** Test coverage and offline testability | Each module owner | Sefa combines test reports and verifies mock-only execution |
| **NFR-09:** Docker Compose local startup | Sefa | All module owners contribute containers/health checks |

**Testing plan:** Each implementation owner checks their module and records results. Sefa coordinates integrated tests, while Murat verifies MCP/Gemini multi-tool queries, Yunus verifies routing/UI behavior, and Arda verifies connectors/cache/fallback. The Requirements Document's acceptance criteria are the target for validation (including its 10 compound queries, 40 routing samples and performance/security checks). At closure, the team produces a requirement-status table distinguishing **completed, partial, not implemented and not verified**, with evidence and known limitations. Unmet *Must* requirements remain unmet; they are not silently relabeled optional.

### 11.3 Rationale for task distribution

The allocation gives one lead to each of the four major workstreams and assigns specific integration partners. The aim is a roughly balanced **17.5-hour estimated contribution per person**, with separate responsibilities for development and testing; the number of FR identifiers is not used as a measure of effort. Team members are not assumed to be specialists, and AI coding tools may help with implementation, but each person remains responsible for understanding, checking and testing their delivered changes. Work ownership should be reconfirmed by the team and adjusted if task complexity or available time differs from the initial estimates. All members use traceable GitHub commits and peer-reviewed PRs.

## 12. Schedule Update: Actual Timeline and Gantt Chart

*Added in Version 1.1 (30 November 2026).* The Version 1.0 baseline in [Section 4](#4-key-phases-timeline-and-milestones) was written before the dates of Project Assignments 2 and 3 were announced. This section records what actually happened.

**Sources and method:** Actual dates come from the merged pull requests of the team repository (`gh pr list --state merged`) and the merge history of `main`. Planned dates come from the Version 1.0 baseline and the team's internal task guides for each assignment (Assignment 1 task sheet; Assignment 2 team guide v2.0, 14 November; Assignment 3 team guide v1.2, 19 November; 5 December closure guide v1.0, 30 November). The task guides were shared in the team chat and are not stored in the repository. **Sections 12.1–12.3 and Sprints 1–3 in Section 13 were compiled retrospectively from these sources; no date was reconstructed from memory.**

### 12.1 Work packages: owners, dependencies, planned and actual dates

| WP | Work package | Owner(s) | Planned (baseline v1.0 / assignment plan) | Actual | Actual duration | Depends on | Status / evidence |
|---|---|---|---|---|---:|---|---|
| WP1 | Analysis and planning: Project Definition, Requirements, Project Plan (Assignment 1) | Arda, Murat, Yunus; review and PDF: Sefa | 19 Oct – 1 Nov | 19 Oct – 1 Nov | 14 days | — | Done; PR #1, #2, #3 merged 1 Nov |
| WP2 | Design Document, QA Plan and code skeletons (Assignment 2) | Murat (Design lead), Sefa (QA Plan), Yunus, Arda | 2 – 20 Nov (design review by 20 Nov) | 2 – 15 Nov | 14 days | WP1 (FR/NFR baseline) | Done; PR #4 – #14 merged 14–15 Nov |
| WP3.1 | API Contract v1.1 (gateway endpoints, payloads, errors) | Murat; review: all | 19 – 20 Nov (freeze 20 Nov) | 19 – 20 Nov | 2 days | WP2 (interfaces) | Done; PR #23 merged 20 Nov |
| WP3.2 | Web client: dashboard, login, chat, Docker image | Yunus | 19 – 25 Nov | 19 – 22 Nov | 4 days | WP3.1 | Done; PR #15, #16, #18, #19, #20, #32, #33, #48 |
| WP3.3 | API gateway, Redis rate limiting, Docker Compose | Sefa | 19 – 25 Nov | 20 – 22 Nov | 3 days | WP3.1 | Done; PR #22, #44 |
| WP3.4 | MCP server, Gemini agent, PII scrubbing, stream endpoint | Murat | 19 – 25 Nov | 20 – 22 Nov | 3 days | WP3.1, WP3.5 | Done; PR #26, #28, #29, #34 – #36, #39, #40 |
| WP3.5 | Connector tier: Redis runtime, fixed clock, fixtures | Arda | 19 – 25 Nov | 20 – 22 Nov | 3 days | WP3.1 | Done; PR #30, #31 |
| WP4 | Acceptance tests AT-01 – AT-04, deployment and test evidence | Yunus (AT document), Sefa (runs, Deployment Plan, Test Results), Murat (AT-04 evidence) | 26 – 28 Nov (baseline Phase 4: 26 Dec – 15 Jan) | 19 – 22 Nov | 4 days | WP3.2 – WP3.5 | Done; 4/4 PASS; PR #17, #41, #45, #46, #49 – #51 |
| WP5 | Assignment 3 document synchronization and release | All; release: Murat | 28 – 29 Nov | 28 Nov | 1 day | WP4 | Done; PR #52 – #62; release PR #61 |
| WP6 | 5 December documentation closure (Piazza items) and the course's recorded demo video | All (see Sprint 4) | 30 Nov – 5 Dec | 30 Nov – (in progress) | — | WP5 | In progress |
| WP7 | Closure evaluation: final requirement status table, open backlog, lessons learned | Sefa (closure checklist); all | 15 Jan 2027 (baseline) | 5 Dec (revised, within Sprint 4) | — | WP6 | Planned |

**Milestones**

| ID | Milestone | Planned | Actual | Evidence |
|---|---|---|---|---|
| M1 | Assignment 1 submitted | 1 Nov | 1 Nov | PR #1 – #3 |
| M2 | Assignment 2 released to `main` | 20 Nov (baseline design review) | 15 Nov | PR #14 |
| M3 | API Contract v1.1 frozen | 20 Nov | 20 Nov | PR #23 |
| M4 | All four acceptance tests pass | 26 Nov (team plan) | 22 Nov | PR #46, #50, AT v1.0 PR #51 |
| M5 | Assignment 3 released to `main` | 29 Nov (deadline) | 28 Nov | PR #61 |
| M6 | Documentation closure and project closure | 5 Dec (baseline closure: 15 Jan 2027) | — | Sprint 4 |

### 12.2 Gantt chart (baseline versus actual)

```mermaid
gantt
    title Campus Data Orchestrator - baseline (v1.0) and actual schedule
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Baseline v1.0
    Phase 1 Analysis and planning         :b1, 2026-10-19, 2026-11-01
    Phase 2 Design and skeleton           :b2, 2026-11-02, 2026-11-20
    Phase 3 Core development              :b3, 2026-11-21, 2026-12-25
    Phase 4 Testing and delivery          :b4, 2026-12-26, 2027-01-15
    section Sprint 1 (actual)
    WP1 Assignment 1 documents (all)      :done, a1, 2026-10-19, 2026-11-01
    M1 Assignment 1 submitted             :milestone, done, m1, 2026-11-01, 0d
    section Sprint 2 (actual)
    WP2 Design, QA Plan, skeletons (all)  :done, a2, 2026-11-02, 2026-11-15
    M2 Assignment 2 on main               :milestone, done, m2, 2026-11-15, 0d
    section Sprint 3 (actual)
    WP3.1 API Contract v1.1 (Murat)       :done, a31, 2026-11-19, 2026-11-20
    M3 Contract freeze                    :milestone, done, m3, 2026-11-20, 0d
    WP3.2 Web client (Yunus)              :done, a32, 2026-11-19, 2026-11-22
    WP3.3 Gateway and Compose (Sefa)      :done, a33, 2026-11-20, 2026-11-22
    WP3.4 MCP server and agent (Murat)    :done, a34, 2026-11-20, 2026-11-22
    WP3.5 Connectors and Redis (Arda)     :done, a35, 2026-11-20, 2026-11-22
    WP4 Acceptance tests (Yunus, Sefa)    :done, a4, 2026-11-19, 2026-11-22
    M4 Four acceptance tests pass         :milestone, done, m4, 2026-11-22, 0d
    WP5 Document sync and release (all)   :done, a5, 2026-11-28, 1d
    M5 Assignment 3 on main               :milestone, done, m5, 2026-11-28, 0d
    section Sprint 4 (planned)
    WP6 Documentation closure (all)       :active, a6, 2026-11-30, 2026-12-05
    WP7 Closure evaluation (Sefa, all)    :a7, 2026-12-04, 2026-12-05
    M6 Project closure                    :milestone, m6, 2026-12-05, 0d
```

*If the Mermaid chart is not rendered (for example in a PDF export), the table in Section 12.1 holds the same dates.*

### 12.3 Deviations from the baseline

| ID | Item | Planned (v1.0) | Actual | Cause | Impact / handling |
|---|---|---|---|---|---|
| D1 | End of design phase | Design review by 20 Nov | Assignment 2 delivered 15 Nov | The course set the Assignment 2 deadline (15 Nov) after the baseline was written; Section 4 said later dates "must be added if announced" | Phase 2 shortened by 5 days; almost all Assignment 2 PRs were opened and merged on 14–15 Nov |
| D2 | Core development | 21 Nov – 25 Dec | 19 – 22 Nov for the four selected use cases | Assignment 3 (due 29 Nov) required working code for the four scenarios selected in Assignment 2 | Development was narrowed to UC-01 – UC-04; requirements outside them moved to the backlog (D4) |
| D3 | Acceptance testing | Baseline Phase 4: 26 Dec – 15 Jan; team plan: first full run 26 Nov | 4/4 PASS on 22 Nov | Modules were integrated earlier than the team plan expected | Four days of buffer before the deadline; no PR was merged between 23 and 27 Nov |
| D4 | Scope | FR-01 – FR-20, NFR-01 – NFR-09 over the whole project | FR-20 (PostgreSQL audit log) and NFR-04 not in Assignment 3; NFR-06 SUS session not held; FR-02 partial; FR-18 connector-health card missing | Assignment 3 scope covered only the four use cases | Recorded in `docs/assignment3/traceability.md` and listed as open backlog in the closure evaluation (WP7); not relabelled optional (Section 11.2 rule) |
| D5 | Technology | PostgreSQL/Prisma in the resource plan (Section 5) | Not used | Depends on FR-20, which was not implemented | Listed with FR-20 in the open backlog |
| D6 | Demonstration format | Live demonstration (team plan: first full demo 26 Nov) | Recorded demo video, due 5 Dec (no live or oral session) | Course requirement (Piazza demo announcement): a pre-recorded video of at most 15 minutes, in which every member speaks, shows the SDLC phases, a scenario on the running application, design patterns, testing and the review and Delta items; the link is e-mailed to the instructor and the TA | The team updated its plan and documents on 28 Nov (PR #54; Design Document v1.5, Section 3.7) |
| D7 | Effort tracking | Weekly hour tracking (Sections 6, 9; risk R-6) | Hours were not logged; progress was tracked through PRs | No time-logging tool was set up | The 70 person-hour estimate is **not verified**; actual effort is unknown and is not reported as measured |
| D8 | Decision records | GitHub Issues (Sections 7, 8) | Issues are disabled in the repository; decisions were recorded in PR descriptions, team task guides, `docs/assignment3/handovers/` and WhatsApp | Repository setting | Traceability is kept through PR numbers and handover files |
| D9 | Project closure | 15 Jan 2027 | 5 Dec 2026 | The course work ends with the 5 December closure, and the next academic term starts in January; no project work is scheduled after 5 Dec | Phases 3–4 of the baseline were completed inside Sprints 3–4; the closure evaluation (WP7) moves to 5 Dec. Design Document 3.7 (v1.5, PR #55/#56) already describes 15 Jan 2027 as the Assignment 1 estimate and refers to this Project Plan update for the corrected timeline |

## 13. Sprint Plan

*Added in Version 1.1.* The team worked in one sprint per course assignment. Sprints 1–3 are compiled retrospectively from the sources listed in [Section 12](#12-schedule-update-actual-timeline-and-gantt-chart); Sprint 4 is the forward plan for the 5 December closure. The Gantt chart (Section 12.2) gives the overall schedule; this section gives the short-term task view. Both use the same dates and milestones.

| Sprint | Dates | Sprint Goal | Main deliverables | Status |
|---|---|---|---|---|
| Sprint 1 | 19 Oct – 1 Nov 2026 | Baseline the project: definition, requirements and plan | Project Definition, Requirements, Project Plan (Assignment 1) | Completed |
| Sprint 2 | 2 – 15 Nov 2026 | Design the four selected use cases and commit honest code skeletons | Design Document, QA Plan, module skeletons, technology comparisons (Assignment 2) | Completed |
| Sprint 3 | 16 – 29 Nov 2026 | Make UC-01 – UC-04 work end to end, deploy them and verify them with four acceptance tests | Working code, Docker Compose, AT-01 – AT-04, Deployment Plan, Test Results Report (Assignment 3) | Completed |
| Sprint 4 | 30 Nov – 5 Dec 2026 | Close the instructor's documentation items (Piazza) and submit the demo video | Updated Requirements, SAD, SDD (with design patterns), Project Plan, Project Definition, QA Plan, traceability, Technical Analysis Report, Deployment Plan, Test Results Report (bug table); review prioritization; Delta Design and Implementation Report; recorded demo video | In progress |

### 13.1 Sprint 1 — Assignment 1 (19 Oct – 1 Nov 2026)

**Sprint Goal:** Agree on scope, requirements and plan so that design can start from a fixed baseline.

| Task | Related requirements | Owner | Deliverable | Status | Evidence |
|---|---|---|---|---|---|
| Project Definition: scope, features, success criteria, risks R-1 – R-10 | Scope baseline | Arda Çelik | `docs/Project_Definition_Document.md` | Done | PR #1 |
| Requirements: FR-01 – FR-20, NFR-01 – NFR-09 | All FR/NFR | Murat Can Işık | `docs/Requirements_Document.md` | Done | PR #2 |
| Project Plan: phases, 70 person-hour estimate, risks, task allocation | Planning | Yunus Emre Biçer | `docs/Project_Plan_Document.md` v1.0 | Done | PR #3 |
| Cross-document review, tables of contents, contributor lists, PDF conversion | — | Ahmet Sefa Efendioğlu | `docs/PA-1-01-11-2026/*.pdf` | Done | PDF files in the repository |

**Planned versus actual:** All four planned tasks were delivered by the 1 November deadline. **Unfinished:** none. **Challenges:** document task matrices reported 3.0 hours per document while the plan allocated 2.5 hours per person; an effort reconciliation note was added (Section 14). **Plan changes:** none.

### 13.2 Sprint 2 — Assignment 2 (2 – 15 Nov 2026)

**Sprint Goal:** Produce the Design Document and QA Plan around UC-01 – UC-04 and commit real starting implementations, keeping planned and implemented parts separate.

| Task | Related requirements | Owner | Deliverable | Status | Evidence |
|---|---|---|---|---|---|
| Shared contracts and MCP server skeleton | FR-01 | Murat | `packages/shared`, `apps/mcp-server` | Done | PR #4 |
| System overview, MCP/agent design; merge of all Design Document sections | FR-01, FR-02, FR-13 | Murat | `docs/Design_Document.md` v1.0 | Done | PR #5, #12 |
| Bilingual intent router and unit tests | FR-16 | Yunus | `apps/web` router | Done | PR #6 |
| Use cases UC-01 – UC-04, wireframes, frontend interfaces | FR-15 – FR-19 | Yunus | `docs/_sections/yunus-usecases-ui.md`, `docs/wireframes/` | Done | PR #7 |
| Connectors, cache and resilience pipeline | FR-03 – FR-06, FR-09 – FR-12 | Arda | `packages/connectors` | Done | PR #10 |
| Codebase structure, connector design, Redis versus in-memory comparison | FR-09, NFR-01, NFR-02 | Arda | `docs/_sections/arda-data-decisions.md`, `comparisons/Redis-vs-memory` | Done | PR #11 |
| QA Plan and gateway interface section | NFR-01, NFR-03, NFR-05, NFR-06 | Sefa | `docs/QA_Plan.md` v1.0 | Done | PR #8 |
| Gateway skeleton, JWT verification, rate limiter, Fastify versus Express comparison | FR-07, FR-08 | Sefa | `apps/api-gateway`, `comparisons/Fastify-vs-Express` | Done | PR #9 |
| Workspace build-order fix | NFR-08 | Yunus | Root build configuration | Done | PR #13 |
| Release of `dev` to `main` | — | Sefa | `main` | Done | PR #14 |

**Planned versus actual:** All planned tasks were delivered. The work was concentrated at the end of the sprint: the Assignment 2 PRs were opened and merged on 14–15 November. **Unfinished:** PostgreSQL/Prisma telemetry (FR-20) was not started; the Gemini agent existed only as a design. **Challenges:** a `package-lock.json` conflict while merging the connectors branch, and a workspace build-order problem (PR #13). **Plan changes:** the design phase closed on 15 November instead of the baseline 20 November (deviation D1).

### 13.3 Sprint 3 — Assignment 3 (16 – 29 Nov 2026)

**Sprint Goal:** Make the four selected use cases work end to end, deploy them reproducibly and verify them with four acceptance tests; write the three Assignment 3 documents.

**Planned sub-sprints (Assignment 3 team guide v1.2):**

| Sub-sprint | Planned dates | Planned goal | Actual |
|---|---|---|---|
| A | 19 – 22 Nov | Interfaces frozen; modules tested independently | Done: contract frozen 20 Nov; modules merged 20–22 Nov |
| B | 23 – 25 Nov | Four use cases integrated end to end | Done early, by 22 Nov, together with A |
| C | 26 – 29 Nov | Acceptance tests and GitHub submission | Acceptance tests done 22 Nov; document sync and release on 28 Nov |

| Task (team guide ID) | Related requirements | Owner | Status | Evidence |
|---|---|---|---|---|
| Next.js client skeleton and router measurement (Y-01, Y-02) | FR-16, FR-18 | Yunus | Done | PR #15 |
| Gateway client and data-driven dashboard cards (Y-03 – Y-06) | FR-18, FR-19 | Yunus | Done | PR #16 |
| Web Docker image and health endpoint | NFR-09 | Yunus | Done | PR #18 |
| SSE chat client and streaming chat screen (Y-07, Y-09) | FR-17, FR-19 | Yunus | Done | PR #19, #32 |
| Mock-SSO login, session handling, sign-out (Y-08) | FR-15 | Yunus | Done | PR #20 |
| Responsive and accessibility checks, Safari check (Y-10) | NFR-07 | Yunus | Done | PR #33, #47 |
| Light Markdown rendering in assistant answers | FR-17 | Yunus | Done | PR #48 |
| Acceptance Tests and Criteria v0.1 – v1.0 (Y-11) | AT-01 – AT-04 | Yunus | Done | PR #17, #49, #51 |
| Web client handover for the Design Document (Y-13) | — | Yunus | Done | PR #21 |
| API Contract v1.1 | FR-01, FR-07, FR-17 | Murat | Done | PR #23 |
| Connector-backed MCP server and Dockerfile (M-02, M-13) | FR-01, FR-03 – FR-06 | Murat | Done | PR #26, #28 |
| Agent orchestrator, Gemini provider, PII scrubber, stream endpoint (M-05, M-06, M-08, M-09) | FR-13, FR-14, FR-17 | Murat | Done | PR #29, #34 – #36, #39 |
| Design Document and traceability updates (M-11, M-12) | All selected FR/NFR | Murat | Done | PR #24, #25, #37, #38, #42, #43 |
| AT-04 agent evidence | FR-13, FR-14 | Murat | Done | PR #41, #45 |
| Connector tier: fixed clock, Redis runtime, fixtures (A-01 – A-12) | FR-09 – FR-12 | Arda | Done | PR #30, #31 |
| Gateway, Redis rate limit, Compose, isolated egress network (S-06) | FR-07, FR-08, NFR-05, NFR-09 | Sefa | Done | PR #22, #44 |
| AT-01 – AT-04 runs, NFR benchmark, Deployment Plan, Test Results Report | NFR-01, NFR-02 | Sefa | Done | PR #46, #50 |
| Final document sync and release to `main` | — | All; release: Murat | Done | PR #52 – #62 |

**Planned versus actual:** All planned tasks were completed, and the acceptance tests passed (4/4) on 22 November, four days before the planned first full run. No PR was merged between 23 and 27 November; the remaining work was document synchronization on 28 November. **Unfinished (listed as open backlog in the closure evaluation, WP7):** FR-20 and NFR-04 were not in Assignment 3 scope; NFR-06 (SUS usability session) was not evaluated; FR-02 is partial (`tools/call` through standard MCP clients); FR-18 lacks the connector-health card and card-click prefill. **Challenges:** Gemini `thoughtSignature` handling and 503 retries (PR #35); SSE session keying (PR #36); MCP container egress for Gemini (PR #44); AT-04 test data corrected and re-run (PR #49, #50); a README change rolled back and redone (PR #53, #54). **Plan changes:** API Contract approval by silent consent (guide v1.2); first full acceptance run moved from 26 to 22 November; the planned live demo was replaced by a recorded demo video, as the course requires (plan and documents updated on 28 Nov, PR #54).

### 13.4 Sprint 4 — 5 December closure (30 Nov – 5 Dec 2026)

**Sprint Goal:** Close the instructor's documentation items announced on Piazza (requirements hierarchy and constraints, SAD/SDD, UML, technical analysis, quality metrics, Gantt and sprint planning, document versioning) and submit the recorded demo video by 5 December.

Tasks come from two team guides: the 5 December closure guide (Piazza documentation items) and the demo video task guide (Murat Can Işık, Version 1.0, 30 November; task IDs D-01 – D-07).

| Task | Related requirements / item | Owner | Expected deliverable | Due | Status |
|---|---|---|---|---|---|
| Actual timeline, Gantt chart, Sprint Plan; Project Plan v1.1 – v1.4 | Project management | Yunus; Murat (v1.4) | This document (Sections 12–13) | 3 Dec | Done: v1.1 (PR #65), v1.2 (PR #68), v1.3 (PR #85) and v1.4 (3 Dec) |
| Web client component and class diagrams for the SDD | FR-15 – FR-19 | Yunus | `docs/_sections/dec5-yunus-uml.md` | 2 Dec | Done (30 Nov, PR #65; integrated in SDD v1.6, PR #78) |
| Future technology trends draft for the SAD | Architecture | Yunus | `docs/_sections/dec5-yunus-future.md` | 2 Dec | Done (30 Nov, PR #65; integrated in SAD v1.0 §8, PR #79) |
| High-level to detailed requirement mapping; Requirements v1.1 – v1.2 | FR-01 – FR-20, NFR-01 – NFR-09 | Murat | `docs/Requirements_Document.md` | 3 Dec | Done (1 Dec): Requirements v1.1, HL_FR / HL_NFR mapping (PR #71); v1.2, Constraints §8 (PR #77) |
| Software Architecture Document; SDD integration of all UML sections and one "Design Patterns" section (D-01) | Architecture, design decisions | Murat | `docs/SAD.md`, `docs/Design_Document.md` | 4 Dec | Done (1 Dec): SAD v1.0 (PR #79); SDD v1.6 with all module UML and §2.6 Design Patterns (PR #78), v1.7 (PR #82), v1.8 (3 Dec, PR #80 change removed) |
| Requirement and design constraints; Project Definition v1.1 – v1.2; Technical Analysis Report | Constraints, data, FR-09, NFR-01 | Arda | `docs/_sections/dec5-arda-constraints.md`, `docs/Project_Definition_Document.md`, `docs/Technical_Analysis_Report.md` | 3 Dec | Done (1 Dec): constraints handoff, Project Definition v1.1 and Technical Analysis Report v1.0 (PR #76); Project Definition v1.2 (PR #83); constraints integrated in Requirements v1.2 §8 (PR #77) |
| QA Plan v1.8 – v1.9 with a test-case column in the quality table (quality factor → criterion and metric → requirement → test case → measured value, D-03); traceability update; document compliance audit | NFR-01 – NFR-09, V&V | Sefa | `docs/QA_Plan.md`, `docs/assignment3/traceability.md` | 4 Dec | QA Plan v1.8 (PR #66) and v1.9 (PR #84) done; traceability v0.6 (PR #75) and v0.7 (PR #84) done; compliance audit planned (4 Dec) |
| Module component and class diagrams, each with at least one design pattern shown in a class and a sequence diagram (D-01) | Per module | All | `docs/_sections/dec5-<name>-uml.md` | 2 Dec | Done: Yunus (PR #65, #67), Sefa (PR #66), Murat (PR #73), Arda (PR #76); integrated in SDD v1.6 §2.5 – §2.6 (PR #78) |
| UML deployment diagram: four containers, three networks, ports, external Gemini API (D-02) | NFR-05, deployment | Sefa | `docs/assignment3/Deployment_Plan.md` | 3 Dec | Done (30 Nov, PR #66) |
| Identified and resolved bugs table: bug, where found, severity, fix PR, verification and result (D-04) | Testing | Sefa (compiles); all members send their rows by 2 Dec | `docs/assignment3/Test_Results_Report.md` | 4 Dec | Done: Test Results Report v1.3 – v1.5 (PR #69, #72, #75, #84); rows from all four module owners |
| Review findings and their prioritization with effort and cost estimates; selection of the Delta improvement (D-05). No written instructor or TA feedback was received, so internal review findings are used, and this is stated | Review findings (audit, acceptance test gaps, PR reviews) | Arda | `docs/_sections/dec5-arda-review-prioritization.md` | 2 Dec | Done (1 Dec, PR #76): 15 findings; RV-08 done as the documentation change (PR #84); the selection of RV-01 was withdrawn on 3 Dec |
| Delta improvement: implement and test the improvement selected in D-05 (selected: RV-01, FR-18, a dashboard card fills a related question into the chat input) (D-06) | Selected in D-05 | Yunus | Code and test PR to `dev` | 3 Dec, code freeze 23:59 | **Cancelled.** Merged into `dev` on 1 Dec (PR #80) and reverted on 3 Dec: changes after PA3 are not accepted |
| Delta Design and Implementation Report: architecture and design decisions, effect on quality factors, metrics, requirements and test cases, design patterns, traceability (D-07) | PA2 → PA3 changes; Piazza closure changes | Yunus; Murat (v2.0) | `docs/Delta_Design_and_Implementation_Report.md` | 4 Dec | Done: v1.0 (1 Dec, PR #81), v1.1 (PR #85), v2.0 with the corrected scope PA2 → PA3 (3 Dec) |
| Record the demo video required by the course: at most 15 minutes, every member speaks; SDLC phases, traceability, a scenario on the running four-service Docker Compose stack (UC-04 with Gemini; UC-01 – UC-03 as the fallback if Gemini is unavailable, stated in the video), design patterns, quality and test evidence, bug table, review prioritization, Delta report, each member's commits and task matrix | UC-01 – UC-04 | Coordination (recording tool, recording, editing, upload, e-mail): Yunus; every member presents their part | Video in the team's Google Drive folder; link e-mailed to the instructor and the TA | 4 Dec rehearsal; 5 Dec recording and submission | Open on 3 Dec. Each member records their own part and the parts are joined into one video (changed on 3 Dec; before: one joint Google Meet recording) |
| Closure evaluation: final requirement status table (completed / partial / not implemented / not verified), open backlog, lessons learned (WP7) | All FR/NFR (Section 11.2 testing plan) | Sefa; all | `docs/assignment3/piazza/sefa-dec5-closure.md` | 5 Dec | Done: requirement status and open backlog (1 Dec, PR #89, #90; updated 3 Dec, PR #91); lessons learned below |
| Final `dev` to `main` merge | — | Murat | `main` | 5 Dec | Pull request opened on 3 Dec (PR #92) |

**Code freeze:** The product code is the Assignment 3 version (tag `pa3-final`); no product code change is made after it. Only documents change until 5 December, so the recorded demo runs the code that is submitted (course requirement: the demo must match the delivered code and be tested in advance).

**Planned versus actual (status of 3 December):**

- **Completed:** all documentation tasks, most of them on 30 November and 1 December, before their due dates of 2 – 4 December.
- **Open:** recording and delivery of the demo video (due 5 December). The video is delivered through Google Drive and e-mail, not through this repository.
- **Cancelled:** the Delta improvement D-06. It was merged on 1 December (PR #80) and reverted on 3 December (PR #91).
- **Plan changes:** the Delta Report was rewritten for PA2 → PA3 after the instructor's answer on Piazza; the video is recorded in individual parts instead of one joint session.
- **Challenges:** many documents refer to each other's versions, so one change needed updates in several files (PR #82 – #91).
- **Lessons learned:** clarify the meaning of a course item with the instructor before implementing it (D-06); keep document versions in as few places as possible.
- **Open requirements:** listed in the [closure list](assignment3/piazza/sefa-dec5-closure.md#2-project-closure-list).

## 14. Document-Specific Task Matrix

The following task matrix details the specific tasks executed by the team members to author, cross-review, and update this Project Plan Document (Assignment 1 baseline and Version 1.1 update):

| Task Description | Assigned Person | Review / Verification | Effort (h) | Status |
|---|---|---|:---:|:---:|
| Draft scope, organization, objectives, timeline, Gantt chart, and communications | Yunus Emre Biçer | Ahmet Sefa Efendioğlu | 0.8 | Completed |
| Draft resource planning, budget, risk register, and change management procedures | Yunus Emre Biçer | Arda Çelik | 0.9 | Completed |
| Align technical task allocation with FR-01–FR-20 and NFR-01–NFR-09 | Yunus Emre Biçer | Murat Can Işık | 0.5 | Completed |
| Audit completeness, contribution attribution, and cross-document consistency | Ahmet Sefa Efendioğlu | Yunus Emre Biçer | 0.4 | Completed |
| Format document, verify PDF conversion pipeline, and coordinate submission | Ahmet Sefa Efendioğlu | Entire Team | 0.4 | Completed |
| **Total Effort** | **Collaborative Authoring & Review** | | **3.0** | **Completed** |

*Note on Effort Accounting:* Yunus Emre Biçer contributed 2.2 hours of direct document authoring, and Ahmet Sefa Efendioğlu contributed 0.8 hours of formal QA cross-review, audit, and release coordination. These hours are accounted for within the 10.0-person-hour "Analysis & Plan" milestone (19 Oct – 1 Nov 2026) defined in Section 10.2.

**Version 1.1 update (Sprint 4):**

| Task Description | Assigned Person | Review / Verification | Effort (h) | Status |
|---|---|---|:---:|:---:|
| Compile the actual timeline, work packages, milestones and deviations from the PR history (Section 12) | Yunus Emre Biçer | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded | In review |
| Write the Sprint Plan for Sprints 1–4 (Section 13) | Yunus Emre Biçer | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded | In review |
| Update Sprint 4 with the demo video tasks and the code freeze (Version 1.2) | Yunus Emre Biçer | Murat Can Işık (author of the demo video task guide) | Not recorded | Completed |
| Update the Sprint 4 task status from the merged pull requests (Version 1.3) | Yunus Emre Biçer | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded | In review |
| Add Change Record and Contribution Table; update header and table of contents | Yunus Emre Biçer | Ahmet Sefa Efendioğlu (compliance audit, 4 Dec) | Not recorded | In review |

*Effort for Version 1.1 was not time-logged (see deviation D7), so no hours are reported.*

---

*Planning basis: BIL 481 Project Assignment 1 (19 October 2026); Group-ASYM Concept Notes; Group-ASYM task-allocation sheet; Murat Can Işık’s Requirements Document (FR-01–FR-20 and NFR-01–NFR-09). Dates beyond Assignment 1 are internal targets unless subsequently confirmed by course staff. Version 1.1 adds: BIL 481 Project Assignments 2 and 3; the instructor's Piazza announcements on project management and completion (deadline 5 December 2026); the team repository's merged pull requests #1 – #64; the team task guides for Assignments 1–3 and the 5 December closure.*

---

**Effort reconciliation across Assignment 1 documents**

The three document-specific task matrices report 3.0 person-hours per document (9.0 hours total). The Project Plan separately allocates 10.0 estimated person-hours to Phase 1 (2.5 per member). These are reported document efforts versus planning allocations, not two actual-work totals. The 1.0-hour difference is planned capacity not accounted for in the three document matrices; it must not be counted as completed effort without a corresponding work record.

