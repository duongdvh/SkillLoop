# SkillLoop

**Learn together. Make something real.**

SkillLoop is a learning community for people who want to pick up a skill by making something practical. Choose a learning path, set a goal, break practice into small tasks, ask the AI Coach for a plan, and share your project with other learners.

**Tác giả / Author:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

## Bản giao diện tĩnh | Static interface demo

`demo/index.html` là một trang HTML tĩnh, độc lập để xem thử giao diện SkillLoop trên máy tính hoặc điện thoại. Mở trực tiếp tệp này trong trình duyệt; không cần cài Node.js hay cấu hình dịch vụ. Trang có các khu vực tổng quan, lộ trình kỹ năng, cộng đồng và nhóm học; phần tìm kiếm, lọc, thêm mục tiêu/công việc, thích bài, tham gia nhóm và đổi ngôn ngữ đều chạy trong trình duyệt.

Đây chỉ là **bản demo giao diện**, không phải phiên bản full-stack: không có đăng nhập thật, máy chủ, AI thật hay dữ liệu chia sẻ giữa người dùng. Một số thay đổi được giữ tạm trong `sessionStorage` của tab hiện tại và sẽ mất khi đóng tab.

### Mở bản demo

1. Tải hoặc clone repository về máy.
2. Mở `demo/index.html` bằng trình duyệt.
3. Dùng thanh điều hướng để chuyển giữa các khu vực; chọn `EN`/`VI` để đổi ngôn ngữ.

## Static interface demo

`demo/index.html` is a standalone HTML page for previewing the SkillLoop interface on desktop or mobile. Open the file in a browser; Node.js and service credentials are not required. It includes overview, learning paths, community, and study groups. Search, filters, sample goals/tasks, likes, joining groups, and the language switch work in the browser.

This is **only a UI demo**, not the full-stack application: it has no real sign-in, server, live AI, or shared user data. Some changes live temporarily in the current tab's `sessionStorage` and are cleared when the tab closes.

### Open the demo

1. Download or clone this repository.
2. Open `demo/index.html` in a browser.
3. Use the navigation to switch sections; choose `EN`/`VI` to change language.

## Dành cho người dùng | User guide

### Bắt đầu nhanh

1. Mở [SkillLoop trên GitHub](https://github.com/duongdvh/SkillLoop) để xem mã nguồn. Khi dự án được triển khai thành website, mở địa chỉ website đó.
2. Chọn **Khám phá ngay** hoặc **Tạo lộ trình của tôi** để vào bảng điều khiển.
3. Nếu đang ở **chế độ xem trước**, bạn có thể thử giao diện bằng dữ liệu mẫu mà chưa cần tài khoản. Dữ liệu bạn thêm chỉ còn trong phiên hiện tại; tải lại trang sẽ đưa dữ liệu về trạng thái mẫu.
4. Để dùng tài khoản và lưu dữ liệu qua các lần truy cập, cần triển khai SkillLoop với Supabase. Xem phần **Cài đặt cho chủ dự án | Project setup** bên dưới.

### 1. Tạo tài khoản hoặc đăng nhập

- Mở mục **Đăng nhập** rồi chọn **Tạo tài khoản**.
- Nhập tên hiển thị, email và mật khẩu dài ít nhất 8 ký tự.
- Nếu Supabase yêu cầu xác minh email, mở thư xác nhận rồi quay lại đăng nhập.
- Khi đã đăng nhập, tên tài khoản xuất hiện ở góc trên của không gian học. Nút tài khoản ở góc này dùng để đăng xuất.

> Đăng ký thật chỉ khả dụng sau khi chủ dự án cấu hình Supabase. Ở chế độ xem trước, tài khoản và mật khẩu không được tạo hay lưu.

### 2. Xem tổng quan và quản lý việc học

Trang **Tổng quan** là nơi theo dõi mục tiêu, công việc và hoạt động gần đây.

- Chọn **Thêm mục tiêu** để nhập kỹ năng bạn muốn học và số giờ dự kiến mỗi tuần.
- Thêm một công việc nhỏ, cụ thể vào danh sách công việc. Ví dụ: “Tạo bố cục trang giới thiệu bằng HTML”.
- Chọn vòng tròn bên cạnh công việc để đánh dấu hoàn thành; chọn lại để mở công việc.
- Dùng các thẻ thống kê trên trang để nhìn nhanh số mục tiêu và tiến độ công việc.

Mẹo: đặt mục tiêu đủ nhỏ để có thể thực hành ngay trong tuần này, rồi chia thành những việc có kết quả nhìn thấy được.

### 3. Chọn lộ trình kỹ năng

- Mở **Lộ trình kỹ năng**.
- Tìm bằng tên kỹ năng hoặc mô tả; chọn nhóm như thiết kế, công nghệ, sáng tạo hoặc đời sống để lọc.
- Xem cấp độ, số buổi và sản phẩm thực hành dự kiến.
- Chọn **Lưu vào mục tiêu** để thêm lộ trình vào mục tiêu học tập của bạn.

Lộ trình là điểm bắt đầu để bạn thực hành; hãy điều chỉnh công việc cho phù hợp với lịch và mục tiêu riêng.

### 4. Nhờ AI Coach lập kế hoạch

- Trên trang tổng quan, nhập kỹ năng hoặc kết quả bạn muốn đạt được.
- Chọn số giờ học mỗi tuần rồi gửi yêu cầu.
- Đọc các bước gợi ý, chọn một bước nhỏ để bắt đầu và thêm việc đó vào danh sách công việc nếu phù hợp.

Khi chưa cấu hình khóa OpenAI, AI Coach trả về kế hoạch mẫu để bạn xem cách dùng. Khi chạy thật, tính năng này cần tài khoản đã đăng nhập, Supabase và khóa OpenAI ở phía máy chủ. Mỗi tài khoản có giới hạn 20 lượt AI mỗi ngày.

### 5. Chia sẻ dự án với cộng đồng

- Mở **Bàn cộng đồng** rồi chọn **Chia sẻ sản phẩm**.
- Điền tên dự án, kỹ năng liên quan và mô tả ngắn về việc bạn đang làm hoặc muốn nhận góp ý.
- Đăng bài để xuất hiện trong bảng cộng đồng. Bạn có thể chọn nút trái tim để thích hoặc bỏ thích bài đăng.

Hãy mô tả rõ bạn đã thử điều gì và muốn nhận góp ý ở phần nào. Đừng đăng mật khẩu, khóa API hay thông tin riêng tư.

### 6. Tham gia nhóm học

- Mở **Nhóm học** để xem các nhóm theo kỹ năng.
- Chọn **Tham gia** để ghi nhận bạn tham gia; nút sẽ chuyển thành **Đã tham gia**.
- Chọn lại để rời nhóm.

Danh sách nhóm hiện được quản lý bởi dữ liệu của dự án; giao diện hiện chưa có chức năng tự tạo nhóm hoặc nhắn tin trong nhóm.

## For learners | User guide

### Get started

1. Visit the [SkillLoop GitHub repository](https://github.com/duongdvh/SkillLoop) for the source. Once the project is deployed, open its website URL.
2. Choose **Explore now** or **Create my path** to open the dashboard.
3. In **preview mode**, you can explore sample content without an account. Changes last only for the current page session; refreshing restores the sample state.
4. Persistent accounts and shared data require the owner to configure Supabase. See **Project setup** below.

### Create an account

Open **Sign in**, switch to **Create account**, and enter a display name, email, and password with at least 8 characters. If email confirmation is enabled, follow the link in the confirmation email, then sign in. Real accounts are unavailable until the project owner configures Supabase.

### Use the dashboard

- **Overview:** create a learning goal, choose weekly hours, add a small task, and mark tasks complete with the circle beside each item.
- **Learning paths:** search by skill or filter by category. Review the level, session count, and practice project, then save a path as a goal.
- **AI Coach:** enter a learning goal, choose weekly hours, and request a practical plan. Without an OpenAI key, the app returns a sample plan. Live AI requires a signed-in account, Supabase, and a server-side OpenAI key; the daily limit is 20 requests per account.
- **Community:** share a project with its skill and a short description. Like or unlike projects in the feed. Never post passwords, API keys, or private information.
- **Study groups:** join or leave a listed group. Group creation and in-group messaging are not available in this version.

## Cài đặt cho chủ dự án | Project setup

The steps in this section are for developers who want to run or deploy SkillLoop. Learners do not need to perform them when using an already deployed site.

### Yêu cầu | Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project for real accounts and persistent shared data
- An OpenAI API key for live AI Coach responses (optional for preview mode)

### Chạy chế độ xem trước | Run preview mode

```bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
npm install
npm run dev
```

Open `http://localhost:3000`. Without Supabase environment variables, SkillLoop loads sample data. Preview mode is useful for exploring the interface; it does not create accounts or save changes to a database.

### Bật tài khoản và dữ liệu thật | Enable accounts and persistent data

1. Create a project in Supabase and copy the project URL and publishable key.
2. Copy `.env.example` to `.env.local` in the repository root and fill in:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```

3. In the Supabase SQL Editor, run [`supabase/migrations/202612270001_initial_schema.sql`](supabase/migrations/202612270001_initial_schema.sql). This creates the tables, sample learning paths and groups, signup profile trigger, and Row Level Security policies used by the app.
4. In Supabase Authentication URL settings, set the local site URL to `http://localhost:3000` and allow the callback URL `http://localhost:3000/auth/callback`. Add the equivalent URLs for the deployed site before using production authentication.
5. Restart the development server, open `/login`, create an account, and follow email confirmation if it is enabled.

The browser-visible Supabase publishable key is intended for client applications; database access must remain protected by the migration's Row Level Security policies. Never put a Supabase service-role key in a `NEXT_PUBLIC_` variable or in the browser.

### Bật AI Coach | Enable the AI Coach

Add the following to `.env.local` to enable live AI responses:

```dotenv
OPENAI_API_KEY=your-openai-api-key
# Optional; the app has a default model.
OPENAI_MODEL=gpt-6.2-sol
```

Keep `OPENAI_API_KEY` server-side: do not add the `NEXT_PUBLIC_` prefix, commit the key, or share it in a screenshot. Live AI also requires Supabase authentication and the migration above, because request limits are stored in the database. Without the key, the Coach returns a local sample plan instead of calling OpenAI.

### Triển khai website | Deploy the website

Deploy this Next.js repository to a host that runs Node.js server routes, such as Vercel. Add the Supabase variables and, if needed, the OpenAI variables to the host's environment settings. Then add the production domain and `/auth/callback` URL to Supabase Authentication settings. GitHub stores the source code; GitHub Pages alone cannot run the app's server API routes or provide its database and authentication services.

## Quyền riêng tư và giới hạn | Privacy and limitations

- In live mode, authentication is handled by Supabase and database policies restrict user-owned data. Public community projects and the profile names needed to display them are visible to signed-in users.
- In preview mode, do not enter sensitive information. Changes are temporary and are not shared with other visitors.
- The AI Coach receives the learning goal and weekly time submitted in its request. Keep secrets and personal details out of prompts.
- SkillLoop is a learning aid, not a credential provider. Learning paths and plans are suggestions; users choose what to practice and share.

## Công nghệ | Built with

Next.js App Router, React, TypeScript, Supabase Auth and PostgreSQL, and the OpenAI Responses API for server-side AI Coach requests.
