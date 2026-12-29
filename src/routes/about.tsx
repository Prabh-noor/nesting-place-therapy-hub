import { createFileRoute } from "@tanstack/react-router";
import { Handshake, Heart, PartyPopper, ShieldCheck, Sprout, Target } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CallBand } from "@/components/site/CallBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | The Nesting Place, Ludhiana" },
      {
        name: "description",
        content:
          "Meet The Nesting Place: our story, our RCI-certified special educator, and the values that guide how we care for every child.",
      },
      { property: "og:title", content: "About The Nesting Place" },
      {
        property: "og:description",
        content: "Our story and the values behind our child therapy centre in Ludhiana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  {
    i: Heart,
    t: "Acceptance",
    d: "We celebrate every child exactly as they are, including their differences.",
    c: "bg-sun-soft",
    ic: "text-primary",
  },
  {
    i: Handshake,
    t: "Partnership",
    d: "Parents and caregivers are part of every decision and every win.",
    c: "bg-teal-soft",
    ic: "text-secondary",
  },
  {
    i: Sprout,
    t: "Patience",
    d: "Progress comes at each child's own pace, and every small step matters.",
    c: "bg-leaf-soft",
    ic: "text-leaf",
  },
  {
    i: Target,
    t: "Expertise",
    d: "Certified, evidence-based methods tailored to each child.",
    c: "bg-sky-soft",
    ic: "text-sky",
  },
  {
    i: ShieldCheck,
    t: "Safety & trust",
    d: "A calm, secure space where children and families feel at home.",
    c: "bg-coral-soft",
    ic: "text-primary",
  },
  {
    i: PartyPopper,
    t: "Joy",
    d: "Learning works best through play, laughter and encouragement.",
    c: "bg-berry-soft",
    ic: "text-berry",
  },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Why we're called The Nesting Place">
        A nest is where little ones are kept safe, nurtured and gently prepared to fly. That's
        exactly what we hope to be for your child.
      </PageHero>

      <section className="mx-auto mt-14 grid max-w-6xl items-center gap-10 px-5 md:mt-20 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Our story</h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            The Nesting Place was founded in Dugri, Ludhiana, to give children with special needs
            (CwSN) a warm, welcoming place to learn and grow. We also give parents a space to share
            their questions and worries without judgement.
          </p>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            We know that the journey can feel overwhelming at first. Our role is to walk alongside
            you, explain things simply, and help your child build skills that make everyday life
            easier and happier.
          </p>
        </div>
        <div className="rounded-[2rem] bg-secondary p-6 text-secondary-foreground shadow-soft sm:p-8">
          <p className="font-bold uppercase tracking-widest opacity-80">Led by experience</p>
          <p className="mt-3 font-display text-3xl font-semibold">Gurpreet Kaur</p>
          <p className="mt-1 text-lg font-semibold opacity-90">
            Founder · RCI-certified special educator
          </p>
          <p className="mt-2 font-bold tracking-wide opacity-90">
            BA, B.Ed (Special), PGDCA, DECSE-ID
          </p>
          <p className="mt-3 text-base opacity-90 sm:text-lg">
            With 12 years of hands-on experience working with children with special needs, Gurpreet
            brings deep knowledge, calm patience and a genuine love for every child.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-background/15 p-4">
              <p className="font-display text-3xl font-bold sm:text-4xl">12+</p>
              <p className="opacity-90">years of experience</p>
            </div>
            <div className="rounded-2xl bg-background/15 p-4">
              <p className="font-display text-3xl font-bold sm:text-4xl">6</p>
              <p className="opacity-90">specialised therapies</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:mt-24">
        <h2 className="text-center text-3xl font-semibold text-foreground sm:text-4xl">
          Our values
        </h2>
        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ i: Icon, t, d, c, ic }) => (
            <div key={t} className={`rounded-[1.75rem] ${c} p-6 sm:p-7`}>
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl bg-background/70 ${ic}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-foreground">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 text-center sm:mt-24">
        <h2 className="text-3xl font-semibold text-foreground">Our mission</h2>
        <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
          To help every child discover their abilities while empowering families with the confidence, tools, and support to nurture their child's growth at home. We believe every child is unique, and that meaningful progress comes from celebrating small achievements, building on individual strengths, and growing one step at a time.
        </p>
      </section>

      <CallBand />
    </>
  );
}
