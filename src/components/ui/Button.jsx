import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import useMagnetic from "../../hooks/useMagnetic";
import { handleAnchor } from "../../lib/scroll";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wider transition-colors duration-300 will-change-transform";

const variants = {
  primary: "bg-lime text-ink hover:bg-paper",
  ghost: "border border-white/25 text-paper hover:border-lime hover:text-lime",
};

const sizes = {
  md: "px-8 py-4 text-sm",
  sm: "px-6 py-3 text-xs",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon = true,
  onClick,
  children,
  ...rest
}) {
  const ref = useRef(null);
  useMagnetic(ref);
  const Comp = href ? "a" : "button";

  const handleClick = (e) => {
    if (href) handleAnchor(e, href);
    onClick?.(e);
  };

  return (
    <Comp
      ref={ref}
      href={href}
      type={href ? undefined : "button"}
      onClick={handleClick}
      className={`${base} ${variants[variant]} ${sizes[size]}`}
      {...rest}
    >
      {children}
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          size={size === "sm" ? 14 : 18}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </Comp>
  );
}