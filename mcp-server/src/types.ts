import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ZodRawShape } from "zod";

export interface Tool {
    function: (args?: any) => any;
    declaration: {
        name: string;
        description: string;
        parameters?: ZodRawShape;
    };
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toolsDataDir = path.resolve(__dirname, "../../src/tools");

export const loadMockJson = <T>(filename: string): T => {
    const filePath = path.join(toolsDataDir, filename);
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
};
