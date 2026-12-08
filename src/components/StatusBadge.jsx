const TONE = {
  Requested: "bg-gold-soft text-amber-800 ring-gold/40",
  Accepted: "bg-sky-100 text-sky-800 ring-sky-300/60",
  "On the way": "bg-indigo-100 text-indigo-800 ring-indigo-300/60",
  "In Progress": "bg-violet-100 text-violet-800 ring-violet-300/60",
  Completed: "bg-brand-soft text-brand-deep ring-brand/30",
  Cancelled: "bg-coral-soft text-coral-deep ring-coral/30",
};

export default function StatusBadge({ status }) {
  const active = status !== "Completed" && status !== "Cancelled";
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ring-1 ${TONE[status] || "bg-slate-100 text-slate-700 ring-slate-200"}`}>
      <span className="relative flex h-2 w-2">
        {active && <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-current opacity-60" />}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      {status}
    </span>
  );
}
