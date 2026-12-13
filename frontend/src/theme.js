// Look von 3DPlan: dunkel und ruhig wie Bridge/Note, Schrift JetBrains Mono.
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

export const baseStyles = css`
  :host {
    --p3d-bg: #1a1b26;
    --p3d-bg-deep: #13141c;
    --p3d-panel: #1f2335;
    --p3d-panel-2: #24283b;
    --p3d-hover: #2a2f45;
    --p3d-border: #2f3549;
    --p3d-text: #c0caf5;
    --p3d-muted: #8a90a2;
    --p3d-dim: #565f89;
    --p3d-accent: #7aa2f7;
    --p3d-accent-soft: rgba(122, 162, 247, 0.14);
    --p3d-ok: #9ece6a;
    --p3d-warn: #e0af68;
    --p3d-danger: #f7768e;
    --p3d-radius: 6px;
    --p3d-font: 'JetBrains Mono', 'P3D Mono', 'Cascadia Code', Consolas, monospace;
    font-family: var(--p3d-font);
    color: var(--p3d-text);
    font-size: 12.5px;
    -webkit-font-smoothing: antialiased;
  }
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
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-panel-2);
    white-space: nowrap;
    transition: background 0.12s, border-color 0.12s;
  }
  .btn:hover {
    background: var(--p3d-hover);
  }
  .btn.primary {
    background: var(--p3d-accent);
    border-color: var(--p3d-accent);
    color: #13141c;
    font-weight: 700;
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
  .btn.danger:hover {
    border-color: var(--p3d-danger);
    color: var(--p3d-danger);
  }
  .btn[disabled] {
    opacity: 0.45;
    pointer-events: none;
  }
  .icon-btn {
    width: 30px;
    padding: 0;
    justify-content: center;
  }
  input[type='text'],
  input[type='number'],
  input[type='search'],
  select,
  textarea {
    width: 100%;
    height: 28px;
    padding: 0 8px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-bg-deep);
    outline: none;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: var(--p3d-accent);
  }
  input[type='range'] {
    width: 100%;
    accent-color: var(--p3d-accent);
  }
  input[type='checkbox'] {
    accent-color: var(--p3d-accent);
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: var(--p3d-muted);
    font-size: 11px;
  }
  label.field > span {
    letter-spacing: 0.02em;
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

// Farben der 3D-Szene je Theme
export const SCENE_THEMES = {
  neon: {
    background: 0x12131c,
    ground: 0x161824,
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
