import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước chưa có database." }, { status: 503 });
  try {
    const body = (await request.json()) as { title?: unknown; skill?: unknown; description?: unknown };
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const skill = typeof body.skill === "string" ? body.skill.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    if (title.length < 3 || title.length > 120 || skill.length < 2 || skill.length > 48 || description.length < 5 || description.length > 600) {
      return NextResponse.json({ error: "Tên dự án, kỹ năng hoặc mô tả chưa hợp lệ." }, { status: 400 });
    }
    const supabase = await createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
    const { data, error } = await supabase.from("projects").insert({ user_id: auth.user.id, title, skill, description, visibility: "public" }).select("id,title,skill,description,created_at,user_id").single();
    if (error) return NextResponse.json({ error: "Chưa đăng được dự án." }, { status: 400 });
    return NextResponse.json({ project: { ...data, author: "Bạn", likes: 0, sample: false } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }
}
