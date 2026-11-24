import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { seo } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, FieldError } from "@/components/site/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({
  head: () => seo("Forgot Password", "Reset your PT Dilip Kumar Pandey Inter College account password."),
  component: ForgotPage,
});

function ForgotPage() {
  const [err, setErr] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = z.string().trim().email().safeParse(new FormData(e.currentTarget).get("email"));
    if (!r.success) { setErr("Enter a valid email address"); return; }
    setErr(undefined); setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(r.data, { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Reset link sent");
    setSent(true);
  }

  return (
    <AuthShell title={sent ? "Check your inbox" : "Forgot password?"} subtitle={sent ? "If an account exists for that email, a password reset link is on its way." : "Enter your email and we'll send you a link to reset your password."} footer={<Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>}>
      {sent ? <MailCheck className="mx-auto h-14 w-14 text-gold" /> : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <div>
            <Label htmlFor="email">Email address</Label>
            <Input id="email" name="email" type="email" autoComplete="email" className="mt-1.5" aria-invalid={!!err} aria-describedby="email-err" />
            <FieldError id="email-err" msg={err} />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />} Send reset link</Button>
        </form>
      )}
    </AuthShell>
  );
}
