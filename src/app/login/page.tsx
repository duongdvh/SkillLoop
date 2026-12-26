import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function LoginPage() {
  return <AuthForm configured={hasSupabaseEnv()} />;
}
