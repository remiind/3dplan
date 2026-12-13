// Look von 3DPlan: Oberfläche im Design-Kit von Plan (Systemschrift, Türkis), Beschriftungen im Plan in JetBrains Mono.
import { css } from 'lit';
import mono400 from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2';
import mono700 from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2';

let fontsInstalled = false;
export function installFonts() {
  if (fontsInstalled || typeof document === 'undefined') return;
  fontsInstalled = true;
  const style = document.createElement('style');
  style.dataset.plan3d = 'fonts';
  style.textContent = `
    @font-face { font-family: 'P3D Mono'; font-style: normal; font-weight: 400; font-display: swap; src: url(${mono400}) format('woff2'); }
    @font-face { font-family: 'P3D Mono'; font-style: normal; font-weight: 700; font-display: swap; src: url(${mono700}) format('woff2'); }`;
  document.head.appendChild(style);
}

// Oberfläche nach dem Design-Kit von Plan/RADSrv: dunkles Navy, Akzent Türkis, Systemschrift,
// runde Ecken. Hell-Variante über das Attribut ui="light" am Host.
export const themeVars = css`
  :host {
    --p3d-bg: #0b131d;
    --p3d-bg-deep: #0b131d;
    --p3d-panel: #131e2c;
    --p3d-panel-2: #1a2738;
    --p3d-hover: #1f2e42;
    --p3d-border: #26364b;
    --p3d-text: #e6edf5;
    --p3d-muted: #8fa0b4;
    --p3d-dim: #5f7088;
    --p3d-accent: #2ec4b0;
    --p3d-accent-ink: #06201c;
    --p3d-accent-soft: #123a37;
    --p3d-head: #08101a;
    --p3d-head-line: #1a2738;
    --p3d-head-ink: #c9d5e3;
    --p3d-head-on: #ffffff;
    --p3d-ok: #45d38a;
    --p3d-ok-bg: #123524;
    --p3d-warn: #f0b24a;
    --p3d-warn-bg: #3b2b0c;
    --p3d-danger: #ff7a86;
    --p3d-danger-bg: #40161c;
    --p3d-radius: 9px;
    --p3d-shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 6px 20px rgba(0, 0, 0, 0.25);
    --p3d-font: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    --p3d-mono: 'JetBrains Mono', 'P3D Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-family: var(--p3d-font);
    color: var(--p3d-text);
    font-size: 13.5px;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
  }
  :host([ui='light']) {
    --p3d-bg: #f3f6f9;
    --p3d-bg-deep: #f3f6f9;
    --p3d-panel: #ffffff;
    --p3d-panel-2: #eef2f6;
    --p3d-hover: #e8edf3;
    --p3d-border: #dde4ec;
    --p3d-text: #14202e;
    --p3d-muted: #5d6b7c;
    --p3d-dim: #8a97a8;
    --p3d-accent: #0c8f80;
    --p3d-accent-ink: #ffffff;
    --p3d-accent-soft: #dff4f0;
    --p3d-head: #0f1b2b;
    --p3d-head-line: #22344b;
    --p3d-ok: #178a4f;
    --p3d-ok-bg: #dcf3e6;
    --p3d-warn: #b26a00;
    --p3d-warn-bg: #fdecc8;
    --p3d-danger: #c22f3d;
    --p3d-danger-bg: #fbdfe2;
    --p3d-shadow: 0 1px 2px rgba(15, 27, 43, 0.06), 0 6px 20px rgba(15, 27, 43, 0.05);
  }
`;

// Bedienelemente; nutzen die Variablen des umgebenden Hosts (Panel/Karte)
export const controlStyles = css`
  * {
    box-sizing: border-box;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }
  button {
    cursor: pointer;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 13px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-panel);
    font-weight: 600;
    white-space: nowrap;
    transition: background 0.12s, border-color 0.12s, color 0.12s, box-shadow 0.12s;
  }
  .btn:hover {
    background: var(--p3d-panel-2);
  }
  .btn.primary {
    background: var(--p3d-accent);
    border-color: var(--p3d-accent);
    color: var(--p3d-accent-ink);
  }
  .btn.primary:hover {
    filter: brightness(1.08);
  }
  .btn.ghost {
    background: none;
    border-color: transparent;
  }
  .btn.ghost:hover {
    background: var(--p3d-hover);
  }
  .btn.on {
    background: var(--p3d-accent-soft);
    border-color: var(--p3d-accent);
    color: var(--p3d-accent);
  }
  .btn.danger {
    color: var(--p3d-danger);
  }
  .btn.danger:hover {
    border-color: var(--p3d-danger);
    background: var(--p3d-danger-bg);
  }
  .btn[disabled] {
    opacity: 0.4;
    pointer-events: none;
  }
  .icon-btn {
    width: 34px;
    padding: 0;
    justify-content: center;
  }
  .btn svg,
  .tb svg {
    flex: none;
  }
  input[type='text'],
  input[type='number'],
  input[type='search'],
  select,
  textarea {
    width: 100%;
    height: 34px;
    padding: 0 10px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-panel);
    outline: none;
    transition: border-color 0.12s, box-shadow 0.12s;
  }
  textarea {
    height: auto;
    padding: 8px 10px;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: var(--p3d-accent);
    box-shadow: 0 0 0 3px var(--p3d-accent-soft);
  }
  input[type='range'] {
    width: 100%;
    accent-color: var(--p3d-accent);
  }
  input[type='checkbox'] {
    accent-color: var(--p3d-accent);
    width: 16px;
    height: 16px;
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: var(--p3d-muted);
    font-size: 12px;
    font-weight: 500;
    min-width: 0;
  }
  label.field > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .grid2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .grid3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 8px;
  }
  .muted {
    color: var(--p3d-muted);
  }
  .sep {
    height: 1px;
    background: var(--p3d-border);
    margin: 10px 0;
  }
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--p3d-border);
    border-radius: 4px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
`;

export const baseStyles = [themeVars, controlStyles];

// Farben der 3D-Szene je Theme
export const SCENE_THEMES = {
  neon: {
    background: 0x0c121b,
    ground: 0x111824,
    floor: 0x454d6b,
    floorTint: 0.22,
    wall: 0x2a3045,
    wallBottom: 0x252a3c,
    wallTop: 0x6a789f,
    wallOpacity: 0.92,
    wallEdge: 0x7dcfff,
    wallEdgeOpacity: 0.7,
    furnitureMode: 'neon', // dunkler Körper, leuchtende Kanten in Objektfarbe
    exposure: 1.05,
    edgeOpacity: 0.9,
    glass: 0x7dcfff,
    ambient: 0.7,
    hemi: 0.45,
    bloom: { strength: 0.5, radius: 0.45, threshold: 0.42 },
    label: '#c0caf5',
    grid: 0x232838,
  },
  day: {
    background: 0xe4e8f0,
    ground: 0xcfd5e0,
    floor: 0xeef0f5,
    floorTint: 0.28,
    wall: 0xf4f5f8,
    wallBottom: 0xc9cfdc,
    wallTop: 0xfafbfd,
    wallOpacity: 0.97,
    wallEdge: 0x5b6577,
    wallEdgeOpacity: 0.65,
    furnitureMode: 'solid',
    edgeOpacity: 0.45,
    glass: 0x7dcfff,
    ambient: 0.45,
    hemi: 0.4,
    exposure: 0.85,
    bloom: { strength: 0.35, radius: 0.4, threshold: 0.6 },
    label: '#1f2335',
    grid: 0xcfd5e2,
  },
};
