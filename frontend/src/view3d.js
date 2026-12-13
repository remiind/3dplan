// Lit-Hülle um die three.js-Szene, damit Panel und Karte sie gleich verwenden.
import { LitElement, html, css } from 'lit';
import { Scene3D } from './scene3d.js';

export class View3D extends LitElement {
  static properties = {
    plan: { attribute: false },
    hass: { attribute: false },
    floorId: { type: String },
    theme: { type: String },
    quality: { type: String },
    labels: { type: Boolean },
    walls: { type: String },
    selection: { type: String },
    camera: { type: String },
    controls: { type: Boolean },
    revision: { type: Number },
  };

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      isolation: isolate;
      background: #0d1119;
    }
    .stage {
      position: absolute;
      inset: 0;
    }
    .tools {
      position: absolute;
      right: 12px;
      bottom: 12px;
      display: flex;
      gap: 6px;
      z-index: 2;
    }
    .tools button {
      min-width: 32px;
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
    .tools button:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent, #2ec4b0);
    }
    .err {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      color: var(--p3d-muted, #8fa0b4);
      font: 13px var(--p3d-font, system-ui, sans-serif);
      padding: 20px;
      text-align: center;
    }
  `;

  constructor() {
    super();
    this.floorId = 'all';
    this.theme = 'neon';
    this.quality = 'auto';
    this.labels = true;
    this.walls = 'full';
    this.camera = 'iso';
    this.controls = true;
    this.revision = 0;
    this._error = null;
  }

  render() {
    return html`
      <div class="stage"></div>
      ${this._error ? html`<div class="err">3D-Ansicht nicht verfügbar: ${this._error}</div>` : ''}
      ${this.controls
        ? html`<div class="tools">
            <button title="Wände: voll / niedrig / aus" @click=${this._cycleWalls}>Wände: ${{ full: 'voll', low: 'niedrig', off: 'aus' }[this.walls] || 'voll'}</button>
            <button title="Schräg von oben" @click=${() => this.scene?.fit('iso')}>3D</button>
            <button title="Von oben" @click=${() => this.scene?.fit('top')}>Top</button>
          </div>`
        : ''}
    `;
  }

  firstUpdated() {
    try {
      this.scene = new Scene3D(this.renderRoot.querySelector('.stage'), {
        theme: this.theme,
        quality: this.quality,
        labels: this.labels,
        walls: this.walls,
        onPick: (target, mode) => this.dispatchEvent(new CustomEvent('pick', { detail: { target, mode }, bubbles: true, composed: true })),
      });
    } catch (e) {
      this._error = e?.message || String(e);
      this.requestUpdate();
      return;
    }
    if (this.plan) {
      this.scene.setPlan(this.plan, this.floorId);
      this.scene.fit(this.camera);
    }
    if (this.hass) this.scene.setHass(this.hass);
  }

  updated(changed) {
    const s = this.scene;
    if (!s) return;
    if (changed.has('theme') || changed.has('labels') || changed.has('walls')) {
      if (changed.get('theme') !== undefined || changed.get('labels') !== undefined || changed.get('walls') !== undefined) {
        s.setOptions({ theme: this.theme, labels: this.labels, walls: this.walls });
      }
    }
    if (changed.has('plan') || changed.has('floorId') || changed.has('revision')) {
      if (this.plan) {
        const fresh = changed.has('plan') && changed.get('plan')?.id !== this.plan.id;
        s.setPlan(this.plan, this.floorId);
        if (fresh || changed.has('floorId')) s.fit(this.camera);
      }
    }
    if (changed.has('hass') && this.hass) s.setHass(this.hass);
    if (changed.has('selection')) s.setSelection(this.selection || null);
  }

  _cycleWalls() {
    const order = ['full', 'low', 'off'];
    this.walls = order[(order.indexOf(this.walls) + 1) % order.length];
  }

  fit(view) {
    this.scene?.fit(view || this.camera);
  }

  focusRoom(room) {
    this.scene?.focusRoom(room);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.scene?.dispose();
    this.scene = null;
  }

  connectedCallback() {
    super.connectedCallback();
    // nach erneutem Einhängen (z. B. Dashboard-Wechsel) Szene neu aufbauen
    if (this.hasUpdated && !this.scene) this.firstUpdated();
  }
}

if (!customElements.get('p3d-view3d')) customElements.define('p3d-view3d', View3D);
