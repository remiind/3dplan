# 3DPlan – Hinweise für Claude

Eigener 3D-Grundriss für Home Assistant (Integration + Panel + Dashboard-Karte), gebaut nach Vorbild von NeonPlan 3D. Look wie die anderen Projekte des Nutzers (Bridge/Note): dunkel, ruhig, Palette `#7aa2f7` & Co., Schrift JetBrains Mono. Kommunikation, UI-Texte und Commit-Nachrichten auf Deutsch.

## Aufbau

```
custom_components/plan3d/   HA-Integration (Domain plan3d, Anzeigename 3DPlan)
  __init__.py               Setup: Store laden, statische Pfade, Websocket, Panel, extra JS-Modul
  websocket.py              plan3d/list|get|save|delete|subscribe|upload (save/delete/upload nur Admin)
  store.py                  Pläne in .storage/plan3d.plans, Dispatcher-Signal bei Änderungen
  frontend/plan3d.js(.gz)   GEBAUTES Bundle – nie von Hand ändern, immer `npm run build`
frontend/src/               Quellcode des Frontends (Lit + three.js, esbuild)
  model.js                  Datenmodell, Katalog, Geometrie (Wände aus Raumkanten, Öffnungen in Wänden)
  ha.js                     Zustände/Farben lesen, schalten, API-Wrapper
  plan2d.js                 <p3d-plan2d>: SVG-Editor und Live-2D (mode=edit|live)
  scene3d.js                three.js-Szene (Räume, Wände mit Ausschnitten, Möbel, Lampen, Fenster/Türen, Personen)
  view3d.js                 <p3d-view3d>: Lit-Hülle um Scene3D
  panel.js                  <plan3d-panel>: Panel mit Editor/Split/3D/Live, Undo, Autosave
  card.js                   <plan3d-card> + <plan3d-card-editor>
  thumbnails.js             Vorschaubilder der Bibliothek (Offscreen-Renderer, nutzt die Bau-Methoden von Scene3D)
  neonplan.js               Import von NeonPlan 3D (Export, Vollbackup, .storage) → 3DPlan-Plan
  entity-picker.js, icons.js, theme.js
frontend/dev/               Testseite mit simuliertem hass (fakehass.js) + Beispielwohnung, neonplan-sample.json (Vollbackup-Testdatei)
tests/                      pytest gegen echtes Test-HA (pytest-homeassistant-custom-component)
```

## Datenmodell (Kurzform)

Plan → `floors[]` → `rooms[]` (Polygon `points` in Metern, `area_id`, `presence`, `cover` = Rollo für alle Fenster des Raums) und `items[]` (`kind` furniture|light|window|door|sensor, `type` aus `CATALOG`, `x,y` Mitte, `w,d,h`, `z` = Höhe über Boden, `rot` in Grad, `entity`). 2D: x rechts, y unten; 3D: y(2D) → z, Höhe → y. Die Front von Möbeln zeigt bei rot=0 nach +y (unten). Wände werden nicht gespeichert, sondern aus den Raumkanten abgeleitet (`deriveWalls`, kollineare Kanten werden verschmolzen). Fenster/Türen in Wandnähe schneiden die Wand aus (`openingsOnWall`).

## Arbeitsweise

- Nach Änderungen am Frontend: `cd frontend && npm run build`, Bundle und `.gz` mit committen (HACS baut nichts). CI prüft, dass das Bundle zum Quellcode passt.
- Version an drei Stellen: `manifest.json`, `const.py` (`VERSION`), `frontend/package.json`.
- Tests: `pytest -q` (Backend). Frontend über `frontend/dev/index.html` im Headless-Chrome prüfen (WebGL braucht `--use-angle=swiftshader --enable-unsafe-swiftshader`).
- Cache-Busting: Das Modul wird mit `?v=<sha1 der Datei>` eingebunden, Updates kommen also ohne Browser-Cache-Probleme an.

## NeonPlan-Import (0.2.0)

Format aus dem öffentlichen Repo Mastershort/neonplan3d (`custom_components/neonplan3d/schema.py`, `frontend/src/model.ts`, `transfer.ts`): Gebäude `{version:1, floors[], settings}`; Floor mit `elevation`, `height`, `rooms[]` (Punkte `[x,z]`), `openings[]` (`room_id`, `edge`, `offset` = Abstand der **Mitte** vom Kantenanfang, `width`, `sill`, `height`, `type` door|window|garage, `hinge`, `swing` in|out, `contact`/`cover`/`tilt`), `furniture[]` (`type`, `x`, `z` = Mitte, `rotation` in Grad, `w,d,h`, `entity`, optional `y`), `placements[]` (Geräte-Pins mit `entity_id`, `x`, `z`, `y`), `background` (`image_id`, `x`, `z`, `width` in m). Gleiche Achsen und Drehrichtung wie 3DPlan, Möbelfront ebenfalls bei +z. Bilder stehen nur im Vollbackup (`images`: id → Data-URL). Entitäten `"none"` = bewusst keine. Die Öffnungsrichtung wird über die Lage der Raummitte zur Wandnormale bestimmt (`invert`).

## Türen, Rollos, Licht (0.4.0)

- Türtypen: `door` (Innentür), `passage` (Durchgang), `front_door` (Haustür), `patio_door` (Terrassentür, Glasblatt). In 3D sichtbar sind nur `VISIBLE_DOORS` (Haus- und Terrassentür), alle anderen schneiden nur die Wand aus. Im 2D-Editor bleiben alle sichtbar.
- Rollos: `windowCover(floor, it)` = eigenes `it.cover` oder das `cover` eines angrenzenden Raums (`roomsOfOpening`: Raumkante näher als Wandstärke). `coverClosed()` → 0 offen … 1 zu (aus `current_position`, sonst Zustand). 3D: Lamellen-Textur, die vom Fenstersturz nach unten wächst (animiert).
- Licht: Bodenschein mit radialer Alpha-Textur (`haloGradient`) statt Kreisfläche mit fester Deckkraft – sonst entsteht ein hartes Oval. PointLights mit großer Reichweite und geringer Abnahme (gleichmäßiger), niedrige Emissive-Werte, Bloom-Schwelle 0,42.

## Bibliothek (0.5.0)

- Katalog-Einträge haben `cats: [...]` (Mehrfachzuordnung), Reihenfolge der Kategorien = `CATEGORIES`. Die erste Kategorie ist die „Hauptkategorie“ (Optgroup im Typ-Feld).
- Möbelmodelle in `furnitureParts(type, W, D, H)`: `body`/`soft` nehmen die Möbelfarbe, `extra` sind Teile mit eigener Farbe (`{geo, color, kind}`, kind solid|water|mirror|glass), z. B. Töpfe, Stämme, Wasser, Dart-Ringe. Hilfen `pose()` (drehen Z→X→Y, dann verschieben) und `blade()` (Blatt ab y=0).
- Vorschaubilder: `thumbnails.js` baut jedes Objekt über `Object.create(Scene3D.prototype)` mit eigenem `theme/plan/dyn/root` und rendert es mit einem eigenen kleinen Renderer (alpha, preserveDrawingBuffer) als Data-URL. Erzeugt wird nur, was gerade sichtbar ist (offene Kategorie/Suche), in Paketen von ~24 ms; danach wird der Renderer freigegeben. Lampen „an“ ohne Bodenschein (der Bodenschein muss aus dem Baum, sonst zählt er zum Ausschnitt), Innentür wird wie Haustür gezeigt, Fenster/Türen in einem Wandstück.
- Leuchtteile (0.6.0): `p.glow` in `furnitureParts` (Lichtring der Echos, Heizkörperplatte/-stäbe). Farbe aus `CATALOG[].glow`, an/aus über `glowActive()` in `ha.js`: Mediaplayer nur bei `playing` (Echos sind sonst immer `idle`), Klima nur bei `hvac_action: heating` (ohne Attribut: Zustand `heat`).
- L-Couch `sofa_l` (Ecke rechts) / `sofa_l_left` (Ecke links): Ecksofa mit Lehne hinten und an der Eckseite, wie NeonPlans `sofa_l` (dort Ecke links → Import auf `sofa_l_left`).
- Neue Möbeltypen brauchen: Katalog-Eintrag, Modell in `furnitureParts`, ggf. 2D-Symbol in `plan2d.js` (`_furnitureSymbol`) und Zuordnung in `neonplan.js` (`TYPE_MAP`).

## Außenbereiche (0.7.0)

- `room.kind`: `room` (Standard) | `terrace` | `balcony` | `garden` (`ROOM_KINDS`, `roomKind()`, `isOutdoor()` in `model.js`). Außenbereiche liefern keine Kanten an `deriveWalls` (gemeinsame Kante mit einem Innenraum bekommt ihre Wand von dort).
- Balkon: `deriveRailings(floor)` = Balkonkanten minus Wandstücke der Innenräume auf derselben Geraden (gleiche Schlüssel wie `edgeLines`). 3D `_buildRailings`: Pfosten, Handlauf, Glasfüllung, 1,0 m hoch; 2D als dünne Linie.
- Böden: Canvas-Texturen `outdoorTexture(kind)` (Dielen, Rasen, Platten) in Graustufen, Farbe aus `ROOM_KINDS[].floor`, UVs in Metern (Kachel = 2 m). 2D: SVG-Muster `p-terrace|p-garden|p-balcony` in Metern, gestrichelter Rand.
- NeonPlan-Import: `outdoor[]` mit `type` terrace/balcony/lawn → Räume mit passender `kind` (nicht in der `rooms`-Map, damit Türen dorthin Außentüren bleiben).

## Stolpersteine (gelernt)

- Panel-Höhe (0.3.1): HA gibt dem Custom-Panel keine feste Höhe, `height:100%` greift nicht. Ohne feste Höhe wächst das Panel mit der Objektliste links, und Plan und 3D landen unten außerhalb des Bildschirms. Deshalb `.app { height: 100dvh }`. Testseite mit `?autoheight` stellt das nach.
- `ha-card` außerhalb von HA ist ein unbekanntes Element und damit `display:inline` → in der Karte explizit `display:block` setzen, sonst Höhe 0.
- Pointer-Capture im 2D-Editor auf dem `<svg>` setzen, nicht auf dem Host. Sonst kommen die Move-Events nicht mehr an. Deshalb wird das Trefferziel schon bei `pointerdown` gemerkt (`_downHit`).
- Statische HTTP-Pfade lassen sich in HA nicht abmelden → nur einmal pro HA-Start registrieren (`hass.data[DOMAIN]["http_registered"]`), sonst scheitert ein Reload der Integration.
- `mergeGeometries` braucht identische Attribute → in `scene3d.js` vor dem Mergen alles außer position/normal/uv entfernen und nicht-indizieren.
- Kantenglättung: Mit EffectComposer (Bloom) greift das `antialias` des Renderers nicht → eigenes `WebGLRenderTarget` mit `samples: 4` (high: 8) an den Composer geben.
- Weniger Linien (0.3.0): Wände bekommen keine EdgesGeometry mehr, sondern nur die Oberkanten beider Wandseiten (`_wallTopOutline`, an Ecken verlängert/gekürzt, an T-Stößen gekürzt, freie Enden mit Querlinie). Flächen haben stattdessen Verläufe (Vertex-Farben für Wände/Möbel, radiale Canvas-Textur für Böden). Möbelkonturen über `plan.settings.outlines` (off|subtle|strong), bunte Böden über `plan.settings.colored_floors` (Standard aus; wirkt in 3D und Live, der Editor bleibt farbig).
- Einpassen nutzt `viewBounds` (Räume + Objekte bis 1,5 m daneben), nicht `floorBounds` – sonst ziehen Ausreißer aus Importen oder große Lagepläne den Ausschnitt weg. Der 2D-Editor passt bei Größenänderung neu ein, bis der Nutzer selbst zoomt/verschiebt (`_userView`).
- Licht in 3D nicht zu hell: Raum-Emissive und PointLight-Intensität sind bewusst niedrig, der Bloom macht den Rest.
