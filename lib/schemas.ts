import { z } from "zod";

export const PROCEDURE_OPTIONS = [
  "General Consultation",
  "Laser Hair Removal",
  "Acne Treatment",
  "Anti-Aging",
  "Hair Loss Treatment",
  "Chemical Peel",
  "Ultherapy (Non-Surgical Facelift)",
  "Fractional Laser",
  "Mole Removal",
  "Skin Pigmentation",
  "Carbon Laser Glow",
  "Other",
] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?91)?[\s-]?[6-9]\d{9}$/, "Please enter a valid Indian phone number"),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  procedure: z.enum(PROCEDURE_OPTIONS),
  preferredDate: z.string().optional().or(z.literal("")),
  message: z.string().max(1000).optional().or(z.literal("")),
  source: z.string().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().max(4000),
});

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(30),
  sessionId: z.string().max(128).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
