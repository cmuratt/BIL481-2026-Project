# Section: MCP Server and AI Agent — Component, Class and Design Pattern Diagrams (SDD input)

| Field | Detail |
| :--- | :--- |
| **Component Lead & Author** | **Murat Can Işık** (241101013) — `@cmuratt` |
| **Purpose** | MCP server and agent UML for the Software Design Description (5 December closure, Sprint 4) |
| **Associated Paths** | `apps/mcp-server/src/`, `packages/shared/src/` |
| **Code basis** | `dev` @ `e300d07` (identical `apps/mcp-server` and `packages/shared` code to the Assignment 3 release, tag `pa3-final`) |
| **Related requirements** | FR-01 (MCP tools, schema validation), FR-02 (transports), FR-06 (personal timetable), FR-13 (agent), FR-14 (PII scrubbing), FR-17 (agent stream and tool badges), NFR-05 (security), NFR-08 (offline tests) |
| **Version / Date** | 1.0, 1 December 2026 |

> **Integration note:** Section 1 belongs to the SDD component view of the middleware and agent tiers, Section 2 to its class view, Section 3 (`D-01`) to the consolidated "Design Patterns" section. All names come from the code. Classes are drawn as classes; functional TypeScript modules are drawn as class-like blocks with the `<<module>>` stereotype. The connector tier (`packages/connectors`) is only shown as an external dependency.

---

## 1. Component diagram — middleware and agent tiers

```mermaid
flowchart TB
    gateway["API Gateway (Fastify)"]
    local["Local MCP client<br/>(MCP Inspector, desktop assistant)"]

    subgraph mcp["apps/mcp-server (Docker service: mcp-server)"]
        direction TB
        subgraph entry["Entry points (index.ts, server.ts)"]
            http["POST /mcp<br/>direct JSON-RPC"]
            sdk["MCP SDK Server<br/>stdio · SSE (/mcp, /mcp/messages)"]
            stream["POST /internal/agent/stream<br/>createAgentStreamHandler"]
            health["GET /health"]
        end
        wire["wire/jsonRpc<br/>buildToolCallOutcome"]
        subgraph core["Tool core"]
            dispatcher["ToolDispatcher"]
            registry["registry/toolDefinitions<br/>TOOL_DEFINITIONS, Zod schemas"]
        end
        subgraph agent["AI agent (src/agent)"]
            orch["AgentOrchestrator"]
            pii["piiScrubber"]
            provider["LlmProvider<br/>(GeminiProvider)"]
            log["OutboundLog"]
        end
    end

    connectors["packages/connectors<br/>ConnectorRuntime"]
    shared["packages/shared<br/>(TOOL_NAMES, AuthContext)"]
    redis[("Redis")]
    gemini["Google Gemini API<br/>(external)"]

    gateway -- "tools/call" --> http
    gateway -- "message + identity headers" --> stream
    local -- "MCP" --> sdk
    http --> wire
    sdk --> wire
    http --> dispatcher
    sdk --> dispatcher
    stream --> orch
    orch -- "in-process dispatch" --> dispatcher
    orch --> pii
    orch --> provider
    orch --> log
    dispatcher -- "registered handlers" --> connectors
    dispatcher --> registry
    connectors --> redis
    provider -- "HTTPS (egress network)" --> gemini
    registry --> shared
    dispatcher --> shared
```

**Provided and required interfaces**

| Component | Provides | Requires | Requirements |
|---|---|---|---|
| `POST /mcp` (`startHttpServer`) | JSON-RPC 2.0 `tools/list`, `tools/call` (API Contract v1.1 §4) | `X-Authenticated-Student-Id`, `X-Authenticated-User-Role` from the gateway | FR-01, FR-02, FR-06 |
| MCP SDK `Server` (`createCampusMcpServer`) | MCP over `stdio` and SSE | `@modelcontextprotocol/sdk` | FR-01, FR-02 |
| `POST /internal/agent/stream` | SSE events `tool`, `token`, `done`, `error` (API Contract v1.1 §3.3) | Body `{"message"}`, identity headers, a configured `LlmProvider` (otherwise HTTP 503) | FR-13, FR-17 |
| `ToolDispatcher` | `registerHandler`, `dispatch(name, args, auth)` | `TOOL_DEFINITIONS`, handlers from `registerConnectorHandlers` | FR-01, FR-06 |
| `AgentOrchestrator` | `run()` event stream, `executePlan()` | `ToolDispatcher`, `LlmProvider`, optional `OutboundLog` | FR-13, FR-14 |

**Design notes**

- All three entry points execute tools through the same `ToolDispatcher`, so schema validation and the identity check cannot be skipped by choosing another path.
- Identity travels only in `AuthContext`, built from gateway headers. It is never a tool argument. Requests over the SDK transports carry no identity and run as `GUEST`.
- The service is internal: it sends no CORS headers, and in Compose it is the only service on the `egress` network that can reach the Gemini API.

---

## 2. Class diagrams

### 2.1 Entry points, tool registry and dispatcher (`FR-01`, `FR-02`, `FR-06`)

```mermaid
classDiagram
    direction TB

    class index {
        <<module>>
        +startHttpServer(port, host, dispatcher, options) Promise~Server~
        +startStdioServer(dispatcher, options) Promise~void~
    }

    class server {
        <<module>>
        +createCampusMcpServer(dispatcher, options)
    }

    class jsonRpc {
        <<module · wire>>
        +buildToolCallOutcome(result) ToolCallOutcome
        +jsonRpcResult(id, result)
        +jsonRpcError(id, error)
    }

    class ToolDispatcher {
        -handlers: Map
        +registerHandler(name, handler) void
        +hasHandler(name) boolean
        +dispatch(name, args, auth) Promise~DispatcherResult~
    }

    class DispatcherResult {
        <<interface>>
        +isError: boolean
        +code: number or string
        +message: string
        +content: unknown
        +isStale: boolean
        +timestamp: string
    }

    class AuthenticationRequiredError {
        +statusCode: number = 401
    }

    class toolDefinitions {
        <<module · registry>>
        +TOOL_DEFINITIONS: ToolDefinition[]
        +TOOL_ZOD_SCHEMAS: Record
        +validateToolArguments(toolName, args)
    }

    class ToolDefinition {
        <<interface>>
        +name: ToolName
        +description: string
        +inputSchema: object
    }

    class AuthContext {
        <<interface · packages/shared>>
        +studentId: string
        +role: UserRole
    }

    class TOOL_NAMES {
        <<constant · packages/shared>>
        CAFETERIA_MENU
        SHUTTLE_SCHEDULE
        LIBRARY_OCCUPANCY
        COURSE_SCHEDULE
    }

    index ..> server : creates MCP server
    index ..> ToolDispatcher : POST /mcp
    server ..> ToolDispatcher : tools/call
    index ..> jsonRpc
    server ..> jsonRpc
    ToolDispatcher ..> toolDefinitions : looks up and validates
    ToolDispatcher ..> DispatcherResult : returns
    ToolDispatcher ..> AuthenticationRequiredError : throws
    ToolDispatcher ..> AuthContext
    toolDefinitions *-- ToolDefinition
    ToolDefinition ..> TOOL_NAMES
```

`createCampusMcpServer` builds a `ConnectorRuntime` and calls `registerConnectorHandlers(dispatcher, runtime)`; `ToolDispatcher` satisfies the connector tier's `HandlerRegistry` type, so `packages/connectors` does not depend on this app. `dispatch` checks, in order: known tool, identity for `get_course_schedule`, strict Zod validation, registered handler.

### 2.2 Agent orchestration (`FR-13`, `FR-14`, `FR-17`, `NFR-05`)

```mermaid
classDiagram
    direction TB

    class agentStreamHandler {
        <<module>>
        +createAgentStreamHandler(options) AgentStreamHandler
        +formatSseFrame(event) string
    }

    class IAgentOrchestrator {
        <<interface>>
        +executePlan(query, auth) Promise~AgentSynthesisResult~
    }

    class AgentOrchestrator {
        -dispatcher: ToolDispatcher
        -provider: LlmProvider
        -outboundLog: OutboundLog
        -maxRounds: number
        +run(query, auth, options) AsyncGenerator~AgentEvent~
        +executePlan(query, auth) Promise~AgentSynthesisResult~
        -executeCall(call, auth, pii, declaredNames, invoked, round)
    }

    class AgentEvent {
        <<union>>
        tool
        token
        done
        error
    }

    class piiScrubber {
        <<module>>
        +scrubPii(text, context) string
        +scrubDeep(value, context)
        +detectPii(text, context) string[]
        +assertNoPii(request, context) void
    }

    class PiiLeakError {
        +kinds: string[]
    }

    class LlmProvider {
        <<interface>>
        +name: string
        +isFake: boolean
        +generate(request, signal) Promise~LlmResponse~
    }

    class LlmRequest {
        <<interface>>
        +systemInstruction: string
        +turns: LlmTurn[]
        +tools: LlmToolDeclaration[]
    }

    class LlmResponse {
        <<interface>>
        +functionCalls: LlmFunctionCall[]
        +text: string
    }

    class ToolDispatcher
    class OutboundLog {
        <<interface>>
    }

    agentStreamHandler ..> AgentOrchestrator : creates when a provider exists
    IAgentOrchestrator <|.. AgentOrchestrator
    AgentOrchestrator --> ToolDispatcher
    AgentOrchestrator --> LlmProvider
    AgentOrchestrator --> OutboundLog
    AgentOrchestrator ..> piiScrubber : scrub and fail-closed check
    piiScrubber ..> PiiLeakError : throws
    AgentOrchestrator ..> AgentEvent : yields
    LlmProvider ..> LlmRequest
    LlmProvider ..> LlmResponse
```

One run has at most `maxRounds` provider rounds (default 4; the last one offers no tools). Each tool is executed at most once per run, identity-like arguments are removed before dispatch, and every provider request is checked with `assertNoPii` before it is sent. A failed check or provider error ends the stream with a single safe `error` event.

---

## 3. Design Patterns (`D-01`)

| Pattern | Module | Classes / Modules | File Path(s) | Related FR / NFR |
|---|---|---|---|---|
| **Strategy** (interchangeable LLM provider) | `apps/mcp-server` | `LlmProvider` (strategy), `GeminiProvider`, `FakeProvider` (concrete strategies), `AgentOrchestrator` (context), `createGeminiProviderFromEnv` (selection) | `src/agent/{LlmProvider,GeminiProvider,FakeProvider,AgentOrchestrator}.ts` | FR-13, FR-14, NFR-08 |
| **Composite** (several log sinks behind one) | `apps/mcp-server` | `OutboundLog` (component), `ConsoleOutboundLog`, `FileOutboundLog`, `MemoryOutboundLog` (leaves), `CompositeOutboundLog` (composite) | `src/agent/outboundLog.ts` | FR-14, NFR-05 |
| **Registry + Dispatcher** | `apps/mcp-server` | `TOOL_DEFINITIONS`, `TOOL_ZOD_SCHEMAS` (declarations), `ToolDispatcher` (handler registry and single dispatch point) | `src/registry/toolDefinitions.ts`, `src/dispatcher/ToolDispatcher.ts` | FR-01, FR-06 |

Paths are relative to `apps/mcp-server/`. Registry + Dispatcher is a common architectural pattern, not one of the Gang of Four patterns.

### 3.1 Strategy — interchangeable LLM provider

**Rationale:** `AgentOrchestrator` only knows the `LlmProvider` interface. The real strategy, `GeminiProvider`, is chosen from the environment; without `GEMINI_API_KEY` no provider is created and the endpoint answers 503. `FakeProvider` is injected explicitly by tests, which lets the agent loop run offline (NFR-08). It reports `isFake = true` and is never used as acceptance evidence.

```mermaid
classDiagram
    direction TB
    class AgentOrchestrator {
        <<context>>
        -provider: LlmProvider
        +run(query, auth, options) AsyncGenerator~AgentEvent~
    }
    class LlmProvider {
        <<interface · Strategy>>
        +name: string
        +isFake: boolean
        +generate(request, signal) Promise~LlmResponse~
    }
    class GeminiProvider {
        <<ConcreteStrategy>>
        +name = gemini
        +isFake = false
        +generate(request, signal) Promise~LlmResponse~
    }
    class FakeProvider {
        <<ConcreteStrategy · tests>>
        +name = fake
        +isFake = true
        +generate(request) Promise~LlmResponse~
    }
    AgentOrchestrator o--> LlmProvider
    LlmProvider <|.. GeminiProvider
    LlmProvider <|.. FakeProvider
```

```mermaid
sequenceDiagram
    participant H as agentStreamHandler
    participant O as AgentOrchestrator
    participant P as LlmProvider (GeminiProvider)
    participant D as ToolDispatcher
    participant G as Gemini API

    H->>O: run(message, auth)
    O->>P: generate(request with tools)
    P->>G: generateContent (HTTPS)
    G-->>P: function calls
    P-->>O: LlmResponse.functionCalls
    loop each requested tool
        O->>D: dispatch(name, args, auth)
        D-->>O: DispatcherResult
        O-->>H: event tool
    end
    O->>P: generate(request with tool results)
    P->>G: generateContent
    G-->>P: text
    P-->>O: LlmResponse.text
    O-->>H: token events, then done
```

### 3.2 Composite — agent outbound log

**Rationale:** Every provider request and every executed tool call must be recordable as evidence (AC-04.5, AC-04.7). The orchestrator writes to one `OutboundLog`. When `AGENT_OUTBOUND_LOG_FILE` is set, `createOutboundLogFromEnv` returns a `CompositeOutboundLog` that fans each entry out to the console and the file; otherwise it returns the console sink alone. The orchestrator cannot tell the difference.

```mermaid
classDiagram
    direction TB
    class OutboundLog {
        <<interface · Component>>
        +record(entry) void
        +recordToolCall(entry) void
    }
    class ConsoleOutboundLog {
        <<Leaf>>
    }
    class FileOutboundLog {
        <<Leaf>>
        -filePath: string
    }
    class MemoryOutboundLog {
        <<Leaf · tests>>
        +entries: OutboundLogEntry[]
        +toolCalls: ToolCallLogEntry[]
    }
    class CompositeOutboundLog {
        <<Composite>>
        -sinks: OutboundLog[]
        +record(entry) void
        +recordToolCall(entry) void
    }
    OutboundLog <|.. ConsoleOutboundLog
    OutboundLog <|.. FileOutboundLog
    OutboundLog <|.. MemoryOutboundLog
    OutboundLog <|.. CompositeOutboundLog
    CompositeOutboundLog o--> "1..*" OutboundLog : sinks
```

```mermaid
sequenceDiagram
    participant O as AgentOrchestrator
    participant C as CompositeOutboundLog
    participant S as ConsoleOutboundLog
    participant F as FileOutboundLog

    O->>C: record(provider request)
    C->>S: record(entry)
    C->>F: record(entry)
    O->>C: recordToolCall(executed tool)
    C->>S: recordToolCall(entry)
    C->>F: recordToolCall(entry)
```

### 3.3 Registry + Dispatcher — MCP tools

**Rationale:** The four tools are declared once in `TOOL_DEFINITIONS` and `TOOL_ZOD_SCHEMAS`; their implementations are attached at start-up with `registerHandler`. Every caller uses `dispatch`, so validation and identity rules live in one place, and a handler can be replaced (connector runtime, test mocks) without touching the transports.

```mermaid
classDiagram
    direction TB
    class ToolDispatcher {
        <<Registry and Dispatcher>>
        -handlers: Map
        +registerHandler(name, handler) void
        +dispatch(name, args, auth) Promise~DispatcherResult~
    }
    class ToolHandler {
        <<function type>>
        +call(args, auth) Promise
    }
    class toolDefinitions {
        <<declarations>>
        +TOOL_DEFINITIONS
        +TOOL_ZOD_SCHEMAS
        +validateToolArguments(toolName, args)
    }
    class registerConnectorHandlers {
        <<packages/connectors>>
    }
    class Callers {
        <<POST /mcp · SDK Server · AgentOrchestrator>>
    }
    Callers ..> ToolDispatcher : dispatch
    ToolDispatcher o--> "0..4" ToolHandler : by tool name
    ToolDispatcher ..> toolDefinitions
    registerConnectorHandlers ..> ToolDispatcher : registerHandler
```

```mermaid
sequenceDiagram
    participant C as Caller
    participant D as ToolDispatcher
    participant R as toolDefinitions
    participant H as ToolHandler (connector)

    C->>D: dispatch(name, args, auth)
    D->>R: find tool by name
    alt unknown tool
        D-->>C: error -32601
    else timetable without identity
        D-->>C: throws AuthenticationRequiredError
    else known tool
        D->>R: validateToolArguments(name, args)
        alt invalid arguments
            D-->>C: error -32602
        else valid
            D->>H: handler(data, auth)
            H-->>D: result
            D-->>C: DispatcherResult
        end
    end
```

---

## 4. Contribution

| Document Section | Responsible Team Member(s) | Contribution |
|---|---|---|
| 1–3 | Murat Can Işık | Component, class, design pattern and sequence diagrams of `apps/mcp-server` and the shared types it uses |
