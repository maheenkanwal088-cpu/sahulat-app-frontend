import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import Icon from "../components/Icon.jsx";
import CountUp from "../components/CountUp.jsx";
import Field from "../components/Field.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { LogoMark } from "../components/Logo.jsx";
import { JaliPattern } from "../components/Jali.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { btn, card, errorText, successText, input } from "../utils/ui.js";

export default function Wallet() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, setValue, watch, formState: { isSubmitting } } = useForm();
  const amount = watch("amount");
  const topupKey = useRef(null);

  const load = () =>
    api.get("/wallet").then((r) => setBalance(r.data.balance)).catch((e) => setError(errorMessage(e)));

  useEffect(() => { load(); }, []);

  const onTopUp = async (v) => {
    setError("");
    setMessage("");
    topupKey.current = topupKey.current || crypto.randomUUID();
    try {
      const { data } = await api.post(
        "/wallet/topup",
        { amount: Number(v.amount) },
        { headers: { "Idempotency-Key": topupKey.current } }
      );
      topupKey.current = null;
      setMessage(data.replayed ? "This top-up was already processed." : "Money added to your wallet.");
      reset();
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Wallet" subtitle="Top up once, then pay for bookings in a tap." />

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 30, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          whileHover={{ y: -6, rotate: 1 }}
          className="relative aspect-[1.7/1] overflow-hidden rounded-[30px] bg-gradient-to-br from-brand via-[#0a6a6e] to-brand-deep p-7 text-white shadow-lift"
        >
          <JaliPattern className="text-white opacity-[0.09]" />
          <span className="absolute -right-12 -top-12 h-52 w-52 animate-drift rounded-full bg-gold/40 blur-2xl" aria-hidden="true" />
          <motion.span
            className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ left: ["-50%", "130%"] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
          />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold">Sahulat Wallet</span>
              <LogoMark className="h-9 w-9" />
            </div>
            <div>
              <p className="text-sm text-white/70">Available balance</p>
              <p className="font-display text-4xl font-semibold sm:text-5xl">
                Rs <CountUp value={balance ?? 0} />
              </p>
            </div>
            <div className="flex items-end justify-between">
              <p className="font-semibold">{user.name}</p>
              <p className="text-xs text-white/60">Simulated balance, not real money</p>
            </div>
          </div>
        </motion.section>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          onSubmit={handleSubmit(onTopUp)}
          className={`${card} space-y-5`}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-gold to-amber-400 text-ink shadow-gold"><Icon name="plus" /></span>
            <div>
              <h2 className="text-lg">Add money</h2>
              <p className="text-sm text-ink/60">You need a balance to pay for bookings.</p>
            </div>
          </div>

          <AnimatePresence>
            {error && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className={`${errorText} overflow-hidden`} role="alert">{error}</motion.p>}
            {message && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className={`${successText} flex items-center gap-2 overflow-hidden`}>
                <Icon name="check" className="h-4 w-4" /> {message}
              </motion.p>
            )}
          </AnimatePresence>

          <div>
            <Field label="Amount (Rs)" icon="wallet">
              <input className={`${input} pl-11`} type="number" min="1" placeholder="e.g. 5000" {...register("amount", { required: true, min: 1 })} />
            </Field>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1000, 2000, 5000].map((v) => (
                <button
                  type="button"
                  key={v}
                  className={`chip ${Number(amount) === v ? "!bg-brand !text-white !ring-brand" : ""}`}
                  onClick={() => setValue("amount", v)}
                >
                  Rs {v}
                </button>
              ))}
            </div>
          </div>
          <button className={`${btn} w-full py-3.5`} disabled={isSubmitting}>
            {isSubmitting ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
            Top up
          </button>
        </motion.form>
      </div>
    </div>
  );
}
