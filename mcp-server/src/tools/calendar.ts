import { z } from "zod";
import { loadMockJson, type Tool } from "../types.js";

interface CalendarEvent {
    title: string;
    description: string;
    date: string;
    time: string;
    attendees: string[];
}

type Calendar = Record<string, CalendarEvent[]>;

const calendar = loadMockJson<Calendar>("calendar.json");

const getTodayDate: Tool = {
    function: () => {
        return "2026-12-15";
    },
    declaration: {
        name: "getTodayDate",
        description: "Retorna a data de hoje no formato YYYY-MM-DD",
    },
};

const getEvents: Tool = {
    function: ({ date }: { date: string }) => {
        return calendar[date] ?? [];
    },
    declaration: {
        name: "getEvents",
        description: "Retorna os eventos do dia",
        parameters: {
            date: z
                .string()
                .describe("A data para a qual queremos retornar os eventos, no formato YYYY-MM-DD"),
        },
    },
};

const scheduleEvent: Tool = {
    function: ({
        title,
        description,
        date,
        time,
        attendees = [],
    }: {
        title: string;
        description: string;
        date: string;
        time: string;
        attendees?: string[];
    }) => {
        const newEvent: CalendarEvent = { title, description, date, time, attendees };
        calendar[date] ??= [];
        calendar[date].push(newEvent);
        return `${JSON.stringify(newEvent)} - Evento adicionado com sucesso!`;
    },
    declaration: {
        name: "scheduleEvent",
        description: "Agenda um evento para uma data e hora específicas",
        parameters: {
            title: z.string().describe("O título do evento"),
            description: z.string().describe("A descrição do evento"),
            date: z.string().describe("A data do evento, no formato YYYY-MM-DD"),
            time: z.string().describe("A hora do evento, no formato HH:MM"),
            attendees: z.array(z.string()).optional().describe("Os participantes do evento"),
        },
    },
};

const rescheduleEvent: Tool = {
    function: ({
        title,
        description,
        newDate,
        newTime,
    }: {
        title: string;
        description?: string;
        newDate: string;
        newTime: string;
    }) => {
        for (const events of Object.values(calendar)) {
            const index = events.findIndex((event) => event.title === title);
            if (index !== -1) {
                const [event] = events.splice(index, 1);
                const updatedEvent: CalendarEvent = {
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
    declaration: {
        name: "rescheduleEvent",
        description: "Remarca um evento para uma nova data e hora específicas",
        parameters: {
            title: z.string().describe("O título do evento"),
            description: z.string().optional().describe("A nova descrição do evento"),
            newDate: z.string().describe("A nova data do evento, no formato YYYY-MM-DD"),
            newTime: z.string().describe("A nova hora do evento, no formato HH:MM"),
        },
    },
};

const allDefinitions: Tool[] = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];

export { allDefinitions };
