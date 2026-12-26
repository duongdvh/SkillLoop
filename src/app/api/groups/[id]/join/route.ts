import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước chưa có database." }, { status: 503 });
  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Nhóm không hợp lệ." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
  const { error } = await supabase.from("group_members").upsert({ group_id: id, user_id: auth.user.id }, { onConflict: "group_id,user_id", ignoreDuplicates: true });
  if (error) return NextResponse.json({ error: "Chưa tham gia được nhóm." }, { status: 400 });
  return NextResponse.json({ joined: true });
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước chưa có database." }, { status: 503 });
  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Nhóm không hợp lệ." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
  const { error } = await supabase.from("group_members").delete().eq("group_id", id).eq("user_id", auth.user.id);
  if (error) return NextResponse.json({ error: "Chưa rời nhóm được." }, { status: 400 });
  return NextResponse.json({ joined: false });
}
