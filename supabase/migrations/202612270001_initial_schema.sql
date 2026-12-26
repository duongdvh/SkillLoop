create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'SkillLoop learner' check (char_length(display_name) between 1 and 48),
  created_at timestamptz not null default now()
);

create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  category text not null check (category in ('design','technology','creative','life')),
  level text not null default 'beginner' check (level in ('beginner','some-experience')),
  session_count smallint not null check (session_count between 1 and 60),
  project_prompt text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  path_id uuid references public.learning_paths(id) on delete set null,
  title text not null check (char_length(title) between 2 and 120),
  weekly_hours smallint not null default 4 check (weekly_hours between 1 and 40),
  level text not null default 'beginner' check (level in ('beginner','some-experience')),
  status text not null default 'active' check (status in ('active','paused','completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  goal_id uuid references public.learning_goals(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 180),
  due_on date,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.study_groups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  skill text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.group_members (
  group_id uuid not null references public.study_groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  skill text not null check (char_length(skill) between 2 and 48),
  title text not null check (char_length(title) between 3 and 120),
  description text not null check (char_length(description) between 5 and 600),
  visibility text not null default 'public' check (visibility in ('public','private')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_likes (
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (project_id, user_id)
);

create table if not exists public.project_comments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 2 and 600),
  created_at timestamptz not null default now()
);

create table if not exists public.coach_usage (
  user_id uuid not null references public.profiles(id) on delete cascade,
  usage_day date not null default current_date,
  request_count smallint not null default 0 check (request_count between 0 and 20),
  primary key (user_id, usage_day)
);

create index if not exists learning_goals_user_status_idx on public.learning_goals(user_id, status, created_at desc);
create index if not exists tasks_user_due_idx on public.tasks(user_id, due_on, created_at desc);
create index if not exists projects_feed_idx on public.projects(visibility, created_at desc);
create index if not exists comments_project_created_idx on public.project_comments(project_id, created_at);

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(left(trim(new.raw_user_meta_data ->> 'display_name'), 48), ''), 'SkillLoop learner')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_skillloop on auth.users;
create trigger on_auth_user_created_skillloop
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

create or replace function public.consume_coach_credit()
returns smallint
language plpgsql
security definer
set search_path = ''
as $$
declare next_count smallint;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  insert into public.coach_usage (user_id, usage_day, request_count)
  values ((select auth.uid()), current_date, 1)
  on conflict (user_id, usage_day) do update
    set request_count = public.coach_usage.request_count + 1
    where public.coach_usage.request_count < 20
  returning request_count into next_count;

  if next_count is null then
    raise exception 'Daily AI Coach limit reached';
  end if;
  return next_count;
end;
$$;

revoke all on function public.consume_coach_credit() from public, anon;
grant execute on function public.consume_coach_credit() to authenticated;

alter table public.profiles enable row level security;
alter table public.learning_paths enable row level security;
alter table public.learning_goals enable row level security;
alter table public.tasks enable row level security;
alter table public.study_groups enable row level security;
alter table public.group_members enable row level security;
alter table public.projects enable row level security;
alter table public.project_likes enable row level security;
alter table public.project_comments enable row level security;
alter table public.coach_usage enable row level security;

create policy "Profile names are readable by signed-in members"
  on public.profiles for select to authenticated using (true);
create policy "Users update their own profile"
  on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Published learning paths are public"
  on public.learning_paths for select to anon, authenticated using (published);

create policy "Users manage only their learning goals"
  on public.learning_goals for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users manage only their tasks"
  on public.tasks for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (goal_id is null or exists (
      select 1 from public.learning_goals g
      where g.id = goal_id and g.user_id = (select auth.uid())
    ))
  );

create policy "Study groups are public"
  on public.study_groups for select to anon, authenticated using (true);
create policy "Members read their own group memberships"
  on public.group_members for select to authenticated using ((select auth.uid()) = user_id);
create policy "Members join as themselves"
  on public.group_members for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Members leave their own groups"
  on public.group_members for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Public projects and each author's private projects are readable"
  on public.projects for select to anon, authenticated
  using (visibility = 'public' or (select auth.uid()) = user_id);
create policy "Users create their own projects"
  on public.projects for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update their own projects"
  on public.projects for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users delete their own projects"
  on public.projects for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Likes are readable for public projects"
  on public.project_likes for select to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and (p.visibility = 'public' or p.user_id = (select auth.uid()))));
create policy "Users like a project as themselves"
  on public.project_likes for insert to authenticated
  with check ((select auth.uid()) = user_id and exists (select 1 from public.projects p where p.id = project_id and p.visibility = 'public'));
create policy "Users remove their own likes"
  on public.project_likes for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Comments on public projects are readable"
  on public.project_comments for select to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and p.visibility = 'public'));
create policy "Users create comments as themselves"
  on public.project_comments for insert to authenticated
  with check ((select auth.uid()) = user_id and exists (select 1 from public.projects p where p.id = project_id and p.visibility = 'public'));
create policy "Users remove their own comments"
  on public.project_comments for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Users read their own AI usage"
  on public.coach_usage for select to authenticated using ((select auth.uid()) = user_id);

insert into public.learning_paths (slug, title, summary, category, level, session_count, project_prompt)
values
  ('ui-ux-starter','Thiết kế UI/UX từ đầu','Biến một ý tưởng nhỏ thành prototype có thể bấm thử.','design','beginner',8,'Làm prototype có thể bấm thử cho một vấn đề bạn quan tâm.'),
  ('short-video','Dựng video ngắn','Tập kể chuyện bằng khung hình, nhịp cắt và âm thanh.','creative','beginner',6,'Tạo video 30 giây kể một câu chuyện đời thường.'),
  ('first-website','Làm website đầu tiên','Từ trang tĩnh đến một sản phẩm nhỏ có người dùng.','technology','beginner',9,'Xuất bản trang giới thiệu một ý tưởng hoặc dự án cá nhân.'),
  ('photo-story','Kể chuyện bằng ảnh','Thử bố cục, ánh sáng và tạo một bộ ảnh có chủ đề.','creative','beginner',5,'Tạo một bộ 5 ảnh cùng kể một chủ đề.'),
  ('english-speaking','Tiếng Anh giao tiếp tự tin','Tập nói trong tình huống đời thường, từng chút một.','life','some-experience',10,'Ghi âm một đoạn giới thiệu bản thân dài một phút.'),
  ('content-writing','Viết nội dung cuốn hút','Tìm góc nhìn, viết bản nháp và chỉnh bằng phản hồi.','life','beginner',7,'Viết và chỉnh sửa một bài đăng ngắn cho chủ đề bạn thích.')
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, category=excluded.category, level=excluded.level, session_count=excluded.session_count, project_prompt=excluded.project_prompt;

insert into public.study_groups (slug, name, skill, description)
values
  ('first-website-together','Cùng làm website đầu tiên','Web development','Mỗi tuần một phần nhỏ · Thân thiện với người mới'),
  ('creative-corner','Creative corner: video & ảnh','Video / Photography','Chia sẻ bản nháp, góp ý nhẹ nhàng'),
  ('english-coffee-chat','English coffee chat','English speaking','Gặp trực tuyến cuối tuần · Mọi trình độ')
on conflict (slug) do update set name=excluded.name, skill=excluded.skill, description=excluded.description;
