# KERS — Homepage

Persönliche Seite unter dem Alias **KERS**. Statisches HTML, CSS und ein wenig
JavaScript — kein Framework, kein Build-Schritt, kein `npm install`.

## Lokal ansehen

Einfach `index.html` im Browser öffnen. Wenn du saubere Pfade willst
(empfohlen, u. a. wegen der 404-Seite):

```bash
python3 -m http.server 8000
# danach: http://localhost:8000
```

## Aufbau

```
index.html          Startseite: Hero, Über mich, Skills, Projekte, Notizen, Kontakt
rechtliches.html    Impressum-/Datenschutz-Gerüst  (bitte selbst prüfen!)
404.html            Fehlerseite (greift auf GitHub Pages automatisch)
blog/
  index.html        Übersicht aller Notizen
  willkommen.html   Beispiel-Notiz, dient als Vorlage
assets/
  css/style.css     Komplettes Design, gesteuert über CSS-Variablen
  js/theme-init.js  Setzt das Theme vor dem ersten Rendern (verhindert Aufblitzen)
  js/main.js        Theme-Toggle, Menü, Scroll-Effekte, Copy-Buttons
  img/favicon.svg   Favicon
```

## Was du noch ausfüllen musst

Alles Persönliche, das ich nicht wissen konnte, ist im HTML als Platzhalter
markiert und wird auf der Seite **orange hervorgehoben**:

```html
<span class="ph">[Stadt oder Bundesland]</span>
```

Vorgehen: Text ersetzen **und** das umschließende `<span class="ph">…</span>`
entfernen, damit die Hervorhebung verschwindet.

Alle Platzhalter auf einen Blick finden:

```bash
grep -rn 'class="ph"\|DEIN_' --include='*.html' .
```

Konkret offen:

| Wo | Was |
|---|---|
| `index.html` — Hero | Lehrjahr |
| `index.html` — Über mich | Ausbildungsbetrieb, Einstiegsgeschichte, Hobbys |
| `index.html` — Fakten | Region |
| `index.html` — Werdegang | Jahreszahlen und Stationen |
| `index.html` — Skills | Streiche, was du nicht wirklich nutzt |
| `index.html` — Projekte | Homelab-Beschreibung, drittes Projekt |
| `index.html` — Kontakt | `DEIN_DISCORD_NAME`, `DEIN_TWITCH_NAME` |
| `rechtliches.html` | Betreiberangaben, Hoster |

### Discord und Twitch

- **Twitch:** in `index.html` beide Stellen ersetzen — die URL
  `https://twitch.tv/DEIN_TWITCH_NAME` und den sichtbaren Namen.
- **Discord:** der Button kopiert den Namen in die Zwischenablage. Trag ihn im
  Attribut `data-copy="DEIN_DISCORD_NAME"` **und** im sichtbaren Text ein.
  Wenn du lieber auf einen Server verlinkst, mach aus dem `<button>` ein
  `<a href="https://discord.gg/…">`.

## Design anpassen

Farben, Rundungen und Breiten stehen ganz oben in `assets/css/style.css` als
CSS-Variablen. Die Akzentfarbe an drei Stellen ändern reicht:

```css
:root                { --accent: #b4531a; }  /* hell  */
:root[data-theme="dark"] { --accent: #ff9145; }  /* dunkel */
```

Die Farbe im `favicon.svg` passt du bei Bedarf mit an.

Das Theme folgt standardmäßig der Systemeinstellung. Klickt jemand den
Umschalter, wird die Wahl in `localStorage` gemerkt.

## Notiz hinzufügen

1. `blog/willkommen.html` kopieren, z. B. nach `blog/vlan-grundlagen.html`
2. `<title>`, Überschrift, Datum und Inhalt anpassen
3. Einen Listeneintrag in `blog/index.html` ergänzen
4. Optional denselben Eintrag auf der Startseite unter „Notizen" ergänzen

## Veröffentlichen mit GitHub Pages

1. Repo-Einstellungen → **Pages**
2. *Source*: `Deploy from a branch`
3. Branch: `main` (oder der Branch, auf dem die Seite liegt), Ordner `/ (root)`
4. Speichern — nach ein paar Minuten liegt die Seite unter
   `https://kersex.github.io/KERS_Homepage/`

Die Datei `.nojekyll` liegt bereits im Repo, damit GitHub die Dateien
unverändert ausliefert.

## Datenschutz-Hinweis

Die Schriften kommen von Google Fonts, dein Browser verbindet sich also mit
Google-Servern. Wenn du das vermeiden willst: Schriftdateien herunterladen,
unter `assets/fonts/` ablegen, per `@font-face` einbinden und die beiden
`<link>`-Zeilen auf `fonts.googleapis.com` in allen HTML-Dateien entfernen.
Ohne die Google-Fonts greift automatisch die Fallback-Schrift des Systems —
die Seite bleibt vollständig funktionsfähig.

## Grundsatz

Auf der Seite steht bewusst **kein Klarname, keine Anschrift, keine
Telefonnummer**. Bitte beim Ausfüllen der Platzhalter so lassen.
