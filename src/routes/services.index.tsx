import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CallBand } from "@/components/site/CallBand";
import { SERVICES, toneClasses } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Our Therapies | The Nesting Place, Ludhiana" },
      {
        name: "description",
        content:
          "Explore Special Education, Early Intervention, Speech Therapy, Sensory Integration, Occupational Therapy, Behavioural Therapy and the Parents Training Programme in Ludhiana.",
      },
      { property: "og:title", content: "Therapies at The Nesting Place" },
      {
        property: "og:description",
        content:
          "Seven kinds of support for children and families at The Nesting Place in Ludhiana.",
      },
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
      <section className="mx-auto mt-12 max-w-5xl space-y-5 px-5 sm:mt-16">
        {SERVICES.map((s) => (
          <Link
            key={s.slug}
            to="/services/$slug"
            params={{ slug: s.slug }}
            className={`group flex flex-col gap-4 rounded-[1.75rem] ${toneClasses[s.tone].soft} p-5 transition-transform hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-5 sm:p-7`}
          >
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-foreground sm:text-2xl">{s.name}</h2>
              <p className="mt-1 text-muted-foreground">{s.short}</p>
            </div>
            <ArrowRight className="h-5 w-5 self-end text-foreground transition-transform group-hover:translate-x-1 sm:h-6 sm:w-6 sm:self-auto" />
          </Link>
        ))}
      </section>
      <CallBand />
    </>
  );
}
