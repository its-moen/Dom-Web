/* Each page is a function returning an element built from CONTENT. Sections are small reusable builders. */
const Sec = {
  timeline() { return h("div", {}, Sec.title("Our story", "right"), h("div", { class: "timeline" }, ...CONTENT.timeline.map((t, i) => h("div", { class: "tl", "data-reveal": i % 2 ? "right" : "left" }, h("b", {}, t.year), h("h3", {}, t.title), h("p", {}, t.text))))); },
  team() { return h("div", {}, Sec.title("The baker"), h("div", { class: "grid" }, ...CONTENT.team.map(m => h("div", { class: "card", "data-reveal": "up" }, Sec.mask(m.img, m.name, "sq"), h("h3", {}, m.name), h("p", {}, m.role))))); },
  contact() {
    const c = CONTENT.contact, f = h("form", { class: "form" });
    c.fields.forEach(n => f.append(h("label", {}, n, n === "Message" ? h("textarea", { rows: "4", maxlength: "500" }) : h("input", { type: "text", maxlength: "80", autocomplete: "off" }))));
    f.append(h("button", { class: "btn shape", type: "submit" }, c.button)); f.addEventListener("submit", e => { e.preventDefault(); UI.toast(c.sent); });
    return h("div", {}, Sec.title("Contact us"), h("p", { class: "lead" }, c.text), h("div", { class: "split gap" }, f, h("div", { class: "info" }, ...c.info.map(i => h("div", { class: "card irow", "data-reveal": "right" }, h("span", { class: "stepic shape" }, icon(i.icon)), h("div", {}, h("strong", {}, i.label), h("p", {}, i.value)))))));
  },
  mask(src, alt, cls) { return h("div", { class: "mask " + cls, "data-parallax": "" }, h("div", { class: "inner" }, pic(src, alt))); },
  title(t, dir) { return h("h2", { "data-reveal": dir || "up" }, t); },
  card(p) {
    const b = h("button", { class: "chip shape", type: "button", "data-track": "add-" + p.id }, "Add");
    b.addEventListener("click", () => { UI.toast(CONTENT.toast.added + ": " + p.name); App.cart(); });
    return h("article", { class: "card", "data-reveal": "up" }, Sec.mask(p.img, p.name, "sq"), h("h3", {}, p.name), h("p", {}, p.note),
      h("div", { class: "row" }, h("strong", {}, p.price + " UGX"), b));
  },
  hero() {
    const c = CONTENT.hero;
    return h("div", { class: "hero" }, h("div", { class: "blob b1" }), h("div", { class: "blob b2" }),
      h("div", { class: "hero-copy" }, h("h1", { "data-reveal": "up" }, c.title), h("p", { class: "typed", "data-type": c.typed }), h("p", { class: "lead", "data-reveal": "left" }, c.text),
        h("div", { class: "row-gap" }, h("a", { href: "#menu", class: "btn shape", "data-track": "hero-cta" }, "See the menu"), h("a", { href: "#story", class: "btn ghost shape", "data-track": "hero-story" }, "Our story"))),
      Sec.mask(c.img, c.alt, "hero-img"));
  },
  nums() { return h("div", { class: "nums" }, ...CONTENT.hero.numbers.map(x => h("div", { "data-reveal": "up" }, h("b", { "data-count": x.value }, "0"), h("span", {}, x.label)))); },
  strip() { return h("div", { class: "hwrap" }, h("div", { class: "hstrip", "data-hscroll": "" }, ...CONTENT.strip.map(s => h("span", {}, s)))); },
  featured() { return h("div", {}, Sec.title("Fresh today"), h("div", { class: "grid" }, ...CONTENT.products.slice(0, 3).map(Sec.card))); },
  about() {
    const a = CONTENT.about;
    return h("div", { class: "split" }, Sec.mask(a.img, a.alt, "tall"), h("div", { "data-reveal": "right" }, h("h2", {}, a.title), h("p", { class: "lead" }, a.text),
      h("ul", { class: "ticks" }, ...a.points.map(t => h("li", {}, icon("check"), t)))));
  },
  process() { return h("div", {}, Sec.title("From flour to your table"), h("div", { class: "steps" }, ...CONTENT.process.map((s, i) =>
    h("div", { class: "step", "data-reveal": i % 2 ? "right" : "left" }, h("span", { class: "stepic shape" }, icon(s.icon)), h("h3", {}, s.title), h("p", {}, s.text))))); },
  reviews() { return h("div", {}, Sec.title("Kind words"), h("div", { class: "grid" }, ...CONTENT.reviews.map(r =>
    h("figure", { class: "card quote", "data-reveal": "up" }, h("div", { class: "stars" }, ...[1, 2, 3, 4, 5].map(() => icon("star"))), h("blockquote", {}, r.text), h("figcaption", {}, h("strong", {}, r.name), " " , r.role))))); },
  faq() { return h("div", { class: "faq" }, Sec.title("Questions"), ...CONTENT.faq.map(f => h("details", { "data-reveal": "left" }, h("summary", {}, f.q, icon("chevron")), h("p", {}, f.a)))); },
  newsletter() {
    const n = CONTENT.newsletter, f = h("form", { class: "nl" }, h("input", { type: "text", maxlength: "80", "aria-label": "Email", placeholder: "Your email" }), h("button", { class: "btn shape", type: "submit" }, n.button));
    f.addEventListener("submit", e => { e.preventDefault(); UI.toast(n.sent); });
    return h("div", { class: "news", "data-reveal": "up" }, h("div", {}, h("h2", {}, n.title), h("p", {}, n.text)), f);
  },
  gallery() { return h("div", {}, Sec.title("Inside the bakehouse"), h("div", { class: "gal" }, ...CONTENT.gallery.map((g, i) => Sec.mask(g, "Bakery photo " + (i + 1), "g g" + i)))); },
  navigator(n) {
    const box = h("div", { class: "nav-q", "data-reveal": "left" }), picks = [];
    const step = i => {
      box.replaceChildren(h("h2", {}, n.title));
      if (i >= n.steps.length) {
        const count = id => picks.filter(v => v === id).length, w = [...picks].sort((a, b) => count(b) - count(a))[0], p = CONTENT.products.find(x => x.id === w);
        box.append(h("p", { class: "result" }, n.resultLead + " " + p.name), h("a", { class: "btn light shape", href: "#menu" }, "Order it")); return;
      }
      const s = n.steps[i];
      box.append(h("p", {}, s.q), h("div", { class: "opts" }, ...s.options.map(o => { const b = h("button", { class: "chip shape", type: "button", "data-track": "quiz" }, o.label); b.addEventListener("click", () => { picks.push(o.pick); step(i + 1); }); return b; })));
    };
    step(0); return box;
  }
};
const Pages = {
  home: () => h("section", { class: "page home" }, Sec.hero(), Sec.nums(), Sec.strip(), Sec.featured(), Sec.about(), Sec.process(), Sec.timeline(), Sec.reviews(), Sec.navigator(CONTENT.navigator), Sec.faq(), Sec.newsletter()),
  menu() {
    const grid = h("div", { class: "grid" }), bar = h("div", { class: "filters" });
    const draw = cat => { grid.replaceChildren(...CONTENT.products.filter(p => cat === "All" || p.cat === cat).map(Sec.card)); UI.watch(grid); $$("button", bar).forEach(b => b.classList.toggle("on", b.textContent === cat)); };
    CONTENT.categories.forEach(c => { const b = h("button", { class: "chip shape", type: "button", "data-track": "filter-" + c }, c); b.addEventListener("click", () => draw(c)); bar.append(b); });
    const s = h("section", { class: "page" }, h("h1", { "data-reveal": "left" }, "Menu"), h("p", { class: "lead" }, "Everything is baked fresh each morning."), bar, grid); draw("All"); return s;
  },
  about: () => h("section", { class: "page" }, h("h1", { "data-reveal": "right" }, "About us"), h("p", { class: "lead" }, CONTENT.aboutIntro), Sec.about(), Sec.timeline(), Sec.team(), Sec.gallery(), Sec.contact(), Sec.faq()),
  developers() {
    const d = CONTENT.developers;
    return h("section", { class: "page" }, h("h1", { "data-reveal": "up" }, d.title), h("p", { class: "lead" }, d.text),
      h("div", { class: "grid" }, ...d.team.map(m => h("div", { class: "card", "data-reveal": "up" }, h("h3", {}, m.name), h("p", {}, m.role)))),
      h("div", { class: "faq" }, ...d.stack.map(([k, v]) => h("details", { "data-reveal": "left", open: "" }, h("summary", {}, k, icon("chevron")), h("p", {}, v)))), h("p", {}, d.contact));
  }
};
