import { useState } from "react";
import { NavLink, useLocation, useNavigate, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import { JaliPattern } from "./Jali.jsx";
import { navFor } from "../utils/roles.js";
import { initials } from "../utils/services.js";

function Bell({ unread }) {
  return (
    <NavLink
      to="/notifications"
      aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
      className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-ink/70 shadow-soft transition hover:text-brand active:scale-95"
    >
      {/* changing the key re-mounts the icon, so it rings whenever the count changes */}
      <motion.span key={unread} animate={unread ? { rotate: [0, -16, 14, -8, 0] } : {}} transition={{ duration: 0.7 }}>
        <Icon name="bell" />
      </motion.span>
      <AnimatePresence>
        {unread > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold text-white shadow-coral"
          >
            {unread}
          </motion.span>
        )}
      </AnimatePresence>
    </NavLink>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const outlet = useOutlet();
  const [unread, setUnread] = useState(0);
  const nav = navFor(user.role);
  const path = location.pathname;

  // "My bookings" stays highlighted on a booking's detail page, but not on /bookings/new
  const isActiveFor = (to) => {
    if (to === "/bookings") return path === "/bookings" || (path.startsWith("/bookings/") && path !== "/bookings/new");
    if (to === "/admin") return path === "/admin";
    return path === to || path.startsWith(to + "/");
  };

  usePolling(async () => {
    try {
      const { data } = await api.get("/notifications/unread-count");
      setUnread(data.count);
    } catch {
      // handled by the API interceptor
    }
  }, 10000, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const firstName = user.name?.split(" ")[0] || "there";

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[288px_1fr]">
      {/* ---------- Sidebar (desktop) ---------- */}
      <aside className="hidden lg:block">
        <div className="sticky top-0 h-screen p-4">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-gradient-to-b from-brand-deep via-[#08505a] to-[#0a3441] p-6 text-white shadow-lift">
            <JaliPattern className="text-white opacity-[0.07]" />
            <span className="absolute -bottom-20 -right-16 h-64 w-64 animate-drift rounded-full bg-gold/25 blur-3xl" />

            <Logo light className="relative" />

            <nav className="relative mt-10 flex flex-col gap-1.5" aria-label="Main">
              {nav.map(([to, label, icon]) => (
                <NavLink key={to} to={to} end={to === "/bookings" || to === "/admin"} className="relative rounded-2xl">
                  {() => { const isActive = isActiveFor(to); return (
                    <span className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition-colors duration-300 ${isActive ? "text-white" : "text-white/65 hover:text-white"}`}>
                      {isActive && (
                        <motion.span
                          layoutId="side-pill"
                          className="absolute inset-0 rounded-2xl bg-white/15 ring-1 ring-white/20"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {isActive && <motion.span layoutId="side-bar" className="absolute -left-6 h-6 w-1.5 rounded-r-full bg-gold" />}
                      <Icon name={icon} className="relative h-5 w-5" />
                      <span className="relative">{label}</span>
                    </span>
                  ); }}
                </NavLink>
              ))}
            </nav>

            <div className="relative mt-auto rounded-3xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-400 font-display text-sm font-semibold text-ink">
                  {initials(user.name)}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-bold">{user.name}</p>
                  <p className="text-xs capitalize text-white/60">{user.role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-coral hover:text-white"
              >
                <Icon name="logout" className="h-4 w-4" /> Log out
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        {/* ---------- Top bar ---------- */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-gradient-to-b from-paper via-paper/80 to-transparent px-4 py-3 sm:px-8 lg:py-5">
          <div className="lg:hidden">
            <Logo />
          </div>
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden text-lg font-semibold text-ink/80 lg:block"
          >
            Salaam, <span className="font-display">{firstName}</span>
          </motion.p>
          <div className="flex items-center gap-3">
            <Bell unread={unread} />
            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink/70 shadow-soft transition hover:text-coral active:scale-95 lg:hidden"
            >
              <Icon name="logout" />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 pb-28 pt-4 sm:px-8 lg:pb-12">
          {/* a new key on every route plays the enter animation again */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {outlet}
          </motion.div>
        </main>
      </div>

      {/* ---------- Bottom tab bar (mobile) ---------- */}
      <nav className="fixed inset-x-3 bottom-3 z-40 rounded-[28px] bg-brand-deep/95 p-2 shadow-lift backdrop-blur-xl lg:hidden" aria-label="Main">
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${nav.length}, minmax(0, 1fr))` }}>
          {nav.map(([to, label, icon]) => (
            <li key={to}>
              <NavLink to={to} end={to === "/bookings" || to === "/admin"} className="block">
                {() => { const isActive = isActiveFor(to); return (
                  <span className={`relative flex flex-col items-center gap-1 rounded-3xl py-2 text-[11px] font-semibold transition-colors ${isActive ? "text-ink" : "text-white/70"}`}>
                    {isActive && (
                      <motion.span
                        layoutId="tab-pill"
                        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold to-amber-400"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <Icon name={icon} className="relative h-5 w-5" />
                    <span className="relative">{label}</span>
                  </span>
                ); }}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
