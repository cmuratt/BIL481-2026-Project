# Section: API Gateway — Component, Class & Design Pattern Diagrams (SDD input)

| Field | Detail |
| :--- | :--- |
| **Component Lead & Author** | **Ahmet Sefa Efendioğlu** (241101066) — `@Sefa-Efendioglu` |
| **Purpose** | API Gateway UML and Design Patterns (`D-01`) handoff for the Software Design Description (5 December closure, Sprint 4) |
| **Associated Paths** | `apps/api-gateway/src/` (Fastify 4.28 perimeter gateway) |
| **Code basis** | `dev` @ `f1eb9de` (identical gateway code to the Assignment 3 release on `main`, PR #61) |
| **Related requirements** | FR-07 (perimeter JWT auth & token termination), FR-08 (sliding-window rate limiting), FR-15 (mock-SSO endpoints), FR-17 (SSE chat stream proxy), FR-18 (direct tool query proxy), FR-19 (normalized error & timeout handling), NFR-01 (low-overhead forwarding), NFR-03 (Redis fail-open fallback), NFR-05 (credential/header isolation), NFR-08 (offline air-gapped testability) |
| **Version / Date** | 1.0, 30 November 2026 |

> **Integration note:** This file is Ahmet Sefa Efendioğlu's UML and Design Patterns handoff to the SDD owner (Murat Can Işık). Section 1 belongs to the SDD component view of the perimeter gateway tier; Section 2 to its class view; Section 3 (`D-01`) to the consolidated SDD Design Patterns section. Every identifier comes directly from `apps/api-gateway/src/`. `InMemoryRateLimiterStore`, `RedisRateLimiterStore`, and `RespTcpRedisClient` are real TypeScript classes; functional TypeScript modules are drawn as class-like blocks with the `<<module>>` stereotype.

---

## 1. Component diagram — API Gateway tier

```mermaid
flowchart TB
    web["apps/web (Next.js rewrite)<br/>/api/v1/* → http://api-gateway:3000<br/>(Docker network: edge)"]
    shared["packages/shared<br/>(TOOL_NAMES, ToolName)"]

    subgraph gw["apps/api-gateway — Fastify 4.28 (Docker service: api-gateway · networks: edge + internal)"]
        direction TB
        entry["index.ts<br/>Runtime bootstrap &amp; graceful shutdown"]
        server["server.ts (buildGateway)<br/>Fastify routes &amp; global error handler<br/>GET /health · POST /api/v1/auth/mock-login<br/>GET /api/v1/auth/me · POST /api/v1/query<br/>POST /api/v1/chat/stream"]

        subgraph hooks["Global preHandler Hooks"]
            term["auth/tokenTermination.ts<br/>authenticateAndTerminateToken «FR-07»"]
            rlmw["rate-limiter/slidingWindowRateLimiter.ts<br/>createRateLimiterMiddleware «FR-08»"]
        end

        subgraph core["Auth, Rate Limiting &amp; Error Modules"]
            jwt["auth/jwtVerifier.ts<br/>signMockToken, verifyToken (HS256)"]
            rlstore["rate-limiter/redisRateLimiterStore.ts<br/>RedisRateLimiterStore · RespTcpRedisClient<br/>createRateLimiterStoreFromEnv"]
            rlmem["rate-limiter/slidingWindowRateLimiter.ts<br/>InMemoryRateLimiterStore"]
            err["http/errorResponse.ts<br/>buildGatewayError, sendGatewayError"]
        end

        subgraph proxies["Downstream Proxies"]
            mcpp["proxy/mcpProxy.ts<br/>forwardToolQuery (REST → JSON-RPC 2.0)"]
            chatp["proxy/chatStreamProxy.ts<br/>handleChatStream (SSE pass-through)"]
        end
    end

    mcp["apps/mcp-server (:3001, network: internal)<br/>POST /mcp · POST /internal/agent/stream"]
    redis[("redis:7-alpine (:6379, network: internal)<br/>Sorted sets: rate:student:* / rate:ip:*")]

    web --> server
    entry --> rlstore
    entry --> server
    server --> term
    server --> rlmw
    term --> jwt
    term --> err
    rlmw --> rlstore
    rlmw --> rlmem
    rlmw --> err
    rlstore -. "fallback on outage" .-> rlmem
    server --> jwt
    server --> mcpp
    server --> chatp
    server --> err
    mcpp --> err
    chatp --> err
    mcpp --> shared
    mcpp --> mcp
    chatp --> mcp
    rlstore --> redis
```

**Provided and required interfaces**

| Component | Provides | Requires | Requirements |
|---|---|---|---|
| `server.ts` (`buildGateway`) | HTTP routes: `GET /health`, `POST /api/v1/auth/mock-login`, `GET /api/v1/auth/me`, `POST /api/v1/query`, `POST /api/v1/chat/stream` | `tokenTermination`, `slidingWindowRateLimiter`, `jwtVerifier`, `mcpProxy`, `chatStreamProxy`, `errorResponse` | FR-07, FR-08, FR-15, FR-17, FR-18, FR-19 |
| `auth/tokenTermination.ts` | Global `preHandler` stripping client `X-Authenticated-*` and raw `Authorization` headers, injecting `request.authContext` | `auth/jwtVerifier.ts` (`verifyToken`), `http/errorResponse.ts` | FR-07, NFR-05 |
| `auth/jwtVerifier.ts` | `signMockToken`, `verifyToken` (HS256 timing-safe HMAC, `exp`, `iss`, `sub`, `role` checks), `getJwtSecret`, `getMockIssuer` | Node `crypto`, `JWT_SECRET` / `MOCK_SSO_ISSUER` env vars | FR-07, FR-15, NFR-05 |
| `rate-limiter/slidingWindowRateLimiter.ts` | `RateLimiterStore` interface, `InMemoryRateLimiterStore`, `createRateLimiterMiddleware` (30 req / 60 s, skips `/health`) | `request.authContext`, `http/errorResponse.ts` | FR-08, NFR-08 |
| `rate-limiter/redisRateLimiterStore.ts` | `RedisRateLimiterStore`, `RespTcpRedisClient` (RESP2 TCP sorted-set client), `createRateLimiterStoreFromEnv` | `REDIS_URL` (`redis:6379` on `internal` network), `InMemoryRateLimiterStore` fallback | FR-08, NFR-03 |
| `proxy/mcpProxy.ts` | `forwardToolQuery` — validates `toolName`/params, rejects client identity keys, wraps JSON-RPC 2.0 `tools/call`, normalizes `QuerySuccessBody` / errors | `TOOL_NAMES` (`packages/shared`), `MCP_URL` (`POST /mcp`), `errorResponse.ts` | FR-07, FR-18, FR-19, NFR-01, NFR-05 |
| `proxy/chatStreamProxy.ts` | `handleChatStream` — enforces authenticated JWT, validates `message` (1–1000 chars), streams SSE chunks (`reply.hijack()`), emits `event: error` post-header | `AGENT_STREAM_URL` (`POST /internal/agent/stream`), `errorResponse.ts` | FR-07, FR-17, FR-19, NFR-05 |
| `http/errorResponse.ts` | `buildGatewayError`, `sendGatewayError` conforming to `API Contract v1.1 §3.4` (`{ ok: false, error: { code, message }, timestamp }`) | Fastify `FastifyReply` | FR-19 |

**Architectural summary:** The API Gateway (`apps/api-gateway`) is the sole security perimeter bridging the browser-facing `edge` network and the private `internal` network (`FR-07`, `NFR-05`). Every incoming request first passes through `authenticateAndTerminateToken`, which strips client-forged `X-Authenticated-*` headers, verifies Bearer HS256 JWTs, deletes the raw `Authorization` header, and binds a sanitized `AuthenticatedRequestContext`. Next, `createRateLimiterMiddleware` enforces the 30 req / 60 s sliding window per `studentId` or guest IP using either `RedisRateLimiterStore` (in Compose/production) or `InMemoryRateLimiterStore` (offline CI and fail-open fallback; `FR-08`, `NFR-03`, `NFR-08`). Validated requests are then translated by `mcpProxy` (REST to JSON-RPC 2.0) or streamed by `chatStreamProxy` (SSE pass-through without auto-retry; `FR-17`, `FR-18`, `FR-19`), guaranteeing that zero raw JWT tokens ever reach `mcp-server` or the external Gemini provider.

---

## 2. Class diagrams

### 2.1 Server bootstrap, authentication perimeter & error contract (`FR-07`, `FR-15`, `FR-19`, `NFR-05`)

```mermaid
classDiagram
    direction TB

    class indexModule {
        <<module src/index.ts>>
        +main() Promise~void~
    }

    class serverModule {
        <<module src/server.ts>>
        +buildGateway(options?: BuildGatewayOptions) FastifyInstance
    }

    class BuildGatewayOptions {
        <<interface>>
        +rateLimiterStore?: RateLimiterStore
        +rateLimit?: number
        +rateLimitWindow?: number
        +mcpUrl?: string
        +agentStreamUrl?: string
        +mcpTimeoutMs?: number
        +chatTimeoutMs?: number
        +fetchImpl?: typeof fetch
    }

    class tokenTermination {
        <<module auth/tokenTermination.ts>>
        +authenticateAndTerminateToken(request: FastifyRequest, reply: FastifyReply) Promise~void~
    }

    class jwtVerifier {
        <<module auth/jwtVerifier.ts>>
        +getJwtSecret() string
        +getMockIssuer() string
        +signMockToken(claims, expiresInSeconds?: number, secret?: string, issuer?: string) string
        +verifyToken(rawToken: string, secret?: string, expectedIssuer?: string) VerifyTokenResult
    }

    class JWTPayload {
        <<interface types/auth.ts>>
        +sub: string
        +name: string
        +email: string
        +role: UserRole
        +iat: number
        +exp: number
        +iss: string
    }

    class AuthenticatedRequestContext {
        <<interface types/auth.ts>>
        +studentId: string | null
        +role: UserRole
        +isAuthenticated: boolean
        +verifiedAt: string
        +clientIp: string
    }

    class errorResponse {
        <<module http/errorResponse.ts>>
        +buildGatewayError(code: GatewayErrorCode, message: string, now?: Date) GatewayErrorBody
        +sendGatewayError(reply: FastifyReply, statusCode: number, code: GatewayErrorCode, message: string, headers?) FastifyReply
    }

    class GatewayErrorBody {
        <<interface http/errorResponse.ts>>
        +ok: false
        +error: GatewayErrorDetail
        +timestamp: string
    }

    indexModule ..> serverModule : calls buildGateway()
    serverModule ..> BuildGatewayOptions : accepts
    serverModule --> tokenTermination : registers preHandler
    serverModule --> jwtVerifier : POST /api/v1/auth/mock-login
    serverModule --> errorResponse : global error handler
    tokenTermination --> jwtVerifier : calls verifyToken()
    tokenTermination ..> AuthenticatedRequestContext : attaches to request
    tokenTermination --> errorResponse : 401 on invalid JWT
    jwtVerifier ..> JWTPayload : signs / verifies
    errorResponse ..> GatewayErrorBody : constructs
```

### 2.2 Rate limiter & downstream proxies (`FR-08`, `FR-17`, `FR-18`, `FR-19`, `NFR-03`)

```mermaid
classDiagram
    direction TB

    class RateLimiterStore {
        <<interface>>
        +isRateLimited(key: string, limit: number, windowSeconds: number) Promise~RateLimitDecision~
    }

    class InMemoryRateLimiterStore {
        -windows: Map~string, number[]~
        -now: () => number
        +isRateLimited(key: string, limit: number, windowSeconds: number) Promise~RateLimitDecision~
        +reset() void
    }

    class RedisRateLimitClient {
        <<interface>>
        +zRemRangeByScore(key: string, min: string | number, max: string | number) Promise~number~
        +zCard(key: string) Promise~number~
        +zRangeOldestScore(key: string) Promise~number | null~
        +zAdd(key: string, score: number, member: string) Promise~number~
        +pExpire(key: string, milliseconds: number) Promise~number~
        +ping?() Promise~string~
        +close?() Promise~void~
    }

    class RedisRateLimiterStore {
        -client: RedisRateLimitClient
        -now: () => number
        -fallbackStore?: RateLimiterStore
        -failOpen: boolean
        -seq: number
        +isRateLimited(key: string, limit: number, windowSeconds: number) Promise~RateLimitDecision~
    }

    class RespTcpRedisClient {
        -config: ParsedRedisUrl
        -timeoutMs: number
        -socket: net.Socket | null
        -queue: Promise~unknown~
        +zRemRangeByScore(key, min, max) Promise~number~
        +zCard(key) Promise~number~
        +zRangeOldestScore(key) Promise~number | null~
        +zAdd(key, score, member) Promise~number~
        +pExpire(key, milliseconds) Promise~number~
        +ping() Promise~string~
        +close() Promise~void~
    }

    class rateLimiterFactory {
        <<module rate-limiter/>>
        +createRateLimiterMiddleware(limit?: number, windowSeconds?: number, store?: RateLimiterStore) PreHandler
        +createRateLimiterStoreFromEnv(env?: NodeJS.ProcessEnv, options?) RateLimiterFactoryResult
    }

    class mcpProxy {
        <<module proxy/mcpProxy.ts>>
        +forwardToolQuery(options: ForwardToolQueryOptions) Promise~ProxyQueryResult~
    }

    class ForwardToolQueryOptions {
        <<interface>>
        +toolName: unknown
        +parameters: unknown
        +authContext: AuthenticatedRequestContext
        +mcpUrl: string
        +timeoutMs?: number
        +fetchImpl?: typeof fetch
    }

    class QuerySuccessBody {
        <<interface>>
        +ok: true
        +toolName: ToolName
        +data: unknown
        +meta: ResponseMeta
    }

    class chatStreamProxy {
        <<module proxy/chatStreamProxy.ts>>
        +handleChatStream(request: FastifyRequest, reply: FastifyReply, options: ChatStreamProxyOptions) Promise~void~
    }

    class ChatStreamProxyOptions {
        <<interface>>
        +agentStreamUrl: string
        +timeoutMs?: number
        +fetchImpl?: typeof fetch
    }

    RateLimiterStore <|.. InMemoryRateLimiterStore : implements
    RateLimiterStore <|.. RedisRateLimiterStore : implements
    RedisRateLimitClient <|.. RespTcpRedisClient : implements
    RedisRateLimiterStore --> RedisRateLimitClient : executes sorted-set ops
    RedisRateLimiterStore o-- RateLimiterStore : fallbackStore
    rateLimiterFactory ..> RateLimiterStore : wires into preHandler
    rateLimiterFactory ..> RedisRateLimiterStore : creates when REDIS_URL set
    rateLimiterFactory ..> InMemoryRateLimiterStore : creates when offline / fallback
    mcpProxy ..> ForwardToolQueryOptions : accepts
    mcpProxy ..> QuerySuccessBody : returns on 200
    chatStreamProxy ..> ChatStreamProxyOptions : accepts
```

---

## 3. Design Patterns (`D-01`)

| Pattern | Module | Classes / Modules | File Path(s) | Related FR / NFR |
|---|---|---|---|---|
| **Strategy** | `apps/api-gateway` | `RateLimiterStore`, `InMemoryRateLimiterStore`, `RedisRateLimiterStore`, `RedisRateLimitClient`, `RespTcpRedisClient`, `createRateLimiterStoreFromEnv` | `apps/api-gateway/src/rate-limiter/slidingWindowRateLimiter.ts`, `apps/api-gateway/src/rate-limiter/redisRateLimiterStore.ts` | FR-08, NFR-03, NFR-08 |
| **API Gateway / Proxy** | `apps/api-gateway` | `buildGateway`, `authenticateAndTerminateToken`, `forwardToolQuery` (`mcpProxy`), `handleChatStream` (`chatStreamProxy`), `sendGatewayError` | `apps/api-gateway/src/server.ts`, `apps/api-gateway/src/auth/tokenTermination.ts`, `apps/api-gateway/src/proxy/mcpProxy.ts`, `apps/api-gateway/src/proxy/chatStreamProxy.ts` | FR-07, FR-17, FR-18, FR-19, NFR-01, NFR-05 |

### 3.1 Strategy Pattern — Interchangeable Rate-Limiter Storage (`RateLimiterStore`)

**Rationale:** `createRateLimiterMiddleware` depends only on the `RateLimiterStore` interface (`isRateLimited(key, limit, windowSeconds)`), decoupling sliding-window quota enforcement (`FR-08`) from the storage backend. In Docker Compose and production, `createRateLimiterStoreFromEnv` injects `RedisRateLimiterStore` (backed by `RespTcpRedisClient`) with an `InMemoryRateLimiterStore` fallback so a transient Redis outage degrades safely instead of taking down the gateway (`NFR-03`). In unit/contract tests without `REDIS_URL`, `InMemoryRateLimiterStore` runs completely offline with deterministic injected clocks (`NFR-08`).

**Class diagram:**

```mermaid
classDiagram
    direction TB

    class RateLimiterMiddleware {
        <<context · slidingWindowRateLimiter.ts>>
        -limit: number = 30
        -windowSeconds: number = 60
        -store: RateLimiterStore
        +rateLimiter(request, reply) Promise~void~
    }

    class RateLimiterStore {
        <<interface · Strategy>>
        +isRateLimited(key: string, limit: number, windowSeconds: number) Promise~RateLimitDecision~
    }

    class InMemoryRateLimiterStore {
        <<ConcreteStrategy>>
        -windows: Map~string, number[]~
        +isRateLimited(key, limit, windowSeconds) Promise~RateLimitDecision~
        +reset() void
    }

    class RedisRateLimiterStore {
        <<ConcreteStrategy>>
        -client: RedisRateLimitClient
        -fallbackStore?: RateLimiterStore
        +isRateLimited(key, limit, windowSeconds) Promise~RateLimitDecision~
    }

    class RedisRateLimitClient {
        <<interface>>
        +zRemRangeByScore(key, min, max) Promise~number~
        +zCard(key) Promise~number~
        +zRangeOldestScore(key) Promise~number | null~
        +zAdd(key, score, member) Promise~number~
        +pExpire(key, milliseconds) Promise~number~
    }

    class RespTcpRedisClient {
        +zRemRangeByScore(key, min, max) Promise~number~
        +zCard(key) Promise~number~
        +zRangeOldestScore(key) Promise~number | null~
        +zAdd(key, score, member) Promise~number~
        +pExpire(key, milliseconds) Promise~number~
    }

    RateLimiterMiddleware --> RateLimiterStore : delegates check
    RateLimiterStore <|.. InMemoryRateLimiterStore
    RateLimiterStore <|.. RedisRateLimiterStore
    RedisRateLimiterStore --> RedisRateLimitClient : uses
    RedisRateLimiterStore o-- RateLimiterStore : fallbackStore
    RedisRateLimitClient <|.. RespTcpRedisClient
```

**Sequence diagram (runtime sliding-window check with Redis & fallback):**

```mermaid
sequenceDiagram
    participant Req as Fastify Request
    participant MW as rateLimiter (preHandler)
    participant Store as RedisRateLimiterStore
    participant Redis as RespTcpRedisClient → redis:6379
    participant Fallback as InMemoryRateLimiterStore

    Req->>MW: Incoming /api/v1/* request (with authContext)
    MW->>MW: Build key (rate:student:<id> or rate:ip:<ip>)
    MW->>Store: isRateLimited(key, 30, 60)
    Store->>Redis: ZREMRANGEBYSCORE key -inf cutoff
    alt Redis reachable
        Store->>Redis: ZCARD key
        alt count >= 30
            Store->>Redis: ZRANGE key 0 0 WITHSCORES
            Store-->>MW: { limited: true, retryAfter }
            MW-->>Req: HTTP 429 RATE_LIMITED + Retry-After
        else count < 30
            Store->>Redis: ZADD key now member + PEXPIRE key 60000
            Store-->>MW: { limited: false, retryAfter: 0 }
            MW-->>Req: Continue to route handler
        end
    else Redis timeout / socket error
        Store->>Fallback: isRateLimited(key, 30, 60)
        Fallback-->>Store: { limited, retryAfter }
        Store-->>MW: Fallback decision (fail-open resilience)
    end
```

### 3.2 API Gateway / Proxy Pattern — Perimeter Termination & Protocol Translation (`mcpProxy` & `chatStreamProxy`)

**Rationale:** `apps/api-gateway` acts as a single perimeter proxy between `apps/web` (`edge` network) and `apps/mcp-server` (`internal` network), shielding internal JSON-RPC 2.0 and agent streaming endpoints from direct browser exposure (`FR-07`, `NFR-05`). `forwardToolQuery` (`mcpProxy.ts`) translates browser REST calls (`POST /api/v1/query`) into JSON-RPC 2.0 `tools/call` envelopes, rejects spoofed identity keys (`studentId`, `student_id`, `userId`), and normalizes MCP responses into `API Contract v1.1 §3.2 / §3.4` payloads (`FR-18`, `FR-19`). `handleChatStream` (`chatStreamProxy.ts`) enforces mandatory JWT authentication, hijacks the Fastify response to stream raw SSE frames (`tool`, `token`, `done`, `error`) without buffering or auto-retry, and propagates client disconnects via `AbortController` (`FR-17`, `FR-19`).

**Class diagram:**

```mermaid
classDiagram
    direction TB

    class buildGateway {
        <<API Gateway · server.ts>>
        +POST /api/v1/query
        +POST /api/v1/chat/stream
    }

    class authenticateAndTerminateToken {
        <<Security Filter · tokenTermination.ts>>
        +authenticateAndTerminateToken(req, reply) Promise~void~
    }

    class mcpProxy {
        <<Proxy · proxy/mcpProxy.ts>>
        +forwardToolQuery(options: ForwardToolQueryOptions) Promise~ProxyQueryResult~
    }

    class chatStreamProxy {
        <<Streaming Proxy · proxy/chatStreamProxy.ts>>
        +handleChatStream(req, reply, options: ChatStreamProxyOptions) Promise~void~
    }

    class errorResponse {
        <<module · http/errorResponse.ts>>
        +buildGatewayError(code, message, now?) GatewayErrorBody
        +sendGatewayError(reply, statusCode, code, message, headers?) FastifyReply
    }

    buildGateway --> authenticateAndTerminateToken : 1. verify & strip JWT
    buildGateway --> mcpProxy : 2a. direct tool query
    buildGateway --> chatStreamProxy : 2b. SSE agent stream
    authenticateAndTerminateToken --> errorResponse : 401 on invalid JWT
    mcpProxy --> errorResponse : maps MCP / timeout errors
    chatStreamProxy --> errorResponse : pre-header JSON errors
```

**Sequence diagram (authenticated query & SSE proxy with token termination):**

```mermaid
sequenceDiagram
    participant Web as apps/web (edge)
    participant GW as Fastify Gateway (server.ts)
    participant Auth as tokenTermination.ts
    participant Proxy as mcpProxy / chatStreamProxy
    participant MCP as apps/mcp-server (internal)

    Web->>GW: POST /api/v1/query or /api/v1/chat/stream<br/>Authorization: Bearer <JWT>
    GW->>Auth: authenticateAndTerminateToken(req, reply)
    Auth->>Auth: Delete client X-Authenticated-* headers
    Auth->>Auth: verifyToken(JWT) [HS256, exp, iss]
    Auth->>Auth: delete req.headers.authorization (Token Termination)
    Auth-->>GW: req.authContext = { studentId, role, isAuthenticated: true }
    alt POST /api/v1/query (mcpProxy)
        GW->>Proxy: forwardToolQuery({ toolName, parameters, authContext })
        Proxy->>Proxy: Reject forbidden identity keys (studentId/userId)
        Proxy->>MCP: POST /mcp (JSON-RPC 2.0 tools/call)<br/>X-Authenticated-Student-Id, X-Authenticated-User-Role (0 JWT)
        MCP-->>Proxy: JSON-RPC result { content: [{ type: "json", data, ... }] }
        Proxy-->>GW: Normalized { ok: true, toolName, data, meta }
        GW-->>Web: HTTP 200 JSON
    else POST /api/v1/chat/stream (chatStreamProxy)
        GW->>Proxy: handleChatStream(req, reply, options)
        Proxy->>MCP: POST /internal/agent/stream { message }<br/>X-Authenticated-Student-Id, X-Authenticated-User-Role (0 JWT)
        MCP-->>Proxy: text/event-stream (tool / token / done chunks)
        Proxy-->>Web: reply.hijack() → streamed SSE frames (no retry)
    end
```

---

## 4. Contribution

| Item | Author | Basis |
|---|---|---|
| Component diagram and interface table (§1) | Ahmet Sefa Efendioğlu | `apps/api-gateway/src/` imports, `compose.yaml`, `API Contract v1.1` |
| Class diagrams (§2.1 – §2.2) | Ahmet Sefa Efendioğlu | Exported TypeScript classes, interfaces, and functions in `apps/api-gateway/src/` |
| Design Patterns (`D-01`: Strategy & API Gateway/Proxy, §3) | Ahmet Sefa Efendioğlu | Verified runtime classes and proxy modules in `apps/api-gateway/src/rate-limiter/` and `apps/api-gateway/src/proxy/` |
