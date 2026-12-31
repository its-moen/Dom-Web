/* Copy deterrents. These slow casual copying only: anything sent to a browser can be copied by a determined person.
   Real protection is server side: serve a minified build, keep private logic and data on the server, and license the work. */
const Guard = {
  init() {
    const field = e => e.target.closest && e.target.closest("input,textarea");
    const stop = e => e.preventDefault();
    addEventListener("contextmenu", e => { if (!field(e)) stop(e); });
    addEventListener("dragstart", stop);
    addEventListener("copy", e => { if (!field(e)) stop(e); });
    addEventListener("cut", e => { if (!field(e)) stop(e); });
    addEventListener("keydown", e => {
      const k = e.key.toLowerCase(), m = e.ctrlKey || e.metaKey;
      if (e.key === "F12" || (m && ["u", "s", "p"].includes(k)) || (m && e.shiftKey && ["i", "j", "c"].includes(k))) stop(e);
    });
    if (self !== top) document.body.replaceChildren();
    try { console.log("%c" + CONTENT.guardNotice, "font:600 14px sans-serif"); } catch (e) {}
  }
};
