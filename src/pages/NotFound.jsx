import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | NOVEX DIGITAL";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      document.title = previousTitle;
      meta.remove();
    };
  }, []);

  return (
    <main className="grid min-h-svh place-items-center bg-ink px-6 text-center text-paper">
      <div>
        <p
          aria-hidden="true"
          className="text-outline font-display font-bold leading-none [font-size:clamp(7rem,28vw,22rem)]"
        >
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold uppercase md:text-5xl">
          This page <span className="text-lime">doesn’t exist</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-mute">
          The link may be broken, or the page may have moved.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex bg-lime px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-paper"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}