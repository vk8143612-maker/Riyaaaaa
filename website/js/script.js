/* Riya Makeover Studio Salon — interactions */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var links  = document.querySelector(".nav-links");

  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Booking form (demo — opens WhatsApp, no backend needed) */
  var form = document.querySelector("form.book");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "there").toString().trim();
      var service = (data.get("service") || "an appointment").toString();
      var date = (data.get("date") || "").toString();
      var phone = (data.get("phone") || "").toString();
      var msg = "Namaste! I'm " + name + ". I'd like to book *" + service + "*"
              + (date ? " on " + date : "") + "."
              + (phone ? " My number: " + phone : "");
      var wa = "https://wa.me/919086887779?text=" + encodeURIComponent(msg);
      var note = form.querySelector(".form-note");
      if (note) { note.textContent = "Opening WhatsApp to confirm your booking…"; note.style.display = "block"; }
      window.open(wa, "_blank");
      form.reset();
    });
  }

  var y = document.querySelectorAll(".year");
  y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
