import { Link, useLocation } from "react-router-dom";
import {
  Rocket,
  GitCompare,
  Home,
  LineChart,
  LogOut,
} from "lucide-react";

import { useAuth } from "../auth/auth";

const nav = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/analyze", label: "Analyze", icon: Rocket },
  { to: "/forecast", label: "Forecast", icon: LineChart },
  { to: "/compare", label: "Compare", icon: GitCompare },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();

  const { user, logout } = useAuth();

  /* =========================
     PUBLIC PAGES
     Navbar hidden here
  ========================= */

  const publicRoutes = ["/login", "/signup"];

  const hideNavbar = publicRoutes.includes(pathname);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100">

      {/* BACKGROUND BLOBS */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-violet-300/15 blur-3xl"
        aria-hidden
      />

      {/* =========================
          NAVBAR
      ========================= */}

      {!hideNavbar && user && (
        <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl">

          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

            {/* LOGO */}
            <Link
              to="/dashboard"
              className="group flex items-center gap-2.5 no-underline"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/25 transition-transform group-hover:scale-105">
                <Rocket className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>

              <div>
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  LaunchCheck
                </span>

                <p className="hidden text-[10px] font-medium uppercase tracking-widest text-slate-400 sm:block">
                  Pre-launch intelligence
                </p>
              </div>
            </Link>

            {/* NAVIGATION */}
            <nav className="flex items-center gap-1">

              {nav.map(({ to, label, icon: Icon }) => {
                const active =
                  pathname === to ||
                  (to !== "/" && pathname.startsWith(to));

                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium no-underline transition-all duration-200 ${
                      active
                        ? "bg-indigo-50 text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </Link>
                );
              })}

              {/* LOGOUT BUTTON */}
              <button
                onClick={logout}
                className="ml-2 flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>

            </nav>
          </div>
        </header>
      )}

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>

      {/* =========================
          FOOTER
      ========================= */}

      {!hideNavbar && user && (
        <footer className="border-t border-slate-200/60 bg-white/40 py-8 text-center text-sm text-slate-500">
          <p>
            LaunchCheck —{" "}
            <span className="text-slate-400">
              Check your startup before you launch
            </span>
          </p>
        </footer>
      )}
    </div>
  );
}