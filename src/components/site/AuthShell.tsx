import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { SITE_NAME } from "@/lib/seo";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary px-4 py-10">
      <div className="w-full max-w-lg fade-up">
        <Link to="/" className="mx-auto mb-6 flex max-w-md items-center justify-center gap-3 text-center">
          <Logo size={48} />
          <span className="font-serif text-xl font-bold leading-tight text-primary sm:text-2xl">{SITE_NAME}</span>
        </Link>
        <div className="rounded-2xl border bg-card p-6 shadow-lift sm:p-8">
          <h1 className="font-serif text-2xl font-bold text-primary">{title}</h1>
          <span className="gold-rule mt-3" />
          <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
        {footer && <div className="mt-5 text-center text-sm text-muted-foreground">{footer}</div>}
      </div>
    </div>
  );
}

export function FieldError({ id, msg }: { id: string; msg?: string | undefined }) {
  return msg ? <p id={id} role="alert" className="mt-1 text-xs text-destructive">{msg}</p> : null;
}
