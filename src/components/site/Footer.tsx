import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { useSettings } from "@/lib/settings";

export function Footer() {
  const s = useSettings();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={44} />
            <span className="font-serif text-2xl font-bold">{s.schoolName}</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/75">{s.tagline}. Nurturing knowledge, character and values since 2000.</p>
          <div className="mt-5 flex gap-3">
            {[{ h: s.facebook, I: Facebook, l: "Facebook" }, { h: s.instagram, I: Instagram, l: "Instagram" }, { h: s.youtube, I: Youtube, l: "YouTube" }].map(({ h, I, l }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-gold hover:text-gold-foreground"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/academics" className="hover:text-gold">Academics</Link></li>
            <li><Link to="/admissions" className="hover:text-gold">Admissions</Link></li>
            <li><Link to="/facilities" className="hover:text-gold">Facilities</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Students & Parents</h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/apply" className="hover:text-gold">Apply Online</Link></li>
            <li><Link to="/notices" className="hover:text-gold">Notice Board</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact Us</Link></li>
            <li><Link to="/login" className="hover:text-gold">Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{s.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-gold" />{s.phone}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-gold" />{s.email}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-gold" />{s.officeHours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {s.schoolName} · CBSE Affiliation No. {s.affiliationNo} · All rights reserved.
      </div>
    </footer>
  );
}
