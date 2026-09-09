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
| `index.html` — Werdegang | Jahreszahlen und Stationen |
| `index.html` — Kontakt | `DEIN_DISCORD_NAME`, `DEIN_TWITCH_NAME` |
| `rechtliches.html` | Betreiberangaben |

Bereits eingetragen: Alias KERS, Hessen, 1. Lehrjahr, Ausbildungsbetrieb
(de-bit), Themen Hardware/Linux/Gaming und das GitHub-Profil.

> Der Name des Ausbildungsbetriebs steht als „de-bit" auf der Seite, verlinkt
> auf de-bit.de. Falls die offizielle Schreibweise anders lautet (z. B. mit
> Rechtsform), in `index.html` anpassen — an zwei Stellen: Über mich und
> Werdegang.

### Discord und Twitch

- **Twitch:** in `index.html` beide Stellen ersetzen — die URL
  `https://twitch.tv/DEIN_TWITCH_NAME` und den sichtbaren Namen.
- **Discord:** der Button kopiert den Namen in die Zwischenablage. Trag ihn im
  Attribut `data-copy="DEIN_DISCORD_NAME"` **und** im sichtbaren Text ein.
  Wenn du lieber auf einen Server verlinkst, mach aus dem `<button>` ein
  `<a href="https://discord.gg/…">`.

## Projekte pflegen

Der Bereich „Woran ich schraube" lädt **alle öffentlichen Repositories live
von der GitHub-API** (`assets/js/repos.js`). Ein neues Repo erscheint dort von
allein — es ist nichts von Hand zu pflegen.

Der Bereich ist zweigeteilt: **vier feste Karten** stehen immer offen, zwei pro
Reihe, der Rest steckt in einem `<details>`-Aufklapper darunter.

Drei Dinge lassen sich steuern:

* **`HERVORGEHOBEN`** in `repos.js` — die vier Repos, die oben stehen, in
  genau dieser Reihenfolge. Alles andere landet im Aufklapper, sortiert nach
  letzter Aktivität.
* **`TEXTE`** in `repos.js` — eigener Titel, eigene Beschreibung, eigene Tags,
  ein Kicker („Hauptprojekt", „Spiel") und ein zweiter Link (Projektseite,
  „Jetzt spielen"). Greift überall dort, wo GitHub keine oder nur eine knappe
  Beschreibung hat. Ohne Eintrag nimmt die Karte die GitHub-Beschreibung, die
  Sprache und bis zu drei Topics.
* **`.grid--zwei`** in `style.css` — zwei Spalten am Desktop, unter 760 px eine.

Beschreibungen von GitHub werden vor dem Einfügen escaped — sie sind fremde
Daten und dürfen kein HTML in die Seite bringen.

Im HTML stehen dieselben Karten noch einmal fest hinterlegt (vier in
`#repos`, sieben in `#repos-rest`). Die sind der **Fallback**: Sie bleiben
stehen, wenn die API nicht erreichbar ist oder das Rate-Limit greift
(unangemeldet 60 Anfragen pro Stunde und IP). Nicht löschen — sonst ist die
Sektion im Fehlerfall leer.

> **Achtung bei privaten Repos:** Die API liefert unangemeldet nur öffentliche
> Repositories, der Live-Teil ist also automatisch sauber. Die festen
> Fallback-Karten im HTML sind es nicht — wird ein Repo auf privat gestellt,
> muss seine Karte dort von Hand entfernt werden. (So geschehen bei
> LocalChat4Fun.)

Wichtig fürs Markup: der Titel-Link spannt per `::after` die ganze Karte als
Klickfläche auf. Die Links in `.card__links` liegen deshalb per `z-index`
darüber — diese Regel nicht entfernen, sonst sind sie nicht mehr anklickbar.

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

Die Seite wird direkt aus dem Branch ausgeliefert — kein Workflow, kein
Build-Schritt. Einmalig einstellen:

1. **Settings → Pages**
2. Unter *Build and deployment* bei *Source*: **Deploy from a branch**
3. Branch: `claude/personal-homepage-fnxwwv`, Ordner: **`/ (root)`**
4. **Save**

Nach ein bis zwei Minuten liegt die Seite unter
`https://kersex.github.io/KERS_Homepage/`. Jeder weitere Push auf den Branch
wird von GitHub automatisch übernommen.

Die Datei `.nojekyll` liegt bereits im Repo, damit GitHub die Dateien
unverändert ausliefert und nicht durch Jekyll schickt.

Die `404.html` kommt bewusst ohne externe CSS-Datei aus: GitHub Pages liefert
sie für beliebige Pfadtiefen aus, ein Pfad zu `style.css` würde deshalb je nach
aufgerufener Adresse ins Leere greifen.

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
