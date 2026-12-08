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
import { JaliPattern, JaliMandala } from "../components/Jali.jsx";
import { Stagger, Item } from "../components/Motion.jsx";
import { input, btn, errorText } from "../utils/ui.js";

// Test accounts from the README (they exist after running the backend seed)
const DEMOS = [
  { role: "Customer", email: "customer@sahulat.test", icon: "user" },
  { role: "Provider", email: "provider@sahulat.test", icon: "briefcase" },
  { role: "Admin", email: "admin@sahulat.test", icon: "shield" },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await login(values.email, values.password);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const fillDemo = (email) => {
    setValue("email", email);
    setValue("password", "Password123!");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-brand-deep via-[#08505a] to-[#0a3441] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <JaliPattern className="text-white opacity-[0.06]" />
        <JaliMandala className="absolute -bottom-40 -right-40 w-[640px] text-gold opacity-25" />
        <span className="absolute -left-20 top-16 h-72 w-72 animate-drift rounded-full bg-brand-glow/25 blur-3xl" />
        <Logo light className="relative" />

        <div className="relative">
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="font-urdu text-[7rem] leading-none text-gold"
          >
            سہولت
          </motion.p>
          <h2 className="mt-4 max-w-md text-3xl leading-snug">Your services, all in one place.</h2>
          <Stagger className="mt-8 space-y-3" delay={0.4}>
            {[["clock", "Live status at every step"], ["wallet", "One-tap payment from your wallet"], ["shieldCheck", "Verified providers only"]].map(([i, t]) => (
              <Item key={t} className="flex w-fit items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-5 ring-1 ring-white/15 backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink"><Icon name={i} className="h-[18px] w-[18px]" /></span>
                <span className="font-semibold">{t}</span>
              </Item>
            ))}
          </Stagger>
        </div>
        <p className="relative text-sm text-white/60">Everyday services, made simple.</p>
      </aside>

      <div className="relative flex items-center justify-center p-5 sm:p-10">
        <div className="absolute left-5 top-5 lg:hidden"><Logo /></div>
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          onSubmit={handleSubmit(onSubmit)}
          className="card w-full max-w-md space-y-5 p-7 shadow-lift sm:p-9"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl">Welcome back</h1>
            <p className="mt-2 text-ink/65">Log in to your Sahulat account.</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`${errorText} overflow-hidden`}
                role="alert"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <Field label="Email" icon="mail">
            <input className={`${input} pl-11`} type="email" placeholder="you@example.com" autoComplete="email" {...register("email", { required: true })} />
          </Field>

          <Field label="Password" icon="lock">
            <input className={`${input} pl-11 pr-12`} type={show ? "text" : "password"} placeholder="Your password" autoComplete="current-password" {...register("password", { required: true })} />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-ink/45 transition hover:bg-ink/5 hover:text-ink"
            >
              <Icon name={show ? "eyeOff" : "eye"} className="h-[18px] w-[18px]" />
            </button>
          </Field>

          <button className={`${btn} w-full py-3.5`} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Logging in
              </>
            ) : (
              "Log in"
            )}
          </button>

          <div>
            <p className="mb-2 text-center text-xs font-semibold text-ink/50">Try a test account</p>
            <div className="grid grid-cols-3 gap-2">
              {DEMOS.map((d) => (
                <button key={d.role} type="button" onClick={() => fillDemo(d.email)} className="chip flex items-center justify-center gap-1.5 px-2 text-xs">
                  <Icon name={d.icon} className="h-3.5 w-3.5" /> {d.role}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-ink/65">
            New here? <Link to="/register" className="font-bold text-brand hover:underline">Create an account</Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
