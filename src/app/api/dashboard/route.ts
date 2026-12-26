import { NextResponse } from "next/server";
import { demoGroups, demoPaths, demoProjects, demoTasks } from "@/lib/demo-data";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  if (!hasSupabaseEnv()) {
    return NextResponse.json({
      mode: "preview",
      profile: { display_name: "Học thử" },
      paths: demoPaths,
      goals: [{ id: "demo-goal", title: "Thử một kỹ năng mới", weekly_hours: 4, status: "active" }],
      tasks: demoTasks,
      groups: demoGroups.map((group) => ({ ...group, joined: false })),
      projects: demoProjects,
    });
  }

  try {
    const supabase = await createClient();
    const { data: auth, error: authError } = await supabase.auth.getUser();
    if (authError || !auth.user) return NextResponse.json({ error: "Vui lòng đăng nhập." }, { status: 401 });

    const userId = auth.user.id;
    const [profile, paths, goals, tasks, groups, memberships, projects] = await Promise.all([
      supabase.from("profiles").select("display_name").eq("id", userId).single(),
      supabase.from("learning_paths").select("id,slug,title,summary,category,level,session_count,project_prompt").eq("published", true).order("title"),
      supabase.from("learning_goals").select("id,title,weekly_hours,level,status,created_at").eq("user_id", userId).order("created_at", { ascending: false }),
      supabase.from("tasks").select("id,title,completed_at,due_on,goal_id").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
      supabase.from("study_groups").select("id,slug,name,skill,description").order("name"),
      supabase.from("group_members").select("group_id").eq("user_id", userId),
      supabase.from("projects").select("id,user_id,skill,title,description,created_at,profiles(display_name),project_likes(user_id)").eq("visibility", "public").order("created_at", { ascending: false }).limit(30),
    ]);
    const errors = [profile.error, paths.error, goals.error, tasks.error, groups.error, memberships.error, projects.error].filter(Boolean);
    if (errors.length) return NextResponse.json({ error: "Không tải được dữ liệu. Kiểm tra cấu hình database và chính sách RLS." }, { status: 500 });
    const joined = new Set((memberships.data ?? []).map((item) => item.group_id));
    const feed = (projects.data ?? []).map((project) => {
      const profileValue = Array.isArray(project.profiles) ? project.profiles[0] : project.profiles;
      return { ...project, author: profileValue?.display_name ?? "Thành viên SkillLoop", likes: project.project_likes?.length ?? 0, liked: project.project_likes?.some((like) => like.user_id === userId) ?? false, sample: false };
    });
    return NextResponse.json({
      mode: "live",
      profile: profile.data,
      paths: paths.data ?? [],
      goals: goals.data ?? [],
      tasks: tasks.data ?? [],
      groups: (groups.data ?? []).map((group) => ({ ...group, joined: joined.has(group.id) })),
      projects: feed,
    });
  } catch {
    return NextResponse.json({ error: "Máy chủ chưa sẵn sàng. Kiểm tra biến môi trường Supabase." }, { status: 500 });
  }
}
