# SkillLoop

**Học cùng nhau. Làm nên điều thật. | Learn together. Make something real.**

SkillLoop là ứng dụng học kỹ năng theo hướng thực hành: chọn mục tiêu, chia việc học thành các bước nhỏ, nhận gợi ý từ AI Coach và chia sẻ sản phẩm với cộng đồng.

**Tác giả / Author:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

🌐 **Website / Static preview:** [https://duongdvh.github.io/SkillLoop/](https://duongdvh.github.io/SkillLoop/)

Trang GitHub Pages là website giới thiệu tĩnh, không cần đăng nhập hay cài đặt. Ứng dụng đầy đủ trong repository dùng Next.js và cần máy chủ để chạy API, xác thực, AI và cơ sở dữ liệu. Hướng dẫn cài đặt chi tiết nằm trong hai mục có thể mở/đóng bên dưới.

The GitHub Pages site is a static project preview and needs no account or installation. The complete repository app uses Next.js and requires a server for API routes, authentication, AI, and the database. See the expandable setup guides below.

<details>
<summary>🇻🇳 Tiếng Việt · Giới thiệu và hướng dẫn cài đặt</summary>

## Dành cho người học

Website tĩnh phía trên chỉ giới thiệu dự án. Để dùng ứng dụng đầy đủ, hãy mở bản triển khai do chủ dự án vận hành hoặc tự cài theo hướng dẫn bên dưới.

Trong ứng dụng đầy đủ, bạn có thể:

- Tạo tài khoản và đăng nhập sau khi chủ dự án cấu hình Supabase.
- Tạo mục tiêu học, thêm việc nhỏ và đánh dấu tiến độ.
- Tìm, lọc lộ trình kỹ năng và lưu lộ trình làm mục tiêu.
- Nhờ AI Coach gợi ý kế hoạch. Chế độ mẫu hoạt động khi chưa cấu hình OpenAI.
- Chia sẻ dự án với cộng đồng, thích bài đăng và tham gia hoặc rời nhóm học.

## Cài đặt ứng dụng đầy đủ trên máy tính

### Yêu cầu

- Windows, macOS hoặc Linux.
- Node.js **20.9 trở lên** (khuyến nghị bản LTS) và npm.
- Git, hoặc tải ZIP từ GitHub.
- Supabase và khóa OpenAI chỉ cần nếu muốn bật tài khoản, dữ liệu trực tuyến và AI thật.

Kiểm tra Node.js và npm trong PowerShell hoặc Terminal:

~~~bash
node -v
npm -v
~~~

Nếu chưa cài Node.js, tải bản LTS từ [nodejs.org](https://nodejs.org/), cài đặt rồi mở terminal mới.

### Bước 1: Tải mã nguồn

Mở PowerShell hoặc Terminal tại thư mục muốn lưu dự án và chạy:

~~~bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
~~~

Nếu không dùng Git, mở repository, chọn **Code → Download ZIP**, giải nén, rồi mở terminal trong thư mục SkillLoop vừa giải nén.

### Bước 2: Cài thư viện và chạy bản xem trước

~~~bash
npm install
npm run dev
~~~

Mở [http://localhost:3000](http://localhost:3000). Khi chưa có biến môi trường Supabase, ứng dụng dùng dữ liệu mẫu; tài khoản và dữ liệu không được lưu lên máy chủ. Dừng server bằng Ctrl+C trong terminal.

### Bước 3: Bật tài khoản và dữ liệu dùng chung (tùy chọn)

1. Tạo project tại [Supabase](https://supabase.com/).
2. Trong phần API của project, lấy **Project URL** và **Publishable key** (khóa công khai dành cho client). Không dùng service-role key trong trình duyệt.
3. Tạo file .env.local ở thư mục gốc của SkillLoop. Sao chép tên biến từ .env.example và điền giá trị:

~~~dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
~~~

4. Trong Supabase, mở **SQL Editor**, tạo query mới, dán nội dung từ [migration tạo schema](supabase/migrations/202612270001_initial_schema.sql), rồi chạy query. Migration tạo các bảng, dữ liệu mẫu, trigger hồ sơ khi đăng ký và chính sách Row Level Security.
5. Vào **Authentication → URL Configuration**. Đặt **Site URL** là http://localhost:3000 và thêm http://localhost:3000/auth/callback vào **Redirect URLs**.
6. Khởi động lại ứng dụng bằng npm run dev, mở /login, tạo tài khoản và xác minh email nếu Supabase yêu cầu.

Sau khi sửa .env.local, hãy dừng rồi chạy lại dev server để nạp biến môi trường. Không đưa service-role key vào biến NEXT_PUBLIC_*, trình duyệt hoặc Git. Chỉ dùng publishable key ở client và giữ bảo vệ RLS đã thiết lập trong migration.

### Bước 4: Bật AI Coach thật (tùy chọn)

Thêm API key vào .env.local:

~~~dotenv
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
# Tùy chọn; nếu bỏ qua, ứng dụng dùng model mặc định
OPENAI_MODEL=gpt-6.2-sol
~~~

Khởi động lại server. Giữ OPENAI_API_KEY phía máy chủ, không thêm tiền tố NEXT_PUBLIC_ và không commit khóa. AI thật cũng cần Supabase và đăng nhập; giới hạn hiện tại là 20 yêu cầu mỗi tài khoản mỗi ngày. Nếu không cấu hình khóa, AI Coach trả về kế hoạch mẫu.

### Bước 5: Build và chạy chế độ production trên máy (tùy chọn)

~~~bash
npm run build
npm run start
~~~

Sau đó mở http://localhost:3000.

## Triển khai ứng dụng đầy đủ lên internet

GitHub Pages chỉ phục vụ nội dung tĩnh, vì vậy không thể chạy API route, đăng nhập, cơ sở dữ liệu hoặc AI phía máy chủ của SkillLoop. Để dùng các tính năng đó, triển khai repository lên host hỗ trợ Next.js/server runtime (ví dụ Vercel), cấu hình biến môi trường Supabase và OpenAI trong phần cài đặt của host, rồi thêm domain production và đường dẫn /auth/callback vào Supabase **Authentication → URL Configuration**.

## Quyền riêng tư và giới hạn

- Chế độ mẫu không lưu dữ liệu bền vững; tránh nhập thông tin nhạy cảm.
- Ở chế độ trực tuyến, Supabase xử lý xác thực và RLS bảo vệ dữ liệu theo chính sách trong migration.
- Nội dung dự án cộng đồng và tên hồ sơ liên quan hiển thị cho người dùng đã đăng nhập.
- AI Coach nhận mục tiêu học và thời lượng bạn gửi; không nhập bí mật hoặc dữ liệu cá nhân không cần thiết.
- Lộ trình và kế hoạch là gợi ý học tập, không phải chứng nhận chuyên môn.

</details>

<details>
<summary>🇬🇧 English · Overview and setup guide</summary>

## For learners

The static website above is a project preview. To use the complete app, open a deployment maintained by the project owner or install it with the instructions below.

In the full app, learners can:

- Create an account and sign in after the owner configures Supabase.
- Set learning goals, add small tasks, and track progress.
- Search and filter skill paths, then save a path as a goal.
- Ask the AI Coach for a plan. Sample mode works without an OpenAI key.
- Share projects with the community, like posts, and join or leave study groups.

## Install the full app locally

### Requirements

- Windows, macOS, or Linux.
- Node.js **20.9 or newer** (the current LTS release is recommended) and npm.
- Git, or download the repository ZIP from GitHub.
- Supabase and an OpenAI API key are only needed for accounts, shared online data, and live AI.

Check Node.js and npm in PowerShell or Terminal:

~~~bash
node -v
npm -v
~~~

If Node.js is not installed, download the LTS release from [nodejs.org](https://nodejs.org/), install it, and open a new terminal.

### Step 1: Get the source

Open PowerShell or Terminal in the folder where you want the project, then run:

~~~bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
~~~

Without Git, open the repository, choose **Code → Download ZIP**, extract it, and open a terminal in the extracted SkillLoop folder.

### Step 2: Install dependencies and start preview mode

~~~bash
npm install
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000). Without Supabase environment variables, the app uses sample data; accounts and changes are not saved to a server. Stop the server with Ctrl+C in the terminal.

### Step 3: Enable accounts and shared data (optional)

1. Create a project at [Supabase](https://supabase.com/).
2. In the project's API settings, copy the **Project URL** and **Publishable key**. Do not use the service-role key in the browser.
3. Create .env.local in the SkillLoop repository root. Copy the variable names from .env.example and fill in your values:

~~~dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
~~~

4. In Supabase, open **SQL Editor**, create a query, paste the contents of [the schema migration](supabase/migrations/202612270001_initial_schema.sql), and run it. The migration creates the tables, sample data, a signup profile trigger, and Row Level Security policies.
5. Open **Authentication → URL Configuration**. Set **Site URL** to http://localhost:3000 and add http://localhost:3000/auth/callback to **Redirect URLs**.
6. Restart the app with npm run dev, open /login, create an account, and verify your email if Supabase requires it.

After changing .env.local, stop and restart the dev server so it loads the new values. Never put a service-role key in a NEXT_PUBLIC_* variable, in the browser, or in Git. Use only the publishable key in the client and keep the migration's RLS protections enabled.

### Step 4: Enable live AI Coach (optional)

Add your API key to .env.local:

~~~dotenv
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
# Optional; the app uses a default model when omitted
OPENAI_MODEL=gpt-6.2-sol
~~~

Restart the server. Keep OPENAI_API_KEY server-side: do not add the NEXT_PUBLIC_ prefix or commit the key. Live AI also requires Supabase and sign-in; the current limit is 20 requests per account per day. Without the key, AI Coach returns a sample plan.

### Step 5: Build and run production mode locally (optional)

~~~bash
npm run build
npm run start
~~~

Then open http://localhost:3000.

## Deploy the complete app online

GitHub Pages serves static content only. It cannot run SkillLoop API routes, authentication, the database, or server-side AI. To enable these features, deploy this repository to a platform with a Next.js/server runtime (for example, Vercel), configure Supabase and OpenAI environment variables in that platform, and add the production domain plus /auth/callback to Supabase **Authentication → URL Configuration**.

## Privacy and limitations

- The sample preview does not persist data; do not enter sensitive information.
- In online mode, Supabase handles authentication and RLS protects data under the migration policies.
- Community projects and profile names shown with projects are visible to signed-in users.
- AI Coach receives the learning goal and weekly time you submit; do not include secrets or unnecessary personal data.
- Paths and plans are learning suggestions, not professional credentials.

</details>
