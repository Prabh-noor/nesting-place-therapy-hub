import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CallBand } from "@/components/site/CallBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | The Nesting Place, Ludhiana" },
      { name: "description", content: "Meet The Nesting Place: our story, our RCI-certified special educator, and the values that guide how we care for every child." },
      { property: "og:title", content: "About The Nesting Place" },
      { property: "og:description", content: "Our story and the values behind our child therapy centre in Ludhiana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { e: "💛", t: "Acceptance", d: "We celebrate every child exactly as they are, including their differences.", c: "bg-sun-soft" },
  { e: "🤝", t: "Partnership", d: "Parents and caregivers are part of every decision and every win.", c: "bg-teal-soft" },
  { e: "🌱", t: "Patience", d: "Progress comes at each child's own pace, and every small step matters.", c: "bg-leaf-soft" },
  { e: "🎯", t: "Expertise", d: "Certified, evidence-based methods tailored to each child.", c: "bg-sky-soft" },
  { e: "🛡️", t: "Safety & trust", d: "A calm, secure space where children and families feel at home.", c: "bg-coral-soft" },
  { e: "🎉", t: "Joy", d: "Learning works best through play, laughter and encouragement.", c: "bg-berry-soft" },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Why we're called The Nesting Place">
        A nest is where little ones are kept safe, nurtured and gently prepared to fly. That's exactly what we hope to be for your child.
      </PageHero>

      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Our story</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The Nesting Place was founded in Dugri, Ludhiana, to give children with special needs (CwSN) a warm, welcoming place to learn and grow. We also give parents a space to share their questions and worries without judgement.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            We know that the journey can feel overwhelming at first. Our role is to walk alongside you, explain things simply, and help your child build skills that make everyday life easier and happier.
          </p>
        </div>
        <div className="rounded-[2rem] bg-secondary p-8 text-secondary-foreground shadow-soft">
          <p className="font-bold uppercase tracking-widest opacity-80">Led by experience</p>
          <p className="mt-3 font-display text-3xl font-semibold">Gurpreet Kaur</p>
          <p className="mt-1 text-lg font-semibold opacity-90">Founder · RCI-certified special educator</p>
          <p className="mt-2 font-bold tracking-wide opacity-90">BA, B.Ed (Special), PGDCA, DECSE-ID</p>
          <p className="mt-3 text-lg opacity-90">With 12 years of hands-on experience working with children with special needs, Gurpreet brings deep knowledge, calm patience and a genuine love for every child.</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-background/15 p-4"><p className="font-display text-4xl font-bold">12+</p><p className="opacity-90">years of experience</p></div>
            <div className="rounded-2xl bg-background/15 p-4"><p className="font-display text-4xl font-bold">6</p><p className="opacity-90">specialised therapies</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-center text-4xl font-semibold text-foreground">Our values</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className={`rounded-[1.75rem] ${v.c} p-7`}>
              <span className="text-4xl">{v.e}</span>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">{v.t}</h3>
              <p className="mt-2 text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-5 text-center">
        <h2 className="text-3xl font-semibold text-foreground">Our mission</h2>
        <p className="mt-4 text-xl text-muted-foreground">To help every child discover what they <em>can</em> do and give every family the confidence, tools and support to continue that growth at home.</p>
      </section>

      <CallBand />
    </>
  );
}
