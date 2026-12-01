# Delta Design and Implementation Report

**Campus Data Orchestrator — Model Context Protocol (MCP) Based Campus Data Orchestrator**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Deliverable** | 5 December 2026 closure and demo video: "Delta Design and Implementation Report" (demo video task guide, task `D-07`) |
| **Group Name** | Group-ASYM |
| **Document Lead & Author** | **Yunus Emre Biçer** (241101009) — `@YunusEmre113` |
| **Document Version / Date** | **Version 1.1, 1 December 2026** (Version 1.0, 1 December 2026: first version, PR #81) — see [Change Record](#change-record) |
| **Repository Filepath** | `docs/Delta_Design_and_Implementation_Report.md` |
| **Related Documents** | Review findings and prioritization [`_sections/dec5-arda-review-prioritization.md`](_sections/dec5-arda-review-prioritization.md) (`D-05`), [`Requirements_Document.md`](Requirements_Document.md) (FR-18), [`QA_Plan.md`](QA_Plan.md) (v1.9), [`assignment3/Acceptance_Tests_and_Criteria.md`](assignment3/Acceptance_Tests_and_Criteria.md) (§7), [`_sections/dec5-yunus-uml.md`](_sections/dec5-yunus-uml.md) (web UML), [`Project_Plan_Document.md`](Project_Plan_Document.md) (§13.4) |
| **Basis** | `dev` @ `c1813a7` (1 December 2026), which includes the Delta change (PR #80, commits `ba2cba9`, `7029009`) and the follow-up updates of the other documents (PR #82, #83, #84) |

> **Source of the review findings.** The team did **not** receive written review feedback from the instructor or the teaching assistant. This report therefore works from **internal review findings**: the 5 December closure audit (30 November), the gaps recorded in the Acceptance Tests and the Test Results Report, open points from pull request reviews, and the Technical Analysis Report work. The list and its prioritization are in Arda Çelik's `D-05` file; this report summarizes them and does not repeat them.

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
|---|---|---|---|---|
| 1.0 | 01/12/2026 | Initial document | First version: selected review finding and its implementation (Delta change `D-06`), answers to the five Delta questions, and the 5 December documentation closure summarized as review findings and the changes made for them. | Yunus Emre Biçer |
| 1.1 | 01/12/2026 | Header, Section 2, Section 4.3, Section 5 | The four follow-ups of Section 5 are closed (PR #82, #83, #84); RV-08 is done (PR #84); QA Plan reference updated to Version 1.9. | Yunus Emre Biçer |

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
|---|---|---|
| Header, Change Record, Contribution Table, Sections 1, 3–5, 7 | Yunus Emre Biçer | Writing; implementation of the Delta change (PR #80) |
| 2. Review Findings and Selection | Arda Çelik (findings, effort and cost estimates, selection, `D-05`); Yunus Emre Biçer (summary) | Summary of the `D-05` file |
| 6. Documentation Closure as Review Findings | Yunus Emre Biçer (audit of 30 November and this summary); changes by all members as listed in the table | Mapping of audit rows to pull requests |

## Table of Contents

1. [Purpose and Scope](#1-purpose-and-scope)
2. [Review Findings and Selection](#2-review-findings-and-selection)
3. [The Delta Change: Card Question into the Chat Input (RV-01)](#3-the-delta-change-card-question-into-the-chat-input-rv-01)
4. [Answers to the Five Delta Questions](#4-answers-to-the-five-delta-questions)
5. [Traceability of the Delta Change](#5-traceability-of-the-delta-change)
6. [Documentation Closure as Review Findings](#6-documentation-closure-as-review-findings)
7. [Findings Not Addressed and Next Steps](#7-findings-not-addressed-and-next-steps)

---

## 1. Purpose and Scope

This report describes what changed between the Project Assignment 3 release (tag `pa3-final`, 28 November 2026) and the 5 December 2026 submission in response to review findings:

- **The Delta change** (Sections 3–5): the one code change selected from the review findings, review finding **RV-01**, implemented as task `D-06`. It answers the five questions of the demo announcement: how the architecture was updated, which architecture and design decisions were taken, how quality factors, metrics, requirements and test cases were affected, whether design patterns were added or changed, and how traceability was kept.
- **The documentation closure** (Section 6): the documentation gaps found in the 30 November audit against the instructor's Piazza announcements, and the documents that were added or updated for them.

The code freeze for the demo is **3 December 2026, 23:59**; after it, only documents change, so the recorded demo runs the submitted code.

## 2. Review Findings and Selection

Arda Çelik collected 15 findings (`RV-01` – `RV-15`) from five sources and estimated the effort of each (person-hours, by analogy with earlier pull requests, Project Plan §10.1) and its opportunity cost (effort × 178.73 TL, the 2026 minimum-wage employer cost per hour; the cash budget is 0 TL). All effort figures are **estimates**. A finding could be selected only if it could be coded **and tested** by its module owner before the code freeze without changing the API contract or the demo's critical path.

| Group | Findings | Effort (estimate, person-hours) | Cost (TL) |
| :--- | :--- | ---: | ---: |
| Selected code change (Delta, `D-06`) | RV-01: clicking a dashboard card does not put a related question into the chat input (FR-18) | 2.0 | 357.46 |
| Selected documentation change | RV-08: Fastify vs. Express numbers differ between the comparison README and the Design Document (owner Ahmet Sefa Efendioğlu). **Done** on 1 December: the README now uses the cited benchmark figures (PR #84) | 0.75 | 134.05 |
| Done in this sprint (measurement, no product code) | RV-09 Redis vs. Map lookup latency; RV-10 cascading-failure index at the connector tier | 3.0 | 536.19 |
| Fixed earlier in Project Assignment 3 | RV-06: intent router at 82.5 % on unseen queries, fixed in PR #15 | — | — |
| Not selected | RV-02, RV-03, RV-04, RV-05, RV-07, RV-11, RV-12, RV-13, RV-15 (Section 7) | 42.0 | 7,506.64 |

**Why RV-01** (from `D-05` §5): it is the only open *Must* item that one person could implement and test before the freeze without touching the API contract or the gateway, because the dashboard and the chat page already shared a hand-over key. RV-02 (connector health card) has the same value but more than three times the effort and needs a contract change in three tiers.

## 3. The Delta Change: Card Question into the Chat Input (RV-01)

**Requirement.** FR-18 acceptance criterion: *"Clicking any card populates the conversational input field with a related inquiry."* Before the change, Acceptance Tests §7 listed this as "not implemented yet".

**What the student sees.** Each of the three dashboard cards (cafeteria menu, shuttle, library) has an **"Asistana sor"** link in its footer, next to "Yenile". The link opens `/asistan` with a related question already in the chat input. The question is **not sent automatically**: the student reads it, may edit it and presses "Gönder". A guest is first asked to log in; the question is kept and appears in the chat input after login.

| Card | Question put into the chat input |
| :--- | :--- |
| Cafeteria menu | "Bugünkü derslerime göre öğle yemeğine ne zaman gidebilirim, menüde ne var?" |
| Shuttle | "Son dersimden sonra hangi ringe yetişebilirim?" |
| Library | "Bugünkü derslerimden sonra kütüphanede yer bulabilir miyim?" |

**Implementation** (PR #80, `apps/web` only):

| File | Change |
| :--- | :--- |
| `apps/web/src/lib/chat/cardQuestions.ts` (new) | One related question per card (`CARD_CHAT_QUESTIONS`) |
| `apps/web/src/lib/chat/pendingMessage.ts` (new) | `savePendingChatMessage` / `takePendingChatMessage` for the existing `campus.pendingChatMessage` sessionStorage key: trimmed, capped at the chat limit (`MAX_MESSAGE_LENGTH`), read once, no error when storage is blocked |
| `apps/web/src/components/cards/CardParts.tsx`, `CardParts.module.css` | `AskAssistantLink` and an optional `askQuestion` property of `CardFooter` |
| `MenuCard.tsx`, `ShuttleCard.tsx`, `LibraryCard.tsx` | Pass their question to the footer |
| `QueryBox.tsx`, `chat/ChatView.tsx` | Use the shared helpers instead of their own storage code; behaviour unchanged |
| `apps/web/tests/cardQuestions.test.ts` (new) | 12 unit tests (Section 4.3) |
| `docs/assignment3/Acceptance_Tests_and_Criteria.md` §7, `docs/_sections/dec5-yunus-uml.md` (v1.2) | Status row and component diagram updated (Section 5) |

**Effort.** Estimated at 2.0 person-hours in `D-05`. Actual effort was not time-logged in this project (Project Plan §12.3, deviation D7), so no actual figure is reported.

## 4. Answers to the Five Delta Questions

### 4.1 How was the architecture updated?

**The architecture did not change.** The style (layered, service-based hybrid, SAD §3.1), the four services, the trust boundaries, the API contract v1.1 and the deployment are the same. No new endpoint, network request or dependency was added; the change stays in the presentation tier (`apps/web`).

Inside the presentation tier, the hand-over from the dashboard to the chat screen now has **two writers** (the query box and the cards) and one reader (the chat screen), all using one module, `lib/chat/pendingMessage`. The web component diagram (`_sections/dec5-yunus-uml.md` §1, v1.2) shows the new "cards → sessionStorage" dependency and the new module.

### 4.2 Which architecture and design decisions were taken?

| ID | Decision | Alternatives considered | Reason |
| :--- | :--- | :--- | :--- |
| DD-1 | A link in each card's footer opens the assistant | Make the whole card clickable | The cards contain their own controls (date input, route buttons, floor select, retry, refresh). A clickable card around them is a nested interactive element that keyboard and screen-reader users cannot use reliably (NFR-07). The link has an `aria-label` with the full question |
| DD-2 | Reuse the existing sessionStorage key `campus.pendingChatMessage` (task Y-07) | Put the question in the URL (`/asistan?q=…`) | The question does not appear in the address bar, browser history or server logs, and no second hand-over path is created. Same tab-scoped storage as the session token (SAD ADR-04); the question itself holds no token or identifier |
| DD-3 | The question is a draft, not sent automatically | Send it as soon as the chat opens | FR-18 asks for the input field to be populated. The student stays in control, can edit the question, and no LLM call (and no Gemini quota) is used by accident |
| DD-4 | Each card question needs the student's timetable | A simple question about the card's own data | A simple question ("Bugün yemekte ne var?") would be routed by FR-16 straight back to the same card, so the chat would add nothing. A question that combines the card with the timetable goes to the agent (UC-04). A unit test checks that the router sends all three to the agent |
| DD-5 | One shared helper module, with storage passed in | Keep separate storage code in each component | One place for trimming, the length cap and blocked storage (private mode, FR-19 style "no crash"); the helpers can be tested without a browser (NFR-08) |

### 4.3 How were quality factors, metrics, requirements and test cases affected?

**Requirements.** No requirement text, ID or priority changed.

| Requirement | Effect |
| :--- | :--- |
| FR-18 | The card-click acceptance criterion is now met for the three implemented cards. Card D (connector health) is still not implemented (RV-02) |
| FR-16 | Router unchanged. The card questions are checked against it (all go to `LLM_AGENT`) |
| FR-19 | Blocked or missing storage does not raise an error; the student can type the question |
| NFR-05 | No new data leaves the browser; the question is not put in a URL and is sent only when the student presses "Gönder" |
| NFR-06 | The change is a usability improvement, but **SUS is still not measured** (RV-05); no usability gain is claimed |
| NFR-07 | Checked at 375 px: no horizontal scroll; the link is reachable by keyboard and has an accessible name |
| NFR-01, NFR-02 | No effect: the link makes no gateway or tool request |

**Quality factors and metrics** (QA Plan v1.9 §2):

| Quality factor | Metric | Effect |
| :--- | :--- | :--- |
| Usability — operability | Navigational click distance | From a card to the chat with a prepared question: **1 click** for a logged-in student (observed in the browser, fixture mode) |
| Usability | SUS score ≥ 70 | Not measured (unchanged) |
| Usability — responsive layout | Horizontal overflow at 375 px | **0 px** with the new link (observed) |
| Maintainability / testability | Automated tests | +12 unit tests; full suite 385 passed, 8 skipped (real-Redis tests) |

**Test cases.**

- **New unit tests** (`apps/web/tests/cardQuestions.test.ts`, 12): one question per card; each is routed to the agent; each fits the chat limit; save and take once; a later question replaces an earlier one; trimming and empty questions; the length cap; missing or blocked storage.
- **Regression:** the full suite passes (385 passed, 8 skipped); `tsc --noEmit -p apps/web` is clean; `next build` passes.
- **Manual check in the browser** (fixture mode, 1 December): guest clicks the shuttle card link → login prompt → logs in with the demo persona → the question is in the chat input and 0 messages are sent; a logged-in student clicks the library card link → the question is in the chat input; the query box still hands over a compound question as before; no console errors.
- **Acceptance tests:** AT-01 – AT-04 and their results are **unchanged**; the card-click criterion was never part of the acceptance criteria (AT §7). No new acceptance test ID was added.
- **Not done:** the change was not run against the full Docker Compose stack with the real gateway. It does not call the gateway, so the fixture run exercises the same code; the demo rehearsal on 4 December runs it on the stack.

### 4.4 Were new design patterns added, or existing ones changed?

**No new design pattern was added and no existing pattern changed.** The web client's Strategy pattern (interchangeable transport, `_sections/dec5-yunus-uml.md` §3.1) is not touched, since the change makes no request. The change moves the existing sessionStorage hand-over into one module that both writers and the reader use; this is a small refactoring, not a pattern, and the report does not name it as one.

### 4.5 How was traceability kept across the affected documents?

See Section 5: every artifact names the finding (`RV-01`), the task (`D-06`) and the requirement (FR-18), and the pull request and commits are linked.

## 5. Traceability of the Delta Change

| Link | From | To |
| :--- | :--- | :--- |
| Finding → requirement | `RV-01` (`D-05` §2) | FR-18 acceptance criterion (Requirements Document) |
| Finding → selection | `RV-01` | `D-05` §4–§5: selected, owner Yunus Emre Biçer |
| Task → plan | `D-06` | Project Plan §13.4, Sprint 4 row "Delta improvement" |
| Requirement → code | FR-18 | PR #80, commit `ba2cba9`: `lib/chat/cardQuestions.ts`, `lib/chat/pendingMessage.ts`, `components/cards/*` |
| Requirement → test | FR-18, FR-16 | `apps/web/tests/cardQuestions.test.ts` |
| Code → design | PR #80, commit `7029009` | `_sections/dec5-yunus-uml.md` v1.2, component diagram |
| Requirement → acceptance status | FR-18 | Acceptance Tests §7, row "clicking a card fills the chat input" (status update, 1 December) |
| Change → this report | PR #80 | Sections 3–4 |

**Follow-ups in the documents of other members.** After PR #80, four documents still described the card click as not implemented or only selected. Their owners updated them on 1 December:

| Document | Place | Owner | Update |
| :--- | :--- | :--- | :--- |
| `docs/assignment3/traceability.md` | `HL_FR5` / FR-18 rows | Ahmet Sefa Efendioğlu | Version 0.7, PR #84 |
| `docs/QA_Plan.md` | §1.2.1 limitation 3, §2 usability metric row, §2.4 observed value | Ahmet Sefa Efendioğlu | Version 1.9, PR #84 |
| `docs/Project_Definition_Document.md` | F-2 rows (planned versus delivered, feature set) | Arda Çelik | Version 1.2, PR #83 |
| `docs/Design_Document.md` | Implementation status row and dashboard design text | Murat Can Işık | Version 1.7, PR #82 |

## 6. Documentation Closure as Review Findings

The 30 November audit compared the repository with the instructor's Piazza announcements and marked each item ✅, ⚠️ or ❌. The table lists the ❌ and ⚠️ rows that were addressed and the change made for each. Status is as of **1 December 2026**: all listed pull requests are merged into `dev`.

| Audit row (30 Nov) | Was | Change | Pull request | Status |
| :--- | :---: | :--- | :--- | :--- |
| High-level → detailed requirement mapping (HL_FR → DT_FR) | ❌ | Requirements v1.1 §4.1: `HL_FR1` – `HL_FR5`, `HL_NFR1` – `HL_NFR5`; traceability v0.6 uses them | #71, #75 | Merged |
| Requirement and design constraints | ❌ | RC-01 – RC-16, DC-01 – DC-12, technical, operational and legal constraints (Arda Çelik) → Requirements v1.2 §8 | #76, #77 | Merged |
| Architectural style and its rationale | ❌ | SAD §3: layered, service-based (hybrid), with rejected alternatives and trade-offs | #79 | Merged |
| Separate SAD and SDD | ⚠️ | New `SAD.md`; the Design Document becomes the Software Design Description (v1.6) | #79, #78 | Merged |
| Quality attribute ↔ architectural decision ↔ risk | ❌ | SAD §6; QA Plan v1.8 metric ↔ NFR ↔ risk mapping | #79, #66 | Merged |
| Component diagram, class diagram | ❌ | One UML file per module (web #65/#67, gateway #66, MCP server #73, connectors #76), integrated in SDD §2.5 | #65, #66, #67, #73, #76, #78 | Merged |
| Design patterns with class and sequence diagrams (demo item) | — | At least one pattern per module (`D-01`), integrated in SDD §2.6 | as above | Merged |
| AI model comparison | ❌ | SAD §7, qualitative (no cross-model benchmark was run); FR-13 agent benchmark with the real Gemini provider, 9/10 | #79, #74 | Merged |
| Future technology trends | ❌ | Seven directions mapped to extension points (web handoff) → SAD §8 | #65, #79 | Merged |
| Technical Analysis Report | ⚠️ | `Technical_Analysis_Report.md`: Redis vs. Map (with a new measurement), Fastify vs. Express | #76 | Merged |
| Quality metrics with formula, target and standard | ⚠️ | QA Plan v1.8: applicable standards, test-case column (`D-03`), observed values with "not measured" where true | #66 | Merged |
| Validation approach | ⚠️ | QA Plan v1.8 §1.2.1, domain-specific validation and its limits | #66 | Merged |
| Version and date on the first page | ⚠️ | Requirements v1.1, Project Plan v1.2, Project Definition v1.1 | #71, #68, #76 | Merged |
| Change Record in the Project Plan | ⚠️ | Change Record and section-level Contribution Table added | #65 | Merged |
| Gantt chart (owners, dependencies, deviations) | ⚠️ | Project Plan §12: work packages, milestones, Gantt chart, deviations D1 – D9 | #65 | Merged |
| Sprint plan with planned versus actual | ❌ | Project Plan §13: Sprints 1 – 4; Sprint 4 updated with the demo tasks | #65, #68 | Merged |
| UML deployment diagram (demo item) | — | Deployment Plan: four containers, three networks, ports, Gemini (`D-02`) | #66 | Merged |
| Identified and resolved bugs table (demo item) | — | Test Results Report: bug table with rows from all members (`D-04`) | #69, #72, #75 | Merged |

Three ⚠️ rows of the audit were **not checked for this report**: a single feature-set section in the main documents, one combined references list, and wider use of appendices.

## 7. Findings Not Addressed and Next Steps

These findings were not selected for the 5 December submission (`D-05` §4) and stay open. They are reported, not hidden:

| ID | Finding | Why not now | Next step |
| :--- | :--- | :--- | :--- |
| RV-02 | FR-18 connector health card D missing | 6.5 person-hours; contract change in three tiers | After the demo |
| RV-03 | Standard MCP clients reject `tools/call` (content type `json`) | Touches the gateway adapter used by every demo query | After the demo |
| RV-04 | FR-20 PostgreSQL audit log not implemented | *Should* priority; 11 person-hours | Future work |
| RV-05 | NFR-06 SUS session not conducted | Needs five outside students before 4 December | Reported as "not measured" |
| RV-07 | Web uses the browser clock under `CONNECTOR_FIXED_NOW` | Cosmetic; workaround exists | Future work |
| RV-11 | Concurrent cache misses for one key are not combined | Hit ratio already 99.4 %; core resilience path | Future work |
| RV-12 | NFR-01 / NFR-02 measured with a burst, not 5- and 30-minute runs | Host time before the recording | Result stays labelled as a burst |
| RV-13 | Unkeyed hash of the student ID in cache keys | Changes cache keys used in acceptance evidence | After the demo |
| RV-15 | Known vulnerabilities in production dependencies (Fastify 4, zod 3) | Breaking upgrade just before the freeze; local demo with no public endpoint | **First item after the demo** |
