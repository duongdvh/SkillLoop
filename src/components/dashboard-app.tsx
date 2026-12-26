"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Check, CheckCircle2,
  ChevronRight, Circle, Compass, Flame, FolderPlus, Heart, Home, LogOut, Menu, MessageCircle,
  Plus, Search, Send, Settings2, Sparkles, Target, UsersRound, X,
} from "lucide-react";

type Path = { id: string; slug: string; title: string; summary: string; category: string; level?: string; session_count: number; project_prompt?: string };
type Goal = { id: string; title: string; weekly_hours: number; status: string; level?: string; created_at?: string };
type Task = { id: string; title: string; completed_at: string | null; due_on: string | null; goal_id?: string | null };
type Group = { id: string; slug: string; name: string; skill: string; description: string; joined: boolean };
type Project = { id: string; user_id: string; author: string; skill: string; title: string; description: string; likes: number; liked?: boolean; created_at: string; sample: boolean };
type Data = { mode: "preview" | "live"; profile: { display_name: string }; paths: Path[]; goals: Goal[]; tasks: Task[]; groups: Group[]; projects: Project[] };
type Tab = "overview" | "paths" | "community" | "groups";

const categoryIcon: Record<string, string> = { design: "◒", technology: "⌘", creative: "▷", life: "✳" };
const categoryLabel: Record<string, string> = { design: "Thiết kế", technology: "Công nghệ", creative: "Sáng tạo", life: "Đời sống" };

export function DashboardApp({ preview, initialName }: { preview: boolean; initialName: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [goalOpen, setGoalOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [coachGoal, setCoachGoal] = useState("");
  const [coachHours, setCoachHours] = useState("4");
  const [coachResult, setCoachResult] = useState("");
  const [coachBusy, setCoachBusy] = useState(false);
  const [taskDraft, setTaskDraft] = useState("");
  const [newGoal, setNewGoal] = useState("");
  const [newGoalHours, setNewGoalHours] = useState("4");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectSkill, setProjectSkill] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/dashboard", { cache: "no-store" }).then(async (response) => {
      const body = await response.json();
      if (response.status === 401) { router.replace("/login"); return; }
      if (!response.ok) throw new Error(body.error || "Chưa tải được dashboard.");
      if (alive) setData(body as Data);
    }).catch((cause: unknown) => { if (alive) setError(cause instanceof Error ? cause.message : "Chưa tải được dashboard."); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [router]);

  const userName = data?.profile?.display_name || initialName;
  const completed = data?.tasks.filter((task) => Boolean(task.completed_at)).length ?? 0;
  const openTasks = data?.tasks.filter((task) => !task.completed_at).length ?? 0;
  const filteredPaths = useMemo(() => (data?.paths ?? []).filter((path) => {
    const matchesCategory = category === "all" || path.category === category;
    const matchesSearch = `${path.title} ${path.summary}`.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi"));
    return matchesCategory && matchesSearch;
  }), [data?.paths, category, search]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  async function submitGoal(event?: FormEvent<HTMLFormElement>, path?: Path) {
    event?.preventDefault();
    const title = path?.title ?? newGoal.trim();
    if (!title) return;
    setBusy(true); setError("");
    try {
      let goal: Goal;
      if (preview) {
        goal = { id: crypto.randomUUID(), title, weekly_hours: Number(path ? 4 : newGoalHours), status: "active" };
      } else {
        const response = await fetch("/api/goals", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, weeklyHours: Number(path ? 4 : newGoalHours), pathId: path?.id }) });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error);
        goal = body.goal;
      }
      setData((current) => current ? { ...current, goals: [goal, ...current.goals] } : current);
      setNewGoal(""); setGoalOpen(false); notify("Đã lưu lộ trình vào mục tiêu của bạn.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Chưa lưu được mục tiêu."); }
    finally { setBusy(false); }
  }

  async function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = taskDraft.trim(); if (!title) return;
    setBusy(true); setError("");
    try {
      let task: Task;
      if (preview) task = { id: crypto.randomUUID(), title, completed_at: null, due_on: null };
      else {
        const response = await fetch("/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) });
        const body = await response.json(); if (!response.ok) throw new Error(body.error); task = body.task;
      }
      setData((current) => current ? { ...current, tasks: [task, ...current.tasks] } : current); setTaskDraft("");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Chưa thêm được việc."); }
    finally { setBusy(false); }
  }

  async function toggleTask(task: Task) {
    const nextCompleted = !task.completed_at;
    if (!preview) {
      const response = await fetch("/api/tasks", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: task.id, completed: nextCompleted }) });
      const body = await response.json(); if (!response.ok) { setError(body.error); return; }
    }
    setData((current) => current ? { ...current, tasks: current.tasks.map((item) => item.id === task.id ? { ...item, completed_at: nextCompleted ? new Date().toISOString() : null } : item) } : current);
  }

  async function toggleGroup(group: Group) {
    if (!preview) {
      const response = await fetch(`/api/groups/${group.id}/join`, { method: group.joined ? "DELETE" : "POST" });
      const body = await response.json(); if (!response.ok) { setError(body.error); return; }
    }
    setData((current) => current ? { ...current, groups: current.groups.map((item) => item.id === group.id ? { ...item, joined: !item.joined } : item) } : current);
    notify(group.joined ? "Bạn đã rời nhóm học." : "Đã tham gia nhóm học.");
  }

  async function submitProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      let project: Project;
      if (preview) {
        project = { id: crypto.randomUUID(), user_id: "preview-user", author: userName, skill: projectSkill.trim().toUpperCase(), title: projectTitle.trim(), description: projectDescription.trim(), likes: 0, created_at: new Date().toISOString(), sample: false };
      } else {
        const response = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: projectTitle, skill: projectSkill, description: projectDescription }) });
        const body = await response.json(); if (!response.ok) throw new Error(body.error); project = body.project;
      }
      setData((current) => current ? { ...current, projects: [project, ...current.projects] } : current);
      setProjectTitle(""); setProjectSkill(""); setProjectDescription(""); setShareOpen(false); setTab("community"); notify("Đã chia sẻ sản phẩm của bạn.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Chưa đăng được dự án."); }
    finally { setBusy(false); }
  }

  async function toggleLike(project: Project) {
    if (!project.sample && !preview) {
      const response = await fetch(`/api/projects/${project.id}/like`, { method: project.liked ? "DELETE" : "POST" });
      const body = await response.json(); if (!response.ok) { setError(body.error); return; }
    }
    setData((current) => current ? { ...current, projects: current.projects.map((item) => item.id === project.id ? { ...item, likes: Math.max(0, item.likes + (item.liked ? -1 : 1)), liked: !item.liked } : item) } : current);
  }

  async function makeRoadmap(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!coachGoal.trim()) return;
    setCoachBusy(true); setCoachResult(""); setError("");
    try {
      const response = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ goal: coachGoal, weeklyHours: Number(coachHours), level: "beginner" }) });
      const body = await response.json(); if (!response.ok) throw new Error(body.error || "AI Coach chưa phản hồi.");
      setCoachResult(body.reply); if (body.mode === "preview") notify("Đang dùng lộ trình xem trước, chưa gọi API AI.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Chưa tạo được lộ trình."); }
    finally { setCoachBusy(false); }
  }

  async function signOut() {
    if (!preview) { const supabase = createClient(); await supabase.auth.signOut(); }
    router.push("/"); router.refresh();
  }

  const navigation: { id: Tab; label: string; icon: typeof Home }[] = [
    { id: "overview", label: "Tổng quan", icon: Home },
    { id: "paths", label: "Lộ trình kỹ năng", icon: Compass },
    { id: "community", label: "Bàn cộng đồng", icon: UsersRound },
    { id: "groups", label: "Nhóm học", icon: MessageCircle },
  ];

  return (
    <main className="app-frame">
      <aside className="sidebar">
        <a className="brand side-brand" href="/"><span className="brand-symbol">s<span>↗</span></span><span>skill<span className="brand-soft">loop</span></span></a>
        <div className="sidebar-label">KHÔNG GIAN CỦA BẠN</div>
        <nav className="side-nav" aria-label="Không gian học">{navigation.map(({ id, label, icon: Icon }) => <button className={tab === id ? "nav-item is-active" : "nav-item"} key={id} onClick={() => setTab(id)} type="button"><Icon size={17}/><span>{label}</span>{id === "community" && <i className="nav-count">{data?.projects.length ?? 0}</i>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="mini-quote"><Sparkles size={15}/><p>Học một chút.<br/>Làm một chút.<br/><b>Tiến xa hơn.</b></p></div><a className="profile-link" href="https://github.com/duongdvh" target="_blank" rel="noreferrer"><span className="profile-avatar">HD</span><span><b>Hải Dương</b><small>Tác giả SkillLoop</small></span><ArrowUpRight size={14}/></a></div>
      </aside>

      <section className="app-main">
        <header className="app-topbar"><div className="mobile-brand"><span className="brand-symbol">s<span>↗</span></span><b>skill<span>loop</span></b></div><div className="breadcrumb"><span>SkillLoop</span><ChevronRight size={13}/><b>{navigation.find((item) => item.id === tab)?.label}</b></div><div className="topbar-end"><span className="today-label"><CalendarDays size={14}/> {new Intl.DateTimeFormat("vi-VN", { weekday: "short", day: "numeric", month: "short" }).format(new Date())}</span><button className="avatar-button" aria-label="Đăng xuất" onClick={signOut} title="Đăng xuất"><span>{userName.trim().slice(0, 2).toUpperCase() || "HD"}</span><LogOut size={13}/></button></div></header>
        <div className="page-body">
          {preview && <div className="preview-banner"><Sparkles size={15}/><span><b>Chế độ xem trước</b> — dữ liệu mẫu chỉ lưu tạm trên trang này. Kết nối Supabase để bật tài khoản và lưu đa thiết bị.</span><a href="/login">Cấu hình đăng nhập <ArrowUpRight size={13}/></a></div>}
          {error && <div className="app-alert" role="alert">{error}<button aria-label="Đóng thông báo" onClick={() => setError("")} type="button"><X size={14}/></button></div>}
          {loading ? <div className="loading-state"><span className="loading-orb"/><p>Đang mở không gian học của bạn…</p></div> : !data ? <div className="empty-load"><h2>Chưa tải được SkillLoop.</h2><button className="button button-dark" onClick={() => location.reload()} type="button">Thử lại</button></div> : <>
            {tab === "overview" && <Overview data={data} userName={userName} onNavigate={setTab} onAddTask={addTask} taskDraft={taskDraft} setTaskDraft={setTaskDraft} onToggleTask={toggleTask} onGoal={() => setGoalOpen(true)} onCoach={makeRoadmap} coachGoal={coachGoal} setCoachGoal={setCoachGoal} coachHours={coachHours} setCoachHours={setCoachHours} coachResult={coachResult} coachBusy={coachBusy} busy={busy}/>}
              {tab === "paths" && <PathsView paths={filteredPaths} search={search} setSearch={setSearch} category={category} setCategory={setCategory} onStart={(path) => submitGoal(undefined, path)} busy={busy}/>}
            {tab === "community" && <CommunityView projects={data.projects} onShare={() => setShareOpen(true)} onLike={toggleLike} preview={preview}/>}
            {tab === "groups" && <GroupsView groups={data.groups} onToggle={toggleGroup}/>}
          </>}
        </div>
      </section>

      <nav className="mobile-nav" aria-label="Điều hướng nhanh">{navigation.slice(0, 4).map(({ id, label, icon: Icon }) => <button className={tab === id ? "is-active" : ""} key={id} onClick={() => setTab(id)} type="button"><Icon size={17}/><span>{label.replace("Lộ trình kỹ năng", "Lộ trình").replace("Bàn cộng đồng", "Cộng đồng")}</span></button>)}</nav>

      {goalOpen && <Modal title="Thêm mục tiêu học" onClose={() => setGoalOpen(false)}><form className="modal-form" onSubmit={(event) => submitGoal(event)}><label>Tên kỹ năng / mục tiêu<input autoFocus maxLength={120} minLength={2} onChange={(event) => setNewGoal(event.target.value)} placeholder="Ví dụ: học thiết kế giao diện cơ bản" required value={newGoal}/></label><label>Thời gian mỗi tuần<select onChange={(event) => setNewGoalHours(event.target.value)} value={newGoalHours}><option value="2">2 giờ</option><option value="4">4 giờ</option><option value="6">6 giờ</option><option value="8">8 giờ</option></select></label><button className="button button-lime" disabled={busy} type="submit">{busy ? "Đang lưu…" : "Lưu mục tiêu"}<ArrowUpRight size={15}/></button></form></Modal>}
      {shareOpen && <Modal title="Chia sẻ sản phẩm" subtitle="Bản nháp cũng đáng được chia sẻ. Hãy nói bạn đang học gì và muốn xin góp ý điều gì." onClose={() => setShareOpen(false)}><form className="modal-form" onSubmit={submitProject}><label>Tên dự án<input autoFocus maxLength={120} minLength={3} onChange={(event) => setProjectTitle(event.target.value)} placeholder="Ví dụ: landing page quán cà phê" required value={projectTitle}/></label><label>Kỹ năng<input maxLength={48} minLength={2} onChange={(event) => setProjectSkill(event.target.value)} placeholder="Ví dụ: UI/UX" required value={projectSkill}/></label><label>Mô tả / điều muốn xin góp ý<textarea maxLength={600} minLength={5} onChange={(event) => setProjectDescription(event.target.value)} placeholder="Bạn đang thử điều gì? Muốn mọi người góp ý phần nào?" required rows={4} value={projectDescription}/></label><button className="button button-lime" disabled={busy} type="submit">{busy ? "Đang đăng…" : "Đăng lên cộng đồng"}<ArrowUpRight size={15}/></button></form></Modal>}
      {toast && <div className="app-toast" role="status">{toast}</div>}
    </main>
  );
}

function Overview({ data, userName, onNavigate, onAddTask, taskDraft, setTaskDraft, onToggleTask, onGoal, onCoach, coachGoal, setCoachGoal, coachHours, setCoachHours, coachResult, coachBusy, busy }: {
  data: Data; userName: string; onNavigate: (tab: Tab) => void; onAddTask: (event: FormEvent<HTMLFormElement>) => void;
  taskDraft: string; setTaskDraft: (value: string) => void; onToggleTask: (task: Task) => void; onGoal: () => void;
  onCoach: (event: FormEvent<HTMLFormElement>) => void; coachGoal: string; setCoachGoal: (value: string) => void;
  coachHours: string; setCoachHours: (value: string) => void; coachResult: string; coachBusy: boolean; busy: boolean;
}) {
  const [showAllTasks, setShowAllTasks] = useState(false);
  const visibleTasks = data.tasks.slice(0, showAllTasks ? 20 : 4);
  return <div className="dashboard-view">
    <div className="dash-welcome"><div><div className="eyebrow">HÔM NAY MÌNH CÙNG TIẾN MỘT CHÚT</div><h1>Chào {userName.split(" ")[0] || "bạn"}<span className="hello-spark">✳</span></h1><p>Một bước nhỏ hôm nay cũng đưa bạn gần hơn tới kỹ năng mới.</p></div><button className="button button-lime" onClick={onGoal} type="button"><Plus size={15}/> Thêm mục tiêu</button></div>
    <div className="stat-grid"><Stat icon={Target} label="Mục tiêu đang học" value={`${data.goals.filter((goal) => goal.status === "active").length}`} note="hành trình của bạn" tone="green"/><Stat icon={CheckCircle2} label="Việc đã hoàn thành" value={`${data.tasks.filter((task) => task.completed_at).length}`} note="bước đã tiến lên" tone="lilac"/><Stat icon={UsersRound} label="Nhóm đang mở" value={`${data.groups.length}`} note="cộng đồng chờ bạn" tone="peach"/><Stat icon={Flame} label="Giờ học mỗi tuần" value={`${data.goals.reduce((sum, goal) => sum + goal.weekly_hours, 0)}`} note="giờ theo mục tiêu" tone="blue"/></div>

    <div className="dashboard-columns">
      <section className="dash-panel today-panel"><div className="panel-title-row"><div><div className="eyebrow">BẮT ĐẦU BẰNG VIỆC NHỎ</div><h2>Việc của bạn</h2></div><button className="icon-button" aria-label="Hiện tất cả việc" onClick={() => setShowAllTasks((value) => !value)} type="button"><ArrowUpRight size={16}/></button></div>
        <form className="quick-task-form" onSubmit={onAddTask}><input aria-label="Thêm việc cần làm" maxLength={180} minLength={2} onChange={(event) => setTaskDraft(event.target.value)} placeholder="Thêm một bước nhỏ vào hôm nay…" required value={taskDraft}/><button aria-label="Thêm việc" disabled={busy} type="submit"><Plus size={17}/></button></form>
        <div className="task-list">{visibleTasks.map((task)=><button className={task.completed_at ? "task-row is-done" : "task-row"} key={task.id} onClick={() => onToggleTask(task)} type="button"><span className="task-check">{task.completed_at ? <Check size={12}/> : <Circle size={14}/>}</span><span className="task-copy"><b>{task.title}</b><small>{task.due_on ? new Date(`${task.due_on}T00:00:00`).toLocaleDateString("vi-VN") : "Bước nhỏ hôm nay"}</small></span><ChevronRight size={14}/></button>)}</div>
        {data.tasks.length === 0 && <div className="blank-note">Chưa có việc nào. Thêm một bước nhỏ để bắt đầu nhé.</div>}
        <button className="plain-more" onClick={() => setShowAllTasks((value) => !value)} type="button">{showAllTasks ? "Thu gọn" : `Xem tất cả ${data.tasks.length} việc`} <ArrowRight size={13}/></button>
      </section>

      <section className="coach-panel"><div className="coach-panel-top"><span className="coach-symbol"><Sparkles size={17}/></span><span className="coach-live"><i/>AI COACH</span></div><h2>Ý tưởng của bạn.<br/><span>Một lộ trình vừa sức.</span></h2><p>Gõ kỹ năng bạn muốn khám phá. Coach sẽ gợi ý điểm bắt đầu và một sản phẩm đầu tiên.</p><form className="coach-inline-form" onSubmit={onCoach}><label className="sr-only" htmlFor="coach-goal">Kỹ năng muốn học</label><input id="coach-goal" maxLength={100} minLength={2} onChange={(event) => setCoachGoal(event.target.value)} placeholder="Ví dụ: học làm website…" required value={coachGoal}/><div className="coach-inline-bottom"><label><span>Thời gian mỗi tuần</span><select onChange={(event) => setCoachHours(event.target.value)} value={coachHours}><option value="2">2 giờ</option><option value="4">4 giờ</option><option value="6">6 giờ</option><option value="8">8 giờ</option></select></label><button aria-label="Tạo lộ trình" disabled={coachBusy} type="submit">{coachBusy ? <span className="tiny-spinner"/> : <ArrowUpRight size={17}/>}</button></div></form>{coachResult && <pre className="coach-result">{coachResult}</pre>}<div className="coach-foot"><span><Sparkles size={12}/> {data.mode === "live" ? "AI gọi qua server, tối đa 20 lượt/ngày" : "Bản xem trước · chưa gọi API AI"}</span></div></section>
    </div>

    <div className="dashboard-columns lower-columns"><section className="dash-panel goals-panel"><div className="panel-title-row"><div><div className="eyebrow">ĐIỀU BẠN ĐANG THEO ĐUỔI</div><h2>Mục tiêu học</h2></div><button className="text-action" onClick={onGoal} type="button"><Plus size={14}/> Thêm</button></div>{data.goals.length ? data.goals.slice(0, 3).map((goal,index)=><div className="goal-row" key={goal.id}><div className={`goal-badge goal-tone-${index%3}`}>{categoryIcon[data.paths[index]?.category]||"✳"}</div><div className="goal-main"><b>{goal.title}</b><small>{goal.weekly_hours} giờ / tuần · {goal.status === "active" ? "Đang học" : goal.status}</small><span className="goal-track"><i style={{ width: `${Math.min(76, 18 + completed * 12)}%` }}/></span></div><span className="goal-percent">{Math.min(76, 18 + completed * 12)}%</span></div>) : <div className="blank-note">Chọn một mục tiêu học đầu tiên.</div>}<button className="plain-more" onClick={() => onNavigate("paths")} type="button">Khám phá lộ trình <ArrowRight size={13}/></button></section>
    <section className="dash-panel groups-preview"><div className="panel-title-row"><div><div className="eyebrow">CÙNG HỌC, CÙNG LÀM</div><h2>Nhóm đang mở</h2></div><button className="icon-button" onClick={() => onNavigate("groups")} type="button" aria-label="Xem tất cả nhóm"><ArrowUpRight size={16}/></button></div>{data.groups.slice(0, 2).map((group,index)=><div className="group-mini" key={group.id}><span className={`group-mini-icon gm-${index}`}>{index===0?"⌘":index===1?"✳":"Aa"}</span><div><b>{group.name}</b><small>{group.skill} · {group.description}</small></div><span className={group.joined?"joined-dot":"group-arrow"}>{group.joined?<Check size={14}/>:<ArrowUpRight size={15}/>}</span></div>)}<button className="plain-more" onClick={() => onNavigate("groups")} type="button">Tìm bạn học cùng <ArrowRight size={13}/></button></section></div>
  </div>;
}

function Stat({ icon: Icon, label, value, note, tone }: { icon: typeof Target; label: string; value: string; note: string; tone: string }) {
  return <article className="stat-card"><span className={`stat-icon stat-${tone}`}><Icon size={16}/></span><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></article>;
}

function PathsView({ paths, search, setSearch, category, setCategory, onStart, busy }: { paths: Path[]; search: string; setSearch: (value: string) => void; category: string; setCategory: (value: string) => void; onStart: (path: Path) => void; busy: boolean }) {
  const categories = [["all","Tất cả"],["design","Thiết kế"],["technology","Công nghệ"],["creative","Sáng tạo"],["life","Đời sống"]];
  return <div className="list-page"><div className="page-intro"><div><div className="eyebrow">CHỌN MỘT ĐIỀU BẠN TÒ MÒ</div><h1>Lộ trình kỹ năng</h1><p>Mỗi lộ trình kết thúc bằng một sản phẩm nhỏ để bạn có thể chia sẻ.</p></div><span className="intro-stamp"><Compass size={17}/> 06 PATHS</span></div><div className="path-filters"><label className="app-search"><Search size={16}/><input onChange={(event) => setSearch(event.target.value)} placeholder="Tìm kỹ năng muốn học…" value={search}/></label><div className="filter-chips">{categories.map(([id,label])=><button className={category===id?"is-active":""} key={id} onClick={() => setCategory(id)} type="button">{label}</button>)}</div></div><div className="app-path-grid">{paths.map((path,index)=><article className="app-path-card" key={path.id}><div className="app-path-top"><span className={`path-icon path-color-${index%4}`}>{categoryIcon[path.category]||"✳"}</span><span className="path-level">{path.level === "some-experience" ? "ĐÃ BIẾT MỘT CHÚT" : "MỚI BẮT ĐẦU"}</span></div><div className="path-category">{categoryLabel[path.category]??path.category}</div><h2>{path.title}</h2><p>{path.summary}</p><div className="path-meta"><span><BookOpen size={13}/> {path.session_count} buổi</span><span><Target size={13}/> Có sản phẩm thực hành</span></div><button className="path-start" disabled={busy} onClick={() => onStart(path)} type="button">Lưu vào mục tiêu <ArrowUpRight size={15}/></button></article>)}</div>{paths.length===0&&<div className="blank-note path-empty">Không tìm thấy lộ trình. Hãy thử từ khóa hoặc nhóm khác.</div>}</div>;
}

function CommunityView({ projects, onShare, onLike, preview }: { projects: Project[]; onShare: () => void; onLike: (project: Project) => void; preview: boolean }) {
  return <div className="list-page"><div className="page-intro"><div><div className="eyebrow">GÓC THỰC HÀNH · BẢN NHÁP CŨNG ĐƯỢC CHÀO ĐÓN</div><h1>Bàn cộng đồng</h1><p>Đăng thứ bạn đang làm, hoặc để lại một góp ý tử tế cho người khác.</p></div><button className="button button-lime" onClick={onShare} type="button"><Plus size={15}/> Chia sẻ sản phẩm</button></div>{preview && <div className="preview-note"><Sparkles size={14}/> Bài mẫu giúp bạn xem giao diện. Bài bạn đăng được lưu tạm trong phiên xem trước.</div>}<div className="community-feed-full">{projects.map((project)=><ProjectCard key={project.id} project={project} onLike={onLike}/>)}</div>{projects.length===0&&<div className="blank-note">Chưa có bài chia sẻ. Mở màn bằng sản phẩm đầu tiên nhé.</div>}</div>;
}

function ProjectCard({ project, onLike }: { project: Project; onLike: (project: Project) => void }) {
  const date = new Date(project.created_at);
  const relative = Number.isNaN(date.valueOf()) ? "vừa xong" : new Intl.RelativeTimeFormat("vi", { numeric: "auto" }).format(-Math.max(0, Math.round((Date.now()-date.valueOf())/3600000)), "hour");
  return <article className="community-project"><div className="project-author"><span>{project.author.trim().slice(0,2).toUpperCase()}</span><div><b>{project.author}</b><small>{relative}</small></div><em>{project.skill}</em></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-bottom"><button className={project.liked?"like-button is-liked":"like-button"} onClick={() => onLike(project)} type="button"><Heart size={15}/> {project.likes} lượt thích</button><span><Sparkles size={13}/> Bản đang làm</span></div></article>;
}

function GroupsView({ groups, onToggle }: { groups: Group[]; onToggle: (group: Group) => void }) {
  return <div className="list-page"><div className="page-intro"><div><div className="eyebrow">TÌM NGƯỜI CÙNG NHỊP</div><h1>Nhóm học đang mở</h1><p>Chọn nhóm theo kỹ năng bạn muốn thử. Bạn có thể rời nhóm bất kỳ lúc nào.</p></div><span className="intro-stamp"><UsersRound size={17}/> {groups.length} NHÓM</span></div><div className="group-grid">{groups.map((group,index)=><article className="group-card" key={group.id}><div className="group-card-top"><span className={`group-card-mark gm-${index%3}`}>{index===0?"⌘":index===1?"✳":"Aa"}</span><span className="group-open"><i/> ĐANG MỞ</span></div><div className="path-category">{group.skill}</div><h2>{group.name}</h2><p>{group.description}</p><div className="group-card-foot"><span>Nhóm học cộng đồng</span><button className={group.joined?"join-group is-joined":"join-group"} onClick={() => onToggle(group)} type="button">{group.joined?"Đã tham gia":"Tham gia"}{group.joined?<Check size={14}/>:<ArrowUpRight size={14}/>}</button></div></article>)}</div></div>;
}

function Modal({ title, subtitle, onClose, children }: { title: string; subtitle?: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) { if (event.key === "Escape") onClose(); }
    window.addEventListener("keydown", closeOnEscape); return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  return <div className="modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} role="presentation"><section aria-labelledby="dialog-title" aria-modal="true" className="app-modal" role="dialog"><button className="modal-close" onClick={onClose} type="button" aria-label="Đóng"><X size={16}/></button><div className="eyebrow">SKILLLOOP</div><h2 id="dialog-title">{title}</h2>{subtitle&&<p>{subtitle}</p>}{children}</section></div>;
}
