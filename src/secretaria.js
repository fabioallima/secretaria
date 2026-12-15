import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

const tools = [
    {
        functionDeclarations: [
            {
                name: "getTodayDate",
                description: "retorna a data de hoje no formato YYYY-MM-DD",
            },
        ],
    },
];

const contents = [
    {
        role: "user",
        parts: [{ text: "que dia é hoje?" }],
    },
];

let response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: { tools },
});

console.log(response.candidates[0].content.parts[0].functionCall.name);

contents.push(response.candidates[0].content);

contents.push({
    role: "user",
    parts: [
        {
            functionResponse: {
                name: "getTodayDate",
                response: { output: "2026-11-13" },
            },
        },
    ],
});

response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: { tools },
});

console.log(response.candidates[0].content.parts[0].text);