import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SITE_NAME } from "@/lib/seo";

export type Stat = { value: string; label: string };
export type SiteSettings = {
  schoolName: string;
  tagline: string;
  affiliationNo: string;
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  officeHours: string;
  facebook: string;
  instagram: string;
  youtube: string;
  mapEmbedUrl: string;
  heroImage: string;
  stats: Stat[];
  welcomeTitle: string;
  welcomeText: string;
  aboutText: string;
  principalName: string;
  principalMessage: string;
  principalImage: string;
  vision: string;
  mission: string;
};

export const defaultSettings: SiteSettings = {
  schoolName: SITE_NAME,
  tagline: "CBSE Affiliated School | Nursery to XII",
  affiliationNo: "2130456",
  phone: "+91 98765 43210",
  email: "info@ptdilipkumarpandey.edu.in",
  whatsapp: "919876543210",
  address: "PT Dilip Kumar Pandey Inter College, Sector 21, Knowledge Park, Jaipur, Rajasthan 302021",
  officeHours: "Mon – Sat: 8:00 AM – 2:30 PM",
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  mapEmbedUrl: "https://www.google.com/maps?q=Jaipur%20Rajasthan&output=embed",
  heroImage: "/images/campus.jpg",
  stats: [
    { value: "25+", label: "Years of Education" },
    { value: "345000+", label: "Students" },
    { value: "120+", label: "Experienced Faculty" },
    { value: "100%", label: "Board Results" },
  ],
  welcomeTitle: "Where values meet excellence",
  welcomeText:
    "For over two decades, PT Dilip Kumar Pandey Inter College has nurtured curious minds and kind hearts. Our CBSE curriculum blends academic rigour with Indian values, sports, arts and technology — so every child grows into a confident, responsible citizen.",
  aboutText:
    "Founded in 2000, PT Dilip Kumar Pandey Inter College is a co-educational English-medium school affiliated to CBSE, New Delhi. Spread across a green 12-acre campus, we offer classes from Nursery to XII in Science, Commerce and Humanities streams, guided by a dedicated team of qualified educators.",
  principalName: "Dr. Meera Sharma",
  principalMessage:
    "Education is not merely the filling of a pail but the lighting of a fire. At PT Dilip Kumar Pandey Inter College we believe every child carries a unique spark. Our role is to protect it, nurture it and help it shine — through caring teachers, joyful learning and strong values. I warmly invite you to become part of our family.",
  principalImage: "/images/principal.jpg",
  vision:
    "To be a centre of excellence that shapes enlightened, compassionate and globally competent individuals rooted in Indian culture.",
  mission:
    "To provide holistic, value-based education through innovative teaching, a safe environment and opportunities for every learner to discover and develop their full potential.",
};

export async function fetchSettings(): Promise<SiteSettings> {
  const { data } = await supabase.from("site_settings").select("data").eq("id", "main").maybeSingle();
  const stored = (data?.data ?? {}) as Partial<SiteSettings>;
  return { ...defaultSettings, ...stored, stats: stored.stats?.length ? stored.stats : defaultSettings.stats };
}

export const settingsQuery = { queryKey: ["site_settings"], queryFn: fetchSettings, staleTime: 60_000 };

export function useSettings(): SiteSettings {
  const { data } = useQuery(settingsQuery);
  return data ?? defaultSettings;
}
