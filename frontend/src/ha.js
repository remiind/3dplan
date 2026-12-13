// Hilfsfunktionen rund um Home Assistant: Zustände lesen, schalten, Websocket-API.

export const domainOf = (entityId) => (entityId || '').split('.')[0];

const OFF_STATES = new Set(['off', 'unavailable', 'unknown', 'standby', 'closed', 'locked', 'not_home', 'away', 'idle_off']);

export function stateObj(hass, entityId) {
  return entityId && hass?.states ? hass.states[entityId] : undefined;
}

/** "An" im weitesten Sinn: Licht an, Fenster offen, Person da, TV läuft … */
/**
 * Ob ein Leuchtteil an ist: Mediaplayer nur beim Abspielen (Echos sind sonst immer „idle“),
 * Thermostate nur beim Heizen (hvac_action), sonst wie isActive.
 */
export function glowActive(hass, entityId, strict = true) {
  const so = stateObj(hass, entityId);
  if (!so) return false;
  if (!strict) return isActive(hass, entityId);
  const d = domainOf(entityId);
  if (d === 'media_player') return so.state === 'playing';
  if (d === 'climate') {
    const a = so.attributes?.hvac_action;
    return a ? a === 'heating' : so.state === 'heat';
  }
  return isActive(hass, entityId);
}

export function isActive(hass, entityId) {
  const so = stateObj(hass, entityId);
  if (!so) return false;
  const d = domainOf(entityId);
  const s = so.state;
  switch (d) {
    case 'media_player':
      return !['off', 'standby', 'unavailable', 'unknown'].includes(s);
    case 'cover':
      return s === 'open' || s === 'opening' || (so.attributes?.current_position ?? 0) > 0;
    case 'lock':
      return s === 'unlocked' || s === 'open' || s === 'opening';
    case 'person':
    case 'device_tracker':
      return s === 'home';
    case 'climate':
      return s !== 'off' && s !== 'unavailable';
    case 'vacuum':
      return s === 'cleaning' || s === 'returning';
    case 'sensor':
      return !OFF_STATES.has(s);
    default:
      return s === 'on' || s === 'open';
  }
}

/** Wie weit ein Rollo geschlossen ist: 0 = offen, 1 = ganz unten. */
export function coverClosed(hass, entityId) {
  const so = stateObj(hass, entityId);
  if (!so) return 0;
  const pos = so.attributes?.current_position;
  if (typeof pos === 'number') return Math.max(0, Math.min(1, 1 - pos / 100));
  if (so.state === 'closed' || so.state === 'closing') return 1;
  return 0;
}

export const isUnavailable = (hass, entityId) => {
  const so = stateObj(hass, entityId);
  return !!entityId && (!so || so.state === 'unavailable');
};

export function friendlyName(hass, entityId) {
  const so = stateObj(hass, entityId);
  return so?.attributes?.friendly_name || entityId || '';
}

export function formatState(hass, entityId) {
  const so = stateObj(hass, entityId);
  if (!so) return '–';
  if (hass.formatEntityState) {
    try {
      return hass.formatEntityState(so);
    } catch (e) {
      /* ältere HA-Versionen */
    }
  }
  const unit = so.attributes?.unit_of_measurement;
  return unit ? `${so.state} ${unit}` : so.state;
}

// ---------------------------------------------------------------------------
// Lichtfarbe
// ---------------------------------------------------------------------------

function hsToRgb(h, s) {
  s /= 100;
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return 1 - s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)];
}

function kelvinToRgb(k) {
  const t = k / 100;
  let r;
  let g;
  let b;
  if (t <= 66) {
    r = 255;
    g = 99.47 * Math.log(t) - 161.12;
    b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  } else {
    r = 329.7 * (t - 60) ** -0.1332;
    g = 288.12 * (t - 60) ** -0.0755;
    b = 255;
  }
  const c = (v) => Math.max(0, Math.min(255, v)) / 255;
  return [c(r), c(g), c(b)];
}

export function hexToRgb(hex) {
  const h = (hex || '#ffffff').replace('#', '');
  const v = h.length === 3 ? h.split('').map((x) => x + x).join('') : h.padEnd(6, '0');
  return [parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255];
}

export const rgbToCss = ([r, g, b], a = 1) =>
  `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},${a})`;

/**
 * Farbe und Helligkeit eines Lichts. Liefert {on, rgb:[0..1], level:0..1}.
 * fallback = Farbe, wenn die Entität keine Farbe kennt (z. B. Schaltsteckdose).
 */
export function lightInfo(hass, entityId, fallback = '#ffd9a0') {
  const so = stateObj(hass, entityId);
  if (!so) return { on: false, rgb: hexToRgb(fallback), level: 0 };
  const on = isActive(hass, entityId);
  const a = so.attributes || {};
  let rgb = null;
  if (Array.isArray(a.rgb_color)) rgb = a.rgb_color.map((v) => v / 255);
  else if (Array.isArray(a.hs_color)) rgb = hsToRgb(a.hs_color[0], a.hs_color[1]);
  else if (a.color_temp_kelvin) rgb = kelvinToRgb(a.color_temp_kelvin);
  else if (a.color_temp) rgb = kelvinToRgb(1e6 / a.color_temp);
  if (!rgb) rgb = hexToRgb(fallback);
  const level = on ? (typeof a.brightness === 'number' ? Math.max(0.08, a.brightness / 255) : 1) : 0;
  return { on, rgb, level };
}

// ---------------------------------------------------------------------------
// Aktionen
// ---------------------------------------------------------------------------

const TOGGLE_DOMAINS = new Set(['light', 'switch', 'fan', 'input_boolean', 'media_player', 'remote', 'cover', 'automation', 'siren', 'humidifier']);

export function canToggle(entityId) {
  return TOGGLE_DOMAINS.has(domainOf(entityId)) || ['scene', 'script', 'button', 'input_button'].includes(domainOf(entityId));
}

export async function activate(hass, entityId) {
  const d = domainOf(entityId);
  if (d === 'scene' || d === 'script') return hass.callService(d, 'turn_on', { entity_id: entityId });
  if (d === 'button' || d === 'input_button') return hass.callService(d, 'press', { entity_id: entityId });
  if (d === 'lock') {
    return hass.callService('lock', isActive(hass, entityId) ? 'lock' : 'unlock', { entity_id: entityId });
  }
  return hass.callService('homeassistant', 'toggle', { entity_id: entityId });
}

export function moreInfo(el, entityId) {
  el.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
}

// ---------------------------------------------------------------------------
// Bereiche
// ---------------------------------------------------------------------------

export function areaOfEntity(hass, entityId) {
  const ent = hass?.entities?.[entityId];
  if (!ent) return null;
  if (ent.area_id) return ent.area_id;
  if (ent.device_id) return hass.devices?.[ent.device_id]?.area_id || null;
  return null;
}

export function entitiesInArea(hass, areaId, domains) {
  if (!hass?.states || !areaId) return [];
  return Object.keys(hass.states).filter(
    (eid) => (!domains || domains.includes(domainOf(eid))) && areaOfEntity(hass, eid) === areaId && !hass.entities?.[eid]?.hidden,
  );
}

export function listAreas(hass) {
  return Object.values(hass?.areas || {}).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
}

// ---------------------------------------------------------------------------
// Websocket-API der Integration
// ---------------------------------------------------------------------------

export const api = {
  list: (hass) => hass.callWS({ type: 'plan3d/list' }),
  get: (hass, planId) => hass.callWS({ type: 'plan3d/get', plan_id: planId }).then((r) => r.plan),
  save: (hass, plan) => hass.callWS({ type: 'plan3d/save', plan }).then((r) => r.plan),
  remove: (hass, planId) => hass.callWS({ type: 'plan3d/delete', plan_id: planId }),
  upload: (hass, filename, data) => hass.callWS({ type: 'plan3d/upload', filename, data }).then((r) => r.url),
  subscribe: (hass, cb) => hass.connection.subscribeMessage(cb, { type: 'plan3d/subscribe' }),
};
