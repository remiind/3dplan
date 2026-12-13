// Kleine Entitäts-Auswahl mit Suche (unabhängig von HA-internen Komponenten).
import { LitElement, html, css, nothing } from 'lit';
import { controlStyles } from './theme.js';
import { domainOf, friendlyName, formatState } from './ha.js';

export class EntityPicker extends LitElement {
  static properties = {
    hass: { attribute: false },
    value: { type: String },
    domains: { attribute: false },
    placeholder: { type: String },
    _open: { state: true },
    _q: { state: true },
    _all: { state: true },
  };

  static styles = [
    controlStyles,
    css`
      :host {
        display: block;
        position: relative;
      }
      .wrap {
        position: relative;
      }
      input {
        padding-right: 54px !important;
      }
      .clear,
      .toggle {
        position: absolute;
        top: 6px;
        height: 22px;
        width: 22px;
        border: none;
        background: none;
        color: var(--p3d-muted);
        border-radius: 4px;
      }
      .clear {
        right: 26px;
      }
      .toggle {
        right: 4px;
      }
      .clear:hover,
      .toggle:hover {
        color: var(--p3d-text);
        background: var(--p3d-hover);
      }
      .list {
        position: absolute;
        z-index: 20;
        left: 0;
        right: 0;
        top: 38px;
        max-height: 260px;
        overflow: auto;
        background: var(--p3d-panel);
        border: 1px solid var(--p3d-border);
        border-radius: var(--p3d-radius);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        padding: 4px;
      }
      .opt {
        display: flex;
        flex-direction: column;
        gap: 1px;
        width: 100%;
        text-align: left;
        border: none;
        background: none;
        padding: 6px 8px;
        border-radius: 5px;
      }
      .opt:hover,
      .opt.sel {
        background: var(--p3d-accent-soft);
      }
      .opt b {
        font-weight: 400;
        color: var(--p3d-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .opt small {
        color: var(--p3d-muted);
        font-size: 10.5px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .foot {
        padding: 6px 8px;
        color: var(--p3d-muted);
        font-size: 10.5px;
      }
      .cur {
        margin-top: 4px;
        font-size: 10.5px;
        color: var(--p3d-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ];

  constructor() {
    super();
    this._open = false;
    this._q = '';
    this._all = false;
    this.placeholder = 'Entität suchen …';
    this._onDoc = (e) => {
      if (!e.composedPath().includes(this)) this._open = false;
    };
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this._onDoc, true);
  }

  _options() {
    const states = this.hass?.states || {};
    const q = this._q.trim().toLowerCase();
    const doms = this._all ? null : this.domains;
    const out = [];
    for (const eid of Object.keys(states)) {
      if (doms && !doms.includes(domainOf(eid))) continue;
      const name = friendlyName(this.hass, eid);
      if (q && !eid.toLowerCase().includes(q) && !name.toLowerCase().includes(q)) continue;
      out.push({ eid, name });
    }
    out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }

  _set(v) {
    this.value = v || null;
    this._open = false;
    this._q = '';
    this.dispatchEvent(new CustomEvent('value-changed', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  render() {
    const opts = this._open ? this._options() : [];
    const shown = opts.slice(0, 80);
    return html`
      <div class="wrap">
        <input
          type="search"
          .value=${this._open ? this._q : this.value ? friendlyName(this.hass, this.value) : ''}
          placeholder=${this.placeholder}
          @focus=${() => {
            this._open = true;
            this._q = '';
          }}
          @input=${(e) => {
            this._q = e.target.value;
            this._open = true;
          }}
          @keydown=${(e) => {
            if (e.key === 'Enter' && shown.length) this._set(shown[0].eid);
            if (e.key === 'Escape') this._open = false;
            e.stopPropagation();
          }}
        />
        ${this.value ? html`<button class="clear" title="Entfernen" @click=${() => this._set(null)}>✕</button>` : nothing}
        <button class="toggle" title="Liste" @click=${() => (this._open = !this._open)}>▾</button>
      </div>
      ${this.value ? html`<div class="cur">${this.value} · ${formatState(this.hass, this.value)}</div>` : nothing}
      ${this._open
        ? html`<div class="list">
            ${shown.map(
              (o) => html`<button class="opt ${o.eid === this.value ? 'sel' : ''}" @click=${() => this._set(o.eid)}>
                <b>${o.name}</b><small>${o.eid}</small>
              </button>`,
            )}
            ${!shown.length ? html`<div class="foot">Nichts gefunden.</div>` : nothing}
            ${opts.length > shown.length ? html`<div class="foot">… ${opts.length - shown.length} weitere, Suche verfeinern</div>` : nothing}
            ${this.domains
              ? html`<div class="foot">
                  <label><input type="checkbox" .checked=${this._all} @change=${(e) => (this._all = e.target.checked)} /> alle Entitäten zeigen</label>
                </div>`
              : nothing}
          </div>`
        : nothing}
    `;
  }
}

if (!customElements.get('p3d-entity-picker')) customElements.define('p3d-entity-picker', EntityPicker);
