// Raumleiste: alle Räume als Chips; Klick fährt 2D und 3D an den Raum heran.
import { LitElement, html, css, nothing } from 'lit';
import { pointInPolygon, isOutdoor } from './model.js';
import { isActive, lightInfo } from './ha.js';

export class RoomBar extends LitElement {
  static properties = {
    plan: { attribute: false },
    floors: { attribute: false }, // Etagen, deren Räume gezeigt werden
    hass: { attribute: false },
    active: { type: String }, // gewählter Raum (null = alle)
    revision: { type: Number },
  };

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      font-family: var(--p3d-font, system-ui, sans-serif);
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding: 7px 12px;
      mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 18px), transparent 100%);
    }
    .bar::-webkit-scrollbar {
      display: none;
    }
    .chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 30px;
      padding: 0 12px 0 10px;
      border-radius: 99px;
      border: 1px solid var(--p3d-border, #26364b);
      background: var(--p3d-panel, #131e2c);
      color: var(--p3d-text, #e6edf5);
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.12s, border-color 0.12s, color 0.12s, transform 0.12s;
    }
    .chip:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      background: var(--p3d-panel-2, #1a2738);
    }
    .chip:active {
      transform: scale(0.97);
    }
    .chip.on {
      background: var(--p3d-accent, #2ec4b0);
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent-ink, #06201c);
    }
    .dot {
      width: 9px;
      height: 9px;
      border-radius: 3px;
      flex: none;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.06);
    }
    .chip.outdoor .dot {
      border-radius: 50%;
    }
    .chip.on .dot {
      box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.18);
    }
    .ind {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 11px;
      font-weight: 700;
      color: #f0b24a;
    }
    .chip.on .ind {
      color: inherit;
      opacity: 0.85;
    }
    .ind svg {
      width: 13px;
      height: 13px;
    }
    .pres {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #45d3c5;
      box-shadow: 0 0 0 3px rgba(69, 211, 197, 0.22);
    }
    .chip.on .pres {
      background: currentColor;
      box-shadow: none;
    }
    .floor {
      flex: none;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--p3d-muted, #8fa0b4);
      padding: 0 2px 0 8px;
    }
    .all svg {
      width: 15px;
      height: 15px;
    }
  `;

  // nur neu zeichnen, wenn sich Lampen oder Anwesenheit der Räume ändern
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has('hass')) {
      const old = changed.get('hass');
      if (!old) return true;
      const a = this.hass?.states || {};
      const b = old.states || {};
      for (const f of this.floors || []) {
        for (const r of f.rooms) if (r.presence && a[r.presence] !== b[r.presence]) return true;
        for (const it of f.items) if (it.kind === 'light' && it.entity && a[it.entity] !== b[it.entity]) return true;
      }
      return false;
    }
    return true;
  }

  render() {
    const floors = this.floors || [];
    const multi = floors.length > 1;
    return html`<div class="bar" part="bar">
      <button class="chip all ${!this.active ? 'on' : ''}" title="Ganzen Plan zeigen" @click=${() => this._pick(null)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
        </svg>
        Alle
      </button>
      ${floors.map(
        (f) => html`${multi ? html`<span class="floor">${f.name}</span>` : nothing}
        ${f.rooms.map((r) => this._chip(f, r))}`,
      )}
    </div>`;
  }

  _chip(floor, r) {
    let on = 0;
    if (this.hass) {
      for (const it of floor.items) {
        if (it.kind !== 'light' || !it.entity || !pointInPolygon([it.x, it.y], r.points)) continue;
        if (lightInfo(this.hass, it.entity, it.glow).on) on++;
      }
    }
    const present = this.hass && r.presence && isActive(this.hass, r.presence);
    return html`<button class="chip ${this.active === r.id ? 'on' : ''} ${isOutdoor(r) ? 'outdoor' : ''}" title="Zu „${r.name}“ zoomen" @click=${() => this._pick(r)}>
      <span class="dot" style="background:${r.color}"></span>
      ${r.name}
      ${present ? html`<span class="pres" title="Anwesend"></span>` : nothing}
      ${on
        ? html`<span class="ind" title="${on} Lampe(n) an"
            ><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 21h6v-1.5H9zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z" /></svg
            >${on > 1 ? on : nothing}</span
          >`
        : nothing}
    </button>`;
  }

  _pick(room) {
    this.active = room?.id || null;
    this.dispatchEvent(new CustomEvent('focus-room', { detail: { room }, bubbles: true, composed: true }));
    // gewählten Chip in den sichtbaren Bereich holen
    this.updateComplete.then(() => this.renderRoot.querySelector('.chip.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }));
  }
}

if (!customElements.get('p3d-roombar')) customElements.define('p3d-roombar', RoomBar);
