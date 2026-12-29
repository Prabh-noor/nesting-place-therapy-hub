import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Heart, MessageCircle, Phone, Sparkles, Users } from "lucide-react";
import hero from "@/assets/hero-child-play.jpg";
import { SERVICES, SITE, WHATSAPP_URL, toneClasses } from "@/lib/site";
import { CallBand } from "@/components/site/CallBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Nesting Place | Child Therapy in Ludhiana" },
      { name: "description", content: "We help children with Autism, ADHD and developmental delay by providing holistic care to the neurodiverse community. Every child deserves the opportunity to grow, learn and shine." },
      { property: "og:title", content: "The Nesting Place | Child Therapy in Ludhiana" },
      { property: "og:description", content: "A warm, safe space where children with special needs learn, grow and shine." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { n: "1", t: "Call or WhatsApp us", d: "Tell us a little about your child. No pressure, no jargon." },
  { n: "2", t: "Meet & assess", d: "We spend time with your child to understand their strengths and needs." },
  { n: "3", t: "Grow together", d: "A personal plan, regular sessions and updates you can follow at home." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="blob absolute -left-24 top-10 h-72 w-72 bg-sun-soft animate-float" />
        <div className="blob absolute right-0 top-0 h-96 w-96 bg-teal-soft" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-coral-soft px-4 py-1.5 text-sm font-bold text-primary">
              <Sparkles className="h-4 w-4" /> Child therapy centre · Dugri, Ludhiana
            </span>
            <h1 className="mt-5 text-5xl font-semibold leading-tight text-foreground md:text-6xl">
              Every child learns differently
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              We help children with Autism, ADHD and developmental delay by providing holistic care to the neurodiverse community. Every child deserves the opportunity to grow, learn and shine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-bold text-secondary-foreground shadow-soft transition-transform hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" /> WhatsApp us
              </a>
              <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5">
                <Phone className="h-5 w-5" /> Call us
              </a>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/15 px-7 py-3.5 font-bold text-foreground transition-colors hover:bg-muted">
                Explore therapies <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="relative animate-rise [animation-delay:150ms]">
            <div className="blob absolute -inset-4 bg-accent/60" />
            <img src={hero} alt="A child stacking colourful rings with a smiling therapist" width={1280} height={1024} className="relative aspect-[5/4] w-full rounded-[2.5rem] object-cover shadow-soft" />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-soft text-leaf"><Award /></span>
              <div>
                <p className="font-display font-semibold text-foreground">RCI-certified</p>
                <p className="text-sm text-muted-foreground">12 years of experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-5">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-secondary">How we help</p>
          <h2 className="mt-2 text-4xl font-semibold text-foreground">Our therapies</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}
              className={`group rounded-[1.75rem] ${toneClasses[s.tone].soft} p-7 transition-transform hover:-translate-y-1`}>
              <h3 className="text-2xl font-semibold text-foreground">{s.name}</h3>
              <p className="mt-2 text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-bold text-foreground">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
          <Link to="/contact" className="flex flex-col justify-center rounded-[1.75rem] border-2 border-dashed border-primary/40 p-7 text-center transition-colors hover:bg-coral-soft">
            <p className="font-display text-2xl font-semibold text-foreground">Not sure which one?</p>
            <p className="mt-2 text-muted-foreground">We'll help you figure it out together.</p>
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        {[
          { i: Heart, t: "Love-led care", d: "Every child is accepted, celebrated and treated with kindness.", c: "bg-berry-soft text-berry" },
          { i: Award, t: "Certified expertise", d: "Led by an RCI-certified special educator with 12 years of experience.", c: "bg-sky-soft text-sky" },
          { i: Users, t: "Family partnership", d: "Parents are part of the team, with guidance you can use at home.", c: "bg-leaf-soft text-leaf" },
        ].map(({ i: Icon, t, d, c }) => (
          <div key={t} className="rounded-[1.75rem] bg-card p-7 shadow-soft">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c}`}><Icon /></span>
            <h3 className="mt-4 text-xl font-semibold text-foreground">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-center text-4xl font-semibold text-foreground">Getting started is simple</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <span className="blob mx-auto grid h-16 w-16 place-items-center bg-accent font-display text-2xl font-bold text-accent-foreground">{s.n}</span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CallBand />
    </>
  );
}
