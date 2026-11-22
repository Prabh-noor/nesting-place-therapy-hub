import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const ok = { name: "Asha", email: "asha@example.com", phone: "8699328455", message: "Hello" };
describe("contact form", () => {
  it("accepts name, email, phone and message", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("requires a phone number", () => expect(contactSchema.safeParse({ ...ok, phone: "" }).success).toBe(false));
  it("rejects invalid email", () => expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false));
});
