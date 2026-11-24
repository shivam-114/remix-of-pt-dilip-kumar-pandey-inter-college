import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { seo } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, FieldError } from "@/components/site/AuthShell";
import { PasswordInput } from "@/components/site/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { loginSchema, fieldErrors, type Errs } from "@/lib/auth-schemas";
import { dashboardPathFor, setRememberMe } from "@/lib/auth";
import { signInWithIdentifier } from "@/lib/auth.functions";

export const Route = createFileRoute("/login")({
  head: () => seo("Login", "Sign in to your PT Dilip Kumar Pandey Inter College account with your registered name or email."),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const signIn = useServerFn(signInWithIdentifier);
  const [errors, setErrors] = useState<Errs>({});
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) navigate({ to: await dashboardPathFor(data.user.id), replace: true });
    });
  }, [navigate]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = loginSchema.safeParse({ identifier: f.get("identifier"), password: f.get("password") });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setBusy(true);
    setRememberMe(remember);

    try {
      const result = await signIn({ data: parsed.data });
      if (!result.ok) {
        setErrors({ form: result.error });
        toast.error(result.error);
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: result.accessToken,
        refresh_token: result.refreshToken,
      });
      if (error) {
        setErrors({ form: "Unable to save your session. Please try again." });
        toast.error("Unable to save your session. Please try again.");
        return;
      }

      toast.success("Welcome back!");
      navigate({ to: await dashboardPathFor(result.userId), replace: true });
    } catch {
      setErrors({ form: "Unable to sign in right now. Please try again." });
      toast.error("Unable to sign in right now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in with your registered name or email to access your dashboard." footer={<>New here? <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link></>}>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {errors.form && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{errors.form}</p>}
        <div>
          <Label htmlFor="identifier">Registered name or email</Label>
          <Input id="identifier" name="identifier" type="text" autoComplete="username" placeholder="Your full name or email address" className="mt-1.5" aria-invalid={!!errors.identifier} aria-describedby="identifier-err" />
          <FieldError id="identifier-err" msg={errors.identifier} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot password?</Link>
          </div>
          <div className="mt-1.5"><PasswordInput id="password" name="password" autoComplete="current-password" aria-invalid={!!errors.password} aria-describedby="password-err" /></div>
          <FieldError id="password-err" msg={errors.password} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={remember} onCheckedChange={(v) => setRemember(v === true)} /> Remember me
        </label>
        <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />} {busy ? "Signing in…" : "Sign in"}</Button>
      </form>
    </AuthShell>
  );
}
