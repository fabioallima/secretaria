import { GoogleGenAI } from "@google/genai";

import calendarFunctions from "./tools/calendar.js";
import emailFunctions from "./tools/email.js";

console.log("--- Testes com parâmetros ---");
console.log(calendarFunctions[1].function({ date: "2026-12-15" }));
//console.log(emailFunctions[1].function({ to: "camila@empresa.com", subject: "Teste", body: "Olá!" }));

console.log("--- Testes sem parâmetros ---");
console.log(calendarFunctions[0].function());
console.log(calendarFunctions[1].function());
console.log(calendarFunctions[2].function());
console.log(calendarFunctions[3].function());
//console.log(emailFunctions[0].function());
//console.log(emailFunctions[1].function());

/*const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

const allFunctions = [...calendarFunctions, ...emailFunctions];

const tools = [
    {
        functionDeclarations: allFunctions
    },
];

const contents = [
    {
        role: "user",
        parts: [{ text: "Marque um evento novo para o dia 16/12/2026 as 10:00 chamado 'Reunião com o time' com Camila, Marcelo e Thiago?" }],
    },
];

let response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: { tools },
});

const functionCall = response.functionCalls?.[0];
console.log(functionCall);

if (functionCall) {
    contents.push(response.candidates[0].content);

    const mockResults = {
        getTodayDate: { output: "2026-12-15" },
        getEvents: {
            output: [
                { title: "Daily", time: "09:30", attendees: ["Time"] },
                { title: "Dentista", time: "16:00", attendees: ["Fabio"] },
            ],
        },
    };

    contents.push({
        role: "user",
        parts: [
            {
                functionResponse: {
                    name: functionCall.name,
                    response: mockResults[functionCall.name] ?? { output: "ok" },
                },
            },
        ],
    });

    response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
        config: { tools },
    });
}

console.log(response.candidates[0].content.parts[0].text);*/