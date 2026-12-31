/* Local analytics. Swap storage for an API call later. */
const Stats = {
  key: "dom_stats",
  get() {
    let s = null; try { s = JSON.parse(localStorage.getItem(this.key)); } catch (e) {}
    const clean = o => { const r = {}; if (o && typeof o === "object") Object.entries(o).slice(0, 200).forEach(([k, v]) => { if (Number.isFinite(v) && v >= 0) r[String(k).slice(0, 40)] = Math.floor(v); }); return r; };
    return { pages: clean(s && s.pages), clicks: clean(s && s.clicks) };
  },
  hit(type, name) {
    const s = this.get(); s[type][name] = (s[type][name] || 0) + 1;
    try { localStorage.setItem(this.key, JSON.stringify(s)); } catch (e) {}
  }
};
