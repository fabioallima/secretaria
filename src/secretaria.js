import { GoogleGenAI } from "@google/genai";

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

const contents = [
    {
        role: "user",
        parts: [{ text: "Quais eventos tem na minha agenda hoje?" }],
    },
];

let response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: { tools },
});

while (response.functionCalls?.length) {
    contents.push(response.candidates[0].content);

    const responseParts = response.functionCalls.map((functionCall) => {
        const functionToExecute = functionCall.name;
        const functionParameters = functionCall.args;

        console.log("Chamando função:", functionToExecute, functionParameters);

        const fn = allFunctions[functionToExecute];
        const result = fn
            ? fn(functionParameters)
            : { error: `Função "${functionToExecute}" não encontrada.` };

        console.log("Resultado:", result);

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
        config: { tools },
    });
}

console.log(response.text);
