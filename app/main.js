// StatAtlas boot: hash router, nav highlighting and the shared chart
// tooltip. Pages are rendered by views.js into #app; charts come from
// charts.js and figures from data.js. No network requests are made.

const ROUTES = {
  "/": Views.overview,
  "/economy": Views.economy,
  "/people": Views.people,
  "/regions": Views.regions,
  "/compare": Views.compare,
  "/methods": Views.methods,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  return ROUTES[hash] ? hash : "/";
}

const TITLES = {
  "/": "StatAtlas — China in Numbers",
  "/economy": "StatAtlas — Economy",
  "/people": "StatAtlas — People",
  "/regions": "StatAtlas — Regions",
  "/compare": "StatAtlas — Compare",
  "/methods": "StatAtlas — Sources & methods",
};

function render() {
  const route = currentRoute();
  const view = ROUTES[route]();
  const app = document.getElementById("app");
  app.innerHTML = view.html;
  view.mount();
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + route);
  });
  document.title = TITLES[route];
  window.scrollTo(0, 0);
  hideTip();
}

// One tooltip element serves every chart mark on the page. Charts tag their
// marks with data-tip; hovering or focusing a mark shows its text here.
const tip = document.getElementById("tooltip");
function showTip(text, x, y) {
  tip.textContent = text;
  tip.style.display = "block";
  const w = tip.offsetWidth, h = tip.offsetHeight;
  const left = Math.min(x + 14, window.innerWidth - w - 10);
  const top = y - h - 12 < 8 ? y + 16 : y - h - 12;
  tip.style.left = Math.max(8, left) + "px";
  tip.style.top = top + "px";
}
function hideTip() {
  tip.style.display = "none";
}
document.addEventListener("mouseover", (e) => {
  const t = e.target.closest ? e.target.closest("[data-tip]") : null;
  if (t) showTip(t.getAttribute("data-tip"), e.clientX, e.clientY);
  else hideTip();
});
document.addEventListener("mousemove", (e) => {
  if (tip.style.display === "block") {
    const t = e.target.closest ? e.target.closest("[data-tip]") : null;
    if (t) showTip(t.getAttribute("data-tip"), e.clientX, e.clientY);
  }
});
document.addEventListener("mouseleave", hideTip);

window.addEventListener("hashchange", render);
render();
