import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { contactSchema } from "./contact-schema";

const OWNER_EMAIL = "prabhnoor.developer@gmail.com";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const sb = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { error } = await sb.from("contact_submissions").insert(data);
    if (error) {
      console.error("contact insert failed", error);
      throw new Error("Could not save your message. Please call us instead.");
    }

    const resendKey = process.env["RESEND_API_KEY"];
    let emailed = false;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "The Nesting Place <onboarding@resend.dev>",
          to: [OWNER_EMAIL],
          reply_to: data.email,
          subject: `New enquiry from ${data.name}`,
          html: `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(data.name)}<br/><b>Email:</b> ${esc(data.email)}<br/><b>Phone:</b> ${esc(data.phone)}</p><p><b>Message:</b><br/>${esc(data.message).replace(/\n/g, "<br/>")}</p>`,
        }),
      });
      if (!res.ok) console.error(`Resend failed [${res.status}]: ${await res.text()}`);
      else emailed = true;
    }
    return { ok: true, emailed };
  });
