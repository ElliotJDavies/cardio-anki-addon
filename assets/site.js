// Cardio website. Fill these in once each listing is live; until then the
// buttons show "Coming soon".
const LINKS = {
  chrome: "https://chromewebstore.google.com/detail/cardio/lmcfjiflmhddbodpoleacikbdgiknchg",
  ankiweb: "https://ankiweb.net/shared/info/1854395035",
  issues: "https://github.com/ElliotJDavies/cardio-anki-addon/issues",
};

document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  else if (a.classList.contains("btn")) a.classList.add("soon");
  else a.removeAttribute("href");
});

// Sections fade up as they come into view (only once this script runs, so the
// page still shows everything without it).
document.documentElement.classList.add("js");
const io = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("in"));

document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
