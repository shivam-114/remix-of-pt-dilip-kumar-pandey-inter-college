import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Errs } from "@/lib/auth-schemas";
import { seo } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, FieldError } from "@/components/site/AuthShell";
import { PasswordInput } from "@/components/site/PasswordInput";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reset-password")({
  head: () => seo("Reset Password", "Choose a new password for your PT Dilip Kumar Pandey Inter College account."),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Errs>({});
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password") ?? ""), confirm = String(f.get("confirm") ?? "");
    const errs: Errs = {};
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) errs.password = "At least 8 characters, with a letter and a number";
    if (password !== confirm) errs.confirm = "Passwords do not match";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { toast.error(error.message.includes("session") ? "Reset link expired. Please request a new one." : error.message); return; }
    toast.success("Password updated. Please sign in.");
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  }

  return (
    <AuthShell title="Set a new password" subtitle="Enter and confirm your new password.">
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="password">New password</Label>
          <div className="mt-1.5"><PasswordInput id="password" name="password" autoComplete="new-password" aria-describedby="password-err" /></div>
          <FieldError id="password-err" msg={errors.password} />
        </div>
        <div>
          <Label htmlFor="confirm">Confirm password</Label>
          <div className="mt-1.5"><PasswordInput id="confirm" name="confirm" autoComplete="new-password" aria-describedby="confirm-err" /></div>
          <FieldError id="confirm-err" msg={errors.confirm} />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />} Update password</Button>
      </form>
    </AuthShell>
  );
}
