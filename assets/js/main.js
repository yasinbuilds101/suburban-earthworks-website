/* Suburban Earthworks — main.js
   Minimal vanilla JS: menu, reveals, quote dial, form fallback. No dependencies. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---- mobile menu ---- */
  var burger = document.querySelector("[data-menu-open]");
  var overlay = document.querySelector("[data-menu]");
  if (burger && overlay) {
    var close = overlay.querySelector("[data-menu-close]");
    var open = function (on) {
      overlay.classList.toggle("is-open", on);
      overlay.setAttribute("aria-hidden", on ? "false" : "true");
      burger.setAttribute("aria-expanded", on ? "true" : "false");
      document.body.style.overflow = on ? "hidden" : "";
    };
    burger.addEventListener("click", function () { open(!overlay.classList.contains("is-open")); });
    if (close) close.addEventListener("click", function () { open(false); });
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { open(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
  }

  /* ---- scroll reveals ---- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    document.querySelectorAll("[data-reveal], .shutter").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll("[data-reveal], .shutter").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- quote dial (live thing) ---- */
  var dial = document.querySelector("[data-dial]");
  if (dial) {
    var chips = dial.querySelectorAll(".dial__chip");
    var outLine = dial.querySelector("[data-dial-out]");
    var mail = dial.querySelector("[data-dial-mail]");
    var tel = dial.querySelector("[data-dial-tel]");
    var SERVICE_TXT = {
      "landscaping": "landscaping",
      "driveways": "a new driveway",
      "asphalt": "asphalt work",
      "concrete": "concrete work",
      "earthworks": "earthworks",
      "other": "a project"
    };
    var update = function () {
      var on = [];
      chips.forEach(function (c) { if (c.getAttribute("aria-pressed") === "true") on.push(c.dataset.service); });
      if (on.length === 0) {
        outLine.innerHTML = "Pick the work you have in mind and I\u2019ll tell you what the next step looks like.";
        if (mail) mail.href = "mailto:suburbanearth@gmail.com?subject=" + encodeURIComponent("Quote request — Suburban Earthworks");
        return;
      }
      var things = on.map(function (s) { return SERVICE_TXT[s] || s; }).join(", ");
      outLine.innerHTML = "Good — " + things + ". Every one of these starts the same way: a free onsite visit and a written quote, at no obligation.";
      if (mail) {
        mail.href = "mailto:suburbanearth@gmail.com"
          + "?subject=" + encodeURIComponent("Quote request — " + on.map(function(s){return SERVICE_TXT[s]||s;}).join(", "))
          + "&body=" + encodeURIComponent("Hi Suburban Earthworks,\n\nI'd like a quote for " + things + ".\n\nMy property is a (home / commercial site) at: \n\nA good time to visit would be: \n\nThanks,\n");
      }
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        var cur = c.getAttribute("aria-pressed") === "true";
        c.setAttribute("aria-pressed", cur ? "false" : "true");
        update();
      });
    });
    update();
  }

  /* ---- enquiry form (no backend): builds a mailto, never fakes success ---- */
  var form = document.querySelector("[data-enquiry]");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ""; };
      var subject = "Quote request — " + (val("service") || "general enquiry") + (val("name") ? " — " + val("name") : "");
      var body = "Hi Suburban Earthworks,\n\n"
        + "Name: " + (val("name") || "—") + "\n"
        + "Phone: " + (val("phone") || "—") + "\n"
        + "Email: " + (val("email") || "—") + "\n"
        + "Service: " + (val("service") || "—") + "\n"
        + "Location: " + (val("location") || "—") + "\n\n"
        + (val("message") ? "About the job:\n" + val("message") + "\n\n" : "")
        + "A good time to visit: \n\nThanks,\n" + (val("name") || "");
      window.location.href = "mailto:suburbanearth@gmail.com?subject="
        + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var note = form.querySelector(".form__note");
      if (note) { note.textContent = "Your email app should have opened with the details filled in. If it didn\u2019t, call 021 455 740 and we\u2019ll take the details over the phone."; }
    });
  }

  /* ---- footer year ---- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
