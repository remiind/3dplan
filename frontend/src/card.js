// Dashboard-Karte custom:plan3d-card (+ visueller Karten-Editor)
import { LitElement, html, css, nothing } from 'lit';
import { baseStyles, installFonts } from './theme.js';
import { normalizePlan, pointInPolygon } from './model.js';
import { activate, api, canToggle, moreInfo } from './ha.js';
import { icon } from './icons.js';
import './plan2d.js';
import './view3d.js';
import './roombar.js';
import './roompanel.js';

const DEFAULTS = {
  plan: '',
  floor: 'all',
  view: '3d',
  theme: '',
  quality: 'auto',
  height: 420,
  fill: false,
  labels: true,
  walls: 'full',
  camera: 'iso',
  tap_action: 'toggle',
  switcher: true,
  rooms: false,
  room_panel: true,
};

export class Plan3DCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _plan: { state: true },
    _err: { state: true },
    _view: { state: true },
    _floor: { state: true },
    _room: { state: true },
    _roomPanel: { state: true },
  };

  static getConfigElement() {
    return document.createElement('plan3d-card-editor');
  }

  static getStubConfig() {
    return { plan: '', view: '3d' };
  }

  setConfig(config) {
    if (!config) throw new Error('Ungültige Konfiguration');
    const prevPlan = this._config?.plan;
    this._config = { ...DEFAULTS, ...config };
    this._view = this._config.view;
    this._floor = this._config.floor;
    if (prevPlan !== undefined && prevPlan !== this._config.plan) {
      this._plan = null;
      this._loaded = false;
    }
  }

  getCardSize() {
    return Math.ceil((this._config?.height || 420) / 50);
  }

  getGridOptions() {
    return { columns: 12, rows: Math.ceil((this._config?.height || 420) / 56), min_rows: 3, min_columns: 4 };
  }

  connectedCallback() {
    super.connectedCallback();
    installFonts();
    if (this.hass && !this._sub) this._subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._sub?.then?.((u) => u?.());
    this._sub = null;
  }

  updated(changed) {
    const ui = (this._config?.theme || this._plan?.settings?.theme) === 'day' ? 'light' : 'dark';
    if (this.getAttribute('ui') !== ui) this.setAttribute('ui', ui);
    if (changed.has('hass') && this.hass) {
      if (!this._loaded) this._load();
      if (!this._sub) this._subscribe();
    }
    if (changed.has('_config') && this.hass && !this._loaded) this._load();
  }

  _subscribe() {
    try {
      this._sub = api.subscribe(this.hass, (ev) => {
        if (ev.plan_id === this._plan?.id || !this._plan) {
          this._loaded = false;
          this._load();
        }
      });
    } catch (e) {
      this._sub = null;
    }
  }

  async _load() {
    if (this._loading) return;
    this._loaded = true;
    this._loading = true;
    try {
      let id = this._config.plan;
      if (!id) {
        const res = await api.list(this.hass);
        id = res.plans[0]?.id;
        if (!id) throw new Error('Noch kein Grundriss vorhanden. Lege im 3DPlan-Panel einen an.');
      }
      this._plan = normalizePlan(await api.get(this.hass, id));
      this._err = null;
    } catch (e) {
      const msg = e?.code === 'unknown_command' ? 'Die 3DPlan-Integration ist nicht eingerichtet.' : e?.message || String(e);
      this._err = msg;
    } finally {
      this._loading = false;
    }
  }

  _onPick(ev) {
    const { target, mode } = ev.detail;
    if (!target) return;
    // Raum (oder Möbel ohne Entität) antippen → Raum-Steuerung
    if (this._config.room_panel !== false && (target.type === 'room' || !target.entity)) {
      let id = target.type === 'room' ? target.id : null;
      if (!id) {
        for (const f of this._plan.floors) {
          const it = f.items.find((i) => i.id === target.id);
          if (it) id = f.rooms.find((r) => pointInPolygon([it.x, it.y], r.points))?.id || null;
        }
      }
      if (id) this._roomPanel = id;
      return;
    }
    if (!target?.entity) return;
    const tap = this._config.tap_action;
    if (mode === 'hold' || tap === 'more-info' || !canToggle(target.entity)) {
      if (tap !== 'none' || mode === 'hold') moreInfo(this, target.entity);
      return;
    }
    if (tap === 'toggle') activate(this.hass, target.entity);
  }

  async _onFocusRoom(e) {
    const room = e.detail.room;
    this._room = room?.id || null;
    if (this._config.room_panel !== false) this._roomPanel = room?.id || null;
    if (room && this._floor !== 'all') {
      const f = this._plan.floors.find((x) => x.rooms.some((r) => r.id === room.id));
      if (f && f.id !== this._floor) this._floor = f.id;
    }
    await this.updateComplete;
    this.renderRoot.querySelector('p3d-plan2d, p3d-view3d')?.focusRoom?.(room);
  }

  render() {
    const c = this._config;
    if (!c) return nothing;
    const style = c.fill ? 'height:100%' : `height:${Number(c.height) || 420}px`;
    if (this._err) return html`<ha-card><div class="msg">${this._err}</div></ha-card>`;
    if (!this._plan) return html`<ha-card style=${style}><div class="msg">Lade Grundriss …</div></ha-card>`;
    const plan = this._plan;
    const theme = c.theme || plan.settings.theme || 'neon';
    const floors = plan.floors;
    const floorId = this._floor === 'all' && this._view === '2d' ? floors[0].id : this._floor || 'all';
    const floor = floors.find((f) => f.id === floorId) || floors[0];
    return html`
      <ha-card style=${style} class=${theme}>
        <div class="stage">
          ${this._view === '2d'
            ? html`<p3d-plan2d .plan=${plan} .floor=${floor} .hass=${this.hass} mode="live" theme=${theme} @pick=${this._onPick}></p3d-plan2d>`
            : html`<p3d-view3d
                .plan=${plan}
                .hass=${this.hass}
                .floorId=${floorId}
                .theme=${theme}
                .quality=${c.quality}
                .labels=${c.labels !== false}
                .walls=${c.walls}
                .camera=${c.camera}
                .controls=${c.switcher !== false}
                @pick=${this._onPick}
              ></p3d-view3d>`}
        </div>
        ${c.switcher !== false || c.rooms
          ? html`<div class="top">
              ${c.switcher !== false
                ? html`<div class="bar">
                    <button class=${this._view === '3d' ? 'on' : ''} @click=${() => (this._view = '3d')} title="3D">${icon('cube', 15)}</button>
                    <button class=${this._view === '2d' ? 'on' : ''} @click=${() => (this._view = '2d')} title="2D Live">${icon('map', 15)}</button>
                    ${floors.length > 1
                      ? html`<select @change=${(e) => (this._floor = e.target.value)}>
                          ${this._view === '3d' ? html`<option value="all" ?selected=${this._floor === 'all'}>Alle Etagen</option>` : nothing}
                          ${floors.map((f) => html`<option value=${f.id} ?selected=${f.id === floorId}>${f.name}</option>`)}
                        </select>`
                      : nothing}
                  </div>`
                : nothing}
              ${c.rooms
                ? html`<p3d-roombar
                    .plan=${plan}
                    .floors=${floorId === 'all' ? floors : [floor]}
                    .hass=${this.hass}
                    .active=${this._room}
                    @focus-room=${this._onFocusRoom}
                  ></p3d-roombar>`
                : nothing}
            </div>`
          : nothing}
        ${this._renderRoomPanel()}
      </ha-card>
    `;
  }

  _renderRoomPanel() {
    if (!this._roomPanel || !this._plan) return nothing;
    for (const f of this._plan.floors) {
      const room = f.rooms.find((r) => r.id === this._roomPanel);
      if (room) return html`<p3d-roompanel overlay .hass=${this.hass} .floor=${f} .room=${room} @close=${() => (this._roomPanel = null)}></p3d-roompanel>`;
    }
    return nothing;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        display: block;
        position: relative;
        overflow: hidden;
        height: 100%;
        min-height: 160px;
        background: #0c121b;
        border-radius: var(--ha-card-border-radius, 12px);
      }
      ha-card.day {
        background: #e9ecf3;
      }
      .stage {
        position: absolute;
        inset: 0;
        display: flex;
      }
      .stage > * {
        flex: 1;
      }
      .msg {
        padding: 18px;
        color: var(--p3d-muted);
      }
      .top {
        position: absolute;
        top: 10px;
        left: 10px;
        right: 10px;
        display: flex;
        align-items: center;
        gap: 6px;
        z-index: 3;
        pointer-events: none;
      }
      .top > * {
        pointer-events: auto;
      }
      .bar {
        display: flex;
        gap: 5px;
        flex: none;
      }
      .bar button,
      .bar select {
        height: 32px;
        border-radius: 9px;
        border: 1px solid var(--p3d-border);
        background: color-mix(in srgb, var(--p3d-panel) 86%, transparent);
        color: var(--p3d-text);
        backdrop-filter: blur(8px);
        font-weight: 600;
      }
      .bar button {
        width: 34px;
        display: grid;
        place-items: center;
        padding: 0;
      }
      .bar select {
        width: auto;
        padding: 0 8px;
      }
      .bar button.on {
        background: var(--p3d-accent);
        border-color: var(--p3d-accent);
        color: var(--p3d-accent-ink);
      }
      p3d-roompanel {
        position: absolute;
        top: 52px;
        right: 10px;
        bottom: 10px;
        width: min(330px, calc(100% - 20px));
        z-index: 4;
      }
      p3d-roombar {
        flex: 1;
        min-width: 0;
        --p3d-panel: color-mix(in srgb, #131e2c 86%, transparent);
      }
      :host([ui='light']) p3d-roombar {
        --p3d-panel: color-mix(in srgb, #ffffff 88%, transparent);
      }
      p3d-roombar::part(bar) {
        padding: 0 2px;
        mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent 100%);
      }
    `,
  ];
}

// ---------------------------------------------------------------------------

export class Plan3DCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _plans: { state: true },
    _floors: { state: true },
  };

  setConfig(config) {
    this._config = { ...config };
  }

  updated(changed) {
    if (changed.has('hass') && this.hass && !this._plans) this._loadPlans();
  }

  async _loadPlans() {
    try {
      this._plans = (await api.list(this.hass)).plans;
      const id = this._config.plan || this._plans[0]?.id;
      if (!this._config.plan && id) this._set('plan', id);
      this._loadFloors(id);
    } catch (e) {
      this._plans = [];
    }
  }

  async _loadFloors(id) {
    if (!id) return;
    try {
      const plan = await api.get(this.hass, id);
      this._floors = (plan.floors || []).map((f) => ({ id: f.id, name: f.name }));
    } catch (e) {
      this._floors = [];
    }
  }

  _set(key, value) {
    const cfg = { ...this._config, [key]: value };
    if (value === '' || value === undefined) delete cfg[key];
    this._config = cfg;
    if (key === 'plan') this._loadFloors(value);
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: cfg }, bubbles: true, composed: true }));
  }

  render() {
    if (!this._config) return nothing;
    const c = { ...DEFAULTS, ...this._config };
    const sel = (label, key, opts) => html`<label class="field"><span>${label}</span>
      <select @change=${(e) => this._set(key, e.target.value)}>
        ${opts.map(([v, l]) => html`<option value=${v} ?selected=${String(c[key]) === String(v)}>${l}</option>`)}
      </select></label>`;
    const chk = (label, key) => html`<label class="check"><input type="checkbox" .checked=${!!c[key]} @change=${(e) => this._set(key, e.target.checked)} /> ${label}</label>`;
    return html`
      <div class="ed">
        ${sel('Grundriss', 'plan', (this._plans || []).map((p) => [p.id, p.name]))}
        <div class="grid2">
          ${sel('Ansicht', 'view', [['3d', '3D'], ['2d', '2D Live']])}
          ${sel('Etage', 'floor', [['all', 'Alle'], ...(this._floors || []).map((f) => [f.id, f.name])])}
        </div>
        <div class="grid2">
          ${sel('Look', 'theme', [['', 'wie im Plan'], ['neon', 'Neon'], ['day', 'Hell']])}
          ${sel('Qualität', 'quality', [['auto', 'Automatisch'], ['high', 'Hoch'], ['low', 'Niedrig (Tablet)']])}
        </div>
        <div class="grid2">
          ${sel('Wände', 'walls', [['full', 'Volle Höhe'], ['low', 'Niedrig (Puppenhaus)'], ['off', 'Aus']])}
          ${sel('Kamera', 'camera', [['iso', 'Schräg'], ['top', 'Von oben']])}
        </div>
        <div class="grid2">
          <label class="field"><span>Höhe (px)</span>
            <input type="number" min="160" step="20" .value=${String(c.height)} ?disabled=${c.fill} @change=${(e) => this._set('height', Number(e.target.value))} /></label>
          ${sel('Antippen', 'tap_action', [['toggle', 'Schalten'], ['more-info', 'Details'], ['none', 'Nichts']])}
        </div>
        ${chk('Raumnamen anzeigen', 'labels')}
        ${chk('Umschalter 2D/3D anzeigen', 'switcher')}
        ${chk('Raumleiste anzeigen (Klick zoomt auf den Raum)', 'rooms')}
        ${chk('Raum-Steuerung beim Antippen eines Raums', 'room_panel')}
        ${chk('Ganze Höhe füllen (Panel-Ansicht)', 'fill')}
      </div>
    `;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        --p3d-text: var(--primary-text-color, #c0caf5);
        --p3d-muted: var(--secondary-text-color, #8a90a2);
        --p3d-bg-deep: var(--card-background-color, #13141c);
        --p3d-border: var(--divider-color, #2f3549);
        --p3d-panel: var(--card-background-color, #131e2c);
        --p3d-panel-2: var(--secondary-background-color, #1a2738);
        --p3d-accent: var(--primary-color, #2ec4b0);
        --p3d-accent-soft: transparent;
        color: var(--p3d-text);
      }
      .ed {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
      }
    `,
  ];
}

if (!customElements.get('plan3d-card')) customElements.define('plan3d-card', Plan3DCard);
if (!customElements.get('plan3d-card-editor')) customElements.define('plan3d-card-editor', Plan3DCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'plan3d-card')) {
  window.customCards.push({
    type: 'plan3d-card',
    name: '3DPlan',
    description: '3D-Grundriss mit Lichtern, Fenstern und Anwesenheit live',
    preview: false,
    documentationURL: 'https://github.com/remiind/3dplan',
  });
}
