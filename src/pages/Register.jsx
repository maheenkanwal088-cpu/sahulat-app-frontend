import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import { errorMessage } from "../api/client.js";
import { homeFor } from "../utils/roles.js";
import Icon from "../components/Icon.jsx";
import Logo from "../components/Logo.jsx";
import Field from "../components/Field.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import { JaliPattern, JaliMandala } from "../components/Jali.jsx";
import { SERVICES, AREAS } from "../utils/services.js";
import { btn, errorText, input } from "../utils/ui.js";

const ROLES = [
  { value: "customer", title: "I need services", desc: "Book and track services", icon: "user", grad: "from-amber-400 to-orange-500" },
  { value: "provider", title: "I provide services", desc: "Take jobs and earn", icon: "briefcase", grad: "from-brand to-brand-deep" },
];

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { role: "customer", area: "DHA", category: "Home Services" },
  });
  const role = watch("role");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await signUp(values);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 py-10 sm:p-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[46vh] bg-gradient-to-br from-brand-deep via-[#08505a] to-[#0a3441]">
        <JaliPattern className="text-white opacity-[0.06]" />
        <JaliMandala className="absolute -right-32 -top-40 w-[560px] text-gold opacity-25" />
      </div>
      <span className="absolute -left-24 bottom-0 -z-10 h-80 w-80 animate-drift rounded-full bg-gold/25 blur-3xl" />

      <div className="w-full max-w-xl">
        <div className="mb-6 flex items-center justify-between">
          <Logo light />
          <Link to="/login" className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/25">
            Log in
          </Link>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          onSubmit={handleSubmit(onSubmit)}
          className="card space-y-6 p-6 shadow-lift sm:p-9"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl">Create your account</h1>
            <p className="mt-2 text-ink/65">Choose how you will use Sahulat.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {ROLES.map((r) => {
              const active = role === r.value;
              return (
                <motion.label
                  key={r.value}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative cursor-pointer rounded-3xl p-4 ring-2 transition-colors duration-300 ${active ? "bg-brand-soft/60 ring-brand" : "bg-white ring-ink/10 hover:ring-ink/25"}`}
                >
                  <input type="radio" value={r.value} className="sr-only" {...register("role")} />
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${r.grad}`}>
                    <Icon name={r.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-3 font-bold leading-snug">{r.title}</p>
                  <p className="mt-1 text-xs text-ink/55">{r.desc}</p>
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

          <AnimatePresence>
            {error && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className={`${errorText} overflow-hidden`} role="alert">
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" icon="user" className="sm:col-span-2">
              <input className={`${input} pl-11`} placeholder="Your name" autoComplete="name" {...register("name", { required: true })} />
            </Field>
            <Field label="Email" icon="mail" className="sm:col-span-2">
              <input className={`${input} pl-11`} type="email" placeholder="you@example.com" autoComplete="email" {...register("email", { required: true })} />
            </Field>
            <Field label="Password" icon="lock" className="sm:col-span-2">
              <input
                className={`${input} pl-11 pr-12`}
                type={show ? "text" : "password"}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                {...register("password", { required: true, minLength: 8 })}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-ink/45 transition hover:bg-ink/5 hover:text-ink"
              >
                <Icon name={show ? "eyeOff" : "eye"} className="h-[18px] w-[18px]" />
              </button>
            </Field>
            <Field label="Area" icon="pin">
              <select className={`${input} appearance-none pl-11`} {...register("area")}>
                {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </Field>
            <AnimatePresence>
              {role === "provider" && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
                  <Field label="Service" icon="briefcase">
                    <select className={`${input} appearance-none pl-11`} {...register("category", { required: true })}>
                      {SERVICES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                    </select>
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {role === "provider" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-3 rounded-2xl bg-gold-soft p-3.5 text-sm text-ink/75 ring-1 ring-gold/40">
                  <ServiceBadge category={watch("category")} size="h-10 w-10" />
                  An admin will verify your account before requests appear.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button className={`${btn} w-full py-3.5`} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Creating account
              </>
            ) : (
              "Create account"
            )}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
