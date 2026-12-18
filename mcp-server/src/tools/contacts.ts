import { z } from "zod";
import { loadMockJson, type Tool } from "../types.js";

interface ContactItem {
    name: string;
    relationship: string;
    email: string;
    phone: string;
}

const contacts = loadMockJson<ContactItem[]>("contacts.json");

const normalize = (text = ""): string =>
    text
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "");

const getContacts: Tool = {
    function: ({ query }: { query?: string } = {}) => {
        if (!query) {
            return contacts;
        }
        const term = normalize(query);
        return contacts.filter(
            (contact) =>
                normalize(contact.name).includes(term) ||
                normalize(contact.relationship).includes(term) ||
                normalize(contact.email).includes(term)
        );
    },
    declaration: {
        name: "getContacts",
        description:
            "Busca contatos na agenda pelo nome, parentesco ou email. Se nenhum filtro for informado, retorna todos os contatos.",
        parameters: {
            query: z
                .string()
                .optional()
                .describe("Nome, apelido, parentesco ou email do contato para buscar"),
        },
    },
};

const allDefinitions: Tool[] = [getContacts];

export { allDefinitions };
