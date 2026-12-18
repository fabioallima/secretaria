import { z } from "zod";
import { loadMockJson, type Tool } from "../types.js";

interface EmailItem {
    sender: string;
    message: string;
}

const emails = loadMockJson<EmailItem[]>("email.json");

const getEmails: Tool = {
    function: () => {
        return emails;
    },
    declaration: {
        name: "getEmails",
        description: "Retorna os emails do usuário",
    },
};

const sendEmail: Tool = {
    function: ({ to, subject, body }: { to: string; subject: string; body: string }) => {
        const sentEmail = { to, subject, body };
        return `${JSON.stringify(sentEmail)} - Email enviado com sucesso!`;
    },
    declaration: {
        name: "sendEmail",
        description: "Envia um email para um destinatário",
        parameters: {
            to: z.string().describe("O email do destinatário"),
            subject: z.string().describe("O assunto do email"),
            body: z.string().describe("O corpo do email"),
        },
    },
};

const allDefinitions: Tool[] = [getEmails, sendEmail];

export { allDefinitions };
