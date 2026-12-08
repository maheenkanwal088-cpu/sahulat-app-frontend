import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Skeleton from "../components/Skeleton.jsx";
import CountUp from "../components/CountUp.jsx";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { BOOKING_STATUSES } from "../utils/roles.js";
import { STATUS_ORDER, serviceFor } from "../utils/services.js";
import { errorText, input } from "../utils/ui.js";

const progressOf = (status) =>
  status === "Cancelled" ? 0 : ((STATUS_ORDER.indexOf(status) + 1) / STATUS_ORDER.length) * 100;

// Quick filters shown to everyone (the admin also has a server-side status filter)
const VIEWS = [
  { key: "all", label: "All", test: () => true },
  { key: "active", label: "Active", test: (b) => b.status !== "Completed" && b.status !== "Cancelled" },
  { key: "done", label: "Completed", test: (b) => b.status === "Completed" },
  { key: "cancelled", label: "Cancelled", test: (b) => b.status === "Cancelled" },
];

export default function Bookings() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [view, setView] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const load = async () => {
    try {
      const params = user.role === "admin" && status ? { status } : {};
      const { data } = await api.get("/bookings", { params });
      setItems(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoaded(true);
    }
  };

  usePolling(load, 10000, [status]);

  const test = VIEWS.find((v) => v.key === view).test;
  const shown = items
    .filter((b) => b.trackingNumber.toLowerCase().includes(search.trim().toLowerCase()))
    .filter(test);
  const title = user.role === "provider" ? "My jobs" : user.role === "admin" ? "All bookings" : "My bookings";

  const stats = [
    { label: "Total", value: items.length, icon: "list", tone: "from-brand to-brand-deep text-white shadow-glow" },
    { label: "Active", value: items.filter(VIEWS[1].test).length, icon: "clock", tone: "from-gold to-amber-400 text-ink shadow-gold" },
    { label: "Completed", value: items.filter(VIEWS[2].test).length, icon: "check", tone: "from-white to-white text-brand-deep shadow-soft" },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title={title}
        subtitle="Live status for every booking appears here."
        action={
          user.role === "customer" && (
            <Link to="/bookings/new" className="btn">
              <Icon name="plus" className="h-4 w-4" /> New booking
            </Link>
          )
        }
      />

      <Stagger className="grid grid-cols-3 gap-3 sm:gap-4">
        {stats.map((s) => (
          <Item key={s.label} className={`flex flex-col gap-3 rounded-3xl bg-gradient-to-br p-4 sm:flex-row sm:items-center sm:p-5 ${s.tone}`}>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-black/10"><Icon name={s.icon} className="h-5 w-5" /></span>
            <div className="leading-tight">
              <p className="font-display text-2xl font-semibold"><CountUp value={s.value} /></p>
              <p className="text-xs font-semibold opacity-75 sm:text-sm">{s.label}</p>
            </div>
          </Item>
        ))}
      </Stagger>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/40" />
          <input
            className={`${input} pl-11`}
            placeholder="Search SH-2026-0001"
            aria-label="Search by tracking number"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-soft">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${view === v.key ? "text-white" : "text-ink/65 hover:text-ink"}`}
            >
              {view === v.key && (
                <motion.span layoutId="booking-view" className="absolute inset-0 rounded-full bg-gradient-to-br from-brand to-brand-deep shadow-glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
              <span className="relative">{v.label}</span>
            </button>
          ))}
        </div>

        {user.role === "admin" && (
          <select className={`${input} w-auto`} aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Any status</option>
            {BOOKING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        )}
      </div>

      {error && <p className={errorText}>{error}</p>}

      {!loaded && (
        <div className="grid gap-5 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="card space-y-4">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-2.5 w-full" />
            </div>
          ))}
        </div>
      )}

      {loaded && shown.length === 0 && (
        <EmptyState
          icon="list"
          title={items.length === 0 ? "No bookings yet" : "Nothing matches"}
          text={items.length === 0 ? "Create your first booking and track its status here." : "Try another filter or a different tracking number."}
          action={user.role === "customer" && items.length === 0 && <Link to="/bookings/new" className="btn">Book a service</Link>}
        />
      )}

      <Stagger className="grid gap-5 md:grid-cols-2" gap={0.06}>
        {shown.map((b) => {
          const s = serviceFor(b.category);
          return (
            <Item key={b._id}>
              <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="h-full">
                <Link to={`/bookings/${b._id}`} className="group card relative block h-full overflow-hidden p-0 hover:shadow-lift">
                  <div className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${s.grad}`} />
                  <div className="p-5 pl-7">
                    <div className="flex items-start gap-4">
                      <ServiceBadge category={b.category} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <p className="font-display text-base font-semibold">{b.trackingNumber}</p>
                          <StatusBadge status={b.status} />
                        </div>
                        <p className="mt-1 text-sm text-ink/65">{s.label} in {b.area}</p>
                      </div>
                    </div>

                    <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${b.status === "Cancelled" ? "from-coral to-coral" : "from-brand to-brand-glow"}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progressOf(b.status)}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-display text-lg font-semibold">Rs {b.amount}</span>
                      <span className="flex items-center gap-1.5 text-sm text-ink/55">
                        <Icon name="calendar" className="h-4 w-4" /> {new Date(b.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </Item>
          );
        })}
      </Stagger>
    </div>
  );
}
