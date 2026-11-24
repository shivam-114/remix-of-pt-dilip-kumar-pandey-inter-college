import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, GraduationCap, LogOut, Mail, Phone, User } from "lucide-react";
import { toast } from "sonner";
import { seo } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { PageHero, Section } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => seo("My Dashboard", "Your PT Dilip Kumar Pandey Inter College account dashboard."),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["my-profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Not signed in");
      const { data: p } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return {
        name: p?.full_name || (u.user.user_metadata["full_name"] as string | undefined) || "—",
        className: p?.class_name || (u.user.user_metadata["class_name"] as string | undefined) || "Not provided",
        email: p?.email || u.user.email || "—",
        phone: p?.phone || (u.user.user_metadata["phone"] as string | undefined) || "—",
        created: p?.created_at || u.user.created_at,
      };
    },
  });

  async function logout() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    toast.success("You have been signed out");
    navigate({ to: "/login", replace: true });
  }

  const rows = [
    { icon: User, label: "Full name", value: data?.name },
    { icon: GraduationCap, label: "Class", value: data?.className },
    { icon: Mail, label: "Email address", value: data?.email },
    { icon: Phone, label: "Mobile number", value: data?.phone },
    { icon: CalendarDays, label: "Registered on", value: data && new Date(data.created).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
  ];

  return (
    <>
      <PageHero title={data ? `Welcome, ${data.name.split(" ")[0]}` : "My Dashboard"} subtitle="Your PT Dilip Kumar Pandey Inter College account details." />
      <Section>
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-6 shadow-card sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-bold text-primary">My Profile</h2>
            <Button variant="outline" onClick={logout}><LogOut className="h-4 w-4" /> Logout</Button>
          </div>
          <span className="gold-rule mt-3" />
          <dl className="mt-6 divide-y">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center gap-4 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-gold"><r.icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">{r.label}</dt>
                  <dd className="truncate font-medium">{isLoading ? <Skeleton className="mt-1 h-5 w-48" /> : r.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
