import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";
import { GoogleGenAI, mcpToTool } from "@google/genai";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mcpServerPath = path.resolve(__dirname, "../mcp-server/dist/index.js");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

const transport = new StdioClientTransport({
    command: "node",
    args: [mcpServerPath],
});

const mcpClient = new Client({
    name: "secretaria-client",
    version: "1.0.0",
});

await mcpClient.connect(transport);

const contents = [];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log('Chat iniciado via MCP! Digite sua mensagem (ou "sair" para encerrar).\n');

try {
    while (true) {
        let answer;
        try {
            answer = await rl.question("Você: ");
        } catch (err) {
            if (err.code === "ERR_USE_AFTER_CLOSE" || err.name === "AbortError") {
                break;
            }
            throw err;
        }

        const query = answer.trim();

        if (!query) {
            continue;
        }

        if (query.toLowerCase() === "sair" || query.toLowerCase() === "exit") {
            console.log("Encerrando o chat. Até mais!");
            break;
        }

        contents.push({
            role: "user",
            parts: [{ text: query }],
        });

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents,
            config: {
                systemInstruction:
                    "Você é a secretária pessoal de Fabio Lima. Seja objetiva e cordial.",
                tools: [mcpToTool(mcpClient)],
            },
        });

        if (response.candidates?.[0]?.content) {
            contents.push(response.candidates[0].content);
        }

        console.log(`\nIA: ${response.text}\n`);
    }
} finally {
    rl.close();
    await mcpClient.close();
}
