import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/site";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — The Nesting Place, Ludhiana" },
      { name: "description", content: "Call 8699328455 or send us a message. Visit us at Urban Estate Phase 2, Dugri, Ludhiana." },
      { property: "og:title", content: "Contact The Nesting Place" },
      { property: "og:description", content: "Talk to us about your child — call or send a message." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "w-full rounded-2xl border-2 border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-primary";

function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSending(true);
    try {
      await send({ data: parsed.data });
      setDone(true);
      form.reset();
    } catch {
      toast.error("Sorry, something went wrong. Please call us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title="We're here to listen">
        Have a question about your child? Call us directly, or leave a message and we'll get back to you soon.
      </PageHero>
      <section className="mx-auto mt-14 grid max-w-6xl gap-8 px-5 md:grid-cols-5">
        <div className="md:col-span-3">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-4 rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-background/20"><Phone className="h-7 w-7" /></span>
            <div>
              <p className="font-semibold opacity-90">Call us for any enquiry</p>
              <p className="font-display text-3xl font-semibold">{SITE.phoneDisplay}</p>
            </div>
          </a>
          <div className="mt-6 rounded-[1.75rem] bg-card p-7 shadow-soft">
            {done ? (
              <div className="py-10 text-center">
                <p className="text-5xl">🪺</p>
                <h2 className="mt-3 text-2xl font-semibold text-foreground">Thank you! Your message is with us.</h2>
                <p className="mt-2 text-muted-foreground">We'll get back to you soon. For anything urgent, please call.</p>
                <button onClick={() => setDone(false)} className="mt-5 font-bold text-primary">Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <h2 className="text-2xl font-semibold text-foreground">Or send us a message</h2>
                {([
                  ["name", "Your name", "text"],
                  ["email", "Email", "email"],
                  ["phone", "Phone number", "tel"],
                ] as const).map(([n, l, t]) => (
                  <label key={n} className="block">
                    <span className="mb-1 block font-semibold text-foreground">{l}</span>
                    <input name={n} type={t} maxLength={n === "phone" ? 20 : 255} className={field} />
                    {errors[n] && <span className="mt-1 block text-sm text-destructive">{errors[n]}</span>}
                  </label>
                ))}
                <label className="block">
                  <span className="mb-1 block font-semibold text-foreground">Message</span>
                  <textarea name="message" rows={5} maxLength={2000} className={field} placeholder="Tell us a little about your child and how we can help" />
                  {errors["message"] && <span className="mt-1 block text-sm text-destructive">{errors["message"]}</span>}
                </label>
                <button disabled={sending} className="w-full rounded-full bg-secondary px-6 py-3.5 font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                  {sending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
        <aside className="space-y-4 md:col-span-2">
          {[
            { i: MapPin, t: "Visit us", v: SITE.address, h: `https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`, c: "bg-teal-soft" },
            { i: Mail, t: "Email", v: SITE.email, h: `mailto:${SITE.email}`, c: "bg-sun-soft" },
            { i: Instagram, t: "Instagram", v: "@thenestingplace_01", h: SITE.instagram, c: "bg-berry-soft" },
            { i: Facebook, t: "Facebook", v: "The Nesting Place", h: SITE.facebook, c: "bg-sky-soft" },
          ].map(({ i: Icon, t, v, h, c }) => (
            <a key={t} href={h} target="_blank" rel="noreferrer" className={`flex gap-4 rounded-[1.5rem] ${c} p-5 transition-transform hover:-translate-y-0.5`}>
              <Icon className="h-6 w-6 shrink-0 text-foreground" />
              <div><p className="font-display text-lg font-semibold text-foreground">{t}</p><p className="text-muted-foreground">{v}</p></div>
            </a>
          ))}
        </aside>
      </section>
    </>
  );
}
