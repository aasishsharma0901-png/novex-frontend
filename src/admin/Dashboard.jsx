import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, LogOut, Search, X } from "lucide-react";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { useAuth } from "./auth-context";
import { btnGhost, formatDate, inputClass, STATUS } from "./constants";
import { StatusBadge } from "./ui";
import EnquiryDrawer from "./EnquiryDrawer";

const PAGE_SIZE = 10;
const FILTERS = [
  { value: "", label: "All" },
  { value: "NEW", label: STATUS.NEW.label },
  { value: "IN_PROGRESS", label: STATUS.IN_PROGRESS.label },
  { value: "CLOSED", label: STATUS.CLOSED.label },
];

export default function Dashboard() {
  const { api, signOut } = useAuth();

  const [search, setSearch] = useState("");
  const q = useDebouncedValue(search, 350);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);

  const [reloadKey, setReloadKey] = useState(0);
  const [summaryKey, setSummaryKey] = useState(0);
  const [result, setResult] = useState({ key: "", data: null, error: "" });
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);
  const dirty = useRef(false);

  // "loading" is derived: the stored result belongs to an older request
  const requestKey = `${status}|${q}|${page}|${reloadKey}`;
  const loading = result.key !== requestKey;
  const { data, error } = result;

  useEffect(() => {
    if (!api) return;
    let ignore = false;

    api
      .list({ status, q, page, size: PAGE_SIZE })
      .then((res) => {
        if (ignore) return;
        if (res.content.length === 0 && page > 0) {
          setPage(page - 1); // the last row of the last page was deleted
          return;
        }
        setResult({ key: requestKey, data: res, error: "" });
      })
      .catch((err) => {
        if (!ignore) setResult((prev) => ({ key: requestKey, data: prev.data, error: err.message }));
      });

    return () => {
      ignore = true;
    };
  }, [api, status, q, page, reloadKey, requestKey]);

  useEffect(() => {
    if (!api) return;
    let ignore = false;
    api
      .summary()
      .then((s) => {
        if (!ignore) setSummary(s);
      })
      .catch(() => {
        // the counters are optional; the list shows its own errors
      });
    return () => {
      ignore = true;
    };
  }, [api, summaryKey]);

  const changeSearch = (value) => {
    setSearch(value);
    setPage(0);
  };
  const changeStatus = (value) => {
    setStatus(value);
    setPage(0);
  };

  const closeDrawer = useCallback(() => {
    setSelected(null);
    if (dirty.current) {
      dirty.current = false;
      setReloadKey((k) => k + 1);
    }
  }, []);

  const handleChanged = useCallback((updated) => {
    dirty.current = true;
    setSelected(updated);
    setResult((prev) =>
      prev.data
        ? {
            ...prev,
            data: {
              ...prev.data,
              content: prev.data.content.map((e) => (e.id === updated.id ? updated : e)),
            },
          }
        : prev
    );
    setSummaryKey((k) => k + 1);
  }, []);

  const handleDeleted = useCallback(() => {
    dirty.current = false;
    setSelected(null);
    setReloadKey((k) => k + 1);
    setSummaryKey((k) => k + 1);
  }, []);

  const filtering = Boolean(q.trim() || status);
  const from = data ? data.page * PAGE_SIZE + 1 : 0;
  const to = data ? from + data.content.length - 1 : 0;

  const stats = [
    { label: "Total", value: summary?.total },
    { label: "New", value: summary?.byStatus?.NEW },
    { label: "In progress", value: summary?.byStatus?.IN_PROGRESS },
    { label: "Closed", value: summary?.byStatus?.CLOSED },
  ];

  return (
    <div className="min-h-svh bg-ink text-paper">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <p className="font-display text-lg font-bold tracking-tight">
            NOVEX<span className="text-lime">.</span>{" "}
            <span className="ml-2 text-xs font-normal uppercase tracking-widest text-mute">Admin</span>
          </p>
          <div className="flex items-center gap-6 text-xs uppercase tracking-widest">
            <Link to="/" className="text-mute transition-colors hover:text-lime">
              View site
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 text-mute transition-colors hover:text-lime"
            >
              <LogOut size={14} aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-display text-5xl font-bold uppercase leading-none">
          Enqui<span className="text-lime">ries</span>
        </h1>

        {/* Counters */}
        <dl className="mt-10 grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink p-6">
              <dt className="text-xs uppercase tracking-widest text-mute">{s.label}</dt>
              <dd className="mt-2 font-display text-4xl font-bold text-lime">{s.value ?? "–"}</dd>
            </div>
          ))}
        </dl>

        {/* Toolbar */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-80">
            <label htmlFor="search" className="sr-only">
              Search enquiries
            </label>
            <Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
            <input
              id="search"
              type="search"
              value={search}
              onChange={(e) => changeSearch(e.target.value)}
              placeholder="Search name, email, company, message"
              className={`${inputClass} pl-11 pr-10`}
            />
            {search && (
              <button
                type="button"
                onClick={() => changeSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-mute hover:text-lime"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={status === f.value}
                onClick={() => changeStatus(f.value)}
                className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                  status === f.value
                    ? "bg-lime font-semibold text-ink"
                    : "border border-white/20 text-mute hover:border-lime hover:text-lime"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <section aria-label="Enquiries" aria-busy={loading} className="mt-6">
          <div
            aria-hidden="true"
            className="hidden border-b border-line px-4 py-3 text-xs uppercase tracking-widest text-mute md:grid md:grid-cols-[2fr_1.5fr_1fr_8rem] md:gap-6"
          >
            <span>Name</span>
            <span>Service</span>
            <span>Received</span>
            <span>Status</span>
          </div>

          {error && !loading && (
            <div role="alert" className="mt-6 border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-sm text-[#ff9b9b]">
              {error}{" "}
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="ml-2 underline underline-offset-4"
              >
                Try again
              </button>
            </div>
          )}

          {!data && loading && (
            <ul aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <li key={i} className="animate-pulse border-t border-line px-4 py-5">
                  <div className="h-4 w-1/3 bg-white/10" />
                  <div className="mt-3 h-3 w-1/2 bg-white/5" />
                </li>
              ))}
            </ul>
          )}

          {data && data.content.length === 0 && !loading && (
            <p className="border-t border-line px-4 py-16 text-center text-mute">
              {filtering
                ? "No enquiries match your search or filter."
                : "No enquiries yet. They will appear here when someone submits the contact form."}
            </p>
          )}

          {data && data.content.length > 0 && (
            <ul className={`transition-opacity ${loading ? "opacity-50" : ""}`}>
              {data.content.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(e)}
                    className="grid w-full items-center gap-2 border-t border-line px-4 py-4 text-left transition-colors hover:bg-surface focus-visible:bg-surface md:grid-cols-[2fr_1.5fr_1fr_8rem] md:gap-6"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{e.name}</span>
                      <span className="block truncate text-sm text-mute">
                        {e.email}
                        {e.company ? ` · ${e.company}` : ""}
                      </span>
                    </span>
                    <span className="truncate text-sm">{e.service}</span>
                    <span className="text-sm text-mute">{formatDate(e.createdAt)}</span>
                    <StatusBadge status={e.status} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Pagination */}
        {data && data.totalElements > 0 && (
          <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-sm text-mute">
              Showing {from}–{to} of {data.totalElements}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 0 || loading}
                className={btnGhost}
              >
                <ChevronLeft size={16} aria-hidden="true" /> Previous
              </button>
              <span className="text-xs uppercase tracking-widest text-mute">
                Page {data.page + 1} of {Math.max(data.totalPages, 1)}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                disabled={page + 1 >= data.totalPages || loading}
                className={btnGhost}
              >
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </main>

      <AnimatePresence>
        {selected && (
          <EnquiryDrawer
            key={selected.id}
            enquiry={selected}
            api={api}
            onClose={closeDrawer}
            onChanged={handleChanged}
            onDeleted={handleDeleted}
          />
        )}
      </AnimatePresence>
    </div>
  );
}