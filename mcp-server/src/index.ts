import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { allDefinitions as calendarTools } from "./tools/calendar.js";
import { allDefinitions as emailTools } from "./tools/email.js";
import { allDefinitions as contactsTools } from "./tools/contacts.js";

const server = new McpServer({
    name: "secretaria",
    version: "1.0.0",
});

const allTools = [...calendarTools, ...emailTools, ...contactsTools];

for (const tool of allTools) {
    server.registerTool(
        tool.declaration.name,
        {
            description: tool.declaration.description,
            ...(tool.declaration.parameters
                ? { inputSchema: tool.declaration.parameters }
                : {}),
        },
        async (args) => {
            const result = tool.function(args);
            const text =
                typeof result === "string"
                    ? result
                    : JSON.stringify(result, null, 2);

            return {
                content: [{ type: "text", text }],
            };
        }
    );
}

const main = async () => {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Secretaria MCP Server rodando via stdio...");
};

main().catch((error) => {
    console.error("Erro ao iniciar o MCP Server:", error);
    process.exit(1);
});
