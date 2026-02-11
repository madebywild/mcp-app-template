# Architecture Overview

This template combines ChatGPT App UI and MCP server behavior in one TypeScript codebase, with Skybridge handling most framework plumbing.

Skybridge in this template is used for both ChatGPT Apps and MCP Apps.
Reference: [MCP Apps: The next chapter for MCP](https://blog.modelcontextprotocol.io/posts/2025-11-21-mcp-apps/).

## Core architectural pieces

- Server runtime: Skybridge's built-in Express server (via `server.run()`) that exposes MCP over HTTP and hosts dev/prod assets.
- MCP abstraction: Skybridge `McpServer` registration model for widgets/tools and typed output contracts.
- Widget frontend: React widget entrypoints mounted with `skybridge/web`.
- Shared typing bridge: frontend helpers generated from server `AppType` definitions.
- Isolated UI development: Storybook for fast component iteration without chat loop friction.

## End-to-end flow

1. A tool/widget is registered in `server/src/server.ts` with Skybridge `registerWidget`.
2. `server/src/index.ts` calls `server.run()` which automatically sets up Express with MCP middleware at `/mcp`.
3. Client MCP requests hit `/mcp`, and are handled through streamable HTTP transport.
4. Tool result `structuredContent` is returned from server handler.
5. Widget entrypoint in `web/src/widgets/starter.tsx` reads typed output via `useToolInfo`.
6. React UI components in `web/src/widgets/*` render the final interface.

## Why Skybridge matters here

- Reduces boilerplate around MCP setup, Express configuration, and widget mounting.
- Provides `server.run()` for zero-config server startup with built-in MCP middleware, devtools, and asset serving.
- Keeps server and widget contracts typed with minimal manual glue code.
- Provides devtool/debug support during non-production runs.
- Allows adding custom Express middleware/routes via `server.use()` when needed.

## Where to go next

- Server details: `docs/server-and-mcp-runtime.md`
- UI and widget details: `docs/widget-and-ui-architecture.md`
- CSP and external domains: `docs/csp-and-domains.md`
- Storybook workflow: `docs/storybook-development-workflow.md`
- Apps SDK UI component inventory: `docs/apps-sdk-ui-components.md`
- MCP Apps vs. ChatGPT Apps primer: `docs/mcp-apps-vs-chatgpt-apps.md`
