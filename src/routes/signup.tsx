import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { seo } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, FieldError } from "@/components/site/AuthShell";
import { PasswordInput } from "@/components/site/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { signupSchema, fieldErrors, registrationClassOptions, type Errs } from "@/lib/auth-schemas";
import { checkRegisteredName } from "@/lib/auth.functions";

export const Route = createFileRoute("/signup")({
  head: () => seo("Create Account", "Register as a student or parent of PT Dilip Kumar Pandey Inter College."),
  component: SignupPage,
});

const fields = [
  { name: "fullName", label: "Full name", type: "text", auto: "name" },
  { name: "email", label: "Email address", type: "email", auto: "email" },
  { name: "phone", label: "Mobile number", type: "tel", auto: "tel" },
] as const;

function SignupPage() {
  const checkName = useServerFn(checkRegisteredName);
  const [errors, setErrors] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = signupSchema.safeParse(raw);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setBusy(true);
    const { fullName, className, email, phone, password } = parsed.data;

    try {
      const nameCheck = await checkName({ data: { fullName } });
      if (!nameCheck.available) {
        if (nameCheck.reason === "taken") {
          setErrors({ fullName: "This name is already registered. Please sign in or use a unique full name." });
        } else {
          toast.error("Unable to verify your name right now. Please try again.");
        }
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
          data: { full_name: fullName, phone, class_name: className },
        },
      });
      const exists = (error && /already|registered/i.test(error.message)) || (data.user && data.user.identities?.length === 0);
      if (exists) {
        setErrors({ email: "This email is already registered. Try signing in." });
        toast.error("Email already registered");
        return;
      }
      if (error) {
        const secondNameCheck = await checkName({ data: { fullName } });
        if (!secondNameCheck.available && secondNameCheck.reason === "taken") {
          setErrors({ fullName: "This name is already registered. Please sign in or use a unique full name." });
          return;
        }
        toast.error(error.message);
        return;
      }

      toast.success("Account created! Check your email to confirm.");
      setSentTo(email);
    } catch {
      toast.error("Unable to create your account right now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle={`We sent a confirmation link to ${sentTo}. Click it to activate your account.`} footer={<Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>}>
        <MailCheck className="mx-auto h-14 w-14 text-gold" />
      </AuthShell>
    );
  }

  const renderField = (f: (typeof fields)[number]) => (
    <div key={f.name}>
      <Label htmlFor={f.name}>{f.label}</Label>
      <Input id={f.name} name={f.name} type={f.type} autoComplete={f.auto} className="mt-1.5" aria-invalid={!!errors[f.name]} aria-describedby={`${f.name}-err`} />
      <FieldError id={`${f.name}-err`} msg={errors[f.name]} />
    </div>
  );

  return (
    <AuthShell title="Create your account" subtitle="Register as a parent or student of PT Dilip Kumar Pandey Inter College." footer={<>Already registered? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {renderField(fields[0])}
        <div>
          <Label htmlFor="className">Class</Label>
          <Select name="className">
            <SelectTrigger id="className" className="mt-1.5" aria-invalid={!!errors.className} aria-describedby="className-err">
              <SelectValue placeholder="Select your class" />
            </SelectTrigger>
            <SelectContent>
              {registrationClassOptions.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
            </SelectContent>
          </Select>
          <FieldError id="className-err" msg={errors.className} />
        </div>
        {fields.slice(1).map(renderField)}
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="mt-1.5"><PasswordInput id="password" name="password" autoComplete="new-password" aria-invalid={!!errors.password} aria-describedby="password-err" /></div>
          <FieldError id="password-err" msg={errors.password ?? undefined} />
          {!errors.password && <p className="mt-1 text-xs text-muted-foreground">At least 8 characters, with a letter and a number.</p>}
        </div>
        <div>
          <Label htmlFor="confirm">Confirm password</Label>
          <div className="mt-1.5"><PasswordInput id="confirm" name="confirm" autoComplete="new-password" aria-invalid={!!errors.confirm} aria-describedby="confirm-err" /></div>
          <FieldError id="confirm-err" msg={errors.confirm} />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />} {busy ? "Creating account…" : "Create account"}</Button>
      </form>
    </AuthShell>
  );
}
