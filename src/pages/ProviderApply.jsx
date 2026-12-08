import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import api, { errorMessage } from "../api/client.js";
import Icon from "../components/Icon.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { JaliPattern } from "../components/Jali.jsx";
import { btn, card, errorText, successText, label } from "../utils/ui.js";

const DOC_TYPES = ["CNIC", "Certificate", "License", "Other"];

const STATUS_UI = {
  pending: { text: "Under review", grad: "from-gold to-amber-500", ink: "text-amber-800", help: "An admin is checking your documents." },
  verified: { text: "Verified", grad: "from-brand to-brand-deep", ink: "text-brand-deep", help: "You can now accept requests in your area." },
  rejected: { text: "Rejected", grad: "from-coral to-coral-deep", ink: "text-coral-deep", help: "Upload clearer documents and submit again." },
};

export default function ProviderApply() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { docType: "CNIC" },
  });
  const docType = watch("docType");
  const files = watch("documents");

  const load = () =>
    api.get("/providers/me").then((r) => setProfile(r.data)).catch((e) => setError(errorMessage(e)));

  useEffect(() => { load(); }, []);

  const onSubmit = async (v) => {
    setError("");
    setMessage("");
    const form = new FormData();
    form.append("docType", v.docType);
    Array.from(v.documents || []).forEach((file) => form.append("documents", file));
    try {
      await api.post("/providers/apply", form);
      setMessage("Documents submitted. An admin will review them.");
      reset({ docType: "CNIC" });
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const status = profile ? STATUS_UI[profile.verificationStatus] : null;
  const picked = Array.from(files || []);

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader title="Verification" subtitle="Verified providers get a badge that customers can see." />

      {profile && status && (
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden p-0">
          <div className={`relative flex flex-wrap items-center justify-between gap-4 bg-gradient-to-br p-6 text-white ${status.grad}`}>
            <JaliPattern className="text-white opacity-20" />
            <div className="relative flex items-center gap-4">
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 }}
                className="grid h-14 w-14 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/40 backdrop-blur"
              >
                <Icon name="shieldCheck" className="h-7 w-7" />
              </motion.span>
              <div>
                <p className="text-sm text-white/85">Service</p>
                <p className="font-display text-lg font-semibold">{profile.category}</p>
              </div>
            </div>
            <span className={`relative rounded-full bg-white px-4 py-1.5 text-sm font-bold ${status.ink}`}>{status.text}</span>
          </div>
          <div className="space-y-3 p-6">
            <p className="font-semibold">{status.help}</p>
            {profile.rejectionReason && (
              <p className="rounded-2xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral-deep">Reason: {profile.rejectionReason}</p>
            )}
            <p className="flex items-center gap-2 text-sm text-ink/55">
              <Icon name="file" className="h-4 w-4" /> {profile.documents.length} document(s) uploaded
            </p>
          </div>
        </motion.section>
      )}

      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        onSubmit={handleSubmit(onSubmit)}
        className={`${card} space-y-6`}
      >
        <h2 className="text-lg">Upload documents</h2>
        <AnimatePresence>
          {error && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className={`${errorText} overflow-hidden`} role="alert">{error}</motion.p>}
          {message && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className={`${successText} overflow-hidden`}>{message}</motion.p>}
        </AnimatePresence>

        <div>
          <p className={label}>Document type</p>
          <div className="flex flex-wrap gap-1 rounded-full bg-paper p-1">
            {DOC_TYPES.map((t) => (
              <label key={t} className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${docType === t ? "text-white" : "text-ink/65 hover:text-ink"}`}>
                {docType === t && (
                  <motion.span layoutId="doc-type" className="absolute inset-0 rounded-full bg-gradient-to-br from-brand to-brand-deep shadow-glow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <input type="radio" value={t} className="sr-only" {...register("docType")} />
                <span className="relative">{t}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <motion.label
            whileHover={{ scale: 1.01 }}
            className="group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[26px] border-2 border-dashed border-brand/40 bg-brand-soft/30 px-6 py-10 text-center transition-colors hover:border-brand hover:bg-brand-soft/60"
          >
            <JaliPattern className="text-brand opacity-[0.06]" />
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"
            >
              <Icon name="upload" className="h-7 w-7" />
            </motion.span>
            <span className="relative mt-4 font-bold">{picked.length ? `${picked.length} file(s) selected` : "Choose files to upload"}</span>
            <span className="relative mt-1 text-xs text-ink/55">PDF, JPG or PNG, up to 4MB each</span>
            <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="sr-only" {...register("documents", { required: true })} />
          </motion.label>

          <ul className="mt-3 flex flex-wrap gap-2">
            <AnimatePresence>
              {picked.map((f) => (
                <motion.li
                  key={f.name + f.size}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex max-w-full items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold ring-1 ring-ink/10"
                >
                  <Icon name="file" className="h-4 w-4 shrink-0 text-brand" />
                  <span className="truncate">{f.name}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>

        <button className={`${btn} w-full py-3.5`} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Uploading
            </>
          ) : (
            "Submit documents"
          )}
        </button>
      </motion.form>
    </div>
  );
}
