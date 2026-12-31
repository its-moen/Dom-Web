/* All site copy, data and image paths live here. Edit this file to change the site. */
const IMG = "assets/img/";
const CONTENT = {
  brand: "Dominique",
  loaderWord: "Dominique",
  nav: [
    { id: "home", label: "Home" }, { id: "menu", label: "Menu" }, { id: "about", label: "About us" }
  ],
  cta: { label: "Order now", to: "menu" },
  hero: {
    title: "Dough, made before sunrise.",
    typed: "Bread. Croissants. Buns.",
    text: "Every loaf and pastry is mixed, rested and shaped by hand, then baked the same morning it is sold.",
    img: IMG + "hero.jpg", alt: "Fresh loaves cooling on a wooden rack",
    numbers: [{ value: 14, label: "years baking" }, { value: 62, label: "dough products" }, { value: 1800, label: "loaves a week" }, { value: 4200, label: "happy customers" }]
  },
  strip: ["Sourdough", "Croissant", "Brioche", "Baguette", "Cinnamon bun", "Focaccia", "Flatbread", "Pretzel"],
  categories: ["All", "Bread", "Pastry", "Sweet"],
  products: [
    { id: "sourdough", cat: "Bread", name: "Sourdough loaf", price: "12,000", note: "48 hour ferment, deep crust", img: IMG + "sourdough.jpg" },
    { id: "croissant", cat: "Pastry", name: "Butter croissant", price: "4,500", note: "81 flaky layers", img: IMG + "croissant.jpg" },
    { id: "baguette", cat: "Bread", name: "Baguette", price: "3,500", note: "Crackling crust, soft crumb", img: IMG + "baguette.jpg" },
    { id: "pretzel", cat: "Bread", name: "Soft pretzel", price: "3,000", note: "Lye bath, sea salt", img: IMG + "pretzel.jpg" },
    { id: "flatbread", cat: "Bread", name: "Flatbread", price: "2,500", note: "Hand stretched, blistered", img: IMG + "flatbread.jpg" },
    { id: "bun", cat: "Sweet", name: "Cinnamon bun", price: "5,000", note: "Cream cheese glaze", img: IMG + "bun.jpg" },
    { id: "brioche", cat: "Sweet", name: "Brioche", price: "6,500", note: "Eggs, butter, patience", img: IMG + "brioche.jpg" },
    { id: "focaccia", cat: "Bread", name: "Focaccia", price: "8,000", note: "Olive oil and rosemary", img: IMG + "focaccia.jpg" },
    { id: "roll", cat: "Pastry", name: "Almond twist", price: "5,500", note: "Toasted almond filling", img: IMG + "roll.jpg" }
  ],
  about: { title: "Baked slowly, sold fresh", text: "We never rush dough. Long, cool fermentation gives our bread flavour you can taste and a crust you can hear.", img: IMG + "oven.jpg", alt: "Baker sliding bread into a stone oven",
    points: ["No preservatives", "Local flour", "Baked daily from 4 AM", "Custom orders for events"] },
  process: [
    { icon: "bowl", title: "Mix", text: "Flour, water, salt and a living starter." },
    { icon: "clock", title: "Rest", text: "Up to 48 hours of slow fermentation." },
    { icon: "layers", title: "Shape", text: "Folded and shaped by hand." },
    { icon: "flame", title: "Bake", text: "Steam, stone and a hot oven." }
  ],
  reviews: [
    { name: "Shafick Ibrahim", role: "Cafe owner", text: "Our customers ask for the croissants by name. Delivery is always on time." },
    { name: "Amina K.", role: "Wedding planner", text: "The brioche tower was the star of the evening. Guests are still talking about it." },
    { name: "Peter O.", role: "Regular", text: "Best sourdough in town. I plan my Saturday around the first batch." }
  ],
  faq: [
    { q: "Do you take custom orders?", a: "Yes. Order at least 48 hours ahead for events and large batches." },
    { q: "Do you deliver?", a: "We deliver across the city every morning. Fees depend on distance." },
    { q: "Can I pay with mobile money?", a: "Yes. We accept cash, mobile money and cards." },
    { q: "Are there vegan options?", a: "Our sourdough, baguette and flatbread are vegan." }
  ],
  navigator: {
    title: "Not sure what to order?",
    steps: [
      { q: "When will you eat it?", options: [{ label: "Breakfast", pick: "croissant" }, { label: "Lunch", pick: "baguette" }, { label: "Dinner", pick: "sourdough" }] },
      { q: "What do you like?", options: [{ label: "Buttery", pick: "croissant" }, { label: "Crusty", pick: "sourdough" }, { label: "Sweet", pick: "bun" }] }
    ],
    resultLead: "Try the"
  },
  newsletter: { title: "Hot out of the oven, in your inbox", text: "Weekly specials and new bakes. No spam.", button: "Subscribe", sent: "You are on the list." },
  timeline: [
    { year: "2012", title: "One oven", text: "Dominique opens in a small kitchen with a single deck oven." },
    { year: "2016", title: "First cafe order", text: "Local cafes start serving our croissants." },
    { year: "2020", title: "New bakehouse", text: "We move into a larger production space." },
    { year: "2024", title: "62 products", text: "Our menu grows to breads, pastries and festive bakes." }
  ],
  team: [
    { name: "Shafick Ibrahim", role: "Head baker", img: IMG + "team.jpg" }
  ],
  gallery: [IMG + "g1.jpg", IMG + "g2.jpg", IMG + "g3.jpg", IMG + "g4.jpg", IMG + "g5.jpg", IMG + "g6.jpg"],
  contact: {
    title: "Order or ask", text: "Tell us what you need and we will reply the same day.",
    fields: ["Name", "Phone", "Message"], button: "Send message", sent: "Message ready. Sending is not connected yet.",
    info: [{ icon: "pin", label: "Visit", value: "Plot 12, Main Street" }, { icon: "phone", label: "Call", value: "+256 700 000 000" }, { icon: "mail", label: "Email", value: "hello@dominique.example" }, { icon: "clock", label: "Open", value: "Daily 6 AM to 8 PM" }]
  },
  footer: {
    about: "Fresh dough products, baked every morning.",
    columns: [{ title: "Explore", links: ["home", "menu", "about"] }, { title: "Company", links: ["developers"] }],
    socials: [{ icon: "instagram", label: "Instagram" }, { icon: "facebook", label: "Facebook" }, { icon: "chat", label: "WhatsApp" }],
    copy: "2026 Dominique Bakery. All rights reserved."
  },
  statsPage: { title: "Site stats", pages: "Most visited pages", clicks: "Most clicked icons and buttons", empty: "No visits recorded yet. Browse the site and come back." },
  toast: { added: "Added to your order" }
};

CONTENT.pageLabels = { home: "Home", menu: "Menu", about: "About us", developers: "Developers" };
CONTENT.aboutIntro = "We started with one oven and one rule: the dough decides when it is ready. Today a small team bakes for homes, cafes and weddings across the city.";
CONTENT.developers = {
  title: "Developers", text: "This site and the Dominique MRP are built as small reusable modules with no build step.",
  team: [{ name: "Your developer name", role: "Lead developer" }],
  stack: [["Frontend", "HTML, CSS, vanilla JavaScript"], ["Content", "One dictionary file, js/content.js"], ["Icons", "Inline SVG set, js/icons.js"], ["Security", "Strict content policy, input limits, copy guards"], ["Version", "0.3.0"], ["Licence", "All rights reserved. Copying or reuse needs written permission."]],
  contact: "Report a bug or request a feature: dev@dominique.example"
};
CONTENT.guardNotice = "Dominique Bakery. Source is protected. Copying or reuse needs written permission.";
