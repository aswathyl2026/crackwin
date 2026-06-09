export default function DashboardPage() {
  return (
    <div className="min-h-screen flex" style={{ background: "#111827", color: "#f9fafb" }}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col" style={{ background: "#1f2937", borderRight: "1px solid #374151" }}>
        <div className="p-6" style={{ borderBottom: "1px solid #374151" }}>
          <h1 className="text-2xl font-bold" style={{ color: "#34d399" }}>CrackWin</h1>
          <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>AI Interview Prep</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { label: "Dashboard", icon: "🏠", active: true },
            { label: "Mock Interview", icon: "🎙️" },
            { label: "Practice Questions", icon: "📝" },
            { label: "My Progress", icon: "📈" },
            { label: "Saved Sessions", icon: "🔖" },
            { label: "Settings", icon: "⚙️" },
          ].map(({ label, icon, active }) => (
            <a
              key={label}
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition"
              style={
                active
                  ? { background: "rgba(52,211,153,0.12)", color: "#34d399" }
                  : { color: "#9ca3af" }
              }
            >
              <span>{icon}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="p-4" style={{ borderTop: "1px solid #374151" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}
            >
              JD
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: "#f9fafb" }}>John Doe</p>
              <p className="text-xs" style={{ color: "#6b7280" }}>john@example.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: "#f9fafb" }}>Good morning, John 👋</h2>
            <p className="text-sm mt-1" style={{ color: "#6b7280" }}>You have 3 sessions scheduled this week</p>
          </div>
          <button
            className="text-sm font-semibold px-5 py-2.5 rounded-lg transition"
            style={{ background: "#10b981", color: "#fff" }}
          >
            + Start Interview
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {[
            { label: "Interviews Done", value: "24", change: "+3 this week", accent: "#34d399" },
            { label: "Avg. Score", value: "82%", change: "+5% from last week", accent: "#34d399" },
            { label: "Questions Solved", value: "148", change: "+12 today", accent: "#34d399" },
            { label: "Streak", value: "7 days", change: "Keep it up!", accent: "#f59e0b" },
          ].map(({ label, value, change, accent }) => (
            <div
              key={label}
              className="rounded-xl p-5"
              style={{ background: "#1f2937", border: "1px solid #374151" }}
            >
              <p className="text-sm" style={{ color: "#9ca3af" }}>{label}</p>
              <p className="text-3xl font-bold mt-1" style={{ color: accent }}>{value}</p>
              <p className="text-xs mt-1" style={{ color: "#6b7280" }}>{change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Recent Sessions */}
          <div
            className="col-span-2 rounded-xl p-6"
            style={{ background: "#1f2937", border: "1px solid #374151" }}
          >
            <h3 className="text-base font-semibold mb-4" style={{ color: "#f9fafb" }}>Recent Sessions</h3>
            <div className="space-y-1">
              {[
                { role: "Frontend Engineer", company: "Google", score: 88, date: "Today", tag: "React" },
                { role: "Full Stack Developer", company: "Stripe", score: 74, date: "Yesterday", tag: "Node.js" },
                { role: "Backend Engineer", company: "Amazon", score: 91, date: "Jun 6", tag: "System Design" },
                { role: "Software Engineer", company: "Meta", score: 79, date: "Jun 4", tag: "DSA" },
              ].map(({ role, company, score, date, tag }) => (
                <div
                  key={role + company}
                  className="flex items-center justify-between py-3"
                  style={{ borderBottom: "1px solid #374151" }}
                >
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#f9fafb" }}>{role}</p>
                    <p className="text-xs" style={{ color: "#6b7280" }}>{company} · {date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xs px-2 py-1 rounded-md"
                      style={{ background: "rgba(52,211,153,0.1)", color: "#34d399" }}
                    >
                      {tag}
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: score >= 85 ? "#34d399" : score >= 75 ? "#f59e0b" : "#f87171" }}
                    >
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Upcoming */}
            <div
              className="rounded-xl p-6"
              style={{ background: "#1f2937", border: "1px solid #374151" }}
            >
              <h3 className="text-base font-semibold mb-4" style={{ color: "#f9fafb" }}>Upcoming</h3>
              <div className="space-y-3">
                {[
                  { label: "Mock — System Design", time: "Tomorrow, 10am" },
                  { label: "Mock — DSA Round", time: "Jun 12, 2pm" },
                ].map(({ label, time }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: "#34d399" }} />
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#e5e7eb" }}>{label}</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Practice */}
            <div
              className="rounded-xl p-6"
              style={{ background: "linear-gradient(135deg,#065f46,#064e3b)" }}
            >
              <h3 className="text-base font-semibold text-white mb-1">Quick Practice</h3>
              <p className="text-sm mb-4" style={{ color: "#6ee7b7" }}>5 questions · ~10 min</p>
              <button
                className="w-full font-semibold text-sm py-2 rounded-lg transition"
                style={{ background: "#34d399", color: "#064e3b" }}
              >
                Start Now
              </button>
            </div>

            {/* Topics */}
            <div
              className="rounded-xl p-6"
              style={{ background: "#1f2937", border: "1px solid #374151" }}
            >
              <h3 className="text-base font-semibold mb-3" style={{ color: "#f9fafb" }}>Top Topics</h3>
              <div className="flex flex-wrap gap-2">
                {["DSA", "React", "System Design", "Node.js", "SQL", "AWS", "Behavioral"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full"
                    style={{ background: "#374151", color: "#9ca3af" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
