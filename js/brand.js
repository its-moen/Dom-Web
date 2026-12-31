/* Business brand. Change the name here, or in MRP Settings, Brand and website (Admin only).
   If the website and MRP are served from the same domain the rename is shared at once. Otherwise paste the exported line over BRAND_DEFAULT. */
const BRAND_DEFAULT = { name: "Dominique", short: "Dominique", tagline: "Fresh dough products" };
const Brand = {
  key: "dom_brand",
  get() {
    let s = null; try { s = JSON.parse(localStorage.getItem(this.key)); } catch (e) {}
    const c = (v, d) => typeof v === "string" && v.trim() ? v.trim().slice(0, 40) : d;
    return { name: c(s && s.name, BRAND_DEFAULT.name), short: c(s && s.short, BRAND_DEFAULT.short), tagline: c(s && s.tagline, BRAND_DEFAULT.tagline) };
  },
  get name() { return this.get().name; },
  set(o) { const n = { ...this.get(), ...o }; try { localStorage.setItem(this.key, JSON.stringify(n)); } catch (e) {} },
  /* Swaps the default name for the current one in every string of a data object. */
  deep(o) {
    const from = BRAND_DEFAULT.name, to = this.name; if (from === to) return o;
    const w = x => { if (typeof x === "string") return x.split(from).join(to); if (Array.isArray(x)) return x.map(w); if (x && typeof x === "object") { for (const k of Object.keys(x)) x[k] = w(x[k]); } return x; };
    return w(o);
  }
};
if (typeof CONTENT !== "undefined") Brand.deep(CONTENT);
