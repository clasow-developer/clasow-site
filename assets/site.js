// clasow.com, every page: the menu, the fade-in, and copying a WhatsApp username. The page works without it.
(function () {
  var root = document.documentElement, burger = document.getElementById("burger"), nav = document.getElementById("menu"),
      products = document.getElementById("products"), page = [document.querySelector("main"), document.querySelector(".foot")];

  function menu(open) {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close the menu" : "Open the menu");
    nav.classList.toggle("open", open);
    root.classList.toggle("menu-open", open);
    page.forEach(function (el) { if (el) el.inert = open; });
  }
  function sub(open) { products.setAttribute("aria-expanded", open); }
  function on(el) { return el.getAttribute("aria-expanded") === "true"; }

  burger.addEventListener("click", function () { menu(!on(burger)); });
  products.addEventListener("click", function () { sub(!on(products)); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (on(burger)) { menu(false); burger.focus(); }
    if (on(products)) { sub(false); products.focus(); }
  });
  document.addEventListener("click", function (e) { if (!products.parentNode.contains(e.target)) sub(false); });
  products.parentNode.addEventListener("focusout", function (e) { if (e.relatedTarget && !products.parentNode.contains(e.relatedTarget)) sub(false); });
  // Turning a tablet, or coming back to the page, never leaves a menu behind
  window.matchMedia("(min-width: 900px)").addEventListener("change", function () { menu(false); sub(false); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) { menu(false); sub(false); } });

  var blocks = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) blocks.forEach(function (el) { el.classList.add("in-view"); });
  else {
    var seen = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = 60 * n++ + "ms";
        e.target.classList.add("in-view");
        seen.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -4% 0px" });
    blocks.forEach(function (el) { seen.observe(el); });
  }

  // WhatsApp has no link that opens a username, so the row copies it
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var line = btn.querySelector("small"), was = line.textContent, timer;
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-copy");
      function say(text) { line.textContent = text; clearTimeout(timer); timer = setTimeout(function () { line.textContent = was; }, 4000); }
      if (!navigator.clipboard) return say("Search " + was + " in WhatsApp");
      navigator.clipboard.writeText(name).then(function () { say("Copied. Search it in WhatsApp"); }, function () { say("Search " + was + " in WhatsApp"); });
    });
  });
})();
