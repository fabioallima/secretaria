import contacts from "./contacts.json" with { type: "json" };

const normalize = (text = "") =>
    text
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "");

const getContacts = {
    function: ({ query } = {}) => {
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
    declarations: {
        name: "getContacts",
        description:
            "Busca contatos na agenda pelo nome, parentesco ou email. Se nenhum filtro for informado, retorna todos os contatos.",
        parameters: {
            type: "object",
            properties: {
                query: {
                    type: "string",
                    description:
                        "Nome, apelido, parentesco ou email do contato para buscar (ex: 'mãe', 'Camila')",
                },
            },
        },
    },
};

const allDefinitions = [getContacts];

export { allDefinitions };
