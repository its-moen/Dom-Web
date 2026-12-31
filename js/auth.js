/* Demo authentication. This is a UI demo only: it runs in the browser, so anyone can read or bypass it.
   Before launch replace it with server login (hashed passwords with a slow hash, HttpOnly cookies, server side role checks).
   Passwords are salted SHA-256 hashes here. Roles: Admin L4, Manager L3, Supervisor L2, Staff L1. */
const Auth = {
  ttl: 1800000, key: "dom_session",
  ROLES: { admin: { level: 4, label: "Admin" }, manager: { level: 3, label: "Manager" }, supervisor: { level: 2, label: "Supervisor" }, staff: { level: 1, label: "Staff" } },
  USERS: [
 {
  "u": "shafick",
  "name": "Shafick Ibrahim",
  "role": "admin",
  "salt": "e29982ad810f14f4",
  "hash": "6c9ba99179bfc10d6ea3b87160fd7c4c1e3543d13bf368c82f993b5fe584fbea"
 },
 {
  "u": "amina",
  "name": "Amina K.",
  "role": "manager",
  "salt": "90ff740884478202",
  "hash": "b4fd5f5ba25463078dd3b2bc4bde8c747f522bc1bb8aec8fd68542633b191f92"
 },
 {
  "u": "peter",
  "name": "Peter O.",
  "role": "supervisor",
  "salt": "0e1d60cac5868b7c",
  "hash": "c1e9a859ade6996fabe33c800885fd7695547fff9e42e76f3edcaff13ee79970"
 },
 {
  "u": "grace",
  "name": "Grace N.",
  "role": "staff",
  "salt": "91922c68570341ec",
  "hash": "d5e8b755cac53dce0fd217741e15125cdeb87b22758577ef42fc809912eacfd6"
 }
],
  DEMO: {"shafick": "Admin#2026", "amina": "Manager#2026", "peter": "Super#2026", "grace": "Staff#2026"},
  async hash(salt, pw) {
    if (!(self.crypto && crypto.subtle)) throw new Error("secure");
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pw));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  },
  session() { try { const s = JSON.parse(sessionStorage.getItem(this.key)); if (s && typeof s.u === "string" && s.exp > Date.now()) return s; } catch (e) {} return null; },
  user() { const s = this.session(), u = s && this.USERS.find(x => x.u === s.u); if (!u) return null; const r = this.ROLES[u.role]; return { u: u.u, name: u.name, role: u.role, level: r.level, label: r.label }; },
  level() { const u = this.user(); return u ? u.level : 0; },
  touch() { const s = this.session(); if (s) { s.exp = Date.now() + this.ttl; try { sessionStorage.setItem(this.key, JSON.stringify(s)); } catch (e) {} } },
  async login(name, pw) {
    let f = {}; try { f = JSON.parse(sessionStorage.getItem("dom_fail")) || {}; } catch (e) {}
    if (f.until > Date.now()) return { ok: false, msg: "Too many attempts. Try again in " + Math.ceil((f.until - Date.now()) / 1000) + " seconds." };
    const usr = this.USERS.find(x => x.u === String(name).trim().toLowerCase().slice(0, 40));
    let ok = false; try { ok = (await this.hash(usr ? usr.salt : "none", String(pw).slice(0, 100))) === (usr && usr.hash); } catch (e) { return { ok: false, msg: "Open this page over https or localhost so sign in can run." }; }
    if (!ok) { f.n = (f.n || 0) + 1; if (f.n >= 5) { f.until = Date.now() + 60000; f.n = 0; } try { sessionStorage.setItem("dom_fail", JSON.stringify(f)); } catch (e) {} this.log("Failed sign in for " + String(name).slice(0, 30)); return { ok: false, msg: "Wrong username or password." }; }
    try { sessionStorage.removeItem("dom_fail"); sessionStorage.setItem(this.key, JSON.stringify({ u: usr.u, exp: Date.now() + this.ttl })); } catch (e) {}
    this.log("Signed in", usr.name); return { ok: true };
  },
  logout() { this.log("Signed out"); try { sessionStorage.removeItem(this.key); } catch (e) {} location.reload(); },
  log(a, who) { try { const l = this.logs(), u = this.user(); l.unshift([new Date().toISOString().slice(0, 16).replace("T", " "), who || (u ? u.name : "anonymous"), String(a).slice(0, 80)]); localStorage.setItem("dom_audit", JSON.stringify(l.slice(0, 100))); } catch (e) {} },
  logs() { try { const l = JSON.parse(localStorage.getItem("dom_audit")); return Array.isArray(l) ? l.filter(x => Array.isArray(x) && x.length === 3).slice(0, 100).map(x => x.map(v => String(v).slice(0, 80))) : []; } catch (e) { return []; } },
  watch() {
    let t = 0; ["pointerdown", "keydown"].forEach(ev => addEventListener(ev, () => { if (Date.now() - t > 20000) { t = Date.now(); this.touch(); } }, { passive: true }));
    setInterval(() => { if (!this.session()) location.reload(); }, 15000);
  },
  /* Shows the sign in screen until a user with at least this level signs in, then calls ok(user). */
  gate(min, ok) {
    const u = this.user(); if (u && u.level >= min) { this.watch(); ok(u); return; }
    const err = h("p", { class: "lg-err", role: "alert" }), un = h("input", { type: "text", autocomplete: "username", maxlength: "40", "aria-label": "Username", required: "" }), pw = h("input", { type: "password", autocomplete: "current-password", maxlength: "100", "aria-label": "Password", required: "" });
    const eye = h("button", { class: "lg-eye", type: "button", "aria-label": "Show password" }, icon("eye")); eye.addEventListener("click", () => { const s = pw.type === "password"; pw.type = s ? "text" : "password"; eye.replaceChildren(icon(s ? "eyeoff" : "eye")); });
    const go = h("button", { class: "lgbtn", type: "submit" }, icon("lock"), "Sign in");
    const demo = h("div", { class: "lg-demo" }, h("p", {}, "Demo accounts. Tap one to fill it in. Remove this list before launch."), h("div", {}, ...Object.entries(this.DEMO).map(([k, p]) => { const r = this.ROLES[this.USERS.find(x => x.u === k).role], b = h("button", { type: "button" }, h("strong", {}, r.label), h("small", {}, "Level " + r.level)); b.addEventListener("click", () => { un.value = k; pw.value = p; pw.focus(); }); return b; })));
    const form = h("form", { class: "lg" }, h("div", { class: "lg-logo" }, Brand.name), h("h1", {}, "Sign in"), h("p", { class: "lg-sub" }, min > 1 ? "This area needs level " + min + " or higher." : "Welcome back. Sign in to continue."),
      h("label", {}, "Username", un), h("label", {}, "Password", h("div", { class: "lg-pw" }, pw, eye)), err, go, demo);
    const root = h("div", { class: "login" }, h("i", { class: "lb1" }), h("i", { class: "lb2" }), form); document.body.append(root); un.focus();
    form.addEventListener("submit", async e => {
      e.preventDefault(); go.disabled = true; const r = await this.login(un.value, pw.value); go.disabled = false; pw.value = "";
      if (!r.ok) { err.textContent = r.msg; form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); return; }
      const nu = this.user(); if (nu.level < min) { err.textContent = nu.label + " accounts cannot open this area."; try { sessionStorage.removeItem(this.key); } catch (x) {} return; }
      root.remove(); this.watch(); ok(nu);
    });
  }
};
