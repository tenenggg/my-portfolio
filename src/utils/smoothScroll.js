/**
 * smoothScroll.js
 * ---------------
 * Smoothly scrolls to a section by ID with cubic easing and sticky-navbar offset.
 * Respects prefers-reduced-motion.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const navbar = document.querySelector(".navbar");
  const navHeight = navbar ? navbar.getBoundingClientRect().height : 0;
  const targetY =
    id === "hero"
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - navHeight);

  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = Math.min(850, Math.max(420, Math.abs(distance) * 0.45));
  let startTime = null;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}
