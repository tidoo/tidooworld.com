(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  // Header state on scroll
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("no-scroll", open);
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      });
    });
  }

  // Reveal on scroll
  var targets = document.querySelectorAll(".reveal, .process");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); });
  }

  // Cursor spotlight on cards
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form (Web3Forms)
  var form = document.getElementById("inquiry-form");
  if (form) {
    var status = document.getElementById("form-status");
    var btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var first = data.get("first_name") || "";
      var last = data.get("last_name") || "";
      data.set("name", (first + " " + last).trim());
      btn.disabled = true;
      var label = btn.querySelector("span");
      var original = label.textContent;
      label.textContent = "Sending…";
      status.className = "form-status";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.success) {
            status.textContent = "Thank you. Your inquiry has been sent, and we typically respond within 1–2 business days.";
            status.className = "form-status ok";
            form.reset();
          } else {
            throw new Error(res.message || "Submission failed");
          }
        })
        .catch(function () {
          status.innerHTML = 'Something went wrong. Please email us directly at <a href="mailto:arslan.aziz@tidooworld.com">arslan.aziz@tidooworld.com</a>.';
          status.className = "form-status err";
        })
        .finally(function () {
          btn.disabled = false;
          label.textContent = original;
        });
    });
  }
})();
