import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import Icon from "../components/Icon.jsx";
import Logo from "../components/Logo.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import HeroShowcase from "../components/HeroShowcase.jsx";
import CountUp from "../components/CountUp.jsx";
import { JaliPattern, JaliMandala } from "../components/Jali.jsx";
import { Reveal, SplitWords } from "../components/Motion.jsx";
import { SERVICES, AREAS } from "../utils/services.js";

const STEPS = [
  { icon: "plus", title: "Tell us what you need", text: "Pick a service, your area and a time. It takes under a minute." },
  { icon: "shieldCheck", title: "A verified provider accepts", text: "Only admin-checked providers in your service and area see your request." },
  { icon: "wallet", title: "Track it and pay", text: "Follow every stage live, then pay from your wallet in one tap." },
];

const CHECKS = ["CNIC uploaded", "Certificate uploaded", "Approved by an admin"];

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [pin, setPin] = useState(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setPin((p) => (p + 1) % AREAS.length), 1800);
    return () => clearInterval(id);
  }, []);

  const ticker = [...SERVICES.map((s) => ({ t: s.label, i: s.icon })), ...AREAS.map((a) => ({ t: a, i: "pin" }))];

  return (
    <div className="min-h-screen overflow-x-clip">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-brand via-brand-glow to-gold" />

      {/* ---------- Nav ---------- */}
      <header className={`sticky top-0 z-40 transition duration-300 ${scrolled ? "bg-paper/80 shadow-soft backdrop-blur-xl" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Logo />
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost px-5 py-2.5">Log in</Link>
            <Link to="/register" className="btn px-5 py-2.5">Get started</Link>
          </div>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-8 lg:grid-cols-[1.02fr_1fr] lg:pt-14">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-deep shadow-soft"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-brand-glow" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
              Now serving Karachi
            </motion.span>

            <h1 className="mt-6 text-[2.35rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem]">
              <SplitWords text="Everyday help, booked in a minute." delay={0.15} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-6 max-w-md text-lg text-ink/70"
            >
              Home services, health appointments, bills and tutoring. Pay from your Sahulat wallet and watch every step happen live.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/register" className="btn group py-3.5 pl-7 pr-3 text-base">
                Book a service
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition duration-300 group-hover:translate-x-1">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </Link>
              <Link to="/register" className="btn-ghost py-3.5 text-base">Offer your services</Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink/70"
            >
              {[["shieldCheck", "Verified providers"], ["wallet", "Wallet payments"], ["clock", "Live tracking"]].map(([i, t]) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-brand"><Icon name={i} className="h-4 w-4" /></span>
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.8 }}>
            <HeroShowcase />
          </motion.div>
        </div>
      </section>

      {/* ---------- Ticker band ---------- */}
      <div className="relative z-10 -rotate-1 overflow-hidden bg-ink py-4 text-white shadow-lift">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => (
            <span key={i} className="flex items-center gap-3 font-display text-lg font-medium">
              <Icon name={item.i} className="h-5 w-5 text-gold" /> {item.t}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Services ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl">Four services, one place</h2>
          <p className="mt-4 text-lg text-ink/65">Pick what you need. A verified provider in your area can accept it within minutes.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08} className={i % 2 ? "lg:translate-y-10" : ""}>
              <Link to="/register" className="group card card-lift flex h-full flex-col gap-4 p-3">
                <div className="overflow-hidden rounded-[22px]">
                  <div className="transition duration-700 group-hover:scale-110"><ServiceArt category={s.key} className="h-44" /></div>
                </div>
                <div className="px-2 pb-2">
                  <p className="font-display text-lg font-semibold">{s.label}</p>
                  <p className="mt-1 text-sm text-ink/65">{s.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand transition-all group-hover:gap-3">
                    Book now <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="relative bg-white/60 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl sm:text-4xl">From request to receipt</h2>
            <p className="mt-4 text-lg text-ink/65">Three steps, and you always know where your booking stands.</p>
          </Reveal>
          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-9 hidden border-t-2 border-dashed border-brand/30 md:block" />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} className="relative text-center">
                <motion.div
                  whileHover={{ y: -6, rotate: i % 2 ? -2 : 2 }}
                  className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-[24px] bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"
                >
                  <Icon name={s.icon} className="h-8 w-8" />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gold font-display text-xs font-semibold text-ink">{i + 1}</span>
                </motion.div>
                <p className="mt-6 font-display text-lg font-semibold">{s.title}</p>
                <p className="mx-auto mt-2 max-w-xs text-ink/65">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Bento features ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl">Built to be trusted</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* Verified */}
          <Reveal className="md:col-span-3">
            <div className="card relative h-full overflow-hidden p-7">
              <JaliPattern className="text-brand opacity-[0.06]" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"><Icon name="shieldCheck" /></span>
              <p className="relative mt-5 font-display text-xl font-semibold">Verified providers</p>
              <p className="relative mt-2 text-ink/65">Every provider uploads documents and is checked by an admin before taking a single job.</p>
              <ul className="relative mt-6 space-y-3">
                {CHECKS.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.35 }}
                    className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-sm font-semibold"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.35, type: "spring", stiffness: 400, damping: 14 }}
                      className="grid h-6 w-6 place-items-center rounded-full bg-brand text-white"
                    >
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </motion.span>
                    {c}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Wallet */}
          <Reveal delay={0.1} className="md:col-span-3">
            <div className="relative h-full overflow-hidden rounded-[26px] bg-gradient-to-br from-brand via-[#0a6a6e] to-brand-deep p-7 text-white shadow-lift">
              <JaliPattern className="text-white opacity-[0.08]" />
              <span className="absolute -right-10 -top-10 h-44 w-44 animate-drift rounded-full bg-gold/40 blur-3xl" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-gold ring-1 ring-white/20"><Icon name="wallet" /></span>
              <p className="relative mt-5 font-display text-xl font-semibold">Wallet payments</p>
              <p className="relative mt-2 max-w-sm text-white/80">Top up once and pay for any booking in a single tap. No cash handling.</p>
              <div className="relative mt-8 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
                <p className="text-sm text-white/65">Available balance</p>
                <p className="font-display text-3xl font-semibold">Rs <CountUp value={5000} /></p>
              </div>
            </div>
          </Reveal>

          {/* Areas */}
          <Reveal delay={0.05} className="md:col-span-4">
            <div className="card relative h-full overflow-hidden p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md"><Icon name="pin" /></span>
                  <p className="mt-5 font-display text-xl font-semibold">Matched by area</p>
                  <p className="mt-2 max-w-sm text-ink/65">Requests reach verified providers in your service and your part of Karachi.</p>
                </div>
                <p className="text-right font-display text-5xl font-semibold text-brand"><CountUp value={AREAS.length} /><span className="block text-sm font-body font-semibold text-ink/55">areas covered</span></p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {AREAS.map((a, i) => (
                  <span
                    key={a}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition-all duration-500 ${
                      pin === i ? "scale-105 bg-brand text-white ring-brand shadow-glow" : "bg-white text-ink/70 ring-ink/10"
                    }`}
                  >
                    <Icon name="pin" className="h-3.5 w-3.5" /> {a}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Live */}
          <Reveal delay={0.15} className="md:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-gold to-amber-400 p-7 text-ink shadow-gold">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-gold"><Icon name="clock" /></span>
              <div className="mt-8">
                <p className="font-display text-5xl font-semibold"><CountUp value={5} /></p>
                <p className="mt-1 font-display text-lg font-semibold">Live tracking stages</p>
                <p className="mt-1 text-sm text-ink/75">From requested to completed.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-brand-deep via-[#08505a] to-[#0a3441] p-10 text-white md:p-16">
            <JaliPattern className="text-white opacity-[0.06]" />
            <JaliMandala className="absolute -right-24 -top-24 w-[420px] text-gold opacity-30" />
            <p className="absolute -bottom-6 right-8 select-none font-urdu text-[9rem] leading-none text-white/10 md:text-[13rem]" aria-hidden="true">سہولت</p>
            <div className="relative max-w-lg">
              <h2 className="text-3xl sm:text-4xl">Ready when you are.</h2>
              <p className="mt-4 text-lg text-white/80">Create a free account and book your first service in under two minutes.</p>
              <Link to="/register" className="btn-gold mt-8 py-3.5 text-base">
                Create free account <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-ink/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
          <Logo />
          <p className="text-sm text-ink/55">Everyday services, made simple.</p>
          <div className="flex gap-5 text-sm font-semibold text-ink/70">
            <Link to="/login" className="hover:text-brand">Log in</Link>
            <Link to="/register" className="hover:text-brand">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
