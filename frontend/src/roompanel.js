// Raum-Steuerung: geht beim Antippen eines Raums auf und zeigt alles, was im Raum steckt –
// Klima-Werte, Lampen (mit Helligkeit), Rollos, Klima, Medien, Schalter, Fenster/Türen, Sensoren.
import { LitElement, html, css, nothing } from 'lit';
import { controlStyles } from './theme.js';
import { icon } from './icons.js';
import { pointInPolygon, roomKind, roomsOfOpening } from './model.js';
import { domainOf, entitiesInArea, formatState, friendlyName, isActive, isUnavailable, lightInfo, moreInfo, rgbToCss } from './ha.js';

const AREA_DOMAINS = ['light', 'switch', 'cover', 'climate', 'media_player', 'fan', 'sensor', 'binary_sensor', 'input_boolean', 'lock', 'humidifier', 'vacuum'];
const OPENING_CLASSES = new Set(['door', 'window', 'opening', 'garage_door']);
const PRESENCE_CLASSES = new Set(['motion', 'occupancy', 'presence']);
const STAT = {
  temperature: { label: 'Temperatur', digits: 1 },
  humidity: { label: 'Luftfeuchte', digits: 0 },
  carbon_dioxide: { label: 'CO₂', digits: 0 },
  illuminance: { label: 'Helligkeit', digits: 0 },
};

/** Alle Entitäten eines Raums: Objekte im Raum, Fenster/Türen am Rand, Raum-Felder und der HA-Bereich. */
export function roomEntities(hass, floor, room) {
  const ids = new Set();
  const add = (id) => id && hass?.states?.[id] && ids.add(id);
  for (const it of floor.items) {
    const inside = pointInPolygon([it.x, it.y], room.points);
    const onEdge = (it.kind === 'window' || it.kind === 'door') && roomsOfOpening(floor, it).some((r) => r.id === room.id);
    if (!inside && !onEdge) continue;
    add(it.entity);
    add(it.cover);
  }
  add(room.presence);
  add(room.cover);
  if (room.area_id) {
    for (const id of entitiesInArea(hass, room.area_id, AREA_DOMAINS)) {
      const reg = hass.entities?.[id];
      if (reg?.entity_category) continue; // Diagnose/Konfiguration nicht anzeigen
      add(id);
    }
  }
  return [...ids];
}

export class RoomPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    floor: { attribute: false },
    room: { attribute: false },
    overlay: { type: Boolean, reflect: true },
  };

  static styles = [
    controlStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 0;
        background: var(--p3d-panel);
        color: var(--p3d-text);
        font-family: var(--p3d-font, system-ui, sans-serif);
        font-size: 13.5px;
        animation: slide 0.22s ease-out;
      }
      :host([overlay]) {
        border-radius: 14px;
        border: 1px solid var(--p3d-border);
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
        background: color-mix(in srgb, var(--p3d-panel) 94%, transparent);
        backdrop-filter: blur(12px);
        overflow: hidden;
      }
      @keyframes slide {
        from {
          transform: translateX(24px);
          opacity: 0;
        }
      }
      .head {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 14px 12px;
        border-bottom: 1px solid var(--p3d-border);
      }
      .head .sw {
        width: 12px;
        height: 12px;
        border-radius: 4px;
        flex: none;
      }
      .head .t {
        flex: 1;
        min-width: 0;
      }
      .head b {
        display: block;
        font-size: 16px;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .head small {
        display: block;
        color: var(--p3d-muted);
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .x {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        border: 0;
        background: none;
        color: var(--p3d-muted);
        display: grid;
        place-items: center;
      }
      .x:hover {
        background: var(--p3d-panel-2);
        color: var(--p3d-text);
      }
      .body {
        overflow: auto;
        flex: 1;
        padding: 12px 14px 18px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 9px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 650;
        background: var(--p3d-panel-2);
        color: var(--p3d-muted);
      }
      .badge.on {
        background: color-mix(in srgb, #45d3c5 20%, transparent);
        color: #45d3c5;
      }
      .badge.open {
        background: var(--p3d-warn-bg);
        color: var(--p3d-warn);
      }
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
        gap: 8px;
      }
      .stat {
        background: var(--p3d-panel-2);
        border-radius: 11px;
        padding: 9px 11px;
        display: flex;
        flex-direction: column;
        cursor: pointer;
      }
      .stat b {
        font-size: 20px;
        letter-spacing: -0.02em;
        line-height: 1.15;
        white-space: nowrap;
      }
      .stat b small {
        font-size: 12px;
        font-weight: 600;
        color: var(--p3d-muted);
        margin-left: 2px;
      }
      .stat span {
        font-size: 11.5px;
        color: var(--p3d-muted);
      }
      h5 {
        margin: 0 0 6px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: var(--p3d-muted);
        display: flex;
        justify-content: space-between;
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .row {
        background: var(--p3d-panel-2);
        border-radius: 11px;
        padding: 9px 11px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .ic {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        display: grid;
        place-items: center;
        flex: none;
        background: var(--p3d-panel);
        color: var(--p3d-muted);
        border: 0;
        transition: background 0.15s, color 0.15s, box-shadow 0.15s;
      }
      .ic.on {
        color: #13141c;
      }
      .nm {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        cursor: pointer;
      }
      .nm b {
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .nm small {
        color: var(--p3d-muted);
        font-size: 12px;
      }
      .val {
        font-weight: 650;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      /* Kippschalter */
      .sw2 {
        position: relative;
        width: 42px;
        height: 24px;
        flex: none;
        border-radius: 99px;
        border: 0;
        background: var(--p3d-border);
        transition: background 0.15s;
        padding: 0;
      }
      .sw2::after {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        transition: transform 0.15s;
      }
      .sw2.on {
        background: var(--p3d-accent);
      }
      .sw2.on::after {
        transform: translateX(18px);
      }
      input[type='range'] {
        margin: 0;
        height: 18px;
      }
      .btns {
        display: flex;
        gap: 4px;
      }
      .mini {
        width: 32px;
        height: 30px;
        border-radius: 8px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel);
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 14px;
      }
      .mini:hover {
        border-color: var(--p3d-accent);
        color: var(--p3d-accent);
      }
      .grid2x {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .chipx {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        background: var(--p3d-panel-2);
        border-radius: 10px;
        padding: 8px 10px;
        cursor: pointer;
        min-width: 0;
      }
      .chipx span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 12.5px;
      }
      .empty {
        color: var(--p3d-muted);
        line-height: 1.5;
        padding: 10px 2px;
      }
      .unav {
        opacity: 0.5;
      }
    `,
  ];

  // nur neu zeichnen, wenn sich eine Entität des Raums ändert
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has('hass') && this._ids) {
      const old = changed.get('hass');
      if (!old) return true;
      return this._ids.some((id) => old.states?.[id] !== this.hass?.states?.[id]);
    }
    return true;
  }

  render() {
    const { hass, room, floor } = this;
    if (!room || !floor) return nothing;
    const ids = hass ? roomEntities(hass, floor, room) : [];
    this._ids = ids;
    const st = (id) => hass.states[id];
    const dc = (id) => st(id)?.attributes?.device_class;
    const groups = { light: [], cover: [], climate: [], media: [], toggle: [], openings: [], sensors: [] };
    const stats = {};
    for (const id of ids) {
      const d = domainOf(id);
      if (d === 'light') groups.light.push(id);
      else if (d === 'cover') groups.cover.push(id);
      else if (d === 'climate') groups.climate.push(id);
      else if (d === 'media_player') groups.media.push(id);
      else if (['switch', 'fan', 'input_boolean', 'lock', 'humidifier', 'vacuum', 'remote'].includes(d)) groups.toggle.push(id);
      else if (d === 'binary_sensor' && OPENING_CLASSES.has(dc(id))) groups.openings.push(id);
      else if (d === 'sensor' && STAT[dc(id)] && !stats[dc(id)]) stats[dc(id)] = id;
      else if (d === 'sensor' || d === 'binary_sensor') groups.sensors.push(id);
    }
    // Temperatur notfalls vom Thermostat
    const climateTemp = groups.climate.map((id) => st(id)?.attributes?.current_temperature).find((v) => typeof v === 'number');
    const presence = room.presence && st(room.presence) ? isActive(hass, room.presence) : null;
    const lightsOn = groups.light.filter((id) => st(id)?.state === 'on').length;
    const kind = roomKind(room);
    return html`
      <div class="head">
        <span class="sw" style="background:${room.color}"></span>
        <div class="t">
          <b>${room.name}</b>
          <small>${kind.id !== 'room' ? `${kind.label} · ` : ''}${ids.length} Geräte${groups.light.length ? ` · ${lightsOn}/${groups.light.length} Lampen an` : ''}</small>
        </div>
        ${presence !== null ? html`<span class="badge ${presence ? 'on' : ''}">${presence ? 'Anwesend' : 'Frei'}</span>` : nothing}
        <button class="x" title="Schließen" @click=${() => this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }))}>${icon('close', 18)}</button>
      </div>
      <div class="body">
        ${this._stats(stats, climateTemp)}
        ${groups.light.length
          ? html`<div>
              <h5>Licht <span>${lightsOn ? html`<a @click=${() => this._call('light', 'turn_off', groups.light)} style="cursor:pointer">alle aus</a>` : html`<a @click=${() => this._call('light', 'turn_on', groups.light)} style="cursor:pointer">alle an</a>`}</span></h5>
              <div class="rows">${groups.light.map((id) => this._light(id))}</div>
            </div>`
          : nothing}
        ${groups.cover.length ? html`<div><h5>Rollos</h5><div class="rows">${groups.cover.map((id) => this._cover(id))}</div></div>` : nothing}
        ${groups.climate.length ? html`<div><h5>Heizung & Klima</h5><div class="rows">${groups.climate.map((id) => this._climate(id))}</div></div>` : nothing}
        ${groups.media.length ? html`<div><h5>Medien</h5><div class="rows">${groups.media.map((id) => this._media(id))}</div></div>` : nothing}
        ${groups.toggle.length ? html`<div><h5>Geräte</h5><div class="rows">${groups.toggle.map((id) => this._toggleRow(id))}</div></div>` : nothing}
        ${groups.openings.length
          ? html`<div>
              <h5>Fenster & Türen</h5>
              <div class="grid2x">
                ${groups.openings.map(
                  (id) => html`<div class="chipx" @click=${() => moreInfo(this, id)}>
                    <span>${this._name(id)}</span><span class="badge ${isActive(hass, id) ? 'open' : ''}">${isActive(hass, id) ? 'offen' : 'zu'}</span>
                  </div>`,
                )}
              </div>
            </div>`
          : nothing}
        ${groups.sensors.length
          ? html`<div>
              <h5>Sensoren</h5>
              <div class="grid2x">
                ${groups.sensors.map(
                  (id) => html`<div class="chipx ${isUnavailable(hass, id) ? 'unav' : ''}" @click=${() => moreInfo(this, id)}>
                    <span>${this._name(id)}</span><span class="val">${this._sensorText(id)}</span>
                  </div>`,
                )}
              </div>
            </div>`
          : nothing}
        ${!ids.length
          ? html`<div class="empty">In diesem Raum ist noch nichts verknüpft. Gib dem Raum im Editor einen Home-Assistant-Bereich oder platziere Objekte mit Entitäten.</div>`
          : nothing}
      </div>
    `;
  }

  _stats(stats, climateTemp) {
    const tiles = [];
    for (const [k, meta] of Object.entries(STAT)) {
      const id = stats[k];
      let v = id ? parseFloat(this.hass.states[id].state) : NaN;
      let unit = id ? this.hass.states[id].attributes.unit_of_measurement || '' : '';
      if (k === 'temperature' && !Number.isFinite(v) && typeof climateTemp === 'number') {
        v = climateTemp;
        unit = '°C';
      }
      if (!Number.isFinite(v)) continue;
      tiles.push(html`<div class="stat" @click=${() => id && moreInfo(this, id)}>
        <b>${v.toLocaleString('de-DE', { maximumFractionDigits: meta.digits, minimumFractionDigits: meta.digits })}<small>${unit}</small></b>
        <span>${meta.label}</span>
      </div>`);
    }
    return tiles.length ? html`<div class="stats">${tiles}</div>` : nothing;
  }

  _name(id) {
    const n = friendlyName(this.hass, id);
    // Raumnamen vorn abschneiden („Wohnzimmer Decke“ → „Decke“), wenn danach noch etwas übrig bleibt
    const r = this.room?.name;
    if (r && n.toLowerCase().startsWith(r.toLowerCase() + ' ') && n.length > r.length + 2) return n.slice(r.length + 1);
    return n;
  }

  _call(domain, service, ids, data = {}) {
    this.hass.callService(domain, service, { entity_id: ids, ...data });
  }

  _light(id) {
    const so = this.hass.states[id];
    const on = so.state === 'on';
    const info = lightInfo(this.hass, id);
    const col = rgbToCss(info.rgb);
    const modes = so.attributes?.supported_color_modes || [];
    const dimmable = typeof so.attributes?.brightness === 'number' || modes.some((m) => m !== 'onoff');
    const pct = Math.round(((so.attributes?.brightness ?? 0) / 255) * 100);
    return html`<div class="row ${isUnavailable(this.hass, id) ? 'unav' : ''}">
      <div class="line">
        <button class="ic ${on ? 'on' : ''}" style=${on ? `background:${col};box-shadow:0 0 14px ${col}` : ''} @click=${() => this._call('light', 'toggle', id)}>${icon('bulb', 18)}</button>
        <div class="nm" @click=${() => moreInfo(this, id)}><b>${this._name(id)}</b><small>${on ? (dimmable ? `${pct} %` : 'an') : 'aus'}</small></div>
        <button class="sw2 ${on ? 'on' : ''}" title=${on ? 'Ausschalten' : 'Einschalten'} @click=${() => this._call('light', 'toggle', id)}></button>
      </div>
      ${on && dimmable
        ? html`<input type="range" min="1" max="100" .value=${String(pct || 100)} style="accent-color:${col}"
            @change=${(e) => this._call('light', 'turn_on', id, { brightness_pct: Number(e.target.value) })} />`
        : nothing}
    </div>`;
  }

  _cover(id) {
    const so = this.hass.states[id];
    const pos = so.attributes?.current_position;
    return html`<div class="row">
      <div class="line">
        <div class="nm" @click=${() => moreInfo(this, id)}><b>${this._name(id)}</b><small>${typeof pos === 'number' ? `${pos} % offen` : formatState(this.hass, id)}</small></div>
        <div class="btns">
          <button class="mini" title="Öffnen" @click=${() => this._call('cover', 'open_cover', id)}>▲</button>
          <button class="mini" title="Stopp" @click=${() => this._call('cover', 'stop_cover', id)}>■</button>
          <button class="mini" title="Schließen" @click=${() => this._call('cover', 'close_cover', id)}>▼</button>
        </div>
      </div>
      ${typeof pos === 'number'
        ? html`<input type="range" min="0" max="100" .value=${String(pos)} @change=${(e) => this._call('cover', 'set_cover_position', id, { position: Number(e.target.value) })} />`
        : nothing}
    </div>`;
  }

  _climate(id) {
    const so = this.hass.states[id];
    const a = so.attributes || {};
    const target = a.temperature;
    const step = a.target_temp_step || 0.5;
    const heating = a.hvac_action === 'heating';
    return html`<div class="row">
      <div class="line">
        <button class="ic ${heating ? 'on' : ''}" style=${heating ? 'background:#ff9e64;box-shadow:0 0 14px #ff9e64' : ''} @click=${() => moreInfo(this, id)}>${icon('sun', 18)}</button>
        <div class="nm" @click=${() => moreInfo(this, id)}>
          <b>${this._name(id)}</b>
          <small>${typeof a.current_temperature === 'number' ? `ist ${a.current_temperature} °C · ` : ''}${heating ? 'heizt' : so.state}</small>
        </div>
        ${typeof target === 'number'
          ? html`<div class="btns">
              <button class="mini" @click=${() => this._call('climate', 'set_temperature', id, { temperature: Math.round((target - step) * 10) / 10 })}>−</button>
              <span class="val" style="min-width:46px;text-align:center;align-self:center">${target} °</span>
              <button class="mini" @click=${() => this._call('climate', 'set_temperature', id, { temperature: Math.round((target + step) * 10) / 10 })}>+</button>
            </div>`
          : nothing}
      </div>
    </div>`;
  }

  _media(id) {
    const so = this.hass.states[id];
    const a = so.attributes || {};
    const playing = so.state === 'playing';
    const title = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
    return html`<div class="row">
      <div class="line">
        <button class="ic ${playing ? 'on' : ''}" style=${playing ? 'background:#2ac3de;box-shadow:0 0 14px #2ac3de' : ''} @click=${() => this._call('media_player', 'media_play_pause', id)}>
          ${playing
            ? html`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>`
            : html`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>`}
        </button>
        <div class="nm" @click=${() => moreInfo(this, id)}><b>${this._name(id)}</b><small>${title || formatState(this.hass, id)}</small></div>
      </div>
      ${typeof a.volume_level === 'number'
        ? html`<input type="range" min="0" max="100" .value=${String(Math.round(a.volume_level * 100))}
            @change=${(e) => this._call('media_player', 'volume_set', id, { volume_level: Number(e.target.value) / 100 })} />`
        : nothing}
    </div>`;
  }

  _toggleRow(id) {
    const on = isActive(this.hass, id);
    const d = domainOf(id);
    const svc = d === 'lock' ? (on ? 'lock' : 'unlock') : 'toggle';
    return html`<div class="row ${isUnavailable(this.hass, id) ? 'unav' : ''}">
      <div class="line">
        <div class="nm" @click=${() => moreInfo(this, id)}><b>${this._name(id)}</b><small>${formatState(this.hass, id)}</small></div>
        <button class="sw2 ${on ? 'on' : ''}" @click=${() => this._call(d === 'lock' ? 'lock' : 'homeassistant', svc, id)}></button>
      </div>
    </div>`;
  }

  _sensorText(id) {
    const so = this.hass.states[id];
    if (domainOf(id) === 'binary_sensor' && PRESENCE_CLASSES.has(so.attributes?.device_class)) return so.state === 'on' ? 'erkannt' : 'frei';
    return formatState(this.hass, id);
  }
}

if (!customElements.get('p3d-roompanel')) customElements.define('p3d-roompanel', RoomPanel);
