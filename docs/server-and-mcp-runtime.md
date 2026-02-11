# Server and MCP Runtime

This document explains the backend runtime path using Skybridge's `server.run()` API.

## Entry point

File: `server/src/index.ts`

Responsibilities:

- Import the configured `McpServer` from `server.ts`
- Call `server.run()` to start the server
- Export `AppType` for frontend type generation

The simplified entry point now delegates all Express setup, middleware configuration, and server lifecycle management to Skybridge's built-in `server.run()` method.

## Built-in functionality (via server.run())

Skybridge 0.31+ includes built-in Express server creation with:

- JSON body parsing
- MCP middleware on `/mcp` route
- Streamable HTTP transport for MCP requests
- In non-production:
  - `@skybridge/devtools` static server
  - `widgetsDevServer()` for hot module reloading
- In production:
  - Static asset serving on `/assets` with CORS enabled
- Server binding to `PORT` (default `3000`)
- Proper error handling for MCP requests
- Method validation (only POST allowed on `/mcp`)

## Skybridge MCP server definition

File: `server/src/server.ts`

Responsibilities:

- Instantiate `new McpServer({ name, version }, { capabilities })`.
- Register the `starter` widget/tool via `.registerWidget(...)`.
- Return `structuredContent` payload consumed by frontend widget entrypoint.
- Export `AppType` for frontend type generation.

## Adding custom Express middleware/routes

To add custom Express middleware or API routes, use the `server.use()` method before calling `server.run()`:

```typescript
import server from "./server.js";

// Add custom middleware
server.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Add custom routes
server.use("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

server.run();
```

This maintains full API functionality while using Skybridge's built-in server management.

## Expected extension pattern

1. Add new widget/tool registrations in `server/src/server.ts`.
2. Keep handler return shape explicit and stable (`structuredContent`, `content`, `isError`).
3. Mirror widget name with frontend entrypoint path in `web/src/widgets/`.
4. Add custom Express routes via `server.use()` if needed.
5. The `/mcp` route is reserved for MCP transport and handled automatically by Skybridge.

## Operational notes

- Local dev uses Skybridge dev servers for faster inspection/debugging (including inspector-style workflows).
- Production only serves static assets and MCP; devtools are disabled.
- MCP middleware intentionally limits accepted methods (POST only) for clearer behavior.
- All server configuration is handled by Skybridge's built-in `createServer()` function.
