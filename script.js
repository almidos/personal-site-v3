// Alex Mimura — site behavior
// 1) Mouse-follow spotlight (updates CSS vars on <body>)
// 2) Active nav highlighting via IntersectionObserver
// 3) Reveal-on-scroll for sections, jobs, and principles

(() => {
  const spotlight = document.querySelector(".spotlight");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Spotlight ──────────────────────────────────────────────
  if (spotlight && !reduceMotion && matchMedia("(hover: hover)").matches) {
    let rafId = null;
    let pending = null;
    window.addEventListener("pointermove", (e) => {
      pending = { x: e.clientX, y: e.clientY };
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!pending) return;
        spotlight.style.setProperty("--mx", pending.x + "px");
        spotlight.style.setProperty("--my", pending.y + "px");
      });
    });
  }

  // ── Active nav ─────────────────────────────────────────────
  const navLinks = document.querySelectorAll("[data-nav]");
  const linkById = Object.fromEntries(
    Array.from(navLinks).map((a) => [a.dataset.nav, a])
  );

  const sections = document.querySelectorAll("section[id]");
  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
  };

  const activeObserver = new IntersectionObserver(
    (entries) => {
      // Pick the entry closest to the top of the viewport that is intersecting.
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((s) => activeObserver.observe(s));

  // ── Reveal-on-scroll ──────────────────────────────────────
  const revealTargets = document.querySelectorAll(
    ".section, .job, .principles li, .coming-soon"
  );
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
})();
