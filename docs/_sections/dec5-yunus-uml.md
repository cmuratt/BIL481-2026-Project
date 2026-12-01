# Section: Web Client — Component, Class and Design Pattern Diagrams (SDD input)

| Field | Detail |
| :--- | :--- |
| **Component Lead & Author** | **Yunus Emre Biçer** (241101009) — `@YunusEmre113` |
| **Purpose** | Web client UML for the Software Design Description (5 December closure, Sprint 4) |
| **Associated Paths** | `apps/web/src/` (Next.js App Router client), `apps/web/next.config.ts` |
| **Code basis** | `dev` @ `4aede2e` (identical web code to the Assignment 3 release on `main`, PR #61) |
| **Related requirements** | FR-15 (login/session), FR-16 (intent router), FR-17 (SSE chat, tool badges), FR-18 (dashboard), FR-19 (client errors and timeouts), NFR-07 (responsive) |
| **Version / Date** | 1.2, 1 December 2026 (1.0: component and class diagrams; 1.1: Section 3, design pattern `D-01`; 1.2: card-to-chat hand-over of the Delta change `D-06` in the component diagram) |

> **Integration note:** This file is Yunus's UML handoff to the SDD owner (Murat). Section 1 belongs to the SDD component view of the presentation tier; Section 2 to its class view; Section 3 to its "Design Patterns" section. All names come from the code; nothing here is planned-only. The web client is written mostly as **functional TypeScript modules and React function components**, not classes. In the class diagrams a module, hook or component is drawn as a class with a stereotype (`<<module>>`, `<<hook>>`, `<<component>>`); `SseParser` is the only real class.

---

## 1. Component diagram — presentation tier

```mermaid
flowchart TB
    user(["Student / guest<br/>(browser)"])

    subgraph web["apps/web — Next.js App Router (Docker service: web)"]
        direction TB
        subgraph pages["Pages (src/app)"]
            home["/ HomePage"]
            login["/giris LoginPage"]
            assistant["/asistan AssistantPage"]
            health["/healthz GET"]
        end
        subgraph shell["Layout (RootLayout)"]
            sessionP["SessionProvider<br/>(useSession)"]
            header["SiteHeader"]
            banner["FixtureBanner"]
        end
        subgraph ui["UI components (src/components)"]
            dash["Dashboard"]
            qbox["QueryBox"]
            cards["MenuCard · ShuttleCard · LibraryCard<br/>(DataCard, CardParts)"]
            loginF["LoginForm"]
            aview["AssistantView"]
            chatv["ChatView · ChatTurnView · AnswerText"]
        end
        subgraph lib["Client libraries (src/lib, src/router)"]
            router["router/routeStudentQuery<br/>«FR-16»"]
            gw["lib/gateway<br/>GatewayClient"]
            hook["lib/useToolQuery"]
            auth["lib/auth<br/>AuthClient, sessionStore"]
            chat["lib/chat<br/>ChatStreamClient, SseParser,<br/>pendingMessage, cardQuestions"]
            fixtures["Fixture transports<br/>(NEXT_PUBLIC_WEB_DATA_SOURCE=fixtures)"]
        end
        rewrite[["next.config.ts rewrite<br/>/api/v1/* → GATEWAY_URL"]]
    end

    storage[("sessionStorage<br/>campus.session,<br/>campus.pendingChatMessage")]
    shared["packages/shared<br/>(domain types, TOOL_NAMES)"]
    gateway["API Gateway (Fastify)<br/>POST /api/v1/query<br/>POST /api/v1/chat/stream<br/>POST /api/v1/auth/mock-login<br/>GET /api/v1/auth/me"]

    user --> pages
    home --> dash
    login --> loginF
    assistant --> aview
    dash --> qbox
    dash --> cards
    qbox --> router
    qbox -. "writes agent question" .-> storage
    cards -. "Asistana sor: writes card question (FR-18, D-06)" .-> storage
    chatv -. "reads and clears it" .-> storage
    cards --> hook --> gw
    aview --> chatv --> chat
    loginF --> sessionP
    header --> sessionP
    aview --> sessionP
    sessionP --> auth
    auth --> storage
    gw --> rewrite
    chat --> rewrite
    auth --> rewrite
    gw -.-> fixtures
    chat -.-> fixtures
    auth -.-> fixtures
    rewrite --> gateway
    router --> shared
    gw --> shared
```

**Provided and required interfaces**

| Component | Provides | Requires | Requirements |
|---|---|---|---|
| `router/routeStudentQuery` | `routeStudentQuery(query): StudentQueryRoute` — `DIRECT_WIDGET` or `LLM_AGENT` | `TOOL_NAMES` from `packages/shared` | FR-16 |
| `lib/gateway` | `GatewayClient.query(toolName, parameters, options)` | `POST /api/v1/query` (API Contract v1.1 §3.2) through the rewrite; domain types from `packages/shared` | FR-18, FR-19 |
| `lib/useToolQuery` | `useToolQuery(client, toolName, parameters)` → `{ state, refresh }` | `GatewayClient` | FR-18, FR-19 |
| `lib/auth` + `SessionProvider` | `useSession()` → `state`, `login`, `logout`, `reportUnauthorized` | `POST /api/v1/auth/mock-login`, `GET /api/v1/auth/me` (§3.1); `sessionStorage` | FR-15 |
| `lib/chat` | `ChatStreamClient.send(message, options)` → `ChatTurnState` updates | `POST /api/v1/chat/stream` (§3.3), SSE events `tool`, `token`, `done`, `error` | FR-17, FR-19 |
| `next.config.ts` rewrite | Same-origin `/api/v1/*` for the browser | `GATEWAY_URL` at build time | API Contract v1.1 §1 "Browser origin" |
| Fixture transports | Offline stand-ins with the `fetch` signature; failure scenarios via URL parameters | `NEXT_PUBLIC_WEB_DATA_SOURCE=fixtures`; `FixtureBanner` must be visible | NFR-08 |

**Design notes**

- The browser only talks to the web app's own origin. Next.js rewrites `/api/v1/*` to the gateway, so the gateway address is never exposed and the gateway needs no CORS (API Contract v1.1 §1).
- `DIRECT_WIDGET` skips the LLM agent, **not** the gateway: cards still call `POST /api/v1/query` through the gateway perimeter.
- Every client takes a `transport` with the `fetch` signature. The real app passes `fetch`; tests and fixture mode pass a fake. The parsing and error handling code is the same in both modes.
- The JWT lives only in `sessionStorage` for the current tab (contract v1.1 §1 "Browser token storage") and is sent only to the chat stream and, when needed, to `get_course_schedule`.

---

## 2. Class diagrams

### 2.1 Direct path: router, gateway client and cards (UC-01 – UC-03)

```mermaid
classDiagram
    direction TB

    class routeStudentQuery {
        <<module>>
        +routeStudentQuery(query: string) StudentQueryRoute
        +normalizeStudentQuery(query: string) string
    }
    class DirectWidgetRoute {
        <<interface>>
        +route: "DIRECT_WIDGET"
        +intent: DirectIntent
        +toolName: DirectToolName
        +normalizedQuery: string
    }
    class AgentRoute {
        <<interface>>
        +route: "LLM_AGENT"
        +reason: AgentRoutingReason
        +normalizedQuery: string
    }
    routeStudentQuery ..> DirectWidgetRoute : returns
    routeStudentQuery ..> AgentRoute : returns

    class GatewayClient {
        <<interface>>
        +query(toolName: T, parameters: ToolParams, options?: QueryOptions) Promise~QueryResult~
    }
    class GatewayClientOptions {
        <<interface>>
        +transport: Transport
        +baseUrl?: string
        +timeoutMs?: number
    }
    class QueryOptions {
        <<interface>>
        +token?: string
        +signal?: AbortSignal
    }
    class QueryResult {
        <<union type>>
        +ok: boolean
        +data: ToolData  (when ok)
        +meta: ResponseMeta  (when ok)
        +code: QueryErrorCode  (when not ok)
        +message: string  (when not ok)
        +status?: number
        +retryAfterSeconds?: number
    }
    class ResponseMeta {
        <<interface>>
        +isSimulated: boolean
        +isStale: boolean
        +source: DataSource
        +timestamp: string
        +durationMs?: number
    }
    class gatewayFactory {
        <<module lib/gateway>>
        +createGatewayClient(options: GatewayClientOptions) GatewayClient
        +createAppGatewayClient() GatewayClient
        +createFixtureTransport(options) Transport
        +getDataSourceMode() DataSourceMode
    }
    gatewayFactory ..> GatewayClientOptions : uses
    gatewayFactory ..> GatewayClient : creates
    GatewayClient ..> QueryOptions : uses
    GatewayClient ..> QueryResult : returns
    QueryResult *-- ResponseMeta

    class useToolQuery {
        <<hook>>
        +useToolQuery(client: GatewayClient, toolName: T, parameters: ToolParams) state, refresh
    }
    useToolQuery --> GatewayClient : calls

    class Dashboard {
        <<component>>
        -client: GatewayClient
        -highlighted: DirectIntent
        -handleDirectIntent(intent: DirectIntent) void
    }
    class QueryBox {
        <<component>>
        +onDirectIntent?: (intent: DirectIntent) void
    }
    class MenuCard {
        <<component>>
        +client: GatewayClient
        +highlighted: boolean
    }
    class ShuttleCard {
        <<component>>
        +client: GatewayClient
        +highlighted: boolean
    }
    class LibraryCard {
        <<component>>
        +client: GatewayClient
        +highlighted: boolean
    }
    class DataCard {
        <<component>>
        +id: string
        +title: string
        +description: string
        +highlighted?: boolean
        +badges?: ReactNode
        +children: ReactNode
    }
    Dashboard *-- QueryBox
    Dashboard *-- MenuCard
    Dashboard *-- ShuttleCard
    Dashboard *-- LibraryCard
    Dashboard ..> gatewayFactory : createAppGatewayClient()
    QueryBox ..> routeStudentQuery : calls
    MenuCard ..> useToolQuery : get_cafeteria_menu
    ShuttleCard ..> useToolQuery : get_shuttle_schedule
    LibraryCard ..> useToolQuery : get_library_occupancy
    MenuCard *-- DataCard
    ShuttleCard *-- DataCard
    LibraryCard *-- DataCard
```

**Notes:** `routeStudentQuery` is a pure function (FR-16); empty, compound, personal, ambiguous and unmatched questions all go to `LLM_AGENT`. `GatewayClient.query` returns expected failures as values (`ok: false`) instead of throwing, and refuses identity-like parameters (`studentId`, `student_id`, `userId`) because identity comes only from the gateway-verified JWT. `useToolQuery` cancels an outdated request with an `AbortController`, so a slow answer for an old route or floor never overwrites a newer one. The cards render `isSimulated`, `isStale` and `source` from `ResponseMeta` (FR-12 labels, FR-19 states).

### 2.2 Conversational path: chat stream client (UC-04)

```mermaid
classDiagram
    direction TB

    class ChatStreamClient {
        <<interface>>
        +send(message: string, options: SendChatOptions) Promise~ChatTurnState~
    }
    class SendChatOptions {
        <<interface>>
        +token: string
        +signal?: AbortSignal
        +onUpdate?: (state: ChatTurnState) void
    }
    class ChatStreamClientOptions {
        <<interface>>
        +transport: ChatTransport
        +baseUrl?: string
        +processingNoticeMs?: number = 5000
        +idleTimeoutMs?: number = 20000
    }
    class chatFactory {
        <<module lib/chat>>
        +createChatStreamClient(options: ChatStreamClientOptions) ChatStreamClient
        +createAppChatClient() ChatStreamClient
        +createFakeChatTransport(options) ChatTransport
    }
    chatFactory ..> ChatStreamClientOptions : uses
    chatFactory ..> ChatStreamClient : creates
    ChatStreamClient ..> SendChatOptions : uses

    class SseParser {
        -buffer: string
        -eventName: string
        -dataLines: string[]
        -pendingCarriageReturn: boolean
        +push(text: string) SseMessage[]
        +end() void
        -processLine(line: string) SseMessage
    }
    class SseMessage {
        <<interface>>
        +event: string
        +data: string
    }
    class chatEvents {
        <<module>>
        +parseChatFrame(message: SseMessage) ParsedFrame
    }
    class ChatEvent {
        <<union type>>
        ToolEvent: toolName, status, durationMs
        TokenEvent: text
        DoneEvent: answer, toolsInvoked, isComplete
        ErrorEvent: code, message
    }
    ChatStreamClient ..> SseParser : reads stream with
    SseParser ..> SseMessage : produces
    chatEvents ..> SseMessage : validates
    chatEvents ..> ChatEvent : produces

    class chatTurn {
        <<module>>
        +initialChatTurn() ChatTurnState
        +applyChatEvent(state: ChatTurnState, event: ChatEvent) ChatTurnState
        +failChatTurn(state: ChatTurnState, error: ChatError) ChatTurnState
    }
    class ChatTurnState {
        <<interface>>
        +phase: connecting | streaming | done | error
        +text: string
        +tools: ToolBadge[]
        +toolsInvoked: string[]
        +isComplete: boolean
        +slow: boolean
        +error: ChatError
    }
    class ToolBadge {
        <<interface>>
        +toolName: string
        +status: ToolStatus
        +durationMs: number
    }
    class ChatError {
        <<interface>>
        +code: ChatErrorCode
        +message: string
        +status?: number
        +retryAfterSeconds?: number
    }
    chatTurn ..> ChatEvent : applies
    chatTurn ..> ChatTurnState : returns
    ChatTurnState *-- ToolBadge
    ChatTurnState o-- ChatError
    ChatStreamClient ..> chatTurn : updates state with

    class conversation {
        <<module>>
        +MAX_TURNS = 20
        +conversationReducer(turns, action: ConversationAction) ConversationTurn[]
        +isTurnOpen(turn) boolean
    }
    class ConversationTurn {
        <<interface>>
        +id: string
        +question: string
        +answer: ChatTurnState
    }
    conversation ..> ConversationTurn : manages
    ConversationTurn *-- ChatTurnState

    class AssistantView {
        <<component>>
    }
    class ChatView {
        <<component>>
        +token: string
        +userName: string
        +onUnauthorized: () void
    }
    class ChatTurnView {
        <<component>>
        +turn: ConversationTurn
        +onRetry: () void
    }
    class AnswerText {
        <<component>>
        +text: string
    }
    AssistantView *-- ChatView : when authenticated
    ChatView ..> chatFactory : createAppChatClient()
    ChatView ..> conversation : useReducer
    ChatView *-- ChatTurnView
    ChatTurnView *-- AnswerText
```

**Notes:** The stream client sends `{ message }` with the student's JWT and makes no request without a token (chat always needs login, API Contract v1.1 §1). It reads the `text/event-stream` body with `fetch` and `SseParser`, turns each frame into a contract event with `parseChatFrame`, and applies it with the pure reducer `applyChatEvent`. After `done` or an error the turn is closed, so a misbehaving stream cannot append text or send a second `done`. `slow` becomes true when no answer text arrives within 5 s; the request is cancelled after 20 s without any data (FR-19). The client never reconnects or resends on its own, because re-running a half-finished tool chain is prohibited (contract §3.3); `ChatTurnView` offers an explicit retry. One `ToolBadge` is shown per `tool` event (FR-17).

### 2.3 Session and mock-SSO login (FR-15)

```mermaid
classDiagram
    direction TB

    class AuthClient {
        <<interface>>
        +login(user: SessionUser) Promise~LoginResult~
        +verify(token: string) Promise~VerifyResult~
    }
    class authFactory {
        <<module lib/auth>>
        +createAuthClient(options) AuthClient
        +createAppAuthClient() AuthClient
        +createFixtureAuthTransport() AuthTransport
    }
    authFactory ..> AuthClient : creates

    class SessionUser {
        <<interface>>
        +studentId: string
        +name: string
        +email: string
        +role: UserRole
    }
    class DemoPersona {
        <<interface>>
        +id: string
        +label: string
    }
    SessionUser <|-- DemoPersona

    class StoredSession {
        <<interface>>
        +token: string
        +user: SessionUser
        +expiresAt: number
    }
    StoredSession *-- SessionUser

    class LoginResult {
        <<union type>>
        ok true: session
        ok false: code, message, status, retryAfterSeconds
    }
    class VerifyResult {
        <<union type>>
        valid | invalid | unreachable
    }
    AuthClient ..> LoginResult : returns
    AuthClient ..> VerifyResult : returns
    LoginResult o-- StoredSession

    class sessionStore {
        <<module>>
        +SESSION_STORAGE_KEY = "campus.session"
        +loadSession(storage, nowMs) StoredSession
        +saveSession(session: StoredSession, storage) void
        +clearSession(storage) void
    }
    sessionStore ..> StoredSession : persists

    class SessionProvider {
        <<component>>
        +children: ReactNode
        -state: SessionState
        -authClient: AuthClient
    }
    class SessionContextValue {
        <<interface>>
        +state: SessionState
        +login(personaId: string) Promise~LoginResult~
        +logout() void
        +reportUnauthorized() void
    }
    class SessionState {
        <<union type>>
        loading
        guest: endReason
        authenticated: session
    }
    SessionProvider ..> SessionContextValue : provides via useSession()
    SessionProvider --> AuthClient : uses
    SessionProvider ..> sessionStore : uses
    SessionContextValue *-- SessionState

    class LoginForm {
        <<component>>
    }
    class SiteHeader {
        <<component>>
    }
    LoginForm ..> SessionContextValue : login()
    SiteHeader ..> SessionContextValue : logout()
```

**Notes:** This is the development mock-SSO, not real TOBB ETÜ SSO. `LoginForm` offers synthetic `DEMO_PERSONAS`; `SessionProvider` calls `POST /api/v1/auth/mock-login`, stores the result in `sessionStorage` and checks a stored token with `GET /api/v1/auth/me` on load (`unreachable` keeps the session; `invalid` ends it). When a chat answer ends with an error that invalidates the session (`endsSession(error)`), `ChatView` calls its `onUnauthorized` prop, which `AssistantView` wires to `reportUnauthorized()`; this ends the session with reason `invalid`. The dashboard cards call only public tools and do not use the session. The first render is always `loading`, so server-rendered and browser HTML match.

---

## 3. Design Patterns (`D-01`)

| Pattern | Module | Classes / Modules | File Path(s) | Related FR / NFR |
|---|---|---|---|---|
| **Strategy** (interchangeable transport), with a simple factory choosing the strategy | `apps/web` | `Transport`, `ChatTransport`, `AuthTransport` (strategy types); `createGatewayClient`, `createChatStreamClient`, `createAuthClient` (contexts); `createFixtureTransport`, `createFakeChatTransport`, `createFixtureAuthTransport`, browser `fetch` (concrete strategies); `createAppGatewayClient`, `createAppChatClient`, `createAppAuthClient` (factories); `getDataSourceMode` | `apps/web/src/lib/gateway/{client,fixtureTransport,index}.ts`, `apps/web/src/lib/chat/{chatStreamClient,fakeChatTransport,appClient}.ts`, `apps/web/src/lib/auth/{authClient,fixtureAuthTransport,index}.ts` | FR-15, FR-17, FR-18, FR-19, NFR-08 |

### 3.1 Strategy Pattern — Interchangeable Transport for the Web Clients

**Rationale:** The three web clients (gateway queries, chat stream, mock-SSO login) never call `fetch` themselves. Each receives a `transport` function with the `fetch` signature `(input, init) => Promise<Response>` and does all request building, timeouts, response parsing and error mapping (FR-19) on the `Response` it gets back. At runtime a factory reads `NEXT_PUBLIC_WEB_DATA_SOURCE` through `getDataSourceMode()`: in `gateway` mode (the default) it injects the browser `fetch`; in `fixtures` mode it injects a local stand-in that returns HTTP responses shaped like API Contract v1.1 (§3.2–§3.4), and `FixtureBanner` marks the page as not end-to-end. The same seam lets the unit tests inject the fixtures or small inline transports (HTTP 500, a hanging request, a request recorder) with no network (NFR-08). This let the web client be built and tested before the gateway proxy and the agent stream existed (team guide "do not wait" rule), and the parsing code that runs in the demo is the code the tests cover.

**Note on notation:** As in Section 2, these are TypeScript function types and factory functions, not classes. The strategy is a single function type, so the class diagram draws it as an interface with one `call` operation. The diagram shows the gateway client; the chat client (`ChatTransport`, `createFakeChatTransport`, `createAppChatClient`) and the auth client (`AuthTransport`, `createFixtureAuthTransport`, `createAppAuthClient`) have the same structure.

**Class diagram:**

```mermaid
classDiagram
    direction TB

    class createAppGatewayClient {
        <<factory · gateway/index.ts>>
        +createAppGatewayClient() GatewayClient
    }

    class getDataSourceMode {
        <<module · gateway/index.ts>>
        +getDataSourceMode() DataSourceMode
        +getFixtureScenario(search) FixtureScenario
    }

    class GatewayClient {
        <<context · gateway/client.ts>>
        -transport: Transport
        -baseUrl: string = ""
        -timeoutMs: number = 10000
        +query(toolName, parameters, options) Promise~QueryResult~
    }

    class Transport {
        <<interface · Strategy>>
        +call(input: string, init: RequestInit) Promise~Response~
    }

    class browserFetch {
        <<ConcreteStrategy · gateway mode>>
        +call(input, init) Promise~Response~
    }

    class createFixtureTransport {
        <<ConcreteStrategy · fixtures mode>>
        -scenario: FixtureScenario
        -now: Clock
        -latencyMs: number = 250
        +call(input, init) Promise~Response~
    }

    class testTransport {
        <<ConcreteStrategy · unit tests>>
        +call(input, init) Promise~Response~
    }

    class useToolQuery {
        <<hook · cards>>
        +useToolQuery(toolName, parameters) ToolQueryState
    }

    createAppGatewayClient ..> getDataSourceMode : reads mode
    createAppGatewayClient ..> GatewayClient : creates with chosen transport
    createAppGatewayClient ..> browserFetch : gateway
    createAppGatewayClient ..> createFixtureTransport : fixtures
    GatewayClient --> Transport : delegates HTTP
    Transport <|.. browserFetch
    Transport <|.. createFixtureTransport
    Transport <|.. testTransport
    useToolQuery ..> createAppGatewayClient : gets client
```

**Sequence diagram (a dashboard card query in each mode):**

```mermaid
sequenceDiagram
    participant Card as MenuCard / useToolQuery
    participant Factory as createAppGatewayClient
    participant Mode as getDataSourceMode
    participant Client as GatewayClient
    participant T as Transport (chosen strategy)
    participant GW as Next.js rewrite → api-gateway

    Card->>Factory: createAppGatewayClient()
    Factory->>Mode: getDataSourceMode()
    alt NEXT_PUBLIC_WEB_DATA_SOURCE = "fixtures"
        Mode-->>Factory: "fixtures"
        Factory->>Client: createGatewayClient({ transport: createFixtureTransport({ scenario }) })
    else default
        Mode-->>Factory: "gateway"
        Factory->>Client: createGatewayClient({ transport: fetch })
    end
    Factory-->>Card: GatewayClient
    Card->>Client: query("get_cafeteria_menu", {}, { signal })
    Client->>Client: reject identity keys, build body and headers, start 10 s timer
    Client->>T: transport("/api/v1/query", { method: "POST", body, signal })
    alt fixtures strategy
        T-->>Client: Response (contract-shaped JSON, meta.isSimulated = true)
    else fetch strategy
        T->>GW: POST /api/v1/query
        GW-->>T: HTTP response
        T-->>Client: Response
    end
    Client->>Client: parseSuccess / parseError (same code in both modes)
    Client-->>Card: QueryResult (ok + data + meta, or error)
```

**Effect on quality and testing:** Because only the transport changes, the gateway-client, chat-client and auth tests (`apps/web/tests/gatewayClient.test.ts`, `chatStreamClient.test.ts`, `auth.test.ts`) exercise the production parsing and error paths without a server. Fixture runs are never reported as end-to-end results: the fixtures set `meta.isSimulated`, `FixtureBanner` is shown, and the Acceptance Tests document (§2.5) never counts a run in web `fixtures` mode as an acceptance PASS.

---

## 4. Contribution

| Item | Author | Basis |
|---|---|---|
| Component diagram and interface table | Yunus Emre Biçer | `apps/web/src` imports, `next.config.ts`, API Contract v1.1 |
| Class diagrams 2.1 – 2.3 | Yunus Emre Biçer | Exported TypeScript types and functions in `apps/web/src` |
| Design pattern 3.1 (class and sequence diagrams) | Yunus Emre Biçer | `transport` options of the three clients, the `createApp*Client` factories and `apps/web/tests` |
