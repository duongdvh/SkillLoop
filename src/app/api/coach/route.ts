import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

function samplePlan(goal: string, hours: number) {
  return [
    `## Lộ trình bắt đầu: ${goal}`,
    `Bạn có khoảng ${hours} giờ mỗi tuần. Chia thời gian thành các phiên ngắn để dễ duy trì.`,
    "",
    "1. **Làm quen với nền tảng:** chọn một hướng nhỏ và ghi lại 3 khái niệm bạn cần biết.",
    "2. **Thực hành có mục tiêu:** làm một bài tập ngắn, đặt giới hạn 25–40 phút.",
    "3. **Tạo sản phẩm đầu tiên:** làm bản nháp đủ dùng, không cần hoàn hảo.",
    "4. **Chia sẻ và cải thiện:** xin một góp ý cụ thể, chọn một thay đổi rồi thử lại.",
    "",
    "Đây là lộ trình xem trước dùng mẫu cục bộ. Kết nối API AI để nhận kế hoạch cá nhân hóa sâu hơn.",
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { goal?: unknown; weeklyHours?: unknown; level?: unknown };
    const goal = typeof body.goal === "string" ? body.goal.trim() : "";
    const weeklyHours = Number(body.weeklyHours ?? 4);
    if (goal.length < 2 || goal.length > 100 || !Number.isInteger(weeklyHours) || weeklyHours < 1 || weeklyHours > 40) {
      return NextResponse.json({ error: "Nhập kỹ năng và thời gian học hợp lệ nhé." }, { status: 400 });
    }

    let userId: string | null = null;
    if (hasSupabaseEnv()) {
      const supabase = await createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return NextResponse.json({ error: "Đăng nhập để tạo lộ trình và lưu tiến độ." }, { status: 401 });
      userId = auth.user.id;
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: samplePlan(goal, weeklyHours), mode: "preview" });
    }
    if (!userId) return NextResponse.json({ error: "Hãy cấu hình Supabase Auth trước khi bật AI thật." }, { status: 503 });

    const supabase = await createClient();
    const { error: quotaError } = await supabase.rpc("consume_coach_credit");
    if (quotaError) return NextResponse.json({ error: "Bạn đã chạm giới hạn 20 lượt AI hôm nay hoặc database chưa có hàm giới hạn sử dụng." }, { status: 429 });

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
        instructions: "You are SkillLoop Coach. Answer in Vietnamese unless the user asks otherwise. Create a safe, realistic beginner learning path with 4 to 6 steps, a small real project, and one weekly reflection. Do not claim to perform actions or save user data. Be encouraging, specific, and concise.",
        input: `Skill goal: ${goal}\nWeekly hours: ${weeklyHours}\nExperience: ${body.level === "some-experience" ? "some experience" : "beginner"}\nReturn a practical learning path with milestones and one tangible project.`,
        max_output_tokens: 800,
        store: false,
      }),
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) return NextResponse.json({ error: "AI Coach chưa phản hồi được. Kiểm tra cấu hình provider hoặc thử lại." }, { status: 502 });
    const result = (await response.json()) as { output_text?: string };
    if (!result.output_text) return NextResponse.json({ error: "AI Coach chưa tạo được nội dung." }, { status: 502 });
    return NextResponse.json({ reply: result.output_text, mode: "ai" });
  } catch {
    return NextResponse.json({ error: "Máy chủ chưa xử lý được yêu cầu. Hãy thử lại sau." }, { status: 500 });
  }
}
