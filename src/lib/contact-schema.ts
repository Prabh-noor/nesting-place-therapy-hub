import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{6,19}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(1, "Please write a short message").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
