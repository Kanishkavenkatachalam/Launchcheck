import { Link } from "react-router-dom";
import { useAuth } from "../auth/auth";

export default function Home() {
  const { user } = useAuth();

  const features = [
    {
      title: "Startup Risk Analysis",
      desc: "Get instant risk scoring based on your idea, team, and market."
    },
    {
      title: "Smart Suggestions",
      desc: "AI-style recommendations to improve your startup chances."
    },
    {
      title: "Scenario Comparison",
      desc: "Compare multiple startup ideas side-by-side."
    },
    {
      title: "Financial Forecast",
      desc: "Estimate growth potential and funding needs."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

      {/* HERO SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold leading-tight">
          LaunchCheck 🚀
        </h1>

        <p className="mt-4 text-lg text-slate-300">
          Check your startup before you launch. Reduce failure risk with smart analysis.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-8 flex justify-center gap-4">
          {user ? (
            <>
              <Link
                to="/analyze"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition"
              >
                Start Analysis
              </Link>

              <Link
                to="/dashboard"
                className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                Go to Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
          >
            <h3 className="text-xl font-semibold">{f.title}</h3>
            <p className="text-slate-300 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="text-center text-xs text-slate-500 pb-10">
        Built for founders • LaunchCheck v1.0
      </div>

    </div>
  );
}
