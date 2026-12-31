/* Hover effects: cursor spotlight on surfaces and a magnetic pull on buttons. Skipped on touch. */
(() => {
  const SURF = ".btn,.chip,.card,.step,.ico,.irow,.mini,.nav,.w", MAG = ".btn,.chip,.ico,.mini";
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const t = e.target.closest && e.target.closest(SURF); if (!t) return;
    const r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    t.style.setProperty("--mx", x + "px"); t.style.setProperty("--my", y + "px");
    if (t.matches(MAG) && !matchMedia("(prefers-reduced-motion: reduce)").matches) { t.style.setProperty("--tx", ((x / r.width - .5) * 10).toFixed(1) + "px"); t.style.setProperty("--ty", ((y / r.height - .5) * 8).toFixed(1) + "px"); }
  });
  document.addEventListener("pointerout", e => { const t = e.target.closest && e.target.closest(MAG); if (t) { t.style.removeProperty("--tx"); t.style.removeProperty("--ty"); } });
})();
