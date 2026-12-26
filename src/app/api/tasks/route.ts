import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước không ghi dữ liệu máy chủ." }, { status: 503 });
  try {
    const body = (await request.json()) as { title?: unknown; goalId?: unknown; dueOn?: unknown };
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (title.length < 2 || title.length > 180) return NextResponse.json({ error: "Tên việc cần từ 2 đến 180 ký tự." }, { status: 400 });
    const supabase = await createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
    const goalId = typeof body.goalId === "string" && body.goalId ? body.goalId : null;
    const dueOn = typeof body.dueOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.dueOn) ? body.dueOn : null;
    const { data, error } = await supabase.from("tasks").insert({ user_id: auth.user.id, title, goal_id: goalId, due_on: dueOn }).select("id,title,completed_at,due_on,goal_id").single();
    if (error) return NextResponse.json({ error: "Chưa lưu được công việc." }, { status: 400 });
    return NextResponse.json({ task: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!hasSupabaseEnv()) return NextResponse.json({ error: "Bản xem trước không ghi dữ liệu máy chủ." }, { status: 503 });
  try {
    const body = (await request.json()) as { id?: unknown; completed?: unknown };
    if (typeof body.id !== "string" || !/^[0-9a-f-]{36}$/i.test(body.id) || typeof body.completed !== "boolean") {
      return NextResponse.json({ error: "Yêu cầu cập nhật không hợp lệ." }, { status: 400 });
    }
    const supabase = await createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });
    const { error } = await supabase.from("tasks").update({ completed_at: body.completed ? new Date().toISOString() : null }).eq("id", body.id).eq("user_id", auth.user.id);
    if (error) return NextResponse.json({ error: "Chưa cập nhật được công việc." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Yêu cầu cập nhật không hợp lệ." }, { status: 400 });
  }
}
