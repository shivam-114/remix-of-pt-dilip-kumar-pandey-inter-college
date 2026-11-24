import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { loginSchema } from "@/lib/auth-schemas";

const invalidLogin = { ok: false as const, error: "Invalid name/email or password." };

function escapeIlike(value: string) {
  return value.replace(/[\\%_]/g, (character) => `\\${character}`);
}

export const checkRegisteredName = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ fullName: z.string().trim().min(2).max(100) }).parse(input))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: profile, error } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .ilike("full_name", escapeIlike(data.fullName))
        .limit(1)
        .maybeSingle();
      if (error) return { available: false as const, reason: "error" as const };
      return profile
        ? { available: false as const, reason: "taken" as const }
        : { available: true as const };
    } catch {
      return { available: false as const, reason: "error" as const };
    }
  });

export const signInWithIdentifier = createServerFn({ method: "POST" })
  .inputValidator((input) => loginSchema.parse(input))
  .handler(async ({ data }) => {
    const identifier = data.identifier.trim();
    let email: string | null = identifier.includes("@") ? identifier : null;

    if (!email) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: profile, error } = await supabaseAdmin
        .from("profiles")
        .select("email")
        .ilike("full_name", escapeIlike(identifier))
        .limit(1)
        .maybeSingle();
      if (error) return { ok: false as const, error: "Unable to sign in right now. Please try again." };
      email = profile?.email ?? null;
    }

    if (!email) return invalidLogin;

    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];
    if (!key || !url) return { ok: false as const, error: "Unable to sign in right now. Please try again." };

    const authClient = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { data: authData, error } = await authClient.auth.signInWithPassword({
      email,
      password: data.password,
    });

    if (error || !authData.session || !authData.user) {
      if (error && /confirm/i.test(error.message)) {
        return { ok: false as const, error: "Please confirm your email first — check your inbox." };
      }
      return invalidLogin;
    }

    return {
      ok: true as const,
      accessToken: authData.session.access_token,
      refreshToken: authData.session.refresh_token,
      userId: authData.user.id,
    };
  });
