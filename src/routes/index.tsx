import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  Camera,
  Heart,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import hero from "@/assets/hero-child-play.jpg";
import galleryActivityRoom from "@/assets/gallery/activity-room.jpg";
import galleryLearningTable from "@/assets/gallery/learning-table.jpg";
import galleryBallPit from "@/assets/gallery/ball-pit.jpg";
import gallerySensorySwing from "@/assets/gallery/sensory-swing.jpg";
import galleryObstacleCourse from "@/assets/gallery/obstacle-course.jpg";
import galleryMotorSkills from "@/assets/gallery/motor-skills-room.jpg";
import { SERVICES, SITE, WHATSAPP_URL, toneClasses } from "@/lib/site";
import { CallBand } from "@/components/site/CallBand";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Nesting Place | Child Therapy in Ludhiana" },
      {
        name: "description",
        content:
          "We help children with Autism, ADHD and developmental delay by providing holistic care to the neurodiverse community. Every child deserves the opportunity to grow, learn and shine.",
      },
      { property: "og:title", content: "The Nesting Place | Child Therapy in Ludhiana" },
      {
        property: "og:description",
        content: "A warm, safe space where children with special needs learn, grow and shine.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    n: "1",
    t: "Call or message us",
    d: "Tell us a little about your child. No pressure, no jargon.",
  },
  {
    n: "2",
    t: "Meet & assess",
    d: "We spend time with your child to understand their strengths and needs.",
  },
  {
    n: "3",
    t: "Grow together",
    d: "A personal plan, regular sessions and updates you can follow at home.",
  },
];

const gallery = [
  {
    src: galleryActivityRoom,
    title: "Activity room",
    alt: "A colourful activity table with puzzles and a playful 'well done' wall in our therapy room",
  },
  {
    src: galleryLearningTable,
    title: "Learning table",
    alt: "A small table set with shape sorters and number cards beside an alphabet wall",
  },
  {
    src: galleryBallPit,
    title: "Ball pit",
    alt: "A colourful ball pit with red, green and yellow playpen panels",
  },
  {
    src: gallerySensorySwing,
    title: "Sensory swing",
    alt: "A blue platform swing and climbing ladder over soft mats in our sensory room",
  },
  {
    src: galleryObstacleCourse,
    title: "Movement room",
    alt: "An obstacle course with cones, a tunnel, wall ladder and exercise ball on padded mats",
  },
  {
    src: galleryMotorSkills,
    title: "Motor skills area",
    alt: "Large therapy balls and a small swing on padded mats in our movement space",
  },
];

function Index() {
  const [selectedImage, setSelectedImage] = useState<(typeof gallery)[number] | null>(null);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="blob absolute -left-24 top-10 h-72 w-72 bg-sun-soft animate-float" />
        <div className="blob absolute right-0 top-0 hidden h-96 w-96 bg-teal-soft md:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-12 md:py-24">
          <div className="animate-rise">
            <!-- <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-coral-soft px-3.5 py-1.5 text-xs font-bold text-primary sm:px-4 sm:text-sm">
              <Sparkles className="h-4 w-4 shrink-0" /> Child therapy centre · Dugri, Ludhiana
            </span> -->
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-foreground sm:text-5xl md:text-6xl">
              Every child learns differently
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">
              We help children with Autism, ADHD and developmental delay by providing holistic care
              to the neurodiverse community. Every child deserves the opportunity to grow, learn and
              shine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:px-7 sm:py-3.5"
              >
                <MessageCircle className="h-5 w-5" /> Message us
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:px-7 sm:py-3.5"
              >
                <Phone className="h-5 w-5" /> Call us
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/15 px-6 py-3 font-bold text-foreground transition-colors hover:bg-muted sm:px-7 sm:py-3.5"
              >
                Explore therapies <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="relative animate-rise [animation-delay:150ms]">
            <div className="blob absolute -inset-4 bg-accent/60" />
            <img
              src={hero}
              alt="A child stacking colourful rings with a smiling therapist"
              width={1280}
              height={1024}
              className="relative aspect-[5/4] w-full rounded-[2rem] object-cover shadow-soft sm:rounded-[2.5rem]"
            />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-soft text-leaf">
                <Award />
              </span>
              <div>
                <p className="font-display font-semibold text-foreground">RCI-certified</p>
                <p className="text-sm text-muted-foreground">12 years of experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:mt-24">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-secondary">How we help</p>
          <h2 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">Our therapies</h2>
        </div>
        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className={`group rounded-[1.75rem] ${toneClasses[s.tone].soft} p-6 transition-transform hover:-translate-y-1 sm:p-7`}
            >
              <h3 className="text-2xl font-semibold text-foreground">{s.name}</h3>
              <p className="mt-2 text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-bold text-foreground">
                Learn more{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <Link
            to="/contact"
            className="flex flex-col justify-center rounded-[1.75rem] border-2 border-dashed border-primary/40 p-6 text-center transition-colors hover:bg-coral-soft sm:p-7"
          >
            <p className="font-display text-2xl font-semibold text-foreground">
              Not sure which one?
            </p>
            <p className="mt-2 text-muted-foreground">We'll help you figure it out together.</p>
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:mt-24">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 font-bold uppercase tracking-widest text-secondary">
            <Camera className="h-4 w-4" /> Our space
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
            A peek inside our centre
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Bright, calm and full of things to explore, here's where your child will learn and play.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {gallery.map((g) => (
            <button
              key={g.title}
              type="button"
              onClick={() => setSelectedImage(g)}
              aria-label={`View larger image: ${g.title}`}
              className="group relative overflow-hidden rounded-[1.25rem] bg-muted shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:rounded-[1.75rem]"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                width={1200}
                height={1500}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-3 pt-10 text-left text-xs font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4 sm:text-sm">
                {g.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      <Dialog
        open={selectedImage !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedImage(null);
        }}
      >
        {selectedImage && (
          <DialogContent className="w-[calc(100%-2rem)] max-w-2xl gap-3 p-4 sm:p-5">
            <DialogTitle className="pr-8 text-xl">{selectedImage.title}</DialogTitle>
            <DialogDescription className="sr-only">{selectedImage.alt}</DialogDescription>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[65vh] w-full rounded-2xl bg-muted object-contain sm:max-h-[70vh]"
            />
          </DialogContent>
        )}
      </Dialog>

      <section className="mx-auto mt-16 grid max-w-6xl gap-6 px-5 sm:mt-24 md:grid-cols-3">
        {[
          {
            i: Heart,
            t: "Love-led care",
            d: "Every child is accepted, celebrated and treated with kindness.",
            c: "bg-berry-soft text-berry",
          },
          {
            i: Award,
            t: "Certified expertise",
            d: "Led by an RCI-certified special educator with 12 years of experience.",
            c: "bg-sky-soft text-sky",
          },
          {
            i: Users,
            t: "Family partnership",
            d: "Parents are part of the team, with guidance you can use at home.",
            c: "bg-leaf-soft text-leaf",
          },
        ].map(({ i: Icon, t, d, c }) => (
          <div key={t} className="rounded-[1.75rem] bg-card p-6 shadow-soft sm:p-7">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c}`}>
              <Icon />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-foreground">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:mt-24">
        <h2 className="text-center text-3xl font-semibold text-foreground sm:text-4xl">
          Getting started is simple
        </h2>
        <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <span className="blob mx-auto grid h-16 w-16 place-items-center bg-accent font-display text-2xl font-bold text-accent-foreground">
                {s.n}
              </span>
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
