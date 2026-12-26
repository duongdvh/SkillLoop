"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, LoaderCircle, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setError("");
    if (!configured) {
      setError("Chưa cấu hình Supabase. Tạo project và điền biến môi trường theo README để bật tài khoản thật.");
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        });
        if (authError) throw authError;
        if (!data.session) {
          setNotice("Kiểm tra email để xác nhận tài khoản, rồi đăng nhập SkillLoop.");
          setMode("signin");
        } else {
          router.push("/dashboard");
          router.refresh();
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không đăng nhập được. Thử lại nhé.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-orb auth-orb-one"/><div className="auth-orb auth-orb-two"/>
      <Link className="auth-back" href="/"><ArrowLeft size={15}/> Trang chủ</Link>
      <section className="auth-card">
        <Link className="brand auth-brand" href="/"><span className="brand-symbol">s<span>↗</span></span><span>skill<span className="brand-soft">loop</span></span></Link>
        <div className="auth-heading"><span className="auth-star"><Sparkles size={16}/></span><p className="eyebrow">BẮT ĐẦU THEO CÁCH CỦA BẠN</p><h1>{mode === "signin" ? "Chào bạn trở lại." : "Tạo không gian học."}</h1><p>{mode === "signin" ? "Tiếp tục hành trình bạn đang xây." : "Một kỹ năng mới bắt đầu từ đây."}</p></div>
        <div className="auth-switch"><button className={mode === "signin" ? "is-active" : ""} type="button" onClick={() => { setMode("signin"); setError(""); setNotice(""); }}>Đăng nhập</button><button className={mode === "signup" ? "is-active" : ""} type="button" onClick={() => { setMode("signup"); setError(""); setNotice(""); }}>Tạo tài khoản</button></div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && <label>Tên hiển thị<input autoComplete="name" maxLength={48} minLength={1} onChange={(event) => setName(event.target.value)} placeholder="Tên bạn muốn mọi người nhìn thấy" required value={name}/></label>}
          <label>Email<div className="input-with-icon"><Mail size={16}/><input autoComplete="email" onChange={(event) => setEmail(event.target.value)} placeholder="ban@example.com" required type="email" value={email}/></div></label>
          <label>Mật khẩu<div className="input-with-icon"><LockKeyhole size={16}/><input autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={8} onChange={(event) => setPassword(event.target.value)} placeholder="Ít nhất 8 ký tự" required type="password" value={password}/></div></label>
          {notice && <p className="auth-notice" role="status">{notice}</p>}{error && <p className="auth-error" role="alert">{error}</p>}
          <button className="button button-lime auth-submit" disabled={busy} type="submit">{busy ? <LoaderCircle className="spin" size={17}/> : <>{mode === "signin" ? "Vào SkillLoop" : "Tạo tài khoản"}<ArrowRight size={16}/></>}</button>
        </form>
        <p className="auth-privacy">Tài khoản được bảo vệ bởi Supabase Auth. Mỗi người chỉ truy cập dữ liệu của chính mình.</p>
        <p className="auth-author">Một dự án của <a href="https://github.com/duongdvh" target="_blank" rel="noreferrer">Hải Dương</a>.</p>
      </section>
    </main>
  );
}
