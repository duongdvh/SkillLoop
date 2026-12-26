# SkillLoop

**Học cùng nhau. Làm nên điều thật. | Learn together. Make something real.**

SkillLoop là ứng dụng học kỹ năng theo hướng thực hành: chọn mục tiêu, chia việc học thành các bước nhỏ, nhận gợi ý từ AI Coach và chia sẻ sản phẩm với cộng đồng.

**Tác giả / Author:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

## Website tĩnh | Static website

🌐 **Mở website:** [https://duongdvh.github.io/SkillLoop/](https://duongdvh.github.io/SkillLoop/)

Trang trên GitHub Pages là website giới thiệu tĩnh, có nội dung tiếng Việt/English. Nó không cần đăng nhập hay cài đặt. Ứng dụng đầy đủ trong repository là Next.js và cần máy chủ để chạy API, xác thực, AI và cơ sở dữ liệu; xem phần cài đặt bên dưới.

The GitHub Pages site is a bilingual static project preview and needs no account or installation. The complete repository app uses Next.js and needs a server for API routes, authentication, AI, and the database; see setup below.

## 🇻🇳 Tiếng Việt

### Dành cho người học

Website tĩnh ở trên chỉ giới thiệu dự án. Để dùng ứng dụng đầy đủ, cần có một bản triển khai do chủ dự án vận hành hoặc tự cài theo hướng dẫn sau.

Trong ứng dụng đầy đủ, bạn có thể:

- Tạo tài khoản và đăng nhập sau khi chủ dự án cấu hình Supabase.
- Tạo mục tiêu học, thêm việc nhỏ và đánh dấu tiến độ.
- Tìm, lọc lộ trình kỹ năng và lưu lộ trình làm mục tiêu.
- Nhờ AI Coach gợi ý kế hoạch. Chế độ mẫu hoạt động khi chưa cấu hình OpenAI.
- Chia sẻ dự án với cộng đồng, thích bài đăng và tham gia/rời nhóm học.

### Cài đặt ứng dụng đầy đủ trên máy tính

#### Yêu cầu

- Windows, macOS hoặc Linux.
- Node.js **20.9 trở lên** (khuyến nghị bản LTS) và npm.
- Git (hoặc tải ZIP từ GitHub).
- Supabase và khóa OpenAI chỉ cần nếu muốn bật tài khoản, dữ liệu trực tuyến và AI thật.

#### Bước 1: Tải mã nguồn

Cài Git, mở Terminal/PowerShell và chạy:

\`\`\`bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
\`\`\`

Nếu không dùng Git: mở repository, chọn **Code → Download ZIP**, giải nén, sau đó mở terminal tại thư mục \`SkillLoop\`.

#### Bước 2: Cài thư viện và chạy bản xem trước

\`\`\`bash
npm install
npm run dev
\`\`\`

Mở [http://localhost:3000](http://localhost:3000). Khi không có biến môi trường Supabase, ứng dụng dùng dữ liệu mẫu; tài khoản và dữ liệu không được lưu lên máy chủ. Dừng server bằng \`Ctrl+C\`.

#### Bước 3: Bật tài khoản và dữ liệu dùng chung (tùy chọn)

1. Tạo project tại [Supabase](https://supabase.com/) và lấy **Project URL** cùng **Publishable key** (khóa công khai dành cho client).
2. Sao chép \`.env.example\` thành \`.env.local\` ở thư mục gốc. Điền:

   \`\`\`dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   \`\`\`

3. Trong Supabase, mở **SQL Editor**, chạy nội dung tệp [migration tạo schema](supabase/migrations/202612270001_initial_schema.sql). Migration thiết lập bảng, dữ liệu mẫu, trigger hồ sơ đăng ký và chính sách Row Level Security.
4. Trong **Authentication → URL Configuration**, đặt Site URL là \`http://localhost:3000\` và thêm redirect URL \`http://localhost:3000/auth/callback\`.
5. Khởi động lại \`npm run dev\`, mở \`/login\`, tạo tài khoản và xác minh email nếu Supabase yêu cầu.

Không đưa service-role key vào biến \`NEXT_PUBLIC_*\`, trình duyệt hoặc Git. Chỉ dùng publishable key ở client và giữ bảo vệ RLS đã thiết lập trong migration.

#### Bước 4: Bật AI Coach thật (tùy chọn)

Thêm vào \`.env.local\`:

\`\`\`dotenv
OPENAI_API_KEY=your-openai-api-key
# Tùy chọn; nếu bỏ qua, ứng dụng dùng model mặc định
OPENAI_MODEL=gpt-6.2-sol
\`\`\`

Khởi động lại server. Giữ \`OPENAI_API_KEY\` phía máy chủ, không thêm tiền tố \`NEXT_PUBLIC_\` và không commit khóa. AI thật cũng cần Supabase và đăng nhập; giới hạn hiện tại là 20 yêu cầu mỗi tài khoản mỗi ngày. Nếu không cấu hình khóa, AI Coach trả về kế hoạch mẫu.

#### Bước 5: Build và chạy như production trên máy

\`\`\`bash
npm run build
npm run start
\`\`\`

Sau đó mở \`http://localhost:3000\`.

### Triển khai ứng dụng đầy đủ lên internet

GitHub Pages chỉ phục vụ nội dung tĩnh, vì vậy không thể chạy API route, đăng nhập, database hoặc AI server của SkillLoop. Để dùng các tính năng đó, triển khai repository lên host hỗ trợ Next.js/server runtime (ví dụ Vercel), cấu hình các biến Supabase và OpenAI trong phần environment variables của host, rồi thêm domain production và \`/auth/callback\` vào Supabase Authentication URL Configuration.

### Quyền riêng tư và giới hạn

- Chế độ mẫu không lưu dữ liệu bền vững; tránh nhập thông tin nhạy cảm.
- Ở chế độ trực tuyến, Supabase xử lý xác thực và RLS bảo vệ dữ liệu theo chính sách trong migration.
- Nội dung dự án cộng đồng và tên hồ sơ liên quan hiển thị cho người dùng đã đăng nhập.
- AI Coach nhận mục tiêu học và thời lượng bạn gửi; không nhập bí mật hoặc dữ liệu cá nhân không cần thiết.
- Lộ trình và kế hoạch là gợi ý học tập, không phải chứng nhận chuyên môn.

## 🇬🇧 English

### For learners

The static website above is a project preview. To use the complete app, open a deployment maintained by the project owner or install it using the instructions below.

In the full app, learners can:

- Create an account and sign in after the owner configures Supabase.
- Set learning goals, add small tasks, and track progress.
- Search and filter skill paths, then save a path as a goal.
- Ask the AI Coach for a plan. Sample mode works without an OpenAI key.
- Share projects with the community, like posts, and join or leave study groups.

### Install the full app locally

#### Requirements

- Windows, macOS, or Linux.
- Node.js **20.9 or newer** (the current LTS release is recommended) and npm.
- Git, or download the repository ZIP from GitHub.
- Supabase and an OpenAI API key are only needed for accounts, shared online data, and live AI.

#### Step 1: Get the source

Install Git, open Terminal/PowerShell, and run:

\`\`\`bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
\`\`\`

Without Git, open the repository and choose **Code → Download ZIP**. Extract it and open a terminal in the \`SkillLoop\` folder.

#### Step 2: Install dependencies and start preview mode

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000). Without Supabase environment variables, the app uses sample data; accounts and changes are not saved to a server. Stop the server with \`Ctrl+C\`.

#### Step 3: Enable accounts and shared data (optional)

1. Create a project at [Supabase](https://supabase.com/) and copy its **Project URL** and **Publishable key** (the client-safe key).
2. Copy \`.env.example\` to \`.env.local\` in the repository root and add:

   \`\`\`dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   \`\`\`

3. In Supabase **SQL Editor**, run [the schema migration](supabase/migrations/202612270001_initial_schema.sql). It creates the tables, sample data, signup profile trigger, and Row Level Security policies.
4. In **Authentication → URL Configuration**, set the Site URL to \`http://localhost:3000\` and add \`http://localhost:3000/auth/callback\` as a redirect URL.
5. Restart \`npm run dev\`, open \`/login\`, create an account, and verify the email if Supabase requires it.

Never put a service-role key in a \`NEXT_PUBLIC_*\` variable, in the browser, or in Git. Use only the publishable key in the client and keep the migration's RLS protections enabled.

#### Step 4: Enable live AI Coach (optional)

Add to \`.env.local\`:

\`\`\`dotenv
OPENAI_API_KEY=your-openai-api-key
# Optional; the app uses a default model when omitted
OPENAI_MODEL=gpt-6.2-sol
\`\`\`

Restart the server. Keep \`OPENAI_API_KEY\` server-side: do not add the \`NEXT_PUBLIC_\` prefix or commit the key. Live AI also requires Supabase and sign-in; the current limit is 20 requests per account per day. Without the key, AI Coach returns a sample plan.

#### Step 5: Build and run in production mode locally

\`\`\`bash
npm run build
npm run start
\`\`\`

Then open \`http://localhost:3000\`.

### Deploy the complete app online

GitHub Pages serves static content only, so it cannot run SkillLoop's API routes, authentication, database, or server-side AI. To use those features, deploy this repository to a host with a Next.js/server runtime (for example, Vercel), add the Supabase and OpenAI environment variables in the host settings, and add the production domain plus \`/auth/callback\` to Supabase Authentication URL Configuration.

### Privacy and limitations

- Preview mode does not persist data; do not enter sensitive information.
- In online mode, Supabase handles authentication and RLS protects data under the migration's policies.
- Community projects and the profile names used to show them are visible to signed-in users.
- AI Coach receives the learning goal and weekly time you submit; do not include secrets or unnecessary personal data.
- Paths and plans are learning suggestions, not professional credentials.
