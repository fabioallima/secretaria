const getTodayDate = {
    name: "getTodayDate",
    description: "retorna a data de hoje no formato YYYY-MM-DD"
}

const getEvents = {
    name: "getEvents",
    description: "retorna os eventos do dia",
    parameters: {
        type: "object",
        properties: {
            date: { type: "string", description: "A data para a qual queremos retornar os eventos, no formato YYYY-MM-DD" },
        },
        required: ["date"],
    },
}

const scheduleEvent = {
    name: "scheduleEvent",
    description: "Agenda um evento para uma data e hora específicas",
    parameters: {
        type: "object",
        properties: {
            title: { type: "string", description: "O título do evento" },
            description: { type: "string", description: "A descrição do evento" },
            date: { type: "string", description: "A data do evento, no formato YYYY-MM-DD" },
            time: { type: "string", description: "A hora do evento, no formato HH:MM" },
            attendees: { type: "array", items: { type: "string", description: "O nome do participante" }, description: "Os participantes do evento" },
        },
        required: ["title", "description", "date", "time"],
    },
}

const rescheduleEvent = {
    name: "rescheduleEvent",
    description: "Reschedule um evento para uma data e hora específicas",
    parameters: {
        type: "object",
        properties: {
            title: { type: "string", description: "O título do evento" },
            description: { type: "string", description: "A descrição do evento" },
            newDate: { type: "string", description: "A nova data do evento, no formato YYYY-MM-DD" },
            newTime: { type: "string", description: "A nova hora do evento, no formato HH:MM" },
        },
        required: ["title", "newDate", "newTime"],
    },
}

const allFunctions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];

export default allFunctions;