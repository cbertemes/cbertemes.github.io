// Navigation toggle (small screens), active-section highlighting, figure lightbox.
(function () {
  "use strict";

  // --- Mobile menu ---
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // --- Highlight the nav link of the section in view ---
  var links = {};
  nav.querySelectorAll("a").forEach(function (a) { links[a.hash.slice(1)] = a; });
  var visible = {};
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var current = Object.keys(links).find(function (id) { return visible[id]; });
      Object.keys(links).forEach(function (id) {
        links[id].classList.toggle("is-active", id === current);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // --- Lightbox for every .zoomable image ---
  var box = document.querySelector(".lightbox");
  var boxImg = box.querySelector(".lightbox__img");
  var boxCap = box.querySelector(".lightbox__caption");

  document.querySelectorAll(".zoomable").forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    function open() {
      boxImg.src = img.dataset.full || img.currentSrc || img.src;
      boxImg.alt = img.alt;
      var fig = img.closest("figure");
      var cap = fig && fig.querySelector("figcaption");
      boxCap.innerHTML = cap ? cap.innerHTML : "";
      boxCap.hidden = !cap;
      box.showModal();
    }
    img.addEventListener("click", open);
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });

  box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
})();
