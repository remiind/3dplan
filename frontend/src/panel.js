// Seitenleisten-Panel: Editor, Split-, 3D- und Live-Ansicht.
import { LitElement, html, css, nothing } from 'lit';
import { baseStyles, installFonts } from './theme.js';
import { icon } from './icons.js';
import { onThumbnails, requestThumbnails, thumbnail } from './thumbnails.js';
import './roombar.js';
import './roompanel.js';
import {
  CATALOG,
  CATEGORIES,
  ROOM_KINDS,
  chainLength,
  chainNormalize,
  isOutdoor,
  roomKind,
  ENTITY_DOMAINS,
  PALETTE,
  catalogEntry,
  centroid,
  clone,
  newFloor,
  newItem,
  newPlan,
  normalizePlan,
  pointInPolygon,
  polygonArea,
  round,
  uid,
} from './model.js';
import { activate, api, areaOfEntity, canToggle, entitiesInArea, friendlyName, listAreas, moreInfo, domainOf } from './ha.js';
import { convertNeonPlan, readNeonPlanFile, skippedSummary } from './neonplan.js';
import './plan2d.js';
import './view3d.js';
import './entity-picker.js';

const LAST_PLAN_KEY = 'plan3d.lastPlan';
const VIEW_KEY = 'plan3d.view';
const HISTORY_MAX = 80;

const lsGet = (k, d = null) => {
  try {
    return localStorage.getItem(k) ?? d;
  } catch (e) {
    return d;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch (e) {
    /* privat/gesperrt */
  }
};

export class Plan3DPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    panel: { attribute: false },
    _plans: { state: true },
    _plan: { state: true },
    _floorId: { state: true },
    _selection: { state: true },
    _view: { state: true },
    _tool: { state: true },
    _placeType: { state: true },
    _canEdit: { state: true },
    _saveState: { state: true },
    _revision: { state: true },
    _dialog: { state: true },
    _toast: { state: true },
    _leftOpen: { state: true },
    _rightOpen: { state: true },
    _allFloors3d: { state: true },
    _menu: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _libCat: { state: true },
    _libQuery: { state: true },
    _thumbRev: { state: true },
    _focusRoom: { state: true },
    _roomPanel: { state: true },
  };

  constructor() {
    super();
    this._plans = [];
    this._plan = null;
    this._floorId = null;
    this._selection = null;
    this._view = lsGet(VIEW_KEY, 'edit');
    this._tool = 'select';
    this._placeType = null;
    this._canEdit = false;
    this._saveState = 'saved';
    this._revision = 0;
    this._history = [];
    this._future = [];
    this._dialog = null;
    this._toast = null;
    this._leftOpen = false;
    this._rightOpen = false;
    this._allFloors3d = true;
    this._menu = false;
    this._loading = true;
    this._error = null;
    this._onKey = (e) => this._handleKey(e);
  }

  // ---- Lebenszyklus --------------------------------------------------------

  connectedCallback() {
    super.connectedCallback();
    installFonts();
    window.addEventListener('keydown', this._onKey);
    this._offThumbs = onThumbnails(() => (this._thumbRev = (this._thumbRev || 0) + 1));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this._onKey);
    this._offThumbs?.();
    this._unsub?.then?.((u) => u?.());
    this._unsub = null;
    if (this._saveState === 'dirty') this._save();
  }

  // Neues hass (kommt bei jeder Zustandsänderung in HA) nicht das ganze Panel neu zeichnen lassen:
  // nur an die Ansichten weiterreichen, die selbst entscheiden, ob sie etwas betrifft.
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has('hass') && this._initStarted && this._plan) {
      const old = changed.get('hass');
      const h = this.hass;
      if (old && h && old.areas === h.areas && old.entities === h.entities && old.devices === h.devices && old.user === h.user) {
        for (const el of this.renderRoot.querySelectorAll('p3d-plan2d, p3d-view3d, p3d-entity-picker, p3d-roombar, p3d-roompanel')) el.hass = h;
        return false;
      }
    }
    return true;
  }

  updated(changed) {
    const ui = this._plan?.settings?.theme === 'day' ? 'light' : 'dark';
    if (this.getAttribute('ui') !== ui) this.setAttribute('ui', ui);
    if (changed.has('hass') && this.hass && !this._initStarted) {
      this._initStarted = true;
      this._init();
    }
  }

  async _init() {
    try {
      const res = await api.list(this.hass);
      this._plans = res.plans;
      this._canEdit = !!res.can_edit;
      if (!this._canEdit && (this._view === 'edit' || this._view === 'split')) this._view = '3d';
      let id = lsGet(LAST_PLAN_KEY);
      if (!this._plans.some((p) => p.id === id)) id = this._plans[0]?.id;
      if (id) await this._loadPlan(id);
      else if (this._canEdit) await this._createPlan('Wohnung');
      this._unsub = api.subscribe(this.hass, (ev) => this._onRemoteChange(ev));
    } catch (e) {
      this._error = e?.message || String(e);
    }
    this._loading = false;
  }

  async _onRemoteChange(ev) {
    if (ev.action === 'deleted' || !this._plans.some((p) => p.id === ev.plan_id)) {
      const res = await api.list(this.hass);
      this._plans = res.plans;
    }
    // Fremde Änderung am offenen Plan übernehmen, solange hier nichts ungespeichert ist
    if (ev.plan_id === this._plan?.id && ev.action === 'saved' && this._saveState === 'saved' && !this._savingNow) {
      const fresh = await api.get(this.hass, ev.plan_id);
      if (fresh.updated !== this._plan.updated) {
        this._plan = normalizePlan(fresh);
        this._bump();
      }
    }
  }

  async _loadPlan(id) {
    if (this._saveState === 'dirty') await this._save();
    const plan = normalizePlan(await api.get(this.hass, id));
    this._plan = plan;
    this._floorId = plan.floors[0]?.id;
    this._selection = null;
    this._history = [JSON.stringify(plan)];
    this._future = [];
    this._saveState = this._canEdit ? 'saved' : 'readonly';
    lsSet(LAST_PLAN_KEY, id);
    this._bump();
  }

  async _createPlan(name, from = null) {
    const plan = normalizePlan(from || newPlan(name));
    plan.id = uid('plan');
    plan.name = name;
    await api.save(this.hass, plan);
    this._plans = (await api.list(this.hass)).plans;
    await this._loadPlan(plan.id);
  }

  // ---- Änderungen, Verlauf, Speichern --------------------------------------

  get _floor() {
    return this._plan?.floors.find((f) => f.id === this._floorId) || this._plan?.floors[0] || null;
  }

  _bump() {
    this._revision++;
  }

  /** Nach jeder Änderung aufrufen. commit=false während Ziehen (kein Verlaufseintrag). */
  _changed(commit = true) {
    this._bump();
    if (!commit || !this._canEdit) return;
    const snap = JSON.stringify(this._plan);
    if (this._history[this._history.length - 1] !== snap) {
      this._history.push(snap);
      if (this._history.length > HISTORY_MAX) this._history.shift();
      this._future = [];
    }
    this._saveState = 'dirty';
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 900);
  }

  async _save() {
    if (!this._plan || !this._canEdit) return;
    clearTimeout(this._saveTimer);
    this._saveState = 'saving';
    this._savingNow = true;
    try {
      const saved = await api.save(this.hass, this._plan);
      this._plan.updated = saved.updated;
      this._saveState = 'saved';
      const known = this._plans.find((p) => p.id === saved.id);
      if (!known || known.name !== saved.name) this._plans = (await api.list(this.hass)).plans;
    } catch (e) {
      this._saveState = 'error';
      this._showToast(`Speichern fehlgeschlagen: ${e?.message || e}`);
    } finally {
      this._savingNow = false;
    }
  }

  _undo() {
    if (this._history.length < 2) return;
    this._future.push(this._history.pop());
    this._restore(this._history[this._history.length - 1]);
  }

  _redo() {
    const next = this._future.pop();
    if (!next) return;
    this._history.push(next);
    this._restore(next);
  }

  _restore(json) {
    const floorId = this._floorId;
    this._plan = normalizePlan(JSON.parse(json));
    if (!this._plan.floors.some((f) => f.id === floorId)) this._floorId = this._plan.floors[0].id;
    if (this._selection && !this._findSel()) this._selection = null;
    this._bump();
    this._saveState = 'dirty';
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 900);
  }

  _findSel() {
    const s = this._selection;
    const f = this._floor;
    if (!s || !f) return null;
    return s.type === 'room' ? f.rooms.find((r) => r.id === s.id) : f.items.find((i) => i.id === s.id);
  }

  // ---- Tastatur ----------------------------------------------------------

  _handleKey(e) {
    if (!this.isConnected || !this._plan) return;
    const path = e.composedPath();
    if (path.some((el) => ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable)) return;
    if (this._dialog) {
      if (e.key === 'Escape') this._dialog = null;
      return;
    }
    const ctrl = e.ctrlKey || e.metaKey;
    const editing = this._canEdit && (this._view === 'edit' || this._view === 'split');
    if (!editing) return;
    const k = e.key.toLowerCase();
    const plan2d = this.renderRoot.querySelector('p3d-plan2d');
    if (ctrl && k === 'z' && !e.shiftKey) return this._stop(e, () => this._undo());
    if ((ctrl && k === 'y') || (ctrl && e.shiftKey && k === 'z')) return this._stop(e, () => this._redo());
    if (ctrl && k === 'd') return this._stop(e, () => this._duplicate());
    if (ctrl || e.altKey) return;
    const sel = this._findSel();
    switch (e.key) {
      case 'Delete':
      case 'Backspace':
        if (sel) this._stop(e, () => this._deleteSelection());
        return;
      case 'Escape':
        plan2d?.cancelDraft();
        this._tool = 'select';
        this._placeType = null;
        this._selection = null;
        return;
      case 'Enter':
        plan2d?.finishDraft();
        return;
      case 'ArrowLeft':
      case 'ArrowRight':
      case 'ArrowUp':
      case 'ArrowDown': {
        if (!sel) return;
        const st = e.shiftKey ? 0.25 : 0.05;
        const dx = e.key === 'ArrowLeft' ? -st : e.key === 'ArrowRight' ? st : 0;
        const dy = e.key === 'ArrowUp' ? -st : e.key === 'ArrowDown' ? st : 0;
        this._stop(e, () => {
          if (this._selection.type === 'room') sel.points = sel.points.map(([x, y]) => [round(x + dx), round(y + dy)]);
          else {
            sel.x = round(sel.x + dx);
            sel.y = round(sel.y + dy);
          }
          this._changed();
        });
        return;
      }
      default:
        break;
    }
    if (k === 'v') this._setTool('select');
    else if (k === 'r') this._setTool('rect');
    else if (k === 'p') this._setTool('poly');
    else if (k === 'h') this._setTool('pan');
    else if ((k === 'q' || k === 'e') && sel && this._selection.type === 'item') {
      sel.rot = (((sel.rot + (k === 'q' ? -15 : 15)) % 360) + 360) % 360;
      this._changed();
    } else if (k === 'f') {
      const p2 = this.renderRoot.querySelector('p3d-plan2d');
      if (p2) {
        p2._userView = false;
        p2.fit();
      }
    }
  }

  _stop(e, fn) {
    e.preventDefault();
    fn();
  }

  _setTool(tool, placeType = null) {
    this._tool = tool;
    this._placeType = placeType;
    if (this.narrow) this._leftOpen = false;
  }

  _setView(v) {
    this._view = v;
    lsSet(VIEW_KEY, v);
    this._tool = 'select';
  }

  // ---- Aktionen ----------------------------------------------------------

  _deleteSelection() {
    const f = this._floor;
    const s = this._selection;
    if (!f || !s) return;
    if (s.type === 'room') f.rooms = f.rooms.filter((r) => r.id !== s.id);
    else f.items = f.items.filter((i) => i.id !== s.id);
    this._selection = null;
    this._changed();
  }

  _duplicate() {
    const f = this._floor;
    const sel = this._findSel();
    if (!f || !sel) return;
    if (this._selection.type === 'room') {
      const r = clone(sel);
      r.id = uid('room');
      r.name = `${sel.name} Kopie`;
      r.points = r.points.map(([x, y]) => [round(x + 0.5), round(y + 0.5)]);
      f.rooms.push(r);
      this._selection = { type: 'room', id: r.id };
    } else {
      const it = clone(sel);
      it.id = uid('item');
      it.x = round(it.x + 0.3);
      it.y = round(it.y + 0.3);
      it.entity = null;
      f.items.push(it);
      this._selection = { type: 'item', id: it.id };
    }
    this._changed();
  }

  _addFloor() {
    const top = this._plan.floors.reduce((m, f) => Math.max(m, f.elevation + f.wall_height + 0.3), 0);
    const nf = newFloor(`Etage ${this._plan.floors.length + 1}`, round(top, 2));
    this._plan.floors.push(nf);
    this._floorId = nf.id;
    this._selection = null;
    this._changed();
  }

  async _deleteFloor() {
    if (this._plan.floors.length <= 1) return this._showToast('Die letzte Etage kann nicht gelöscht werden.');
    const f = this._floor;
    const ok = await this._ask({ title: 'Etage löschen?', text: `„${f.name}“ mit allen Räumen und Objekten löschen?`, confirm: 'Löschen', danger: true });
    if (!ok) return;
    this._plan.floors = this._plan.floors.filter((x) => x.id !== f.id);
    this._floorId = this._plan.floors[0].id;
    this._selection = null;
    this._changed();
  }

  async _newPlanDialog() {
    this._menu = false;
    const name = await this._ask({ title: 'Neuer Grundriss', label: 'Name', value: 'Wohnung', confirm: 'Anlegen' });
    if (name) await this._createPlan(name);
  }

  async _renamePlan() {
    this._menu = false;
    const name = await this._ask({ title: 'Grundriss umbenennen', label: 'Name', value: this._plan.name, confirm: 'Speichern' });
    if (!name) return;
    this._plan.name = name;
    this._changed();
    await this._save();
  }

  async _deletePlan() {
    this._menu = false;
    const ok = await this._ask({ title: 'Grundriss löschen?', text: `„${this._plan.name}“ endgültig löschen? Das lässt sich nicht rückgängig machen.`, confirm: 'Löschen', danger: true });
    if (!ok) return;
    await api.remove(this.hass, this._plan.id);
    this._plans = (await api.list(this.hass)).plans;
    this._plan = null;
    if (this._plans.length) await this._loadPlan(this._plans[0].id);
    else await this._createPlan('Wohnung');
  }

  _exportPlan() {
    this._menu = false;
    const blob = new Blob([JSON.stringify(this._plan, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(this._plan.name || 'plan').replace(/[^\w\- ]+/g, '').trim() || 'plan'}.3dplan.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  _importPlan() {
    this._menu = false;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        await this._createPlan(`${data.name || 'Import'} (Import)`, data);
        this._showToast('Grundriss importiert.');
      } catch (e) {
        this._showToast(`Import fehlgeschlagen: ${e?.message || e}`);
      }
    };
    input.click();
  }

  /** NeonPlan-3D-Export, Vollbackup oder .storage-Datei übernehmen (jeder Plan wird ein eigener Grundriss). */
  _importNeonPlan() {
    this._menu = false;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json,*';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        this._showToast('Lese NeonPlan-Datei …', 20000);
        const { buildings, images } = readNeonPlanFile(JSON.parse(await file.text()));
        // Grundrissbilder aus dem Vollbackup hochladen
        const backgrounds = {};
        const needed = new Set(buildings.flatMap((b) => (b.building.floors || []).map((f) => f.background?.image_id).filter(Boolean)));
        for (const id of needed) {
          const dataUrl = images[id];
          if (!dataUrl) continue;
          const dim = await imageSize(dataUrl);
          const ext = (/^data:image\/(\w+)/.exec(dataUrl)?.[1] || 'png').replace('jpeg', 'jpg');
          backgrounds[id] = { url: await api.upload(this.hass, `neonplan-${id}.${ext}`, dataUrl), ...dim };
        }
        let firstId = null;
        const notes = [];
        for (const entry of buildings) {
          const { plan, stats } = convertNeonPlan(entry.building, { name: `${entry.name} (NeonPlan)`, hass: this.hass, backgrounds });
          await api.save(this.hass, plan);
          firstId ||= plan.id;
          notes.push(`${plan.name}: ${stats.rooms} Räume, ${stats.openings} Fenster/Türen, ${stats.items} Objekte`);
          const sk = skippedSummary(stats);
          if (sk) notes.push(`übersprungen: ${sk}`);
        }
        this._plans = (await api.list(this.hass)).plans;
        if (firstId) await this._loadPlan(firstId);
        const missingBg = needed.size - Object.keys(backgrounds).length;
        if (missingBg > 0) notes.push('Grundrissbilder sind nur im Vollbackup enthalten');
        this._showToast(`Importiert. ${notes.join(' · ')}`, 9000);
      } catch (e) {
        this._showToast(`NeonPlan-Import fehlgeschlagen: ${e?.message || e}`, 7000);
      }
    };
    input.click();
  }

  _uploadBackground() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/svg+xml';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        this._showToast('Lade Grundriss hoch …', 10000);
        const { dataUrl, width, height, name } = await prepareImage(file);
        const url = await api.upload(this.hass, name, dataUrl);
        const f = this._floor;
        f.background = { url, width, height, scale: width / 12, x: 0, y: 0, opacity: 0.55, rotation: 0, showLive: false };
        this._changed();
        this.renderRoot.querySelector('p3d-plan2d')?.fit();
        this._showToast('Grundriss geladen. Jetzt den Maßstab kalibrieren: eine bekannte Strecke anklicken.', 6000);
        this._setTool('calibrate');
      } catch (e) {
        this._showToast(`Upload fehlgeschlagen: ${e?.message || e}`);
      }
    };
    input.click();
  }

  async _onCalibrate(ev) {
    const measured = ev.detail.distance;
    this._tool = 'select';
    const f = this._floor;
    if (!f?.background || measured < 0.01) return;
    const val = await this._ask({ title: 'Maßstab kalibrieren', label: 'Wie lang ist diese Strecke in Wirklichkeit? (Meter)', value: '1.00', confirm: 'Übernehmen' });
    const real = parseFloat(String(val || '').replace(',', '.'));
    if (!real || real <= 0) return;
    f.background.scale = (f.background.scale * measured) / real;
    this._changed();
    this.renderRoot.querySelector('p3d-plan2d')?.fit();
    this._showToast(`Maßstab gesetzt: ${f.background.scale.toFixed(1)} px pro Meter`);
  }

  _importAreaDevices(room) {
    const f = this._floor;
    if (!room.area_id) return this._showToast('Dem Raum zuerst einen Bereich zuordnen.');
    const used = new Set(this._plan.floors.flatMap((fl) => fl.items.map((i) => i.entity)).filter(Boolean));
    const ents = entitiesInArea(this.hass, room.area_id, ['light', 'binary_sensor', 'sensor', 'media_player']);
    const c = centroid(room.points);
    let n = 0;
    let skipped = 0;
    const place = (type, eid) => {
      const ang = (n * 137.5 * Math.PI) / 180;
      const r = 0.45 + 0.18 * Math.sqrt(n);
      const it = newItem(type, round(c[0] + Math.cos(ang) * r, 2), round(c[1] + Math.sin(ang) * r, 2), f);
      it.entity = eid;
      it.name = friendlyName(this.hass, eid);
      f.items.push(it);
      n++;
    };
    for (const eid of ents) {
      if (used.has(eid)) continue;
      const so = this.hass.states[eid];
      const dc = so?.attributes?.device_class;
      const d = domainOf(eid);
      const nm = (so?.attributes?.friendly_name || eid).toLowerCase();
      if (d === 'light') {
        place(/strip|led|band|boden/.test(nm) ? 'strip' : /steh|floor/.test(nm) ? 'floor_lamp' : /bloom|go|akzent/.test(nm) ? 'bulb' : 'ceiling', eid);
      } else if (d === 'binary_sensor' && ['occupancy', 'presence', 'motion'].includes(dc)) {
        place(dc === 'motion' ? 'motion' : 'presence', eid);
        if (!room.presence && dc !== 'motion') room.presence = eid;
      } else if (d === 'sensor' && dc === 'temperature') {
        place('climate', eid);
      } else if (d === 'binary_sensor' && ['window', 'door', 'opening', 'garage_door'].includes(dc)) {
        skipped++;
      }
    }
    if (n) this._changed();
    this._showToast(
      `${n} Objekt(e) aus dem Bereich übernommen.${skipped ? ` ${skipped} Fenster-/Türkontakt(e): Fenster/Tür auf die Wand setzen und dort zuordnen.` : ''}`,
      5000,
    );
  }

  // ---- Auswahl / Picks -----------------------------------------------------

  _onSelect(ev) {
    this._selection = ev.detail || null;
    if (this._selection && this.narrow) this._rightOpen = true;
  }

  _onPick(ev) {
    const { target, mode } = ev.detail;
    if (!target) return;
    const editing = this._canEdit && this._view === 'split';
    if (editing && target.type) {
      this._selection = { type: target.type, id: target.id };
      return;
    }
    // Raum angetippt (oder Möbel ohne Entität darin) → Raum-Steuerung rechts öffnen
    const roomOf = () => {
      if (target.type === 'room') return target.id;
      for (const f of this._plan.floors) {
        const it = f.items.find((i) => i.id === target.id);
        if (it) return f.rooms.find((r) => pointInPolygon([it.x, it.y], r.points))?.id || null;
      }
      return null;
    };
    if (target.type === 'room' || !target.entity) {
      const id = roomOf();
      if (id) this._roomPanel = id;
      return;
    }
    if (mode === 'hold' || !canToggle(target.entity)) moreInfo(this, target.entity);
    else activate(this.hass, target.entity);
  }

  _renderRoomPanel() {
    if (!this._roomPanel || !this._plan) return nothing;
    for (const f of this._plan.floors) {
      const room = f.rooms.find((r) => r.id === this._roomPanel);
      if (room) {
        return html`<p3d-roompanel class="roompanel" .hass=${this.hass} .floor=${f} .room=${room} @close=${() => (this._roomPanel = null)}></p3d-roompanel>`;
      }
    }
    return nothing;
  }

  // ---- Dialoge -----------------------------------------------------------

  _ask(opts) {
    return new Promise((resolve) => {
      this._dialog = { ...opts, resolve };
      this.updateComplete.then(() => this.renderRoot.querySelector('.dialog input')?.select());
    });
  }

  _closeDialog(ok) {
    const d = this._dialog;
    if (!d) return;
    const input = this.renderRoot.querySelector('.dialog input');
    this._dialog = null;
    d.resolve(ok ? (d.label ? input?.value?.trim() : true) : null);
  }

  _showToast(text, ms = 3200) {
    this._toast = text;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => (this._toast = null), ms);
  }

  // ---- Rendern -----------------------------------------------------------

  render() {
    if (this._error) return html`<div class="center">3DPlan konnte nicht laden: ${this._error}</div>`;
    if (this._loading || !this._plan) return html`<div class="center">Lade 3DPlan …</div>`;
    const editing = this._canEdit && (this._view === 'edit' || this._view === 'split');
    const theme = this._plan.settings.theme || 'neon';
    return html`
      <div class="app ${this.narrow ? 'narrow' : ''}">
        ${this._renderHeader(editing)}
        <p3d-roombar
          .plan=${this._plan}
          .floors=${this._view === '3d' && this._allFloors3d && this._plan.floors.length > 1 ? this._plan.floors : this._floor ? [this._floor] : []}
          .hass=${this.hass}
          .active=${this._focusRoom}
          .revision=${this._revision}
          @focus-room=${this._onFocusRoom}
        ></p3d-roombar>
        <div class="body">
          ${editing ? this._renderLeft() : nothing}
          <main class="view-${this._view}">${this._renderMain(theme)}</main>
          ${editing ? this._renderRight() : this._renderRoomPanel()}
        </div>
        ${this._dialog ? this._renderDialog() : nothing}
        ${this._toast ? html`<div class="toast">${this._toast}</div>` : nothing}
      </div>
    `;
  }

  _renderHeader(editing) {
    const views = [
      ...(this._canEdit
        ? [
            ['edit', 'Editor', 'edit'],
            ['split', 'Split', 'split'],
          ]
        : []),
      ['3d', '3D', 'cube'],
      ['live', 'Live', 'live'],
    ];
    const theme = this._plan.settings.theme || 'neon';
    const save = {
      saved: ['Gespeichert', 'ok'],
      dirty: ['Ungespeichert', 'warn'],
      saving: ['Speichert …', 'warn'],
      error: ['Fehler beim Speichern', 'err'],
      readonly: ['Nur ansehen', 'muted'],
    }[this._saveState];
    return html`
      <header>
        ${this.narrow
          ? html`<button class="tb" title="Menü" @click=${() => this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }))}>
              ${icon('menu', 18)}
            </button>`
          : nothing}
        <div class="brand"><span class="mark">${icon('cube', 18)}</span><b class="lbl">3DPlan</b></div>
        <div class="plan-pick">
          <select class="tname" title="Grundriss wählen" .value=${this._plan.id} @change=${(e) => this._loadPlan(e.target.value)}>
            ${this._plans.map((p) => html`<option value=${p.id} ?selected=${p.id === this._plan.id}>${p.name}</option>`)}
          </select>
          ${this._canEdit
            ? html`<div class="menu-wrap">
                <button class="tb ${this._menu ? 'on' : ''}" title="Grundriss-Menü" @click=${() => (this._menu = !this._menu)}>${icon('dots', 18)}</button>
                ${this._menu
                  ? html`<div class="menu" @mouseleave=${() => (this._menu = false)}>
                      <button @click=${this._newPlanDialog}>${icon('plus')} Neuer Grundriss</button>
                      <button @click=${this._renamePlan}>${icon('edit')} Umbenennen</button>
                      <button @click=${this._exportPlan}>${icon('download')} Exportieren (JSON)</button>
                      <button @click=${this._importPlan}>${icon('upload')} Importieren (JSON)</button>
                      <button @click=${this._importNeonPlan}>${icon('upload')} NeonPlan 3D importieren</button>
                      <div class="sep"></div>
                      <button class="danger" @click=${this._deletePlan}>${icon('trash')} Löschen</button>
                    </div>`
                  : nothing}
              </div>`
            : nothing}
        </div>
        <span class="hsep"></span>
        <div class="segctl">
          ${views.map(
            ([id, label, ic]) => html`<button class="seg ${this._view === id ? 'on' : ''}" title=${label} @click=${() => this._setView(id)}>${icon(ic, 15)}<span class="lbl">${label}</span></button>`,
          )}
        </div>
        <span class="hsep"></span>
        <div class="segctl floors">
          ${this._view === '3d' && this._plan.floors.length > 1
            ? html`<button class="seg ${this._allFloors3d ? 'on' : ''}" title="Alle Etagen" @click=${() => (this._allFloors3d = !this._allFloors3d)}>${icon('layers', 15)}<span class="lbl">Alle</span></button>`
            : nothing}
          ${this._plan.floors.map(
            (f) => html`<button class="seg ${f.id === this._floor?.id && !(this._view === '3d' && this._allFloors3d && this._plan.floors.length > 1) ? 'on' : ''}"
              @click=${() => {
                this._floorId = f.id;
                this._selection = null;
                this._allFloors3d = false;
                this._focusRoom = null;
              }}>${f.name}</button>`,
          )}
          ${editing ? html`<button class="seg add" title="Etage hinzufügen" @click=${this._addFloor}>${icon('plus', 15)}</button>` : nothing}
        </div>
        <div class="spacer"></div>
        ${editing
          ? html`<button class="tb" title="Rückgängig (Strg+Z)" ?disabled=${this._history.length < 2} @click=${this._undo}>${icon('undo', 18)}</button>
              <button class="tb" title="Wiederholen (Strg+Y)" ?disabled=${!this._future.length} @click=${this._redo}>${icon('redo', 18)}</button>
              <span class="hsep"></span>`
          : nothing}
        <button
          class="tb"
          title=${theme === 'neon' ? 'Heller Look' : 'Dunkler Look'}
          @click=${() => {
            this._plan.settings.theme = theme === 'neon' ? 'day' : 'neon';
            this._changed();
          }}
        >
          ${icon(theme === 'neon' ? 'sun' : 'moon', 18)}
        </button>
        <span class="save ${save[1]}" title=${save[0]}>${this._saveState === 'saved' ? icon('check', 13) : nothing}<span class="lbl">${save[0]}</span></span>
      </header>
    `;
  }

  async _onFocusRoom(e) {
    const room = e.detail.room;
    this._focusRoom = room?.id || null;
    const editing = this._canEdit && (this._view === 'edit' || this._view === 'split');
    if (!editing) this._roomPanel = room?.id || null;
    if (room) {
      const floor = this._plan.floors.find((f) => f.rooms.some((r) => r.id === room.id));
      const all = this._view === '3d' && this._allFloors3d;
      if (floor && floor.id !== this._floor?.id && !all) {
        this._floorId = floor.id;
        this._selection = null;
      }
    }
    await this.updateComplete;
    for (const el of this.renderRoot.querySelectorAll('p3d-plan2d, p3d-view3d')) el.focusRoom?.(room);
  }

  _renderMain(theme) {
    const floor = this._floor;
    const sel = this._selection?.type === 'item' ? this._selection.id : null;
    const plan2d = (mode) => html`<p3d-plan2d
      .plan=${this._plan}
      .floor=${floor}
      .hass=${this.hass}
      .mode=${mode}
      .tool=${mode === 'edit' ? this._tool : 'select'}
      .placeType=${this._placeType}
      .selection=${this._selection}
      .revision=${this._revision}
      theme=${theme}
      @plan-change=${(e) => this._changed(e.detail.commit)}
      @select=${this._onSelect}
      @tool=${(e) => this._setTool(e.detail.tool)}
      @calibrate=${this._onCalibrate}
      @pick=${this._onPick}
    ></p3d-plan2d>`;
    const view3d = (floorId) => html`<p3d-view3d
      .plan=${this._plan}
      .hass=${this.hass}
      .floorId=${floorId}
      .theme=${theme}
      .selection=${sel}
      .revision=${this._revision}
      @pick=${this._onPick}
    ></p3d-view3d>`;
    switch (this._view) {
      case 'edit':
        return this._canEdit ? plan2d('edit') : view3d('all');
      case 'split':
        return this._canEdit ? html`${plan2d('edit')}${view3d(floor?.id)}` : view3d('all');
      case 'live':
        return plan2d('live');
      default:
        return view3d(this._allFloors3d && this._plan.floors.length > 1 ? 'all' : floor?.id);
    }
  }

  _renderLibrary() {
    const theme = this._plan?.settings?.theme || 'neon';
    const q = (this._libQuery || '').trim().toLowerCase();
    const open = this._libCat ?? 'living';
    const tile = (c) => {
      const src = thumbnail(c.type, theme);
      return html`<button class="libitem ${this._tool === 'place' && this._placeType === c.type ? 'on' : ''}"
        title="${c.label} – ${c.w}×${c.d}×${c.h} m" @click=${() => this._setTool('place', c.type)}>
        <span class="thumb">${src ? html`<img src=${src} alt="" draggable="false" />` : html`<span class="sw" style="background:${c.color}"></span>`}</span>
        <span class="lbl" lang="de">${c.label}</span>
      </button>`;
    };
    let body;
    if (q) {
      const hits = CATALOG.filter((c) => c.label.toLowerCase().includes(q) || c.type.includes(q));
      requestThumbnails(hits.map((c) => c.type), theme);
      body = hits.length
        ? html`<div class="lib">${hits.map(tile)}</div>`
        : html`<div class="muted small">Nichts gefunden.</div>`;
    } else {
      const items = CATALOG.filter((c) => c.cats.includes(open));
      requestThumbnails(items.map((c) => c.type), theme);
      body = CATEGORIES.map((cat) => {
        const n = CATALOG.filter((c) => c.cats.includes(cat.id)).length;
        const isOpen = cat.id === open;
        return html`<button class="cat ${isOpen ? 'open' : ''}" @click=${() => (this._libCat = isOpen ? '' : cat.id)}>
            <span class="chev">${icon('right', 13)}</span>${cat.label}<span class="count">${n}</span>
          </button>
          ${isOpen ? html`<div class="lib">${items.map(tile)}</div>` : nothing}`;
      });
    }
    return html`<section class="library">
      <h4>Bibliothek</h4>
      <div class="searchbox">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input class="libsearch" type="search" placeholder="Objekte suchen …" .value=${this._libQuery || ''} @input=${(e) => (this._libQuery = e.target.value)} />
      </div>
      ${body}
    </section>`;
  }

  _renderLeft() {
    const tools = [
      ['select', 'Auswählen', 'select', 'V'],
      ['rect', 'Raum (Rechteck)', 'rect', 'R'],
      ['poly', 'Raum (Polygon)', 'poly', 'P'],
      ['pan', 'Verschieben', 'pan', 'H'],
    ];
    const f = this._floor;
    return html`
      <aside class="left ${this.narrow && !this._leftOpen ? 'closed' : ''}">
        <section>
          <h4>Werkzeuge</h4>
          <div class="tools">
            ${tools.map(
              ([id, label, ic, key]) => html`<button class="tool ${this._tool === id ? 'on' : ''}" title="${label} (${key})" @click=${() => this._setTool(id)}>
                ${icon(ic)}<span>${label}</span><kbd>${key}</kbd>
              </button>`,
            )}
          </div>
        </section>
        ${this._renderLibrary()}
        <section>
          <h4>Struktur <span class="muted">${f.rooms.length} Räume · ${f.items.length} Objekte</span></h4>
          <div class="tree">
            ${f.rooms.map((r) => {
              const inside = f.items.filter((i) => pointInPolygon([i.x, i.y], r.points));
              return html`<button class="node ${this._selection?.id === r.id ? 'on' : ''}" @click=${() => (this._selection = { type: 'room', id: r.id })}>
                  <span class="sw" style="background:${r.color}"></span>${r.name}
                </button>
                ${inside.map(
                  (i) => html`<button class="node sub ${this._selection?.id === i.id ? 'on' : ''}" @click=${() => (this._selection = { type: 'item', id: i.id })}>
                    <span class="dot ${i.entity ? 'linked' : ''}"></span>${i.name}
                  </button>`,
                )}`;
            })}
            ${f.items
              .filter((i) => !f.rooms.some((r) => pointInPolygon([i.x, i.y], r.points)))
              .map(
                (i) => html`<button class="node ${this._selection?.id === i.id ? 'on' : ''}" @click=${() => (this._selection = { type: 'item', id: i.id })}>
                  <span class="dot ${i.entity ? 'linked' : ''}"></span>${i.name}
                </button>`,
              )}
            ${!f.rooms.length && !f.items.length ? html`<div class="muted small">Noch leer. Mit „Raum (Rechteck)“ anfangen oder oben rechts einen Grundriss als Bild laden.</div>` : nothing}
          </div>
        </section>
      </aside>
      ${this.narrow ? html`<button class="drawer-btn left" @click=${() => (this._leftOpen = !this._leftOpen)}>${icon(this._leftOpen ? 'left' : 'right')}</button>` : nothing}
    `;
  }

  _renderRight() {
    const sel = this._findSel();
    let content;
    if (sel && this._selection.type === 'room') content = this._roomProps(sel);
    else if (sel) content = this._itemProps(sel);
    else content = this._floorProps();
    return html`
      <aside class="right ${this.narrow && !this._rightOpen ? 'closed' : ''}">${content}</aside>
      ${this.narrow ? html`<button class="drawer-btn right" @click=${() => (this._rightOpen = !this._rightOpen)}>${icon(this._rightOpen ? 'right' : 'left')}</button>` : nothing}
    `;
  }

  // Eingabefelder ------------------------------------------------------------

  _num(label, obj, key, { step = 0.05, min = -1000, max = 1000, unit = 'm', digits = 2, after } = {}) {
    return html`<label class="field"><span>${label}${unit ? html` <i>${unit}</i>` : nothing}</span>
      <input type="number" step=${step} min=${min} max=${max} .value=${String(round(obj[key] ?? 0, digits))}
        @change=${(e) => {
          const v = parseFloat(e.target.value);
          if (!Number.isFinite(v)) return;
          obj[key] = Math.max(min, Math.min(max, round(v, 3)));
          after?.();
          this._changed();
        }} /></label>`;
  }

  _text(label, obj, key) {
    return html`<label class="field"><span>${label}</span>
      <input type="text" .value=${obj[key] || ''} @change=${(e) => {
        obj[key] = e.target.value;
        this._changed();
      }} /></label>`;
  }

  _color(label, obj, key) {
    return html`<label class="field"><span>${label}</span>
      <div class="swatches">
        ${PALETTE.map(
          (c) => html`<button class="swatch ${obj[key] === c.value ? 'on' : ''}" title=${c.name} style="background:${c.value}"
            @click=${() => {
              obj[key] = c.value;
              this._changed();
            }}></button>`,
        )}
        <label class="swatch own" title="Eigene Farbe" style="background:${obj[key]}">
          <input type="color" .value=${obj[key] || '#7aa2f7'} @change=${(e) => {
            obj[key] = e.target.value;
            this._changed();
          }} />
        </label>
      </div></label>`;
  }

  _entity(label, obj, key, domains) {
    return html`<label class="field"><span>${label}</span>
      <p3d-entity-picker .hass=${this.hass} .value=${obj[key] || null} .domains=${domains}
        @value-changed=${(e) => {
          obj[key] = e.detail.value;
          if (key === 'entity' && e.detail.value && (!obj.name || obj.name === catalogEntry(obj.type)?.label)) obj.name = friendlyName(this.hass, e.detail.value);
          this._changed();
        }}></p3d-entity-picker></label>`;
  }

  _select(label, obj, key, options) {
    return html`<label class="field"><span>${label}</span>
      <select @change=${(e) => {
        obj[key] = e.target.value === '' ? null : e.target.value;
        this._changed();
      }}>
        ${options.map(([v, l]) => html`<option value=${v ?? ''} ?selected=${(obj[key] ?? '') === (v ?? '')}>${l}</option>`)}
      </select></label>`;
  }

  _roomProps(r) {
    const areas = listAreas(this.hass);
    const a = Math.abs(polygonArea(r.points));
    return html`
      <section>
        <h4>${roomKind(r).label} <span class="muted">${a.toFixed(2)} m² · ${r.points.length} Ecken</span></h4>
        ${this._text('Name', r, 'name')}
        <label class="field"><span>Art</span>
          <select @change=${(e) => {
            const prev = roomKind(r);
            r.kind = e.target.value;
            // Standardnamen mitziehen (Raum → Terrasse usw.), eigene Namen bleiben
            if (/^(Raum|Terrasse|Balkon|Garten)( \d+)?$/.test(r.name) || r.name === prev.label) r.name = roomKind(r).label.split(' /')[0];
            this._changed();
          }}>
            ${ROOM_KINDS.map((k) => html`<option value=${k.id} ?selected=${roomKind(r).id === k.id}>${k.label}</option>`)}
          </select></label>
        ${isOutdoor(r) ? html`<div class="muted small">${roomKind(r).railing ? 'Außenbereich: keine Wände, an freien Kanten ein Geländer.' : 'Außenbereich: keine Wände. Die Wand zum Haus kommt vom angrenzenden Raum.'}</div>` : nothing}
        ${this._color('Farbe', r, 'color')}
        ${this._select('Home-Assistant-Bereich', r, 'area_id', [[null, '– kein Bereich –'], ...areas.map((x) => [x.area_id, x.name])])}
        <button class="btn wide" ?disabled=${!r.area_id} @click=${() => this._importAreaDevices(r)}>${icon('bulb', 15)} Geräte aus Bereich übernehmen</button>
        ${this._entity('Anwesenheit (Raum leuchtet, Figur erscheint)', r, 'presence', ENTITY_DOMAINS.room)}
        ${this._entity('Rollo (wird an allen Fenstern des Raums gezeigt)', r, 'cover', ENTITY_DOMAINS.cover)}
      </section>
      <section>
        <h4>Eckpunkte</h4>
        <div class="muted small">Punkte im Plan ziehen · Mittelpunkte klicken = neuer Punkt · Strg+Ziehen verschiebt Raum mit Inhalt</div>
        <div class="pts">
          ${r.points.map(
            (p, i) => html`<div class="pt">
              <span class="muted">${i + 1}</span>
              <input type="number" step="0.05" .value=${String(p[0])} @change=${(e) => {
                p[0] = round(parseFloat(e.target.value) || 0);
                this._changed();
              }} />
              <input type="number" step="0.05" .value=${String(p[1])} @change=${(e) => {
                p[1] = round(parseFloat(e.target.value) || 0);
                this._changed();
              }} />
              <button class="btn ghost icon-btn" title="Punkt entfernen" ?disabled=${r.points.length <= 3} @click=${() => {
                r.points.splice(i, 1);
                this._changed();
              }}>${icon('close', 13)}</button>
            </div>`,
          )}
        </div>
      </section>
      <section class="actions">
        <button class="btn" @click=${this._duplicate}>${icon('copy', 15)} Duplizieren</button>
        <button class="btn danger" @click=${this._deleteSelection}>${icon('trash', 15)} Löschen</button>
      </section>
    `;
  }

  _itemProps(it) {
    const c = catalogEntry(it.type);
    const sameKind = CATALOG.filter((x) => x.kind === it.kind);
    const floor = this._floor;
    return html`
      <section>
        <h4>${c.label}</h4>
        ${this._text('Name', it, 'name')}
        <label class="field"><span>Typ</span>
          <select @change=${(e) => {
            const n = catalogEntry(e.target.value);
            if (it.name === c.label) it.name = n.label;
            Object.assign(it, { type: n.type, w: n.w, d: n.d, h: n.h, color: n.color });
            if (n.type === 'chain' && !it.pts) it.pts = [[-1, -0.5], [1, -0.5], [1, 0.5]];
            if (n.tilt !== undefined) it.tilt ??= n.tilt;
            else delete it.tilt;
            if (n.z === null) it.z = round(Math.max(0, floor.wall_height - n.h - 0.01));
            else if (n.z !== undefined) it.z = n.z;
            this._changed();
          }}>
            ${it.kind === 'furniture'
              ? CATEGORIES.filter((g) => sameKind.some((x) => x.cats[0] === g.id)).map(
                  (g) => html`<optgroup label=${g.label}>
                    ${sameKind.filter((x) => x.cats[0] === g.id).map((x) => html`<option value=${x.type} ?selected=${x.type === it.type}>${x.label}</option>`)}
                  </optgroup>`,
                )
              : sameKind.map((x) => html`<option value=${x.type} ?selected=${x.type === it.type}>${x.label}</option>`)}
          </select>
        </label>
        ${this._entity(it.kind === 'light' ? 'Licht-Entität' : it.kind === 'window' || it.kind === 'door' ? 'Kontakt (offen = an)' : 'Entität', it, 'entity', ENTITY_DOMAINS[it.kind])}
      </section>
      <section>
        <h4>Maße</h4>
        ${it.type === 'chain'
          ? html`<div class="muted small">Länge ${chainLength(it).toFixed(2)} m · ${it.pts.length} Punkte. Punkte im Plan ziehen, Mittelpunkte klicken = neuer Knick.</div>
              <div class="pts">
                ${it.pts.map(
                  (p, i) => html`<div class="pt chainpt">
                    <span class="muted">${i + 1}</span>
                    <span class="muted small">${p[0].toFixed(2)} / ${p[1].toFixed(2)}</span>
                    <button class="btn ghost icon-btn" title="Punkt entfernen" ?disabled=${it.pts.length <= 2} @click=${() => {
                      it.pts.splice(i, 1);
                      chainNormalize(it);
                      this._changed();
                    }}>${icon('close', 14)}</button>
                  </div>`,
                )}
              </div>`
          : html`<div class="grid3">
              ${this._num('Breite', it, 'w', { min: 0.02, max: 50 })}
              ${this._num('Tiefe', it, 'd', { min: 0.01, max: 50 })}
              ${this._num('Höhe', it, 'h', { min: 0.005, max: 10 })}
            </div>`}
        ${it.tilt !== undefined
          ? this._num('Neigung', it, 'tilt', { step: 5, min: 0, max: 90, unit: '°', digits: 0 })
          : nothing}
        <div class="grid3">
          ${this._num('Höhe im Raum', it, 'z', { min: -1, max: 20 })}
          ${this._num('X', it, 'x', {})}
          ${this._num('Y', it, 'y', {})}
        </div>
        ${this._num('Drehung', it, 'rot', { step: 15, min: -360, max: 360, unit: '°', digits: 1, after: () => (it.rot = ((it.rot % 360) + 360) % 360) })}
        <div class="muted small">${it.kind === 'window' ? 'Höhe im Raum = Brüstungshöhe. ' : ''}${it.kind === 'light' && it.type !== 'floor_lamp' ? 'Höhe im Raum = Unterkante über dem Boden. ' : ''}Q/E drehen · Pfeiltasten verschieben</div>
      </section>
      <section>
        <h4>Aussehen</h4>
        ${this._color('Farbe', it, 'color')}
        ${it.kind === 'light' ? this._color('Leuchtfarbe, wenn die Entität keine Farbe meldet', it, 'glow') : nothing}
        ${it.kind === 'window' ? this._entity('Eigenes Rollo (sonst das des Raums)', it, 'cover', ENTITY_DOMAINS.cover) : nothing}
        ${it.kind === 'door' && !['front_door', 'patio_door'].includes(it.type)
          ? html`<div class="muted small">Innentüren und Durchgänge sind in 3D nur eine Öffnung in der Wand. Sichtbar sind Haus- und Terrassentüren.</div>`
          : nothing}
        ${it.kind === 'window'
          ? html`${this._select('Öffnet', it, 'open_style', [['tilt', 'Kippen'], ['swing', 'Drehen']])}
              ${it.open_style === 'swing' ? this._select('Anschlag', it, 'hinge', [['left', 'Links'], ['right', 'Rechts']]) : nothing}
              <label class="check"><input type="checkbox" .checked=${!!it.invert} @change=${(e) => {
                it.invert = e.target.checked;
                this._changed();
              }} /> Öffnet zur anderen Seite</label>`
          : nothing}
        ${it.kind === 'door'
          ? html`${this._select('Anschlag', it, 'hinge', [['left', 'Links'], ['right', 'Rechts']])}
              <label class="check"><input type="checkbox" .checked=${!!it.invert} @change=${(e) => {
                it.invert = e.target.checked;
                this._changed();
              }} /> Öffnet zur anderen Seite</label>`
          : nothing}
        ${it.kind === 'sensor' ? this._select('Anzeige', it, 'show', [['person', 'Figur bei Anwesenheit'], ['value', 'Messwert'], ['dot', 'Leuchtpunkt']]) : nothing}
      </section>
      <section class="actions">
        <button class="btn" @click=${this._duplicate}>${icon('copy', 15)} Duplizieren</button>
        <button class="btn danger" @click=${this._deleteSelection}>${icon('trash', 15)} Löschen</button>
      </section>
    `;
  }

  _floorProps() {
    const f = this._floor;
    const bg = f.background;
    const s = this._plan.settings;
    return html`
      <section>
        <h4>Etage</h4>
        ${this._text('Name', f, 'name')}
        <div class="grid3">
          ${this._num('Höhe (Boden)', f, 'elevation', { min: -20, max: 200 })}
          ${this._num('Wandhöhe', f, 'wall_height', { min: 0.5, max: 10 })}
          ${this._num('Wandstärke', f, 'wall_thickness', { min: 0.02, max: 1, step: 0.01 })}
        </div>
        <button class="btn danger wide" ?disabled=${this._plan.floors.length <= 1} @click=${this._deleteFloor}>${icon('trash', 15)} Etage löschen</button>
      </section>
      <section>
        <h4>Grundriss-Bild</h4>
        ${bg
          ? html`
              <label class="field"><span>Deckkraft</span>
                <input type="range" min="0.05" max="1" step="0.05" .value=${String(bg.opacity ?? 0.5)} @input=${(e) => {
                  bg.opacity = parseFloat(e.target.value);
                  this._changed(false);
                }} @change=${() => this._changed()} /></label>
              <div class="grid3">
                ${this._num('Versatz X', bg, 'x', {})}
                ${this._num('Versatz Y', bg, 'y', {})}
                ${this._num('Drehung', bg, 'rotation', { step: 0.5, unit: '°', digits: 1 })}
              </div>
              <div class="muted small">Maßstab: ${bg.scale.toFixed(1)} px/m · Bild ${(bg.width / bg.scale).toFixed(2)} × ${(bg.height / bg.scale).toFixed(2)} m</div>
              <button class="btn wide ${this._tool === 'calibrate' ? 'on' : ''}" @click=${() => this._setTool('calibrate')}>${icon('ruler', 15)} Maßstab kalibrieren</button>
              <label class="check"><input type="checkbox" .checked=${!!bg.showLive} @change=${(e) => {
                bg.showLive = e.target.checked;
                this._changed();
              }} /> Auch in der Live-Ansicht zeigen</label>
              <label class="check"><input type="checkbox" .checked=${!!bg.hidden} @change=${(e) => {
                bg.hidden = e.target.checked;
                this._changed();
              }} /> Ausblenden</label>
              <div class="row">
                <button class="btn" @click=${this._uploadBackground}>${icon('image', 15)} Ersetzen</button>
                <button class="btn danger" @click=${() => {
                  f.background = null;
                  this._changed();
                }}>${icon('trash', 15)} Entfernen</button>
              </div>`
          : html`<div class="muted small">Grundriss als Bild (PNG, JPG, WebP, SVG) hinterlegen, dann den Maßstab über eine bekannte Strecke kalibrieren und die Räume nachzeichnen.</div>
              <button class="btn wide" @click=${this._uploadBackground}>${icon('image', 15)} Grundriss laden</button>`}
      </section>
      <section>
        <h4>Plan</h4>
        <label class="field"><span>Raster</span>
          <select @change=${(e) => {
            s.grid = parseFloat(e.target.value);
            this._changed();
          }}>
            ${[0.01, 0.05, 0.1, 0.25, 0.5].map((g) => html`<option value=${g} ?selected=${s.grid === g}>${g * 100} cm</option>`)}
          </select></label>
        <label class="check"><input type="checkbox" .checked=${!!s.colored_floors} @change=${(e) => {
          s.colored_floors = e.target.checked;
          this._changed();
        }} /> Bunte Böden (jeder Raum in seiner Farbe)</label>
        <label class="field"><span>Konturen an Möbeln</span>
          <select @change=${(e) => {
            s.outlines = e.target.value;
            this._changed();
          }}>
            ${[['off', 'Aus'], ['subtle', 'Dezent'], ['strong', 'Kräftig']].map(([v, l]) => html`<option value=${v} ?selected=${(s.outlines || 'subtle') === v}>${l}</option>`)}
          </select></label>
        <div class="muted small">
          Tastenkürzel: V Auswählen · R Rechteck · P Polygon · H Verschieben · F Einpassen · Entf Löschen · Strg+D Duplizieren · Strg+Z/Y Rückgängig/Wiederholen · Alt beim Ziehen = ohne Raster
        </div>
      </section>
    `;
  }

  _renderDialog() {
    const d = this._dialog;
    return html`<div class="backdrop" @click=${(e) => e.target === e.currentTarget && this._closeDialog(false)}>
      <div class="dialog">
        <h3>${d.title}</h3>
        ${d.text ? html`<p>${d.text}</p>` : nothing}
        ${d.label
          ? html`<label class="field"><span>${d.label}</span>
              <input type="text" .value=${d.value || ''} @keydown=${(e) => {
                if (e.key === 'Enter') this._closeDialog(true);
                if (e.key === 'Escape') this._closeDialog(false);
              }} /></label>`
          : nothing}
        <div class="row end">
          <button class="btn ghost" @click=${() => this._closeDialog(false)}>Abbrechen</button>
          <button class="btn ${d.danger ? 'danger' : 'primary'}" @click=${() => this._closeDialog(true)}>${d.confirm || 'OK'}</button>
        </div>
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        background: var(--p3d-bg);
      }
      .center {
        height: 100vh;
        display: grid;
        place-items: center;
        color: var(--p3d-muted);
      }
      /* HA gibt dem Panel keine feste Höhe -> an der Fensterhöhe festmachen,
         sonst wächst alles mit der Objektliste und der Plan landet unten */
      .app {
        height: 100vh;
        height: 100dvh;
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px;
        height: 52px;
        flex: none;
        background: var(--p3d-head);
        color: var(--p3d-head-ink);
        border-bottom: 1px solid var(--p3d-head-line);
        overflow-x: auto;
        scrollbar-width: none;
      }
      header::-webkit-scrollbar {
        display: none;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-right: 4px;
        flex: none;
      }
      .brand b {
        color: var(--p3d-head-on);
        font-size: 15px;
        letter-spacing: -0.01em;
      }
      .mark {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        color: #fff;
        background: linear-gradient(135deg, #2ec4b0, #2f6fe0);
        box-shadow: 0 4px 14px rgba(46, 196, 176, 0.25);
      }
      .plan-pick {
        display: flex;
        gap: 2px;
        align-items: center;
        flex: none;
      }
      select.tname {
        width: auto;
        min-width: 120px;
        max-width: 220px;
        height: 34px;
        background: transparent;
        border: 1px solid transparent;
        color: var(--p3d-head-on);
        font-weight: 650;
        font-size: 14.5px;
        letter-spacing: -0.01em;
        padding: 0 8px;
        cursor: pointer;
      }
      select.tname:hover {
        border-color: var(--p3d-head-line);
      }
      select.tname:focus {
        border-color: var(--p3d-accent);
        box-shadow: none;
      }
      select option {
        background: var(--p3d-panel);
        color: var(--p3d-text);
      }
      .tb {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 34px;
        height: 34px;
        padding: 0 8px;
        border-radius: 9px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--p3d-head-ink);
        flex: none;
        transition: background 0.12s, color 0.12s;
      }
      .tb:hover {
        background: var(--p3d-head-line);
        color: var(--p3d-head-on);
      }
      .tb.on {
        background: var(--p3d-accent);
        color: var(--p3d-accent-ink);
      }
      .tb[disabled] {
        opacity: 0.35;
        pointer-events: none;
      }
      .hsep {
        width: 1px;
        height: 22px;
        background: var(--p3d-head-line);
        margin: 0 4px;
        flex: none;
      }
      .segctl {
        display: inline-flex;
        background: var(--p3d-head-line);
        border-radius: 10px;
        padding: 3px;
        gap: 2px;
        flex: none;
      }
      .seg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 28px;
        padding: 0 11px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--p3d-head-ink);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        transition: background 0.12s, color 0.12s;
      }
      .seg:hover {
        color: var(--p3d-head-on);
        background: rgba(255, 255, 255, 0.05);
      }
      .seg.on {
        background: var(--p3d-accent);
        color: var(--p3d-accent-ink);
        box-shadow: 0 2px 8px rgba(46, 196, 176, 0.25);
      }
      .seg.add {
        padding: 0 8px;
      }
      .menu-wrap {
        position: relative;
      }
      .menu {
        position: fixed;
        top: 50px;
        z-index: 30;
        min-width: 230px;
        background: var(--p3d-panel);
        color: var(--p3d-text);
        border: 1px solid var(--p3d-border);
        border-radius: 12px;
        padding: 5px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        border: none;
        background: none;
        padding: 8px 10px;
        border-radius: 8px;
        text-align: left;
        font-weight: 550;
      }
      .menu button:hover {
        background: var(--p3d-panel-2);
      }
      .menu button.danger {
        color: var(--p3d-danger);
      }
      .menu button.danger:hover {
        background: var(--p3d-danger-bg);
      }
      .menu .sep {
        margin: 4px 0;
      }
      .spacer {
        flex: 1;
        min-width: 8px;
      }
      .save {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        font-weight: 650;
        padding: 3px 11px;
        border-radius: 99px;
        margin-left: 4px;
        flex: none;
        white-space: nowrap;
      }
      .save.ok {
        color: var(--p3d-ok);
        background: var(--p3d-ok-bg);
      }
      .save.warn {
        color: var(--p3d-warn);
        background: var(--p3d-warn-bg);
      }
      .save.err {
        color: var(--p3d-danger);
        background: var(--p3d-danger-bg);
      }
      .save.muted {
        color: var(--p3d-muted);
        background: var(--p3d-head-line);
      }
      p3d-roompanel.roompanel {
        width: 330px;
        flex: none;
        border-left: 1px solid var(--p3d-border);
      }
      .narrow p3d-roompanel.roompanel {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        z-index: 12;
        width: min(330px, 92vw);
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.45);
      }
      p3d-roombar {
        flex: none;
        background: var(--p3d-panel);
        border-bottom: 1px solid var(--p3d-border);
      }
      .body {
        flex: 1;
        display: flex;
        min-height: 0;
        position: relative;
      }
      aside {
        width: 280px;
        flex: none;
        overflow: auto;
        background: var(--p3d-panel);
        border-right: 1px solid var(--p3d-border);
        padding: 2px 0 24px;
      }
      aside.right {
        width: 300px;
        border-right: none;
        border-left: 1px solid var(--p3d-border);
      }
      section {
        padding: 14px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        border-bottom: 1px solid var(--p3d-border);
      }
      section:last-child {
        border-bottom: none;
      }
      h4 {
        margin: 0;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: var(--p3d-muted);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }
      h4 .muted {
        text-transform: none;
        letter-spacing: 0;
        font-size: 11.5px;
        font-weight: 500;
        opacity: 0.8;
      }
      .small {
        font-size: 12px;
        line-height: 1.5;
      }
      label.field i {
        font-style: normal;
        color: var(--p3d-dim);
      }
      .check {
        display: flex;
        gap: 9px;
        align-items: center;
        color: var(--p3d-text);
        font-size: 13px;
      }
      .tools {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .tool {
        display: flex;
        align-items: center;
        gap: 10px;
        border: 0;
        background: none;
        border-radius: var(--p3d-radius);
        padding: 8px 10px;
        text-align: left;
        font-weight: 550;
        transition: background 0.12s, color 0.12s;
      }
      .tool span {
        flex: 1;
      }
      .tool kbd {
        font: 600 10.5px var(--p3d-mono);
        color: var(--p3d-muted);
        background: var(--p3d-panel-2);
        border: 1px solid var(--p3d-border);
        border-radius: 5px;
        padding: 1px 6px;
      }
      .tool:hover {
        background: var(--p3d-panel-2);
      }
      .tool.on {
        background: var(--p3d-accent-soft);
        color: var(--p3d-accent);
        box-shadow: inset 3px 0 0 var(--p3d-accent);
      }
      .tool.on kbd {
        color: var(--p3d-accent);
        border-color: transparent;
        background: transparent;
      }
      .searchbox {
        position: relative;
      }
      .searchbox svg {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--p3d-muted);
        pointer-events: none;
      }
      .libsearch {
        padding-left: 34px !important;
      }
      .cat {
        display: flex;
        align-items: center;
        gap: 7px;
        width: 100%;
        border: none;
        background: none;
        color: var(--p3d-muted);
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        padding: 8px 4px 6px;
        border-radius: 6px;
        text-align: left;
        cursor: pointer;
      }
      .cat:hover {
        color: var(--p3d-text);
      }
      .cat.open {
        color: var(--p3d-text);
      }
      .cat .chev {
        display: inline-flex;
        transition: transform 0.15s;
      }
      .cat.open .chev {
        transform: rotate(90deg);
      }
      .cat .count {
        margin-left: auto;
        font-size: 11px;
        letter-spacing: 0;
        opacity: 0.65;
      }
      .lib {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        margin: 2px 0 8px;
      }
      .libitem {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel);
        border-radius: 10px;
        padding: 5px 4px 6px;
        font-size: 11px;
        font-weight: 550;
        line-height: 1.2;
        text-align: center;
        overflow: hidden;
        cursor: pointer;
        transition: border-color 0.12s, background 0.12s, transform 0.12s;
      }
      .libitem .thumb {
        width: 100%;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        border-radius: 7px;
        background: radial-gradient(circle at 50% 62%, color-mix(in srgb, var(--p3d-accent) 12%, transparent), transparent 70%);
      }
      .libitem .thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        pointer-events: none;
      }
      .libitem .thumb .sw {
        width: 40%;
        height: 40%;
        border-radius: 6px;
        opacity: 0.6;
      }
      .libitem .lbl {
        width: 100%;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        min-height: 2.4em;
        overflow-wrap: anywhere;
        hyphens: auto;
      }
      .libitem:hover {
        border-color: var(--p3d-accent);
        background: var(--p3d-accent-soft);
        transform: translateY(-1px);
      }
      .libitem.on {
        background: var(--p3d-accent-soft);
        border-color: var(--p3d-accent);
        color: var(--p3d-accent);
        box-shadow: 0 0 0 1px var(--p3d-accent);
      }
      .sw {
        width: 9px;
        height: 9px;
        border-radius: 3px;
        flex: none;
      }
      .tree {
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .node {
        display: flex;
        align-items: center;
        gap: 7px;
        border: none;
        background: none;
        text-align: left;
        padding: 6px 8px;
        border-radius: 7px;
        font-size: 12.5px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .node.sub {
        padding-left: 22px;
        color: var(--p3d-muted);
      }
      .node:hover {
        background: var(--p3d-hover);
      }
      .node.on {
        background: var(--p3d-accent-soft);
        color: var(--p3d-accent);
      }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--p3d-dim);
        flex: none;
      }
      .dot.linked {
        background: var(--p3d-ok);
        box-shadow: 0 0 6px var(--p3d-ok);
      }
      main {
        flex: 1;
        min-width: 0;
        display: flex;
        position: relative;
      }
      main > * {
        flex: 1;
        min-width: 0;
        min-height: 0;
      }
      main.view-split > p3d-view3d {
        border-left: 1px solid var(--p3d-border);
      }
      .swatches {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .swatch {
        width: 20px;
        height: 20px;
        border-radius: 5px;
        border: 2px solid transparent;
        padding: 0;
        position: relative;
        overflow: hidden;
      }
      .swatch.on {
        border-color: var(--p3d-text);
      }
      .swatch.own {
        border: 1px dashed var(--p3d-muted);
        cursor: pointer;
      }
      .swatch.own input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      .btn.wide {
        width: 100%;
        justify-content: center;
      }
      .actions {
        flex-direction: row;
      }
      .actions .btn {
        flex: 1;
        justify-content: center;
      }
      .pts {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .pt.chainpt {
        grid-template-columns: 18px 1fr 34px;
      }
      .pt {
        display: grid;
        grid-template-columns: 18px 1fr 1fr 28px;
        gap: 5px;
        align-items: center;
      }
      .row.end {
        justify-content: flex-end;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(8, 16, 26, 0.55);
        display: grid;
        place-items: center;
        z-index: 100;
        backdrop-filter: blur(3px);
      }
      .dialog {
        width: min(420px, calc(100vw - 32px));
        background: var(--p3d-panel);
        border: 1px solid var(--p3d-border);
        border-radius: 14px;
        padding: 22px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      .dialog h3 {
        margin: 0;
        font-size: 16px;
        letter-spacing: -0.01em;
      }
      .dialog p {
        margin: 0;
        color: var(--p3d-muted);
        line-height: 1.5;
      }
      .toast {
        position: fixed;
        left: 50%;
        bottom: 22px;
        transform: translateX(-50%);
        background: var(--p3d-panel-2);
        border: 1px solid var(--p3d-border);
        border-left: 3px solid var(--p3d-accent);
        padding: 9px 14px;
        border-radius: 7px;
        z-index: 90;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        max-width: calc(100vw - 40px);
      }
      /* schmale Bildschirme: Seitenleisten als Schubladen */
      .narrow aside {
        position: absolute;
        top: 0;
        bottom: 0;
        z-index: 10;
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
      }
      .narrow aside.left {
        left: 0;
      }
      .narrow aside.right {
        right: 0;
      }
      .narrow aside.closed {
        display: none;
      }
      .narrow .lbl {
        display: none;
      }
      .drawer-btn {
        position: absolute;
        top: 50%;
        z-index: 11;
        width: 22px;
        height: 54px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel-2);
        color: var(--p3d-text);
        display: grid;
        place-items: center;
        padding: 0;
      }
      .drawer-btn.left {
        left: 0;
        border-radius: 0 6px 6px 0;
      }
      .drawer-btn.right {
        right: 0;
        border-radius: 6px 0 0 6px;
      }
      @media (max-width: 1100px) {
        .lbl {
          display: none;
        }
      }
    `,
  ];
}

function imageSize(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth || 1000, height: img.naturalHeight || 800 });
    img.onerror = () => resolve({ width: 1000, height: 800 });
    img.src = src;
  });
}

/** Bild einlesen, große Rasterbilder verkleinern (Websocket-Limit, Ladezeit). */
async function prepareImage(file) {
  const isSvg = file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
  const dataUrl = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  const img = await new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => rej(new Error('Bild konnte nicht gelesen werden'));
    i.src = dataUrl;
  });
  let width = img.naturalWidth || 1000;
  let height = img.naturalHeight || 800;
  if (isSvg) return { dataUrl, width, height, name: file.name };
  const MAX = 3600;
  if (Math.max(width, height) <= MAX && file.size < 4 * 1024 * 1024) return { dataUrl, width, height, name: file.name };
  const k = MAX / Math.max(width, height);
  width = Math.round(width * Math.min(1, k));
  height = Math.round(height * Math.min(1, k));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  return { dataUrl: canvas.toDataURL('image/jpeg', 0.88), width, height, name: file.name.replace(/\.\w+$/, '.jpg') };
}

if (!customElements.get('plan3d-panel')) customElements.define('plan3d-panel', Plan3DPanel);

export { areaOfEntity };
