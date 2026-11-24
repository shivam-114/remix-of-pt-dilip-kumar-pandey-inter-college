import { MessageCircle } from "lucide-react";
import { useSettings } from "@/lib/settings";

export function WhatsAppButton() {
  const s = useSettings();
  const num = s.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(`Hello ${s.schoolName}, I would like to know more about admissions.`);
  return (
    <a
      href={`https://wa.me/${num}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-success text-primary-foreground shadow-lift transition hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-success/40" />
    </a>
  );
}
