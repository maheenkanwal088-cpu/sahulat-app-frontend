import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Stepper from "../components/Stepper.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Confetti from "../components/Confetti.jsx";
import { JaliPattern } from "../components/Jali.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { actionsFor } from "../utils/roles.js";
import { serviceFor } from "../utils/services.js";
import { btn, btnOutline, btnGold, btnDanger, errorText } from "../utils/ui.js";

export default function BookingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  // Same key is reused on retry, so the backend never charges twice
  const payKey = useRef(null);

  const load = async () => {
    try {
      const { data } = await api.get(`/bookings/${id}`);
      setBooking(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  usePolling(load, 5000, [id]);

  useEffect(() => {
    if (booking?.paid) {
      api.get(`/bookings/${id}/receipt`).then((r) => setReceipt(r.data)).catch(() => {});
    }
  }, [booking?.paid, id]);

  const changeStatus = async (status) => {
    setBusy(true);
    setError("");
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const pay = async () => {
    setBusy(true);
    setError("");
    payKey.current = payKey.current || crypto.randomUUID();
    try {
      await api.post(`/wallet/pay/${id}`, {}, { headers: { "Idempotency-Key": payKey.current } });
      payKey.current = null;
      await load();
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 2800);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!booking) {
    return (
      <div className="space-y-4">
        {error ? <p className={errorText}>{error}</p> : <Skeleton className="h-72 w-full" />}
      </div>
    );
  }

  const service = serviceFor(booking.category);
  const actions = actionsFor(booking, user);
  const canPay = user.role === "customer" && !booking.paid && booking.status !== "Cancelled";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      {celebrate && <Confetti />}

      <Stagger className="space-y-6">
        <Item>
          <section className="card overflow-hidden p-0">
            <div className={`relative bg-gradient-to-br p-6 text-white sm:p-7 ${service.grad}`}>
              <JaliPattern className="text-white opacity-20" />
              <span className="absolute -right-10 -top-10 h-44 w-44 animate-drift rounded-full bg-white/20 blur-xl" aria-hidden="true" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <motion.span
                    initial={{ scale: 0, rotate: -40 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.15 }}
                    className="grid h-14 w-14 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/40 backdrop-blur"
                  >
                    <Icon name={service.icon} className="h-7 w-7" />
                  </motion.span>
                  <div>
                    <p className="text-sm font-semibold text-white/85">{service.label} in {booking.area}</p>
                    <h1 className="text-xl sm:text-2xl">{booking.trackingNumber}</h1>
                  </div>
                </div>
                <StatusBadge status={booking.status} />
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <Stepper status={booking.status} />

              <dl className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-paper p-5 text-sm">
                <div>
                  <dt className="text-ink/55">Amount</dt>
                  <dd className="mt-1 font-display text-xl font-semibold">Rs {booking.amount}</dd>
                </div>
                <div>
                  <dt className="text-ink/55">Payment</dt>
                  <dd className={`mt-1 flex items-center gap-2 font-bold ${booking.paid ? "text-brand" : "text-amber-700"}`}>
                    <Icon name={booking.paid ? "check" : "clock"} className="h-4 w-4" />
                    {booking.paid ? "Paid" : "Pending"}
                  </dd>
                </div>
                {booking.scheduledAt && (
                  <div className="col-span-2">
                    <dt className="text-ink/55">Scheduled for</dt>
                    <dd className="mt-1 flex items-center gap-2 font-semibold">
                      <Icon name="calendar" className="h-4 w-4 text-brand" /> {new Date(booking.scheduledAt).toLocaleString()}
                    </dd>
                  </div>
                )}
                <div className="col-span-2">
                  <dt className="text-ink/55">Address</dt>
                  <dd className="mt-1 flex items-center gap-2 font-semibold">
                    <Icon name="pin" className="h-4 w-4 text-brand" /> {booking.address || "Not added"}
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </Item>

        {actions.length > 0 && (
          <Item>
            <section className="card flex flex-wrap gap-3">
              {actions.map((s) => (
                <button
                  key={s}
                  disabled={busy}
                  onClick={() => changeStatus(s)}
                  className={s === "Cancelled" ? btnDanger : btn}
                >
                  {s === "Accepted" && user.role === "provider" ? "Accept job" : `Mark as ${s}`}
                </button>
              ))}
            </section>
          </Item>
        )}

        <Item>
          <section className="card">
            <h2 className="text-lg">History</h2>
            <ol className="relative mt-6 space-y-6 pl-8">
              <motion.span
                className="absolute bottom-2 left-[9px] top-2 w-0.5 origin-top bg-gradient-to-b from-brand to-brand-glow/30"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.9 }}
              />
              {booking.statusHistory.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-8 top-1 grid h-5 w-5 place-items-center rounded-full bg-brand ring-4 ring-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <p className="font-bold">{h.status}</p>
                  <p className="text-sm text-ink/55">
                    {new Date(h.at).toLocaleString()}
                    {h.note && ` (${h.note})`}
                  </p>
                </motion.li>
              ))}
            </ol>
          </section>
        </Item>
      </Stagger>

      <div className="space-y-6">
        {error && <p className={errorText}>{error}</p>}

        <AnimatePresence>
          {canPay && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-gold-soft via-white to-amber-100 p-6 shadow-gold ring-1 ring-gold/40"
            >
              <span className="absolute -right-8 -top-8 h-32 w-32 animate-drift rounded-full bg-gold/40 blur-xl" aria-hidden="true" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-amber-400 text-ink shadow-gold">
                <Icon name="wallet" />
              </span>
              <h2 className="relative mt-4 text-lg">Pay for this booking</h2>
              <p className="relative mt-1 text-sm text-ink/65">Rs {booking.amount} will be deducted from your Sahulat wallet.</p>
              <button className={`${btnGold} relative mt-5 w-full py-3.5`} disabled={busy} onClick={pay}>
                {busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> : <Icon name="wallet" className="h-4 w-4" />}
                Pay Rs {booking.amount}
              </button>
              <Link to="/wallet" className="relative mt-4 block text-center text-sm font-bold text-brand hover:underline">
                Add money to wallet
              </Link>
            </motion.section>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {receipt && (
            <motion.section
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              className="relative"
            >
              {/* ticket with side notches */}
              <div className="relative overflow-hidden rounded-[28px] bg-white p-6 shadow-lift ring-1 ring-brand/15">
                <JaliPattern className="text-brand opacity-[0.05]" />
                <span className="absolute -left-3 top-[58%] h-6 w-6 rounded-full bg-paper" />
                <span className="absolute -right-3 top-[58%] h-6 w-6 rounded-full bg-paper" />
                <div className="relative flex items-center gap-3 text-brand">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.3 }}
                    className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"
                  >
                    <Icon name="check" className="h-5 w-5" />
                  </motion.span>
                  <h2 className="text-lg">Receipt</h2>
                </div>
                <p className="text-gradient relative mt-5 font-display text-4xl font-semibold">Rs {receipt.amount}</p>
                <p className="relative mt-1 text-sm text-ink/60">
                  {receipt.paidAt ? `Paid on ${new Date(receipt.paidAt).toLocaleString()}` : "Paid"}
                </p>
                <div className="relative mt-8 border-t-2 border-dashed border-ink/10 pt-5 text-sm text-ink/60">
                  <p className="font-bold text-ink">{receipt.trackingNumber}</p>
                  <p>{receipt.category}</p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
