import Link from "next/link";

export default function Home() {
  return (
    <div style={{ background: "#111827", color: "#f9fafb", fontFamily: "var(--font-geist-sans)" }}>

      {/* ── Navbar ── */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-8 py-4"
        style={{ background: "rgba(17,24,39,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1f2937" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight" style={{ color: "#34d399" }}>CrackWin</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(52,211,153,0.12)", color: "#34d399" }}>AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: "#9ca3af" }}>
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
          <a href="#testimonials" className="hover:text-white transition">Reviews</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium px-4 py-2 rounded-lg transition"
            style={{ color: "#9ca3af" }}
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold px-5 py-2 rounded-lg transition"
            style={{ background: "#10b981", color: "#fff" }}
          >
            Get Started Free
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        {/* bg glow blobs */}
        <div
          className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #34d399, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute top-20 right-0 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #6ee7b7, transparent 70%)" }}
        />

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-14">
          {/* Left */}
          <div className="flex-1 text-center md:text-left">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(52,211,153,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.25)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
              AI-Powered Interview Coach
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
              Ace Your Next
              <br />
              <span style={{ color: "#34d399" }}>Tech Interview</span>
              <br />
              with AI
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "#9ca3af" }}>
              Practice with our AI interviewer, get instant feedback, track your progress, and land your dream job at top tech companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base transition"
                style={{ background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff", boxShadow: "0 4px 24px rgba(16,185,129,0.35)" }}
              >
                Start Practicing Free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition"
                style={{ background: "rgba(255,255,255,0.06)", color: "#f9fafb", border: "1px solid #374151" }}
              >
                See How It Works
              </a>
            </div>
            <p className="mt-5 text-sm" style={{ color: "#6b7280" }}>
              No credit card required · Free forever plan
            </p>
          </div>

          {/* Right — Mock Interview Card */}
          <div className="flex-1 w-full max-w-md">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: "#1f2937", border: "1px solid #374151", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}
            >
              {/* card top bar */}
              <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: "1px solid #374151" }}>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "#34d399" }} />
                </div>
                <span className="text-xs font-medium" style={{ color: "#6b7280" }}>Mock Interview · Frontend Engineer</span>
                <span className="text-xs px-2 py-0.5 rounded-md" style={{ background: "rgba(52,211,153,0.12)", color: "#34d399" }}>LIVE</span>
              </div>

              {/* AI avatar + question */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0"
                    style={{ background: "linear-gradient(135deg,#065f46,#34d399)" }}
                  >
                    🤖
                  </div>
                  <div
                    className="flex-1 rounded-xl rounded-tl-none p-4 text-sm leading-relaxed"
                    style={{ background: "#111827", color: "#e5e7eb" }}
                  >
                    Explain the difference between <span style={{ color: "#34d399" }}>useCallback</span> and <span style={{ color: "#34d399" }}>useMemo</span> in React, and when would you choose one over the other?
                  </div>
                </div>

                {/* user response */}
                <div className="flex items-start gap-3 justify-end mb-5">
                  <div
                    className="flex-1 rounded-xl rounded-tr-none p-4 text-sm leading-relaxed"
                    style={{ background: "rgba(52,211,153,0.08)", color: "#d1fae5", border: "1px solid rgba(52,211,153,0.15)" }}
                  >
                    <span style={{ color: "#6b7280" }}>useCallback</span> memoizes a function reference, while <span style={{ color: "#6b7280" }}>useMemo</span> memoizes a computed value...
                  </div>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}
                  >
                    JD
                  </div>
                </div>

                {/* feedback */}
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#111827", border: "1px solid #374151" }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold" style={{ color: "#f9fafb" }}>AI Feedback</span>
                    <span className="text-xs font-bold" style={{ color: "#34d399" }}>Score: 88 / 100</span>
                  </div>
                  {[
                    { label: "Technical Accuracy", pct: 92 },
                    { label: "Clarity", pct: 85 },
                    { label: "Depth", pct: 80 },
                  ].map(({ label, pct }) => (
                    <div key={label} className="mb-1.5">
                      <div className="flex justify-between text-xs mb-0.5" style={{ color: "#6b7280" }}>
                        <span>{label}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full w-full" style={{ background: "#374151" }}>
                        <div
                          className="h-1.5 rounded-full"
                          style={{ width: `${pct}%`, background: "linear-gradient(90deg,#10b981,#34d399)" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div style={{ borderTop: "1px solid #1f2937", borderBottom: "1px solid #1f2937" }}>
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "50K+", label: "Interviews Conducted" },
            { value: "12K+", label: "Users Hired" },
            { value: "200+", label: "Company Patterns" },
            { value: "4.9★", label: "Average Rating" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-extrabold" style={{ color: "#34d399" }}>{value}</p>
              <p className="text-sm mt-1" style={{ color: "#6b7280" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#34d399" }}>Features</p>
            <h2 className="text-3xl md:text-4xl font-extrabold">Everything you need to get hired</h2>
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#9ca3af" }}>
              From mock interviews to real-time feedback — CrackWin covers every angle of your interview prep.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎙️",
                title: "AI Mock Interviews",
                desc: "Real-time voice or text interviews with an AI that adapts difficulty to your level. Supports DSA, System Design, and Behavioral rounds.",
                accent: "#34d399",
              },
              {
                icon: "⚡",
                title: "Instant Scoring",
                desc: "Get a detailed score on accuracy, clarity, and depth the moment you finish answering. No waiting, no ambiguity.",
                accent: "#f59e0b",
              },
              {
                icon: "📈",
                title: "Progress Tracking",
                desc: "Visualize your growth across topics, track your streak, and see exactly where you're improving week over week.",
                accent: "#818cf8",
              },
              {
                icon: "🏢",
                title: "Company-Specific Prep",
                desc: "Tailored question banks for Google, Meta, Amazon, Stripe, and 200+ other companies based on real interview reports.",
                accent: "#34d399",
              },
              {
                icon: "💬",
                title: "Behavioral Coach",
                desc: "Master the STAR method with guided practice. AI coaches you on storytelling, tone, and confidence.",
                accent: "#f59e0b",
              },
              {
                icon: "🔁",
                title: "Spaced Repetition",
                desc: "Our smart scheduler resurfaces questions you struggled with at the right time to ensure long-term retention.",
                accent: "#818cf8",
              },
            ].map(({ icon, title, desc, accent }) => (
              <div
                key={title}
                className="rounded-2xl p-6 transition hover:-translate-y-1 duration-200"
                style={{ background: "#1f2937", border: "1px solid #374151" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                  style={{ background: `${accent}18` }}
                >
                  {icon}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#f9fafb" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 px-6" style={{ background: "#0f172a" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#34d399" }}>How It Works</p>
            <h2 className="text-3xl md:text-4xl font-extrabold">From sign-up to offer letter in 3 steps</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* connector line (desktop) */}
            <div
              className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px"
              style={{ background: "linear-gradient(90deg,transparent,#374151,transparent)" }}
            />

            {[
              {
                step: "01",
                icon: "🎯",
                title: "Pick Your Target",
                desc: "Choose your target role, company, and interview type. We'll build a custom prep plan tailored to your goals.",
              },
              {
                step: "02",
                icon: "🤖",
                title: "Practice with AI",
                desc: "Jump into a mock interview. Answer questions, get challenged with follow-ups, and practice under realistic pressure.",
              },
              {
                step: "03",
                icon: "🚀",
                title: "Track & Improve",
                desc: "Review your detailed feedback, see your score history, and drill the weak areas until you're interview-ready.",
              },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-5 relative"
                  style={{ background: "linear-gradient(135deg,#1f2937,#111827)", border: "1px solid #374151" }}
                >
                  {icon}
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                    style={{ background: "#10b981", color: "#fff" }}
                  >
                    {step.replace("0", "")}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#34d399" }}>Reviews</p>
            <h2 className="text-3xl md:text-4xl font-extrabold">Loved by engineers worldwide</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Priya Sharma",
                role: "SDE II @ Google",
                avatar: "PS",
                text: "CrackWin's AI caught every gap in my System Design answers. After 3 weeks of daily practice, I cracked all 4 rounds at Google. Absolutely worth it.",
                stars: 5,
              },
              {
                name: "Marcus Chen",
                role: "Frontend Engineer @ Stripe",
                avatar: "MC",
                text: "The instant feedback loop is a game changer. I could literally see my score improving session by session. Got an offer after 2 weeks of prep.",
                stars: 5,
              },
              {
                name: "Aisha Patel",
                role: "Backend Engineer @ Uber",
                avatar: "AP",
                text: "Best interview prep tool I've tried. The behavioral coaching helped me tell stories that actually resonated with interviewers. Highly recommend!",
                stars: 5,
              },
            ].map(({ name, role, avatar, text, stars }) => (
              <div
                key={name}
                className="rounded-2xl p-6"
                style={{ background: "#1f2937", border: "1px solid #374151" }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: stars }).map((_, i) => (
                    <span key={i} style={{ color: "#f59e0b" }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#d1d5db" }}>"{text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}
                  >
                    {avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#f9fafb" }}>{name}</p>
                    <p className="text-xs" style={{ color: "#6b7280" }}>{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-6">
        <div
          className="max-w-3xl mx-auto rounded-3xl p-12 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg,#064e3b,#065f46,#047857)" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{ background: "radial-gradient(circle at 70% 30%, #34d399, transparent 60%)" }}
          />
          <span className="text-4xl mb-6 block relative">🏆</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative" style={{ color: "#fff" }}>
            Ready to land your dream job?
          </h2>
          <p className="text-base mb-8 relative" style={{ color: "#6ee7b7" }}>
            Join 12,000+ engineers who used CrackWin to crack top-tier interviews. Start free — no card required.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition relative"
            style={{ background: "#fff", color: "#065f46", boxShadow: "0 4px 24px rgba(0,0,0,0.25)" }}
          >
            Create Free Account
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="px-8 py-10"
        style={{ borderTop: "1px solid #1f2937" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-lg" style={{ color: "#34d399" }}>CrackWin</span>
            <span className="text-xs" style={{ color: "#6b7280" }}>— AI Interview Prep</span>
          </div>
          <div className="flex gap-6 text-sm" style={{ color: "#6b7280" }}>
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
          <p className="text-xs" style={{ color: "#4b5563" }}>© 2026 CrackWin. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
