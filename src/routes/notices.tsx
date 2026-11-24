import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { NoticeCards, PageHero, Section } from "@/components/site/sections";

export const Route = createFileRoute("/notices")({
  head: () => seo("Notice Board", "Latest circulars, announcements and notices from PT Dilip Kumar Pandey Inter College."),
  component: () => (
    <>
      <PageHero title="Notice Board" subtitle="Circulars and announcements" />
      <Section><NoticeCards /></Section>
    </>
  ),
});
