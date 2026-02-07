import { McpServer } from "skybridge/server";

const server = new McpServer(
  {
    name: "mcp-app-starter",
    version: "0.0.1",
  },
  { capabilities: {} },
).registerWidget(
  "starter",
  {
    description: "Starter widget",
    _meta: {
      ui: {
        prefersBorder: true,
        csp: {
          resourceDomains: ["https://cdn.openai.com"],
        },
      },
    },
  },
  {
    description: "Render a generic starter widget shell.",
    inputSchema: {},
  },
  async () => {
    return {
      structuredContent: {
        title: "MCP App Starter",
        description:
          "This template is intentionally domain-agnostic. Replace this widget and add your own tools.",
      },
      content: [],
      isError: false,
    };
  },
);

export default server;
export type AppType = typeof server;
