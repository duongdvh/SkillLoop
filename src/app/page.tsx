import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Check, Compass, HeartHandshake, Sparkles, UsersRound } from "lucide-react";

const samples = [
  { label: "UI / UX", title: "Design with purpose", mark: "◒", color: "lilac" },
  { label: "WEB DEV", title: "Build your first site", mark: "⌘", color: "green" },
  { label: "CREATIVE", title: "Tell a story in 30s", mark: "▷", color: "peach" },
];

export default function HomePage() {
  return (
    <main className="landing">
      <header className="landing-header wrap">
        <Link className="brand" href="/" aria-label="SkillLoop home"><span className="brand-symbol">s<span>↗</span></span><span>skill<span className="brand-soft">loop</span></span></Link>
        <nav className="landing-nav" aria-label="Điều hướng"><a href="#how">Cách hoạt động</a><a href="#paths">Lộ trình</a><a href="#community">Cộng đồng</a></nav>
        <div className="landing-actions"><Link className="login-link" href="/login">Đăng nhập</Link><Link className="button button-dark button-sm" href="/dashboard">Khám phá ngay <ArrowUpRight size={15}/></Link></div>
      </header>

      <section className="landing-hero wrap">
        <div className="landing-copy">
          <div className="eyebrow"><span className="pulse-dot"/>HỌC KỸ NĂNG THEO CÁCH MỚI</div>
          <h1>Học điều mới.<br/><span>Làm nên điều thật.</span></h1>
          <p className="lead">Bắt đầu với điều bạn tò mò. AI giúp bạn vạch từng bước, cộng đồng giúp bạn đi đến cùng.</p>
          <div className="landing-cta"><Link className="button button-lime" href="/dashboard">Tạo lộ trình của tôi <ArrowUpRight size={16}/></Link><a className="quiet-link" href="#how">Tìm hiểu thêm <ArrowDownRight size={15}/></a></div>
          <div className="landing-proof"><div className="avatar-stack"><span>H</span><span>M</span><span>A</span><span>+</span></div><span>Một vòng lặp nhỏ: học · làm · chia sẻ · tiến bộ</span></div>
        </div>
        <div className="hero-art" aria-label="Minh họa lộ trình học kỹ năng">
          <div className="hero-halo"/><div className="hero-ring ring-one"/><div className="hero-ring ring-two"/>
          <div className="orbit-card"><div className="orbit-top"><span className="mini-dots">•••</span><small>YOUR NEXT SKILL</small></div><div className="orbit-content"><span className="orbit-icon">✳</span><h2>Design<br/>with purpose</h2><div className="orbit-progress"><span/></div><div className="orbit-meta"><span>03 / 08 SESSIONS</span><strong>+1 project</strong></div></div></div>
          <div className="floating-note note-ai"><span className="float-icon"><Sparkles size={14}/></span><b>AI coach</b><small>your pace, your path</small></div>
          <div className="floating-note note-share"><span className="float-icon lilac-float"><ArrowUpRight size={14}/></span><b>show what you made</b></div><span className="art-flare">✳</span>
        </div>
      </section>

      <section className="loop-strip wrap" id="how"><div><span>01</span><b>Chọn điều tò mò</b></div><i/><div><span>02</span><b>Thực hành từng chút</b></div><i/><div><span>03</span><b>Chia sẻ để tiến xa</b></div></section>

      <section className="landing-section wrap" id="paths"><div className="section-heading"><div><div className="eyebrow">BẮT ĐẦU TỪ ĐÂU CŨNG ĐƯỢC</div><h2>Một kỹ năng mới đang gọi bạn.</h2><p>Chọn lộ trình ngắn, làm sản phẩm đầu tiên, rồi phát triển theo nhịp của mình.</p></div><Link className="quiet-link" href="/dashboard">Xem tất cả <ArrowRight size={15}/></Link></div><div className="sample-grid">{samples.map((sample)=><article className="sample-path" key={sample.label}><div className={`sample-mark ${sample.color}`}>{sample.mark}</div><span className="sample-label">{sample.label}</span><h3>{sample.title}</h3><p>Đường đi ngắn, có bài thực hành và sản phẩm để chia sẻ.</p><Link href="/dashboard">Xem lộ trình <ArrowUpRight size={14}/></Link></article>)}</div></section>

      <section className="features wrap" id="community"><div className="features-lead"><div className="eyebrow">HỌC CÙNG NHAU VUI HƠN</div><h2>Không chỉ xem bài.<br/><span>Hãy cùng tạo ra.</span></h2><p>Mỗi bước học dẫn đến một thứ bạn có thể chia sẻ. Cộng đồng góp ý, AI giúp bạn biết nên thử gì tiếp.</p><Link className="button button-lime" href="/dashboard">Vào SkillLoop <ArrowUpRight size={15}/></Link></div><div className="feature-list"><article><span><BrainCircuit size={19}/></span><div><h3>AI coach theo mục tiêu</h3><p>Tách kỹ năng thành bước nhỏ, bài tập và một dự án đầu tiên.</p></div><b>01</b></article><article><span><UsersRound size={19}/></span><div><h3>Nhóm học vừa đủ nhỏ</h3><p>Tìm người cùng nhịp, cùng chủ đề và cùng thời gian thực hành.</p></div><b>02</b></article><article><span><HeartHandshake size={19}/></span><div><h3>Chia sẻ bản đang làm</h3><p>Đưa bản nháp ra ánh sáng và nhận góp ý tử tế, cụ thể.</p></div><b>03</b></article><article><span><BookOpen size={19}/></span><div><h3>Hồ sơ từ sản phẩm thật</h3><p>Lưu lại điều đã học và những gì bạn đã làm được.</p></div><b>04</b></article></div></section>

      <section className="landing-end"><div className="end-spark">✳</div><div className="eyebrow">BẠN KHÔNG CẦN BIẾT HẾT MỌI THỨ</div><h2>Chỉ cần tò mò điều tiếp theo.</h2><Link className="button button-lime" href="/dashboard">Bắt đầu học <ArrowUpRight size={15}/></Link></section>
      <footer className="landing-footer wrap"><Link className="brand" href="/"><span className="brand-symbol">s<span>↗</span></span><span>skill<span className="brand-soft">loop</span></span></Link><p>Thiết kế và phát triển bởi <a href="https://github.com/duongdvh" target="_blank" rel="noreferrer">Hải Dương (@duongdvh)</a>.</p><Link href="/login">Đăng nhập <Compass size={14}/></Link></footer>
    </main>
  );
}
