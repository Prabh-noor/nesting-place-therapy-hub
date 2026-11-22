import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { SERVICES, SITE, toneClasses } from "@/lib/site";
import { CallBand } from "@/components/site/CallBand";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "Service not found | The Nesting Place" }, { name: "robots", content: "noindex" }] };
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
      <Link to="/services" className="mt-4 inline-block font-bold text-primary">See all therapies</Link>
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
        <div className="relative mx-auto max-w-4xl px-5 py-16 animate-rise">
          <Link to="/services" className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All therapies</Link>
          <span className="mt-6 block text-6xl">{s.emoji}</span>
          <h1 className="mt-4 text-4xl font-semibold text-foreground md:text-5xl">{s.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{s.intro}</p>
          <a href={`tel:${SITE.phone}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5"><Phone className="h-5 w-5" /> Book a first chat</a>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-5xl gap-6 px-5 md:grid-cols-2">
        <div className="rounded-[1.75rem] bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-foreground">This may help if your child has…</h2>
          <ul className="mt-5 space-y-3">
            {s.helps.map((h) => (
              <li key={h} className="flex gap-3"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${t.solid} text-primary-foreground`}><Check className="h-4 w-4" /></span><span className="text-muted-foreground">{h}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.75rem] bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-foreground">How we work</h2>
          <ol className="mt-5 space-y-3">
            {s.approach.map((a, i) => (
              <li key={a} className="flex gap-3"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${t.soft} font-bold text-foreground text-sm`}>{i + 1}</span><span className="text-muted-foreground">{a}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-5">
        <h2 className="text-2xl font-semibold text-foreground">Other therapies</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link key={o.slug} to="/services/$slug" params={{ slug: o.slug }} className={`rounded-full ${toneClasses[o.tone].soft} px-5 py-2.5 font-semibold text-foreground transition-transform hover:-translate-y-0.5`}>{o.emoji} {o.name}</Link>
          ))}
        </div>
      </section>
      <CallBand />
    </>
  );
}
