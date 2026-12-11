"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var toc = document.querySelector(".toc");
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc nav a"));
  var sections = tocLinks.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(Boolean);
  var backToTop = document.querySelector(".back-to-top");
  var year = document.getElementById("copyright-year");
  var mobileQuery = window.matchMedia("(max-width: 680px)");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  tocLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", link.getAttribute("href"));
      }
      if (mobileQuery.matches && toc) {
        toc.open = false;
      }
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (entry) {
        return entry.isIntersecting;
      }).sort(function (a, b) {
        return a.boundingClientRect.top - b.boundingClientRect.top;
      });

      if (!visible.length) return;
      var activeId = visible[0].target.id;
      tocLinks.forEach(function (link) {
        if (link.getAttribute("href") === "#" + activeId) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, {
      rootMargin: "-12% 0px -72% 0px",
      threshold: 0
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function updateBackToTop() {
    if (backToTop) {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    }
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.getElementById("top").focus({ preventScroll: true });
    });
  }
});
