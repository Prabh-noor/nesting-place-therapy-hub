import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { SITE, WHATSAPP_URL } from "@/lib/site";
import logo from "@/assets/thenestingplace-logo.jpg.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo.url} alt="The Nesting Place logo" width={64} height={64} className="h-16 w-16 shrink-0 object-contain" />
          <span className="font-display text-lg font-semibold text-foreground sm:text-xl">The Nesting Place</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-coral-soft text-primary" }}>
              {n.label}
            </Link>
          ))}
          <a href={`tel:${SITE.phone}`} className="ml-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">
            <Phone className="h-4 w-4" /> Call us
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </nav>
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 font-semibold">{n.label}</Link>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="rounded-xl bg-secondary px-3 py-2 font-bold text-secondary-foreground">WhatsApp us</a>
          <a href={`tel:${SITE.phone}`} className="rounded-xl bg-primary px-3 py-2 font-bold text-primary-foreground">Call us</a>
        </nav>
      )}
    </header>
  );
}
