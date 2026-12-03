# 5 December Compliance Audit & Project Closure Checklist

**Campus Data Orchestrator — Group-ASYM (BIL 481 Software Engineering, Fall 2026)**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Deliverable** | 5 December Piazza Closure Compliance Audit & Closure Checklist (Closure Guide §4.4 #8) |
| **Auditor & Author** | **Ahmet Sefa Efendioğlu** (241101066) — `@Sefa-Efendioglu` (QA & Release Lead) |
| **Document Version / Date** | **Version 1.2, 3 December 2026** *(updated after `PR #87` merge and `QA_Plan.md` `NFR-02 ≥ 90%` alignment; final pre-merge re-check on 5 Dec before `dev` → `main`)* |
| **Audited Revision** | `origin/dev` @ `c56880c` (after `PR #65`–`#89` merged) + `QA_Plan.md` `NFR-02 ≥ 90%` target fix |
| **PA3 Baseline Tag** | `pa3-final` (`5fcf5a9`, 28 November 2026) |
| **Repository Filepath** | `docs/assignment3/piazza/sefa-dec5-closure.md` |

---

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
| :--- | :--- | :--- | :--- | :--- |
| **1.0** | 01/12/2026 | All | Completed automated and manual compliance audit across all 8 core closure documents (`Req` v1.3, `SDD` v1.7, `SAD` v1.1, `Plan` v1.3, `Def` v1.3, `QA` v1.9, `Trace` v0.7, `TAR` v1.1) plus supporting demo/PA3 deliverables on `dev` @ `fbe1ba8`; compiled closure list of unimplemented/untested/deferred items and demo code ↔ documentation consistency check. | Ahmet Sefa Efendioğlu |
| **1.1** | 01/12/2026 | Header, §1.1–1.3, §3 | Recorded merge of `PR #87` (Contribution Tables added to `Deployment_Plan.md` & `Test_Results_Report.md`, sibling version sync across `QA_Plan.md` & `traceability.md`) and alignment of `QA_Plan.md` `NFR-02` cache hit ratio target (`≥ 80%` → `≥ 90%` in §2, §2.1, §2.5 to match `Requirements_Document.md` & `Test_Results_Report.md`). | Ahmet Sefa Efendioğlu |
| **1.2** | 03/12/2026 | Header, §1.1, §1.2, §2.1, §2.2, §2.3, §3 | Synced after `PR #80` was reverted and the Delta Report was rewritten for PA2 → PA3: current document versions, `FR-18` card-to-chat prefill open again, `373` tests, demo code equals `pa3-final`. The compliance checks themselves were done by Ahmet Sefa Efendioğlu on 1 December; the final check before the `dev` → `main` merge is still to be done. | Murat Can Işık |

---

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| :--- | :--- | :--- |
| Header, Change Record, Contribution Table, TOC | Ahmet Sefa Efendioğlu | Audit metadata and versioning |
| 1. Document Compliance Audit Matrix | Ahmet Sefa Efendioğlu | Automated link/anchor/fence/version audit + manual inspection of all 8 core and 6 supporting deliverables |
| 2. Closure List (Gaps, Unmeasured & Deferred Items) | Ahmet Sefa Efendioğlu; inputs from all module owners (`PR #65`–`#88`) | Consolidated honest closure ledger aligned with `traceability.md` v0.8, `SAD.md` v1.2, and `D-05` |
| 3. Demo Code ↔ Documentation Consistency & Final Release Gate | Ahmet Sefa Efendioğlu | Verification against `dev` @ `fbe1ba8`, the revert of `PR #80`, and 5 Dec merge checklist |

---

## Table of Contents

- [Change Record](#change-record)
- [Contribution Table](#contribution-table)
- [1. Document Compliance Audit Matrix](#1-document-compliance-audit-matrix)
  - [1.1 Eight Core Closure Documents](#11-eight-core-closure-documents)
  - [1.2 Supporting PA3, Demo & Archive Deliverables](#12-supporting-pa3-demo--archive-deliverables)
  - [1.3 Audit Method & Specific Notes](#13-audit-method--specific-notes)
- [2. Project Closure List](#2-project-closure-list)
  - [2.1 Unimplemented and Partially Implemented Requirements](#21-unimplemented-and-partially-implemented-requirements)
  - [2.2 Untested, Partially Measured, and Edge-Defect Items](#22-untested-partially-measured-and-edge-defect-items)
  - [2.3 Deferred Work (Post-Demo Backlog)](#23-deferred-work-post-demo-backlog)
- [3. Demo Code ↔ Documentation Consistency & Final Merge Gate](#3-demo-code--documentation-consistency--final-merge-gate)

---

## 1. Document Compliance Audit Matrix

### 1.1 Eight Core Closure Documents

Audited on `origin/dev` @ `fbe1ba8` (1 December 2026) using both an automated Markdown verifier (checking first-page metadata, headings, GitHub TOC `#anchor` slugs, local file links, balanced code/Mermaid fences, appendix references, and sibling version strings) and manual review.

Legend: **PASS** (fully compliant) · **PASS\*** (compliant with intentional historical citation or pending sibling polish PR noted in §1.3) · **N/A** (document has no appendices).

| Compliance Check | Req (`v1.3`) | Design/SDD (`v1.8`) | SAD (`v1.2`) | Plan (`v1.4`) | Def (`v1.4`) | QA (`v1.10`) | Trace (`v0.8`) | TAR (`v1.1`) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **First-page Version + Date** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** |
| **Change Record (5 Dec closure row)** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** |
| **Section-level Contribution Table** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** |
| **Table of Contents up to date (0 broken `#anchors`)** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** | **PASS** |
| **Appendices referenced from main text** | N/A | N/A | N/A | N/A | **PASS** (App. A) | **PASS** (App. A–B) | N/A | **PASS** (App. A) |
| **No broken links / no stale version refs** | **PASS** | **PASS** | **PASS\*** | **PASS\*** | **PASS** | **PASS** | **PASS** | **PASS** |

*Audited file paths:*
- **Req:** [`docs/Requirements_Document.md`](../../Requirements_Document.md) (`v1.3`, 1 Dec 2026 — Murat Can Işık, `PR #71`, `#77`, `#86`)
- **Design/SDD:** [`docs/Design_Document.md`](../../Design_Document.md) (`v1.8`, 3 Dec 2026 — Murat Can Işık, `PR #78`, `#82`; 42 Mermaid blocks, all balanced)
- **SAD:** [`docs/SAD.md`](../../SAD.md) (`v1.2`, 3 Dec 2026 — Murat Can Işık, `PR #79`, `#86`)
- **Plan:** [`docs/Project_Plan_Document.md`](../../Project_Plan_Document.md) (`v1.4`, 3 Dec 2026 — Yunus Emre Biçer, `PR #65`, `#68`, `#85`)
- **Def:** [`docs/Project_Definition_Document.md`](../../Project_Definition_Document.md) (`v1.4`, 3 Dec 2026 — Arda Çelik, `PR #76`, `#83`, `#88`)
- **QA:** [`docs/QA_Plan.md`](../../QA_Plan.md) (`v1.10`, 3 Dec 2026 — Ahmet Sefa Efendioğlu, `PR #66`, `#84`)
- **Trace:** [`docs/assignment3/traceability.md`](../traceability.md) (`v0.8`, 3 Dec 2026 — Ahmet Sefa Efendioğlu, `PR #75`, `#84`)
- **TAR:** [`docs/Technical_Analysis_Report.md`](../../Technical_Analysis_Report.md) (`v1.1`, 1 Dec 2026 — Arda Çelik, `PR #76`, `#88`; §4 Fastify reviewed by Sefa, `RV-08` closed in `PR #84`)

### 1.2 Supporting PA3, Demo & Archive Deliverables

| Deliverable | Filepath | Version / Date | Version+Date | Change Record | Contribution Table | TOC & Links | Notes |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Delta Report (`D-07`)** | [`docs/Delta_Design_and_Implementation_Report.md`](../../Delta_Design_and_Implementation_Report.md) | `v2.0`, 3 Dec 2026 | **PASS** | **PASS** | **PASS** | **PASS** | `PR #81`, `#85`; v2.0 covers PA2 → PA3 and answers all 5 demo Delta questions |
| **Deployment Plan (`D-02`)** | [`docs/assignment3/Deployment_Plan.md`](../Deployment_Plan.md) | `v1.5`, 30 Nov 2026 | **PASS** | **PASS** | **PASS** | **PASS** | Mermaid UML Deployment Diagram added (`PR #66`); section-level Contribution Table & sibling version refs merged in `PR #87` |
| **Test Results Report (`D-04`)** | [`docs/assignment3/Test_Results_Report.md`](../Test_Results_Report.md) | `v1.6`, 3 Dec 2026 | **PASS** | **PASS** | **PASS** | **PASS** | `BUG-01..BUG-09` complete across all modules (`PR #69`, `#75`, `#84`); section-level Contribution Table merged in `PR #87` |
| **Acceptance Tests** | [`docs/assignment3/Acceptance_Tests_and_Criteria.md`](../Acceptance_Tests_and_Criteria.md) | `v1.0` (frozen), 22 Nov 2026 | **PASS** | Revision History | Contributors | **PASS** | Frozen baseline (`PR #51`); identical to `pa3-final` |
| **README** | [`README.md`](../../../README.md) | Updated `PR #86` | N/A | N/A | Team Table | **PASS** | Lists all 5 Dec closure docs and `373` tests (`34` files); demo video link to be added on 5 Dec |
| **Versioned Milestone PDFs** | `docs/PA1/`, `docs/PA2/`, `docs/PA3/` | `PR #70` (1 Dec 2026) | **PASS** | N/A | N/A | **PASS** | 8 milestone PDF snapshots (`3` PA1 + `2` PA2 + `3` PA3) archived alongside live `.md` docs |

### 1.3 Audit Method & Specific Notes

- **Zero broken links or syntax errors across the entire repository:** Automated verification across all 13 checked Markdown files found **0 broken relative file links**, **0 broken `#anchor` links**, **0 unbalanced code/Mermaid fences**, and **0 unreferenced appendices**.
- **Intentional historical references (`PASS*`):**
  - `SAD.md` (`L239`, `L308`) mentions `Requirements v1.0 (A-3)` accurately as the historical origin of the Gemini assumption.
  - `Project_Plan_Document.md` (`L370`, `L461`–`L467`) lists the original Sprint 4 target versions (`v1.1`, `v1.8`, `v0.6`) as historical plan items next to the merged PR numbers.
  - `Acceptance_Tests_and_Criteria.md` (`L439`–`L440`) cites `Deployment Plan v1.3/v1.4` inside its frozen `v1.0` appendix/history.
- **Closed post-audit fixes (`PR #87` & `NFR-02` target fix):** `PR #87` merged section-level `Contribution Table` sections into `Deployment_Plan.md` and `Test_Results_Report.md` and synced sibling version citations across `QA_Plan.md` and `traceability.md`. A teammate review also caught `QA_Plan.md` citing `≥ 80%` instead of `≥ 90%` for `NFR-02` cache hit ratio (§2, §2.1, §2.5); all three occurrences are now aligned to `≥ 90%` (measured `99.4%` still passes).

---

## 2. Project Closure List

Per Piazza Closure Guide §4.4 #8 and Project Plan §11.2, every unimplemented requirement, unmeasured quality attribute, edge defect, and deferred item is disclosed transparently below.

### 2.1 Unimplemented and Partially Implemented Requirements

| Req. ID | Priority | Closure Status | Exact Scope & Honest Explanation |
| :--- | :---: | :---: | :--- |
| **`FR-01`** | Must | **Implemented (gateway gap open)** | All 4 tools and strict Zod schemas work end-to-end via the gateway; standard external MCP clients (MCP Inspector) accept `tools/list` but reject `tools/call` due to `"type": "json"` content blocks (`M-09` / `RV-03`). |
| **`FR-02`** | Must / Should | **Partial** | `stdio`, JSON-RPC `POST /mcp`, and legacy HTTP+SSE (`PR #36`) are implemented; official MCP Streamable HTTP transport is not claimed (`SAD.md` ADR-01). |
| **`FR-18`** | Must | **Partial (3 of 4 cards)** | Cafeteria, Shuttle, Library cards (`AT-01..03`) are implemented; card-to-chat prefill (`RV-01`) is not (`PR #80` was reverted on 3 Dec because changes after PA3 are not accepted); Connector Health Card D (`RV-02`) was deferred by team agreement (19 Nov 2026). |
| **`FR-20`** | Should | **Not implemented** | PostgreSQL/Prisma telemetry and audit logging (`RV-04`) is outside PA3/closure scope; PostgreSQL is not part of `compose.yaml`. |
| **`NFR-04`** | Should | **Not evaluated** | Services are stateless with shared Redis, but multi-instance (2-instance / 100-user) horizontal load scaling was not deployed or tested; legacy SSE keeps sessions in process memory. |
| **`NFR-05`** | Must | **Partial (local HTTP demo)** | Perimeter JWT termination, anti-spoofing, 3-network Compose isolation (`S-06`), and fail-closed PII scrubbing all **PASS** (`TC-04`, `TC-07`, `TC-08`, `AT-04`); public TLS is not configured for the localhost-only demo (`SAD.md` §4.3), and `npm audit` flagged Fastify 4 / zod 3 advisories (`RV-15`). |
| **`NFR-06`** | Must | **Not evaluated (SUS)** | Single-click public dashboard access and `375 px` reflow pass (`AT-01`), but an independent 5-student empirical SUS usability study (`SUS ≥ 70`, `RV-05`) was not conducted. |
| **Synthetic Data Boundary (`R-1`)** | — | **Synthetic mock mode** | Official TOBB ETÜ SIS, dining, shuttle GPS, library turnstiles, and SSO are inaccessible; all connectors run deterministic mock fixtures (`isSimulated: true`, explicitly badged *"Sentetik veri"*). |

All remaining requirements (**`FR-03`–`FR-17`**, **`FR-19`**, **`NFR-01`–`NFR-03`**, **`NFR-07`–`NFR-09`**) are **Implemented** and verified (with the measurement boundaries below).

### 2.2 Untested, Partially Measured, and Edge-Defect Items

| Item | Linked Req. | Status | Evidence & Limitation |
| :--- | :---: | :--- | :--- |
| **Empirical 5-student SUS score** | `NFR-06` | **Not measured** | No external student panel conducted before closure (`QA_Plan.md` §1.2.1, `RV-05`). |
| **End-to-end `D_cascade` ratio** | `NFR-03` | **Not measured (E2E)** | Connector-tier `D_cascade = 1.4%` measured (`≤ 10%`, `evidence/connectors/connector-benchmark.txt`, Arda, `RV-10`); full gateway → MCP HTTP cascade ratio not benchmarked. |
| **Two-instance / 100-user scaling** | `NFR-04` | **Not evaluated** | Single container per service in `compose.yaml`; cache sharing shown functionally across 2 connector instances (`TAR-1` R1–R2), not under load. |
| **70% line coverage metric** | `NFR-08` | **Not measured** | `373` automated tests pass across `34` files (`8` real-Redis tests skipped offline without `REDIS_TEST_URL`, verified separately in `PR #31`); line-coverage percentage tool was not run (`SAD.md` §6). |
| **5-min / 30-min soak benchmarks** | `NFR-01`, `NFR-02` | **Burst only** | Verified via a `500`-request concurrent burst (`44.41 ms` cached P95, `99.4%` hit ratio, `nfr-e2e-latency-cache-benchmark.txt`), not sustained 5-min / 30-min soak runs (`RV-12`). |
| **`FR-13` benchmark edge defects** | `FR-13` | **9 / 10 PASS (2 edge defects open)** | Real-Gemini 10-question benchmark met `≥ 8/10` (`PR #74`, `evidence/FR-13/README.md`), but Q9 relative day ("yarın") failed schema validation and Q4 English prompt was answered in Turkish (both honestly documented, unfixed). |

### 2.3 Deferred Work (Post-Demo Backlog)

Aligned with [`docs/_sections/dec5-arda-review-prioritization.md`](../../_sections/dec5-arda-review-prioritization.md) (`D-05`) and [`docs/Delta_Design_and_Implementation_Report.md`](../../Delta_Design_and_Implementation_Report.md) §7:

1. **`RV-15` (Priority #1 post-demo):** Upgrade `apps/api-gateway` from EOL Fastify 4 (`4.29.1`) to Fastify 5 and evaluate `zod` 4 to clear `npm audit --omit=dev` advisories.
2. **`RV-02`:** Implement Connector Health Card D (`FR-18`) across connector/MCP/gateway/web tiers.
3. **`RV-03`:** Add backward-compatible `"type": "text"` MCP `tools/call` content blocks so standard MCP clients (MCP Inspector) pass `tools/call`.
4. **`RV-13`:** Replace unkeyed SHA-256 student ID prefix in `cacheKeys.ts` with HMAC keyed by an environment secret.
5. **`RV-04`, `RV-05`, `RV-07`, `RV-11`, `RV-12`:** PostgreSQL audit logging (`FR-20`), 5-student SUS session (`NFR-06`), reference-time sync for `CONNECTOR_FIXED_NOW` UI hints, single-flight cache-miss coalescing, and sustained soak tests.

---

## 3. Demo Code ↔ Documentation Consistency & Final Merge Gate

| Verification Check | Status (1 Dec 2026, `dev` @ `fbe1ba8`) | Notes |
| :--- | :---: | :--- |
| **Code matches documented architecture (`SAD` v1.2, `SDD` v1.8, `Deployment Plan` v1.5)** | **PASS** | 4 containers (`web`, `api-gateway`, `mcp-server`, `redis`), 3 networks (`edge`, `internal`, `egress`), and all module UML/Design Patterns (`D-01`–`D-04`) match `dev` @ `fbe1ba8`. |
| **No product code change after PA3** | **PASS** | `PR #80` (`FR-18` card-to-chat) was reverted on 3 Dec; `apps/`, `packages/*/src` and `compose.yaml` are identical to `pa3-final`. All documents that described it were updated. |
| **Review finding `RV-08` (Fastify throughput numbers) resolved** | **PASS** | `comparisons/Fastify-vs-Express/README.md` aligned (`PR #84`) with `Design_Document.md` §4.2 and `Technical_Analysis_Report.md` v1.1 §4.5 (`77,193` vs. `14,200 req/s`, published Fastify 5 benchmark). |
| **Versioned PA1 / PA2 / PA3 PDFs archived** | **PASS** | `docs/PA1/` (3 PDFs), `docs/PA2/` (2 PDFs), `docs/PA3/` (3 PDFs) merged in `PR #70`. |
| **Remaining pre-submission checkpoints (3–5 Dec 2026)** | **Scheduled** | (1) **3 Dec 23:59** code freeze (product code = `pa3-final`); (2) **4 Dec 21:00** live 4-service Compose rehearsal (`AT-04`); (3) **5 Dec** record ≤15 min video, add link to `README.md` & Project Plan Sprint 4 actuals, merge `dev` → `main` by **20:00**, email link to instructor & TA by **22:00**. |
