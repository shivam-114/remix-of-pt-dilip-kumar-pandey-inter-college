import { z } from "zod";

export type Errs = {
  form?: string;
  identifier?: string;
  email?: string;
  password?: string;
  confirm?: string;
  fullName?: string;
  className?: string;
  phone?: string;
  [k: string]: string | undefined;
};

export const registrationClassOptions = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 – Science",
  "Class 11 – Commerce",
  "Class 11 – Humanities",
  "Class 12 – Science",
  "Class 12 – Commerce",
  "Class 12 – Humanities",
] as const;

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name").max(100, "Name is too long"),
    className: z.enum(registrationClassOptions, {
      required_error: "Select your class",
      invalid_type_error: "Select a valid class",
    }),
    email: z.string().trim().email("Enter a valid email address").max(255),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    password: z.string().min(8, "Password must be at least 8 characters").max(72).regex(/[A-Za-z]/, "Include at least one letter").regex(/\d/, "Include at least one number"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords do not match" });

export const loginSchema = z.object({
  identifier: z.string().trim().min(2, "Enter your registered name or email").max(255, "Name or email is too long"),
  password: z.string().min(1, "Enter your password").max(72, "Password is too long"),
});

export function fieldErrors(err: z.ZodError): Errs {
  const out: Errs = {};
  for (const i of err.issues) {
    const k = String(i.path[0]);
    if (!out[k]) out[k] = i.message;
  }
  return out;
}
