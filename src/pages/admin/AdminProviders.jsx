import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api, { errorMessage } from "../../api/client.js";
import ServiceBadge from "../../components/ServiceBadge.jsx";
import Icon from "../../components/Icon.jsx";
import Skeleton from "../../components/Skeleton.jsx";
import Modal from "../../components/Modal.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import PageHeader from "../../components/PageHeader.jsx";
import { Stagger, Item } from "../../components/Motion.jsx";
import { initials } from "../../utils/services.js";
import { btn, btnDanger, btnOutline, errorText, input } from "../../utils/ui.js";

const FILTERS = [
  { value: "pending", label: "Pending" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
  { value: "", label: "All" },
];

const STRIP = {
  pending: "from-gold to-amber-500",
  verified: "from-brand to-brand-glow",
  rejected: "from-coral to-coral-deep",
};

const PILL = {
  pending: "bg-gold-soft text-amber-800",
  verified: "bg-brand-soft text-brand-deep",
  rejected: "bg-coral-soft text-coral-deep",
};

export default function AdminProviders() {
  const [status, setStatus] = useState("pending");
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  // Provider being rejected: shows the reason dialog (replaces window.prompt)
  const [rejecting, setRejecting] = useState(null);
  const [reason, setReason] = useState("Documents not clear");

  const load = async () => {
    try {
      const params = status ? { status } : {};
      const { data } = await api.get("/admin/providers", { params });
      setItems(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoaded(true);
    }
  };

  useEffect(() => { setLoaded(false); load(); }, [status]);

  const act = async (id, action, why) => {
    try {
      await api.patch(`/admin/providers/${id}/verify`, { action, reason: why });
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const confirmReject = async () => {
    const id = rejecting;
    setRejecting(null);
    await act(id, "reject", reason);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Providers"
        subtitle="Review documents, then verify or reject."
        action={
          <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-soft">
            {FILTERS.map((f) => (
              <button
                key={f.label}
                onClick={() => setStatus(f.value)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${status === f.value ? "text-white" : "text-ink/65 hover:text-ink"}`}
              >
                {status === f.value && (
                  <motion.span layoutId="provider-filter" className="absolute inset-0 rounded-full bg-gradient-to-br from-brand to-brand-deep shadow-glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        }
      />

      {error && <p className={errorText}>{error}</p>}

      {!loaded && (
        <div className="grid gap-5 md:grid-cols-2">
          <Skeleton className="h-60" />
          <Skeleton className="h-60" />
        </div>
      )}

      {loaded && items.length === 0 && (
        <EmptyState icon="shieldCheck" title="No providers here" text="Nobody matches this filter right now." />
      )}

      <Stagger className="grid gap-5 md:grid-cols-2" key={status} gap={0.07}>
        {items.map((p) => (
          <Item key={p._id}>
            <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="card overflow-hidden p-0 hover:shadow-lift">
              <div className={`h-2 w-full bg-gradient-to-r ${STRIP[p.verificationStatus] || "from-slate-300 to-slate-400"}`} />
              <div className="space-y-4 p-5">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep font-display text-sm font-semibold text-white">
                    {initials(p.user?.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-semibold">{p.user?.name}</p>
                    <p className="truncate text-sm text-ink/60">{p.user?.email}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${PILL[p.verificationStatus] || "bg-slate-100 text-slate-600"}`}>{p.verificationStatus}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <ServiceBadge category={p.category} size="h-9 w-9" />
                  <span className="font-semibold">{p.category}</span>
                  <span className="flex items-center gap-1.5 text-ink/55">
                    <Icon name="pin" className="h-4 w-4" /> {p.areas.join(", ")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.documents.map((d, idx) => (
                    <a
                      key={idx}
                      href={d.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-brand-deep ring-1 ring-brand/15 transition hover:-translate-y-0.5 hover:bg-brand-soft"
                    >
                      <Icon name="file" className="h-4 w-4" /> {d.docType} {idx + 1}
                    </a>
                  ))}
                  {p.documents.length === 0 && <span className="text-sm text-ink/55">No documents</span>}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {p.verificationStatus === "pending" && (
                    <>
                      <button className={btn} onClick={() => act(p._id, "verify")}><Icon name="check" className="h-4 w-4" /> Verify</button>
                      <button className={btnDanger} onClick={() => setRejecting(p._id)}>Reject</button>
                    </>
                  )}
                  {p.verificationStatus === "verified" && (
                    <button className={btnOutline} onClick={() => setRejecting(p._id)}>Remove verification</button>
                  )}
                  {p.verificationStatus === "rejected" && (
                    <button className={btn} onClick={() => act(p._id, "verify")}><Icon name="check" className="h-4 w-4" /> Verify</button>
                  )}
                </div>
              </div>
            </motion.article>
          </Item>
        ))}
      </Stagger>

      <Modal open={!!rejecting} onClose={() => setRejecting(null)} title="Reason for rejection">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink/80">The provider will see this message</span>
          <textarea className={`${input} min-h-[96px] resize-none`} value={reason} onChange={(e) => setReason(e.target.value)} autoFocus />
        </label>
        <div className="mt-5 flex justify-end gap-3">
          <button className={btnOutline} onClick={() => setRejecting(null)}>Cancel</button>
          <button className={btnDanger} onClick={confirmReject}>Reject provider</button>
        </div>
      </Modal>
    </div>
  );
}
