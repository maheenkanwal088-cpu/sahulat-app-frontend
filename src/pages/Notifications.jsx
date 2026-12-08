import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { btnOutline, errorText } from "../utils/ui.js";

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/notifications");
      setItems(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  usePolling(load, 10000, []);

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    load();
  };

  const markAll = async () => {
    await api.patch("/notifications/read-all");
    load();
  };

  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader
        title="Notifications"
        subtitle={unreadCount ? `${unreadCount} unread` : "You are all caught up."}
        action={unreadCount > 0 && <button className={btnOutline} onClick={markAll}><Icon name="check" className="h-4 w-4" /> Mark all as read</button>}
      />

      {error && <p className={errorText}>{error}</p>}

      {items.length === 0 && (
        <EmptyState icon="bell" tone="gold" title="No notifications yet" text="Updates about your bookings will show up here." />
      )}

      <Stagger className="space-y-3" gap={0.05}>
        {items.map((n) => (
          <Item key={n._id}>
            <motion.div
              whileHover={{ x: 4 }}
              className={`card flex items-start gap-4 ${n.read ? "opacity-70" : "bg-white ring-2 ring-gold/50"}`}
            >
              <span className={`relative mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${n.read ? "bg-ink/5 text-ink/40" : "bg-gradient-to-br from-gold to-amber-400 text-ink shadow-gold"}`}>
                <Icon name="bell" className="h-5 w-5" />
                {!n.read && <span className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-coral ring-2 ring-white" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className={n.read ? "font-medium" : "font-bold"}>{n.message}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/55">
                  <span className="flex items-center gap-1.5"><Icon name="clock" className="h-3.5 w-3.5" /> {new Date(n.createdAt).toLocaleString()}</span>
                  {n.booking && (
                    <Link to={`/bookings/${n.booking}`} className="font-bold text-brand hover:underline">View booking</Link>
                  )}
                  {!n.read && (
                    <button onClick={() => markRead(n._id)} className="font-bold text-brand hover:underline">Mark as read</button>
                  )}
                </div>
              </div>
            </motion.div>
          </Item>
        ))}
      </Stagger>
    </div>
  );
}
