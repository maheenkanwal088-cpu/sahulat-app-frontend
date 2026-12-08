import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { errorMessage } from "../../api/client.js";
import Icon from "../../components/Icon.jsx";
import CountUp from "../../components/CountUp.jsx";
import Skeleton from "../../components/Skeleton.jsx";
import PageHeader from "../../components/PageHeader.jsx";
import { JaliPattern } from "../../components/Jali.jsx";
import { Stagger, Item } from "../../components/Motion.jsx";
import { btnOutline, errorText } from "../../utils/ui.js";

// One colour per booking stage, used by the donut and its legend
const STATUS_COLOR = {
  Requested: "#FFB21E",
  Accepted: "#38BDF8",
  "On the way": "#6366F1",
  "In Progress": "#A855F7",
  Completed: "#0B7A75",
  Cancelled: "#FF5A7A",
};

// Donut chart drawn with SVG circles; each slice grows to its length when the page opens
function Donut({ rows, total }) {
  const R = 54;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label="Bookings by status">
          <circle cx="70" cy="70" r={R} fill="none" stroke="#0A1F2E" strokeOpacity="0.07" strokeWidth="16" />
          {rows.map((r, i) => {
            const len = total ? (r.count / total) * C : 0;
            const el = (
              <motion.circle
                key={String(r._id)}
                cx="70"
                cy="70"
                r={R}
                fill="none"
                stroke={STATUS_COLOR[r._id] || "#94A3B8"}
                strokeWidth="16"
                strokeDashoffset={-offset}
                initial={{ strokeDasharray: `0 ${C}` }}
                animate={{ strokeDasharray: `${Math.max(len - 2, 0)} ${C - Math.max(len - 2, 0)}` }}
                transition={{ duration: 1, delay: 0.2 + i * 0.12, ease: "easeOut" }}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-2xl font-semibold"><CountUp value={total} /></p>
            <p className="text-xs text-ink/55">bookings</p>
          </div>
        </div>
      </div>
      <ul className="min-w-[8rem] flex-1 space-y-2.5">
        {rows.length === 0 && <li className="text-sm text-ink/55">No data yet.</li>}
        {rows.map((r) => (
          <li key={String(r._id)} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 font-semibold">
              <span className="h-3 w-3 rounded-full" style={{ background: STATUS_COLOR[r._id] || "#94A3B8" }} />
              {r._id || "Unknown"}
            </span>
            <span className="font-bold text-ink/60">{r.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Bars grow from 0 to their value after mount
function Bars({ title, rows, total, gradient, icon }) {
  return (
    <section className="card h-full">
      <div className="flex items-center gap-3">
        <span className={`grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${gradient}`}><Icon name={icon} className="h-5 w-5" /></span>
        <h2 className="text-base">{title}</h2>
      </div>
      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="text-sm text-ink/55">No data yet.</p>}
        {rows.map((r, i) => {
          const pct = total ? Math.round((r.count / total) * 100) : 0;
          return (
            <div key={String(r._id)}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-semibold">{r._id || "Unknown"}</span>
                <span className="font-bold text-ink/60">{r.count}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.08, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/dashboard")
      .then((r) => setData(r.data))
      .catch((e) => setError(errorMessage(e)));
  }, []);

  if (error) return <p className={errorText}>{error}</p>;
  if (!data) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-40 md:col-span-2" />
          <Skeleton className="h-40" />
        </div>
        <Skeleton className="h-56" />
      </div>
    );
  }

  const total = data.bookingsByStatus.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        subtitle="The marketplace at a glance."
        action={<Link to="/admin/providers" className={btnOutline}><Icon name="shield" className="h-4 w-4" /> Review providers</Link>}
      />

      <Stagger className="grid gap-5 md:grid-cols-3">
        <Item className="md:col-span-2">
          <section className="relative h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-brand via-[#0a6a6e] to-brand-deep p-7 text-white shadow-lift">
            <JaliPattern className="text-white opacity-[0.08]" />
            <span className="absolute -right-10 -top-10 h-48 w-48 animate-drift rounded-full bg-gold/40 blur-3xl" aria-hidden="true" />
            <div className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-gold ring-1 ring-white/20"><Icon name="trend" /></span>
              <p className="font-semibold text-white/80">Revenue (simulated)</p>
            </div>
            <p className="relative mt-8 font-display text-4xl font-semibold sm:text-5xl">
              Rs <CountUp value={data.revenue.total} />
            </p>
            <p className="relative mt-2 text-white/75">{data.revenue.count} paid bookings</p>
          </section>
        </Item>
        <Item>
          <motion.section whileHover={{ y: -4 }} className="card flex h-full flex-col justify-between bg-gradient-to-br from-gold to-amber-400 !border-transparent shadow-gold">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-gold"><Icon name="sparkle" /></span>
            <div className="mt-8">
              <p className="font-display text-4xl font-semibold"><CountUp value={data.bookingsByCategory.length} /></p>
              <p className="mt-1 font-semibold text-ink/75">Active categories</p>
            </div>
          </motion.section>
        </Item>
      </Stagger>

      <Stagger className="grid gap-5 lg:grid-cols-3" delay={0.2}>
        <Item className="lg:col-span-3">
          <section className="card">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"><Icon name="chart" className="h-5 w-5" /></span>
              <h2 className="text-base">Bookings by status</h2>
            </div>
            <Donut rows={data.bookingsByStatus} total={total} />
          </section>
        </Item>
        <Item className="lg:col-span-3 lg:grid lg:grid-cols-2 lg:gap-5">
          <div className="mb-5 lg:mb-0"><Bars title="By category" rows={data.bookingsByCategory} total={total} gradient="from-gold to-amber-500" icon="briefcase" /></div>
          <Bars title="By area" rows={data.bookingsByArea} total={total} gradient="from-sky-400 to-blue-600" icon="pin" />
        </Item>
      </Stagger>
    </div>
  );
}
