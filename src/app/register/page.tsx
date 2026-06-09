export default function RegisterPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#111827" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-8"
        style={{ background: "#1f2937", border: "1px solid #374151" }}
      >
        <h1 className="text-3xl font-bold text-center mb-2" style={{ color: "#34d399" }}>
          Create Account
        </h1>
        <p className="text-center text-sm mb-8" style={{ color: "#6b7280" }}>
          Join CrackWin and ace your next interview
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#d1d5db" }}>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full rounded-lg px-4 py-2.5 text-sm focus:outline-none"
              style={{
                background: "#111827",
                border: "1px solid #374151",
                color: "#f9fafb",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#d1d5db" }}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg px-4 py-2.5 text-sm focus:outline-none"
              style={{
                background: "#111827",
                border: "1px solid #374151",
                color: "#f9fafb",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#d1d5db" }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg px-4 py-2.5 text-sm focus:outline-none"
              style={{
                background: "#111827",
                border: "1px solid #374151",
                color: "#f9fafb",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "#d1d5db" }}>Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg px-4 py-2.5 text-sm focus:outline-none"
              style={{
                background: "#111827",
                border: "1px solid #374151",
                color: "#f9fafb",
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full font-semibold py-2.5 rounded-lg transition text-sm"
            style={{ background: "#10b981", color: "#fff" }}
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm mt-6" style={{ color: "#6b7280" }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#34d399" }} className="font-medium hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}
