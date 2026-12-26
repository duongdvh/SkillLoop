import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DashboardApp } from "@/components/dashboard-app";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Không gian học" };

export default async function DashboardPage() {
  const configured = hasSupabaseEnv();
  let displayName = "Học thử";
  if (configured) {
    const supabase = await createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) redirect("/login");
    const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", auth.user.id).maybeSingle();
    displayName = profile?.display_name ?? auth.user.email?.split("@")[0] ?? "Bạn";
  }
  return <DashboardApp preview={!configured} initialName={displayName}/>;
}
