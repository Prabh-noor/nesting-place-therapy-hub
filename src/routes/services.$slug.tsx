import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { SERVICES, SITE, WHATSAPP_URL, toneClasses } from "@/lib/site";
import { CallBand } from "@/components/site/CallBand";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s)
      return {
        meta: [
          { title: "Service not found | The Nesting Place" },
          { name: "robots", content: "noindex" },
        ],
      };
    return {
      meta: [
        { title: `${s.name} in Ludhiana | The Nesting Place` },
        { name: "description", content: s.short },
        { property: "og:title", content: `${s.name} | The Nesting Place` },
        { property: "og:description", content: s.short },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-semibold">We couldn't find that therapy</h1>
      <Link to="/services" className="mt-4 inline-block font-bold text-primary">
        See all therapies
      </Link>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const t = toneClasses[s.tone];
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <>
      <section className={`relative overflow-hidden ${t.soft}`}>
        <div className="blob absolute -right-20 -top-20 h-64 w-64 bg-card/60 animate-float" />
        <div className="relative mx-auto max-w-4xl px-5 py-12 animate-rise md:py-16">
          <Link
            to="/services"
            className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All therapies
          </Link>
          <h1 className="mt-5 text-3xl font-semibold text-foreground sm:mt-6 sm:text-4xl md:text-5xl">
            {s.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{s.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 font-bold text-secondary-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:px-6 sm:py-3"
            >
              <MessageCircle className="h-5 w-5" /> Message us
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5 sm:px-6 sm:py-3"
            >
              <Phone className="h-5 w-5" /> Call us
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-6 px-5 sm:mt-16 md:grid-cols-2">
        <div className="rounded-[1.75rem] bg-card p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            This may help if your child has…
          </h2>
          <ul className="mt-5 space-y-3">
            {s.helps.map((h) => (
              <li key={h} className="flex gap-3">
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${t.solid} text-primary-foreground`}
                >
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-muted-foreground">{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.75rem] bg-card p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">How we work</h2>
          <ol className="mt-5 space-y-3">
            {s.approach.map((a, i) => (
              <li key={a} className="flex gap-3">
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${t.soft} font-bold text-foreground text-sm`}
                >
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-5xl px-5 sm:mt-16">
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Other therapies</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              to="/services/$slug"
              params={{ slug: o.slug }}
              className={`rounded-full ${toneClasses[o.tone].soft} px-4 py-2 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-base`}
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>
      <CallBand />
    </>
  );
}
