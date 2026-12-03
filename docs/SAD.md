# Software Architecture Document (SAD)

**Campus Data Orchestrator — An MCP-Based Campus Data Orchestrator**

| Field | Detail |
| :--- | :--- |
| **Course** | BIL 481 Software Engineering, Fall 2026, TOBB University of Economics and Technology |
| **Assignment** | 5 December closure (architecture documentation) |
| **Group Name** | Group-ASYM |
| **Group Members** | Murat Can Işık, Arda Çelik, Yunus Emre Biçer, Ahmet Sefa Efendioğlu |
| **Document Lead & Primary Author** | **Murat Can Işık** (241101013, `@cmuratt`) |
| **Document Version / Date** | **Version 1.2**, 3 December 2026 |
| **Repository Filepath** | `docs/SAD.md` |
| **Related Documents** | [`Requirements_Document.md`](Requirements_Document.md), [`Design_Document.md`](Design_Document.md) (Software Design Description), [`Technical_Analysis_Report.md`](Technical_Analysis_Report.md), [`QA_Plan.md`](QA_Plan.md), [`Project_Plan_Document.md`](Project_Plan_Document.md), [`assignment3/Deployment_Plan.md`](assignment3/Deployment_Plan.md), [`assignment3/contracts/API_CONTRACT.md`](assignment3/contracts/API_CONTRACT.md), [`assignment3/Test_Results_Report.md`](assignment3/Test_Results_Report.md), [`assignment3/traceability.md`](assignment3/traceability.md) |

---

## Change Record

| Version | Date | Updated Section | Description of Changes | Updated By |
| :--- | :--- | :--- | :--- | :--- |
| **1.0** | 1 Dec 2026 | All | First version: architectural style and rationale, system views, design decisions, quality and risk mapping, AI model comparison and future directions. Describes the system as built for Project Assignment 3 (tag `pa3-final`). | Murat Can Işık |
| **1.1** | 1 Dec 2026 | Header, 6 | Offline test count updated from 373 to 385 after the Delta change (PR #80). | Murat Can Işık |
| **1.2** | 3 Dec 2026 | Header, 6 | Offline test count back to 373, because PR #80 was reverted and the code is the PA3 version again. | Murat Can Işık |

---

## Contribution Table

| Document Section | Responsible Team Member(s) | Contribution |
| :--- | :--- | :--- |
| 1–7. Introduction to AI model comparison | Murat Can Işık | Written for Version 1.0 |
| 5. ADR-06 (Redis) | Arda Çelik (original evaluation); Murat Can Işık (summary) | Summarised from Design Document §4.1 |
| 5. ADR-07 (Fastify) | Ahmet Sefa Efendioğlu (original evaluation); Murat Can Işık (summary) | Summarised from Design Document §4.2 |
| 2. Constraint list (referenced); 5. – 6. measurements and finding RV-15 | Arda Çelik (source); Murat Can Işık (summary) | From Requirements §8, the Technical Analysis Report and the review findings |
| 8. Future Technology Trends | Yunus Emre Biçer (draft); Murat Can Işık (integration) | From `docs/_sections/dec5-yunus-future.md` |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Architectural Drivers](#2-architectural-drivers)
3. [Architectural Style and Rationale](#3-architectural-style-and-rationale)
4. [Architecture Views](#4-architecture-views)
   - 4.1 [System Component View](#41-system-component-view)
   - 4.2 [Components and Responsibilities](#42-components-and-responsibilities)
   - 4.3 [Trust Boundaries](#43-trust-boundaries)
   - 4.4 [Runtime Paths and Use Cases](#44-runtime-paths-and-use-cases)
   - 4.5 [Deployment View](#45-deployment-view)
5. [Design Decisions](#5-design-decisions)
6. [Quality Attributes, Decisions and Risks](#6-quality-attributes-decisions-and-risks)
7. [AI Model Comparison](#7-ai-model-comparison)
8. [Future Technology Trends and Development Directions](#8-future-technology-trends-and-development-directions)

---

## 1. Introduction

This document describes the **architecture** of the Campus Data Orchestrator: its style, the main components and boundaries, the decisions behind them and how they support the quality requirements. The **detailed design** (module internals, class diagrams, design patterns, function signatures and sequence diagrams) is in the Software Design Description, [`Design_Document.md`](Design_Document.md).

The document describes the system **as built** at the end of Project Assignment 3. Anything not implemented or not measured is stated as such.

---

## 2. Architectural Drivers

The high-level requirements are defined in [Requirements §4.1](Requirements_Document.md#41-requirement-hierarchy-hl_fr--dt_fr).

| Driver | Source | Architectural consequence |
| :--- | :--- | :--- |
| One standard interface to four campus data domains | HL_FR1 | Domains are exposed as MCP tools with strict schemas; each sits behind its own connector. |
| Tokens and personal data must not travel past the perimeter or reach the LLM | HL_FR2, HL_NFR3 | One gateway terminates identity; internal services receive trusted headers; the agent scrubs PII before any external call. |
| Campus sources can be slow or unavailable | HL_FR3, HL_NFR2 | Per-connector timeout, circuit breaker and stale-if-error fallback on a shared cache. |
| Simple questions should not cost an LLM call; compound ones need reasoning | HL_FR4, HL_NFR1 | Two runtime paths: a direct tool path and an agent path, chosen by a client-side router. |
| Students need a clear web interface | HL_FR5, HL_NFR4 | A responsive web client that shows loading, error, stale and simulated-data states. |
| Four developers working in parallel; tests must run offline | HL_NFR5, Project Plan §6 (R-9) | Module boundaries match ownership, a frozen API contract, and mock implementations behind interfaces. |
| No authorised access to real campus systems | Requirements A-1, risk R-1 | Connectors default to deterministic synthetic data, labelled as simulated. |

The requirement, design, technical, operational and legal constraints are listed in [Requirements §8](Requirements_Document.md#8-constraints). The ones that shape the architecture most are:

| Constraint | Architectural consequence |
| :--- | :--- |
| DC-02: tools are exposed with the Model Context Protocol | ADR-01 |
| DC-04, DC-05: one Redis instance; Docker Compose with 4 services on 3 networks | ADR-06; [Section 4.3](#43-trust-boundaries) |
| DC-06, LG-04: Gemini free tier; no personal data may be sent to it | ADR-02; PII scrubbing before every model call |
| DC-07: no official campus API | ADR-05 |
| RC-06, RC-07: the token ends at the gateway; identity comes only from its verified header | [Section 4.3](#43-trust-boundaries) |
| DC-12: no cash budget and 70 planned person-hours | Few services ([Section 3.2](#32-why-this-style-and-why-not-the-alternatives)) |

---

## 3. Architectural Style and Rationale

### 3.1 Selected style: layered, service-based (hybrid)

The system is **layered** in its logic and **service-based** in its deployment. Five logical layers are packaged into **three application services plus Redis**, each in its own container:

| Logical layer | Deployed as | Code |
| :--- | :--- | :--- |
| 1. Presentation | `web` | `apps/web` |
| 2. Perimeter (identity, rate limiting, proxying) | `api-gateway` | `apps/api-gateway` |
| 3. Orchestration (AI agent) | `mcp-server` (same process as layer 4) | `apps/mcp-server/src/agent` |
| 4. Tool server (MCP, validation, dispatch) | `mcp-server` | `apps/mcp-server` |
| 5. Data access (connectors, cache, resilience) | `mcp-server` (library) | `packages/connectors` |
| Shared state (cache, rate-limit counters) | `redis` | — |

Layering rules:

- A request passes the layers from top to bottom. The browser never calls the MCP server, and only the gateway accepts a student token.
- Lower layers do not depend on upper ones. `packages/connectors` does not import the MCP server; it registers handlers through a small structural type.
- Layers share only the types in `packages/shared` and the contracts in the API Contract.

### 3.2 Why this style, and why not the alternatives

| Alternative | What it would look like | Why it was not chosen |
| :--- | :--- | :--- |
| **Single monolith** | One web application with server routes that call the campus sources and the LLM directly | The token boundary and the LLM boundary would be conventions inside one process, not network boundaries. The MCP tool server could not be used by other MCP clients on its own. Four developers would work in one deployable. |
| **Fine-grained microservices** (for example one service per campus domain and a separate agent service) | Six or more services with their own deployment and network contracts | The four domains share the same behaviour (validate, cache, time out, fall back), which is simpler as one library. More services would add network hops and operational work that a four-person project with a 70 person-hour budget (risk R-6) cannot justify. |
| **Layered monorepo with a few services (selected)** | The table above | Gives real security boundaries where they matter (perimeter, internal network, outbound access) and keeps the rest in-process. |

### 3.3 Trade-offs accepted

- Each request crosses at least two network hops (web to gateway to MCP server).
- The agent, the tool server and the connectors fail and scale **together**, because they share one process. The agent could be split out later behind the same HTTP stream endpoint.
- The demo runs one instance of each service. Horizontal scaling (NFR-04) was **not** implemented or tested.

---

## 4. Architecture Views

### 4.1 System component view

```mermaid
flowchart TB
    browser(["Student / guest browser"])
    mcpclient(["Local MCP client"])

    subgraph system["Campus Data Orchestrator"]
        web["web (Next.js)<br/>dashboard, assistant, login<br/>intent router"]
        gateway["api-gateway (Fastify)<br/>JWT termination, rate limit, proxy"]
        subgraph mcp["mcp-server (Node.js)"]
            agent["AI agent<br/>orchestration, PII scrubbing"]
            tools["MCP tool server<br/>validation, dispatch"]
            conn["Connectors<br/>cache, timeout, circuit breaker"]
        end
        redis[("Redis")]
    end

    gemini["Google Gemini API"]
    sources["Campus data sources<br/>(synthetic in this project)"]

    browser -- "HTTP" --> web
    web -- "/api/v1/* rewrite" --> gateway
    gateway -- "JSON-RPC tools/call<br/>POST /mcp" --> tools
    gateway -- "agent stream (SSE)" --> agent
    mcpclient -- "MCP over stdio" --> tools
    agent -- "in-process dispatch" --> tools
    agent -- "HTTPS, scrubbed" --> gemini
    tools --> conn
    conn --> redis
    gateway -- "rate-limit counters" --> redis
    conn -.-> sources
```

The agent does **not** call the tools over the MCP protocol: it runs in the same process and calls the same `ToolDispatcher` that serves MCP and JSON-RPC requests, so validation and identity rules are identical on every path.

### 4.2 Components and responsibilities

| Component | Responsibility | Interfaces provided | Owner |
| :--- | :--- | :--- | :--- |
| `apps/web` | Dashboard, chat assistant, mock-SSO login, deterministic intent routing, error and stale states | Web pages; same-origin `/api/v1/*` rewrite | Yunus Emre Biçer |
| `apps/api-gateway` | The only public API: token verification and termination, rate limiting, tool-query proxy, chat stream proxy | `/api/v1/auth/*`, `/api/v1/query`, `/api/v1/chat/stream`, `/health` | Ahmet Sefa Efendioğlu |
| `apps/mcp-server` (tool server) | Tool registry, strict schema validation, identity check, MCP and JSON-RPC transports | `POST /mcp`, MCP stdio and SSE, `/health` | Murat Can Işık |
| `apps/mcp-server` (agent) | Multi-tool answering with an LLM, PII scrubbing, outbound log | `POST /internal/agent/stream` | Murat Can Işık |
| `packages/connectors` | Four domain connectors, TTL cache, stale-if-error, circuit breaker, mock data | Tool handlers registered on the dispatcher | Arda Çelik |
| `packages/shared` | Domain types, tool names, shared contracts | TypeScript types and constants | Murat Can Işık |
| `redis` | Tool cache and rate-limit counters | Redis protocol (internal only) | Arda Çelik, Ahmet Sefa Efendioğlu |

Module-level component and class diagrams are in the Software Design Description.

### 4.3 Trust boundaries

| Zone | Docker network | Members | What may cross into it |
| :--- | :--- | :--- | :--- |
| Public | `edge` | `web` (port 3002), `api-gateway` (port 3000) | Browser HTTP requests; the student JWT only in the `Authorization` header |
| Private | `internal` (`internal: true`) | `api-gateway`, `mcp-server`, `redis` | Gateway-verified identity headers; never the raw token. No host port for `mcp-server` or `redis` |
| Outbound | `egress` | `mcp-server` only | HTTPS to the Gemini API with PII-scrubbed content |

- **Identity:** the gateway removes client-supplied `X-Authenticated-*` headers and the raw token, then adds the verified headers. No tool accepts a student ID as an argument.
- **LLM boundary:** the user message and every tool result are scrubbed, and the final request is checked again; if anything sensitive remains, it is not sent.
- **Limit:** the local demo uses plain HTTP. The public TLS part of NFR-05 is **not** implemented and would be provided by the hosting environment or a reverse proxy.
- **Limit:** the internal services trust the identity headers. This is safe only while the `internal` network keeps them unreachable from outside.

### 4.4 Runtime paths and use cases

- **Direct path** (dashboard cards): web → gateway → tool server → connector → cache or source. No LLM is involved.
- **Agent path** (chat): web → gateway → agent → LLM and tools → streamed answer. The client-side router (FR-16) decides which path a typed question takes.

| Use case | Path | Main components | Sequence diagram |
| :--- | :--- | :--- | :--- |
| UC-01 View cafeteria menu | Direct | `web`, `api-gateway`, tool server, cafeteria connector, Redis | [SDD §3.2](Design_Document.md#32-uc-01--view-cafeteria-menu) |
| UC-02 View shuttle schedule | Direct | `web`, `api-gateway`, tool server, shuttle connector, Redis | [SDD §3.3](Design_Document.md#33-uc-02--view-shuttle-schedule) |
| UC-03 View library occupancy | Direct | `web`, `api-gateway`, tool server, library connector, Redis | [SDD §3.4](Design_Document.md#34-uc-03--view-library-occupancy) |
| UC-04 Combined question | Agent | `web`, `api-gateway`, agent, three tools, Gemini | [SDD §3.5](Design_Document.md#35-uc-04--ask-a-combined-course-shuttle-and-menu-question) |

### 4.5 Deployment view

The four containers, three networks, ports and the external Gemini API are shown in the UML deployment diagram in [Deployment Plan §1.1](assignment3/Deployment_Plan.md#11-service-topology--uml-deployment-diagram-d-02). The whole stack starts with Docker Compose (NFR-09). PostgreSQL, listed in NFR-09, is not part of the stack because FR-20 was not implemented.

---

## 5. Design Decisions

Each decision is recorded with its context, the alternatives, the choice and its consequences. The decisions were taken during Assignments 1–3; this record was written retrospectively on 1 December from the requirements, the API contract and the code, and the style comparison in Section 3.2 was written the same way.

| ID | Decision | Main requirements |
| :--- | :--- | :--- |
| ADR-01 | MCP as the tool interface | FR-01, FR-02 |
| ADR-02 | Gemini behind a provider interface | FR-13, FR-14 |
| ADR-03 | Same-origin rewrite instead of CORS | FR-07, NFR-05 |
| ADR-04 | Student token in `sessionStorage` | FR-15, NFR-05 |
| ADR-05 | Synthetic data behind a connector interface | FR-12, NFR-08 |
| ADR-06 | Redis for the shared cache | FR-09, FR-10, NFR-02 |
| ADR-07 | Fastify for the gateway | FR-07, FR-08, NFR-01 |
| ADR-08 | Deterministic intent router before the agent | FR-16, NFR-01 |

ADR-06 and ADR-07 were prototyped against an alternative. The prototypes, method and results are in the [Technical Analysis Report](Technical_Analysis_Report.md) (TAR-1, TAR-2).

### ADR-01 — MCP as the tool interface

- **Context:** four campus data domains must be usable by our web client, our agent and other AI clients.
- **Alternatives:** a custom REST API per domain; direct function calls inside the agent only.
- **Decision:** expose the domains as four Model Context Protocol tools over JSON-RPC 2.0 with strict schemas.
- **Rationale:** a standard way to discover and call tools, one place for validation, and reuse by other MCP clients.
- **Consequences:** the gateway has to translate its REST query into JSON-RPC. The gateway uses a JSON-RPC `POST /mcp` endpoint of our own, and the SDK transports offered are stdio and the legacy HTTP+SSE; the official Streamable HTTP transport is **not** implemented, so FR-02 is only partly met. Standard MCP clients can list the tools but reject our `tools/call` result because of its `json` content type; this is an open gap.

### ADR-02 — Gemini behind a provider interface

- **Context:** the agent needs an LLM with tool (function) calling, within a student budget. The Gemini API was already set as an assumption in Requirements v1.0 (A-3).
- **Alternatives:** other hosted model families or a locally hosted open model (see [Section 7](#7-ai-model-comparison)).
- **Decision:** call Gemini through its REST API with `fetch`, behind the `LlmProvider` interface. No SDK, no new package.
- **Consequences:** the model can be replaced without changing the orchestration, and tests run offline with a fake provider. Provider changes are our risk: during development older model names returned HTTP 404 for a new key, free-tier overload returned HTTP 503, and a model-specific `thoughtSignature` field had to be handled (`PR #35`). The model name is therefore configurable (`GEMINI_MODEL`).

### ADR-03 — Same-origin rewrite instead of CORS

- **Context:** the browser must reach the gateway from the web application.
- **Alternatives:** enable CORS on the gateway and call it directly from the browser.
- **Decision:** the browser calls `/api/v1/*` on the web application's own origin; the Next.js server rewrites these to the gateway.
- **Consequences:** no CORS configuration, and the gateway address stays out of browser code. The rewrite target is fixed when the web image is built, and the web service becomes part of the request path.

### ADR-04 — Student token in `sessionStorage`

- **Context:** the web client must keep the mock-SSO token between page loads (FR-15).
- **Alternatives:** `localStorage`; an `HttpOnly` cookie set by a server.
- **Decision:** keep it in `sessionStorage` and send it only in the `Authorization` header.
- **Consequences:** the token disappears when the tab closes and is never sent automatically, so there is no cross-site request forgery through cookies. It **is** readable by script, so a cross-site scripting flaw would expose it; the chat renders model output as React elements without `dangerouslySetInnerHTML`. A production system with real SSO should reconsider an `HttpOnly` cookie.

### ADR-05 — Synthetic data behind a connector interface

- **Context:** there is no authorised access to campus systems (risk R-1).
- **Alternatives:** scraping public pages; hard-coding data inside the tools.
- **Decision:** every domain has a connector with a `mock` or `live` mode; the default is deterministic synthetic data.
- **Consequences:** tests and demonstrations are reproducible and work offline. The `live` mode is only a placeholder that always fails, which is also used to demonstrate the fallback behaviour. Results carry `isSimulated` and the interface labels them as synthetic.

### ADR-06 — Redis for the shared cache

- **Context:** tool results need per-tool TTLs and a longer retention for stale fallback.
- **Alternatives:** an in-process `Map` in each server instance.
- **Decision:** Redis, behind the `CacheStore` interface; the in-memory store remains for tests and offline development.
- **Consequences:** the cache survives a server restart and can be shared between instances, at the cost of one more container and a network hop. A cache failure counts as a miss, so a Redis outage does not break tool calls. The measured extra cost on the cache-hit path is about 0.09 ms at p95. Parallel misses for the same key are not combined (open finding RV-11). Full evaluation: [TAR-1](Technical_Analysis_Report.md#3-tar-1-redis-vs-process-in-memory-map-tool-cache) and [SDD §4.1](Design_Document.md#41-redis-vs-process-in-memory-map).

### ADR-07 — Fastify for the gateway

- **Context:** every client request passes the gateway, which terminates tokens and limits rates.
- **Alternatives:** Express.
- **Decision:** Fastify, because of its lifecycle hooks, built-in schema support and socket-less test injection.
- **Consequences:** security steps run in a defined order before any route handler. Token verification, rate limiting and proxying are our own code on Fastify core, not ecosystem plugins, so the team maintains and tests them. The framework overhead was **not** compared by our own run. The chosen major version, Fastify 4, has been out of support since 30 June 2025 and `npm audit` reports advisories whose fix is Fastify 5 (open finding RV-15; migration planned after the demo). Full evaluation: [TAR-2](Technical_Analysis_Report.md#4-tar-2-fastify-vs-express-api-gateway) and [SDD §4.2](Design_Document.md#42-fastify-vs-express).

### ADR-08 — Deterministic intent router before the agent

- **Context:** most questions concern one domain and do not need an LLM.
- **Alternatives:** send every question to the agent.
- **Decision:** a rule-based Turkish and English router in the web client sends single-domain questions to the direct path and everything else to the agent.
- **Consequences:** simple questions are fast and use no LLM quota. Rules can miss unseen wording: on a held-out set of 40 queries the first version scored 82.5 %, below the 90 % target; after the fix (`PR #15`) the sets used pass, but that result is optimistic because the rules were adjusted to them.

---

## 6. Quality Attributes, Decisions and Risks

Quality characteristics follow ISO/IEC 25010. Risk IDs are those of [Project Plan §6](Project_Plan_Document.md#6-risk-management). Metric definitions and test cases are in [QA Plan §2](QA_Plan.md#2-quality-factors--metrics), and the measurements in the [Test Results Report](assignment3/Test_Results_Report.md).

| Quality attribute | Requirements | Decisions and mechanisms | Risks addressed | Evidence and status |
| :--- | :--- | :--- | :--- | :--- |
| **Performance efficiency** | NFR-01, NFR-02, FR-09, FR-16 | Redis TTL cache (ADR-06), direct path without an LLM (ADR-08), 800 ms upstream timeout | R-2, R-3 | Cached p95 **44.41 ms** (target < 250 ms) and hit ratio **99.4 %** (target ≥ 90 %) in a burst of 500 requests from 20 virtual students; not a soak test |
| **Reliability** | NFR-03, FR-10, FR-11 | Per-connector circuit breaker and timeout, stale-if-error with 3 × TTL retention, cache failure treated as a miss | R-1, R-2 | Isolation and stale fallback verified (TC-06, AT-03). With a hanging cafeteria source, the p95 of healthy tools rose by **1.4 %** (target ≤ 10 %) at the connector tier ([TAR-1](Technical_Analysis_Report.md#35-results)); **not measured** end to end |
| **Security and privacy** | NFR-05, FR-07, FR-08, FR-14 | Perimeter token termination, rate limiting, private network, PII scrubbing with a fail-closed check, identity never a tool argument | R-5 | TC-04, TC-07, TC-08 and AT-04 passed. Public **TLS not implemented** in the local demo. **Known vulnerable dependencies** in production, including the gateway framework ([RV-15](_sections/dec5-arda-review-prioritization.md#2-findings)); accepted only because nothing is publicly deployed |
| **Functional correctness of answers** | FR-13, FR-01 | Answers only from tool results, low temperature, strict schemas, one badge per executed tool | R-4 | AT-04 passed with the real provider. [FR-13 benchmark](assignment3/evidence/FR-13/README.md): **9 / 10** compound questions passed (target ≥ 8), agent level only; the question about "tomorrow" failed |
| **Compatibility and integration** | FR-01, FR-02 | MCP tool contracts (ADR-01), frozen API contract, shared types | R-8, R-9 | Four-service stack verified; `tools/call` from standard MCP clients is an open gap |
| **Maintainability and testability** | NFR-08, FR-12 | Interfaces with test doubles (`LlmProvider`, `CacheStore`, connectors), layered modules (ADR-05) | R-7, R-9 | 373 offline tests passed, 8 real-Redis tests skipped (same code as PA3, re-run on 3 December). The 70 % line coverage target was **not measured** |
| **Portability and deployability** | NFR-07, NFR-09 | Responsive web client, Docker Compose | R-9 | Four services start healthy; layout checked from 375 px |
| **Usability** | NFR-06, FR-18, FR-19 | Dashboard cards, visible stale, error and synthetic-data states | R-6 | One-click access checked; SUS study with 5 students **not conducted** |
| **Scalability** | NFR-04 | Shared state in Redis, no per-student state in services | R-6 | **Not evaluated** (no two-instance load test). The legacy SSE transport keeps sessions in memory, which would need sticky routing |

---

## 7. AI Model Comparison

**Method and limits:** this is a **qualitative** comparison. The team ran **no benchmark across models**; only Gemini was used and measured. Statements about other options are general characteristics, not measurements or current price quotes, and should be re-checked before a real decision. Gemini was fixed as an assumption in Requirements v1.0 (A-3); this section checks that the choice is reasonable for the project.

| Criterion | Google Gemini (used) | OpenAI GPT family | Anthropic Claude family | Locally hosted open model |
| :--- | :--- | :--- | :--- | :--- |
| **Cost for a student project** | A free tier was available and used | Usage-billed API; no free tier relied upon | Usage-billed API; no free tier relied upon | No per-call fee, but needs capable hardware |
| **Tool (function) calling** | Supported and used | Supported | Supported | Depends on the model and runtime; quality varies |
| **Latency** | Observed: about 0.7 s for a tool call (`PR #35`); 1.2 – 2.0 s per question at the agent endpoint in the FR-13 benchmark; first answer text after 13.5 s in the AT-04 browser run | Not measured | Not measured | Not measured; depends on hardware |
| **Data privacy** | Data leaves the university; free-tier terms may allow wider use of submitted content than paid terms | Data leaves the university; depends on the plan | Data leaves the university; depends on the plan | Data can stay on university hardware |
| **Integration effort** | Low: plain REST through `fetch` | Low: needs one more `LlmProvider` | Low: needs one more `LlmProvider` | Medium to high: model serving, memory and prompt tuning |
| **Operational risk seen or expected** | Seen: model names withdrawn for new keys, overload errors, quota limits (R-3) | Cost and quota | Cost and quota | Hardware availability and maintenance |

**Conclusion:** Gemini fits the project's constraints: a usable free tier and tool calling with little integration code. Its main drawbacks, availability and data leaving the university, are handled by a configurable model name, retries, the direct path for simple questions and PII scrubbing. For a real campus deployment with personal data, a paid agreement or a locally hosted model should be evaluated with a measured comparison on the AT-04 questions.

---

## 8. Future Technology Trends and Development Directions

These are **possible directions, not commitments**. None is implemented, scheduled or estimated; the project closes on 5 December 2026. Each is tied to an extension point that already exists.

| # | Trend | Existing extension point | What would change | Related |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Official campus data APIs** | One connector per domain with a `mock` / `live` switch | A real connector per authorised API; tools, gateway and web stay unchanged. "Synthetic" labels change only when data is really live | FR-03 – FR-06, FR-12, R-1 |
| 2 | **MCP as a common protocol for AI assistants** | stdio and HTTP transports with four schema-validated tools | Close the `tools/call` content-type gap and add gateway-issued identity for external clients | FR-01, FR-02 |
| 3 | **Model-agnostic and local LLMs** | The `LlmProvider` interface | Add a provider (for example a local open model) and compare quality and latency on AT-04; helps with data protection (KVKK) | FR-13, FR-14, NFR-05, R-3 |
| 4 | **Real single sign-on** (OIDC or SAML) | Only the gateway verifies identity | Replace mock SSO at the gateway; internal services keep receiving the same verified context | FR-07, FR-15, NFR-05 |
| 5 | **Mobile-first, installable web apps** | Responsive Next.js client | A web app manifest and offline caching of the last dashboard data, clearly marked as stale | NFR-07, FR-18, FR-19 |
| 6 | **Proactive, personalised assistants** | The agent already combines timetable and shuttle data | Opt-in notifications and preferences; needs a consent model and server-side storage | FR-06, FR-13, NFR-04 |
| 7 | **Continuous evaluation of LLM features** | Tool calls are logged; AT-04 gives a first evaluation set | Implement the audit log (FR-20) and run a fixed question set on every change | FR-20, NFR-08, R-4 |

The architecture keeps three boundaries stable: the **MCP tool contracts**, the **gateway identity boundary** and the **LLM provider interface**. Real campus APIs, a university identity provider and other language models can therefore be adopted locally. Changes that add state (notifications, preferences, audit logging) are larger, because the current services are deliberately stateless and consent and storage would have to be designed first.
