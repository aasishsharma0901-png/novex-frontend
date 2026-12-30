import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Mail, Trash2, X } from "lucide-react";
import useReducedMotion from "../hooks/useReducedMotion";
import { btnGhost, formatDate, inputClass, STATUS, STATUS_ORDER } from "./constants";
import { Spinner } from "./ui";

const FOCUSABLE =
  'a[href], button:not([disabled]), select:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])';

function Field({ label, children }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-widest text-mute">{label}</dt>
      <dd className="mt-1 break-words">{children}</dd>
    </div>
  );
}

export default function EnquiryDrawer({ enquiry, api, onClose, onChanged, onDeleted }) {
  const panel = useRef(null);
  const closeButton = useRef(null);
  const onCloseRef = useRef(onClose);
  const reduced = useReducedMotion();

  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Focus handling, Escape, focus trap and scroll lock
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = panel.current?.querySelectorAll(FOCUSABLE);
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  async function changeStatus(e) {
    const next = e.target.value;
    if (next === enquiry.status) return;
    setSaving(true);
    setError("");
    try {
      onChanged(await api.updateStatus(enquiry.id, next));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    setDeleting(true);
    setError("");
    try {
      await api.remove(enquiry.id);
      onDeleted(enquiry.id);
    } catch (err) {
      setError(err.message);
      setDeleting(false);
      setConfirming(false);
    }
  }

  const transition = { duration: reduced ? 0.01 : 0.4, ease: [0.16, 1, 0.3, 1] };
  const subject = encodeURIComponent("Re: your enquiry to NOVEX DIGITAL");

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />

      <motion.aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={transition}
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-surface text-paper"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line p-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-mute">Enquiry #{enquiry.id}</p>
            <h2 id="drawer-title" className="mt-2 font-display text-3xl font-bold uppercase leading-none">
              {enquiry.name}
            </h2>
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="p-2 text-mute transition-colors hover:text-lime"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-8 p-6">
          <dl className="grid gap-6 sm:grid-cols-2">
            <Field label="Email">
              <a href={`mailto:${enquiry.email}`} className="text-lime underline-offset-4 hover:underline">
                {enquiry.email}
              </a>
            </Field>
            <Field label="Company">{enquiry.company || "Not provided"}</Field>
            <Field label="Service">{enquiry.service}</Field>
            <Field label="Budget">{enquiry.budget}</Field>
            <Field label="Received">{formatDate(enquiry.createdAt)}</Field>
            <Field label="Last updated">{formatDate(enquiry.updatedAt)}</Field>
          </dl>

          <div>
            <p className="text-xs uppercase tracking-widest text-mute">Project description</p>
            <p className="mt-2 whitespace-pre-wrap break-words border border-line bg-ink p-4 leading-relaxed">
              {enquiry.message}
            </p>
          </div>

          <div>
            <label htmlFor="status" className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-mute">
              Status {saving && <Spinner className="text-lime" />}
            </label>
            <select
              id="status"
              value={enquiry.status}
              onChange={changeStatus}
              disabled={saving || deleting}
              className={inputClass}
            >
              {STATUS_ORDER.map((s) => (
                <option key={s} value={s} className="bg-surface">
                  {STATUS[s].label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-sm text-[#ff9b9b]">
              {error}
            </p>
          )}
        </div>

        <footer className="space-y-4 border-t border-line p-6">
          <a href={`mailto:${enquiry.email}?subject=${subject}`} className={`${btnGhost} w-full`}>
            <Mail size={16} aria-hidden="true" /> Reply by email
          </a>

          {confirming ? (
            <div role="alertdialog" aria-label="Confirm delete" className="border border-[#ff6b6b]/50 p-4">
              <p className="text-sm">Delete this enquiry permanently? This cannot be undone.</p>
              <div className="mt-4 flex gap-3">
                <button type="button" onClick={() => setConfirming(false)} disabled={deleting} className={btnGhost}>
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={remove}
                  disabled={deleting}
                  className="inline-flex items-center justify-center gap-2 bg-[#ff6b6b] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {deleting && <Spinner />} Yes, delete
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-mute transition-colors hover:text-[#ff6b6b]"
            >
              <Trash2 size={16} aria-hidden="true" /> Delete enquiry
            </button>
          )}
        </footer>
      </motion.aside>
    </div>
  );
}