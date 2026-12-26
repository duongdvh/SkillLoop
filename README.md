# SkillLoop

**Learn together. Make something real.** SkillLoop helps people turn a new skill into a practical project, get a step-by-step plan, and find a community to keep learning with.

**Author / Tác giả:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

## English

SkillLoop is a responsive, full-stack learning community. This repository contains a Next.js app with Supabase authentication and PostgreSQL storage, plus an AI Coach endpoint that calls OpenAI from the server. Without service credentials, the app opens in preview mode with sample content so the interface can still be explored.

### Features

- Browse practical learning paths and set personal goals.
- Create and complete tasks; track progress on the dashboard.
- Share projects, like community work, and join study groups.
- Sign up and sign in with email and password.
- Ask the AI Coach for a learning plan based on a goal, available time, and experience.
- Responsive layouts for phones, tablets, and desktop.

### Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. With no environment variables configured, this runs in preview mode. Preview changes are held in the current browser session; use the live setup below for shared, persistent data.

### Enable live accounts and shared data

1. Create a Supabase project and copy its project URL and publishable/anon key.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. In the Supabase SQL Editor, run `supabase/migrations/202612270001_initial_schema.sql`.
4. Set the app URL in Supabase Auth URL configuration (locally `http://localhost:3000`; add the deployed URL for production).
5. Restart the dev server and create an account. The schema enables Row Level Security for user-owned and public community data.

### Enable the AI Coach

Set `OPENAI_API_KEY` in `.env.local` to use the server-side AI Coach. `OPENAI_MODEL` is optional and defaults to `gpt-6.2-sol`. Keep this key in server environment settings only; do not prefix it with `NEXT_PUBLIC_` or commit it. Without the key, the Coach returns a clearly identified sample plan. Signed-in live users have a daily request limit enforced in the database.

### Deploy

Deploy the repository to a Node-compatible host such as Vercel, then add the Supabase and OpenAI variables in the host's environment settings and run the SQL migration in Supabase. GitHub Pages serves static files and does not run this app's server routes, authentication, or database integration.

## Tiếng Việt

SkillLoop là cộng đồng học qua thực hành, giúp người dùng biến một kỹ năng mới thành dự án thật, nhận kế hoạch từng bước và tìm nhóm cùng học. Giao diện Next.js có thể dùng tốt trên điện thoại, máy tính bảng và máy tính. Ứng dụng dùng Supabase cho tài khoản và dữ liệu chia sẻ; AI Coach gọi OpenAI từ máy chủ. Nếu chưa có khóa dịch vụ, trang mở ở chế độ xem trước với nội dung mẫu.

### Tính năng

- Khám phá lộ trình học thực tế và đặt mục tiêu cá nhân.
- Tạo, hoàn thành công việc và theo dõi tiến độ trên bảng điều khiển.
- Chia sẻ dự án, thích bài đăng của cộng đồng và tham gia nhóm học.
- Đăng ký, đăng nhập bằng email và mật khẩu.
- Nhờ AI Coach lập kế hoạch dựa trên mục tiêu, thời gian và kinh nghiệm.
- Bố cục thích ứng với điện thoại, máy tính bảng và máy tính.

### Chạy trên máy

Cần Node.js 20.9 trở lên và npm.

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`. Khi chưa cấu hình biến môi trường, ứng dụng chạy ở chế độ xem trước. Thay đổi trong chế độ này chỉ nằm trong phiên trình duyệt hiện tại; hãy cấu hình phần bên dưới để có dữ liệu lưu trữ và chia sẻ thật.

### Bật tài khoản và dữ liệu dùng chung

1. Tạo dự án Supabase, lấy URL dự án và publishable/anon key.
2. Sao chép `.env.example` thành `.env.local`, điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Mở SQL Editor trong Supabase và chạy `supabase/migrations/202612270001_initial_schema.sql`.
4. Cấu hình URL ứng dụng trong Supabase Auth (khi chạy máy là `http://localhost:3000`; thêm URL triển khai khi đưa lên mạng).
5. Khởi động lại máy chủ phát triển rồi tạo tài khoản. Cơ sở dữ liệu bật Row Level Security để bảo vệ dữ liệu cá nhân và cộng đồng.

### Bật AI Coach

Thêm `OPENAI_API_KEY` vào `.env.local` để AI Coach gọi AI từ máy chủ. Có thể đặt `OPENAI_MODEL`; mặc định là `gpt-6.2-sol`. Chỉ lưu khóa này trong biến môi trường phía máy chủ, không thêm tiền tố `NEXT_PUBLIC_` và không commit khóa lên GitHub. Khi chưa có khóa, Coach trả về kế hoạch mẫu có ghi rõ là nội dung minh họa. Tài khoản đã đăng nhập ở chế độ thật có giới hạn lượt gọi hằng ngày được kiểm soát trong cơ sở dữ liệu.

### Triển khai

Triển khai repository lên nền tảng hỗ trợ Node.js như Vercel, thêm biến môi trường Supabase/OpenAI trong cài đặt dự án và chạy migration SQL trong Supabase. GitHub Pages chỉ phục vụ tệp tĩnh, không chạy được API phía máy chủ, đăng nhập hay kết nối cơ sở dữ liệu của ứng dụng này.

## Project structure

```text
src/app/                 Next.js pages, layouts, and API routes
src/components/          Dashboard and authentication UI
src/lib/supabase/        Browser and server Supabase clients
supabase/migrations/     PostgreSQL schema, policies, and seed content
```
