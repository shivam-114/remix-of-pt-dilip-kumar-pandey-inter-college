import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, FileCheck2, UserCheck, School } from "lucide-react";
import { seo } from "@/lib/seo";
import { PageHero, Section, SectionTitle } from "@/components/site/sections";
import { EnquirySection } from "@/components/site/forms";
import { Button } from "@/components/ui/button";

const steps = [
  { I: ClipboardList, t: "Apply Online", d: "Fill in the online admission form with student and parent details." },
  { I: UserCheck, t: "Interaction", d: "A friendly interaction / assessment is scheduled for the child." },
  { I: FileCheck2, t: "Documents", d: "Submit birth certificate, TC, report card, photos and Aadhaar." },
  { I: School, t: "Confirmation", d: "Pay the fee and receive your admission confirmation." },
];

export const Route = createFileRoute("/admissions")({
  head: () => seo("Admissions", "Admission process, eligibility and online application for PT Dilip Kumar Pandey Inter College, session 2026–27."),
  component: () => (
    <>
      <PageHero title="Admissions" subtitle="Admissions open for session 2026–27" image="/images/library.jpg" />
      <Section>
        <SectionTitle eyebrow="How to join" title="Admission Process" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ I, t, d }, i) => (
            <div key={t} className="lift relative rounded-2xl bg-card p-7 shadow-card">
              <span className="absolute right-5 top-4 font-serif text-5xl font-bold text-muted">{i + 1}</span>
              <I className="h-10 w-10 text-gold" />
              <h3 className="mt-4 text-xl font-bold text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-primary p-8 text-center text-primary-foreground shadow-lift">
          <h3 className="text-2xl font-bold">Ready to begin your child's journey?</h3>
          <p className="mt-2 text-primary-foreground/80">Age criteria: Nursery 3+ years, LKG 4+ years, UKG 5+ years, Class I 6+ years as on 31st March.</p>
          <Button asChild variant="gold" size="lg" className="mt-6"><Link to="/apply">Apply Now</Link></Button>
        </div>
      </Section>
      <EnquirySection />
    </>
  ),
});
