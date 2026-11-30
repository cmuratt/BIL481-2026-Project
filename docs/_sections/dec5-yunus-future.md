# Section: Future Technology Trends and Development Directions (SAD input)

| Field | Detail |
| :--- | :--- |
| **Author** | **Yunus Emre Biçer** (241101009) — `@YunusEmre113` |
| **Purpose** | Draft for the "future trends" part of the Software Architecture Document (5 December closure, Sprint 4); requested by the instructor's Piazza announcement on architecture and reporting |
| **Version / Date** | 1.0, 30 November 2026 |
| **Status** | Draft for the SAD owner (Murat) to integrate and edit |

> **Scope note:** These are **possible directions, not commitments**. None of them is implemented, scheduled or estimated; the project closes on 5 December 2026 (Project Plan v1.1, deviation D9). Each item names the trend, the extension point that already exists in the current architecture, and what would have to change, so the SAD can show that the design leaves room for it.

## Future trends and how the architecture can follow them

| # | Trend | Existing extension point | What would change | Related requirements |
|---|---|---|---|---|
| 1 | **Official campus data APIs.** Universities increasingly publish menus, transport and timetables through APIs instead of web pages. | Every domain sits behind one connector with a `mock` / `live` switch per domain (`*_CONNECTOR_MODE`); `live` is a placeholder today (`UnavailableLiveConnector`). | Write a real connector per domain against the authorized API; MCP tools, gateway and web client stay unchanged. Labels must switch from "synthetic" only when data is really live. | FR-03 – FR-06, FR-12, risk R-1 |
| 2 | **MCP as a common protocol for AI assistants.** More AI clients (desktop assistants, IDE agents) can call MCP servers directly. | The MCP server already offers stdio and HTTP transports and four schema-validated tools. | Close the FR-02 gap (`tools/call` result content type rejected by standard MCP clients), then the same tools can be used by other MCP clients with gateway-issued identity. | FR-01, FR-02 |
| 3 | **Model-agnostic and local LLMs.** Model choice changes quickly; smaller open models can run on university hardware, which also helps with data privacy (KVKK). | The agent talks to the model only through the `LlmProvider` interface (`GeminiProvider`, `FakeProvider` for tests). | Add another provider (for example a locally hosted open model) behind the same interface and compare answer quality and latency with the existing acceptance scenario AT-04. | FR-13, FR-14, NFR-05, risk R-3 |
| 4 | **Real single sign-on.** Campus services move to standard identity providers (OIDC / SAML). | The gateway is the only place that verifies identity and terminates the token; the web client only stores and forwards a JWT. | Replace mock-SSO with the university identity provider at the gateway; the MCP server and agent keep receiving the same verified student context. | FR-07, FR-15, NFR-05 |
| 5 | **Mobile-first and installable web apps.** Students mostly use phones on campus. | The Next.js client is already responsive (checked at 375 / 768 / 1440 / 1920 px, NFR-07). | Add a web app manifest and offline caching of the last dashboard data (Progressive Web App), clearly marked as stale when offline. | NFR-07, FR-18, FR-19 |
| 6 | **Proactive, personalized assistants.** Assistants move from answering questions to notifying users (for example "your shuttle leaves in 10 minutes"). | Course schedule and shuttle data are already combined by the agent for UC-04; per-student identity is available at the gateway. | Add opt-in notifications and saved preferences (route, dietary filters); this needs a consent model and server-side storage, which the current stateless design does not have. | FR-06, FR-13, NFR-04 |
| 7 | **Evaluation and observability for LLM features.** Teams treat LLM answers as something to test continuously, not once. | Agent tool calls are already logged; the AT-04 acceptance criteria give a first evaluation set. | Implement the planned PostgreSQL audit log (FR-20) and run a fixed set of compound questions on every change to track answer correctness, tool use and latency. | FR-20, NFR-01, NFR-08, risk R-4 |

## Suggested text for the SAD (short version)

The architecture keeps three boundaries stable — the MCP tool contracts, the gateway identity boundary and the LLM provider interface — so that the most likely technology changes can be adopted locally: real campus APIs replace mock connectors behind the connector interface, a university identity provider replaces mock-SSO at the gateway, and other or local language models replace Gemini behind `LlmProvider`. Changes that add state (notifications, preferences, audit logging) are larger, because the current services are deliberately stateless; they would need explicit consent and storage design first.
