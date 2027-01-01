<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# SkillLoop

Nền tảng học kỹ năng qua lộ trình, dự án và cộng đồng.


## Demo

<p align="center"><img src="docs/images/skillloop-preview.jpg" width="880" alt="SkillLoop"></p>

Ảnh xem trước có sẵn; Pages chỉ là bản mẫu.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/SkillLoop/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Dành cho người học muốn chia mục tiêu thành bài tập có thể làm và theo dõi tiến độ.

## Tính năng chính

- Lộ trình kỹ năng, mục tiêu, nhiệm vụ.
- AI Coach mẫu hoặc gọi OpenAI khi được cấu hình.
- Đăng nhập Supabase, chia sẻ/like dự án, nhóm học.

## Công nghệ sử dụng

Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase.

## Yêu cầu hệ thống và cài đặt

Windows/macOS/Linux, Node.js 20.9+, npm và Git. Chạy:

```bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
npm install
npm run dev
```

Mở http://localhost:3000/. Bản mẫu chạy không cần khóa.

## Cách dùng

Chọn lộ trình, tạo mục tiêu và task, thử AI Coach, đăng dự án hoặc tham gia nhóm khi đăng nhập. `npm run build` rồi `npm run start` cho production local.

## Cấu hình và biến môi trường

Tạo `.env.local` từ `.env.example`; dùng `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Chạy SQL [migration](supabase/migrations/202612270001_initial_schema.sql) trong Supabase SQL Editor, đặt Site URL và redirect `/auth/callback`. `OPENAI_API_KEY` và `OPENAI_MODEL` là server-side, không công khai key. GitHub Pages chỉ là demo; deploy đầy đủ qua host Next.js, cấu hình URL/auth phù hợp.

## Cấu trúc thư mục

- `src/app/`
- `src/components/`
- `src/lib/`
- `supabase/migrations/`
- `demo/`
- `docs/`
- `package.json`
- `.env.example`

## Kiểm thử

```sh
npm run lint && npm run build
```

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Demo có lưu tài khoản?** Không. Cần Supabase và RLS để dữ liệu dùng chung; AI live cần đăng nhập và khóa. Không nhập dữ liệu nhạy cảm vào demo.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/SkillLoop/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/SkillLoop/blob/552efb9cbdae1cf7398c8c880c70534f5f2575e3/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
