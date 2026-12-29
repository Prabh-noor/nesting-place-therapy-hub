import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICES, SITE, WHATSAPP_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-foreground text-background sm:mt-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:gap-10 sm:py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold sm:text-2xl">The Nesting Place</p>
          <p className="mt-3 opacity-80">
            A safe, joyful space where every child is helped to grow at their own pace.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-accent"
          >
            <Instagram className="h-5 w-5 shrink-0" /> @thenestingplace_01
          </a>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center gap-2 font-semibold text-accent"
          >
            <Facebook className="h-5 w-5 shrink-0" /> The Nesting Place
          </a>
        </div>
        <div>
          <p className="font-display text-lg font-semibold">Services</p>
          <ul className="mt-3 space-y-2 opacity-80">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 break-words opacity-90">
          <p className="font-display text-lg font-semibold">Visit or call</p>
          <p className="flex gap-2">
            <MapPin className="h-5 w-5 shrink-0" />
            {SITE.address}
          </p>
          <a href={`tel:${SITE.phone}`} className="flex gap-2">
            <Phone className="h-5 w-5 shrink-0" />
            {SITE.phoneDisplay}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex gap-2">
            <MessageCircle className="h-5 w-5 shrink-0" />
            Message us
          </a>
          <a href={`mailto:${SITE.email}`} className="flex gap-2">
            <Mail className="h-5 w-5 shrink-0" />
            {SITE.email}
          </a>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-sm opacity-70">
          <p>© {new Date().getFullYear()} The Nesting Place, Ludhiana</p>
          <Link to="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
