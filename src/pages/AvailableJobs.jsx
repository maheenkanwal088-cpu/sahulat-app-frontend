import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { serviceFor } from "../utils/services.js";
import { btn, btnOutline, errorText } from "../utils/ui.js";

export default function AvailableJobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const [accepting, setAccepting] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get("/bookings/available");
      setJobs(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  usePolling(load, 10000, []);

  const accept = async (id) => {
    setError("");
    setAccepting(id);
    try {
      await api.patch(`/bookings/${id}/status`, { status: "Accepted" });
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setAccepting(null);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Open requests" subtitle="New requests in your service and area. Accept one to get started." />

      {error && <p className={errorText}>{error}</p>}

      {jobs.length === 0 && (
        <EmptyState icon="pin" title="No open requests" text="New bookings will appear here automatically. This page checks every few seconds." />
      )}

      <Stagger className="grid gap-5 md:grid-cols-2" gap={0.08}>
        {jobs.map((j) => (
          <Item key={j._id}>
            <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="card p-3 hover:shadow-lift">
              <ServiceArt category={j.category} />
              <div className="p-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-semibold">{serviceFor(j.category).label}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/65">
                      <Icon name="pin" className="h-4 w-4 text-brand" /> {j.area}
                    </p>
                  </div>
                  <p className="text-gradient font-display text-xl font-semibold">Rs {j.amount}</p>
                </div>
                <p className="mt-3 text-sm text-ink/50">{j.trackingNumber}</p>
                <div className="mt-5 flex gap-3">
                  <button className={`${btn} flex-1`} disabled={accepting === j._id} onClick={() => accept(j._id)}>
                    {accepting === j._id ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Icon name="check" className="h-4 w-4" />}
                    Accept job
                  </button>
                  <Link to={`/bookings/${j._id}`} className={btnOutline}>Details</Link>
                </div>
              </div>
            </motion.article>
          </Item>
        ))}
      </Stagger>
    </div>
  );
}
