import emails from "./email.json" with { type: "json" };

const getEmails = {
    function: () => {
        return emails;
    },
    declarations: {
        name: "getEmails",
        description: "Retorna os emails do usuário",
    },
};

const sendEmail = {
    function: ({ to, subject, body } = {}) => {
        if (!to || !subject || !body) {
            return "Erro: informe to, subject e body para enviar o email.";
        }
        const sentEmail = { to, subject, body };
        return `${JSON.stringify(sentEmail)} - Email enviado com sucesso!`;
    },
    declarations: {
        name: "sendEmail",
        description: "Envia um email para um destinatário",
        parameters: {
            type: "object",
            properties: {
                to: { type: "string", description: "O email do destinatário" },
                subject: { type: "string", description: "O assunto do email" },
                body: { type: "string", description: "O corpo do email" },
            },
            required: ["to", "subject", "body"],
        },
    },
};

const allFunctions = [getEmails, sendEmail];

export default allFunctions;
