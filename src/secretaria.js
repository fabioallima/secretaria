import { GoogleGenAI } from "@google/genai";
import readline from "node:readline/promises";

import { allDefinitions as calendarDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";
import { allDefinitions as contactsDefinitions } from "./tools/contacts.js";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

const allDefinitions = [...calendarDefinitions, ...emailDefinitions, ...contactsDefinitions];
const allDeclarations = allDefinitions.map((definition) => definition.declarations);
const allFunctions = Object.fromEntries(
    allDefinitions.map((definition) => [definition.declarations.name, definition.function])
);

const tools = [
    {
        functionDeclarations: allDeclarations,
    },
];

const contents = [];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log('Chat iniciado! Digite sua mensagem (ou "sair" para encerrar).\n');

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

        let response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents,
            config: {
                systemInstruction: "Você é a secretária pessoal de Fabio Lima. Seja objetiva e cordial.",
                tools,
            },
        });

        const functionCallCount = {};
        let totalFunctionCalls = 0;

        while (response.functionCalls?.length) {
            contents.push(response.candidates[0].content);

            const responseParts = response.functionCalls.map((functionCall) => {
                const functionToExecute = functionCall.name;
                const functionParameters = functionCall.args;

                totalFunctionCalls += 1;
                functionCallCount[functionToExecute] = (functionCallCount[functionToExecute] ?? 0) + 1;

                console.log(
                    `\n** Chamando função (#${totalFunctionCalls} | ${functionToExecute}: ${functionCallCount[functionToExecute]}ª vez):`,
                    functionParameters
                );

                const fn = allFunctions[functionToExecute];
                const result = fn
                    ? fn(functionParameters)
                    : { error: `Função "${functionToExecute}" não encontrada.` };

                console.log("** Resultado:", result);

                return {
                    functionResponse: {
                        name: functionToExecute,
                        response: { output: result },
                    },
                };
            });

            const functionResponse = {
                role: "user",
                parts: responseParts,
            };

            contents.push(functionResponse);

            response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents,
                config: {
                    systemInstruction: "Você é a secretária pessoal de Fabio Lima. Seja objetiva e cordial.",
                    tools,
                },
            });
        }

        if (totalFunctionCalls > 0) {
            console.log(
                `\n** Chamadas nesta interação (${totalFunctionCalls} no total):`,
                functionCallCount
            );
        }

        contents.push(response.candidates[0].content);
        console.log(`\nIA: ${response.text}\n`);
    }
} finally {
    rl.close();
}
