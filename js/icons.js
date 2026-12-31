/* Vector icon set (24px stroke icons). Add a name and a path to add an icon. */
const ICONS = {
  home: "M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",
  bread: "M4 12c0-4 3.5-7 8-7s8 3 8 7M4 12h16M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  chart: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8",
  dash: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  bowl: "M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4",
  box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  truck: "M2 6h12v10H2zM14 9h4l4 3v4h-8M6 19.5a1.5 1.5 0 1 0 0-.01M18 19.5a1.5 1.5 0 1 0 0-.01",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-4 3-6 7-6s7 2 7 6M17 4.5a3.5 3.5 0 0 1 0 6.5M18 14c2.5.5 4 2.5 4 6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  sliders: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6",
  pencil: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  eyeoff: "M3 3l18 18M10 6a9 9 0 0 1 2-.2c6 0 10 7 10 7a17 17 0 0 1-3 3.6M6.5 7A17 17 0 0 0 2 12s4 7 10 7c1.6 0 3-.4 4.2-1M10 10a3 3 0 0 0 4 4",
  x: "M5 5l14 14M19 5L5 19",
  back: "M19 12H5M11 6l-6 6 6 6",
  resize: "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7",
  plus: "M12 5v14M5 12h14",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  bell: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  check: "M5 12l5 5 9-10",
  burger: "M4 7h16M4 12h16M4 17h16",
  cart: "M3 4h3l2 12h10l2-8H7M10 20.5a1 1 0 1 0 0-.01M17 20.5a1 1 0 1 0 0-.01",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
  facebook: "M14 21v-8h3l.5-3H14V8a1.5 1.5 0 0 1 1.5-1.5H18V3.5h-2.5A4 4 0 0 0 11 7.5V10H8v3h3v8",
  chat: "M4 5h16v11H9l-5 4z",
  chevron: "M6 9l6 6 6-6",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  flame: "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
  filter: "M4 5h16l-6 8v6l-4-2v-4z",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10c0-1.5 1.3-2 3-2s3 .7 3 2-1.3 1.7-3 2-3 .7-3 2 1.3 2 3 2 3-.5 3-2",
  logout: "M9 4H5v16h4M16 8l4 4-4 4M20 12H9",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  external: "M14 4h6v6M20 4l-9 9M18 14v5H5V6h5",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  arrow: "M5 12h14M13 6l6 6-6 6"
};
function icon(name, cls) {
  const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ic" + (cls ? " " + cls : "")); s.setAttribute("aria-hidden", "true");
  s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "1.8");
  s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
  p.setAttribute("d", ICONS[name] || ICONS.star); s.append(p); return s;
}
