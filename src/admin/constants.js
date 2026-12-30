export const STATUS = {
  NEW: { label: "New", className: "bg-lime text-ink" },
  IN_PROGRESS: { label: "In progress", className: "border border-lime text-lime" },
  CLOSED: { label: "Closed", className: "border border-white/20 text-mute" },
};

export const STATUS_ORDER = ["NEW", "IN_PROGRESS", "CLOSED"];

export const inputClass =
  "w-full border border-white/20 bg-transparent px-4 py-3 text-paper outline-none transition-colors placeholder:text-white/50 focus:border-lime [color-scheme:dark]";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-lime px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-paper disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-lime hover:text-lime disabled:opacity-50";

export const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));