import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Facebook, Instagram, LogIn, Mail, Menu, Phone, ShieldCheck, Youtube, X, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { useSettings } from "@/lib/settings";
import { useIsAdmin, useSession } from "@/lib/auth";
import { academicLevels } from "@/lib/content";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/academics", label: "Academics", dropdown: true },
  { to: "/admissions", label: "Admissions" },
  { to: "/facilities", label: "Facilities" },
  { to: "/notices", label: "Notice Board" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const s = useSettings();
  const [open, setOpen] = useState(false);
  const { user } = useSession();
  const { data: isAdmin } = useIsAdmin(user?.id);
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`tel:${s.phone}`} className="flex items-center gap-1.5 hover:text-gold transition-colors"><Phone className="h-3.5 w-3.5 text-gold" />{s.phone}</a>
            <a href={`mailto:${s.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-gold transition-colors"><Mail className="h-3.5 w-3.5 text-gold" />{s.email}</a>
            <span className="hidden md:flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-gold" />CBSE Affiliation No: {s.affiliationNo}</span>
          </div>
          <div className="flex items-center gap-3">
            <a href={s.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-gold transition-colors"><Facebook className="h-4 w-4" /></a>
            <a href={s.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors"><Instagram className="h-4 w-4" /></a>
            <a href={s.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-gold transition-colors"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur shadow-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <Logo size={46} />
            <span className="max-w-[190px] leading-tight sm:max-w-[300px] lg:max-w-[360px] min-[1400px]:max-w-[250px] 2xl:max-w-[290px]">
              <span className="block font-serif text-sm font-bold text-primary sm:text-base lg:text-lg">{s.schoolName}</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">CBSE Inter College</span>
            </span>
          </Link>
          <nav className="hidden min-[1400px]:flex items-center gap-1" aria-label="Main">
            {nav.map((n) =>
              "dropdown" in n ? (
                <div key={n.to} className="group relative">
                  <Link to={n.to} className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground hover:text-primary" activeProps={{ className: "text-primary" }}>
                    {n.label} <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-0 top-full w-60 translate-y-2 rounded-xl border bg-popover p-2 opacity-0 shadow-lift transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <Link to="/academics" className="block rounded-lg px-3 py-2 text-sm hover:bg-accent">Curriculum Overview</Link>
                    {academicLevels.map((l) => (
                      <Link key={l.slug} to="/academics/$level" params={{ level: l.slug }} className="block rounded-lg px-3 py-2 text-sm hover:bg-accent">
                        {l.name} <span className="text-xs text-muted-foreground">({l.classes})</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="relative rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100" activeProps={{ className: "text-primary after:scale-x-100" }}>
                  {n.label}
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="gold" className="hidden sm:inline-flex" onClick={() => navigate({ to: "/apply" })}>Apply Now</Button>
            {user ? (
              <Button variant="outline" onClick={() => navigate({ to: isAdmin ? "/admin" : "/dashboard" })}>
                <LayoutDashboard className="h-4 w-4" /> <span className="hidden sm:inline">Dashboard</span>
              </Button>
            ) : (
              <Button variant="outline" onClick={() => navigate({ to: "/login" })}>
                <LogIn className="h-4 w-4" /> <span className="hidden sm:inline">Login</span>
              </Button>
            )}
            <Button variant="ghost" size="icon" className="min-[1400px]:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="min-[1400px]:hidden border-t bg-background px-4 pb-4 fade-up" aria-label="Mobile">
            {nav.map((n) => (
              <div key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block border-b py-3 text-sm font-medium" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary" }}>{n.label}</Link>
                {"dropdown" in n && (
                  <div className="pl-4">
                    {academicLevels.map((l) => (
                      <Link key={l.slug} to="/academics/$level" params={{ level: l.slug }} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted-foreground">{l.name}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button variant="gold" className="mt-4 w-full" onClick={() => { setOpen(false); navigate({ to: "/apply" }); }}>Apply Now</Button>
          </nav>
        )}
      </header>
    </>
  );
}
