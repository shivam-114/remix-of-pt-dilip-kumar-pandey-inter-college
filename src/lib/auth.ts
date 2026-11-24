import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  return { session, user: session?.user ?? null, loading };
}

export function useIsAdmin(userId: string | undefined) {
  return useQuery({
    queryKey: ["is-admin", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: userId!, _role: "admin" });
      return !!data;
    },
  });
}

export async function dashboardPathFor(userId: string) {
  const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  return data ? "/admin" : "/dashboard";
}

const REMEMBER_KEY = "sv-remember";
const ACTIVE_KEY = "sv-session-active";
/** "Remember me" off → session is dropped when the browser is closed. */
export function setRememberMe(remember: boolean) {
  localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
  sessionStorage.setItem(ACTIVE_KEY, "1");
}
export async function enforceRememberMe() {
  if (localStorage.getItem(REMEMBER_KEY) === "0" && !sessionStorage.getItem(ACTIVE_KEY)) {
    localStorage.removeItem(REMEMBER_KEY);
    await supabase.auth.signOut();
  }
  sessionStorage.setItem(ACTIVE_KEY, "1");
}
