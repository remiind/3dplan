// Einstieg: registriert Panel, Karte und alle Bausteine.
import './panel.js';
import './card.js';

// eslint-disable-next-line no-undef
const version = typeof __PLAN3D_VERSION__ !== 'undefined' ? __PLAN3D_VERSION__ : 'dev';
if (!window.__plan3dLogged) {
  window.__plan3dLogged = true;
  console.info(`%c 3DPlan %c ${version} `, 'background:#7aa2f7;color:#13141c;font-weight:700;border-radius:3px 0 0 3px', 'background:#24283b;color:#c0caf5;border-radius:0 3px 3px 0');
}
