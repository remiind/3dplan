# 3DPlan – Hinweise für Claude

Eigener 3D-Grundriss für Home Assistant (Integration + Panel + Dashboard-Karte), gebaut nach Vorbild von NeonPlan 3D. Oberfläche seit 0.8.0 im Design-Kit von Plan (`remiind/plan`, caweb/RADSrv): Navy `#0b131d`/`#131e2c`, Akzent Türkis `#2ec4b0`, Systemschrift, Radius 9–12 px, Kopfzeile dunkel mit Segment-Schaltern; Hell-Variante über `ui="light"` am Host (folgt dem Look des Plans). 3D-Szene bleibt Neon (Raumfarben aus `PALETTE`). Kommunikation, UI-Texte und Commit-Nachrichten auf Deutsch.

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
  roombar.js                <p3d-roombar>: Raumleiste (Chips, Lampen/Anwesenheit), Event focus-room
  roompanel.js              <p3d-roompanel>: Raum-Steuerung (roomEntities, Lampen/Rollos/Klima/Medien/Schalter/Sensoren)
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
- Licht: Bodenschein mit radialer Alpha-Textur (`haloGradient`) statt Kreisfläche mit fester Deckkraft – sonst entsteht ein hartes Oval. Seit 0.8.1 wie NeonPlan: Leuchten glühen selbst kaum (Emissive 0,32–0,5, unter der Bloom-Schwelle 0,62), stattdessen färben kräftige PointLights (Neon 8, Strip 6, hell 4,5; Abnahme 1,35, Reichweite 9/6) Wände und Boden. Die Lichtquelle sitzt frei im Raum: Decken-/Pendel-/Spots 0,35 m unter der Leuchte, alle anderen mindestens 1,35 m über Boden, Strips 0,5 m vor der Leiste – sonst grelle Flecken auf Tisch/Wand. Bodenschein nur noch 0,1.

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

## Leistung (0.8.0)

- **Inkrementeller Aufbau** (`Scene3D.setPlan`): `_buildKey` (sichtbare Etagen + Darstellungs-Einstellungen) geändert → `rebuild()`, sonst `_patch()`. Je Etage `fs = {group, struct, structKey, items: Map(id → {key, obj, static, box, fresh, batched}), batch}`. `_structKey` = Räume, Wandhöhe/-stärke, Höhe, Fenster/Türen-Geometrie (schneiden Wände aus) → nur dann Räume/Wände/Geländer neu. `_itemKey` = JSON des Objekts (+ structKey bei Fenster/Tür/Sensor, + Wandhöhe bei Lampen). dyn-Einträge tragen `_o` (Besitzer `s:<etage>`/`i:<id>`, `_tag`/`_dropOwner`), Personen-Figuren werden dabei mit entfernt.
- **Bündeln** (`_rebatch`): statische Möbel (keine dyn-Einträge, kein Licht, keine CSS2D-Beschriftung) werden je Material zu einem Mesh/LineSegments zusammengeführt; Einzelobjekte bleiben unsichtbar als Quelle. Klick: `userData.ranges` (Vertex-Bereiche → pick) mit Binärsuche (`pickOf`), Sichtbarkeit über `visibleDeep`. Geändertes Objekt im Bündel → sofort ohne die frischen neu bündeln; frische Objekte bleiben lose, nach 1,2 s Ruhe alles neu (`_scheduleBatch`). Voraussetzung: **gemeinsame Materialien** über `_cached()` (`_materials`, `_extraMat`, Möbelglas; `userData.shared` → beim Entfernen einzelner Objekte nicht dispose).
- Auswahlrahmen aus `st.box` (`boxOf`, ohne `userData.noBox` wie den Lampen-Bodenschein).
- **hass-Filter**: `Scene3D.setHass` vergleicht nur die Zustandsobjekte der beobachteten Entitäten (`_watch` aus dyn, `_watchStates`); `plan2d.shouldUpdate` ignoriert hass im Editor und vergleicht im Live-Modus nur eigene Entitäten; Panel zeichnet bei reinem hass-Wechsel nicht neu (gleiche areas/entities/devices/user), sondern reicht hass an `p3d-plan2d`, `p3d-view3d`, `p3d-entity-picker`, `p3d-roombar` weiter.
- Canvas ohne `antialias` (MSAA macht das Render-Target), dynamische Auflösung in `_frame` (Qualität auto: > 24 langsame Bilder > 40 ms → Pixelverhältnis −0,25, minimal 0,75). Kanten nur für Teile < 2400 Vertices.
- Lasttest: `frontend/dev/index.html?view=3d&stress=300` (300 Zufallsmöbel), `&tick=200` ändert laufend einen fremden Sensor.

## Raumleiste (0.8.0)

- `<p3d-roombar>` (Panel unter der Kopfzeile, Karte mit `rooms: true`): Chips je Raum der gezeigten Etage(n), Lampen-an-Zähler und Anwesenheitspunkt, eigener hass-Filter. Event `focus-room` → Panel/Karte wechseln ggf. die Etage und rufen `focusRoom(room)` an `p3d-plan2d` (animierter Ausschnitt `_animateView`, Raum blitzt türkis auf) und `p3d-view3d` → `Scene3D.focusRoom` (Kamerafahrt `_camAnim` 0,65 s, Blickrichtung bleibt, nicht flacher als ~38°, Konturlinie blitzt auf). `null` = ganzer Plan. Benutzer-Eingriff (`controls` start) bricht die Fahrt ab.

## 0.9.0: Weltraum, Lichterkette, Solar, Raum-Steuerung

- **Weltraum** (nur Neon): `scene.background` = `spaceBackground()` (Equirect-Canvas 2048×1024: Verlauf + Nebel, nur feiner Staub), Sterne als scharfe `THREE.Points` (`starField()`, 3 Größen, `sizeAttenuation:false`, folgen der Kamera → unendlich weit), keine Fog mehr; Boden = `spaceGround(size)` (Scheibe mit 1-m-Raster, läuft radial aus; Textur `userData.own` → wird mit dem Material freigegeben). `camera.far` ≥ 700 (Sterne bei r = 300).
- **Balkongeländer** mit Toleranz: Wände parallel im Abstand ≤ halbe Wandstärke + 30 cm decken die Balkonkante ab; Geländerenden in einer Querwand werden bis zur Wandoberfläche gekürzt.
- **Lichterkette** `type:'chain'` (kind light): `it.pts` = Punkte relativ zur Mitte vor der Drehung; `chainWorld`, `chainNormalize` (nach dem Ziehen: Mitte neu, `w/d` = Hülle), `chainLength` in model.js. 2D: Linienzug mit Lämpchen, Griffe `cvertex`/`cmid` (Punkt ziehen, Mitte = neuer Knick), Punkte löschen im Panel. 3D: Kabel + Kugeln alle 12 cm (Emissive 0,85), Lichtquelle in der Kettenmitte, 45 % zur Raummitte gezogen.
- **Solarpanel** `type:'solar'` mit `it.tilt` (Grad, Katalogfeld `tilt` → `newItem`/`normalizePlan`/Typwechsel; Panel-Feld „Neigung“). `furnitureParts(type, W, D, H, it)` bekommt jetzt das Objekt. Vorderkante (+z) 15 cm hoch, hinten um `D·sin(tilt)` höher, Zellraster + Alurahmen als `extra`, Gestell; 2D-Draufsicht um `cos(tilt)` verkürzt, Vorderkante gelb.
- **Flüssiger Raum-Zoom**: Kamerafahrt zeitbasiert (`performance.now`, 750 ms, easeInOutCubic) statt über `dt` (erstes Bild nach Pause sprang); keine dynamische Auflösungsänderung während Fahrt/Aufleuchten; ein gemeinsames Material fürs Aufleuchten (kein Shader-Kompilieren beim Klick). 2D: `_animateView` setzt während der Fahrt nur das `transform` von `g.world` (kein Lit-Neuaufbau je Bild), am Ende einmal `_view`.
- **Raum-Steuerung** `<p3d-roompanel>`: Panel (3D/Live bzw. ohne Bearbeitungsrecht) rechts angedockt, Karte als Overlay (`overlay`, Option `room_panel`, Standard an). Öffnet bei Antippen eines Raums, eines Möbels ohne Entität (→ dessen Raum) oder eines Raum-Chips. `roomEntities(hass, floor, room)`: Objekte im Raum (+ `cover`), Fenster/Türen am Rand (`roomsOfOpening`), `presence`/`cover` des Raums, Entitäten des HA-Bereichs (ohne `entity_category`). Gruppen: Kennzahlen (temperature/humidity/carbon_dioxide/illuminance, sonst `current_temperature` des Thermostats), Licht (Umschalter, Helligkeit `brightness_pct`, „alle an/aus“), Rollos (▲■▼ + Position), Klima (±`target_temp_step`), Medien (Play/Pause, Lautstärke), Schalter/Lüfter/Schlösser, Fenster & Türen, übrige Sensoren. Name ohne vorangestellten Raumnamen. Eigener hass-Filter auf die Raum-Entitäten. CSS2D-Beschriftungen liegen in einem eigenen Stapelkontext (`zIndex:1`, `isolation:isolate` an `p3d-view3d`), sonst überdecken sie Overlays.

## Stolpersteine (gelernt)

- Panel-Höhe (0.3.1): HA gibt dem Custom-Panel keine feste Höhe, `height:100%` greift nicht. Ohne feste Höhe wächst das Panel mit der Objektliste links, und Plan und 3D landen unten außerhalb des Bildschirms. Deshalb `.app { height: 100dvh }`. Testseite mit `?autoheight` stellt das nach.
- `ha-card` außerhalb von HA ist ein unbekanntes Element und damit `display:inline` → in der Karte explizit `display:block` setzen, sonst Höhe 0.
- Pointer-Capture im 2D-Editor auf dem `<svg>` setzen, nicht auf dem Host. Sonst kommen die Move-Events nicht mehr an. Deshalb wird das Trefferziel schon bei `pointerdown` gemerkt (`_downHit`).
- Statische HTTP-Pfade lassen sich in HA nicht abmelden → nur einmal pro HA-Start registrieren (`hass.data[DOMAIN]["http_registered"]`), sonst scheitert ein Reload der Integration.
- `mergeGeometries` braucht identische Attribute → in `scene3d.js` vor dem Mergen alles außer position/normal/uv entfernen und nicht-indizieren.
- Kantenglättung: Mit EffectComposer (Bloom) greift das `antialias` des Renderers nicht → eigenes `WebGLRenderTarget` mit `samples: 4` (high: 8) an den Composer geben.
- Weniger Linien (0.3.0): Wände bekommen keine EdgesGeometry mehr, sondern nur die Oberkanten beider Wandseiten (`_wallTopOutline`, an Ecken verlängert/gekürzt, an T-Stößen gekürzt, freie Enden mit Querlinie). Flächen haben stattdessen Verläufe (Vertex-Farben für Wände/Möbel, radiale Canvas-Textur für Böden). Möbelkonturen über `plan.settings.outlines` (off|subtle|strong), bunte Böden über `plan.settings.colored_floors` (Standard aus; wirkt in 3D und Live, der Editor bleibt farbig).
- Einpassen nutzt `viewBounds` (Räume + Objekte bis 1,5 m daneben), nicht `floorBounds` – sonst ziehen Ausreißer aus Importen oder große Lagepläne den Ausschnitt weg. Der 2D-Editor passt bei Größenänderung neu ein, bis der Nutzer selbst zoomt/verschiebt (`_userView`).
- Licht: siehe 0.8.1 (Leuchten schwach, Raumlicht kräftig). Seit 0.9.1 reagieren Möbel, Leuchtteile, Bildschirme und Personen gedämpft auf direktes Licht (`dampDirect(mat)`: `onBeforeCompile` hängt hinter `lights_fragment_end` `directDiffuse *= 0.42`, `directSpecular *= 0.2`; eigener `customProgramCacheKey`), Wände/Böden nicht. Personen-Figur: Emissive 0,13 (vorher 1,25), Ring 0,18.
