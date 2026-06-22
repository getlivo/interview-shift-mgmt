import { z } from "zod";

const categorySchema = z.enum(["ENF", "TCAE", "DOC"]);

export const shiftFormSchema = z
  .object({
    unitId: z.number({ error: "Unit is required" }).positive("Unit is required"),
    category: categorySchema,
    capacity: z
      .number({ error: "Capacity is required" })
      .int()
      .min(1, "Capacity must be at least 1")
      .max(5, "Capacity must be at most 5"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    hourlyRate: z
      .number({ error: "Hourly rate is required" })
      .positive("Hourly rate must be greater than 0"),
    notes: z
      .string()
      .max(500, "Notes must be at most 500 characters")
      .optional(),
  })
  .refine((values) => values.endTime > values.startTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export type ShiftFormValues = z.infer<typeof shiftFormSchema>;

export const CAPACITY_OPTIONS = [1, 2, 3, 4, 5] as const;

export const CATEGORY_OPTIONS = [
  { value: "ENF", label: "ENF" },
  { value: "TCAE", label: "TCAE" },
  { value: "DOC", label: "Doctor" },
] as const;

export const CATEGORY_LABELS: Record<
  (typeof CATEGORY_OPTIONS)[number]["value"],
  string
> = {
  ENF: "Nurse",
  TCAE: "Nursing assistant",
  DOC: "Doctor",
};
