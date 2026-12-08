import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CallBand } from "@/components/site/CallBand";
import { SERVICES, toneClasses } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Our Therapies | The Nesting Place, Ludhiana" },
      { name: "description", content: "Speech therapy, special education, sensory integration, occupational therapy, behavioural therapy and early intervention for children in Ludhiana." },
      { property: "og:title", content: "Therapies at The Nesting Place" },
      { property: "og:description", content: "Six specialised therapies for children with special needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Therapies designed around your child">
        Every plan is personal. Explore our therapies below, or call us and we'll help you choose.
      </PageHero>
      <section className="mx-auto mt-16 max-w-5xl space-y-5 px-5">
        {SERVICES.map((s) => (
          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}
            className={`group flex flex-col gap-5 rounded-[1.75rem] ${toneClasses[s.tone].soft} p-7 transition-transform hover:-translate-y-1 sm:flex-row sm:items-center`}>
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-card text-4xl shadow-soft">{s.emoji}</span>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-foreground">{s.name}</h2>
              <p className="mt-1 text-muted-foreground">{s.short}</p>
            </div>
            <ArrowRight className="h-6 w-6 text-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </section>
      <CallBand />
    </>
  );
}
