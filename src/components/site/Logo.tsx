import { GraduationCap } from "lucide-react";

export function Logo({ size = 48 }: { size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center rounded-full bg-primary text-gold ring-2 ring-gold ring-offset-2 ring-offset-background"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <GraduationCap style={{ width: size * 0.55, height: size * 0.55 }} />
    </span>
  );
}
