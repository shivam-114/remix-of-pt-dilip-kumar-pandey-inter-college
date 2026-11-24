import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/sections";
import { ContactSection } from "@/components/site/forms";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Address, phone, email and contact form for PT Dilip Kumar Pandey Inter College."),
  component: () => (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />
      <ContactSection />
    </>
  ),
});
