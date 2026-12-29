import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { GOOGLE_MAPS_EMBED_URL, SITE, WHATSAPP_URL } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — The Nesting Place, Ludhiana" },
      {
        name: "description",
        content:
          "Call or message The Nesting Place in Ludhiana. Find our centre on Google Maps and reach us at thenestingplace01@gmail.com.",
      },
      { property: "og:title", content: "Contact The Nesting Place" },
      {
        property: "og:description",
        content: "Call or message us about your child, or find The Nesting Place in Ludhiana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="We're here to listen">
        Have a question about your child? Call or message us. We're happy to help you find a next
        step.
      </PageHero>
      <section className="mx-auto mb-16 mt-10 grid max-w-6xl gap-8 px-5 sm:mt-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-[1.75rem] bg-secondary p-4 text-secondary-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-background/20">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold opacity-90">Message us</p>
                <p className="font-display text-lg font-semibold sm:text-xl">{SITE.phoneDisplay}</p>
              </div>
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="flex items-center gap-4 rounded-[1.75rem] bg-primary p-4 text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5 sm:p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-background/20">
                <Phone className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold opacity-90">Call us</p>
                <p className="font-display text-lg font-semibold sm:text-xl">{SITE.phoneDisplay}</p>
              </div>
            </a>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold text-foreground">Find us</p>
                <p className="text-sm text-muted-foreground">{SITE.address}</p>
              </div>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full bg-teal-soft px-4 py-2 text-sm font-bold text-foreground"
              >
                Open map
              </a>
            </div>
            <iframe
              src={GOOGLE_MAPS_EMBED_URL}
              title="Google Maps location for The Nesting Place"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="aspect-[4/3] w-full border-0"
            />
          </div>
        </div>
        <aside className="space-y-4">
          {[
            { i: MapPin, t: "Visit us", v: SITE.address, h: SITE.mapUrl, c: "bg-teal-soft" },
            { i: Mail, t: "Email", v: SITE.email, h: `mailto:${SITE.email}`, c: "bg-sun-soft" },
            {
              i: Instagram,
              t: "Instagram",
              v: "@thenestingplace_01",
              h: SITE.instagram,
              c: "bg-berry-soft",
            },
            {
              i: Facebook,
              t: "Facebook",
              v: "The Nesting Place",
              h: SITE.facebook,
              c: "bg-sky-soft",
            },
          ].map(({ i: Icon, t, v, h, c }) => (
            <a
              key={t}
              href={h}
              target="_blank"
              rel="noreferrer"
              className={`flex gap-4 rounded-[1.5rem] ${c} p-4 transition-transform hover:-translate-y-0.5 sm:p-5`}
            >
              <Icon className="h-6 w-6 shrink-0 text-foreground" />
              <div className="min-w-0 break-words">
                <p className="font-display text-lg font-semibold text-foreground">{t}</p>
                <p className="text-muted-foreground">{v}</p>
              </div>
            </a>
          ))}
        </aside>
      </section>
    </>
  );
}
