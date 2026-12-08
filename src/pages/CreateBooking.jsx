import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import Icon from "../components/Icon.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import Field from "../components/Field.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { SERVICES, AREAS } from "../utils/services.js";
import { btn, errorText, input, label } from "../utils/ui.js";

export default function CreateBooking() {
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { category: "Home Services", area: "DHA" },
  });
  const category = watch("category");
  const amount = watch("amount");
  const [error, setError] = useState("");

  const onSubmit = async (v) => {
    setError("");
    try {
      const { data } = await api.post("/bookings", {
        category: v.category,
        area: v.area,
        address: v.address,
        scheduledAt: v.scheduledAt ? new Date(v.scheduledAt).toISOString() : undefined,
        amount: Number(v.amount),
      });
      navigate(`/bookings/${data._id}`);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader title="Book a service" subtitle="Choose a service, then add the details." />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stagger className="space-y-6">
          <Item>
            <section className="card">
              <p className={label}>Service</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s) => {
                  const active = category === s.key;
                  return (
                    <motion.label
                      key={s.key}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className={`group relative flex cursor-pointer items-center gap-3 rounded-3xl p-4 ring-2 transition-colors duration-300 ${active ? "bg-brand-soft/60 ring-brand" : "bg-white ring-ink/10 hover:ring-ink/25"}`}
                    >
                      <input type="radio" value={s.key} className="sr-only" {...register("category", { required: true })} />
                      <ServiceBadge category={s.key} />
                      <span>
                        <span className="block font-bold">{s.label}</span>
                        <span className="block text-xs text-ink/55">{s.blurb}</span>
                      </span>
                      <AnimatePresence>
                        {active && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ type: "spring", stiffness: 420, damping: 16 }}
                            className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-brand text-white"
                          >
                            <Icon name="check" className="h-3.5 w-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.label>
                  );
                })}
              </div>
            </section>
          </Item>

          <Item>
            <section className="card grid gap-4 sm:grid-cols-2">
              {error && <p className={`${errorText} sm:col-span-2`} role="alert">{error}</p>}
              <Field label="Area" icon="pin">
                <select className={`${input} appearance-none pl-11`} {...register("area", { required: true })}>
                  {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </Field>
              <Field label="Date and time" icon="calendar">
                <input className={`${input} pl-11`} type="datetime-local" {...register("scheduledAt")} />
              </Field>
              <Field label="Address" icon="home" className="sm:col-span-2">
                <input className={`${input} pl-11`} placeholder="House, street, block" {...register("address")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Amount (Rs)" icon="wallet">
                  <input className={`${input} pl-11`} type="number" min="0" placeholder="e.g. 1500" {...register("amount", { required: true, min: 0 })} />
                </Field>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[500, 1000, 1500, 2500].map((v) => (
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
            </section>
          </Item>

          <Item>
            <button className={`${btn} w-full py-4 text-base`} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Booking
                </>
              ) : (
                "Confirm booking"
              )}
            </button>
          </Item>
        </Stagger>
      </form>
    </div>
  );
}
