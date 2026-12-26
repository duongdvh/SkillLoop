import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước không ghi dữ liệu máy chủ." }, { status: 503 });
  try {
    const body = (await request.json()) as { title?: unknown; weeklyHours?: unknown; level?: unknown; pathId?: unknown };
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const weeklyHours = Number(body.weeklyHours ?? 4);
    if (title.length < 2 || title.length > 120 || !Number.isInteger(weeklyHours) || weeklyHours < 1 || weeklyHours > 40) {
      return NextResponse.json({ error: "Tên mục tiêu hoặc số giờ mỗi tuần không hợp lệ." }, { status: 400 });
    }
    const supabase = await createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
    const pathId = typeof body.pathId === "string" ? body.pathId : null;
    const { data, error } = await supabase.from("learning_goals").insert({
      user_id: auth.user.id,
      title,
      weekly_hours: weeklyHours,
      level: body.level === "some-experience" ? "some-experience" : "beginner",
      path_id: pathId,
    }).select("id,title,weekly_hours,level,status,created_at").single();
    if (error) return NextResponse.json({ error: "Chưa lưu được mục tiêu học." }, { status: 400 });
    return NextResponse.json({ goal: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }
}
