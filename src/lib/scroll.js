let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export function scrollToTarget(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

export function handleAnchor(event, href) {
  if (!href?.startsWith("#")) return;
  event.preventDefault();
  scrollToTarget(href);
}

export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  } else {
    document.body.style.overflow = locked ? "hidden" : "";
  }
}