/* Admin side: visitor stats are shown here only, not on the public site.
   Demo sign in needs level 3 (Manager or Admin). Put this page behind server login before launch. Stats come from this browser until a backend exists. */
(() => {
  const view = $("#view"), sp = CONTENT.statsPage; $(".logo").textContent = Brand.name + " Admin"; document.title = Brand.name + " Admin";
  const draw = () => {
    const s = Stats.get(), sum = o => Object.values(o).reduce((a, b) => a + b, 0), top = o => (Object.entries(o).sort((a, b) => b[1] - a[1])[0] || ["none"])[0];
    const kpi = (ic, l, v) => h("div", { class: "card" }, h("span", { class: "stepic shape" }, icon(ic)), h("p", {}, l), h("h3", {}, typeof v === "number" ? h("b", { "data-count": v }, "0") : v));
    const list = (title, o) => {
      const e = Object.entries(o).sort((a, b) => b[1] - a[1]), max = e[0] ? e[0][1] : 1;
      return h("div", { class: "stat-col" }, h("h2", {}, title), ...(e.length ? e.map(([k, v]) => h("div", { class: "srow" }, h("span", {}, k), h("div", { class: "track" }, h("i", { "data-w": Math.round(v / max * 100) })), h("b", { "data-count": v }, "0"))) : [h("p", {}, sp.empty)]));
    };
    const reset = h("button", { class: "btn ghost shape", type: "button" }, "Clear stats"); reset.addEventListener("click", () => { try { localStorage.removeItem(Stats.key); } catch (e) {} draw(); UI.toast("Stats cleared"); });
    view.replaceChildren(h("section", { class: "page" }, h("h1", {}, "Site stats"), h("p", { class: "lead" }, "Seen by admins only."),
      h("div", { class: "grid" }, kpi("chart", "Page views", sum(s.pages)), kpi("star", "Clicks", sum(s.clicks)), kpi("home", "Top page", top(s.pages)), kpi("cart", "Top click", top(s.clicks))),
      list(sp.pages, s.pages), list(sp.clicks, s.clicks), reset));
    UI.watch(view);
  };
  Guard.init();
  Auth.gate(3, u => { draw(); const out = h("button", { class: "btn ghost sm shape", type: "button" }, "Sign out (" + u.name + ")"); out.addEventListener("click", () => Auth.logout()); $(".nav-r").prepend(out); });
})();
