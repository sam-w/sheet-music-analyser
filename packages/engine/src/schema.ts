import { z } from "zod";

// Placeholder: accepts any JSON object. Replace with the real input format.
export const EngineInputSchema = z.looseObject({});

export type EngineInput = z.infer<typeof EngineInputSchema>;
