# Server and MCP Runtime

This document explains the backend runtime path from Express startup to MCP request handling.

## Entry point

File: `server/src/index.ts`

Responsibilities:

- Create and configure Express app.
- Enable JSON body parsing.
- Mount MCP middleware (`app.use(mcp(server))`).
- In non-production:
  - load `@skybridge/devtools` static server
  - load `widgetsDevServer()` from `skybridge/server`
- In production:
  - serve `/assets` statically with CORS enabled
- Bind to `PORT` (default `3000`).

## MCP transport middleware

File: `server/src/middleware.ts`

Responsibilities:

- Accept requests only on `/mcp`.
- For `POST`:
  - create `StreamableHTTPServerTransport`
  - connect Skybridge `McpServer` to transport
  - pass Express request/response to `transport.handleRequest`
- For `GET` and `DELETE`:
  - return JSON-RPC method-not-allowed error (`405`)
- On exceptions:
  - return JSON-RPC internal error (`500`) if headers not already sent.

## Skybridge MCP server definition

File: `server/src/server.ts`

Responsibilities:

- Instantiate `new McpServer({ name, version }, { capabilities })`.
- Register the `starter` widget/tool via `.registerWidget(...)`.
- Return `structuredContent` payload consumed by frontend widget entrypoint.
- Export `AppType` for frontend type generation.

## Expected extension pattern

1. Add new widget/tool registrations in `server/src/server.ts`.
2. Keep handler return shape explicit and stable (`structuredContent`, `content`, `isError`).
3. Mirror widget name with frontend entrypoint path in `web/src/widgets/`.
4. Maintain `/mcp` as the single MCP transport route unless there is a strong reason to split.

## Operational notes

- Local dev depends on Skybridge dev servers for faster inspection/debugging (including inspector-style workflows).
- Production only serves static assets and MCP; devtools are disabled.
- Middleware intentionally limits accepted methods for clearer MCP behavior.
