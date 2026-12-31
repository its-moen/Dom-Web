/* Reusable UI effects: reveal, typing, counters, parallax, hscroll, progress, toast. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (k === "class") e.className = v; else e.setAttribute(k, v); }
  kids.flat().forEach(k => e.append(k && k.nodeType ? k : document.createTextNode(k ?? "")));
  return e;
}
function pic(src, alt) {
  const i = h("img", { src, alt: alt || "", loading: "lazy", decoding: "async" });
  i.addEventListener("error", () => i.remove()); return i;
}
const UI = {
  io: new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; UI.io.unobserve(el);
    if (el.dataset.reveal !== undefined) el.classList.add("in");
    if (el.dataset.type) UI.type(el);
    if (el.dataset.count) UI.count(el);
    if (el.dataset.w) el.style.width = el.dataset.w + "%";
  }), { threshold: 0.2 }),
  watch(root) { $$("[data-reveal],[data-type],[data-count],[data-w]", root).forEach(e => UI.io.observe(e)); },
  type(el) {
    const t = el.dataset.type; el.textContent = ""; el.classList.add("typing");
    if (reduced) { el.textContent = t; return; }
    let i = 0; const id = setInterval(() => { el.textContent = t.slice(0, ++i); if (i >= t.length) { clearInterval(id); el.classList.remove("typing"); } }, 55);
  },
  count(el) {
    const to = +el.dataset.count, dur = 1500, t0 = performance.now();
    if (reduced) { el.textContent = to.toLocaleString(); return; }
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },
  frame() {
    const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1), pct = Math.round(scrollY / max * 100);
    $("#pFill").style.width = pct + "%"; $("#pLabel").textContent = pct + "%";
    $$("[data-parallax]").forEach(m => {
      const r = m.getBoundingClientRect(), c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      m.firstElementChild.style.setProperty("--py", (c * -40).toFixed(1) + "px");
    });
    $$("[data-hscroll]").forEach(s => {
      const r = s.parentElement.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
      s.style.transform = "translateX(" + (-Math.max(0, Math.min(1, p)) * Math.max(s.scrollWidth - innerWidth * 0.6, 0)).toFixed(0) + "px)";
    });
  },
  init() { let t = false; addEventListener("scroll", () => { if (!t) { t = true; requestAnimationFrame(() => { UI.frame(); t = false; }); } }, { passive: true }); addEventListener("resize", UI.frame); },
  toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(UI._t); UI._t = setTimeout(() => t.classList.remove("on"), 1800); }
};
