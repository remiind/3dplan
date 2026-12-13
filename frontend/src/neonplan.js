// Import von NeonPlan-3D-Plänen (Export-Datei, Vollbackup oder .storage-Datei) nach 3DPlan.
//
// NeonPlan nutzt dasselbe Koordinatensystem wie 3DPlan: Meter, Plan-x nach rechts, Plan-z (bei uns y)
// nach unten, Drehung in Grad mit lokaler x-Achse (cos, sin) und Möbelfront bei +z.
import { PALETTE, catalogEntry, centroid, clone, newFloor, newItem, newPlan, normalizePlan, round, uid } from './model.js';
import { domainOf } from './ha.js';

/**
 * Erkennt das Dateiformat und liefert alle enthaltenen Gebäude.
 * @returns {{ buildings: {name:string, building:object}[], images: Record<string,string> }}
 */
export function readNeonPlanFile(data) {
  if (!data || typeof data !== 'object') throw new Error('Keine gültige JSON-Datei.');
  const images = data.images && typeof data.images === 'object' ? data.images : {};
  const isBuilding = (b) => b && Array.isArray(b.floors) && (b.version === 1 || b.settings);
  // Vollbackup (neonplan3d-backup, Version 1 oder 2)
  if (data.format === 'neonplan3d-backup' && isBuilding(data.building)) {
    const list = [{ name: data.main?.name || 'NeonPlan', building: data.building }];
    for (const p of data.plans || []) if (isBuilding(p.building)) list.push({ name: p.name || 'NeonPlan', building: p.building });
    return { buildings: list, images };
  }
  // Export einer Vorlage / eines Plans
  if (data.format === 'neonplan3d' && isBuilding(data.building)) return { buildings: [{ name: 'NeonPlan', building: data.building }], images };
  // Rohdatei aus /config/.storage (neonplan3d.building oder neonplan3d.building.<id>)
  if (typeof data.key === 'string' && data.key.startsWith('neonplan3d') && isBuilding(data.data)) {
    return { buildings: [{ name: 'NeonPlan', building: data.data }], images };
  }
  if (isBuilding(data)) return { buildings: [{ name: 'NeonPlan', building: data }], images };
  throw new Error('Das ist keine NeonPlan-3D-Datei (erwartet: Export, Vollbackup oder .storage/neonplan3d.building).');
}

// NeonPlan-Möbeltyp -> [3DPlan-Typ, Höhe über Boden (null = an die Decke)]
const TYPE_MAP = {
  lamp_ceiling: ['ceiling', null],
  lamp_panel: ['ceiling', null],
  lamp_fan: ['ceiling', null],
  lamp_downlight: ['spot', null],
  lamp_spot: ['spot', null],
  lamp_pendant: ['pendant', 1.6],
  lamp_floor: ['floor_lamp', 0],
  lamp_uplight: ['floor_lamp', 0],
  lamp_table: ['table_lamp', 0.75],
  lamp_wall: ['bulb', 1.8],
  led_strip: ['strip', 0.05],
  lamp_bollard: ['bulb', 0],
  lamp_garden: ['bulb', 0],
  sofa: ['sofa', 0],
  sofa_l: ['sofa_l_left', 0],
  sofa_u: ['sofa_l_left', 0],
  armchair: ['armchair', 0],
  stool: ['box', 0],
  coffee_table: ['coffee_table', 0],
  tv_board: ['sideboard', 0],
  tv_wall: ['tv', 1.0],
  sideboard: ['sideboard', 0],
  nightstand: ['nightstand', 0],
  dresser: ['dresser', 0],
  shelf: ['shelf', 0],
  plant: ['plant', 0],
  rug: ['rug', 0],
  table: ['table', 0],
  table_round: ['round_table', 0],
  chair: ['chair', 0],
  bar_stool: ['chair', 0],
  office_chair: ['office_chair', 0],
  bench: ['box', 0],
  corner_bench: ['box', 0],
  kitchen: ['kitchen', 0],
  island: ['kitchen', 0],
  worktop: ['kitchen', 0],
  sink: ['kitchen', 0],
  stove: ['kitchen', 0],
  dishwasher: ['kitchen', 0],
  kitchen_wall: ['kitchen_wall', 1.45],
  kitchen_tall: ['wardrobe', 0],
  fridge: ['fridge', 0],
  fridge_smart: ['fridge', 0],
  bed: ['bed', 0],
  bunk_bed: ['bed', 0],
  wardrobe: ['wardrobe', 0],
  tall_cabinet: ['wardrobe', 0],
  coat_rack: ['wardrobe', 0],
  bathtub: ['bathtub', 0],
  shower: ['shower', 0],
  wc: ['toilet', 0],
  washbasin: ['sink', 0],
  desk: ['desk', 0],
  washer: ['washer', 0],
  dryer: ['washer', 0],
  monitor: ['monitor', 0.75],
  mirror: ['wall_mirror', 0.9],
  aquarium: ['aquarium', 0],
  side_table: ['side_table', 0],
  picture: ['picture', 1.3],
  radiator: ['radiator', 0.12],
  towel_radiator: ['towel_radiator', 0.2],
  piano: ['piano', 0],
  solar_panel: ['solar', 0],
  pv_panel: ['solar', 0],
};

const LIGHTISH = new Set(['light']);
const noEntity = (e) => (typeof e === 'string' && e && e !== 'none' ? e : null);

/**
 * Wandelt ein NeonPlan-Gebäude in einen 3DPlan-Plan um.
 * @param {object} b NeonPlan-Building
 * @param {{name?:string, hass?:object, backgrounds?:Record<string,{url:string,width:number,height:number}>}} opts
 */
export function convertNeonPlan(b, { name = 'NeonPlan', hass = null, backgrounds = {} } = {}) {
  const plan = newPlan(name);
  plan.floors = [];
  const settings = b.settings || {};
  const thickness = num(settings.wall_interior, 0.12);
  const stats = { rooms: 0, items: 0, openings: 0, skipped: [] };

  for (const nf of b.floors || []) {
    const floor = newFloor(nf.name || 'Etage', num(nf.elevation, 0));
    floor.wall_height = num(nf.height, 2.5);
    floor.wall_thickness = thickness;

    // Räume
    const rooms = new Map();
    (nf.rooms || []).forEach((r, i) => {
      if (!Array.isArray(r.points) || r.points.length < 3) return;
      const room = {
        id: safeId(r.id, 'room'),
        name: r.name || `Raum ${i + 1}`,
        points: r.points.map(([x, z]) => [round(num(x, 0)), round(num(z, 0))]),
        color: PALETTE[i % 8].value,
        area_id: r.area_id || null,
        presence: null,
        kind: 'room',
      };
      rooms.set(r.id, room);
      floor.rooms.push(room);
      stats.rooms++;
    });

    // Außenbereiche: Terrasse, Balkon und Rasen werden zu Räumen ohne Wände (nicht in `rooms`, damit
    // Türen zur Terrasse weiter als Außentüren zählen); Wege, Beete, Zäune usw. gibt es (noch) nicht
    const OUTDOOR_KIND = { terrace: 'terrace', balcony: 'balcony', lawn: 'garden' };
    const OUTDOOR_NAME = { terrace: 'Terrasse', balcony: 'Balkon', garden: 'Garten' };
    for (const o of nf.outdoor || []) {
      const kind = OUTDOOR_KIND[o.type];
      if (!kind) {
        stats.skipped.push(`Außenbereich (${o.type})`);
        continue;
      }
      if (!Array.isArray(o.points) || o.points.length < 3) continue;
      floor.rooms.push({
        id: safeId(o.id, 'room'),
        name: o.name || OUTDOOR_NAME[kind],
        points: o.points.map(([x, z]) => [round(num(x, 0)), round(num(z, 0))]),
        color: kind === 'garden' ? '#9ece6a' : kind === 'terrace' ? '#e0af68' : '#7dcfff',
        area_id: o.area_id || null,
        presence: null,
        cover: null,
        kind,
      });
      stats.rooms++;
    }

    // Fenster, Türen, Garagentore: sitzen auf einer Raumkante (edge) im Abstand offset (Mitte) vom Kantenanfang
    for (const o of nf.openings || []) {
      const room = rooms.get(o.room_id);
      if (!room || o.wall) {
        stats.skipped.push(o.wall ? 'Öffnung in freistehender Wand' : 'Öffnung ohne Raum');
        continue;
      }
      const n = room.points.length;
      const a = room.points[((o.edge % n) + n) % n];
      const bb = room.points[(o.edge + 1) % n];
      const len = Math.hypot(bb[0] - a[0], bb[1] - a[1]) || 1;
      const dir = [(bb[0] - a[0]) / len, (bb[1] - a[1]) / len];
      const off = Math.max(0, Math.min(len, num(o.offset, len / 2)));
      const cx = a[0] + dir[0] * off;
      const cy = a[1] + dir[1] * off;
      const rot = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;
      const isWindow = o.type === 'window';
      const sill = num(o.sill, 0);
      // Tür in einer Außenwand (Kante gehört zu keinem anderen Raum) = Haustür, sonst Innentür
      const exterior = !floorRoomsShareEdge(nf, rooms, room, a, bb);
      // Außentür zu Terrasse oder Balkon = Terrassentür
      const toOutdoor = exterior && floor.rooms.some((r) => (r.kind === 'terrace' || r.kind === 'balcony') && floorRoomsShareEdge(nf, new Map([[r.id, r]]), room, a, bb));
      const type = isWindow ? (sill < 0.15 ? 'window_tall' : 'window') : o.type === 'garage' ? 'front_door' : toOutdoor ? 'patio_door' : exterior ? 'front_door' : 'door';
      const it = newItem(type, round(cx), round(cy), floor);
      it.rot = round(((rot % 360) + 360) % 360, 1);
      it.w = round(num(o.width, it.w));
      it.h = round(num(o.height, it.h));
      it.z = isWindow ? round(sill) : 0;
      it.d = thickness;
      it.name = isWindow ? (type === 'window_tall' ? 'Balkontür' : 'Fenster') : o.type === 'garage' ? 'Garagentor' : catalogEntry(type).label;
      it.entity = noEntity(o.contact) || noEntity(o.tilt);
      if (isWindow && noEntity(o.cover)) it.cover = noEntity(o.cover);
      else if (!it.entity) it.entity = noEntity(o.cover);
      it.hinge = o.hinge === 'right' ? 'right' : 'left';
      // Bei 3DPlan schwingt das Blatt zur lokalen +y-Seite (Normale (-sin, cos)); "in" = in den eigenen Raum
      const c = centroid(room.points);
      const normal = [-dir[1], dir[0]];
      const roomOnPlusY = (c[0] - cx) * normal[0] + (c[1] - cy) * normal[1] > 0;
      const intoRoom = isWindow ? true : o.swing !== 'out';
      it.invert = roomOnPlusY !== intoRoom;
      // NeonPlan sagt nicht, ob ein Fenster kippt oder dreht: normale Fenster kippen, Balkontüren drehen
      if (isWindow) it.open_style = type === 'window_tall' ? 'swing' : 'tilt';
      floor.items.push(it);
      stats.openings++;
    }

    // Möbel und Lampen
    for (const m of nf.furniture || []) {
      const map = TYPE_MAP[m.type];
      if (!map) {
        stats.skipped.push(m.type);
        if (!noEntity(m.entity)) continue;
      }
      const [type, zDefault] = map || ['box', 0];
      const it = newItem(type, round(num(m.x, 0)), round(num(m.z, 0)), floor);
      it.rot = round(((num(m.rotation, 0) % 360) + 360) % 360, 1);
      it.w = round(num(m.w, it.w));
      it.d = round(num(m.d, it.d));
      it.h = round(num(m.h, it.h));
      if (type === 'bed' && it.w < 1.3) it.type = 'bed_single';
      const z = typeof m.y === 'number' ? m.y : zDefault;
      it.z = round(z === null ? Math.max(0, floor.wall_height - it.h - 0.01) : z);
      it.entity = noEntity(m.entity);
      it.name = m.name || (it.entity && hass?.states?.[it.entity]?.attributes?.friendly_name) || catalogEntry(type).label;
      if (it.kind === 'light' && m.glow_color) it.glow = m.glow_color;
      floor.items.push(it);
      stats.items++;
    }

    // Geräte-Pins (Sensoren, Kameras, Schalter …)
    for (const p of nf.placements || []) {
      const eid = noEntity(p.entity_id);
      if (!eid) continue;
      const d = domainOf(eid);
      const dc = hass?.states?.[eid]?.attributes?.device_class;
      let type = 'device';
      if (d === 'binary_sensor' && ['occupancy', 'presence'].includes(dc)) type = 'presence';
      else if (d === 'binary_sensor' && dc === 'motion') type = 'motion';
      else if (d === 'sensor') type = 'climate';
      else if (LIGHTISH.has(d)) type = 'bulb';
      const it = newItem(type, round(num(p.x, 0)), round(num(p.z, 0)), floor);
      it.rot = round(num(p.rotation, 0), 1);
      if (typeof p.y === 'number') it.z = round(p.y);
      it.entity = eid;
      it.name = p.name || hass?.states?.[eid]?.attributes?.friendly_name || catalogEntry(type).label;
      floor.items.push(it);
      stats.items++;
      // ersten Präsenzsensor im Raum auch als Raum-Anwesenheit setzen
      if (type === 'presence') {
        const room = floor.rooms.find((r) => insidePoly([it.x, it.y], r.points));
        if (room && !room.presence) room.presence = eid;
      }
    }

    // Grundrissbild
    const bg = nf.background;
    if (bg?.image_id && backgrounds[bg.image_id]) {
      const img = backgrounds[bg.image_id];
      const widthM = num(bg.width, 10);
      floor.background = {
        url: img.url,
        width: img.width,
        height: img.height,
        scale: img.width / widthM,
        x: num(bg.x, 0),
        y: num(bg.z, 0),
        opacity: num(bg.opacity, 0.5),
        rotation: num(bg.rotation, 0),
        showLive: false,
      };
    }
    if ((nf.walls || []).length) stats.skipped.push(`${nf.walls.length} freistehende Wand/Wände`);
    plan.floors.push(floor);
  }
  if (!plan.floors.length) plan.floors.push(newFloor());
  plan.id = uid('plan');
  return { plan: normalizePlan(plan), stats };
}

/** Zusammenfassung der übersprungenen Dinge für die Meldung im Panel. */
export function skippedSummary(stats) {
  const counts = {};
  for (const s of stats.skipped) counts[s] = (counts[s] || 0) + 1;
  return Object.entries(counts)
    .map(([k, v]) => (v > 1 ? `${v}× ${k}` : k))
    .join(', ');
}

/** Liegt die Kante a-b (teilweise) auch auf dem Rand eines anderen Raums? */
function floorRoomsShareEdge(nf, rooms, room, a, b) {
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  for (const r of rooms.values()) {
    if (r === room) continue;
    const pts = r.points;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const q = pts[(i + 1) % pts.length];
      const dx = q[0] - p[0];
      const dy = q[1] - p[1];
      const len2 = dx * dx + dy * dy || 1e-9;
      const t = Math.max(0, Math.min(1, ((mid[0] - p[0]) * dx + (mid[1] - p[1]) * dy) / len2));
      if (Math.hypot(mid[0] - (p[0] + t * dx), mid[1] - (p[1] + t * dy)) < 0.2) return true;
    }
  }
  return false;
}

function insidePoly([x, y], pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const safeId = (id, prefix) => (typeof id === 'string' && /^[A-Za-z0-9_\-.]{1,64}$/.test(id) ? id : uid(prefix));

export { clone };
