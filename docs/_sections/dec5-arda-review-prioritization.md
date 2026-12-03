# Section: Review Findings and Prioritization with Effort and Cost (`D-05`)

| Field | Detail |
| :--- | :--- |
| **Author** | **Arda Çelik** (241101065) — `@ardacelik11` |
| **Purpose** | Demo item 10 "review feedback prioritization (effort estimate and cost)"; input for the Delta Design & Implementation Report (`D-07`, Yunus Emre Biçer) |
| **Basis** | `dev` @ `5d1d47a` (30 Nov 2026); Acceptance Tests §7, Test Results Report v1.2 §2.4 and §3.2, QA Plan v1.8, handovers, Design Document §2.2 and §4, Project Plan v1.1 §10, connector benchmark of 30 Nov 2026 |
| **Version / Date** | 1.1, 3 December 2026 (1.0: 1 December 2026, Arda Çelik; 1.1: selection of RV-01 withdrawn, Murat Can Işık) |

> **Update of 3 December 2026 (Version 1.1).** The instructor stated that the delta is the difference between PA2 and
> PA3 and that changes after PA3 are not accepted. The selection of **RV-01** as a code change was therefore
> **withdrawn** and its implementation (PR #80) was reverted; RV-01 is open again. The findings and estimates are
> unchanged. The Delta Report (`docs/Delta_Design_and_Implementation_Report.md`, v2.0) now describes PA2 → PA3 and refers
> to this file for the open findings.

---

## 1. Where the findings come from

We did **not** receive written review feedback from the instructor or the TA. The findings below are therefore
**internal review findings**, and the video and the Delta Report say so. Sources:

| Source | What was taken from it |
| :--- | :--- |
| S1 — 5 December closure audit (Yunus Emre Biçer, 30 Nov) | ❌ / ⚠️ rows against the instructor's Piazza announcements |
| S2 — Acceptance Tests §7 and Test Results Report §3.2 | Requirement gaps that are outside the acceptance decision |
| S3 — Pull request reviews #14, #17, #21, #29, #31, #33, #42, #43 | Points that were still open after merge and were written into the handovers or design documents. Comments resolved inside a PR before merge are not repeated here. For #14, #29, #33, #42 and #43 no open point remained in the repository documentation |
| S4 — FR-16 router measurement (PR #15, commit `acc24a6`, Design §2.2) | Found and fixed during PA3 |
| S5 — Technical Analysis Report work (Arda Çelik, 30 Nov – 1 Dec) | Checking the two technology comparisons against code and evidence; connector benchmark `docs/assignment3/evidence/connectors/connector-benchmark.txt`; `npm audit --omit=dev` on `dev` (1 Dec) |

## 2. Findings

| ID | Source | Finding | FR / NFR | Component | State on 30 Nov |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RV-01** | S2 (AT §7), S3 (#21 Yunus handover) | Clicking a dashboard card does not put a related question into the chat input (FR-18 acceptance criterion) | FR-18, NFR-06 | `apps/web` (`MenuCard`, `ShuttleCard`, `LibraryCard`; `PENDING_CHAT_MESSAGE_KEY` in `QueryBox` / `ChatView` already exists) | Open |
| **RV-02** | S2, S3 (#21) | Connector health card D is missing; no API endpoint for it (team decision 19 Nov). `checkConnectorHealth()` exists | FR-18 | `packages/connectors`, `apps/mcp-server`, `apps/api-gateway`, `apps/web`, API Contract | Open |
| **RV-03** | S2 (TRR §3.2), Murat handover §7 (PR #37) | Tool results use `"type": "json"`; standard MCP clients (MCP Inspector) reject `tools/call` | FR-01 | `apps/mcp-server`, gateway adapter, contract fixtures | Open |
| **RV-04** | S1, S2 | PostgreSQL telemetry / audit log not implemented | FR-20, NFR-09 | new service, `apps/mcp-server`, `compose.yaml` | Open |
| **RV-05** | S1, S2 | SUS usability session with ≥ 5 students not conducted | NFR-06 | — (process) | Open |
| **RV-06** | S4 | Intent router reached only 82.5 % on 40 unseen queries (compound → agent 7/10) | FR-16 | `apps/web/src/router` | **Fixed** in PR #15 (100 % on both held-out sets) |
| **RV-07** | S3 (#17 review, #31 Arda handover §6) | With `CONNECTOR_FIXED_NOW`, the web still uses the browser clock for the menu card's default date and the ring "x dk sonra" hints, so hints can disappear in acceptance or demo runs | FR-04, FR-18 | `apps/web` (`campusToday()`, `ShuttleCard`) | Open; workaround: choose the date in the menu card |
| **RV-08** | S5 | Fastify vs. Express throughput numbers differ between `comparisons/Fastify-vs-Express/README.md` (≈ 65–75 k vs. 25–30 k req/s, no source) and Design §4.2 (77,193 vs. 14,200 req/s, cited from the Fastify benchmark) | NFR-01 | `comparisons/Fastify-vs-Express/README.md` | Open (documentation) |
| **RV-09** | S5 | Redis vs. Map lookup latency marked "not measured" in `comparisons/Redis-vs-memory/README.md` §6 | NFR-01, FR-09 | `packages/connectors` | **Done** 30 Nov: measured (TAR-1, B-1) |
| **RV-10** | S1 (QA Plan §2 "Not measured") | NFR-03 cascading-failure index `D_cascade` not measured | NFR-03 | `packages/connectors` | **Partly done** 30 Nov: 1.4 % at the connector tier (B-3); end to end still not measured |
| **RV-11** | S5 (benchmark B-3) | Concurrent cache misses for the same key are not combined: 5 parallel callers on an empty cache made 5 upstream calls for one menu | FR-09, NFR-02 | `ResilientConnectorExecutor` | Open |
| **RV-12** | S2 (TRR §2.4) | NFR-01 / NFR-02 were measured with a 500-request burst, not the 5-minute / 30-minute runs the requirements describe | NFR-01, NFR-02 | test process | Open |
| **RV-13** | S5 (`arda-data-quality.md` §3, LG-01) | Hashed student ID in cache keys is an unkeyed SHA-256 prefix of a low-entropy ID (pseudonymisation only) | FR-06, NFR-05 | `packages/connectors/src/cache/cacheKeys.ts` | Open |
| **RV-15** | S5 (`npm audit --omit=dev`, `dev` @ `3a4b775`, 1 Dec) | 5 known vulnerabilities in production dependencies (1 critical, 4 high). Most relevant: `fastify` 4.29.1 in the internet-facing gateway (9 advisories, incl. an authentication bypass with malformed URLs and a validation bypass); Fastify 4 has been out of support since 30 Jun 2025. `zod` 3.25.76 (memory use on large inputs). The critical one (`cross-spawn`, indirect) affects Windows only, so its risk in our Linux containers is low. Fix for `fastify` and `zod` = new major versions | NFR-05, FR-07, FR-01 | `apps/api-gateway`, `apps/mcp-server`, `package-lock.json` | Open |
| **RV-14** | S1 | Documentation gaps for the 5 December closure (HL→DT mapping, constraints, SAD and architecture style, component/class diagrams, AI model comparison, future trends, Technical Analysis Report, Gantt and sprint plan, versions) | — | documents | In progress as Sprint 4 tasks (Project Plan §13.4); not part of the Delta selection |

## 3. Estimation method

**Effort (person-hours).** We use the method of Project Plan §10.1: *expert judgment and analogy with small tasks of
this project*. Each finding is split into implement, test, document and review steps; one hour of two people counts as
two person-hours. Since actual effort was not time-logged in this project (Project Plan §12.3, deviation D7), the
analogy is made with the **size of earlier pull requests** that the same people did:

| Anchor (earlier change) | Size | Comparable to |
| :--- | :--- | :--- |
| PR #40, `/health` reports the real cache backend | 2 files, +24 / −7 | small one-module fix (RV-07, RV-08) |
| PR #33, route selector accessibility fix | 3 files, +106 / −31 | small UI change with test (RV-01) |
| PR #44, Compose egress network | 3 files, +67 / −8 | configuration change across services |
| PR #15 commit `acc24a6`, FR-16 router measurement and fix | 6 files, +309 / −6 | change plus new test corpus (RV-11, RV-13) |

All effort values below are **estimates**, not measured work time.

**Cost.** The project budget is 0 TL in cash (Project Plan §9), so cost here is an *opportunity cost* used only to
compare findings: **cost = effort × hourly rate**.

| Assumption | Value | Source |
| :--- | :--- | :--- |
| Hourly rate | **178.73 TL / person-hour** | 2026 minimum wage, monthly **employer cost** 40,214.03 TL (sectors other than manufacturing, after the 2-point SGK premium reduction) ÷ 225 hours. Minimum wage set by the Minimum Wage Determination Commission decision 2025/1, Official Gazette 26 Dec 2025, no. 33119; employer cost figure from [PwC Türkiye, Sosyal Güvenlik Bülteni 2025/27](https://www.pwc.com.tr/tr/hizmetlerimiz/insan-yonetimi-ve-organizasyon-danismanligi/sosyal-guvenlik-hizmetleri/bultenler/2025/2026-yili-asgari-ucreti-ve-asgari-ucret-destegi-hk.html) |
| Hours per month | 225 | 45 hours per week (Labour Law No. 4857, Art. 63) × 30 days ÷ 6 working days |

The minimum wage is a **lower bound**; a junior software developer would cost more. Because cost is proportional to
effort, a different rate changes all costs by the same factor and **does not change the ranking** below.

**Selection rules (Version 1.0, 1 December).** A finding was selected for the Delta only if (1) it can be coded **and tested** before the code
freeze (3 Dec, 23:59) by its module owner, (2) it does not change the API contract or the demo's critical path
(gateway adapter, agent), and (3) it has the best value for its effort. Value: **3** = a *Must* requirement or
visible in the demo, **2** = a *Should* requirement or a missing measurement, **1** = internal quality.

## 4. Effort, cost and decision

| ID | Effort breakdown (estimate, person-hours) | Effort | Cost (TL) | Value | Risk for the freeze | Decision |
| :--- | :--- | ---: | ---: | :---: | :--- | :--- |
| **RV-01** | implement 1.0 (card action writes `PENDING_CHAT_MESSAGE_KEY`, opens `/asistan`) + test 0.5 + AT §7 / docs 0.25 + review 0.25 | **2.0** | **357.46** | 3 | Low — web only, uses an existing mechanism | Selected on 1 Dec, **withdrawn on 3 Dec** (no code change after PA3); future work |
| RV-02 | contract 0.5 + MCP route 1.0 + gateway route 1.0 + web card 1.5 + tests 1.5 + docs 0.5 + review 0.5 | 6.5 | 1,161.74 | 3 | High — new endpoint in 3 tiers and a contract change | Not selected: too large for the time left; after the demo |
| RV-03 | MCP result block 1.0 + gateway adapter 1.0 + fixtures and tests 1.5 + contract 0.5 + review 0.5 | 4.5 | 804.28 | 2 | High — touches the gateway adapter used by every demo query | Not selected: regression risk just before recording; planned after the demo (Murat handover §7) |
| RV-04 | Postgres service + schema 3.0 + write path 3.0 + tests 3.0 + Compose / docs 2.0 | 11.0 | 1,966.03 | 2 | High — new service, changes NFR-09 start-up | Not selected: *Should* priority and too large |
| RV-05 | protocol 1.0 + 5 sessions × 0.5 h × 2 team members 5.0 + analysis 1.0 (participants' time not counted) | 7.0 | 1,251.11 | 3 | None for code, but needs 5 outside students before 4 Dec | Not selected: cannot be organised in time; reported as "not measured" |
| RV-06 | — | done | — | — | — | Fixed in PR #15; used in the video as a "found → fixed → verified" example |
| RV-07 | use `meta.timestamp` as reference time 1.0 + review 0.5 | 1.5 | 268.09 | 1 | Low | Not selected: cosmetic, workaround exists (date field of the menu card) |
| **RV-08** | align numbers and cite the source 0.5 + review 0.25 | **0.75** | **134.05** | 1 | None — documentation | **Selected (documentation, owner Sefa, by 4 Dec)** |
| **RV-09** | benchmark script 1.0 + run 0.25 + report 0.75 | **2.0** | **357.46** | 2 | None — script only, no product code | **Done (Arda, 30 Nov)** |
| **RV-10** | extra benchmark scenario 0.5 + report 0.5 | **1.0** | **178.73** | 2 | None — script only | **Done at connector tier (Arda, 30 Nov)**; end-to-end run not selected |
| RV-11 | single-flight map in the executor 1.5 + tests 1.0 + review 0.5 | 3.0 | 536.19 | 1 | Medium — resilience core path | Not selected: hit ratio already 99.4 %; future work |
| RV-12 | 30-minute + 5-minute runs 1.0 + report 1.0 | 2.0 | 357.46 | 2 | None for code | Not selected: Compose host time before recording; the burst result stays labelled as a burst |
| RV-13 | keyed hash (HMAC with a secret from env) 1.0 + fixtures and tests 1.0 + review 0.5 | 2.5 | 446.82 | 1 | Medium — changes cache keys used in AT evidence | Not selected: Redis is internal-only; next step after the demo |
| RV-14 | Sprint 4 tasks of all members | not logged | — | 3 | — | Handled by the Piazza closure plan, not by the Delta |
| RV-15 | Fastify 5 migration 2.0 + zod 4 check 0.5 + re-run gateway/MCP tests and AT smoke run 1.0 + review 0.5 | 4.0 | 714.92 | 2 | High — breaking upgrade of the gateway two days before the freeze and the recording | Not selected for the Delta; risk accepted for the local demo (no public endpoint, OP-05) and recorded here; **first item after the demo**. The technology comparison template should also check support status |

## 5. Selection

| Group | Findings | Effort (estimate) | Cost (TL) |
| :--- | :--- | ---: | ---: |
| Selected code change | none (RV-01 withdrawn on 3 Dec) | 0 | 0 |
| Selected documentation change | RV-08 | 0.75 | 134.05 |
| Done in this sprint (measurement, no product code) | RV-09, RV-10 | 3.0 | 536.19 |
| **Total for the 5 December demo** | | **3.75** | **670.24** |
| Not selected (RV-01, RV-02, RV-03, RV-04, RV-05, RV-07, RV-11, RV-12, RV-13, RV-15) | | 44.0 | 7,864.10 |

**Why no code change.** RV-01 had the best value for its effort and was implemented on 1 December (PR #80). It was
reverted on 3 December because changes after PA3 are not accepted. RV-06, found and fixed during PA3, is the
"found → fixed → verified" example in the Delta Report and the video.

**Hand-over.** RV-08 was passed to Ahmet Sefa Efendioğlu as the owner of the Fastify comparison (done, PR #84).

## 6. Contribution

| Item | Author | Basis |
| :--- | :--- | :--- |
| Findings list (§1–§2) | Arda Çelik | Sources S1–S5 |
| Effort and cost estimates, selection (§3–§5) | Arda Çelik | Project Plan §10.1 method, PR sizes from Git history, 2026 minimum wage employer cost |
| Withdrawal of RV-01 (Version 1.1) | Murat Can Işık | Course announcement and the instructor's answer on Piazza |
