import { MessageCircle, Phone } from "lucide-react";
import { SITE, WHATSAPP_URL } from "@/lib/site";

export function CallBand() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-secondary px-8 py-12 text-secondary-foreground md:px-14">
        <div className="blob absolute -right-10 -top-10 h-40 w-40 bg-accent/40" />
        <h2 className="relative text-3xl font-semibold md:text-4xl">Not sure where to start?</h2>
        <p className="relative mt-3 max-w-xl text-lg opacity-90">That's completely okay. Talk to us. We'll listen, answer your questions and help you find the right next step for your child.</p>
        <div className="relative mt-6 flex flex-wrap gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 font-bold text-foreground shadow-soft transition-transform hover:-translate-y-0.5"><MessageCircle className="h-5 w-5" /> WhatsApp us</a>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full border-2 border-secondary-foreground px-6 py-3 font-bold transition-colors hover:bg-secondary-foreground/10"><Phone className="h-5 w-5" /> Call us</a>
        </div>
      </div>
    </section>
  );
}
