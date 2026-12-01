(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on scroll; content stays visible without JS or with reduced motion.
  var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var observer = null;

  function markVisible(el) {
    el.classList.add("is-in");
    if (observer) { observer.unobserve(el); }
  }

  // Sweep currently visible elements; also works if IntersectionObserver is quiet.
  function sweep() {
    revealables.forEach(function (el) {
      if (el.classList.contains("is-in")) { return; }
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) { markVisible(el); }
    });
  }

  if (!reducedMotion && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { markVisible(entry.target); }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealables.forEach(function (el) { observer.observe(el); });
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);
    if (window.requestAnimationFrame) { window.requestAnimationFrame(sweep); } else { sweep(); }
    window.setTimeout(sweep, 120);
    window.addEventListener("load", sweep);
  } else {
    revealables.forEach(markVisible);
  }

  // Local time in São Carlos.
  var clock = document.getElementById("clock");
  if (clock) {
    var formatter;
    try {
      formatter = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      formatter = null;
    }
    var tick = function () {
      if (!formatter) { clock.textContent = ""; return; }
      clock.textContent = formatter.format(new Date());
    };
    tick();
    window.setInterval(tick, 15000);
  }

  // Footer year.
  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }

  // Mobile navigation.
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      }
    });
  }
})();
