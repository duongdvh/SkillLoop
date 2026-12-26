import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SkillLoop — Learn together, make something real", template: "%s · SkillLoop" },
  description: "Học kỹ năng mới bằng dự án thật, cùng AI và cộng đồng SkillLoop.",
  authors: [{ name: "Hải Dương", url: "https://github.com/duongdvh" }],
  creator: "Hải Dương (@duongdvh)",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101913",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
