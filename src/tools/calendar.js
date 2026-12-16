import calendar from "./calendar.json" with { type: "json" };

const getTodayDate = {
    function: () => {
        return "2026-12-15";
    },
    declarations: {
        name: "getTodayDate",
        description: "retorna a data de hoje no formato YYYY-MM-DD",
    },
};

const getEvents = {
    function: ({ date } = {}) => {
        if (!date) {
            return "Erro: informe date no formato YYYY-MM-DD para consultar os eventos.";
        }
        return calendar[date] ?? [];
    },
    declarations: {
        name: "getEvents",
        description: "retorna os eventos do dia",
        parameters: {
            type: "object",
            properties: {
                date: {
                    type: "string",
                    description: "A data para a qual queremos retornar os eventos, no formato YYYY-MM-DD",
                },
            },
            required: ["date"],
        },
    },
};

const scheduleEvent = {
    function: ({ title, description, date, time, attendees = [] } = {}) => {
        if (!title || !description || !date || !time) {
            return "Erro: informe title, description, date e time para agendar o evento.";
        }
        const newEvent = { title, description, date, time, attendees };
        calendar[date] ??= [];
        calendar[date].push(newEvent);
        return `${JSON.stringify(newEvent)} - Evento adicionado com sucesso!`;
    },
    declarations: {
        name: "scheduleEvent",
        description: "Agenda um evento para uma data e hora específicas",
        parameters: {
            type: "object",
            properties: {
                title: { type: "string", description: "O título do evento" },
                description: { type: "string", description: "A descrição do evento" },
                date: { type: "string", description: "A data do evento, no formato YYYY-MM-DD" },
                time: { type: "string", description: "A hora do evento, no formato HH:MM" },
                attendees: {
                    type: "array",
                    items: { type: "string", description: "O nome do participante" },
                    description: "Os participantes do evento",
                },
            },
            required: ["title", "description", "date", "time"],
        },
    },
};

const rescheduleEvent = {
    function: ({ title, description, newDate, newTime } = {}) => {
        if (!title || !newDate || !newTime) {
            return "Erro: informe title, newDate e newTime para remarcar o evento.";
        }
        for (const [, events] of Object.entries(calendar)) {
            const index = events.findIndex((event) => event.title === title);
            if (index !== -1) {
                const [event] = events.splice(index, 1);
                const updatedEvent = {
                    ...event,
                    description: description ?? event.description,
                    date: newDate,
                    time: newTime,
                };
                calendar[newDate] ??= [];
                calendar[newDate].push(updatedEvent);
                return `${JSON.stringify(updatedEvent)} - Evento remarcado com sucesso!`;
            }
        }
        return { error: `Evento "${title}" não encontrado.` };
    },
    declarations: {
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
    },
};

const allFunctions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];

export default allFunctions;
