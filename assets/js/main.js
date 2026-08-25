/* ==========================================================================
   KERS – Homepage: Interaktion
   Alles optional. Ohne JS bleibt die Seite vollständig lesbar und bedienbar.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORE_KEY = "kers-theme";

  /* --- Theme-Umschalter --------------------------------------------------- */
  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit) return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORE_KEY, theme);
    } catch (e) {
      /* Speichern nicht möglich – Theme gilt dann nur für diese Seite. */
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Zu hellem Design wechseln" : "Zu dunklem Design wechseln"
      );
      btn.setAttribute("aria-pressed", String(theme === "dark"));
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  });

  applyTheme(currentTheme());

  /* --- Mobile Navigation -------------------------------------------------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navLinks = document.getElementById("nav-links");

  function closeNav() {
    if (!navLinks) return;
    navLinks.setAttribute("data-open", "false");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.getAttribute("data-open") === "true";
      navLinks.setAttribute("data-open", String(!open));
      navToggle.setAttribute("aria-expanded", String(!open));
    });

    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeNav();
    });
  }

  /* --- Header-Schatten beim Scrollen -------------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.setAttribute("data-scrolled", String(window.scrollY > 8));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Aktiver Abschnitt in der Navigation -------------------------------- */
  var sectionLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"], .nav__links a[href*="index.html#"]')
  );
  var sections = sectionLinks
    .map(function (link) {
      var id = link.getAttribute("href").split("#")[1];
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          sectionLinks.forEach(function (link) {
            var matches = link.getAttribute("href").endsWith("#" + entry.target.id);
            if (matches) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* --- Einblenden beim Scrollen ------------------------------------------- */
  var revealables = document.querySelectorAll("[data-reveal]");
  if (revealables.length) {
    if ("IntersectionObserver" in window) {
      var reveal = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealables.forEach(function (el) { reveal.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* --- Jahreszahl im Footer ----------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Copy-to-Clipboard für Handles -------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      var value = el.getAttribute("data-copy");
      if (!value || !navigator.clipboard) return;
      event.preventDefault();
      navigator.clipboard.writeText(value).then(function () {
        var target = el.querySelector("[data-copy-label]") || el;
        var original = target.textContent;
        target.textContent = "kopiert ✓";
        setTimeout(function () { target.textContent = original; }, 1400);
      });
    });
  });
})();
