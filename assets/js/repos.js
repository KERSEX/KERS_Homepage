/* ==========================================================================
   Lädt alle öffentlichen Repositories von GitHub und baut daraus die
   Projektkarten. Schlägt der Abruf fehl (offline, Rate-Limit), bleiben die
   fest im HTML hinterlegten Karten stehen – die Sektion ist also nie leer.
   ========================================================================== */
(function () {
  "use strict";

  var BENUTZER = "KERSEX";
  var ZIEL = document.getElementById("repos");
  var STATUS = document.getElementById("repos-status");
  if (!ZIEL) return;

  /* Eigene Texte, wo GitHub keine oder nur eine knappe Beschreibung hat.
     Reihenfolge oben in REIHENFOLGE steuert, was zuerst erscheint. */
  var TEXTE = {
    KERS_Overlay: {
      titel: "KERS Subsystems",
      kicker: "Hauptprojekt",
      text: "Live-Telemetrie-Overlay für F1 26. Hört auf den UDP-Strom des Spiels und rechnet daraus Abstände, Reifen, Strafen und Kampfgruppen aus — Timing Tower, Trackmap, Onboard, Battle-Boxen und WM-Stand, jeder Baustein einzeln abschaltbar. Läuft über dem Spiel und als Quelle für OBS.",
      tags: ["F1 26", "UDP-Telemetrie", "OBS"],
      demo: { url: "https://kersex.github.io/KERS_Subsystems-Website/", label: "Projektseite" }
    },
    "KERS_Subsystems-Website": {
      titel: "Projektseite zu KERS Subsystems",
      text: "Die Website zum Overlay: eine Datei plus Assets, kein Build-Schritt, keine Abhängigkeiten. Schriften, Logo und Skript liegen im Repo, damit zur Laufzeit nichts von einem CDN nachgeladen wird.",
      tags: ["HTML", "CSS", "GitHub Pages"],
      demo: { url: "https://kersex.github.io/KERS_Subsystems-Website/", label: "Live ansehen" }
    },
    LocalChat4Fun: {
      text: "Chat fürs lokale Netzwerk in Python: gemeinsamer Raum, private Nachrichten per /dm, TLS-Verschlüsselung, Login mit Passwort, Verlauf in SQLite und Dateiübertragung.",
      tags: ["Python", "asyncio", "TLS", "SQLite"]
    },
    MovingHeadControllWithESP32: {
      titel: "Moving Head über ESP32",
      text: "Ansteuerung eines Moving Heads per DMX 512 mit drei oder mehr ESP32. Bühnentechnik trifft Mikrocontroller.",
      tags: ["ESP32", "DMX 512", "Python"]
    },
    BetterPortal: {
      text: "Ein besseres Overlay für die Skylanders-Portal-Emulation in RPCS3.",
      tags: ["Python", "RPCS3", "Overlay"]
    },
    "KERIA-AI": {
      kicker: "Experiment",
      text: "Versuch, einen deutschsprachigen Chatbot zum Laufen zu bringen. Offenes Bastelprojekt, mehr Lernen als fertiges Produkt.",
      tags: ["Python", "Chatbot", "Deutsch"]
    },
    KERS_Homepage: {
      titel: "Diese Homepage",
      text: "Statische Seite ohne Framework und ohne Build-Schritt: HTML, CSS und etwas JavaScript, direkt über GitHub Pages.",
      tags: ["HTML", "CSS", "JavaScript"]
    },
    "Wine-Launcher": {
      text: "Älteres Projekt — nicht der Emulator, sondern ein eigener Launcher.",
      tags: ["HTML"]
    },
    FusionOfSafetensorModells: {
      text: "Kleines Werkzeug zum Zusammenführen von Safetensor-Modellen.",
      tags: ["Python"]
    }
  };

  var REIHENFOLGE = [
    "KERS_Overlay",
    "LocalChat4Fun",
    "MovingHeadControllWithESP32",
    "BetterPortal",
    "KERS_Subsystems-Website",
    "KERIA-AI",
    "KERS_Homepage"
  ];

  function escape(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function datum(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("de-DE", { month: "long", year: "numeric" });
  }

  function karte(repo) {
    var eigen = TEXTE[repo.name] || {};
    var titel = eigen.titel || repo.name;
    var text = eigen.text || repo.description || "Ohne Beschreibung — ein Blick ins Repository sagt mehr.";

    // Tags: eigene Angaben, sonst Sprache und Topics von GitHub
    var tags = eigen.tags;
    if (!tags) {
      tags = [];
      if (repo.language) tags.push(repo.language);
      (repo.topics || []).slice(0, 3).forEach(function (t) { tags.push(t); });
    }

    var teile = [];
    teile.push('<article class="card card--link">');
    if (eigen.kicker) teile.push('<p class="card__kicker">' + escape(eigen.kicker) + "</p>");
    teile.push('<h3><a href="' + escape(repo.html_url) + '" rel="noopener" target="_blank">' + escape(titel) + "</a></h3>");
    teile.push("<p>" + escape(text) + "</p>");
    teile.push('<div class="card__foot">');

    if (tags.length) {
      teile.push('<ul class="tags">');
      tags.forEach(function (t, i) {
        teile.push('<li class="tag' + (i === 0 ? " tag--accent" : "") + '">' + escape(t) + "</li>");
      });
      teile.push("</ul>");
    }

    var meta = [];
    if (repo.stargazers_count) meta.push("★ " + repo.stargazers_count);
    if (repo.pushed_at) meta.push("zuletzt " + datum(repo.pushed_at));
    if (meta.length) teile.push('<p class="card__meta">' + escape(meta.join(" · ")) + "</p>");

    teile.push('<p class="card__links">');
    teile.push('<a href="' + escape(repo.html_url) + '" rel="noopener" target="_blank">Repository</a>');
    var demo = eigen.demo || (repo.homepage ? { url: repo.homepage, label: "Live ansehen" } : null);
    if (demo && /^https?:\/\//i.test(demo.url)) {
      teile.push('<a href="' + escape(demo.url) + '" rel="noopener" target="_blank">' + escape(demo.label) + "</a>");
    }
    teile.push("</p></div></article>");
    return teile.join("");
  }

  function sortiere(a, b) {
    var ia = REIHENFOLGE.indexOf(a.name);
    var ib = REIHENFOLGE.indexOf(b.name);
    if (ia !== -1 && ib !== -1) return ia - ib;   // beide festgelegt
    if (ia !== -1) return -1;                      // festgelegte zuerst
    if (ib !== -1) return 1;
    return new Date(b.pushed_at) - new Date(a.pushed_at); // Rest: zuletzt bearbeitet
  }

  fetch("https://api.github.com/users/" + BENUTZER + "/repos?per_page=100&sort=pushed&type=owner", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (antwort) {
      if (!antwort.ok) throw new Error("HTTP " + antwort.status);
      return antwort.json();
    })
    .then(function (repos) {
      if (!Array.isArray(repos)) throw new Error("unerwartete Antwort");
      var sichtbar = repos.filter(function (r) { return !r.fork && !r.archived && !r.private; });
      if (!sichtbar.length) throw new Error("keine Repositories");

      sichtbar.sort(sortiere);
      ZIEL.innerHTML = sichtbar.map(karte).join("");
      ZIEL.setAttribute("data-quelle", "github");

      if (STATUS) {
        STATUS.textContent = sichtbar.length + " öffentliche Repositories, direkt von GitHub geladen.";
        STATUS.hidden = false;
      }
    })
    .catch(function (fehler) {
      // Die statischen Karten im HTML bleiben stehen – nichts weiter zu tun.
      if (STATUS) {
        STATUS.textContent = "Die Live-Liste von GitHub ließ sich gerade nicht laden. Unten stehen die wichtigsten Projekte.";
        STATUS.hidden = false;
      }
      if (window.console && console.info) console.info("Repo-Liste nicht geladen:", fehler.message);
    });
})();
