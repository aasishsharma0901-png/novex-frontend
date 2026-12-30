export default function Marquee({ items, reverse = false, duration = 30 }) {
  const list = (hidden) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-10 pr-10 ${hidden ? "marquee-dup" : ""}`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10">
          <span className="text-outline cursor-default whitespace-nowrap font-display font-bold uppercase leading-none [font-size:clamp(3rem,9vw,8rem)]">
            {item}
          </span>
          <span className="size-3 shrink-0 bg-lime md:size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden">
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${duration}s` }}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}