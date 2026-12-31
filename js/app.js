/* Boot: loader intro, standard navbar, footer, router with page-name transition, click tracking. */
const App = { n: 0, cart() { this.n++; const b = $("#cartN"); if (b) { b.textContent = this.n; b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 400); } } };
(() => {
  const view = $("#view"), veil = $("#veil"), F = CONTENT.footer;
  let current = null, busy = false;

  // Standard navbar: logo, text links, cart and call to action, burger on small screens.
  const links = h("nav", { id: "nav", "aria-label": "Main" }, ...CONTENT.nav.map(n => h("a", { href: "#" + n.id, "data-track": "nav-" + n.id }, n.label)));
  const burger = h("button", { class: "burger", type: "button", "aria-label": "Menu", "data-tip": "Menu" }, icon("burger"));
  burger.addEventListener("click", () => $("#top").classList.toggle("open"));
  links.addEventListener("click", () => $("#top").classList.remove("open"));
  $("#top").append(h("a", { href: "#home", class: "logo", "data-track": "logo" }, CONTENT.brand), links,
    h("div", { class: "nav-r" }, h("span", { class: "cart", "data-tip": "Your order" }, icon("cart"), h("i", { id: "cartN" }, "0")), h("a", { href: "#" + CONTENT.cta.to, class: "btn sm shape", "data-track": "nav-cta" }, CONTENT.cta.label), burger));

  // Standard footer built from the dictionary.
  const lab = id => CONTENT.pageLabels[id];
  $("#foot").append(h("div", { class: "foot-in" },
    h("div", {}, h("div", { class: "logo" }, CONTENT.brand), h("p", {}, F.about), h("div", { class: "soc" }, ...F.socials.map(s => h("a", { href: "#contact", class: "ico shape", "data-tip": s.label, "aria-label": s.label, "data-track": "social-" + s.label }, icon(s.icon))))),
    ...F.columns.map(c => h("div", {}, h("h3", {}, c.title), ...c.links.map(l => h("a", { href: "#" + l, class: "fl" }, lab(l))))),
    h("div", {}, h("h3", {}, "Visit"), ...CONTENT.contact.info.map(i => h("p", { class: "fi" }, icon(i.icon), i.value)))), h("p", { class: "copy" }, F.copy + " ", h("a", { href: "admin.html" }, "Admin")));

  function render(id) {
    const page = Pages[id] ? id : "home";
    view.replaceChildren(Pages[page]());
    $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
    scrollTo(0, 0); UI.watch(view); UI.frame();
    Stats.hit("pages", page); document.title = CONTENT.brand + " | " + lab(page);
  }
  // The transition names the page it is going to, letter by letter.
  function word(label) {
    const w = $("#veilWord"); w.replaceChildren(...[...label.toUpperCase()].map((c, i) => { const s = h("span", {}, c === " " ? "\u00a0" : c); s.style.transitionDelay = 120 + i * 60 + "ms"; return s; }));
  }
  function go() {
    const id = Pages[location.hash.slice(1)] ? location.hash.slice(1) : "home";
    if (id === current) return;
    if (!current) { current = id; render(id); return; }
    if (busy) return; busy = true; word(lab(id)); veil.classList.add("on");
    setTimeout(() => { current = id; render(id); veil.classList.remove("on"); veil.classList.add("out"); setTimeout(() => { veil.classList.add("snap"); veil.classList.remove("out"); void veil.offsetWidth; veil.classList.remove("snap"); busy = false; }, 700); }, reduced ? 0 : 1300);
  }
  addEventListener("hashchange", go);
  document.addEventListener("click", e => { const t = e.target.closest("[data-track]"); if (t) Stats.hit("clicks", t.dataset.track); });

  const lw = $("#loaderWord");
  [...CONTENT.loaderWord].forEach((ch, i) => { const s = h("span", {}, ch); s.style.animationDelay = i * 90 + "ms"; lw.append(s); });
  UI.init(); Guard.init();
  setTimeout(() => $("#loader").classList.add("done"), reduced ? 100 : 2200);
  go();
})();
