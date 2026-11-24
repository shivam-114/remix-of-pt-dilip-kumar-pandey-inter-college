import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSettings } from "@/lib/settings";
import { classOptions } from "@/lib/content";
import { Section, SectionTitle } from "./sections";

export const phoneRe = /^[+]?[0-9\s-]{10,15}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().regex(phoneRe, "Enter a valid phone number").or(z.literal("")),
  subject: z.string().trim().min(2, "Please add a subject").max(150),
  message: z.string().trim().min(5, "Message is too short").max(2000),
});

export function FieldError({ msg }: { msg?: string | undefined }) {
  return msg ? <p className="mt-1 text-xs text-destructive" role="alert">{msg}</p> : null;
}

export function ContactForm({ enquiry = false }: { enquiry?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (enquiry) {
      fd["subject"] = `Admission Enquiry – ${fd["klass"] || "General"}`;
    }
    const parsed = contactSchema.safeParse(fd);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setLoading(true);
    const { error } = await supabase.from("contact_enquiries").insert({ ...parsed.data, phone: parsed.data.phone || null });
    setLoading(false);
    if (error) { toast.error("Could not send your message. Please try again."); return; }
    toast.success(enquiry ? "Enquiry received! Our admissions team will call you soon." : "Message sent! We'll get back to you shortly.");
    form.reset();
    setDone(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div><Label htmlFor="c-name">Full name *</Label><Input id="c-name" name="name" className="mt-1.5" /><FieldError msg={errors["name"]} /></div>
      <div><Label htmlFor="c-email">Email *</Label><Input id="c-email" name="email" type="email" className="mt-1.5" /><FieldError msg={errors["email"]} /></div>
      <div><Label htmlFor="c-phone">Phone{enquiry ? " *" : ""}</Label><Input id="c-phone" name="phone" type="tel" className="mt-1.5" /><FieldError msg={errors["phone"]} /></div>
      {enquiry ? (
        <div>
          <Label htmlFor="c-klass">Class interested in</Label>
          <select id="c-klass" name="klass" className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
            {classOptions.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      ) : (
        <div><Label htmlFor="c-subject">Subject *</Label><Input id="c-subject" name="subject" className="mt-1.5" /><FieldError msg={errors["subject"]} /></div>
      )}
      <div className="sm:col-span-2"><Label htmlFor="c-message">Message *</Label><Textarea id="c-message" name="message" rows={4} className="mt-1.5" /><FieldError msg={errors["message"]} /></div>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="gold" size="lg" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {enquiry ? "Submit Enquiry" : "Send Message"}
        </Button>
        {done && <p className="text-sm font-medium text-success">Thank you — your submission has been saved.</p>}
      </div>
    </form>
  );
}

export function ContactInfo() {
  const s = useSettings();
  const items = [
    { I: MapPin, t: "Address", v: s.address },
    { I: Phone, t: "Phone", v: s.phone, h: `tel:${s.phone}` },
    { I: Mail, t: "Email", v: s.email, h: `mailto:${s.email}` },
    { I: Clock, t: "Office Hours", v: s.officeHours },
  ];
  return (
    <div className="space-y-4">
      {items.map(({ I, t, v, h }) => (
        <div key={t} className="flex gap-4 rounded-2xl bg-card p-5 shadow-card">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-gold"><I className="h-5 w-5" /></span>
          <div><p className="text-sm font-semibold text-primary">{t}</p>{h ? <a href={h} className="text-sm text-muted-foreground hover:text-primary">{v}</a> : <p className="text-sm text-muted-foreground">{v}</p>}</div>
        </div>
      ))}
    </div>
  );
}

export function EnquirySection() {
  return (
    <Section className="bg-surface">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionTitle center={false} eyebrow="Admissions 2026–27" title="Admission Enquiry" text="Share a few details and our admissions counsellor will contact you within one working day." />
          <img src="/images/library.jpg" alt="Students in the library" loading="lazy" className="mt-8 hidden aspect-[4/3] w-full rounded-2xl object-cover shadow-card lg:block" />
        </div>
        <div className="rounded-2xl bg-card p-6 shadow-card md:p-8"><ContactForm enquiry /></div>
      </div>
    </Section>
  );
}

export function ContactSection() {
  const s = useSettings();
  return (
    <Section>
      <SectionTitle eyebrow="Get in touch" title="Contact Us" />
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <ContactInfo />
        <div className="rounded-2xl bg-card p-6 shadow-card md:p-8"><ContactForm /></div>
      </div>
      {s.mapEmbedUrl && <iframe title="School location map" src={s.mapEmbedUrl} loading="lazy" className="mt-10 h-80 w-full rounded-2xl border-0 shadow-card" />}
    </Section>
  );
}
