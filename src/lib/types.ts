import { z } from "zod";

// ── Zod Schemas ──────────────────────────────────────────────
export const medicineSchema = z.object({
  name: z.string().describe("Medicine/drug name as written on the prescription"),
  dosage: z.string().describe("Dosage amount, e.g. 500mg, 1 tablet"),
  timing: z
    .string()
    .describe("When to take the medicine, e.g. Morning, Afternoon, Night, Twice daily"),
  instructions: z
    .string()
    .describe("Special instructions, e.g. After food, Before sleep, With warm water"),
  duration: z.string().describe("How long to take, e.g. 5 days, 1 week, As needed"),
});

export const prescriptionSchema = z.object({
  medicines: z
    .array(medicineSchema)
    .describe("Array of medicines extracted from the prescription"),
  confidence_score: z
    .enum(["High", "Medium", "Low"])
    .describe("Overall confidence in the reading accuracy"),
  unreadable_text: z
    .array(z.string())
    .describe("Array of text segments that could not be read clearly"),
  doctor_name: z
    .string()
    .optional()
    .describe("Doctor name if visible on the prescription"),
  patient_name: z
    .string()
    .optional()
    .describe("Patient name if visible on the prescription"),
});

// ── TypeScript Types (inferred from Zod) ─────────────────────
export type Medicine = z.infer<typeof medicineSchema>;
export type PrescriptionData = z.infer<typeof prescriptionSchema>;

// ── App State ────────────────────────────────────────────────
export type AppState =
  | { phase: "idle" }
  | { phase: "preview"; imageDataUrl: string; fileName: string }
  | { phase: "scanning"; imageDataUrl: string }
  | { phase: "results"; imageDataUrl: string; data: PrescriptionData }
  | { phase: "error"; message: string; imageDataUrl?: string };
