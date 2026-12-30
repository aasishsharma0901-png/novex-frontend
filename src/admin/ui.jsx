import { STATUS } from "./constants";

export function StatusBadge({ status }) {
  const s = STATUS[status] ?? STATUS.NEW;
  return (
    <span
      className={`inline-block w-fit whitespace-nowrap px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${s.className}`}
    >
      {s.label}
    </span>
  );
}

export function Spinner({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}