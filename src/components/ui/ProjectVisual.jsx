const line = "bg-white/15";

function Aura() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`flex items-center gap-3 border p-3 ${
            i === 1 ? "border-lime bg-lime/10" : "border-white/10"
          }`}
        >
          <span className={`size-8 shrink-0 rounded-full ${i === 1 ? "bg-lime" : "bg-white/15"}`} />
          <div className="flex-1 space-y-2">
            <div className={`h-2 w-1/3 ${line}`} />
            <div className={`h-2 w-4/5 ${line}`} />
          </div>
          {i === 1 && (
            <span className="bg-lime px-2 py-1 text-[10px] font-semibold uppercase text-ink">
              AI summary
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function Commerce() {
  return (
    <div className="grid h-full grid-cols-2 gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col gap-2 border border-white/10 p-3">
          <div className={`flex-1 ${i === 0 ? "bg-lime" : "bg-white/10"}`} />
          <div className={`h-2 w-2/3 ${line}`} />
          <div className="h-2 w-1/3 bg-lime/70" />
        </div>
      ))}
    </div>
  );
}

function Kanban() {
  const cols = [2, 3, 1];
  return (
    <div className="grid h-full grid-cols-3 gap-3">
      {cols.map((count, c) => (
        <div key={c} className="flex flex-col gap-2 border border-white/10 p-2">
          <div className={`h-2 w-1/2 ${c === 1 ? "bg-lime" : "bg-white/25"}`} />
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="space-y-2 border border-white/10 bg-white/5 p-2">
              <div className={`h-2 w-full ${line}`} />
              <div className={`h-2 w-2/3 ${line}`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Finance() {
  const bars = [35, 55, 40, 70, 50, 85, 65];
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <div className={`h-2 w-20 ${line}`} />
          <div className="h-6 w-36 bg-lime" />
        </div>
        <div className={`h-2 w-12 ${line}`} />
      </div>
      <div className="flex flex-1 items-end gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 ${i === bars.length - 2 ? "bg-lime" : "bg-white/15"}`}
          />
        ))}
      </div>
    </div>
  );
}

const variants = { aura: Aura, commerce: Commerce, kanban: Kanban, finance: Finance };

export default function ProjectVisual({ variant }) {
  const Visual = variants[variant];
  return (
    <div aria-hidden="true" className="absolute inset-0 p-5 md:p-7">
      <Visual />
    </div>
  );
}