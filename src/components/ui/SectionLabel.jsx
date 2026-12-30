export default function SectionLabel({ index, children }) {
  return (
    <p className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-mute">
      <span className="text-lime">{index}</span>
      <span className="h-px w-10 bg-white/25" />
      {children}
    </p>
  );
}