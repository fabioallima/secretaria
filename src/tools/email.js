const getEmails = {
    name: "getEmails",
    description: "Retorna os emails do usuário",
}

const sendEmail = {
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
}

const allFunctions = [getEmails, sendEmail];

export default allFunctions;