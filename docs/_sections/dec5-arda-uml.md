# Section: Connector Tier — Component, Class & Design Pattern Diagrams (SDD input)

| Field | Detail |
| :--- | :--- |
| **Component Lead & Author** | **Arda Çelik** (241101065) — `@ardacelik11`, Connector & Data Lead |
| **Purpose** | Connector-tier UML and Design Patterns (`D-01`) handoff for the Software Design Description (5 December closure, Sprint 4) |
| **Associated Paths** | `packages/connectors/src/` (connectors, cache adapters, resilience pipeline, runtime bootstrap); used by `apps/mcp-server/src/server.ts` |
| **Code basis** | `dev` @ `5d1d47a` (connector code unchanged since PR #31, merged 22 Nov 2026) |
| **Related requirements** | FR-03 – FR-06 (four campus data tools), FR-09 (TTL cache), FR-10 (stale-if-error), FR-11 (circuit breaker), FR-12 (common connector interface, mock/live switch), NFR-01 (latency, 800 ms cutoff), NFR-02 (hit ratio), NFR-03 (fault isolation), NFR-04 (stateless MCP instances), NFR-08 (offline tests) |
| **Version / Date** | 1.0, 30 November 2026 |

> **Integration note:** This file is Arda Çelik's UML and Design Patterns handoff to the SDD owner (Murat Can Işık).
> Section 1 belongs to the SDD component view of the connector tier, Section 2 to its class view, Section 3 (`D-01`)
> to the consolidated SDD Design Patterns section. Every name comes from `packages/connectors/src/` or
> `packages/shared/src/`. Classes and interfaces are real TypeScript types; functional modules (`runtime.ts`,
> `factory.ts`, `handlers.ts`, `redisClient.ts`) are drawn as class-like blocks with the `<<module>>` stereotype.
> Members not needed to understand the design are left out.

---

## 1. Component diagram — connector tier

```mermaid
flowchart TB
    mcp["apps/mcp-server<br/>createCampusMcpServer() · ToolDispatcher<br/>AgentOrchestrator (in-process tool calls)"]
    shared["packages/shared<br/>ICampusConnector · AuthContext<br/>domain models · TOOL_NAMES"]
    env[["Environment<br/>*_CONNECTOR_MODE · CACHE_TTL_* · CONNECTOR_MOCK_SEED<br/>UPSTREAM_TIMEOUT_MS · CONNECTOR_FIXED_NOW · REDIS_URL"]]
    redis[("redis:7-alpine<br/>internal network only<br/>keys cache:*")]
    stderr[["stderr<br/>connector.execute JSON lines"]]

    subgraph pkg["packages/connectors (npm workspace @campus-orchestrator/connectors)"]
        direction TB
        runtime["runtime.ts «runtime bootstrap»<br/>createConnectorRuntime()<br/>createConnectorRuntimeFromEnv()"]
        config["config.ts · clock.ts<br/>loadConnectorConfig() · resolveConnectorClock()"]
        handlers["handlers.ts «tool adapter»<br/>createConnectorToolHandlers()<br/>registerConnectorHandlers()"]

        subgraph res["resilience/"]
            executor["ResilientConnectorExecutor<br/>cache → breaker → timeout → fallback"]
            breaker["CircuitBreaker<br/>(one per connector)"]
            timeout["withTimeout()"]
        end

        subgraph cache["cache/"]
            store["«interface» CacheStore"]
            mem["InMemoryCacheStore"]
            rstore["RedisCacheStore"]
            rclient["redisClient.ts<br/>createCacheStoreFromEnv[Sync]()"]
            keys["cacheKeys.ts<br/>hashStudentId()"]
        end

        subgraph conns["connectors/ + factory.ts"]
            factory["createCampusConnectors()<br/>checkConnectorHealth()"]
            caf["MockCafeteriaConnector"]
            shu["MockShuttleConnector"]
            lib["MockLibraryConnector"]
            crs["MockCourseScheduleConnector"]
            live["UnavailableLiveConnector<br/>(live placeholder)"]
        end

        mock["mock/<br/>seededRandom · turkeyTime · fixtures"]
        logging["logging.ts<br/>createJsonLineEventSink() · RecordingEventSink"]
        fault["testing/FaultInjectingConnector<br/>(tests and evidence only)"]
    end

    mcp -->|"registerConnectorHandlers(dispatcher, runtime)"| handlers
    mcp -->|"createConnectorRuntime()"| runtime
    runtime --> config
    runtime --> rclient
    runtime --> factory
    runtime --> executor
    env -.->|read once at start| config
    env -.->|REDIS_URL| rclient
    handlers -->|"execute(request)"| executor
    handlers --> keys
    executor --> breaker
    executor --> timeout
    executor --> store
    executor -->|"one event per call"| logging
    logging -.-> stderr
    store -.-|implements| mem
    store -.-|implements| rstore
    rclient --> rstore
    rstore -->|"GET / SET PX / DEL"| redis
    factory --> caf & shu & lib & crs & live
    caf & shu & lib & crs --> mock
    conns -.->|"implement ICampusConnector"| shared
    fault -.->|wraps any connector| conns
```

| Component | Main types / functions | Depends on | Requirements |
| :--- | :--- | :--- | :--- |
| `runtime.ts` | `createConnectorRuntime` (sync; used by `createCampusMcpServer`), `createConnectorRuntimeFromEnv` (async, fails fast if Redis is unreachable; used by integration tests and evidence scripts), `ConnectorRuntime` | `config.ts`, `clock.ts`, `factory.ts`, `redisClient.ts`, `ResilientConnectorExecutor` | FR-12, NFR-04, OP-03 |
| `handlers.ts` | `createConnectorToolHandlers`, `registerConnectorHandlers`, `HandlerRegistry`, `ConnectorToolResponse`, `toResponseMeta` | executor, `cacheKeys.ts`, `turkeyTime.ts` | FR-03 – FR-06, FR-10, API Contract v1.1 §3.2 |
| `resilience/` | `ResilientConnectorExecutor`, `CircuitBreaker`, `withTimeout` | `CacheStore`, `logging.ts`, `errors.ts` | FR-09, FR-10, FR-11, NFR-01, NFR-03 |
| `cache/` | `CacheStore`, `CacheEntry`, `InMemoryCacheStore`, `RedisCacheStore`, `RedisLikeClient`, `CacheStoreHandle`, `cacheKeys` | `redis` npm client | FR-09, FR-10, NFR-02, NFR-04, NFR-08 |
| `connectors/`, `factory.ts` | `MockCafeteriaConnector`, `MockShuttleConnector`, `MockLibraryConnector`, `MockCourseScheduleConnector`, `UnavailableLiveConnector`, `createCampusConnectors`, `checkConnectorHealth` | `mock/` (seeded generators, Türkiye time, fixtures), `packages/shared` | FR-03 – FR-06, FR-12 |
| `logging.ts` | `ConnectorExecutionEvent`, `createJsonLineEventSink`, `RecordingEventSink` | — | AT evidence ("executed once" checks), FR-20 input later |
| `testing/` | `FaultInjectingConnector` (`failNext`, `failAlways`, `recover`) | any `ManagedCampusConnector` | TC-06, AC-03.7 rehearsal, NFR-03 benchmark |

**Summary.** The MCP server does not know any campus source. At start it calls `createConnectorRuntime()`, which reads
the environment once, builds the four connectors (mock or the `live` placeholder per connector), selects the cache
backend (`RedisCacheStore` when `REDIS_URL` is set, otherwise `InMemoryCacheStore` outside production) and creates one
`ResilientConnectorExecutor`. `registerConnectorHandlers` then puts four tool handlers into the MCP `ToolDispatcher`.
Every tool call goes handler → executor → (cache, circuit breaker, 800 ms timeout, stale fallback) → connector, and
writes exactly one `connector.execute` log line (FR-09 – FR-12, NFR-01, NFR-03).

---

## 2. Class diagrams

### 2.1 Connector interface, the four connectors and the factory (`FR-03` – `FR-06`, `FR-12`)

```mermaid
classDiagram
    direction TB

    class ICampusConnector~TInput, TOutput~ {
        <<interface>>
        <<packages/shared>>
        +isMock?: boolean
        +execute(input: TInput, context?: AuthContext) Promise~TOutput~
    }

    class ManagedCampusConnector~TInput, TOutput~ {
        <<interface>>
        +name: ConnectorName
        +mode: ConnectorMode
        +isMock: boolean
        +healthCheck() Promise~ConnectorHealth~
    }

    class ConnectorHealth {
        <<interface>>
        +connector: ConnectorName
        +mode: ConnectorMode
        +status: 'UP' | 'DOWN'
        +checkedAt: string
        +detail?: string
    }

    class MockCafeteriaConnector {
        +name = 'cafeteria'
        +mode = 'mock'
        -seed: string
        -clock: Clock
        +execute(input: GetCafeteriaMenuInput) Promise~CafeteriaDailyMenu~
        +healthCheck() Promise~ConnectorHealth~
    }

    class MockShuttleConnector {
        +name = 'shuttle'
        +mode = 'mock'
        -seed: string
        -clock: Clock
        +execute(input: GetShuttleScheduleInput) Promise~ShuttleRouteData~
        +healthCheck() Promise~ConnectorHealth~
    }

    class MockLibraryConnector {
        +name = 'library'
        +mode = 'mock'
        -seed: string
        -clock: Clock
        +execute(input: GetLibraryOccupancyInput) Promise~LibraryOccupancyReport~
        +healthCheck() Promise~ConnectorHealth~
    }

    class MockCourseScheduleConnector {
        +name = 'courseSchedule'
        +mode = 'mock'
        -seed: string
        -clock: Clock
        +enrolledCourses(studentId: string) CourseFixture[]
        +execute(input: GetCourseScheduleInput, context?: AuthContext) Promise~StudentClassEntry[]~
        +healthCheck() Promise~ConnectorHealth~
    }

    class UnavailableLiveConnector~TInput, TOutput~ {
        +name: ConnectorName
        +mode = 'live'
        +isMock = false
        +execute(input, context?) Promise~TOutput~ throws ConnectorUnavailableError
        +healthCheck() Promise~ConnectorHealth~ status DOWN
    }

    class CampusConnectorSet {
        <<interface>>
        +cafeteria: CafeteriaConnector
        +shuttle: ShuttleConnector
        +library: LibraryConnector
        +courseSchedule: CourseScheduleConnector
    }

    class factory {
        <<module factory.ts>>
        +createCampusConnectors(config: Pick~ConnectorRuntimeConfig, 'modes' | 'mockSeed'~, clock?: Clock) CampusConnectorSet
        +checkConnectorHealth(connectors: CampusConnectorSet) Promise~ConnectorHealth[]~
    }

    class ConnectorRuntimeConfig {
        <<interface>>
        +modes: Record~ConnectorName, ConnectorMode~
        +ttlSeconds: Record~ConnectorName, number~
        +mockSeed: string
        +upstreamTimeoutMs: number
        +fixedNow: string | null
    }

    ICampusConnector <|-- ManagedCampusConnector : extends
    ManagedCampusConnector <|.. MockCafeteriaConnector
    ManagedCampusConnector <|.. MockShuttleConnector
    ManagedCampusConnector <|.. MockLibraryConnector
    ManagedCampusConnector <|.. MockCourseScheduleConnector
    ManagedCampusConnector <|.. UnavailableLiveConnector
    ManagedCampusConnector ..> ConnectorHealth : returns
    CampusConnectorSet o-- "4" ManagedCampusConnector
    factory ..> ConnectorRuntimeConfig : reads modes, seed
    factory ..> CampusConnectorSet : creates
    factory ..> MockCafeteriaConnector : mode = mock
    factory ..> UnavailableLiveConnector : mode = live
```

`CafeteriaConnector`, `ShuttleConnector`, `LibraryConnector` and `CourseScheduleConnector` are type aliases of
`ManagedCampusConnector<Input, Output>` with the shared domain types (`types.ts`). The factory chooses per connector:
`mode = mock` → the `Mock*Connector` (seeded, deterministic, `isSimulated: true` data); `mode = live` →
`UnavailableLiveConnector`, which always fails because no official campus source exists (DC-07). Only the
cafeteria arrows are drawn; the other three connectors are created the same way.

### 2.2 Runtime bootstrap, resilience pipeline and cache adapters (`FR-09` – `FR-11`, `NFR-01` – `NFR-04`)

```mermaid
classDiagram
    direction TB

    class runtime {
        <<module runtime.ts>>
        +createConnectorRuntime(options?: ConnectorRuntimeOptions) ConnectorRuntime
        +createConnectorRuntimeFromEnv(options?) Promise~ConnectorRuntime~
    }

    class ConnectorRuntime {
        <<interface>>
        +config: ConnectorRuntimeConfig
        +connectors: CampusConnectorSet
        +executor: ResilientConnectorExecutor
        +ttlSeconds: Record~ConnectorName, number~
        +cache: CacheStore
        +cacheBackend: string
        +clock: Clock
        +close() Promise~void~
    }

    class handlers {
        <<module handlers.ts>>
        +createConnectorToolHandlers(deps: ConnectorHandlerDeps) Record~ToolName, ConnectorToolHandler~
        +registerConnectorHandlers(registry: HandlerRegistry, deps: ConnectorHandlerDeps) void
        +toResponseMeta(result, isSimulated) ConnectorResponseMeta
    }

    class HandlerRegistry {
        <<interface>>
        +registerHandler(name: string, handler: ConnectorToolHandler) void
    }

    class ResilientConnectorExecutor {
        -cache: CacheStore
        -clock: Clock
        -timeoutMs: number
        -retentionMultiplier: number
        -breakers: Map~ConnectorName, CircuitBreaker~
        -onEvent: ConnectorEventSink
        +getBreaker(name: ConnectorName) CircuitBreaker
        +circuitSnapshot(name: ConnectorName) CircuitSnapshot
        +execute(request: ResilientExecuteRequest) Promise~ResilientResult~
        -run(request) Promise
        -fallback(entry, err, elapsed, simulated) ResilientResult
        -safeGet(key) Promise~CacheEntry | null~
        -safeSet(key, entry, retentionSeconds) Promise~void~
    }

    class ResilientResult~T~ {
        <<interface>>
        +source: 'CACHE_HIT' | 'LIVE' | 'STALE' | 'ERROR'
        +data: T | null
        +isStale: boolean
        +timestamp: string
        +failure?: ResilientFailure
        +isSimulated?: boolean
        +durationMs: number
    }

    class CircuitBreaker {
        +name: string
        -state: CircuitState
        -consecutiveFailures: number
        -openedAtMs: number
        -probeInFlight: boolean
        +tryAcquire() boolean
        +recordSuccess() void
        +recordFailure() void
        +releaseWithoutResult() void
        +snapshot() CircuitSnapshot
    }

    class CacheStore {
        <<interface>>
        +get~T~(key: string) Promise~CacheEntry~T~ | null~
        +set~T~(key: string, entry: CacheEntry~T~, retentionSeconds: number) Promise~void~
        +delete(key: string) Promise~void~
    }

    class CacheEntry~T~ {
        <<interface>>
        +value: T
        +cachedAt: string
        +freshUntil: string
        +isSimulated?: boolean
    }

    class InMemoryCacheStore {
        -items: Map~string, StoredItem~
        -clock: Clock
        +size() number
    }

    class RedisCacheStore {
        -client: RedisLikeClient
    }

    class RedisLikeClient {
        <<interface>>
        +get(key) Promise~string | null~
        +set(key, value, options: PX) Promise
        +del(key) Promise
    }

    class redisClient {
        <<module cache/redisClient.ts>>
        +createCacheStoreFromEnvSync(env, clock, options?) CacheStoreHandle
        +createCacheStoreFromEnv(env, clock, options?) Promise~CacheStoreHandle~
        +redactRedisUrl(raw: string) string
    }

    class ConnectorExecutionEvent {
        <<interface>>
        +event: 'connector.execute'
        +at: string
        +connector: ConnectorName
        +outcome: CACHE_HIT | LIVE | STALE | ERROR
        +upstreamCalled: boolean
        +cacheKey: string
        +durationMs: number
        +failureCode?: string
        +circuitState: CircuitState
    }

    runtime ..> ConnectorRuntime : creates
    runtime ..> redisClient : selects cache backend
    ConnectorRuntime *-- ResilientConnectorExecutor
    ConnectorRuntime o-- CacheStore
    handlers ..> ConnectorRuntime : deps
    handlers ..> HandlerRegistry : registers 4 tools
    handlers ..> ResilientConnectorExecutor : execute()
    ResilientConnectorExecutor *-- "0..4" CircuitBreaker : one per connector
    ResilientConnectorExecutor --> CacheStore : uses
    ResilientConnectorExecutor ..> ConnectorExecutionEvent : onEvent(event), one per call
    ResilientConnectorExecutor ..> ResilientResult : returns
    CacheStore ..> CacheEntry
    CacheStore <|.. InMemoryCacheStore
    CacheStore <|.. RedisCacheStore
    RedisCacheStore --> RedisLikeClient : JSON + PX expiry
    redisClient ..> RedisCacheStore : REDIS_URL set
    redisClient ..> InMemoryCacheStore : no REDIS_URL, not production
```

`HandlerRegistry` is a structural type: `apps/mcp-server`'s `ToolDispatcher` satisfies it without the connector
package depending on the MCP server. The executor's breakers are created lazily, one per `ConnectorName`, which is
what keeps a failing cafeteria connector from blocking the other three (NFR-03). Cache read errors are treated as a
miss and write errors are skipped (`safeGet`, `safeSet`), so a Redis outage never fails a tool call (TK-02).

---

## 3. Design Patterns (`D-01`)

| Pattern | Module | Classes / Modules | File Path(s) | Related FR / NFR |
|---|---|---|---|---|
| **Circuit Breaker** | `packages/connectors` | `CircuitBreaker`, `ResilientConnectorExecutor` (owner of one breaker per connector), `CircuitOpenError` | `packages/connectors/src/resilience/CircuitBreaker.ts`, `packages/connectors/src/resilience/ResilientConnectorExecutor.ts` | FR-11, NFR-03 |
| **Strategy** (interchangeable cache backend) | `packages/connectors` | `CacheStore`, `InMemoryCacheStore`, `RedisCacheStore`, `createCacheStoreFromEnv[Sync]` | `packages/connectors/src/cache/*.ts` | FR-09, NFR-02, NFR-04, NFR-08 |
| **Cache-Aside with stale-if-error fallback** | `packages/connectors` | `ResilientConnectorExecutor` (`run`, `fallback`), `CacheEntry` (`freshUntil`, retention 3 × TTL) | `packages/connectors/src/resilience/ResilientConnectorExecutor.ts`, `packages/connectors/src/cache/CacheStore.ts` | FR-09, FR-10, FR-19, NFR-01 |
| **Decorator** (test support) | `packages/connectors` | `FaultInjectingConnector` wrapping any `ManagedCampusConnector` | `packages/connectors/src/testing/FaultInjectingConnector.ts` | TC-06, NFR-03, NFR-08 |

### 3.1 Circuit Breaker — per-connector failure isolation (`CircuitBreaker`)

**Why this pattern.** A campus source that is down or hanging should not be called again and again: each call would
cost up to 800 ms and keep the user waiting. `CircuitBreaker` counts consecutive upstream failures; after 3 it goes
`OPEN` and the executor answers at once from the stale cache (or with an error) without touching the upstream for
60 s; then one `HALF_OPEN` probe decides between `CLOSED` and another `OPEN` period (FR-11). Because the executor
keeps one breaker per connector, a cafeteria outage leaves library, shuttle and course schedule untouched (NFR-03;
connector-tier D_cascade 1.4 %, `evidence/connectors/connector-benchmark.txt`). Caller errors (invalid input, missing
login) do not count as failures (`releaseWithoutResult`).

**Class diagram:**

```mermaid
classDiagram
    direction LR

    class ResilientConnectorExecutor {
        -breakers: Map~ConnectorName, CircuitBreaker~
        +getBreaker(name: ConnectorName) CircuitBreaker
        +circuitSnapshot(name: ConnectorName) CircuitSnapshot
        +execute(request) Promise~ResilientResult~
    }

    class CircuitBreaker {
        +name: string
        -state: CircuitState
        -consecutiveFailures: number
        -failureThreshold = 3
        -cooldownMs = 60000
        -probeInFlight: boolean
        +tryAcquire() boolean
        +recordSuccess() void
        +recordFailure() void
        +releaseWithoutResult() void
        +snapshot() CircuitSnapshot
    }

    class CircuitState {
        <<enumeration>>
        CLOSED
        OPEN
        HALF_OPEN
    }

    class CircuitSnapshot {
        <<interface>>
        +state: CircuitState
        +consecutiveFailures: number
        +retryAt: string | null
    }

    class CircuitOpenError {
        +code = 'CIRCUIT_OPEN'
    }

    class ConnectorError {
        <<abstract>>
        +code: ConnectorErrorCode
    }

    ResilientConnectorExecutor *-- "1 per connector" CircuitBreaker
    CircuitBreaker --> CircuitState
    CircuitBreaker ..> CircuitSnapshot : returns
    ResilientConnectorExecutor ..> CircuitOpenError : creates when tryAcquire() = false
    ConnectorError <|-- CircuitOpenError
```

**Sequence diagram (cafeteria upstream keeps failing; the 4th call is short-circuited):**

```mermaid
sequenceDiagram
    autonumber
    participant H as cafeteria handler
    participant X as ResilientConnectorExecutor
    participant B as CircuitBreaker (cafeteria)
    participant C as MockCafeteriaConnector / upstream

    loop calls 1–3 (cache entry expired, upstream down)
        H->>X: execute(request)
        X->>B: tryAcquire()
        B-->>X: true (CLOSED)
        X->>C: execute(input) with 800 ms timeout
        C--xX: ConnectorUnavailableError / ConnectorTimeoutError
        X->>B: recordFailure()
        Note over B: consecutiveFailures 1 → 2 → 3 (3 = OPEN, retryAt = now + 60 s)
        X-->>H: STALE (isStale = true, original timestamp) or ERROR
    end
    H->>X: execute(request) — call 4
    X->>B: tryAcquire()
    B-->>X: false (OPEN, cooldown not over)
    X-->>H: STALE / ERROR with CIRCUIT_OPEN, no upstream call (≈ 1 ms)
    Note over X,B: after 60 s: tryAcquire() moves OPEN → HALF_OPEN and allows one probe
    H->>X: execute(request) — probe
    X->>B: tryAcquire()
    B-->>X: true (HALF_OPEN, probe reserved)
    X->>C: execute(input)
    alt upstream recovered
        C-->>X: data
        X->>B: recordSuccess() → CLOSED
        X-->>H: LIVE
    else still failing
        C--xX: error
        X->>B: recordFailure() → OPEN for another 60 s
        X-->>H: STALE / ERROR
    end
```

### 3.2 Strategy — interchangeable cache backend (`CacheStore`)

**Why this pattern.** The executor needs a cache, but which one depends on where it runs: the Compose stack must
share one cache between MCP instances and keep stale data across restarts (Redis, NFR-04, FR-10), while unit tests
must run offline (NFR-08). `ResilientConnectorExecutor` only knows the `CacheStore` interface; `createCacheStoreFromEnv`
picks the concrete strategy once at start (`REDIS_URL` set → `RedisCacheStore`; not set → `InMemoryCacheStore`, refused
under `NODE_ENV=production`). The choice is a configuration change, not a code change; the measured cost of the Redis
strategy is 0.096 ms p95 on the cache-hit path (TAR-1).

**Class diagram:**

```mermaid
classDiagram
    direction LR

    class ResilientConnectorExecutor {
        -cache: CacheStore
        -safeGet(key) Promise~CacheEntry | null~
        -safeSet(key, entry, retentionSeconds) Promise~void~
    }

    class CacheStore {
        <<interface>>
        +get~T~(key) Promise~CacheEntry~T~ | null~
        +set~T~(key, entry, retentionSeconds) Promise~void~
        +delete(key) Promise~void~
    }

    class InMemoryCacheStore {
        -items: Map~string, StoredItem~
        -clock: Clock
        +get~T~(key) Promise~CacheEntry~T~ | null~
        +set~T~(key, entry, retentionSeconds) Promise~void~
        +delete(key) Promise~void~
        +size() number
    }

    class RedisCacheStore {
        -client: RedisLikeClient
        +get~T~(key) Promise~CacheEntry~T~ | null~
        +set~T~(key, entry, retentionSeconds) Promise~void~
        +delete(key) Promise~void~
    }

    class RedisLikeClient {
        <<interface>>
        +get(key) Promise~string | null~
        +set(key, value, options: PX) Promise
        +del(key) Promise
    }

    class redisClient {
        <<module cache/redisClient.ts>>
        +createCacheStoreFromEnv(env, clock, options?) Promise~CacheStoreHandle~
        +createCacheStoreFromEnvSync(env, clock, options?) CacheStoreHandle
    }

    class CacheStoreHandle {
        <<interface>>
        +store: CacheStore
        +backend: 'redis' | 'memory'
        +description: string
        +close() Promise~void~
    }

    ResilientConnectorExecutor --> CacheStore : context uses strategy
    CacheStore <|.. InMemoryCacheStore
    CacheStore <|.. RedisCacheStore
    RedisCacheStore --> RedisLikeClient
    redisClient ..> CacheStoreHandle : returns
    CacheStoreHandle o-- CacheStore
```

**Sequence diagram (start-up selection, then a call that does not know the backend):**

```mermaid
sequenceDiagram
    autonumber
    participant S as createCampusMcpServer()
    participant R as createConnectorRuntime()
    participant F as createCacheStoreFromEnvSync()
    participant X as ResilientConnectorExecutor
    participant CS as CacheStore (chosen strategy)
    participant Redis as redis:6379

    S->>R: createConnectorRuntime()
    R->>F: (env, clock)
    alt REDIS_URL is set (Compose)
        F-->>R: { store: RedisCacheStore, backend: 'redis' }
    else no REDIS_URL, NODE_ENV ≠ production (tests, offline dev)
        F-->>R: { store: InMemoryCacheStore, backend: 'memory' } + warning
    else no REDIS_URL, NODE_ENV = production
        F--xR: ConnectorConfigError (server does not start)
    end
    R->>X: new ResilientConnectorExecutor({ cache: store, ... })
    Note over X,CS: later, for every tool call
    X->>CS: get(key)
    opt CS is RedisCacheStore
        CS->>Redis: GET cache:dining:2026-11-23
        Redis-->>CS: JSON string or nil
    end
    CS-->>X: CacheEntry or null
```

### 3.3 Cache-Aside with stale-if-error fallback (`ResilientConnectorExecutor`)

**Why this pattern.** The cache is not a layer the connector writes through; the executor *asks the cache first* and
only calls the connector on a miss or an expired entry, then writes the result back (cache-aside). Each entry carries
its own `freshUntil` (TTL) but is kept for 3 × TTL, so when the upstream fails the old value is still there and is
returned with `isStale: true` and its original `cachedAt` time (FR-10, FR-19). This is what gives the dashboard
99.4 % hits under load (NFR-02) and a usable answer during an outage (AC-03.7 PASS in Compose).

**Class diagram:**

```mermaid
classDiagram
    direction LR

    class ResilientConnectorExecutor {
        -cache: CacheStore
        -timeoutMs = 800
        -retentionMultiplier = 3
        +execute(request: ResilientExecuteRequest) Promise~ResilientResult~
        -run(request) Promise
        -fallback(entry, err, elapsed, simulated) ResilientResult
    }

    class ResilientExecuteRequest~TInput, TOutput~ {
        <<interface>>
        +connectorName: ConnectorName
        +connector: ICampusConnector~TInput, TOutput~
        +input: TInput
        +context?: AuthContext
        +cacheKey: string
        +ttlSeconds: number
        +isSimulated?: boolean
    }

    class CacheEntry~T~ {
        <<interface>>
        +value: T
        +cachedAt: string
        +freshUntil: string
        +isSimulated?: boolean
    }

    class ResilientResult~T~ {
        <<interface>>
        +source: CACHE_HIT | LIVE | STALE | ERROR
        +data: T | null
        +isStale: boolean
        +timestamp: string
        +failure?: ResilientFailure
        +durationMs: number
    }

    class cacheKeys {
        <<module cache/cacheKeys.ts>>
        +cafeteriaCacheKey(isoDate) string
        +shuttleCacheKey(route) string
        +libraryCacheKey(floor) string
        +courseScheduleCacheKey(studentId, weekday) string
        +hashStudentId(studentId) string
    }

    ResilientConnectorExecutor ..> ResilientExecuteRequest : input
    ResilientConnectorExecutor ..> CacheEntry : reads / writes
    ResilientConnectorExecutor ..> ResilientResult : output
    ResilientExecuteRequest ..> cacheKeys : cacheKey built by handlers.ts
```

**Sequence diagram (one tool call through `execute`):**

```mermaid
sequenceDiagram
    autonumber
    participant H as tool handler (handlers.ts)
    participant X as ResilientConnectorExecutor
    participant CS as CacheStore
    participant B as CircuitBreaker
    participant C as connector
    participant L as ConnectorEventSink

    H->>X: execute({ cacheKey, ttlSeconds, connector, input })
    X->>CS: get(cacheKey)
    CS-->>X: entry or null (read error = null)
    alt entry and now < freshUntil
        X-->>H: CACHE_HIT (connector not called)
    else miss or expired
        X->>B: tryAcquire()
        alt circuit OPEN
            X-->>H: fallback (no upstream call)
        else allowed
            X->>C: execute(input) with 800 ms timeout
            alt success
                C-->>X: value
                X->>B: recordSuccess()
                X->>CS: set(cacheKey, { value, cachedAt, freshUntil = now + TTL }, 3 × TTL)
                X-->>H: LIVE
            else upstream error or timeout
                C--xX: error
                X->>B: recordFailure()
                alt retained entry exists
                    X-->>H: STALE (isStale = true, timestamp = cachedAt)
                else nothing cached
                    X-->>H: ERROR (user-readable message)
                end
            end
        end
    end
    X->>L: connector.execute { outcome, upstreamCalled, durationMs, circuitState }
```

### 3.4 Decorator (test support) — fault injection without touching the connectors (`FaultInjectingConnector`)

**Why this pattern.** The resilience pipeline must be tested with failing and hanging upstreams, but the real mock
connectors should stay simple and always healthy. `FaultInjectingConnector` implements the same
`ManagedCampusConnector` interface, holds the real connector as `inner`, and either passes the call through or
replaces it with an injected error or a never-settling promise (`failNext`, `failAlways`, `recover`). The executor
cannot tell the difference, so TC-06, the evidence script and the NFR-03 benchmark exercise the production code path
(NFR-08). It lives in `src/testing/` and is never created by `createCampusConnectors`.

**Class diagram:**

```mermaid
classDiagram
    direction LR

    class ManagedCampusConnector~TInput, TOutput~ {
        <<interface>>
        +name: ConnectorName
        +mode: ConnectorMode
        +isMock: boolean
        +execute(input, context?) Promise~TOutput~
        +healthCheck() Promise~ConnectorHealth~
    }

    class FaultInjectingConnector~TInput, TOutput~ {
        -inner: ManagedCampusConnector
        -faults: InjectedFault[]
        -failAll: InjectedFault | null
        -calls: number
        +upstreamCalls: number
        +failNext(count, fault = 'error') void
        +failAlways(fault = 'error') void
        +recover() void
        +execute(input, context?) Promise~TOutput~
        +healthCheck() Promise~ConnectorHealth~
    }

    class MockCafeteriaConnector

    class InjectedFault {
        <<type>>
        'error' | 'hang'
    }

    ManagedCampusConnector <|.. FaultInjectingConnector
    ManagedCampusConnector <|.. MockCafeteriaConnector
    FaultInjectingConnector o-- ManagedCampusConnector : inner (decorated)
    FaultInjectingConnector --> InjectedFault
```

**Sequence diagram (TC-06 style test):**

```mermaid
sequenceDiagram
    autonumber
    participant T as test / benchmark
    participant F as FaultInjectingConnector
    participant M as MockCafeteriaConnector (inner)
    participant X as ResilientConnectorExecutor

    T->>F: new FaultInjectingConnector(mockCafeteria)
    T->>X: execute(...) — healthy
    X->>F: execute(input)
    F->>M: execute(input)
    M-->>F: menu
    F-->>X: menu (LIVE, cached)
    T->>F: failAlways('hang')
    T->>X: execute(...) after TTL
    X->>F: execute(input)
    Note over F: returns a promise that never settles
    X--xF: 800 ms timeout (ConnectorTimeoutError)
    X-->>T: STALE, isStale = true
    T->>F: recover()
```

---

## 4. Contribution

| Item | Author | Basis |
|---|---|---|
| Component diagram and component table (§1) | Arda Çelik | Imports in `packages/connectors/src/`, `apps/mcp-server/src/server.ts`, `compose.yaml` |
| Class diagrams (§2.1 – §2.2) | Arda Çelik | Exported classes, interfaces and functions in `packages/connectors/src/` and `ICampusConnector` in `packages/shared/src/types/mcp.ts` |
| Design Patterns (`D-01`: Circuit Breaker, Strategy, Cache-Aside + stale fallback, Decorator, §3) | Arda Çelik | `packages/connectors/src/resilience/`, `cache/`, `testing/`; measured values from `docs/assignment3/evidence/connectors/` |
