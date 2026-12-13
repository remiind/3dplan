# 3DPlan

Eigener 3D-Grundriss für Home Assistant: Wohnung zeichnen oder Grundriss als Bild hinterlegen, Möbel, Lampen, Fenster, Türen und Sensoren platzieren, Entitäten zuordnen und alles live sehen: in 3D, als 2D-Live-Plan oder als Dashboard-Karte.

![3D-Ansicht](docs/3d.jpg)

## Funktionen

- **Editor** im Seitenleisten-Panel: Räume als Rechteck oder Polygon zeichnen, Eckpunkte ziehen, neue Punkte auf Kanten einfügen, Raster und Einrasten an Ecken anderer Räume, Maße der Wände direkt am Raum.
- **Grundriss-Import**: PNG, JPG, WebP oder SVG hochladen, Maßstab über eine bekannte Strecke kalibrieren, Deckkraft, Versatz und Drehung einstellen.
- **Außenbereiche**: Ein Raum kann als Terrasse (Holzdielen), Balkon (Platten, Glasgeländer an den freien Kanten) oder Garten (Rasen) markiert werden (rechts unter „Art“). Außenbereiche haben keine Wände; die Hauswand kommt vom angrenzenden Raum, Terrassentüren sitzen wie gewohnt darin.
- **Bibliothek** mit Vorschaubild für jedes Objekt (aus denselben 3D-Modellen gerendert), Suche und Kategorien: Wohnzimmer, Schlafzimmer, Küche, Tische, Schränke, Büro, Bad, Dekoration, Lampen, Fenster & Türen, Sensoren. Ein Objekt kann in mehreren Kategorien stehen.
  - Möbel: Sofa, L-Couch (Ecke links/rechts), Sessel, Klavier, Fernseher, Aquarium, Dartscheibe, Hundekörbchen, Teppich, Doppel-/Einzelbett, Nachttisch, Kommode, Kleiderschrank, Wandspiegel, Küchenzeile, Hängeschrank, Kühlschrank, Gasgrill, Esstisch, runder Tisch, Couchtisch, Beistelltisch, Schreibtisch, Stuhl, Regal, Lowboard, Quader, Bürostuhl, Bildschirm, 3D-Drucker, Badewanne, Dusche, WC, Waschbecken, Waschmaschine, Wandregal (einfaches Brett), Fensterbank
  - LED-Lichterkette mit beliebig vielen Knicken (Punkte im Plan ziehen, Mittelpunkt anklicken = neuer Knick), Solarpanel mit einstellbarer Neigung
  - Heizung: Heizkörper und Badheizkörper; mit einer `climate`-Entität glühen sie beim Heizen (`hvac_action: heating`)
  - Smart Speaker: Echo Dot (3. Gen), Echo Dot (4./5. Gen), Echo (4. Gen), Echo Studio; der Lichtring leuchtet, solange der Mediaplayer abspielt
  - Pflanzen und Deko: Zimmerpflanze, Drachenbaum, Monstera, Palme, Bogenhanf, Kaktus, Tischpflanze, Vase, Wandbild
  - Lampen (Decke, Pendel, Spot, Steh- und Tischlampe, LED-Strip, Akzentlicht), Fenster, Balkontür, Türen (Innentür, Durchgang, Haustür, Terrassentür) sowie Präsenz-, Bewegungs- und Temperatursensoren.
- **Türen**: Innentüren und Durchgänge sind in 3D nur eine Öffnung in der Wand, damit der Blick frei bleibt. Haus- und Terrassentüren werden mit Türblatt angezeigt und gehen bei Kontakt auf.
- **Rollos**: Ein Raum kann ein Rollo (`cover`) haben. Es fährt an allen Fenstern des Raums entsprechend der Position herunter. Einzelne Fenster können ein eigenes Rollo bekommen.
- **Maße für alles**: Breite, Tiefe, Höhe, Höhe im Raum (Unterkante über dem Boden bzw. Brüstungshöhe), Position und Drehung, per Ziehen (Griffe zum Drehen und Skalieren) oder als Zahl.
- **Entitäten zuordnen** über eine Suche. Mit „Geräte aus Bereich übernehmen“ legt 3DPlan Lampen und Sensoren eines HA-Bereichs automatisch im Raum an.
- **Live**:
  - Lampen leuchten in ihrer echten Farbe und Helligkeit (RGB, HS oder Farbtemperatur). Räume nehmen die Lichtfarbe an.
  - Fenster kippen oder drehen auf, Türen schwingen auf, sobald der Kontakt „offen“ meldet. Rollläden (`cover`) öffnen anteilig.
  - Fernseher zeigen ein leuchtendes Bild, wenn sie laufen.
  - Bei Anwesenheit erscheint eine Figur im Raum. Sensoren zeigen ihren Messwert.
  - Antippen schaltet, langes Drücken bzw. Rechtsklick öffnet die Details.
- **Ansichten**: Editor, Split (2D-Editor und 3D nebeneinander, 3D aktualisiert sich beim Zeichnen), 3D und Live.
- **Mehrere Etagen** mit eigener Bodenhöhe, Wandhöhe und Wandstärke. In 3D einzeln oder alle gestapelt.
- **Mehrere Grundrisse**, Export und Import als JSON, **Import aus NeonPlan 3D**, Rückgängig/Wiederholen, automatisches Speichern.
- **Oberfläche** im Design von Plan (Navy, Akzent Türkis, Systemschrift), in Hell und Dunkel. Die 3D-Szene schwebt im Neon-Look im Weltraum (Sternenhimmel, Nebel, auslaufende Bodenplatte): leuchtende Wand-Oberkanten, Farbverläufe auf Wänden, Böden und Möbeln, Kantenglättung und Glüheffekt; alternativ ein heller Look.
- **Raum-Steuerung**: Ein Raum in der 3D- oder Live-Ansicht (oder sein Chip in der Raumleiste) öffnet rechts ein Panel mit allem, was im Raum steckt: Temperatur, Luftfeuchte, CO₂, Anwesenheit, Lampen mit Helligkeit, Rollos mit Position, Heizung/Klima (Soll-Temperatur), Medien (Play/Pause, Lautstärke), Schalter, Fenster/Türen und weitere Sensoren. Quelle: Objekte im Raum, Fenster/Türen an seinen Wänden, Anwesenheit/Rollo des Raums und alle Entitäten seines Home-Assistant-Bereichs.
- **Raumleiste** über dem Plan: alle Räume als Chips (mit Anzeige für eingeschaltete Lampen und Anwesenheit). Ein Klick fährt 2D- und 3D-Ansicht an den Raum heran, „Alle“ zeigt wieder den ganzen Plan. In der Dashboard-Karte per Option „Raumleiste anzeigen“.
- **Schnell auch bei vielen Objekten**: Statische Möbel werden je Material zu wenigen Meshes gebündelt (300 Möbel: rund 1300 → 160 Draw-Calls), beim Bearbeiten wird nur das geänderte Objekt neu gebaut, und Zustandsänderungen fremder Entitäten lösen kein Neuzeichnen mehr aus. Ruckelt die 3D-Ansicht dauerhaft, senkt sie bei Qualität „Automatisch“ selbst die Auflösung.
- **Einstellbar** im Editor unter „Plan“: bunte Böden (jeder Raum in seiner Farbe, Standard: alle Räume gleich) und Konturen an Möbeln (aus, dezent, kräftig). In der 3D-Ansicht schaltet „Wände“ zwischen voller Höhe, niedrig und aus.
- Läuft komplett lokal: keine Cloud, kein Konto. Die Daten liegen in `/config/.storage/plan3d.plans`, Bilder in `/config/plan3d/`.

| Editor | Live |
|---|---|
| ![Editor](docs/editor.jpg) | ![Live](docs/live.jpg) |

![Split-Ansicht](docs/split.jpg)

![Bibliothek](docs/bibliothek.jpg)

![Raum-Steuerung](docs/raumsteuerung.jpg)

## Installation (HACS)

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/remiind/3dplan` als **Integration** hinzufügen.
2. **3DPlan** installieren und Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → **Integration hinzufügen** → **3DPlan**.
4. In der Seitenleiste erscheint **3DPlan**.

Manuell geht es auch: den Ordner `custom_components/plan3d` nach `/config/custom_components/` kopieren und HA neu starten.

## Erste Schritte

1. **Grundriss laden** (rechts, wenn nichts ausgewählt ist), dann zwei Punkte einer bekannten Strecke anklicken und die echte Länge eingeben. Alternativ direkt zeichnen.
2. Mit **R** (Rechteck) oder **P** (Polygon) die Räume nachziehen. Ecken rasten an benachbarten Räumen ein, gemeinsame Wände werden automatisch zusammengelegt.
3. Jedem Raum rechts einen **HA-Bereich** geben und **Geräte aus Bereich übernehmen** klicken, oder Objekte aus der Bibliothek platzieren und die Entität zuordnen.
4. **Fenster und Türen** in die Nähe einer Wand setzen: Sie rasten ein und schneiden die Wand in 3D aus. Dann den Fenster-/Türkontakt zuordnen.
5. Über **Split** oder **3D** das Ergebnis ansehen.

### Von NeonPlan 3D umziehen

Grundriss-Menü (⋯ neben dem Plan) → **NeonPlan 3D importieren**. Folgende Dateien werden erkannt:

- **Vollbackup** aus NeonPlan (enthält alle Pläne und die Grundrissbilder). Diese Variante ist empfohlen.
- **Export** eines einzelnen Plans (ohne Grundrissbild)
- die Speicherdatei `/config/.storage/neonplan3d.building` (bzw. `neonplan3d.building.<id>` für weitere Pläne)

Übernommen werden Etagen (Bodenhöhe, Wandhöhe), Räume mit HA-Bereich, Fenster samt Kontakt und Rollo, Türen und Garagentore samt Kontakt, Öffnungsrichtung und Anschlag (Türen in Außenwänden werden zu Haustüren, die übrigen zu Innentüren), Möbel und Lampen samt Entitäten sowie Sensoren und Geräte-Pins. Ein Präsenzsensor wird zusätzlich als Raum-Anwesenheit gesetzt. Jeder NeonPlan-Plan wird ein eigener Grundriss mit dem Zusatz „(NeonPlan)“, dein bestehender Plan bleibt unangetastet.

Außenbereiche vom Typ Terrasse, Balkon und Rasen werden zu Außenbereichen ohne Wände. Nicht übernommen werden freistehende Wände, Dach, übrige Außenbereiche (Wege, Beete, Zäune, Pools), Pool- und Energiegeräte sowie Module. Was übersprungen wurde, zeigt die Meldung nach dem Import. Möbeltypen ohne Entsprechung werden zu einem Quader, sofern ihnen eine Entität zugeordnet ist, sonst weggelassen.

### Tastenkürzel im Editor

| Taste | Aktion |
|---|---|
| V / R / P / H | Auswählen / Rechteck / Polygon / Verschieben |
| Enter, Doppelklick | Polygon abschließen |
| Esc | abbrechen, Auswahl aufheben |
| Entf | Auswahl löschen |
| Strg+D | duplizieren |
| Strg+Z / Strg+Y | rückgängig / wiederholen |
| Q / E | um 15° drehen |
| Pfeiltasten (mit Shift) | 5 cm (25 cm) verschieben |
| F | Plan einpassen |
| Alt beim Ziehen | ohne Raster |
| Strg beim Ziehen eines Raums | Raum mit Inhalt verschieben |

## Dashboard-Karte

![Karten](docs/cards.jpg)

Die Karte lässt sich über den visuellen Editor einrichten. In YAML sieht das z. B. so aus:

```yaml
type: custom:plan3d-card
plan: plan_xxxxxxxx   # leer = erster Grundriss
view: 3d              # 3d | 2d
floor: all            # all oder Etagen-ID
theme: neon           # neon | day | leer = wie im Plan
quality: auto         # auto | high | low (für schwache Tablets)
walls: full           # full | low (Puppenhaus) | off
camera: iso           # iso | top
height: 420           # Pixel
fill: false           # true = ganze Höhe (Panel-Ansicht)
labels: true          # Raumnamen
switcher: true        # Umschalter 2D/3D + Etage
rooms: false          # Raumleiste: Klick auf einen Raum zoomt dorthin
room_panel: true      # Raum antippen öffnet die Raum-Steuerung
tap_action: toggle    # toggle | more-info | none
```

## Hinweise und Grenzen

- Präsenzsensoren melden nur „jemand da“, keine Position. Die Figur steht deshalb in der Raummitte.
- Die 3D-Lichtberechnung nutzt höchstens 14 echte Lichtquellen pro Szene, weitere Lampen leuchten nur selbst. Auf schwachen Tablets `quality: low` setzen: Dann gibt es keinen Glüheffekt und kein Antialiasing.
- Nur Admins können bearbeiten. Andere Benutzer sehen 3D und Live.

## Entwicklung

```bash
cd frontend
npm install
npm run build        # baut custom_components/plan3d/frontend/plan3d.js (+ .gz)
```

Testseite ohne Home Assistant: `python3 -m http.server` im Repo-Wurzelverzeichnis starten und `http://localhost:8000/frontend/dev/index.html` öffnen (Parameter `?view=edit|split|3d|live`, `?mode=cards`, `?narrow`).

Backend-Tests:

```bash
pip install pytest-homeassistant-custom-component home-assistant-frontend
pytest -q
```
