// Datenmodell von 3DPlan. Alle Längen in Metern, Winkel in Grad.
// 2D: x nach rechts, y nach unten. 3D: x -> x, y(2D) -> z, Höhe -> y.

export const PALETTE = [
  { name: 'Blau', value: '#7aa2f7' },
  { name: 'Türkis', value: '#73daca' },
  { name: 'Grün', value: '#9ece6a' },
  { name: 'Gelb', value: '#e0af68' },
  { name: 'Orange', value: '#ff9e64' },
  { name: 'Rot', value: '#f7768e' },
  { name: 'Violett', value: '#bb9af7' },
  { name: 'Cyan', value: '#7dcfff' },
  { name: 'Rosa', value: '#f48fc7' },
  { name: 'Braun', value: '#c49a6c' },
  { name: 'Grau', value: '#8a90a2' },
  { name: 'Hell', value: '#d8dce8' },
];

export const DEFAULT_ACCENT = '#7aa2f7';

let _counter = 0;
export function uid(prefix = 'id') {
  _counter = (_counter + 1) % 1e6;
  const rnd = Math.random().toString(36).slice(2, 7);
  return `${prefix}_${Date.now().toString(36)}${rnd}${_counter.toString(36)}`;
}

export const clone = (v) => JSON.parse(JSON.stringify(v));

// ---------------------------------------------------------------------------
// Katalog: alles, was man in einen Raum stellen kann
// ---------------------------------------------------------------------------

export const CATEGORIES = [
  { id: 'living', label: 'Wohnzimmer' },
  { id: 'bedroom', label: 'Schlafzimmer' },
  { id: 'kitchen', label: 'Küche' },
  { id: 'tables', label: 'Tische' },
  { id: 'cupboards', label: 'Schränke' },
  { id: 'office', label: 'Büro' },
  { id: 'bath', label: 'Bad' },
  { id: 'decor', label: 'Dekoration' },
  { id: 'light', label: 'Lampen' },
  { id: 'opening', label: 'Fenster & Türen' },
  { id: 'sensor', label: 'Sensoren & Geräte' },
];

// kind: furniture | light | window | door | sensor; cats = Kategorien der Bibliothek (Mehrfachnennung erlaubt)
export const CATALOG = [
  // Wohnzimmer
  { type: 'sofa', kind: 'furniture', cats: ['living'], label: 'Sofa', w: 2.2, d: 0.95, h: 0.85, color: '#5b6577' },
  { type: 'sofa_l', kind: 'furniture', cats: ['living'], label: 'L-Couch rechts', w: 2.7, d: 1.9, h: 0.85, color: '#5b6577' },
  { type: 'sofa_l_left', kind: 'furniture', cats: ['living'], label: 'L-Couch links', w: 2.7, d: 1.9, h: 0.85, color: '#5b6577' },
  { type: 'armchair', kind: 'furniture', cats: ['living'], label: 'Sessel', w: 0.9, d: 0.9, h: 0.85, color: '#5b6577' },
  { type: 'tv', kind: 'furniture', cats: ['living', 'bedroom'], label: 'Fernseher', w: 1.45, d: 0.06, h: 0.84, z: 0.55, color: '#1a1b26', screen: true },
  { type: 'aquarium', kind: 'furniture', cats: ['living', 'decor'], label: 'Aquarium', w: 1.0, d: 0.4, h: 1.25, color: '#3b4261' },
  { type: 'dartboard', kind: 'furniture', cats: ['living', 'decor'], label: 'Dartscheibe', w: 0.45, d: 0.05, h: 0.45, z: 1.5, color: '#1a1b26' },
  { type: 'dog_bed', kind: 'furniture', cats: ['living', 'bedroom'], label: 'Hundekörbchen', w: 0.8, d: 0.6, h: 0.22, color: '#c49a6c' },
  { type: 'piano', kind: 'furniture', cats: ['living'], label: 'Klavier', w: 1.5, d: 0.6, h: 1.25, color: '#1a1b26' },
  { type: 'radiator', kind: 'furniture', cats: ['living', 'bedroom', 'bath', 'sensor'], label: 'Heizkörper', w: 1.0, d: 0.1, h: 0.6, z: 0.15, color: '#e8ebf3', glow: '#ff9e64' },
  { type: 'window_sill', kind: 'furniture', cats: ['opening', 'living'], label: 'Fensterbank', w: 1.4, d: 0.25, h: 0.03, z: 0.88, color: '#d8dce8' },
  { type: 'rug', kind: 'furniture', cats: ['living', 'bedroom', 'decor'], label: 'Teppich', w: 2.0, d: 1.4, h: 0.01, color: '#bb9af7' },

  // Schlafzimmer
  { type: 'bed', kind: 'furniture', cats: ['bedroom'], label: 'Doppelbett', w: 1.8, d: 2.1, h: 0.9, color: '#8a90a2' },
  { type: 'bed_single', kind: 'furniture', cats: ['bedroom'], label: 'Einzelbett', w: 1.0, d: 2.1, h: 0.9, color: '#8a90a2' },
  { type: 'nightstand', kind: 'furniture', cats: ['bedroom', 'cupboards'], label: 'Nachttisch', w: 0.45, d: 0.4, h: 0.5, color: '#c49a6c' },
  { type: 'dresser', kind: 'furniture', cats: ['bedroom', 'cupboards'], label: 'Kommode', w: 1.0, d: 0.45, h: 0.85, color: '#d8dce8' },
  { type: 'wardrobe', kind: 'furniture', cats: ['bedroom', 'cupboards'], label: 'Kleiderschrank', w: 2.0, d: 0.6, h: 2.2, color: '#d8dce8' },
  { type: 'wall_mirror', kind: 'furniture', cats: ['bedroom', 'bath', 'decor'], label: 'Wandspiegel', w: 0.6, d: 0.03, h: 1.0, z: 0.9, color: '#c0caf5' },

  // Küche
  { type: 'kitchen', kind: 'furniture', cats: ['kitchen'], label: 'Küchenzeile', w: 2.4, d: 0.6, h: 0.9, color: '#d8dce8' },
  { type: 'kitchen_wall', kind: 'furniture', cats: ['kitchen', 'cupboards'], label: 'Hängeschrank', w: 1.2, d: 0.35, h: 0.7, z: 1.45, color: '#d8dce8' },
  { type: 'fridge', kind: 'furniture', cats: ['kitchen'], label: 'Kühlschrank', w: 0.6, d: 0.65, h: 1.85, color: '#d8dce8' },
  { type: 'gas_grill', kind: 'furniture', cats: ['kitchen'], label: 'Gasgrill', w: 1.25, d: 0.55, h: 1.15, color: '#1f2335' },

  // Tische
  { type: 'table', kind: 'furniture', cats: ['tables', 'kitchen'], label: 'Esstisch', w: 1.6, d: 0.9, h: 0.75, color: '#c49a6c' },
  { type: 'round_table', kind: 'furniture', cats: ['tables', 'kitchen'], label: 'Runder Tisch', w: 1.1, d: 1.1, h: 0.75, color: '#c49a6c' },
  { type: 'coffee_table', kind: 'furniture', cats: ['tables', 'living'], label: 'Couchtisch', w: 1.1, d: 0.6, h: 0.42, color: '#c49a6c' },
  { type: 'side_table', kind: 'furniture', cats: ['tables', 'living', 'bedroom'], label: 'Beistelltisch', w: 0.45, d: 0.45, h: 0.55, color: '#c49a6c' },
  { type: 'desk', kind: 'furniture', cats: ['tables', 'office'], label: 'Schreibtisch', w: 1.4, d: 0.7, h: 0.75, color: '#d8dce8' },
  { type: 'chair', kind: 'furniture', cats: ['tables', 'kitchen'], label: 'Stuhl', w: 0.45, d: 0.5, h: 0.9, color: '#c49a6c' },

  // Schränke
  { type: 'shelf', kind: 'furniture', cats: ['cupboards', 'living', 'office'], label: 'Regal', w: 0.8, d: 0.35, h: 1.8, color: '#c49a6c' },
  { type: 'sideboard', kind: 'furniture', cats: ['cupboards', 'living'], label: 'Lowboard', w: 1.8, d: 0.4, h: 0.5, color: '#5b6577' },
  { type: 'box', kind: 'furniture', cats: ['cupboards'], label: 'Quader', w: 0.6, d: 0.6, h: 0.6, color: '#8a90a2' },
  { type: 'wall_shelf', kind: 'furniture', cats: ['cupboards', 'living', 'office', 'decor'], label: 'Wandregal (Brett)', w: 1.1, d: 0.26, h: 0.05, z: 1.2, color: '#d8dce8' },

  // Büro
  { type: 'office_chair', kind: 'furniture', cats: ['office'], label: 'Bürostuhl', w: 0.62, d: 0.62, h: 1.15, color: '#1f2335' },
  { type: 'monitor', kind: 'furniture', cats: ['office'], label: 'Bildschirm', w: 0.62, d: 0.2, h: 0.48, z: 0.75, color: '#1a1b26', screen: true },
  { type: 'printer3d', kind: 'furniture', cats: ['office'], label: '3D-Drucker', w: 0.45, d: 0.45, h: 0.5, z: 0.75, color: '#2a2f45' },

  // Bad
  { type: 'bathtub', kind: 'furniture', cats: ['bath'], label: 'Badewanne', w: 1.7, d: 0.75, h: 0.58, color: '#ffffff' },
  { type: 'shower', kind: 'furniture', cats: ['bath'], label: 'Dusche', w: 0.9, d: 0.9, h: 2.0, color: '#7dcfff' },
  { type: 'toilet', kind: 'furniture', cats: ['bath'], label: 'WC', w: 0.38, d: 0.6, h: 0.8, color: '#ffffff' },
  { type: 'sink', kind: 'furniture', cats: ['bath'], label: 'Waschbecken', w: 0.6, d: 0.45, h: 0.85, color: '#ffffff' },
  { type: 'washer', kind: 'furniture', cats: ['bath'], label: 'Waschmaschine', w: 0.6, d: 0.6, h: 0.85, color: '#ffffff' },
  { type: 'towel_radiator', kind: 'furniture', cats: ['bath'], label: 'Badheizkörper', w: 0.5, d: 0.06, h: 1.2, z: 0.2, color: '#e8ebf3', glow: '#ff9e64' },

  // Dekoration
  { type: 'plant', kind: 'furniture', cats: ['decor', 'living'], label: 'Zimmerpflanze', w: 0.45, d: 0.45, h: 1.2, color: '#9ece6a' },
  { type: 'dragon_tree', kind: 'furniture', cats: ['decor', 'living'], label: 'Drachenbaum', w: 0.6, d: 0.6, h: 1.8, color: '#9ece6a' },
  { type: 'monstera', kind: 'furniture', cats: ['decor', 'living'], label: 'Monstera', w: 0.8, d: 0.8, h: 1.1, color: '#73b86a' },
  { type: 'palm', kind: 'furniture', cats: ['decor', 'living'], label: 'Palme', w: 0.9, d: 0.9, h: 1.7, color: '#9ece6a' },
  { type: 'snake_plant', kind: 'furniture', cats: ['decor', 'bath', 'bedroom'], label: 'Bogenhanf', w: 0.35, d: 0.35, h: 0.8, color: '#7fb55c' },
  { type: 'cactus', kind: 'furniture', cats: ['decor', 'office'], label: 'Kaktus', w: 0.3, d: 0.3, h: 0.7, color: '#6fae5f' },
  { type: 'table_plant', kind: 'furniture', cats: ['decor', 'kitchen', 'office'], label: 'Tischpflanze', w: 0.2, d: 0.2, h: 0.3, z: 0.75, color: '#9ece6a' },
  { type: 'vase', kind: 'furniture', cats: ['decor'], label: 'Vase', w: 0.18, d: 0.18, h: 0.4, z: 0.75, color: '#bb9af7' },
  { type: 'picture', kind: 'furniture', cats: ['decor', 'living', 'bedroom'], label: 'Wandbild', w: 0.8, d: 0.03, h: 0.6, z: 1.3, color: '#7aa2f7' },

  // Solarpanel: Neigung in Grad (tilt), Front (untere Kante) zeigt bei rot=0 nach +y
  { type: 'solar', kind: 'furniture', cats: ['sensor', 'decor'], label: 'Solarpanel', w: 1.75, d: 1.13, h: 0.04, z: 0, color: '#1e3a6e', tilt: 30 },

  // Smart Speaker (Ring leuchtet, wenn der Mediaplayer spielt)
  { type: 'echo_dot3', kind: 'furniture', cats: ['sensor', 'living', 'bedroom', 'kitchen', 'office'], label: 'Echo Dot (3. Gen)', w: 0.1, d: 0.1, h: 0.043, z: 0.75, color: '#3b4261', glow: '#2ac3de' },
  { type: 'echo_dot4', kind: 'furniture', cats: ['sensor', 'living', 'bedroom', 'kitchen', 'office'], label: 'Echo Dot (4./5. Gen)', w: 0.1, d: 0.1, h: 0.09, z: 0.75, color: '#3b4261', glow: '#2ac3de' },
  { type: 'echo4', kind: 'furniture', cats: ['sensor', 'living', 'kitchen'], label: 'Echo (4. Gen)', w: 0.144, d: 0.144, h: 0.133, z: 0.75, color: '#3b4261', glow: '#2ac3de' },
  { type: 'echo_studio', kind: 'furniture', cats: ['sensor', 'living'], label: 'Echo Studio', w: 0.175, d: 0.175, h: 0.206, z: 0.5, color: '#3b4261', glow: '#2ac3de' },

  // Lampen (z = Höhe Unterkante über Boden; null -> wird an Decke gehängt)
  { type: 'ceiling', kind: 'light', cats: ['light'], label: 'Deckenleuchte', w: 0.45, d: 0.45, h: 0.08, z: null, color: '#d8dce8' },
  { type: 'pendant', kind: 'light', cats: ['light'], label: 'Pendelleuchte', w: 0.35, d: 0.35, h: 0.25, z: 1.6, color: '#d8dce8' },
  { type: 'spot', kind: 'light', cats: ['light'], label: 'Spot', w: 0.1, d: 0.1, h: 0.05, z: null, color: '#d8dce8' },
  { type: 'floor_lamp', kind: 'light', cats: ['light'], label: 'Stehlampe', w: 0.35, d: 0.35, h: 1.6, z: 0, color: '#d8dce8' },
  { type: 'table_lamp', kind: 'light', cats: ['light'], label: 'Tischlampe', w: 0.25, d: 0.25, h: 0.45, z: 0.75, color: '#d8dce8' },
  { type: 'strip', kind: 'light', cats: ['light'], label: 'LED-Strip', w: 2.0, d: 0.03, h: 0.02, z: 0.05, color: '#d8dce8' },
  { type: 'chain', kind: 'light', cats: ['light', 'decor'], label: 'LED-Lichterkette', w: 2.0, d: 1.0, h: 0.03, z: 2.2, color: '#d8dce8' },
  { type: 'bulb', kind: 'light', cats: ['light'], label: 'Hue Bloom / Akzent', w: 0.15, d: 0.15, h: 0.15, z: 0, color: '#d8dce8' },

  // Öffnungen (z = Brüstungshöhe)
  { type: 'window', kind: 'window', cats: ['opening'], label: 'Fenster', w: 1.2, d: 0.12, h: 1.3, z: 0.9, color: '#7dcfff' },
  { type: 'window_tall', kind: 'window', cats: ['opening'], label: 'Balkontür', w: 0.9, d: 0.12, h: 2.1, z: 0, color: '#7dcfff' },
  { type: 'door', kind: 'door', cats: ['opening'], label: 'Innentür', w: 0.9, d: 0.12, h: 2.05, z: 0, color: '#c49a6c' },
  { type: 'passage', kind: 'door', cats: ['opening'], label: 'Durchgang', w: 0.9, d: 0.12, h: 2.05, z: 0, color: '#8a90a2' },
  { type: 'front_door', kind: 'door', cats: ['opening'], label: 'Haustür', w: 1.0, d: 0.12, h: 2.1, z: 0, color: '#c49a6c' },
  { type: 'patio_door', kind: 'door', cats: ['opening'], label: 'Terrassentür', w: 1.0, d: 0.12, h: 2.15, z: 0, color: '#7dcfff' },

  // Sensoren & Geräte
  { type: 'presence', kind: 'sensor', cats: ['sensor'], label: 'Präsenzsensor', w: 0.12, d: 0.12, h: 0.08, z: 2.0, color: '#73daca', show: 'person' },
  { type: 'motion', kind: 'sensor', cats: ['sensor'], label: 'Bewegungsmelder', w: 0.08, d: 0.08, h: 0.08, z: 2.0, color: '#73daca', show: 'person' },
  { type: 'climate', kind: 'sensor', cats: ['sensor'], label: 'Temperatur', w: 0.08, d: 0.08, h: 0.08, z: 1.5, color: '#ff9e64', show: 'value' },
  { type: 'device', kind: 'sensor', cats: ['sensor'], label: 'Gerät / Schalter', w: 0.15, d: 0.15, h: 0.15, z: 0.3, color: '#bb9af7', show: 'dot' },
];

export const catalogEntry = (type) => CATALOG.find((c) => c.type === type) || CATALOG.find((c) => c.type === 'box');

// Welche Entitäten passen zu welcher Objektart (für die Auswahl im Editor)
export const ENTITY_DOMAINS = {
  furniture: ['media_player', 'remote', 'switch', 'light', 'climate', 'fan', 'vacuum', 'cover', 'sensor', 'binary_sensor'],
  light: ['light', 'switch', 'input_boolean'],
  window: ['binary_sensor', 'cover', 'input_boolean'],
  door: ['binary_sensor', 'lock', 'cover', 'input_boolean'],
  sensor: ['binary_sensor', 'sensor', 'switch', 'climate', 'fan', 'input_boolean', 'device_tracker', 'person'],
  room: ['binary_sensor', 'input_boolean'],
  cover: ['cover'],
};

/** Türtypen, die in 3D sichtbar sind. Innentüren und Durchgänge sind nur eine Öffnung in der Wand. */
export const VISIBLE_DOORS = new Set(['front_door', 'patio_door']);

// ---------------------------------------------------------------------------
// Fabriken
// ---------------------------------------------------------------------------

export function newFloor(name = 'Erdgeschoss', elevation = 0) {
  return {
    id: uid('floor'),
    name,
    elevation,
    wall_height: 2.5,
    wall_thickness: 0.12,
    rooms: [],
    items: [],
    background: null,
  };
}

export function newPlan(name = 'Wohnung') {
  return {
    id: uid('plan'),
    name,
    schema: 1,
    floors: [newFloor()],
    settings: { grid: 0.1, theme: 'neon', colored_floors: false, outlines: 'subtle' },
  };
}

/** Raumarten. Außenbereiche bekommen keine Wände (Balkon: Geländer an den freien Kanten). */
export const ROOM_KINDS = [
  { id: 'room', label: 'Raum' },
  { id: 'terrace', label: 'Terrasse', outdoor: true, floor: '#a07850' },
  { id: 'balcony', label: 'Balkon', outdoor: true, floor: '#8a90a2', railing: true },
  { id: 'garden', label: 'Garten / Rasen', outdoor: true, floor: '#5f8f4e' },
];
export const roomKind = (room) => ROOM_KINDS.find((k) => k.id === room?.kind) || ROOM_KINDS[0];
export const isOutdoor = (room) => !!roomKind(room).outdoor;

export function newRoom(points, name = 'Raum', color = null) {
  return {
    id: uid('room'),
    name,
    points,
    color: color || PALETTE[Math.floor(Math.random() * 8)].value,
    area_id: null,
    presence: null,
    cover: null,
    kind: 'room',
  };
}

export function newItem(type, x, y, floor) {
  const c = catalogEntry(type);
  let z = c.z ?? 0;
  if (c.z === null) z = Math.max(0, (floor?.wall_height ?? 2.5) - c.h - 0.01);
  const item = {
    id: uid('item'),
    kind: c.kind,
    type: c.type,
    name: c.label,
    x,
    y,
    w: c.w,
    d: c.d,
    h: c.h,
    z,
    rot: 0,
    color: c.color,
    entity: null,
  };
  if (c.kind === 'window') Object.assign(item, { open_style: c.type === 'window_tall' ? 'swing' : 'tilt', hinge: 'left', invert: false, cover: null });
  if (c.kind === 'door') Object.assign(item, { hinge: 'left', invert: false });
  if (c.kind === 'light') item.glow = '#ffd9a0';
  if (c.type === 'chain') {
    // Lichterkette ums Eck: Punkte relativ zur Mitte (vor der Drehung), Standard = L-Form
    item.pts = [
      [-1, -0.5],
      [1, -0.5],
      [1, 0.5],
    ];
  }
  if (c.tilt !== undefined) item.tilt = c.tilt;
  if (c.kind === 'sensor') item.show = c.show || 'dot';
  return item;
}

// Stellt sicher, dass ältere oder unvollständige Pläne alle Felder haben
export function normalizePlan(plan) {
  const p = plan || newPlan();
  p.schema = 1;
  p.settings = { grid: 0.1, theme: 'neon', colored_floors: false, outlines: 'subtle', ...(p.settings || {}) };
  if (!Array.isArray(p.floors) || !p.floors.length) p.floors = [newFloor()];
  for (const f of p.floors) {
    f.id ||= uid('floor');
    f.name ??= 'Etage';
    f.elevation = num(f.elevation, 0);
    f.wall_height = num(f.wall_height, 2.5);
    f.wall_thickness = num(f.wall_thickness, 0.12);
    f.rooms = Array.isArray(f.rooms) ? f.rooms.filter((r) => Array.isArray(r.points) && r.points.length >= 3) : [];
    f.items = Array.isArray(f.items) ? f.items : [];
    for (const r of f.rooms) {
      r.id ||= uid('room');
      r.name ??= 'Raum';
      r.color ||= DEFAULT_ACCENT;
      if (!ROOM_KINDS.some((k) => k.id === r.kind)) r.kind = 'room';
    }
    for (const it of f.items) {
      const c = catalogEntry(it.type);
      it.id ||= uid('item');
      it.kind ||= c.kind;
      for (const k of ['x', 'y', 'w', 'd', 'h', 'z', 'rot']) it[k] = num(it[k], k === 'z' ? c.z ?? 0 : c[k] ?? 0);
      it.color ||= c.color;
      if (it.type === 'chain' && !(Array.isArray(it.pts) && it.pts.length >= 2)) it.pts = [[-it.w / 2, 0], [it.w / 2, 0]];
      if (c.tilt !== undefined) it.tilt = num(it.tilt, c.tilt);
    }
  }
  return p;
}

/** Punkte einer Lichterkette in Plan-Koordinaten. */
export function chainWorld(it) {
  const a = (it.rot * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return (it.pts || []).map(([x, y]) => [it.x + x * c - y * s, it.y + x * s + y * c]);
}

/** Lichterkette neu zentrieren (Mitte = Mitte der Punkte) und Breite/Tiefe aus den Punkten setzen. */
export function chainNormalize(it) {
  if (!it.pts?.length) return;
  const xs = it.pts.map((p) => p[0]);
  const ys = it.pts.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  it.pts = it.pts.map(([x, y]) => [round(x - cx), round(y - cy)]);
  const a = (it.rot * Math.PI) / 180;
  it.x = round(it.x + cx * Math.cos(a) - cy * Math.sin(a));
  it.y = round(it.y + cx * Math.sin(a) + cy * Math.cos(a));
  it.w = round(Math.max(0.05, Math.max(...xs) - Math.min(...xs)));
  it.d = round(Math.max(0.05, Math.max(...ys) - Math.min(...ys)));
}

/** Länge einer Lichterkette in Metern. */
export function chainLength(it) {
  let l = 0;
  const p = it.pts || [];
  for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  return l;
}

const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

// ---------------------------------------------------------------------------
// Geometrie
// ---------------------------------------------------------------------------

export function polygonArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  return a / 2;
}

export function centroid(pts) {
  const a = polygonArea(pts);
  if (Math.abs(a) < 1e-9) {
    const s = pts.reduce((acc, p) => [acc[0] + p[0], acc[1] + p[1]], [0, 0]);
    return [s[0] / pts.length, s[1] / pts.length];
  }
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    const f = x1 * y2 - x2 * y1;
    cx += (x1 + x2) * f;
    cy += (y1 + y2) * f;
  }
  return [cx / (6 * a), cy / (6 * a)];
}

export function pointInPolygon([x, y], pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function roomAt(floor, pt) {
  // kleinster Raum gewinnt, falls Räume sich überlappen
  let best = null;
  let bestArea = Infinity;
  for (const r of floor.rooms) {
    if (pointInPolygon(pt, r.points)) {
      const a = Math.abs(polygonArea(r.points));
      if (a < bestArea) {
        best = r;
        bestArea = a;
      }
    }
  }
  return best;
}

export function projectToSegment(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy || 1e-12;
  let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const q = [a[0] + t * dx, a[1] + t * dy];
  return { point: q, t, dist: Math.hypot(p[0] - q[0], p[1] - q[1]), angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

/**
 * Leitet die Wände aus den Raumkanten ab. Kollineare, überlappende Kanten
 * benachbarter Räume werden zu einer Wand zusammengeführt (kein Z-Fighting).
 */
// Kanten der Räume nach Geraden gruppiert (kanonische Richtung + Abstand vom Ursprung)
function edgeLines(rooms) {
  const lines = new Map();
  for (const room of rooms) {
    const pts = room.points;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      let dx = b[0] - a[0];
      let dy = b[1] - a[1];
      const len = Math.hypot(dx, dy);
      if (len < 0.02) continue;
      dx /= len;
      dy /= len;
      // kanonische Richtung (Winkel in [0, π))
      if (dy < -1e-9 || (Math.abs(dy) < 1e-9 && dx < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const offset = dx * a[1] - dy * a[0];
      const key = `${Math.round(Math.atan2(dy, dx) * 1000)}|${Math.round(offset * 100)}`;
      const t1 = a[0] * dx + a[1] * dy;
      const t2 = b[0] * dx + b[1] * dy;
      if (!lines.has(key)) lines.set(key, { dir: [dx, dy], offset, spans: [] });
      lines.get(key).spans.push([Math.min(t1, t2), Math.max(t1, t2)]);
    }
  }
  return lines;
}

function mergeSpans(spans) {
  const sorted = [...spans].sort((s1, s2) => s1[0] - s2[0]);
  const merged = [];
  for (const s of sorted) {
    const last = merged[merged.length - 1];
    if (last && s[0] <= last[1] + 0.01) last[1] = Math.max(last[1], s[1]);
    else merged.push([...s]);
  }
  return merged;
}

const spanToSegment = (dir, offset, [t1, t2]) => {
  const n = [-dir[1], dir[0]];
  return {
    a: [t1 * dir[0] + offset * n[0], t1 * dir[1] + offset * n[1]],
    b: [t2 * dir[0] + offset * n[0], t2 * dir[1] + offset * n[1]],
    dir,
  };
};

/** Wände aus den Kanten der Innenräume (Außenbereiche wie Terrasse/Balkon/Garten haben keine Wände). */
export function deriveWalls(floor) {
  const lines = edgeLines(floor.rooms.filter((r) => !isOutdoor(r)));
  const walls = [];
  for (const { dir, offset, spans } of lines.values()) {
    for (const span of mergeSpans(spans)) walls.push(spanToSegment(dir, offset, span));
  }
  return walls;
}

/**
 * Geländer der Balkone: deren Kanten ohne die Stücke, an denen eine Hauswand verläuft.
 * Mit Toleranz: der Balkon darf an der Wandmitte oder an der Außenseite der Wand gezeichnet sein
 * (parallel, Abstand bis halbe Wandstärke + 30 cm). Enden, die auf eine Wand treffen, werden
 * bis zur Wandoberfläche gekürzt.
 */
export function deriveRailings(floor) {
  const balconies = floor.rooms.filter((r) => roomKind(r).railing);
  if (!balconies.length) return [];
  const walls = deriveWalls(floor);
  const half = (floor.wall_thickness || 0.12) / 2;
  const tol = half + 0.3;
  const res = [];
  for (const { dir, offset, spans } of edgeLines(balconies).values()) {
    for (const span of mergeSpans(spans)) {
      const seg = spanToSegment(dir, offset, span);
      const len = span[1] - span[0];
      // abgedeckte Bereiche (0..len) durch parallele Wände in der Nähe
      const cover = [];
      for (const w of walls) {
        const cross = Math.abs(dir[0] * w.dir[1] - dir[1] * w.dir[0]);
        if (cross > 0.05) continue;
        // seitlicher Abstand der Wand zur Geländerlinie
        const n = [-dir[1], dir[0]];
        const dist = Math.abs((w.a[0] - seg.a[0]) * n[0] + (w.a[1] - seg.a[1]) * n[1]);
        if (dist > tol) continue;
        const t1 = (w.a[0] - seg.a[0]) * dir[0] + (w.a[1] - seg.a[1]) * dir[1];
        const t2 = (w.b[0] - seg.a[0]) * dir[0] + (w.b[1] - seg.a[1]) * dir[1];
        const lo = Math.max(0, Math.min(t1, t2) - 0.02);
        const hi = Math.min(len, Math.max(t1, t2) + 0.02);
        if (hi > lo) cover.push([lo, hi]);
      }
      let cur = 0;
      const free = [];
      for (const [c1, c2] of mergeSpans(cover)) {
        if (c1 > cur + 0.05) free.push([cur, c1]);
        cur = Math.max(cur, c2);
      }
      if (len > cur + 0.05) free.push([cur, len]);
      for (let [f1, f2] of free) {
        // Enden, die in einer (quer stehenden) Wand stecken, bis zur Wandoberfläche kürzen
        const at = (t) => [seg.a[0] + dir[0] * t, seg.a[1] + dir[1] * t];
        const trim = (p) => {
          let d = Infinity;
          for (const w of walls) d = Math.min(d, projectToSegment(p, w.a, w.b).dist);
          return d < half ? half - d : 0;
        };
        f1 += trim(at(f1));
        f2 -= trim(at(f2));
        if (f2 - f1 > 0.05) res.push({ a: at(f1), b: at(f2), dir });
      }
    }
  }
  return res;
}

/** Öffnungen (Fenster/Türen), die in einer Wand sitzen, als Intervalle entlang der Wand. */
export function openingsOnWall(wall, items, thickness) {
  const res = [];
  const len = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
  const wallAngle = Math.atan2(wall.dir[1], wall.dir[0]);
  for (const it of items) {
    if (it.kind !== 'window' && it.kind !== 'door') continue;
    const pr = projectToSegment([it.x, it.y], wall.a, wall.b);
    if (pr.dist > Math.max(thickness, 0.08) + 0.02) continue;
    const ang = (it.rot * Math.PI) / 180;
    if (Math.abs(Math.sin(ang - wallAngle)) > 0.25) continue;
    const t = pr.t * len;
    const s = Math.max(0, t - it.w / 2);
    const e = Math.min(len, t + it.w / 2);
    if (e - s < 0.05) continue;
    res.push({ s, e, z0: it.z, z1: it.z + it.h, item: it });
  }
  return res.sort((o1, o2) => o1.s - o2.s);
}

/** Räume, an deren Rand ein Fenster bzw. eine Tür sitzt. */
export function roomsOfOpening(floor, it) {
  const tol = Math.max(floor.wall_thickness ?? 0.12, 0.08) + 0.02;
  return floor.rooms.filter((r) =>
    r.points.some((a, i) => projectToSegment([it.x, it.y], a, r.points[(i + 1) % r.points.length]).dist <= tol),
  );
}

/** Rollo eines Fensters: eigenes Rollo oder das Rollo eines angrenzenden Raums. */
export function windowCover(floor, it) {
  if (it.kind !== 'window') return null;
  if (it.cover) return it.cover;
  return roomsOfOpening(floor, it).find((r) => r.cover)?.cover || null;
}

/** Nächste Wandkante zu einem Punkt (für das Einrasten von Fenstern und Türen). */
export function nearestWall(floor, pt, maxDist = 0.4) {
  let best = null;
  for (const w of deriveWalls(floor)) {
    const pr = projectToSegment(pt, w.a, w.b);
    if (pr.dist <= maxDist && (!best || pr.dist < best.dist)) best = { ...pr, wall: w };
  }
  return best;
}

export function floorBounds(floor) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const add = (x, y) => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };
  for (const r of floor.rooms) for (const [x, y] of r.points) add(x, y);
  for (const it of floor.items) {
    const rr = Math.hypot(it.w, it.d) / 2;
    add(it.x - rr, it.y - rr);
    add(it.x + rr, it.y + rr);
  }
  if (floor.background?.url && floor.background.width && floor.background.scale) {
    const bg = floor.background;
    add(bg.x || 0, bg.y || 0);
    add((bg.x || 0) + bg.width / bg.scale, (bg.y || 0) + bg.height / bg.scale);
  }
  if (!Number.isFinite(minX)) return { minX: 0, minY: 0, maxX: 8, maxY: 6 };
  return { minX, minY, maxX, maxY };
}

/**
 * Ausschnitt fürs Einpassen der Ansicht: Räume plus Objekte in deren Nähe.
 * Ausreißer (Objekte weit außerhalb, große Lagepläne als Hintergrund) bleiben außen vor.
 */
export function viewBounds(floor) {
  if (!floor.rooms.length) return floorBounds(floor);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of floor.rooms) {
    for (const [x, y] of r.points) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  const m = 1.5;
  for (const it of floor.items) {
    if (it.x < minX - m || it.x > maxX + m || it.y < minY - m || it.y > maxY + m) continue;
    const rr = Math.hypot(it.w, it.d) / 2;
    minX = Math.min(minX, it.x - rr);
    minY = Math.min(minY, it.y - rr);
    maxX = Math.max(maxX, it.x + rr);
    maxY = Math.max(maxY, it.y + rr);
  }
  return { minX, minY, maxX, maxY };
}

/** Eckpunkte eines gedrehten Objekts (für Auswahl und Darstellung). */
export function itemCorners(it) {
  const a = (it.rot * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const hw = it.w / 2;
  const hd = it.d / 2;
  return [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([x, y]) => [it.x + x * c - y * s, it.y + x * s + y * c]);
}

export const snap = (v, step) => (step > 0 ? Math.round(v / step) * step : v);
export const round = (v, d = 3) => Math.round(v * 10 ** d) / 10 ** d;
