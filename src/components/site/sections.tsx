import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import * as Icons from "lucide-react";
import { BookOpen, CalendarDays, FileText, GraduationCap, Medal, PencilRuler, Quote, Atom, Calculator, Globe2, Award, Users, Trophy, CalendarCheck, MapPin, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSettings } from "@/lib/settings";
import { useMediaUrl } from "@/lib/media";
import { academicLevels, achievements, facilities, testimonials, whyChoose } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function SectionTitle({ eyebrow, title, text, center = true, light = false }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`mt-2 text-3xl font-bold md:text-4xl ${light ? "text-primary-foreground" : "text-primary"}`}>{title}</h2>
      <span className={`gold-rule mt-4 ${center ? "mx-auto" : ""}`} />
      {text && <p className={`mt-4 ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{text}</p>}
    </div>
  );
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`py-16 md:py-24 ${className}`}><div className="mx-auto max-w-7xl px-4">{children}</div></section>;
}

const decoIcons = [BookOpen, PencilRuler, Atom, Calculator, Globe2, GraduationCap];

export function Hero() {
  const s = useSettings();
  const img = useMediaUrl(s.heroImage);
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: img ? `url(${img})` : undefined }} />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden="true">
        {decoIcons.map((I, i) => (
          <I key={i} className="float-slow absolute text-primary-foreground/10" style={{ width: 54 + (i % 3) * 18, height: 54 + (i % 3) * 18, top: `${12 + ((i * 29) % 70)}%`, right: `${6 + ((i * 17) % 40)}%`, animationDelay: `${i * 0.8}s` }} />
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-40 pt-24 md:pb-52 md:pt-36">
        <div className="max-w-2xl fade-up">
          <p className="eyebrow text-sm">Welcome to</p>
          <h1 className="mt-3 text-5xl font-bold leading-[1.05] text-primary-foreground md:text-7xl">{s.schoolName}</h1>
          <p className="mt-5 text-lg font-semibold text-gold md:text-2xl">{s.tagline}</p>
          <p className="mt-5 max-w-xl text-primary-foreground/80">Shaping young minds with knowledge, discipline and timeless values.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg"><Link to="/apply">Apply for Admission</Link></Button>
            <Button asChild variant="heroOutline" size="lg"><Link to="/about">Explore School</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const statIcons = [CalendarCheck, Users, GraduationCap, Trophy];
export function StatsCards() {
  const s = useSettings();
  return (
    <div className="relative z-10 mx-auto -mt-24 max-w-6xl px-4 md:-mt-28">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {s.stats.slice(0, 4).map((st, i) => {
          const I = statIcons[i] ?? Award;
          return (
            <div key={i} className="lift rounded-2xl bg-card p-5 text-center shadow-card md:p-7">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-gold"><I className="h-7 w-7" /></span>
              <p className="mt-4 font-serif text-2xl font-bold text-primary md:text-3xl">{st.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{st.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Welcome() {
  const s = useSettings();
  return (
    <Section>
      <SectionTitle eyebrow={`Welcome to ${s.schoolName}`} title={s.welcomeTitle} text={s.welcomeText} />
    </Section>
  );
}

export function AboutBlock() {
  const s = useSettings();
  return (
    <Section className="bg-surface">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img src="/images/classroom.jpg" alt="Students learning in a classroom" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift" />
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-gold p-5 text-gold-foreground shadow-lift md:-right-6">
            <p className="font-serif text-3xl font-bold">{s.stats[0]?.value}</p>
            <p className="text-sm font-medium">{s.stats[0]?.label}</p>
          </div>
        </div>
        <div>
          <SectionTitle center={false} eyebrow="About our school" title="A legacy of learning and values" text={s.aboutText} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["CBSE affiliated, Nursery to XII", "Science, Commerce & Humanities", "12-acre green campus", "Smart, safe classrooms"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm"><Icons.CheckCircle2 className="h-5 w-5 text-gold" />{t}</li>
            ))}
          </ul>
          <Button asChild className="mt-8"><Link to="/about">Read More</Link></Button>
        </div>
      </div>
    </Section>
  );
}

export function PrincipalMessage() {
  const s = useSettings();
  const img = useMediaUrl(s.principalImage);
  return (
    <Section>
      <div className="grid items-center gap-10 rounded-3xl bg-primary p-6 text-primary-foreground shadow-lift md:grid-cols-[320px_1fr] md:p-12">
        {img && <img src={img} alt={s.principalName} loading="lazy" className="mx-auto aspect-[4/5] w-full max-w-xs rounded-2xl object-cover ring-4 ring-gold/60" />}
        <div>
          <span className="eyebrow">Principal's Message</span>
          <Quote className="mt-4 h-10 w-10 text-gold" />
          <p className="mt-3 font-serif text-xl leading-relaxed md:text-2xl">{s.principalMessage}</p>
          <p className="mt-6 font-semibold text-gold">{s.principalName}</p>
          <p className="text-sm text-primary-foreground/70">Principal, {s.schoolName}</p>
        </div>
      </div>
    </Section>
  );
}

export function VisionMission() {
  const s = useSettings();
  return (
    <Section className="bg-surface">
      <SectionTitle eyebrow="What guides us" title="Our Vision & Mission" />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {[{ t: "Our Vision", d: s.vision, I: Icons.Eye }, { t: "Our Mission", d: s.mission, I: Icons.Target }].map(({ t, d, I }) => (
          <div key={t} className="lift rounded-2xl border-t-4 border-gold bg-card p-8 shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-gold"><I className="h-6 w-6" /></span>
            <h3 className="mt-5 text-2xl font-bold text-primary">{t}</h3>
            <p className="mt-3 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Programs() {
  return (
    <Section>
      <SectionTitle eyebrow="Academics" title="Academic Programs" text="A carefully designed CBSE journey from the first day of Nursery to the Class XII board examinations." />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {academicLevels.map((l) => (
          <Link key={l.slug} to="/academics/$level" params={{ level: l.slug }} className="lift group overflow-hidden rounded-2xl bg-card shadow-card">
            <div className="overflow-hidden"><img src={l.image} alt={l.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110" /></div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">{l.classes}</p>
              <h3 className="mt-1 text-xl font-bold text-primary">{l.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{l.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Learn more <Icons.ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function FacilitiesGrid({ limit }: { limit?: number }) {
  const list = limit ? facilities.slice(0, limit) : facilities;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((f) => {
        const I = (Icons as unknown as Record<string, Icons.LucideIcon>)[f.icon] ?? Icons.School;
        return (
          <div key={f.title} className="lift group relative overflow-hidden rounded-2xl shadow-card">
            <img src={f.image} alt={f.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold text-gold-foreground"><I className="h-5 w-5" /></span>
              <h3 className="mt-3 text-xl font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-primary-foreground/85">{f.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FacilitiesSection() {
  return (
    <Section className="bg-surface">
      <SectionTitle eyebrow="Campus" title="School Facilities" text="Modern infrastructure designed for safe, joyful and effective learning." />
      <div className="mt-12"><FacilitiesGrid limit={6} /></div>
    </Section>
  );
}

export function WhyChoose() {
  const s = useSettings();
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle light eyebrow={`Why ${s.schoolName}`} title="Why Choose Us" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((w) => {
            const I = (Icons as unknown as Record<string, Icons.LucideIcon>)[w.icon] ?? Icons.Star;
            return (
              <div key={w.title} className="lift rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-7 text-primary-foreground">
                <I className="h-10 w-10 text-gold" />
                <h3 className="mt-4 text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/75">{w.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function fmtDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function EventCard({ e }: { e: { id: string; title: string; description: string; event_date: string; location: string | null; image_url: string | null } }) {
  const img = useMediaUrl(e.image_url);
  const d = new Date(e.event_date + "T00:00:00");
  return (
    <article className="lift overflow-hidden rounded-2xl bg-card shadow-card">
      <div className="relative">
        {img ? <img src={img} alt={e.title} loading="lazy" className="aspect-[16/10] w-full object-cover" /> : <div className="aspect-[16/10] bg-muted" />}
        <div className="absolute left-4 top-4 rounded-xl bg-gold px-3 py-2 text-center text-gold-foreground shadow-card">
          <p className="text-xl font-bold leading-none">{d.getDate()}</p>
          <p className="text-xs font-semibold uppercase">{d.toLocaleString("en", { month: "short" })}</p>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-primary">{e.title}</h3>
        {e.location && <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{e.location}</p>}
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{e.description}</p>
      </div>
    </article>
  );
}

export function useEvents(limit?: number) {
  return useQuery({
    queryKey: ["events", limit],
    queryFn: async () => {
      let q = supabase.from("events").select("*").order("event_date", { ascending: true });
      if (limit) q = q.limit(limit);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
}

export function EventsSection() {
  const { data, isLoading } = useEvents(3);
  return (
    <Section>
      <SectionTitle eyebrow="What's happening" title="Latest News & Events" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {isLoading && [0, 1, 2].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />)}
        {data?.map((e) => <EventCard key={e.id} e={e} />)}
      </div>
      {data && data.length === 0 && <EmptyState text="No upcoming events right now." />}
    </Section>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
      <Icons.Inbox className="h-10 w-10 text-gold" />
      <p className="mt-3">{text}</p>
    </div>
  );
}

function NoticeAttachment({ url }: { url: string }) {
  const href = useMediaUrl(url);
  if (!href) return null;
  return <a href={href} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"><FileText className="h-4 w-4" /> View attachment</a>;
}

export function useNotices(limit?: number) {
  return useQuery({
    queryKey: ["notices", limit],
    queryFn: async () => {
      let q = supabase.from("notices").select("*").order("notice_date", { ascending: false }).order("created_at", { ascending: false });
      if (limit) q = q.limit(limit);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
}

export function NoticeCards({ limit }: { limit?: number }) {
  const { data, isLoading } = useNotices(limit);
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && [0, 1, 2].map((i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}
        {data?.map((n) => (
          <article key={n.id} className="lift relative rounded-2xl border-l-4 border-gold bg-card p-6 shadow-card">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-gold"><CalendarDays className="h-4 w-4" />{fmtDate(n.notice_date)}</p>
            <h3 className="mt-2 text-lg font-bold text-primary">{n.title}</h3>
            <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{n.description}</p>
            {n.attachment_url && <NoticeAttachment url={n.attachment_url} />}
          </article>
        ))}
      </div>
      {data && data.length === 0 && <EmptyState text="No notices have been published yet." />}
    </>
  );
}

export function NoticeSection() {
  return (
    <Section className="bg-surface">
      <SectionTitle eyebrow="Stay informed" title="Notice Board" />
      <div className="mt-12"><NoticeCards limit={3} /></div>
      <div className="mt-8 text-center"><Button asChild variant="outline"><Link to="/notices">View all notices</Link></Button></div>
    </Section>
  );
}

function GalleryTile({ g, onOpen }: { g: { title: string; image_url: string; category: string }; onOpen: (url: string, title: string) => void }) {
  const url = useMediaUrl(g.image_url);
  return (
    <button type="button" onClick={() => url && onOpen(url, g.title)} className="group relative block w-full overflow-hidden rounded-2xl shadow-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring" aria-label={`Open photo: ${g.title}`}>
      {url ? <img src={url} alt={g.title} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110" /> : <div className="aspect-square bg-muted" />}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary/90 to-transparent p-4 text-left opacity-0 transition group-hover:opacity-100">
        <p className="text-xs font-semibold text-gold">{g.category}</p>
        <p className="font-semibold text-primary-foreground">{g.title}</p>
      </div>
    </button>
  );
}

export function GalleryGrid({ limit, filter = true }: { limit?: number; filter?: boolean }) {
  const { data, isLoading } = useQuery({
    queryKey: ["gallery", limit],
    queryFn: async () => {
      let q = supabase.from("gallery_images").select("*").order("created_at", { ascending: false });
      if (limit) q = q.limit(limit);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<{ url: string; title: string } | null>(null);
  const cats = ["All", ...Array.from(new Set(data?.map((g) => g.category) ?? []))];
  const list = data?.filter((g) => cat === "All" || g.category === cat);
  return (
    <>
      {filter && cats.length > 2 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <Button key={c} size="sm" variant={c === cat ? "default" : "outline"} onClick={() => setCat(c)}>{c}</Button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {isLoading && [0, 1, 2, 3].map((i) => <Skeleton key={i} className="aspect-square rounded-2xl" />)}
        {list?.map((g) => <GalleryTile key={g.id} g={g} onOpen={(url, title) => setOpen({ url, title })} />)}
      </div>
      {data && data.length === 0 && <EmptyState text="No photos in the gallery yet." />}
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/90 p-4 fade-up" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close" className="absolute right-5 top-5 rounded-full bg-primary-foreground/10 p-2 text-primary-foreground hover:bg-primary-foreground/20" onClick={() => setOpen(null)}><X /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full max-w-5xl">
            <img src={open.url} alt={open.title} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-primary-foreground">{open.title}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export function GallerySection() {
  return (
    <Section>
      <SectionTitle eyebrow="Moments" title="Image Gallery" />
      <div className="mt-12"><GalleryGrid limit={8} filter={false} /></div>
      <div className="mt-8 text-center"><Button asChild variant="outline"><Link to="/gallery">View full gallery</Link></Button></div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section className="bg-surface">
      <SectionTitle eyebrow="Pride of the school" title="Student Achievements" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a) => (
          <div key={a.title} className="lift rounded-2xl bg-card p-6 text-center shadow-card">
            <Medal className="mx-auto h-12 w-12 text-gold" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{a.title}</p>
            <h3 className="mt-2 text-lg font-bold text-primary">{a.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  return (
    <Section>
      <SectionTitle eyebrow="Voices" title="What Parents & Alumni Say" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="lift rounded-2xl bg-card p-7 shadow-card">
            <div className="flex gap-0.5 text-gold">{[0, 1, 2, 3, 4].map((i) => <Icons.Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <blockquote className="mt-4 text-muted-foreground">"{t.text}"</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-gold">{t.name.split(" ").slice(-1)[0]?.[0]}</span>
              <span><span className="block font-semibold text-primary">{t.name}</span><span className="text-xs text-muted-foreground">{t.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function PageHero({ title, subtitle, image = "/images/campus.jpg" }: { title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 fade-up">
        <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-gold">{subtitle}</p>}
        <nav className="mt-4 text-sm text-primary-foreground/70" aria-label="Breadcrumb"><Link to="/" className="hover:text-gold">Home</Link> / <span>{title}</span></nav>
      </div>
    </section>
  );
}
