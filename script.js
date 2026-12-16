// Vo Van Toan CV — theme switcher, scroll reveal + stagger, active nav, print.
(function () {
  "use strict";
  var themes = { blue: true, green: true, violet: true, amber: true };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyTheme(theme) {
    var selected = themes[theme] ? theme : "blue";
    document.body.dataset.theme = selected;
    try { localStorage.setItem("portfolio-theme", selected); } catch (e) { /* private mode */ }
    document.querySelectorAll(".theme-dot").forEach(function (button) {
      var active = button.dataset.theme === selected;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  document.querySelectorAll(".theme-dot").forEach(function (button) {
    button.addEventListener("click", function () { applyTheme(button.dataset.theme); });
  });

  var saved = null;
  try { saved = localStorage.getItem("portfolio-theme"); } catch (e) { /* ignore */ }
  applyTheme(saved || "blue");

  // Stagger index for grid/list children (CSS handles the actual animation).
  document.querySelectorAll(".stagger").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", Math.min(i, 8));
    });
  });

  var revealTargets = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  }

  // Highlight nav link for the section currently in view.
  var navLinks = {};
  document.querySelectorAll(".nav a[href^='#']").forEach(function (link) {
    navLinks[link.getAttribute("href").slice(1)] = link;
  });
  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && navLinks[entry.target.id]) {
          Object.keys(navLinks).forEach(function (id) {
            navLinks[id].classList.toggle("is-active", id === entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(navLinks).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });
  }

  var printButton = document.getElementById("print-cv");
  if (printButton) {
    printButton.addEventListener("click", function () { window.print(); });
  }
})();
