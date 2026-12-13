// 2D-Grundriss: Editor (Räume zeichnen, Objekte platzieren) und Live-Ansicht in einem.
import { LitElement, html, svg, css, nothing } from 'lit';
import {
  catalogEntry,
  centroid,
  chainNormalize,
  chainWorld,
  deriveRailings,
  deriveWalls,
  roomKind,
  viewBounds,
  itemCorners,
  nearestWall,
  newItem,
  newRoom,
  pointInPolygon,
  polygonArea,
  projectToSegment,
  roomAt,
  round,
  snap,
  windowCover,
} from './model.js';
import { coverClosed, glowActive, isActive, isUnavailable, lightInfo, rgbToCss, formatState, domainOf } from './ha.js';

const DEG = Math.PI / 180;

export class Plan2D extends LitElement {
  static properties = {
    plan: { attribute: false },
    floor: { attribute: false },
    hass: { attribute: false },
    mode: { type: String }, // edit | live
    tool: { type: String }, // select | rect | poly | place | calibrate | pan
    placeType: { type: String },
    selection: { attribute: false }, // {type:'room'|'item', id}
    theme: { type: String },
    revision: { type: Number },
    _view: { state: true },
    _draft: { state: true },
    _hover: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background: var(--p3d-bg-deep, #0b131d);
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
    }
    :host([theme='day']) {
      background: #e9ecf3;
    }
    svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .room-label {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #e6edf5;
      paint-order: stroke;
      stroke: #0b131d;
      stroke-linejoin: round;
      pointer-events: none;
    }
    :host([theme='day']) .room-label {
      fill: #1f2335;
      stroke: #ffffff;
    }
    .dim {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #e0af68;
      paint-order: stroke;
      stroke: #13141c;
      pointer-events: none;
    }
    .item-label {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #c0caf5;
      pointer-events: none;
      opacity: 0.85;
    }
    :host([theme='day']) .item-label {
      fill: #1f2335;
    }
    .hint {
      position: absolute;
      left: 12px;
      bottom: 12px;
      padding: 7px 11px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--p3d-panel, #131e2c) 88%, transparent);
      border: 1px solid var(--p3d-border, #26364b);
      color: var(--p3d-muted, #8fa0b4);
      font: 500 12px var(--p3d-font, system-ui, sans-serif);
      pointer-events: none;
      backdrop-filter: blur(8px);
    }
    .fitbtn {
      position: absolute;
      right: 12px;
      bottom: 12px;
      height: 32px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid var(--p3d-border, #26364b);
      background: color-mix(in srgb, var(--p3d-panel, #131e2c) 86%, transparent);
      color: var(--p3d-text, #e6edf5);
      font: 600 12.5px var(--p3d-font, system-ui, sans-serif);
      cursor: pointer;
      backdrop-filter: blur(8px);
      box-shadow: var(--p3d-shadow, 0 6px 20px rgba(0, 0, 0, 0.25));
      transition: border-color 0.12s, color 0.12s;
    }
    .fitbtn:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent, #2ec4b0);
    }
    .pulse {
      animation: pulse 1.8s ease-in-out infinite;
      transform-box: fill-box;
      transform-origin: center;
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 0.25;
        transform: scale(0.85);
      }
      50% {
        opacity: 0.7;
        transform: scale(1.15);
      }
    }
  `;

  constructor() {
    super();
    this.mode = 'edit';
    this.tool = 'select';
    this.theme = 'neon';
    this._view = { s: 60, tx: 40, ty: 40 };
    this._draft = null;
    this._drag = null;
    this._pointers = new Map();
    this._fitted = null;
  }

  connectedCallback() {
    super.connectedCallback();
    // solange der Nutzer nicht selbst gezoomt/verschoben hat, bei jeder Größenänderung neu einpassen
    this._ro = new ResizeObserver(() => {
      if (!this._fitted || !this._userView) this.fit();
      else this.requestUpdate();
    });
    this._ro.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect();
  }

  // HA schickt bei jeder Zustandsänderung im System ein neues hass. Der Editor braucht keine
  // Zustände, der Live-Plan nur die seiner Entitäten – sonst kein Neuzeichnen.
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has('hass')) {
      const old = changed.get('hass');
      if (!old || !this.floor) return true;
      if (this.mode !== 'live') return false;
      const st = this.hass?.states || {};
      const os = old.states || {};
      if (st === os) return false;
      for (const r of this.floor.rooms) {
        if (r.presence && st[r.presence] !== os[r.presence]) return true;
        if (r.cover && st[r.cover] !== os[r.cover]) return true;
      }
      for (const it of this.floor.items) {
        if (it.entity && st[it.entity] !== os[it.entity]) return true;
        if (it.cover && st[it.cover] !== os[it.cover]) return true;
      }
      return false;
    }
    return true;
  }

  updated(changed) {
    if (changed.has('floor') && this.floor && this._fitted !== this.floor.id) {
      this._userView = false;
      this.fit();
    }
    if (changed.has('tool') && this.tool !== 'poly' && this.tool !== 'calibrate') this._draft = null;
  }

  // ---- Ansicht -----------------------------------------------------------

  fit(animate = false) {
    if (!this.floor) return;
    const v = this._viewFor(viewBounds(this.floor), 40);
    if (!v) return;
    if (animate) this._animateView(v);
    else this._view = v;
    this._fitted = this.floor.id;
  }

  _viewFor(b, pad) {
    const w = this.clientWidth;
    const h = this.clientHeight;
    if (!w || !h) return null;
    const bw = Math.max(1, b.maxX - b.minX);
    const bh = Math.max(1, b.maxY - b.minY);
    const s = Math.max(8, Math.min(400, Math.min((w - pad * 2) / bw, (h - pad * 2) / bh)));
    return { s, tx: (w - bw * s) / 2 - b.minX * s, ty: (h - bh * s) / 2 - b.minY * s };
  }

  /** Auf einen Raum zoomen (null = ganzer Plan), weich animiert; der Raum leuchtet kurz auf. */
  focusRoom(room) {
    if (!room) {
      this._userView = false;
      this.fit(true);
      return;
    }
    const xs = room.points.map((p) => p[0]);
    const ys = room.points.map((p) => p[1]);
    const m = 0.4;
    const v = this._viewFor({ minX: Math.min(...xs) - m, maxX: Math.max(...xs) + m, minY: Math.min(...ys) - m, maxY: Math.max(...ys) + m }, 50);
    if (!v) return;
    this._userView = true;
    this._animateView(v);
    this._flash = room.id;
    clearTimeout(this._flashT);
    this._flashT = setTimeout(() => {
      this._flash = null;
      this.requestUpdate();
    }, 1400);
  }

  _animateView(to) {
    cancelAnimationFrame(this._viewAnim);
    const from = { ...this._view };
    let t0 = null;
    const world = this.renderRoot.querySelector('g.world');
    const step = (now) => {
      t0 ??= now;
      const t = Math.min(1, (now - t0) / 520);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      // Maßstab logarithmisch, Verschiebung so, dass die Bildmitte gleichmäßig wandert
      const s = from.s * Math.pow(to.s / from.s, e);
      const cx = this.clientWidth / 2;
      const cy = this.clientHeight / 2;
      const px = (cx - from.tx) / from.s + ((cx - to.tx) / to.s - (cx - from.tx) / from.s) * e;
      const py = (cy - from.ty) / from.s + ((cy - to.ty) / to.s - (cy - from.ty) / from.s) * e;
      const v = { s, tx: cx - px * s, ty: cy - py * s };
      if (t < 1 && world?.isConnected) {
        // während der Fahrt nur die Transformation setzen – kein Neuaufbau des ganzen Plans je Bild
        world.setAttribute('transform', `translate(${v.tx} ${v.ty}) scale(${v.s})`);
        this._viewAnim = requestAnimationFrame(step);
      } else {
        this._view = t < 1 ? v : to;
        if (t < 1) this._viewAnim = requestAnimationFrame(step);
      }
    };
    this._viewAnim = requestAnimationFrame(step);
  }

  zoomBy(f, cx = this.clientWidth / 2, cy = this.clientHeight / 2) {
    this._userView = true;
    const v = this._view;
    const s = Math.max(6, Math.min(600, v.s * f));
    const k = s / v.s;
    this._view = { s, tx: cx - (cx - v.tx) * k, ty: cy - (cy - v.ty) * k };
  }

  _toPlan(ev) {
    const r = this.getBoundingClientRect();
    const v = this._view;
    return [(ev.clientX - r.left - v.tx) / v.s, (ev.clientY - r.top - v.ty) / v.s];
  }

  get _grid() {
    return this.plan?.settings?.grid ?? 0.1;
  }

  _snapPt(p, ev, { vertices = true } = {}) {
    if (ev?.altKey) return p.map((v) => round(v, 3));
    if (vertices && this.floor) {
      const lim = 10 / this._view.s; // ~10 px
      let best = null;
      for (const r of this.floor.rooms) {
        for (const q of r.points) {
          if (this._drag?.room === r && this._drag.vertex !== undefined) continue;
          const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
          if (d < lim && (!best || d < best.d)) best = { q, d };
        }
      }
      if (best) return [...best.q];
    }
    return [round(snap(p[0], this._grid), 3), round(snap(p[1], this._grid), 3)];
  }

  _emit(name, detail = {}) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  _changed(commit = true) {
    this._emit('plan-change', { commit });
    this.requestUpdate();
  }

  // ---- Zeiger ------------------------------------------------------------

  _onWheel(ev) {
    ev.preventDefault();
    const r = this.getBoundingClientRect();
    this.zoomBy(Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top);
  }

  _hit(ev) {
    // Griffe/Objekte tragen data-Attribute
    const path = ev.composedPath();
    for (const el of path) {
      if (!el.dataset) continue;
      if (el.dataset.handle) return { handle: el.dataset.handle, index: Number(el.dataset.index ?? -1) };
      if (el.dataset.item) return { item: el.dataset.item };
      if (el.dataset.room) return { room: el.dataset.room };
      if (el === this) break;
    }
    return {};
  }

  _onDown(ev) {
    this._downHit = this._hit(ev);
    ev.currentTarget?.setPointerCapture?.(ev.pointerId);
    this._pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (this._pointers.size === 2) {
      this._drag = { pinch: true, ...this._pinchState() };
      return;
    }
    const p = this._toPlan(ev);
    const v = this._view;
    this._downAt = { x: ev.clientX, y: ev.clientY, t: performance.now(), button: ev.button };

    if (ev.button === 1 || this.tool === 'pan' || (ev.button === 0 && ev.shiftKey && ev.ctrlKey)) {
      this._drag = { pan: true, x: ev.clientX, y: ev.clientY, tx: v.tx, ty: v.ty };
      return;
    }
    if (this.mode === 'live') {
      this._drag = { pan: true, x: ev.clientX, y: ev.clientY, tx: v.tx, ty: v.ty, maybeTap: true };
      return;
    }
    const floor = this.floor;
    if (!floor) return;

    switch (this.tool) {
      case 'rect': {
        const a = this._snapPt(p, ev);
        this._drag = { rect: true, a };
        this._draft = { rect: [a, a] };
        return;
      }
      case 'poly':
      case 'calibrate': {
        const q = this.tool === 'calibrate' ? p : this._snapPt(p, ev);
        const pts = this._draft?.points || [];
        if (this.tool === 'poly' && pts.length >= 3 && Math.hypot(q[0] - pts[0][0], q[1] - pts[0][1]) < 12 / v.s) {
          this._finishPoly();
          return;
        }
        this._draft = { points: [...pts, q], cursor: q };
        if (this.tool === 'calibrate' && this._draft.points.length === 2) {
          const [a, b] = this._draft.points;
          this._emit('calibrate', { distance: Math.hypot(b[0] - a[0], b[1] - a[1]) });
          this._draft = null;
        }
        return;
      }
      case 'place': {
        if (!this.placeType) return;
        const q = this._snapPt(p, ev, { vertices: false });
        const it = newItem(this.placeType, q[0], q[1], floor);
        this._snapOpening(it);
        floor.items.push(it);
        this._emit('select', { type: 'item', id: it.id });
        this._changed();
        if (!ev.shiftKey) this._emit('tool', { tool: 'select' });
        return;
      }
      default:
        break;
    }

    // Auswahlwerkzeug
    const hit = this._downHit;
    const sel = this.selection;
    if (hit.handle) {
      if (hit.handle === 'vertex' || hit.handle === 'mid') {
        const room = floor.rooms.find((r) => r.id === sel?.id);
        if (!room) return;
        let index = hit.index;
        if (hit.handle === 'mid') {
          const a = room.points[index];
          const b = room.points[(index + 1) % room.points.length];
          room.points.splice(index + 1, 0, [round((a[0] + b[0]) / 2), round((a[1] + b[1]) / 2)]);
          index += 1;
        }
        this._drag = { room, vertex: index, moved: false };
        return;
      }
      const it = floor.items.find((i) => i.id === sel?.id);
      if (it && (hit.handle === 'cvertex' || hit.handle === 'cmid')) {
        let index = hit.index;
        if (hit.handle === 'cmid') {
          const a = it.pts[index];
          const b = it.pts[index + 1];
          it.pts.splice(index + 1, 0, [round((a[0] + b[0]) / 2), round((a[1] + b[1]) / 2)]);
          index += 1;
        }
        this._drag = { chain: it, cvertex: index, moved: false };
        return;
      }
      if (it) this._drag = { item: it, handle: hit.handle, moved: false };
      return;
    }
    if (hit.item) {
      const it = floor.items.find((i) => i.id === hit.item);
      this._emit('select', { type: 'item', id: it.id });
      this._drag = { item: it, offset: [p[0] - it.x, p[1] - it.y], moved: false };
      return;
    }
    if (hit.room) {
      const room = floor.rooms.find((r) => r.id === hit.room);
      this._emit('select', { type: 'room', id: room.id });
      this._drag = { room, start: p, orig: room.points.map((q) => [...q]), moved: false, withItems: ev.ctrlKey || ev.metaKey };
      if (this._drag.withItems) {
        this._drag.items = floor.items.filter((i) => pointInPolygon([i.x, i.y], room.points)).map((i) => ({ i, x: i.x, y: i.y }));
      }
      return;
    }
    this._emit('select', null);
    this._drag = { pan: true, x: ev.clientX, y: ev.clientY, tx: v.tx, ty: v.ty };
  }

  _pinchState() {
    const [a, b] = [...this._pointers.values()];
    const r = this.getBoundingClientRect();
    return {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      cx: (a.x + b.x) / 2 - r.left,
      cy: (a.y + b.y) / 2 - r.top,
      view: { ...this._view },
    };
  }

  _onMove(ev) {
    if (this._pointers.has(ev.pointerId)) this._pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    const p = this._toPlan(ev);
    const d = this._drag;

    if (!d) {
      if ((this.tool === 'poly' || this.tool === 'calibrate') && this._draft?.points) {
        this._draft = { ...this._draft, cursor: this.tool === 'poly' ? this._snapPt(p, ev) : p };
      }
      if (this.tool === 'place') this._hover = this._snapPt(p, ev, { vertices: false });
      return;
    }
    if (d.pinch && this._pointers.size >= 2) {
      this._userView = true;
      const now = this._pinchState();
      const k = now.dist / Math.max(1, d.dist);
      const s = Math.max(6, Math.min(600, d.view.s * k));
      const kk = s / d.view.s;
      this._view = {
        s,
        tx: now.cx - (d.cx - d.view.tx) * kk,
        ty: now.cy - (d.cy - d.view.ty) * kk,
      };
      return;
    }
    if (d.pan) {
      if (Math.hypot(ev.clientX - d.x, ev.clientY - d.y) > 5) {
        d.maybeTap = false;
        this._userView = true;
      }
      this._view = { ...this._view, tx: d.tx + ev.clientX - d.x, ty: d.ty + ev.clientY - d.y };
      return;
    }
    if (d.rect) {
      this._draft = { rect: [d.a, this._snapPt(p, ev)] };
      return;
    }
    if (d.chain) {
      // Weltpunkt → lokale Koordinate der Kette (Drehung zurückrechnen)
      const q = this._snapPt(p, ev, { vertices: false });
      const it = d.chain;
      const a = -it.rot * DEG;
      const lx = q[0] - it.x;
      const ly = q[1] - it.y;
      it.pts[d.cvertex] = [round(lx * Math.cos(a) - ly * Math.sin(a)), round(lx * Math.sin(a) + ly * Math.cos(a))];
      d.moved = true;
      this._changed(false);
      return;
    }
    if (d.vertex !== undefined) {
      d.room.points[d.vertex] = this._snapPt(p, ev);
      d.moved = true;
      this._changed(false);
      return;
    }
    if (d.room) {
      const dx = snap(p[0] - d.start[0], ev.altKey ? 0 : this._grid);
      const dy = snap(p[1] - d.start[1], ev.altKey ? 0 : this._grid);
      d.room.points = d.orig.map(([x, y]) => [round(x + dx), round(y + dy)]);
      for (const m of d.items || []) {
        m.i.x = round(m.x + dx);
        m.i.y = round(m.y + dy);
      }
      d.moved = true;
      this._changed(false);
      return;
    }
    if (d.item) {
      const it = d.item;
      if (!d.handle) {
        const step = ev.altKey ? 0 : Math.min(this._grid, 0.05);
        it.x = round(snap(p[0] - d.offset[0], step));
        it.y = round(snap(p[1] - d.offset[1], step));
        this._snapOpening(it);
      } else if (d.handle === 'rotate') {
        let a = Math.atan2(p[1] - it.y, p[0] - it.x) / DEG + 90;
        if (!ev.altKey) a = Math.round(a / 15) * 15;
        it.rot = ((a % 360) + 360) % 360;
      } else if (d.handle === 'resize') {
        const a = -it.rot * DEG;
        const lx = (p[0] - it.x) * Math.cos(a) - (p[1] - it.y) * Math.sin(a);
        const ly = (p[0] - it.x) * Math.sin(a) + (p[1] - it.y) * Math.cos(a);
        const step = ev.altKey ? 0 : 0.05;
        it.w = Math.max(0.05, round(snap(Math.abs(lx) * 2, step)));
        if (it.kind !== 'window' && it.kind !== 'door') it.d = Math.max(0.02, round(snap(Math.abs(ly) * 2, step)));
      }
      d.moved = true;
      this._changed(false);
    }
  }

  _onUp(ev) {
    this._pointers.delete(ev.pointerId);
    const d = this._drag;
    this._drag = null;
    if (!d) return;
    if (d.pinch) return;
    if (d.rect) {
      const [a, b] = this._draft?.rect || [];
      this._draft = null;
      if (a && Math.abs(b[0] - a[0]) > 0.2 && Math.abs(b[1] - a[1]) > 0.2) {
        const x0 = Math.min(a[0], b[0]);
        const x1 = Math.max(a[0], b[0]);
        const y0 = Math.min(a[1], b[1]);
        const y1 = Math.max(a[1], b[1]);
        const room = newRoom([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], `Raum ${this.floor.rooms.length + 1}`);
        this.floor.rooms.push(room);
        this._emit('select', { type: 'room', id: room.id });
        this._changed();
      }
      return;
    }
    if (d.pan && d.maybeTap && this.mode === 'live') {
      const held = performance.now() - (this._downAt?.t || 0);
      const hit = this._downHit || {};
      let target = null;
      if (hit.item) {
        const it = this.floor.items.find((i) => i.id === hit.item);
        target = it ? { type: 'item', id: it.id, entity: it.entity } : null;
      } else if (hit.room) {
        const r = this.floor.rooms.find((x) => x.id === hit.room);
        target = r ? { type: 'room', id: r.id, entity: r.presence } : null;
      }
      this._emit('pick', { target, mode: this._downAt?.button === 2 || held > 550 ? 'hold' : 'tap' });
      return;
    }
    if (d.chain && d.moved) chainNormalize(d.chain);
    if (d.moved) this._changed(true);
  }

  _finishPoly() {
    const pts = (this._draft?.points || []).filter(
      (p, i, arr) => i === 0 || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > 0.02,
    );
    if (pts.length > 3 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 0.02) pts.pop();
    this._draft = null;
    if (pts.length < 3 || Math.abs(polygonArea(pts)) < 0.05) return;
    const room = newRoom(pts, `Raum ${this.floor.rooms.length + 1}`);
    this.floor.rooms.push(room);
    this._emit('select', { type: 'room', id: room.id });
    this._changed();
  }

  _snapOpening(it) {
    if (it.kind !== 'window' && it.kind !== 'door') return;
    const near = nearestWall(this.floor, [it.x, it.y], 0.45);
    if (!near) return;
    it.x = round(near.point[0]);
    it.y = round(near.point[1]);
    // Richtung der Wand übernehmen, bisherige Orientierung (innen/außen) möglichst beibehalten
    let a = near.angle;
    if (Math.abs(((it.rot - a + 540) % 360) - 180) < 90) a += 180;
    it.rot = Math.round((((a % 360) + 360) % 360) * 10) / 10;
  }

  /** Von außen aufgerufen (Enter / Doppelklick / Esc) */
  finishDraft() {
    if (this.tool === 'poly') this._finishPoly();
  }

  cancelDraft() {
    this._draft = null;
  }

  // ---- Darstellung ---------------------------------------------------------

  render() {
    const floor = this.floor;
    const v = this._view;
    const hint = this._hint();
    return html`
      <svg
        @pointerdown=${this._onDown}
        @pointermove=${this._onMove}
        @pointerup=${this._onUp}
        @pointercancel=${this._onUp}
        @wheel=${this._onWheel}
        @dblclick=${() => this.tool === 'poly' && this._finishPoly()}
        @contextmenu=${(e) => e.preventDefault()}
      >
        <defs>
          <pattern id="g-minor" width=${this._grid * v.s} height=${this._grid * v.s} patternUnits="userSpaceOnUse" x=${v.tx} y=${v.ty}>
            <path d="M ${this._grid * v.s} 0 L 0 0 0 ${this._grid * v.s}" fill="none" stroke=${this.theme === 'day' ? '#d5dae5' : '#1c2030'} stroke-width="1" />
          </pattern>
          <pattern id="g-major" width=${v.s} height=${v.s} patternUnits="userSpaceOnUse" x=${v.tx} y=${v.ty}>
            ${this._grid * v.s >= 6 ? svg`<rect width=${v.s} height=${v.s} fill="url(#g-minor)" />` : nothing}
            <path d="M ${v.s} 0 L 0 0 0 ${v.s}" fill="none" stroke=${this.theme === 'day' ? '#c2c9d8' : '#252a3b'} stroke-width="1" />
          </pattern>
          <pattern id="p-terrace" width="1.2" height="0.14" patternUnits="userSpaceOnUse">
            <rect width="1.2" height="0.14" fill="#a07850" fill-opacity="0.22" />
            <path d="M 0 0.139 H 1.2 M 0.75 0 V 0.14" stroke="#a07850" stroke-opacity="0.7" stroke-width="0.012" />
          </pattern>
          <pattern id="p-garden" width="0.3" height="0.3" patternUnits="userSpaceOnUse">
            <rect width="0.3" height="0.3" fill="#5f8f4e" fill-opacity="0.2" />
            <path d="M 0.05 0.12 l 0.02 -0.06 M 0.09 0.13 l -0.01 -0.07 M 0.2 0.27 l 0.02 -0.06 M 0.24 0.28 l -0.01 -0.07" stroke="#7fb55c" stroke-opacity="0.75" stroke-width="0.012" stroke-linecap="round" />
          </pattern>
          <pattern id="p-balcony" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
            <rect width="0.5" height="0.5" fill="#8a90a2" fill-opacity="0.15" />
            <path d="M 0.5 0 V 0.5 H 0" fill="none" stroke="#8a90a2" stroke-opacity="0.55" stroke-width="0.012" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0" stop-color="#fff" stop-opacity="1" />
            <stop offset="1" stop-color="#fff" stop-opacity="0" />
          </radialGradient>
        </defs>
        ${this.mode === 'edit' && v.s >= 10 ? svg`<rect width="100%" height="100%" fill="url(#g-major)" />` : nothing}
        ${floor
          ? svg`<g class="world" transform="translate(${v.tx} ${v.ty}) scale(${v.s})">
              ${this._renderBackground(floor)}
              ${floor.rooms.map((r) => this._renderRoom(r))}
              ${this._renderWalls(floor)}
              ${this.mode === 'live' ? this._renderGlows(floor) : nothing}
              ${sortForDraw(floor.items, this.selection?.id).map((it) => this._renderItem(it))}
              ${this.mode === 'edit' ? floor.items.map((it) => this._renderItemLabel(it)) : nothing}
              ${this.mode === 'live' ? this._renderPeople(floor) : nothing}
              ${floor.rooms.map((r) => this._renderRoomLabel(r))}
              ${this._renderSelection(floor)}
              ${this._renderDraft()}
            </g>`
          : nothing}
      </svg>
      ${hint ? html`<div class="hint">${hint}</div>` : nothing}
      <button class="fitbtn" title="Einpassen (F)" @click=${() => {
        this._userView = false;
        this.fit();
      }}>Einpassen</button>
    `;
  }

  _hint() {
    if (this.mode !== 'edit') return '';
    switch (this.tool) {
      case 'rect':
        return 'Rechteck aufziehen · Alt = ohne Raster';
      case 'poly':
        return this._draft?.points?.length ? 'Klicken = Punkt · Startpunkt / Enter / Doppelklick = fertig · Esc = abbrechen' : 'Ersten Eckpunkt klicken';
      case 'place':
        return `${catalogEntry(this.placeType)?.label || ''} platzieren · Shift = mehrere`;
      case 'calibrate':
        return this._draft?.points?.length ? 'Zweiten Punkt klicken' : 'Maßstab: Anfang einer bekannten Strecke klicken';
      default:
        return '';
    }
  }

  _renderBackground(floor) {
    const bg = floor.background;
    if (!bg?.url || !bg.width || !bg.scale || bg.hidden) return nothing;
    if (this.mode === 'live' && !bg.showLive) return nothing;
    const w = bg.width / bg.scale;
    const h = bg.height / bg.scale;
    const x = bg.x || 0;
    const y = bg.y || 0;
    return svg`<image href=${bg.url} x=${x} y=${y} width=${w} height=${h} opacity=${bg.opacity ?? 0.5}
      transform="rotate(${bg.rotation || 0} ${x + w / 2} ${y + h / 2})" preserveAspectRatio="none" style="pointer-events:none" />`;
  }

  _roomFill(r) {
    const live = this.mode === 'live';
    if (!live) return { fill: r.color, op: 0.13 };
    const colored = !!this.plan?.settings?.colored_floors;
    const occupied = r.presence && isActive(this.hass, r.presence);
    // Raum nimmt die Mischfarbe seiner eingeschalteten Lampen an
    let n = 0;
    const sum = [0, 0, 0];
    let lvl = 0;
    for (const it of this.floor.items) {
      if (it.kind !== 'light' || !it.entity || !pointInPolygon([it.x, it.y], r.points)) continue;
      const info = lightInfo(this.hass, it.entity, it.glow);
      if (!info.on) continue;
      n++;
      lvl = Math.max(lvl, info.level);
      for (let k = 0; k < 3; k++) sum[k] += info.rgb[k];
    }
    if (n) return { fill: rgbToCss(sum.map((v) => v / n)), op: 0.1 + 0.12 * lvl };
    const base = colored ? r.color : this.theme === 'day' ? '#8a90a2' : '#7aa2f7';
    return { fill: base, op: occupied ? 0.16 : colored ? 0.06 : 0.045 };
  }

  _renderRoom(r) {
    const pts = r.points.map((p) => p.join(',')).join(' ');
    const sel = this.selection?.type === 'room' && this.selection.id === r.id;
    const kind = roomKind(r);
    const flash = this._flash === r.id;
    if (kind.outdoor) {
      // Außenbereich: Muster (Holzdielen, Rasen, Platten), gestrichelter Rand statt Wand
      const f = this.mode === 'live' ? this._roomFill(r) : null;
      return svg`<g data-room=${r.id} style="cursor:${this.mode === 'edit' && this.tool === 'select' ? 'move' : 'default'}">
        <polygon data-room=${r.id} points=${pts} fill="url(#p-${kind.id})" />
        ${f && f.op > 0.09 ? svg`<polygon points=${pts} fill=${f.fill} fill-opacity=${f.op} style="pointer-events:none" />` : nothing}
        <polygon points=${pts} fill="none" stroke=${flash ? '#2ec4b0' : sel ? r.color : kind.floor} stroke-opacity=${sel || flash ? 1 : 0.8} stroke-width=${flash ? 3 : sel ? 2 : 1.2}
          stroke-dasharray=${sel || flash ? 'none' : '5 4'} vector-effect="non-scaling-stroke" style="pointer-events:none" />
      </g>`;
    }
    const f = this._roomFill(r);
    const stroke = this.mode === 'live' && !this.plan?.settings?.colored_floors ? '#3a4160' : r.color;
    return svg`<polygon data-room=${r.id} points=${pts} fill=${f.fill} fill-opacity=${flash ? Math.max(f.op, 0.2) : f.op}
      class=${flash ? 'flash' : ''} stroke=${flash ? '#2ec4b0' : stroke} stroke-opacity=${sel || flash ? 1 : 0.55} stroke-width=${flash ? 3 : sel ? 2 : 1} vector-effect="non-scaling-stroke"
      style="cursor:${this.mode === 'edit' && this.tool === 'select' ? 'move' : 'default'}" />`;
  }

  _renderRoomLabel(r) {
    const c = centroid(r.points);
    const fs = 12 / this._view.s;
    if (this._view.s < 14) return nothing;
    const area = Math.abs(polygonArea(r.points));
    return svg`<text class="room-label" x=${c[0]} y=${c[1]} text-anchor="middle" font-size=${fs} stroke-width=${3 / this._view.s}>
      <tspan x=${c[0]} dy="0">${r.name}</tspan>
      ${this.mode === 'edit' ? svg`<tspan x=${c[0]} dy=${fs * 1.25} fill-opacity="0.6" font-size=${fs * 0.85}>${area.toFixed(1)} m²</tspan>` : nothing}
    </text>`;
  }

  _renderWalls(floor) {
    const t = floor.wall_thickness;
    const color = this.theme === 'day' ? '#5b6577' : '#3a4160';
    const rail = this.theme === 'day' ? '#8a90a2' : '#7dcfff';
    return svg`<g style="pointer-events:none">${deriveWalls(floor).map(
      (w) => svg`<line x1=${w.a[0]} y1=${w.a[1]} x2=${w.b[0]} y2=${w.b[1]} stroke=${color} stroke-width=${t} stroke-linecap="square" />`,
    )}${deriveRailings(floor).map(
      (w) => svg`<line x1=${w.a[0]} y1=${w.a[1]} x2=${w.b[0]} y2=${w.b[1]} stroke=${rail} stroke-opacity="0.75" stroke-width="0.05" stroke-linecap="square" />`,
    )}</g>`;
  }

  _renderGlows(floor) {
    const lights = floor.items.filter((it) => it.kind === 'light' && it.entity);
    const parts = [];
    const defs = [];
    for (const it of lights) {
      const info = lightInfo(this.hass, it.entity, it.glow);
      if (!info.on) continue;
      const c = rgbToCss(info.rgb);
      const gid = `gl-${it.id}`;
      defs.push(svg`<radialGradient id=${gid}>
        <stop offset="0" stop-color=${c} stop-opacity=${0.55 * info.level + 0.1} />
        <stop offset="0.45" stop-color=${c} stop-opacity=${0.22 * info.level + 0.04} />
        <stop offset="1" stop-color=${c} stop-opacity="0" />
      </radialGradient>`);
      // Licht bleibt im eigenen Raum (Wände schirmen ab)
      const room = roomAt(floor, [it.x, it.y]);
      const clip = room ? `url(#cl-${room.id})` : null;
      if (room && !defs.some((d) => d.__room === room.id)) {
        const cp = svg`<clipPath id=${`cl-${room.id}`}><polygon points=${room.points.map((q) => q.join(',')).join(' ')} /></clipPath>`;
        cp.__room = room.id;
        defs.push(cp);
      }
      if (it.type === 'strip') {
        parts.push(svg`<g clip-path=${clip || nothing}><g transform="translate(${it.x} ${it.y}) rotate(${it.rot})">
          <ellipse cx="0" cy="0.25" rx=${it.w / 2 + 0.55} ry="0.75" fill="url(#${gid})" />
        </g></g>`);
      } else {
        const r = (it.type === 'bulb' || it.type === 'table_lamp' ? 1.1 : 1.8) + 0.5 * info.level;
        parts.push(svg`<circle clip-path=${clip || nothing} cx=${it.x} cy=${it.y} r=${r} fill="url(#${gid})" />`);
      }
    }
    return svg`<g style="pointer-events:none"><defs>${defs}</defs>${parts}</g>`;
  }

  _renderPeople(floor) {
    const shown = new Set();
    const out = [];
    const person = (x, y, color, key) => {
      if (shown.has(key)) return;
      shown.add(key);
      const s = 0.42;
      out.push(svg`<g transform="translate(${x} ${y + 0.75})" style="pointer-events:none">
        <circle r=${s * 0.95} fill=${color} class="pulse" />
        <circle cy=${-s * 0.45} r=${s * 0.28} fill=${color} />
        <path d="M ${-s * 0.5} ${s * 0.55} Q 0 ${-s * 0.25} ${s * 0.5} ${s * 0.55} Z" fill=${color} />
      </g>`);
    };
    for (const r of floor.rooms) {
      if (r.presence && isActive(this.hass, r.presence)) {
        const c = centroid(r.points);
        person(c[0], c[1], '#73daca', r.id);
      }
    }
    for (const it of floor.items) {
      if (it.kind !== 'sensor' || it.show !== 'person' || !it.entity || !isActive(this.hass, it.entity)) continue;
      const room = roomAt(floor, [it.x, it.y]);
      const c = room ? centroid(room.points) : [it.x, it.y];
      person(c[0], c[1], '#73daca', room?.id || it.id);
    }
    return out;
  }

  _renderItem(it) {
    const live = this.mode === 'live';
    const s = this._view.s;
    const stroke = it.color || '#8a90a2';
    const unavailable = live && isUnavailable(this.hass, it.entity);
    const sw = 1;
    const cursor = live ? (it.entity ? 'pointer' : 'default') : this.tool === 'select' ? 'move' : 'default';
    let body;
    switch (it.kind) {
      case 'light': {
        const info = live ? lightInfo(this.hass, it.entity, it.glow) : { on: false, rgb: [0.85, 0.86, 0.91], level: 0 };
        const c = info.on ? rgbToCss(info.rgb) : live ? '#3a3f55' : '#d8dce8';
        if (it.type === 'chain') {
          // Lichterkette: Linienzug mit Lämpchen alle ~15 cm, dicke unsichtbare Trefferfläche
          const pts = it.pts || [];
          const d = pts.map((p) => p.join(',')).join(' ');
          const dots = [];
          for (let i = 1; i < pts.length; i++) {
            const [ax, ay] = pts[i - 1];
            const [bx, by] = pts[i];
            const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 0.15));
            for (let k = i === 1 ? 0 : 1; k <= n; k++) dots.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
          }
          const on = info.on;
          body = svg`<polyline points=${d} fill="none" stroke="transparent" stroke-width="14" vector-effect="non-scaling-stroke" />
            ${on ? svg`<polyline points=${d} fill="none" stroke=${c} stroke-opacity="0.35" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />` : nothing}
            <polyline points=${d} fill="none" stroke=${on ? c : '#8a90a2'} stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
            ${dots.map(([x, y]) => svg`<circle cx=${x} cy=${y} r="0.03" fill=${on ? '#fff8e6' : live ? '#3a3f55' : '#d8dce8'} />`)}`;
        } else if (it.type === 'strip') {
          body = svg`<rect x=${-it.w / 2} y=${-Math.max(it.d, 0.04) / 2} width=${it.w} height=${Math.max(it.d, 0.04)} rx="0.02"
            fill=${c} stroke=${info.on ? c : '#8a90a2'} stroke-width=${sw} vector-effect="non-scaling-stroke" />`;
        } else {
          const r = Math.max(it.w / 2, 0.11);
          body = svg`
            <circle r=${r} fill=${info.on ? c : this.theme === 'day' ? '#ffffff' : '#1f2335'} stroke=${info.on ? c : '#8a90a2'} stroke-width=${1.2} vector-effect="non-scaling-stroke" />
            <path d="M ${-r * 0.55} 0 H ${r * 0.55} M 0 ${-r * 0.55} V ${r * 0.55}" stroke=${info.on ? '#13141c' : '#8a90a2'} stroke-width="1" vector-effect="non-scaling-stroke" />`;
        }
        break;
      }
      case 'window': {
        const open = live && isActive(this.hass, it.entity);
        const c = open ? '#ff9e64' : stroke;
        const th = Math.max(it.d, 0.08);
        const cover = windowCover(this.floor, it);
        const closed = live && cover ? coverClosed(this.hass, cover) : 0;
        body = svg`
          <rect x=${-it.w / 2} y=${-th / 2} width=${it.w} height=${th} fill=${this.theme === 'day' ? '#ffffff' : '#13141c'} stroke=${c} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          <line x1=${-it.w / 2} y1="0" x2=${it.w / 2} y2="0" stroke=${c} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          ${closed > 0.02
            ? svg`<rect x=${-it.w / 2} y=${-th / 2} width=${it.w} height=${th} fill="#8a90a2" opacity=${0.25 + 0.7 * closed} />
                <line x1=${-it.w / 2} y1="0" x2=${-it.w / 2 + it.w * closed} y2="0" stroke="#c0caf5" stroke-width="2.5" vector-effect="non-scaling-stroke" />`
            : nothing}
          ${!live && cover ? svg`<circle cx=${it.w / 2 - 0.08} cy="0" r="0.05" fill="#8a90a2" />` : nothing}
          ${open
            ? svg`<path d="M ${-it.w / 2} 0 L ${-it.w / 2 + 0.1} ${it.invert ? -0.35 : 0.35} L ${it.w / 2 - 0.1} ${it.invert ? -0.35 : 0.35} L ${it.w / 2} 0" fill="none" stroke=${c} stroke-dasharray="3 2" stroke-width="1.2" vector-effect="non-scaling-stroke" />`
            : nothing}`;
        break;
      }
      case 'door': {
        if (it.type === 'passage') {
          const th = Math.max(it.d, 0.08);
          body = svg`<rect x=${-it.w / 2} y=${-th / 2} width=${it.w} height=${th} fill=${this.theme === 'day' ? '#ffffff' : '#13141c'}
            stroke=${stroke} stroke-opacity="0.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />`;
          break;
        }
        const open = live ? isActive(this.hass, it.entity) : true;
        const hs = it.hinge === 'right' ? 1 : -1;
        const ds = it.invert ? -1 : 1;
        const hx = hs * (it.w / 2);
        const L = it.w;
        const ang = open ? 80 * DEG : 4 * DEG;
        const ex = hx - hs * L * Math.cos(ang);
        const ey = ds * L * Math.sin(ang);
        const c = live && open ? '#ff9e64' : stroke;
        const th = Math.max(it.d, 0.08);
        const heavy = it.type === 'front_door';
        const glass = it.type === 'patio_door';
        body = svg`
          <rect x=${-it.w / 2} y=${-th / 2} width=${it.w} height=${th} fill=${glass ? '#7dcfff' : this.theme === 'day' ? '#ffffff' : '#13141c'} fill-opacity=${glass ? 0.25 : 1} stroke="none" />
          <line x1=${hx} y1="0" x2=${ex} y2=${ey} stroke=${c} stroke-width=${heavy ? 3.2 : 2} stroke-opacity=${it.type === 'door' && live ? 0.55 : 1} vector-effect="non-scaling-stroke" />
          ${!live
            ? svg`<path d="M ${hx - hs * L} 0 A ${L} ${L} 0 0 ${hs * ds > 0 ? 0 : 1} ${hx} ${ds * L}" fill="none" stroke=${c} stroke-opacity="0.45" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />`
            : nothing}`;
        break;
      }
      case 'sensor': {
        const on = live && it.entity && isActive(this.hass, it.entity);
        const r = Math.max(0.09, it.w / 2);
        body = svg`
          ${on ? svg`<circle r=${r * 2.6} fill=${it.color} class="pulse" />` : nothing}
          <circle r=${r} fill=${on ? it.color : this.theme === 'day' ? '#ffffff' : '#1f2335'} stroke=${it.color} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          ${live && it.entity && (it.show === 'value' || domainOf(it.entity) === 'sensor') && s > 20
            ? svg`<text class="item-label" y=${-r - 4 / s} text-anchor="middle" font-size=${11 / s} font-weight="700">${formatState(this.hass, it.entity)}</text>`
            : nothing}`;
        break;
      }
      default:
        body = this._furnitureSymbol(it, live);
    }
    return svg`<g data-item=${it.id} transform="translate(${it.x} ${it.y}) rotate(${it.rot})" style="cursor:${cursor}" opacity=${unavailable ? 0.45 : 1}>
      ${body}
    </g>`;
  }

  _renderItemLabel(it) {
    const s = this._view.s;
    if (it.kind !== 'furniture' || it.type === 'rug') return nothing;
    const vertical = Math.abs(Math.sin(it.rot * DEG)) > 0.7;
    const long = vertical ? it.d : it.w;
    const short = vertical ? it.w : it.d;
    if (long * s < 46 || short * s < 16) return nothing;
    const fs = Math.min(10 / s, short * 0.4);
    return svg`<text class="item-label" x=${it.x} y=${it.y} text-anchor="middle" dominant-baseline="central" font-size=${fs}>${it.name}</text>`;
  }

  _furnitureSymbol(it, live) {
    const W = it.w;
    const D = it.d;
    const c = it.color || '#8a90a2';
    const dark = this.theme !== 'day';
    const fillOp = dark ? 0.2 : 0.35;
    const base = svg`<rect x=${-W / 2} y=${-D / 2} width=${W} height=${D} rx=${Math.min(0.04, W / 8, D / 8)} fill=${c} fill-opacity=${fillOp}
      stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />`;
    const line = (x1, y1, x2, y2) => svg`<line x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke=${c} stroke-opacity="0.8" stroke-width="1" vector-effect="non-scaling-stroke" />`;
    const rect = (x, y, w, h, op = 0.25) => svg`<rect x=${x} y=${y} width=${w} height=${h} rx="0.02" fill=${c} fill-opacity=${op} stroke=${c} stroke-opacity="0.8" stroke-width="1" vector-effect="non-scaling-stroke" />`;
    let extra = nothing;
    switch (it.type) {
      case 'sofa':
      case 'armchair': {
        const arm = Math.min(0.18, W * 0.12);
        extra = svg`${rect(-W / 2, -D / 2, W, D * 0.22)}${rect(-W / 2, -D / 2, arm, D)}${rect(W / 2 - arm, -D / 2, arm, D)}`;
        break;
      }
      case 'bed':
      case 'bed_single': {
        const n = it.type === 'bed' ? 2 : 1;
        const pw = W / n - 0.15;
        extra = svg`${line(-W / 2, -D / 2 + 0.08, W / 2, -D / 2 + 0.08)}${Array.from({ length: n }, (_, i) =>
          rect(-W / 2 + (W / n) * i + 0.075, -D / 2 + 0.14, pw, 0.38, 0.35),
        )}${line(-W / 2, -D / 2 + 0.75, W / 2, -D / 2 + 0.75)}`;
        break;
      }
      case 'table':
      case 'desk':
      case 'coffee_table':
        extra = rect(-W / 2 + 0.05, -D / 2 + 0.05, W - 0.1, D - 0.1, 0.08);
        break;
      case 'chair':
        extra = rect(-W / 2, -D / 2, W, 0.08);
        break;
      case 'wardrobe':
        extra = svg`${line(0, -D / 2, 0, D / 2)}${line(-W / 2, -D / 2, W / 2, D / 2)}${line(W / 2, -D / 2, -W / 2, D / 2)}`;
        break;
      case 'shelf':
        extra = line(-W / 2, 0, W / 2, 0);
        break;
      case 'tv': {
        const on = live && isActive(this.hass, it.entity);
        extra = svg`<rect x=${-W / 2} y=${D / 2 - 0.02} width=${W} height="0.05" fill=${on ? '#7aa2f7' : c} />
          ${on ? svg`<path d="M ${-W / 2} ${D / 2} L ${-W * 0.8} ${D / 2 + 1.2} L ${W * 0.8} ${D / 2 + 1.2} L ${W / 2} ${D / 2} Z" fill="#7aa2f7" fill-opacity="0.12" />` : nothing}`;
        break;
      }
      case 'kitchen':
        extra = svg`${line(-W / 2, D / 2 - 0.06, W / 2, D / 2 - 0.06)}`;
        break;
      case 'bathtub':
        extra = svg`<rect x=${-W / 2 + 0.07} y=${-D / 2 + 0.07} width=${W - 0.14} height=${D - 0.14} rx=${Math.min(W, D) * 0.3} fill="#7dcfff" fill-opacity="0.15" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
        break;
      case 'shower':
        extra = svg`${line(-W / 2, -D / 2, W / 2, D / 2)}${line(W / 2, -D / 2, -W / 2, D / 2)}`;
        break;
      case 'toilet':
        extra = svg`${rect(-W / 2, -D / 2, W, 0.18)}<ellipse cx="0" cy=${D * 0.12} rx=${W * 0.42} ry=${D * 0.3} fill="none" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
        break;
      case 'sink':
        extra = svg`<ellipse cx="0" cy="0.02" rx=${W * 0.35} ry=${D * 0.3} fill="none" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
        break;
      case 'sofa_l':
      case 'sofa_l_left': {
        // L-Form wie in 3D: Lehne hinten und an der Eckseite
        const m = it.type === 'sofa_l_left' ? -1 : 1;
        const dm = Math.min(0.95, D * 0.55, W * 0.45);
        const pts = [
          [-W / 2, -D / 2],
          [W / 2, -D / 2],
          [W / 2, D / 2],
          [W / 2 - dm, D / 2],
          [W / 2 - dm, -D / 2 + dm],
          [-W / 2, -D / 2 + dm],
        ].map(([x, y]) => `${x * m},${y}`);
        const bx = m > 0 ? W / 2 - 0.2 : -W / 2;
        return svg`<polygon points=${pts.join(' ')} fill=${c} fill-opacity=${fillOp} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          ${rect(-W / 2, -D / 2, W, 0.2)}${rect(bx, -D / 2, 0.2, D)}`;
      }
      case 'echo_dot3':
      case 'echo_dot4':
      case 'echo4':
      case 'echo_studio': {
        const r = Math.min(W, D) / 2;
        const on = live && glowActive(this.hass, it.entity);
        return svg`<circle r=${r} fill=${c} fill-opacity=${fillOp + 0.2} stroke=${on ? '#2ac3de' : c} stroke-width=${on ? 2.5 : 1.1} vector-effect="non-scaling-stroke" />
          ${on ? svg`<circle r=${r * 2.2} fill="#2ac3de" fill-opacity="0.15" />` : nothing}`;
      }
      case 'radiator':
      case 'towel_radiator': {
        const on = live && glowActive(this.hass, it.entity);
        const hot = on ? '#ff9e64' : c;
        const n = Math.max(3, Math.round(W / 0.1));
        const ribs = Array.from({ length: n - 1 }, (_, i) => line(-W / 2 + ((i + 1) * W) / n, -D / 2, -W / 2 + ((i + 1) * W) / n, D / 2));
        return svg`<rect x=${-W / 2} y=${-D / 2} width=${W} height=${D} fill=${hot} fill-opacity=${on ? 0.55 : fillOp} stroke=${hot} stroke-width="1.1" vector-effect="non-scaling-stroke" />${ribs}
          ${on ? svg`<rect x=${-W / 2 - 0.15} y=${-D / 2 - 0.15} width=${W + 0.3} height=${D + 0.3} rx="0.15" fill="#ff9e64" fill-opacity="0.12" />` : nothing}`;
      }
      case 'solar': {
        // Draufsicht: Panel um die Neigung verkürzt, Zellraster
        const dd = D * Math.cos(((it.tilt ?? 30) * Math.PI) / 180);
        const cols = Math.max(2, Math.round(W / 0.17));
        const rows = Math.max(2, Math.round(D / 0.17));
        const grid = [];
        for (let i = 1; i < cols; i++) grid.push(line(-W / 2 + (i * W) / cols, -dd / 2, -W / 2 + (i * W) / cols, dd / 2));
        for (let j = 1; j < rows; j++) grid.push(line(-W / 2, -dd / 2 + (j * dd) / rows, W / 2, -dd / 2 + (j * dd) / rows));
        return svg`<rect x=${-W / 2} y=${-dd / 2} width=${W} height=${dd} fill=${c} fill-opacity="0.55" stroke="#c0caf5" stroke-width="1.2" vector-effect="non-scaling-stroke" />
          <g stroke-opacity="0.5">${grid}</g>
          <line x1=${-W / 2} y1=${dd / 2} x2=${W / 2} y2=${dd / 2} stroke="#e0af68" stroke-width="2" vector-effect="non-scaling-stroke" />`;
      }
      case 'piano':
        extra = svg`${rect(-W / 2 + 0.04, D / 2 - D * 0.42, W - 0.08, D * 0.36, 0.5)}`;
        break;
      case 'plant':
      case 'table_plant':
      case 'cactus':
      case 'snake_plant':
      case 'vase':
        return svg`<circle r=${Math.min(W, D) / 2} fill=${c} fill-opacity=${fillOp + 0.1} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <circle r=${Math.min(W, D) / 5} fill="none" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
      case 'dragon_tree':
      case 'palm':
      case 'monstera': {
        // Blätter als Strahlen von der Mitte
        const r = Math.min(W, D) / 2;
        const n = it.type === 'monstera' ? 7 : 9;
        const rays = Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2;
          return line(0, 0, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
        });
        return svg`<circle r=${r} fill=${c} fill-opacity=${fillOp} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />${rays}
          <circle r=${r * 0.25} fill=${c} fill-opacity="0.4" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
      }
      case 'round_table':
      case 'side_table':
        return svg`<ellipse rx=${W / 2} ry=${D / 2} fill=${c} fill-opacity=${fillOp} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <ellipse rx=${W / 2 - 0.05} ry=${D / 2 - 0.05} fill="none" stroke=${c} stroke-opacity="0.6" stroke-width="1" vector-effect="non-scaling-stroke" />`;
      case 'office_chair':
        return svg`<circle r=${Math.min(W, D) / 2} fill="none" stroke=${c} stroke-opacity="0.6" stroke-width="1" vector-effect="non-scaling-stroke" />
          <rect x=${-W * 0.38} y=${-D * 0.36} width=${W * 0.76} height=${D * 0.72} rx="0.06" fill=${c} fill-opacity=${fillOp + 0.1} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          ${rect(-W * 0.36, -D * 0.42, W * 0.72, 0.07)}`;
      case 'dog_bed':
        return svg`<ellipse rx=${W / 2} ry=${D / 2} fill=${c} fill-opacity=${fillOp} stroke=${c} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <ellipse rx=${W * 0.33} ry=${D * 0.3} fill=${c} fill-opacity="0.3" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
      case 'dartboard':
        return svg`${base}<circle r=${Math.min(W, 0.2)} fill="none" stroke="#f7768e" stroke-width="1" vector-effect="non-scaling-stroke" />`;
      case 'washer':
        extra = svg`<circle r=${Math.min(W, D) * 0.3} fill="none" stroke=${c} stroke-width="1" vector-effect="non-scaling-stroke" />`;
        break;
      case 'aquarium':
        extra = svg`<rect x=${-W / 2 + 0.03} y=${-D / 2 + 0.03} width=${W - 0.06} height=${D - 0.06} fill="#2ac3de" fill-opacity="0.25" />`;
        break;
      case 'monitor':
        extra = svg`<rect x=${-W / 2} y=${-0.02} width=${W} height="0.03" fill=${c} />`;
        break;
      case 'gas_grill':
        extra = svg`${rect(-W * 0.31, -D / 2, W * 0.62, D, 0.3)}${line(-W * 0.2, 0, W * 0.2, 0)}`;
        break;
      case 'nightstand':
      case 'dresser':
      case 'sideboard':
      case 'kitchen_wall':
        extra = line(-W / 2, D / 2 - 0.04, W / 2, D / 2 - 0.04);
        break;
      case 'wall_mirror':
      case 'picture':
        extra = svg`<rect x=${-W / 2} y=${-D / 2} width=${W} height=${D} fill=${it.type === 'wall_mirror' ? '#c0caf5' : c} fill-opacity="0.6" />`;
        break;
      case 'printer3d':
        extra = svg`${rect(-W / 2 + 0.06, -D / 2 + 0.06, W - 0.12, D - 0.12, 0.1)}${line(-W / 2 + 0.03, 0, W / 2 - 0.03, 0)}`;
        break;
      default:
        break;
    }
    return svg`${base}${extra}`;
  }

  _renderSelection(floor) {
    if (this.mode !== 'edit' || !this.selection) return nothing;
    const s = this._view.s;
    const hr = 6 / s;
    const handle = (x, y, kind, index = -1, color = '#2ec4b0', shape = 'circle') =>
      shape === 'circle'
        ? svg`<circle data-handle=${kind} data-index=${index} cx=${x} cy=${y} r=${hr} fill="#13141c" stroke=${color} stroke-width="2" vector-effect="non-scaling-stroke" style="cursor:pointer" />`
        : svg`<rect data-handle=${kind} data-index=${index} x=${x - hr} y=${y - hr} width=${hr * 2} height=${hr * 2} fill="#13141c" stroke=${color} stroke-width="2" vector-effect="non-scaling-stroke" style="cursor:nwse-resize" />`;

    if (this.selection.type === 'room') {
      const r = floor.rooms.find((x) => x.id === this.selection.id);
      if (!r) return nothing;
      const n = r.points.length;
      const dims = [];
      const mids = [];
      for (let i = 0; i < n; i++) {
        const a = r.points[i];
        const b = r.points[(i + 1) % n];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const mx = (a[0] + b[0]) / 2;
        const my = (a[1] + b[1]) / 2;
        const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        const flip = ang > 90 || ang < -90 ? 180 : 0;
        if (len * s > 50) {
          dims.push(svg`<text class="dim" font-size=${10.5 / s} stroke-width=${3 / s} text-anchor="middle"
            transform="translate(${mx} ${my}) rotate(${ang + flip}) translate(0 ${-7 / s})">${len.toFixed(2)} m</text>`);
        }
        mids.push(svg`<circle data-handle="mid" data-index=${i} cx=${mx} cy=${my} r=${hr * 0.7} fill="#2ec4b0" fill-opacity="0.5" style="cursor:copy" />`);
      }
      return svg`${dims}${mids}${r.points.map((p, i) => handle(p[0], p[1], 'vertex', i))}`;
    }

    const it = floor.items.find((x) => x.id === this.selection.id);
    if (!it) return nothing;
    if (it.type === 'chain') {
      const wp = chainWorld(it);
      const mids = [];
      const dims = [];
      for (let i = 1; i < wp.length; i++) {
        const [ax, ay] = wp[i - 1];
        const [bx, by] = wp[i];
        const len = Math.hypot(bx - ax, by - ay);
        mids.push(svg`<circle data-handle="cmid" data-index=${i - 1} cx=${(ax + bx) / 2} cy=${(ay + by) / 2} r=${hr * 0.7} fill="#2ec4b0" fill-opacity="0.5" style="cursor:copy" />`);
        if (len * s > 50) {
          const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
          const flip = ang > 90 || ang < -90 ? 180 : 0;
          dims.push(svg`<text class="dim" font-size=${10.5 / s} stroke-width=${3 / s} text-anchor="middle"
            transform="translate(${(ax + bx) / 2} ${(ay + by) / 2}) rotate(${ang + flip}) translate(0 ${-8 / s})">${len.toFixed(2)} m</text>`);
        }
      }
      return svg`${dims}${mids}${wp.map((p, i) => handle(p[0], p[1], 'cvertex', i))}`;
    }
    const corners = itemCorners(it);
    const a = it.rot * DEG;
    const rx = it.x + Math.sin(a) * (it.d / 2 + 22 / s);
    const ry = it.y - Math.cos(a) * (it.d / 2 + 22 / s);
    const topMid = [it.x + Math.sin(a) * (it.d / 2), it.y - Math.cos(a) * (it.d / 2)];
    return svg`
      <polygon points=${corners.map((p) => p.join(',')).join(' ')} fill="none" stroke="#2ec4b0" stroke-dasharray="4 3" stroke-width="1.5" vector-effect="non-scaling-stroke" style="pointer-events:none" />
      <line x1=${topMid[0]} y1=${topMid[1]} x2=${rx} y2=${ry} stroke="#2ec4b0" stroke-width="1" vector-effect="non-scaling-stroke" />
      ${handle(rx, ry, 'rotate', -1, '#bb9af7')}
      ${handle(corners[2][0], corners[2][1], 'resize', -1, '#2ec4b0', 'rect')}
      <text class="dim" font-size=${10 / s} stroke-width=${3 / s} x=${corners[2][0] + 10 / s} y=${corners[2][1] + 14 / s}>${it.w.toFixed(2)} × ${it.d.toFixed(2)} m</text>`;
  }

  _renderDraft() {
    const d = this._draft;
    if (!d) return this._renderPlaceGhost();
    if (d.rect) {
      const [a, b] = d.rect;
      const x = Math.min(a[0], b[0]);
      const y = Math.min(a[1], b[1]);
      const w = Math.abs(b[0] - a[0]);
      const h = Math.abs(b[1] - a[1]);
      const s = this._view.s;
      return svg`<rect x=${x} y=${y} width=${w} height=${h} fill="#2ec4b0" fill-opacity="0.12" stroke="#2ec4b0" stroke-width="1.5" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
        <text class="dim" x=${x + w / 2} y=${y - 6 / s} text-anchor="middle" font-size=${11 / s} stroke-width=${3 / s}>${w.toFixed(2)} × ${h.toFixed(2)} m</text>`;
    }
    if (d.points) {
      const pts = [...d.points, ...(d.cursor ? [d.cursor] : [])];
      const color = this.tool === 'calibrate' ? '#e0af68' : '#2ec4b0';
      const s = this._view.s;
      const last = pts.length >= 2 ? Math.hypot(pts[pts.length - 1][0] - pts[pts.length - 2][0], pts[pts.length - 1][1] - pts[pts.length - 2][1]) : 0;
      return svg`<polyline points=${pts.map((p) => p.join(',')).join(' ')} fill=${this.tool === 'poly' ? '#2ec4b0' : 'none'} fill-opacity="0.08" stroke=${color} stroke-width="1.5" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
        ${d.points.map((p) => svg`<circle cx=${p[0]} cy=${p[1]} r=${4 / s} fill=${color} />`)}
        ${d.cursor && last ? svg`<text class="dim" x=${d.cursor[0] + 8 / s} y=${d.cursor[1] - 8 / s} font-size=${11 / s} stroke-width=${3 / s}>${last.toFixed(2)} m</text>` : nothing}`;
    }
    return nothing;
  }

  _renderPlaceGhost() {
    if (this.tool !== 'place' || !this._hover || !this.placeType) return nothing;
    const c = catalogEntry(this.placeType);
    return svg`<rect x=${this._hover[0] - c.w / 2} y=${this._hover[1] - c.d / 2} width=${c.w} height=${Math.max(c.d, 0.05)}
      fill=${c.color} fill-opacity="0.25" stroke=${c.color} stroke-dasharray="4 3" vector-effect="non-scaling-stroke" style="pointer-events:none" />`;
  }
}

const DRAW_ORDER = { furniture: 1, window: 2, door: 2, light: 3, sensor: 4 };
function sortForDraw(items, selectedId) {
  return [...items].sort((a, b) => {
    if (a.id === selectedId) return 1;
    if (b.id === selectedId) return -1;
    const ra = a.type === 'rug' ? 0 : DRAW_ORDER[a.kind] ?? 1;
    const rb = b.type === 'rug' ? 0 : DRAW_ORDER[b.kind] ?? 1;
    return ra - rb || a.z + a.h - (b.z + b.h);
  });
}

if (!customElements.get('p3d-plan2d')) customElements.define('p3d-plan2d', Plan2D);

export { projectToSegment };
