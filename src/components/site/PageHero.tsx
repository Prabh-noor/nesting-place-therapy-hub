import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-sun-soft">
      <div className="blob absolute -right-16 -top-16 h-56 w-56 bg-coral-soft animate-float" />
      <div className="blob absolute -bottom-20 left-10 h-40 w-40 bg-teal-soft animate-float" />
      <div className="relative mx-auto max-w-4xl px-5 py-14 text-center animate-rise md:py-20">
        <p className="font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
