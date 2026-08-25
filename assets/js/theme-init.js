/* Läuft blockierend im <head>, damit beim Laden kein falsches Theme aufblitzt.
   Bewusst winzig gehalten – alles Weitere übernimmt main.js. */
(function () {
  /* Signalisiert dem CSS, dass JS läuft – erst dann greifen die
     Reveal-Animationen. Ohne JS bleibt der Inhalt sichtbar. */
  document.documentElement.classList.add("js");

  try {
    var saved = localStorage.getItem("kers-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch (e) {
    /* Private Mode o.ä.: dann gilt einfach prefers-color-scheme. */
  }
})();
