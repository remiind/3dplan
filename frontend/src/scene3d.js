// 3D-Ansicht: baut aus dem Plan eine three.js-Szene und hält sie live mit HA synchron.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { VISIBLE_DOORS, catalogEntry, centroid, deriveRailings, deriveWalls, roomKind, openingsOnWall, pointInPolygon, projectToSegment, roomAt, viewBounds, windowCover } from './model.js';
import { coverClosed, domainOf, formatState, glowActive, isActive, isUnavailable, lightInfo, hexToRgb } from './ha.js';
import { SCENE_THEMES } from './theme.js';

const DEG = Math.PI / 180;
const it_isStrip = (it) => it.type === 'strip' || it.type === 'chain';
const MAX_POINT_LIGHTS = 14;

const col = (hex) => new THREE.Color(hex);

// Möbel und Figuren reagieren gedämpft auf direktes Licht (Raumlampen, Sonne): sonst entstehen
// auf Tischplatten & Co. grelle Flecken. Wände/Böden bleiben voll beleuchtet (die sollen sich färben).
const DIRECT_DIFFUSE = 0.42;
const DIRECT_SPECULAR = 0.2;
function dampDirect(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `#include <lights_fragment_end>
      reflectedLight.directDiffuse *= ${DIRECT_DIFFUSE.toFixed(2)};
      reflectedLight.directSpecular *= ${DIRECT_SPECULAR.toFixed(2)};`,
    );
  };
  mat.customProgramCacheKey = () => 'p3d-damped';
  return mat;
}
const lerpHex = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

function boxGeo(w, h, d, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(Math.max(w, 0.002), Math.max(h, 0.002), Math.max(d, 0.002));
  g.translate(x, y, z);
  return g;
}
function cylGeo(rTop, rBottom, h, x = 0, y = 0, z = 0, seg = 20, open = false) {
  const g = new THREE.CylinderGeometry(rTop, rBottom, Math.max(h, 0.002), seg, 1, open);
  g.translate(x, y, z);
  return g;
}
// mergeGeometries braucht identische Attribute -> alles auf position/normal/uv bringen
function merge(geos) {
  const list = geos.filter(Boolean).map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of list) {
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
  }
  return list.length ? mergeGeometries(list, false) : null;
}

// Hüllquader eines (noch nicht eingehängten) Objekts, ohne Bodenschein u. Ä. (userData.noBox)
function boxOf(obj) {
  const box = new THREE.Box3();
  obj.updateMatrixWorld(true);
  const tmp = new THREE.Box3();
  obj.traverse((o) => {
    if (!o.isMesh || !o.geometry || o.userData.noBox) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    box.union(tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));
  });
  return box;
}

// Weicher Verlauf für Böden (hell in der Mitte, dunkler zu den Wänden)
let floorTexture = null;
function floorGradient() {
  if (floorTexture) return floorTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 8, 128, 128, 190);
  grd.addColorStop(0, '#ffffff');
  grd.addColorStop(0.65, '#c9ccd6');
  grd.addColorStop(1, '#868b9b');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  floorTexture = new THREE.CanvasTexture(c);
  floorTexture.colorSpace = THREE.SRGBColorSpace;
  return floorTexture;
}

// Oberflächen der Außenbereiche (Graustufen, eingefärbt über die Materialfarbe; Kachel = 2 m)
const outdoorTextures = {};
function outdoorTexture(kind) {
  if (outdoorTextures[kind]) return outdoorTextures[kind];
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  if (kind === 'terrace') {
    // Holzdielen: 14 cm breit, versetzte Stöße, Maserung
    const n = 14;
    const ph = 512 / n;
    for (let i = 0; i < n; i++) {
      const y = i * ph;
      let x = -rnd() * 300;
      while (x < 512) {
        const len = 180 + rnd() * 200;
        const v = 175 + Math.round(rnd() * 50);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, y, len, ph);
        g.strokeStyle = 'rgba(0,0,0,0.12)';
        g.lineWidth = 1;
        for (let k = 0; k < 4; k++) {
          const gy = y + 3 + rnd() * (ph - 6);
          g.beginPath();
          g.moveTo(x, gy);
          g.bezierCurveTo(x + len * 0.3, gy + rnd() * 3 - 1.5, x + len * 0.7, gy + rnd() * 3 - 1.5, x + len, gy);
          g.stroke();
        }
        g.fillStyle = 'rgba(0,0,0,0.55)';
        g.fillRect(x + len - 1.5, y, 1.5, ph);
        x += len;
      }
      g.fillStyle = 'rgba(0,0,0,0.6)';
      g.fillRect(0, y + ph - 2.5, 512, 2.5);
    }
  } else if (kind === 'garden') {
    // Rasen: feines Rauschen mit hellen und dunklen Halmen
    g.fillStyle = '#c8c8c8';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      const v = 150 + Math.round(rnd() * 105);
      g.fillStyle = `rgba(${v},${v},${v},0.8)`;
      g.fillRect(rnd() * 512, rnd() * 512, 1.5, 3 + rnd() * 4);
    }
  } else {
    // Balkon: Platten 50 × 50 cm
    g.fillStyle = '#d4d4d4';
    g.fillRect(0, 0, 512, 512);
    const t = 128;
    for (let x = 0; x < 512; x += t) {
      for (let y = 0; y < 512; y += t) {
        const v = 190 + Math.round(rnd() * 40);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x + 2, y + 2, t - 4, t - 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  outdoorTextures[kind] = tex;
  return tex;
}

// Weltraum-Hintergrund (Neon): Equirect-Canvas mit Farbverlauf, Nebeln und Sternen
let spaceTexture = null;
function spaceBackground() {
  if (spaceTexture) return spaceTexture;
  const W = 2048;
  const H = 1024;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // Grund: oben tiefes Blau-Schwarz, zum Horizont etwas heller
  const base = g.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, '#03050b');
  base.addColorStop(0.45, '#080d1c');
  base.addColorStop(0.62, '#0d1328');
  base.addColorStop(1, '#04060c');
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  // Nebel: weiche Farbwolken (violett, türkis, blau), über den Rand fortgesetzt
  g.globalCompositeOperation = 'lighter';
  const neb = [
    [0.18, 0.42, 420, '120,70,200', 0.22],
    [0.3, 0.36, 300, '46,196,176', 0.12],
    [0.62, 0.5, 520, '70,90,220', 0.18],
    [0.78, 0.4, 360, '200,80,170', 0.14],
    [0.92, 0.55, 300, '46,150,220', 0.12],
    [0.48, 0.6, 260, '150,90,230', 0.1],
  ];
  for (const [fx, fy, r, rgb, a] of neb) {
    for (const dx of [-W, 0, W]) {
      for (let k = 0; k < 5; k++) {
        const x = fx * W + dx + (rnd() - 0.5) * r * 0.8;
        const y = fy * H + (rnd() - 0.5) * r * 0.35;
        const rr = r * (0.45 + rnd() * 0.6);
        const grd = g.createRadialGradient(x, y, 0, x, y, rr);
        grd.addColorStop(0, `rgba(${rgb},${a})`);
        grd.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = grd;
        g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
    }
  }
  // ganz feiner Sternenstaub (die eigentlichen Sterne sind scharfe Punkte, siehe starField)
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(220,230,255,${0.08 + rnd() * 0.18})`;
    g.fillRect(rnd() * W, rnd() * H, 1, 1);
  }
  g.globalCompositeOperation = 'source-over';
  spaceTexture = new THREE.CanvasTexture(c);
  spaceTexture.mapping = THREE.EquirectangularReflectionMapping;
  spaceTexture.colorSpace = THREE.SRGBColorSpace;
  return spaceTexture;
}

// Sterne als scharfe Punkte (bildschirmgroß, unabhängig von der Entfernung)
function starField() {
  const group = new THREE.Group();
  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const [count, size, bright] of [
    [2600, 1.2, 0.55],
    [700, 1.8, 0.8],
    [110, 2.6, 1.0],
  ]) {
    const pos = new Float32Array(count * 3);
    const colr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // gleichmäßig auf einer Kugel, nicht zu tief unter dem Horizont
      const u = rnd() * 2 - 1;
      const y = u < -0.35 ? -0.35 - rnd() * 0.3 : u;
      const th = rnd() * Math.PI * 2;
      const r = Math.sqrt(1 - y * y);
      pos.set([Math.cos(th) * r * 300, y * 300, Math.sin(th) * r * 300], i * 3);
      const t = rnd();
      const c = t < 0.15 ? [0.7, 0.8, 1] : t > 0.93 ? [1, 0.86, 0.75] : [0.92, 0.95, 1];
      const k = bright * (0.45 + rnd() * 0.55);
      colr.set([c[0] * k, c[1] * k, c[2] * k], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colr, 3));
    const mat = new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false });
    group.add(new THREE.Points(geo, mat));
  }
  group.renderOrder = -2;
  return group;
}

// Bodenplatte im Weltraum: dunkle Scheibe mit 1-m-Raster, die zum Rand weich ausläuft
function spaceGround(size) {
  const N = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  grd.addColorStop(0, 'rgba(18,26,42,0.96)');
  grd.addColorStop(0.55, 'rgba(14,20,34,0.85)');
  grd.addColorStop(1, 'rgba(10,14,26,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, N, N);
  const step = N / size;
  g.save();
  g.beginPath();
  g.arc(N / 2, N / 2, N / 2, 0, Math.PI * 2);
  g.clip();
  g.strokeStyle = 'rgba(90,120,190,0.2)';
  g.lineWidth = 1;
  for (let v = (N / 2) % step; v < N; v += step) {
    g.beginPath();
    g.moveTo(v, 0);
    g.lineTo(v, N);
    g.moveTo(0, v);
    g.lineTo(N, v);
    g.stroke();
  }
  g.restore();
  // Raster zum Rand ausblenden
  g.globalCompositeOperation = 'destination-in';
  const fade = g.createRadialGradient(N / 2, N / 2, N * 0.12, N / 2, N / 2, N * 0.46);
  fade.addColorStop(0, 'rgba(0,0,0,1)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = fade;
  g.fillRect(0, 0, N, N);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.userData.own = true; // gehört genau einem Material → mit ihm freigeben
  return tex;
}

// Lichtschein am Boden: läuft weich ins Transparente aus (kein hartes Oval)
let haloTexture = null;
function haloGradient() {
  if (haloTexture) return haloTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,0.9)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  haloTexture = new THREE.CanvasTexture(c);
  haloTexture.colorSpace = THREE.SRGBColorSpace;
  return haloTexture;
}

// Rollo-Lamellen als wiederholte Streifen
let slatTexture = null;
function slatPattern() {
  if (slatTexture) return slatTexture;
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 8, 32);
  g.fillStyle = '#9aa0b0';
  g.fillRect(0, 26, 8, 6);
  slatTexture = new THREE.CanvasTexture(c);
  slatTexture.wrapS = slatTexture.wrapT = THREE.RepeatWrapping;
  slatTexture.colorSpace = THREE.SRGBColorSpace;
  return slatTexture;
}

/** Vertikaler Farbverlauf über Vertex-Farben (unten dunkler, oben heller). */
function shadeVertical(geo, bottom, top, y0, y1) {
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const a = new THREE.Color(bottom);
  const b = new THREE.Color(top);
  const c = new THREE.Color();
  const span = y1 - y0 || 1;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, (pos.getY(i) - y0) / span));
    c.copy(a).lerp(b, t);
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return geo;
}

// ---------------------------------------------------------------------------
// Möbel: einfache Low-Poly-Formen, Unterkante bei y=0, Mitte bei x=z=0, Front = +z
// Rückgabe: { body: [geo], soft: [geo], glass: [geo], screen: geo|null }
// ---------------------------------------------------------------------------
// Geometrie drehen (Grad, Reihenfolge Z-X-Y wie "kippen, dann um die Hochachse drehen") und verschieben
function pose(geo, { rx = 0, ry = 0, rz = 0, x = 0, y = 0, z = 0 } = {}) {
  if (rz) geo.rotateZ(rz * DEG);
  if (rx) geo.rotateX(rx * DEG);
  if (ry) geo.rotateY(ry * DEG);
  geo.translate(x, y, z);
  return geo;
}

// Blatt/Halm, das an der Basis (y=0) ansetzt
const blade = (w, len, t = 0.008) => new THREE.BoxGeometry(w, len, t).translate(0, len / 2, 0);

const POT = '#a26b50';
const POT_GREY = '#8a90a2';
const SOIL = '#3b2f2a';
const WOOD = '#7a5a3c';

function furnitureParts(type, W, D, H, it = {}) {
  const p = { body: [], soft: [], glass: [], screen: null, extra: [], glow: [] };
  const extra = (geo, color, kind = 'solid') => p.extra.push({ geo, color, kind });
  const pot = (r, h, color = POT) => {
    extra(cylGeo(r, r * 0.78, h, 0, h / 2, 0, 16), color);
    extra(cylGeo(r * 0.92, r * 0.92, 0.01, 0, h - 0.01, 0, 16), SOIL);
  };
  const disc = (r, h, x, y, z, color, kind) => extra(pose(cylGeo(r, r, h, 0, 0, 0, 32), { rx: 90, x, y, z }), color, kind);
  const legs = (top, inset = 0.05, s = 0.045) => {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.body.push(boxGeo(s, top, s, sx * (W / 2 - inset), top / 2, sz * (D / 2 - inset)));
  };
  switch (type) {
    case 'sofa':
    case 'armchair': {
      const seat = Math.min(0.45, H * 0.52);
      const arm = Math.min(0.18, W * 0.12);
      p.body.push(boxGeo(W, seat, D, 0, seat / 2, 0));
      p.body.push(boxGeo(W, H, D * 0.22, 0, H / 2, -D / 2 + D * 0.11));
      for (const s of [-1, 1]) p.body.push(boxGeo(arm, H * 0.72, D, s * (W / 2 - arm / 2), (H * 0.72) / 2, 0));
      p.soft.push(boxGeo(W - arm * 2 - 0.02, 0.12, D * 0.74, 0, seat + 0.06, D * 0.1));
      break;
    }
    case 'solar': {
      // Solarpanel auf Aufständerung: untere Kante vorn (+z), hinten um die Neigung angehoben
      const t = Math.max(0, Math.min(90, it.tilt ?? 30)) * DEG;
      const foot = 0.15;
      const rise = D * Math.sin(t);
      const depth = D * Math.cos(t);
      const cy = foot + rise / 2;
      const place = (g) => {
        g.rotateX(t);
        g.translate(0, cy, 0);
        return g;
      };
      p.body.push(place(boxGeo(W, H, D)));
      // Zellraster und Alurahmen auf der Oberseite
      const top = H / 2 + 0.002;
      const cols = Math.max(2, Math.round(W / 0.17));
      const rows = Math.max(2, Math.round(D / 0.17));
      const lines = [];
      for (let i = 1; i < cols; i++) lines.push(boxGeo(0.006, 0.002, D - 0.04, -W / 2 + (i * W) / cols, top, 0));
      for (let j = 1; j < rows; j++) lines.push(boxGeo(W - 0.04, 0.002, 0.006, 0, top, -D / 2 + (j * D) / rows));
      for (const g of lines) extra(place(g), '#7f93b8');
      for (const [w, d, x, z] of [
        [W, 0.03, 0, D / 2 - 0.015],
        [W, 0.03, 0, -D / 2 + 0.015],
        [0.03, D, W / 2 - 0.015, 0],
        [0.03, D, -W / 2 + 0.015, 0],
      ]) {
        extra(place(boxGeo(w, H + 0.008, d, x, 0, z)), '#c0caf5');
      }
      // Gestell: vorne kurze, hinten lange Stützen, Querstreben
      const lx = W / 2 - Math.min(0.12, W * 0.1);
      const zf = depth / 2 - 0.06;
      for (const sx of [-1, 1]) {
        extra(boxGeo(0.035, foot + 0.02, 0.035, sx * lx, (foot + 0.02) / 2, zf), '#8a90a2');
        const hb = foot + rise - 0.02;
        extra(boxGeo(0.035, Math.max(0.03, hb), 0.035, sx * lx, Math.max(0.03, hb) / 2, -zf), '#8a90a2');
        extra(boxGeo(0.03, 0.03, depth - 0.08, sx * lx, 0.015, 0), '#8a90a2');
      }
      break;
    }
    case 'sofa_l':
    case 'sofa_l_left': {
      // Ecksofa in L-Form: Lehne an der Rückseite und an der Eckseite, Armlehnen an beiden freien Enden
      const m = type === 'sofa_l_left' ? -1 : 1;
      const seat = Math.min(0.45, H * 0.52);
      const arm = 0.18;
      const bt = 0.2;
      const dm = Math.min(0.95, D * 0.55, W * 0.45);
      const ah = H * 0.72;
      p.body.push(boxGeo(W, seat, dm, 0, seat / 2, -D / 2 + dm / 2));
      p.body.push(boxGeo(dm, seat, D - dm, m * (W / 2 - dm / 2), seat / 2, dm / 2));
      p.body.push(boxGeo(W, H, bt, 0, H / 2, -D / 2 + bt / 2));
      p.body.push(boxGeo(bt, H, D - bt, m * (W / 2 - bt / 2), H / 2, bt / 2));
      p.body.push(boxGeo(arm, ah, dm, -m * (W / 2 - arm / 2), ah / 2, -D / 2 + dm / 2));
      p.body.push(boxGeo(dm, ah, arm, m * (W / 2 - dm / 2), ah / 2, D / 2 - arm / 2));
      // Sitzkissen
      const xa = -W / 2 + arm + 0.01;
      const xb = W / 2 - bt - 0.01;
      p.soft.push(boxGeo(xb - xa, 0.12, dm - bt - 0.03, (m * (xa + xb)) / 2, seat + 0.06, -D / 2 + bt + (dm - bt) / 2));
      const za = -D / 2 + dm + 0.01;
      const zb = D / 2 - arm - 0.01;
      p.soft.push(boxGeo(dm - bt - 0.03, 0.12, zb - za, m * (W / 2 - bt - (dm - bt) / 2), seat + 0.06, (za + zb) / 2));
      // Rückenkissen an beiden Lehnen
      const ch = H * 0.36;
      const cy = seat + 0.12 + ch / 2;
      p.soft.push(boxGeo(xb - xa, ch, 0.14, (m * (xa + xb)) / 2, cy, -D / 2 + bt + 0.07));
      p.soft.push(boxGeo(0.14, ch, D - bt - arm - 0.16, m * (W / 2 - bt - 0.07), cy, (-D / 2 + bt + 0.14 + D / 2 - arm) / 2));
      break;
    }
    case 'piano': {
      // Klavier: hoher Korpus hinten, Klaviatur vorne, zwei Stützen
      const back = D * 0.58;
      const kb = 0.72;
      p.body.push(boxGeo(W, H, back, 0, H / 2, -D / 2 + back / 2));
      p.body.push(boxGeo(W, 0.1, D - back, 0, kb - 0.05, D / 2 - (D - back) / 2));
      p.body.push(boxGeo(W, 0.05, 0.08, 0, kb + 0.12, -D / 2 + back + 0.04));
      for (const sx of [-1, 1]) {
        p.body.push(boxGeo(0.05, kb - 0.1, 0.05, sx * (W / 2 - 0.06), (kb - 0.1) / 2, D / 2 - 0.06));
        p.body.push(boxGeo(0.04, 0.2, D - back, sx * (W / 2 - 0.02), kb + 0.05, D / 2 - (D - back) / 2));
      }
      const kw = W - 0.12;
      const kd = D - back - 0.06;
      const kz = -D / 2 + back + 0.08 + kd / 2;
      extra(boxGeo(kw, 0.02, kd, 0, kb + 0.01, kz), '#eef0f6');
      const whites = 52;
      const step = kw / whites;
      const pattern = [1, 1, 0, 1, 1, 1, 0];
      for (let i = 0; i < whites - 1; i++) {
        if (!pattern[i % 7]) continue;
        extra(boxGeo(step * 0.55, 0.018, kd * 0.6, -kw / 2 + (i + 1) * step, kb + 0.028, kz - kd * 0.2), '#16161e');
      }
      extra(boxGeo(W * 0.5, 0.004, 0.25, 0, kb + 0.45, -D / 2 + back + 0.002).rotateX(-0.12), '#e0d6c0');
      break;
    }
    case 'window_sill':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      p.body.push(boxGeo(W, H * 1.4, 0.02, 0, (H * 1.4) / 2 - H * 0.4, D / 2 - 0.01));
      break;
    case 'radiator': {
      // Plattenheizkörper: zwei Platten mit Lamellen, Abdeckgitter oben, Ventil rechts
      const t = D * 0.28;
      p.glow.push(boxGeo(W, H, t, 0, H / 2, D / 2 - t / 2)); // vordere Platte glüht beim Heizen
      p.body.push(boxGeo(W, H, t, 0, H / 2, -D / 2 + t / 2));
      p.soft.push(boxGeo(W, 0.012, D, 0, H - 0.006, 0));
      const n = Math.max(6, Math.round(W / 0.05));
      for (let i = 0; i < n; i++) p.soft.push(boxGeo(0.006, H - 0.05, 0.003, -W / 2 + ((i + 0.5) * W) / n, H / 2, D / 2 + 0.0015));
      extra(cylGeo(0.018, 0.018, 0.08, W / 2 - 0.04, H + 0.04, D / 2 - 0.02, 10), '#c0caf5');
      extra(cylGeo(0.026, 0.026, 0.06, W / 2 - 0.04, H + 0.11, D / 2 - 0.02, 14), '#f0f2f8');
      break;
    }
    case 'towel_radiator': {
      const r = 0.016;
      for (const sx of [-1, 1]) p.body.push(cylGeo(r, r, H, sx * (W / 2 - r), H / 2, 0, 10));
      const bars = Math.max(6, Math.round(H / 0.07));
      for (let i = 0; i < bars; i++) {
        const y = 0.04 + (i * (H - 0.08)) / (bars - 1) + (i > bars / 2 ? 0.03 : 0);
        if (y > H - 0.03) continue;
        const bar = cylGeo(0.011, 0.011, W - r * 2, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(0, y, 0);
        p.glow.push(bar);
      }
      extra(cylGeo(0.022, 0.022, 0.07, W / 2 - r, -0.035, 0, 12), '#c0caf5');
      break;
    }
    case 'wall_shelf':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      break;
    case 'echo_dot3': {
      // Puck mit Stoffbezug, Lichtring an der Oberkante
      const r = Math.min(W, D) / 2;
      p.soft.push(cylGeo(r, r, H * 0.82, 0, (H * 0.82) / 2, 0, 32));
      extra(cylGeo(r * 0.96, r * 0.96, H * 0.16, 0, H * 0.82 + H * 0.08, 0, 32), '#1f2335');
      p.glow.push(new THREE.TorusGeometry(r * 0.9, 0.0035, 6, 40).rotateX(Math.PI / 2).translate(0, H + 0.0005, 0));
      for (const a of [45, 135, 225, 315]) extra(cylGeo(0.006, 0.006, 0.002, Math.cos(a * DEG) * r * 0.45, H + 0.001, Math.sin(a * DEG) * r * 0.45, 10), '#565f89');
      break;
    }
    case 'echo_dot4':
    case 'echo4': {
      // Kugel mit abgeflachtem Boden, Lichtring unten
      const r = Math.min(W, D) / 2;
      const cut = Math.max(0.0, 2 * r - H);
      const yc = r - cut;
      const thetaStart = 0;
      const thetaLen = Math.acos(Math.max(-1, Math.min(1, (cut - r) / r)));
      p.soft.push(new THREE.SphereGeometry(r, 32, 20, 0, Math.PI * 2, thetaStart, thetaLen).translate(0, yc, 0));
      const baseR = Math.sqrt(Math.max(0, r * r - (r - cut) * (r - cut)));
      extra(cylGeo(baseR, baseR, 0.004, 0, 0.002, 0, 32), '#1f2335');
      // Lichtring liegt außen am unteren Teil der Kugel, dazu ein Lichtschein auf der Stellfläche
      const ry = yc - r * 0.7;
      const rr = Math.sqrt(Math.max(0, r * r - (ry - yc) * (ry - yc)));
      p.glow.push(new THREE.TorusGeometry(rr * 1.005, 0.0045, 6, 48).rotateX(Math.PI / 2).translate(0, ry, 0));
      p.glow.push(new THREE.RingGeometry(baseR, r * 1.05, 40).rotateX(-Math.PI / 2).translate(0, 0.0015, 0));
      for (const a of [45, 135, 225, 315]) extra(cylGeo(0.006, 0.006, 0.002, Math.cos(a * DEG) * r * 0.3, H - 0.001, Math.sin(a * DEG) * r * 0.3, 10), '#565f89');
      break;
    }
    case 'echo_studio': {
      // Zylinder mit Stoff, dunkle Kappe oben mit Lichtring, Bassöffnung vorne unten
      const r = Math.min(W, D) / 2;
      p.soft.push(cylGeo(r, r, H * 0.9, 0, (H * 0.9) / 2, 0, 36));
      extra(cylGeo(r, r * 0.98, H * 0.1, 0, H * 0.95, 0, 36), '#1f2335');
      p.glow.push(new THREE.TorusGeometry(r * 0.92, 0.004, 6, 48).rotateX(Math.PI / 2).translate(0, H + 0.0005, 0));
      extra(pose(boxGeo(r * 0.9, 0.022, 0.01), { x: 0, y: 0.03, z: r - 0.002 }), '#16161e');
      for (const a of [45, 135, 225, 315]) extra(cylGeo(0.007, 0.007, 0.002, Math.cos(a * DEG) * r * 0.35, H + 0.001, Math.sin(a * DEG) * r * 0.35, 10), '#565f89');
      break;
    }
    case 'bed':
    case 'bed_single': {
      p.body.push(boxGeo(W, 0.3, D, 0, 0.15, 0));
      p.soft.push(boxGeo(W - 0.06, 0.22, D - 0.12, 0, 0.41, 0.04));
      p.body.push(boxGeo(W, H, 0.08, 0, H / 2, -D / 2 + 0.04));
      const pillows = type === 'bed' ? [-W / 4, W / 4] : [0];
      for (const x of pillows) p.soft.push(boxGeo(Math.min(0.6, W / pillows.length - 0.15), 0.12, 0.38, x, 0.58, -D / 2 + 0.33));
      break;
    }
    case 'table':
    case 'desk':
    case 'coffee_table':
      p.body.push(boxGeo(W, 0.04, D, 0, H - 0.02, 0));
      legs(H - 0.04);
      break;
    case 'chair': {
      const seat = Math.min(0.46, H * 0.5);
      p.body.push(boxGeo(W, 0.05, D * 0.92, 0, seat, 0.02));
      p.body.push(boxGeo(W, H - seat, 0.05, 0, seat + (H - seat) / 2, -D / 2 + 0.025));
      legs(seat - 0.025, 0.04, 0.035);
      break;
    }
    case 'wardrobe':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      p.soft.push(boxGeo(0.01, H - 0.1, 0.006, 0, H / 2, D / 2 + 0.003));
      break;
    case 'shelf': {
      p.body.push(boxGeo(0.03, H, D, -W / 2 + 0.015, H / 2, 0));
      p.body.push(boxGeo(0.03, H, D, W / 2 - 0.015, H / 2, 0));
      const n = Math.max(2, Math.round(H / 0.38));
      for (let i = 0; i <= n; i++) p.body.push(boxGeo(W - 0.06, 0.025, D, 0, 0.0125 + (i * (H - 0.025)) / n, 0));
      break;
    }
    case 'sideboard':
      p.body.push(boxGeo(W, H - 0.08, D, 0, 0.08 + (H - 0.08) / 2, 0));
      legs(0.08, 0.06, 0.03);
      break;
    case 'tv':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      p.screen = new THREE.PlaneGeometry(W - 0.03, H - 0.03).translate(0, H / 2, D / 2 + 0.002);
      break;
    case 'kitchen':
      p.body.push(boxGeo(W, H - 0.04, D, 0, (H - 0.04) / 2, 0));
      p.soft.push(boxGeo(W + 0.02, 0.04, D + 0.02, 0, H - 0.02, 0.01));
      break;
    case 'fridge':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      p.soft.push(boxGeo(0.02, 0.4, 0.03, W / 2 - 0.08, H * 0.62, D / 2 + 0.015));
      break;
    case 'bathtub':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      p.glass.push(boxGeo(W - 0.14, 0.015, D - 0.14, 0, H - 0.05, 0));
      break;
    case 'shower':
      p.body.push(boxGeo(W, 0.05, D, 0, 0.025, 0));
      p.glass.push(boxGeo(W, H, 0.01, 0, H / 2, D / 2 - 0.005));
      p.glass.push(boxGeo(0.01, H, D, W / 2 - 0.005, H / 2, 0));
      break;
    case 'toilet':
      p.body.push(boxGeo(W, 0.4, D * 0.66, 0, 0.2, D * 0.17));
      p.body.push(boxGeo(W * 0.95, Math.max(0.1, H - 0.35), 0.18, 0, 0.35 + (H - 0.35) / 2, -D / 2 + 0.09));
      break;
    case 'sink':
      p.body.push(boxGeo(W, H - 0.12, D, 0, (H - 0.12) / 2, 0));
      p.soft.push(boxGeo(W, 0.12, D, 0, H - 0.06, 0));
      break;
    case 'plant': {
      const r = Math.min(W, D) / 2;
      const ph = Math.min(0.32, H * 0.3);
      pot(r * 0.55, ph);
      const leafH = H - ph;
      const leaf = new THREE.IcosahedronGeometry(r, 1);
      leaf.scale(1, leafH / (2 * r), 1);
      leaf.translate(0, H - leafH / 2, 0);
      p.soft.push(leaf);
      break;
    }
    case 'dragon_tree': {
      // Drachenbaum: mehrere dünne Stämme mit Schöpfen aus schmalen, spitzen Blättern
      const pr = Math.min(W, D) * 0.3;
      const ph = Math.min(0.38, H * 0.22);
      pot(pr, ph, POT_GREY);
      const stems = [
        [0.0, 0.0, 0.97],
        [0.06, 0.05, 0.78],
        [-0.06, 0.04, 0.62],
      ];
      for (const [sx, sz, f] of stems) {
        const top = H * f - 0.22;
        extra(cylGeo(0.024, 0.032, top - ph + 0.02, sx, (top + ph) / 2, sz, 8), WOOD);
        for (let i = 0; i < 14; i++) {
          const tilt = 30 + (i % 3) * 18;
          p.soft.push(pose(blade(0.028, 0.34), { rz: tilt, ry: i * (360 / 14) + f * 40, x: sx, y: top, z: sz }));
        }
      }
      break;
    }
    case 'monstera': {
      // Monstera: große, flache, herzförmige Blätter an langen Stielen
      const ph = 0.32;
      pot(Math.min(W, D) * 0.24, ph);
      const leaves = 7;
      for (let i = 0; i < leaves; i++) {
        const ang = i * (360 / leaves) + 15;
        const lh = ph + 0.25 + ((i * 37) % 5) * ((H - ph - 0.35) / 5);
        const rad = 0.12 + ((i * 13) % 3) * 0.05;
        const a = ang * DEG;
        const lx = Math.sin(a) * rad;
        const lz = Math.cos(a) * rad;
        extra(pose(cylGeo(0.008, 0.01, lh - ph, 0, (lh - ph) / 2, 0, 6), { rz: -18, ry: ang, y: ph }), '#5f8f4e');
        const size = Math.min(W, D) * 0.3;
        const leaf = new THREE.SphereGeometry(1, 14, 6);
        leaf.scale(size * 0.85, size * 0.08, size);
        p.soft.push(pose(leaf, { rx: 28, ry: ang, x: lx * 1.6, y: lh, z: lz * 1.6 }));
      }
      break;
    }
    case 'palm': {
      // Palme: schlanke Stämme, Wedel aus zwei abgeknickten Teilen
      const ph = 0.38;
      pot(Math.min(W, D) * 0.22, ph, POT_GREY);
      for (const [sx, sz, f] of [[0, 0, 1], [0.05, -0.04, 0.85], [-0.05, 0.04, 0.72]]) {
        const top = (H - 0.35) * f;
        extra(cylGeo(0.018, 0.026, top - ph, sx, (top + ph) / 2, sz, 8), WOOD);
        for (let i = 0; i < 8; i++) {
          const ry = i * 45 + f * 25;
          const L = 0.32;
          p.soft.push(pose(blade(0.15, L, 0.006), { rz: 38, ry, x: sx, y: top, z: sz }));
          // Spitze des inneren Teils: rotateZ(+38°) kippt +y nach -x, danach um ry gedreht
          const a = ry * DEG;
          const tx = -Math.sin(38 * DEG) * L * Math.cos(a);
          const tz = Math.sin(38 * DEG) * L * Math.sin(a);
          p.soft.push(pose(blade(0.11, 0.28, 0.006), { rz: 80, ry, x: sx + tx, y: top + Math.cos(38 * DEG) * L, z: sz + tz }));
        }
      }
      break;
    }
    case 'snake_plant': {
      // Bogenhanf: aufrechte, schmale Blätter
      const ph = Math.min(0.24, H * 0.3);
      pot(Math.min(W, D) * 0.4, ph);
      for (let i = 0; i < 8; i++) {
        const len = (H - ph) * (0.6 + ((i * 7) % 5) * 0.1);
        const ang = i * 45;
        const a = ang * DEG;
        p.soft.push(pose(blade(0.055, len, 0.012), { rz: 4 + (i % 3) * 5, ry: ang, x: Math.sin(a) * 0.04, y: ph, z: Math.cos(a) * 0.04 }));
      }
      break;
    }
    case 'cactus': {
      // Kaktus: Säule mit zwei Armen
      const ph = Math.min(0.16, H * 0.25);
      const r = Math.min(W, D) * 0.22;
      pot(Math.min(W, D) * 0.4, ph);
      const bodyLen = Math.max(0.1, H - ph - 2 * r);
      p.soft.push(new THREE.CapsuleGeometry(r, bodyLen, 4, 12).translate(0, ph + r + bodyLen / 2, 0));
      const armR = r * 0.6;
      for (const [side, hy, len] of [[1, 0.45, 0.16], [-1, 0.6, 0.12]]) {
        const y0 = ph + (H - ph) * hy;
        p.soft.push(pose(new THREE.CapsuleGeometry(armR, 0.08, 4, 10), { rz: 90, x: side * (r + 0.05), y: y0 }));
        p.soft.push(new THREE.CapsuleGeometry(armR, len, 4, 10).translate(side * (r + 0.12), y0 + len / 2 + armR * 0.3, 0));
      }
      break;
    }
    case 'table_plant': {
      const ph = H * 0.42;
      pot(Math.min(W, D) * 0.38, ph);
      const leaf = new THREE.IcosahedronGeometry(Math.min(W, D) * 0.55, 1);
      leaf.scale(1, (H - ph) / (Math.min(W, D) * 1.1), 1);
      p.soft.push(leaf.translate(0, ph + (H - ph) / 2, 0));
      break;
    }
    case 'vase': {
      const r = Math.min(W, D) / 2;
      const prof = [
        [0.001, 0],
        [r * 0.6, 0],
        [r, H * 0.3],
        [r * 0.85, H * 0.55],
        [r * 0.45, H * 0.82],
        [r * 0.55, H * 0.9],
      ].map(([x, y]) => new THREE.Vector2(x, y));
      p.body.push(new THREE.LatheGeometry(prof, 20));
      for (const [dx, dz, hh, c] of [[0, 0, 0.32, '#f7768e'], [0.03, 0.02, 0.26, '#e0af68'], [-0.03, -0.01, 0.29, '#bb9af7']]) {
        extra(cylGeo(0.004, 0.004, hh, dx, H * 0.9 + hh / 2 - 0.04, dz, 5), '#5f8f4e');
        extra(new THREE.IcosahedronGeometry(0.035, 0).translate(dx, H * 0.9 + hh - 0.04, dz), c);
      }
      break;
    }
    case 'picture':
      extra(boxGeo(W, H, D, 0, H / 2, 0), '#1f2335');
      p.soft.push(boxGeo(W - 0.07, H - 0.07, 0.004, 0, H / 2, D / 2 + 0.002));
      extra(pose(boxGeo(W * 0.5, 0.05, 0.004), { rz: 28, x: W * 0.05, y: H * 0.45, z: D / 2 + 0.005 }), '#e0af68');
      extra(new THREE.CircleGeometry(Math.min(W, H) * 0.12, 20).translate(-W * 0.2, H * 0.65, D / 2 + 0.005), '#f7768e');
      break;
    case 'wall_mirror':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      extra(boxGeo(W - 0.05, H - 0.05, 0.004, 0, H / 2, D / 2 + 0.002), '#dfe7ff', 'mirror');
      break;
    case 'aquarium': {
      const cab = Math.min(0.75, H * 0.6);
      const th = H - cab;
      p.body.push(boxGeo(W, cab, D, 0, cab / 2, 0));
      p.glass.push(boxGeo(W, th, D, 0, cab + th / 2, 0));
      extra(boxGeo(W - 0.03, th * 0.82, D - 0.03, 0, cab + (th * 0.82) / 2 + 0.01, 0), '#2ac3de', 'water');
      extra(boxGeo(W - 0.03, 0.04, D - 0.03, 0, cab + 0.03, 0), '#c49a6c');
      extra(boxGeo(W, 0.03, D, 0, H - 0.015, 0), '#1f2335');
      for (let i = 0; i < 6; i++) {
        p.soft.push(pose(blade(0.03, th * (0.35 + (i % 3) * 0.15), 0.006), { rz: (i % 2 ? 1 : -1) * 6, x: -W / 2 + 0.12 + i * ((W - 0.24) / 5), y: cab + 0.05, z: -D / 4 + (i % 2) * 0.08 }));
      }
      // ein paar Fische
      for (const [fx, fy, c] of [[-0.2, 0.55, '#ff9e64'], [0.15, 0.4, '#e0af68'], [0.3, 0.65, '#f7768e']]) {
        extra(new THREE.SphereGeometry(0.03, 8, 6).scale(1.6, 1, 0.6).translate(fx * W, cab + th * fy, 0.02), c);
      }
      break;
    }
    case 'dartboard': {
      const r = Math.min(W, H) / 2;
      const cy = H / 2;
      disc(r, D, 0, cy, 0, '#1a1b26');
      const z0 = D / 2;
      disc(r * 0.78, 0.004, 0, cy, z0 + 0.002, '#e0443e');
      disc(r * 0.72, 0.004, 0, cy, z0 + 0.004, '#efe3c6');
      disc(r * 0.5, 0.004, 0, cy, z0 + 0.006, '#2e8b57');
      disc(r * 0.44, 0.004, 0, cy, z0 + 0.008, '#1a1b26');
      disc(r * 0.4, 0.004, 0, cy, z0 + 0.01, '#efe3c6');
      disc(r * 0.1, 0.004, 0, cy, z0 + 0.012, '#2e8b57');
      disc(r * 0.045, 0.004, 0, cy, z0 + 0.014, '#e0443e');
      break;
    }
    case 'dog_bed': {
      const base = cylGeo(1, 1, H * 0.35, 0, H * 0.175, 0, 28);
      base.scale(W / 2, 1, D / 2);
      p.body.push(base);
      const rim = new THREE.TorusGeometry(1, 0.17, 10, 32);
      rim.rotateX(Math.PI / 2);
      rim.scale((W / 2) * 0.86, H * 1.9, (D / 2) * 0.86);
      rim.translate(0, H * 0.6, 0);
      p.body.push(rim);
      const cushion = cylGeo(1, 1, 0.06, 0, H * 0.38, 0, 24);
      cushion.scale(W * 0.36, 1, D * 0.34);
      p.soft.push(cushion);
      break;
    }
    case 'monitor': {
      const panelH = H * 0.7;
      p.body.push(boxGeo(W * 0.38, 0.018, D * 0.85, 0, 0.009, 0));
      p.body.push(boxGeo(0.045, H * 0.45, 0.03, 0, H * 0.225, -D * 0.18));
      p.body.push(boxGeo(W, panelH, 0.03, 0, H - panelH / 2, -D * 0.12));
      p.screen = new THREE.PlaneGeometry(W - 0.02, panelH - 0.02).translate(0, H - panelH / 2, -D * 0.12 + 0.016);
      break;
    }
    case 'printer3d': {
      p.body.push(boxGeo(W, 0.07, D, 0, 0.035, 0));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.body.push(boxGeo(0.03, H - 0.07, 0.03, sx * (W / 2 - 0.015), (H + 0.07) / 2, sz * (D / 2 - 0.015)));
      p.body.push(boxGeo(W, 0.04, D, 0, H - 0.02, 0));
      p.glass.push(boxGeo(W - 0.04, H - 0.12, 0.004, 0, (H + 0.02) / 2, D / 2 - 0.01));
      extra(boxGeo(W * 0.75, 0.012, D * 0.75, 0, 0.13, 0), '#1a1b26');
      extra(cylGeo(0.006, 0.006, W - 0.06, 0, 0, 0, 6).rotateZ(Math.PI / 2).translate(0, H * 0.62, 0), '#c0caf5');
      extra(boxGeo(0.07, 0.07, 0.07, W * 0.08, H * 0.62 - 0.02, 0), '#ff9e64');
      extra(boxGeo(0.06, 0.05, 0.06, -W * 0.05, 0.16, 0.02), '#9ece6a');
      extra(pose(cylGeo(0.09, 0.09, 0.07, 0, 0, 0, 20), { rz: 90, x: W / 2 + 0.04, y: H * 0.62, z: -D * 0.15 }), '#9ece6a');
      break;
    }
    case 'gas_grill': {
      const cw = W * 0.62;
      p.body.push(boxGeo(cw, 0.62, D * 0.9, 0, 0.36, 0));
      for (const sx of [-1, 1]) {
        extra(boxGeo(W * 0.18, 0.025, D * 0.8, sx * (cw / 2 + W * 0.09), 0.86, 0), '#5b6577');
        extra(pose(cylGeo(0.05, 0.05, 0.03, 0, 0, 0, 14), { rz: 90, x: sx * (cw / 2 - 0.06), y: 0.05, z: D * 0.35 }), '#1a1b26');
      }
      p.body.push(boxGeo(cw, 0.18, D, 0, 0.76, 0));
      const lid = new THREE.CylinderGeometry(D / 2, D / 2, cw, 20, 1, false, 0, Math.PI);
      lid.rotateZ(Math.PI / 2);
      lid.translate(0, 0.85, 0);
      extra(lid, '#3b4261');
      extra(pose(cylGeo(0.012, 0.012, cw * 0.7, 0, 0, 0, 8), { rz: 90, y: 0.85 + D * 0.3, z: D / 2 + 0.03 }), '#c0caf5');
      for (let i = 0; i < 3; i++) extra(pose(cylGeo(0.018, 0.018, 0.02, 0, 0, 0, 10), { rx: 90, x: -cw * 0.25 + i * cw * 0.25, y: 0.72, z: D / 2 + 0.005 }), '#c0caf5');
      break;
    }
    case 'office_chair': {
      for (let i = 0; i < 5; i++) {
        p.body.push(pose(boxGeo(W * 0.48, 0.03, 0.045, W * 0.24, 0.06, 0), { ry: i * 72 }));
        extra(new THREE.SphereGeometry(0.025, 8, 6).translate(0, 0.025, 0).applyMatrix4(new THREE.Matrix4().makeRotationY(i * 72 * DEG).multiply(new THREE.Matrix4().makeTranslation(W * 0.46, 0, 0))), '#1a1b26');
      }
      extra(cylGeo(0.025, 0.025, 0.36, 0, 0.26, 0, 10), '#8a90a2');
      p.soft.push(boxGeo(W * 0.8, 0.08, D * 0.78, 0, 0.48, 0.02));
      p.soft.push(boxGeo(W * 0.74, H - 0.62, 0.07, 0, 0.6 + (H - 0.62) / 2, -D * 0.36));
      for (const sx of [-1, 1]) p.body.push(boxGeo(0.05, 0.03, D * 0.45, sx * W * 0.42, 0.68, 0.02));
      break;
    }
    case 'washer': {
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      disc(Math.min(W, H) * 0.3, 0.02, 0, H * 0.46, D / 2 + 0.005, '#c0caf5');
      disc(Math.min(W, H) * 0.24, 0.022, 0, H * 0.46, D / 2 + 0.008, '#2a2f45', 'glass');
      extra(boxGeo(W - 0.04, 0.1, 0.005, 0, H - 0.07, D / 2 + 0.003), '#5b6577');
      break;
    }
    case 'nightstand':
    case 'dresser': {
      p.body.push(boxGeo(W, H - 0.06, D, 0, 0.06 + (H - 0.06) / 2, 0));
      legs(0.06, 0.05, 0.03);
      const n = type === 'dresser' ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const yy = 0.06 + ((i + 0.5) * (H - 0.06)) / n;
        p.soft.push(boxGeo(W * 0.25, 0.015, 0.01, 0, yy, D / 2 + 0.005));
        if (i > 0) p.soft.push(boxGeo(W - 0.04, 0.004, 0.006, 0, 0.06 + (i * (H - 0.06)) / n, D / 2 + 0.003));
      }
      break;
    }
    case 'kitchen_wall':
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
      for (let x = -W / 2 + 0.6; x < W / 2 - 0.05; x += 0.6) p.soft.push(boxGeo(0.006, H - 0.04, 0.006, x, H / 2, D / 2 + 0.003));
      break;
    case 'side_table':
    case 'round_table': {
      const r = Math.min(W, D) / 2;
      p.body.push(cylGeo(r, r, 0.035, 0, H - 0.0175, 0, 32));
      p.body.push(cylGeo(0.035, 0.045, H - 0.035, 0, (H - 0.035) / 2, 0, 12));
      p.body.push(cylGeo(r * 0.45, r * 0.5, 0.025, 0, 0.0125, 0, 24));
      break;
    }
    case 'rug':
      p.soft.push(boxGeo(W, Math.max(H, 0.008), D, 0, Math.max(H, 0.008) / 2, 0));
      break;
    default:
      p.body.push(boxGeo(W, H, D, 0, H / 2, 0));
  }
  return p;
}

// ---------------------------------------------------------------------------

export class Scene3D {
  /**
   * @param {HTMLElement} container
   * @param {{theme?:string, quality?:string, interactive?:boolean, labels?:boolean, walls?:string,
   *          onPick?:(target:{type:string,id:string,entity?:string}, mode:'tap'|'hold', ev:PointerEvent)=>void}} opts
   */
  constructor(container, opts = {}) {
    this.container = container;
    this.opts = { theme: 'neon', quality: 'auto', interactive: true, labels: true, walls: 'full', ...opts };
    this.theme = SCENE_THEMES[this.opts.theme] || SCENE_THEMES.neon;
    this.hass = null;
    this.plan = null;
    this.floorId = 'all';
    this.selection = null;
    this.dyn = { lights: [], openings: [], screens: [], sensors: [], rooms: [], people: [], shutters: [] };
    this.visible = true;
    this._needsRender = true;
    this._raf = 0;
    this._clock = new THREE.Clock();
    this._fitted = false;

    const q = this.opts.quality;
    const lowEnd = q === 'low' || (q === 'auto' && (navigator.hardwareConcurrency || 4) <= 4 && /Android|iPad|iPhone/i.test(navigator.userAgent));
    this.lowEnd = lowEnd;

    // Kantenglättung macht das Multisampling im Render-Target des Composers; ein zusätzlich
    // geglätteter Canvas würde nur Speicher und Bandbreite kosten
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: lowEnd ? 'low-power' : 'high-performance' });
    this._maxRatio = Math.min(window.devicePixelRatio || 1, lowEnd ? 1 : q === 'high' ? 2 : 1.5);
    this._ratio = this._maxRatio;
    this._slow = 0;
    this.renderer.setPixelRatio(this._ratio);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';
    container.appendChild(this.renderer.domElement);

    this.labelRenderer = new CSS2DRenderer();
    Object.assign(this.labelRenderer.domElement.style, { position: 'absolute', inset: '0', pointerEvents: 'none', zIndex: '1' });
    container.appendChild(this.labelRenderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.05, 400);
    this.camera.position.set(-6, 9, 10);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.minDistance = 1.5;
    this.controls.maxDistance = 80;
    this.controls.screenSpacePanning = true;
    this.controls.addEventListener('change', () => this.requestRender());
    this.controls.addEventListener('start', () => (this._camAnim = null));

    this.ambient = new THREE.AmbientLight(0xffffff, this.theme.ambient);
    this.hemi = new THREE.HemisphereLight(0xbfd2ff, 0x1a1b26, this.theme.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 0.45);
    this.sun.position.set(-8, 14, 6);
    this.scene.add(this.ambient, this.hemi, this.sun);

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this._setupComposer();
    this._applyThemeBasics();

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(container);
    if ('IntersectionObserver' in window) {
      this._io = new IntersectionObserver((entries) => {
        this.visible = entries.some((e) => e.isIntersecting);
        if (this.visible) this.requestRender();
      });
      this._io.observe(container);
    }
    this._onVis = () => !document.hidden && this.requestRender();
    document.addEventListener('visibilitychange', this._onVis);

    if (this.opts.interactive) this._setupPicking();
    this.resize();
  }

  // ---- Grundgerüst -------------------------------------------------------

  _setupComposer() {
    this.composer = null;
    if (this.lowEnd) return;
    const b = this.theme.bloom;
    // Kantenglättung trotz Nachbearbeitung: Multisampling im Render-Target (WebGL2)
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const target = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), {
      samples: this.opts.quality === 'high' ? 8 : 4,
      type: THREE.HalfFloatType,
    });
    this.composer = new EffectComposer(this.renderer, target);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), b.strength, b.radius, b.threshold);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  _applyThemeBasics() {
    const t = this.theme;
    const space = this.opts.theme === 'neon';
    this.scene.background = space ? spaceBackground() : col(t.background);
    if (space && !this._stars) {
      this._stars = starField();
      this.scene.add(this._stars);
    }
    if (this._stars) this._stars.visible = space;
    this.scene.fog = null;
    this.ambient.intensity = t.ambient;
    this.hemi.intensity = t.hemi;
    this.renderer.toneMappingExposure = t.exposure ?? 1;
    this.sun.intensity = this.opts.theme === 'day' ? 1.1 : 0.45;
    if (this.bloom) {
      this.bloom.strength = t.bloom.strength;
      this.bloom.radius = t.bloom.radius;
      this.bloom.threshold = t.bloom.threshold;
    }
  }

  setOptions(opts) {
    const themeChanged = opts.theme && opts.theme !== this.opts.theme;
    Object.assign(this.opts, opts);
    if (themeChanged) {
      this.theme = SCENE_THEMES[this.opts.theme] || SCENE_THEMES.neon;
      this._applyThemeBasics();
    }
    this.rebuild();
  }

  resize() {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = `${w}px`;
    this.renderer.domElement.style.height = `${h}px`;
    this.labelRenderer.setSize(w, h);
    if (this.composer) {
      this.composer.setSize(w, h);
      this.bloom?.resolution.set(w / 2, h / 2);
    }
    this.requestRender();
  }

  requestRender() {
    this._needsRender = true;
    if (!this._raf) this._raf = requestAnimationFrame(() => this._frame());
  }

  _frame() {
    this._raf = 0;
    if (!this.visible || document.hidden) return;
    const rawDt = this._clock.getDelta();
    const dt = Math.min(0.1, rawDt);
    // Dynamische Auflösung: ruckelt es beim Drehen/Animieren dauerhaft (> 40 ms je Bild),
    // wird die Renderauflösung stufenweise gesenkt (nur bei „auto“, nie unter 0,75)
    if (this._continuous && this.opts.quality === 'auto' && !this._camAnim && !this._flash) {
      this._slow = rawDt > 0.04 ? this._slow + 1 : Math.max(0, this._slow - 2);
      if (this._slow > 24 && this._ratio > 0.76) {
        this._slow = 0;
        this._ratio = Math.max(0.75, Math.round((this._ratio - 0.25) * 100) / 100);
        this.renderer.setPixelRatio(this._ratio);
        this.composer?.setPixelRatio?.(this._ratio);
        this.resize();
      }
    }
    const controlsMoving = this.controls.update();
    const animating = this._animate(dt);
    if (this._needsRender || controlsMoving || animating) {
      this._needsRender = false;
      if (this._stars) this._stars.position.copy(this.camera.position);
      if (this.composer) this.composer.render();
      else this.renderer.render(this.scene, this.camera);
      this.labelRenderer.render(this.scene, this.camera);
    }
    this._continuous = controlsMoving || animating;
    if (this._continuous) this._raf = requestAnimationFrame(() => this._frame());
  }

  // ---- Daten -------------------------------------------------------------

  setPlan(plan, floorId = 'all') {
    const first = !this.plan || plan?.id !== this.plan?.id || (floorId || 'all') !== this.floorId;
    this.plan = plan;
    this.floorId = floorId || 'all';
    // Nur Geändertes neu bauen (Verschieben eines Möbels baut nicht mehr die ganze Wohnung neu)
    if (first || !this._built || this._built.key !== this._buildKey()) this.rebuild();
    else this._patch();
    if (first || !this._fitted) this.fit();
  }

  setHass(hass) {
    this.hass = hass;
    // HA schickt bei jeder Zustandsänderung im ganzen System ein neues hass – nur reagieren,
    // wenn sich eine der Entitäten dieser Szene geändert hat (sonst wird umsonst neu gezeichnet)
    const w = this._watch;
    const prev = this._watchStates;
    if (w && prev && hass) {
      let same = true;
      for (let i = 0; i < w.length; i++) {
        if (hass.states?.[w[i]] !== prev[i]) {
          same = false;
          break;
        }
      }
      if (same) return;
    }
    this._applyStates();
  }

  setSelection(id) {
    this.selection = id;
    this._updateSelectionBox();
    this.requestRender();
  }

  visibleFloors() {
    if (!this.plan) return [];
    if (this.floorId === 'all') return this.plan.floors;
    return this.plan.floors.filter((f) => f.id === this.floorId);
  }

  // ---- Aufbau ------------------------------------------------------------

  _disposeObj(obj) {
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
          if (m.map?.userData.own) m.map.dispose();
          if (!m.userData.shared) m.dispose();
        });
      }
      if (o.isCSS2DObject) o.element.remove();
    });
  }

  _disposeRoot() {
    clearTimeout(this._batchT);
    this._flash = null;
    this._flashMat = null;
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => (m.map?.userData.own && m.map.dispose(), m.dispose()));
      if (o.isCSS2DObject) o.element.remove();
    });
    this.root.clear();
    for (const m of this._mc?.values() || []) for (const x of Object.values(m.isMaterial ? { m } : m)) x?.dispose?.();
    this._mc = new Map();
    this.dyn = { lights: [], openings: [], screens: [], sensors: [], rooms: [], people: [], shutters: [] };
    this._selBox = null;
    this._built = null;
    this._groundKey = null;
    this._pointLights = 0;
  }

  // Schlüssel, bei dessen Änderung alles neu gebaut wird (Etagen, Darstellungs-Einstellungen)
  _buildKey() {
    const s = this._settings;
    return JSON.stringify([this.visibleFloors().map((f) => f.id), s.colored_floors, s.outlines]);
  }

  // Räume, Wände und Öffnungen (schneiden die Wände aus) einer Etage
  _structKey(floor) {
    const op = floor.items.filter((i) => i.kind === 'window' || i.kind === 'door').map((i) => [i.x, i.y, i.w, i.d, i.h, i.z, i.rot, i.kind, i.type]);
    return JSON.stringify([floor.elevation, floor.wall_height, floor.wall_thickness, floor.rooms, op]);
  }

  _itemKey(floor, fs, it) {
    const k = JSON.stringify(it);
    // Fenster/Türen (Rollo des Raums), Sensoren (Figur in der Raummitte) hängen an den Räumen, Pendel an der Wandhöhe
    if (it.kind === 'window' || it.kind === 'door' || it.kind === 'sensor') return k + fs.structKey;
    if (it.kind === 'light') return k + floor.wall_height;
    return k;
  }

  // dyn-Einträge, die beim Bauen entstehen, einem Besitzer zuordnen (zum gezielten Entfernen)
  _tag(owner, fn) {
    const before = {};
    for (const k in this.dyn) before[k] = this.dyn[k].length;
    fn();
    let n = 0;
    for (const k in this.dyn) {
      for (let i = before[k]; i < this.dyn[k].length; i++) {
        this.dyn[k][i]._o = owner;
        n++;
      }
    }
    return n;
  }

  _dropOwner(owner) {
    for (const k in this.dyn) {
      const keep = [];
      for (const e of this.dyn[k]) {
        if (e._o !== owner) keep.push(e);
        else if (k === 'people' && e.fig) {
          e.fig.parent?.remove(e.fig);
          this._disposeObj(e.fig);
        }
      }
      this.dyn[k] = keep;
    }
  }

  rebuild() {
    this._disposeRoot();
    if (!this.plan) return this.requestRender();
    const floors = this.visibleFloors();
    this._built = { key: this._buildKey(), floors: new Map() };
    this._buildGround(floors);
    for (const floor of floors) {
      const g = new THREE.Group();
      g.position.y = floor.elevation;
      g.userData.floorId = floor.id;
      this.root.add(g);
      const fs = { group: g, struct: null, structKey: '', items: new Map(), batch: null };
      this._built.floors.set(floor.id, fs);
      this._buildStruct(floor, fs, this._structKey(floor));
      for (const it of floor.items) this._addItem(floor, fs, it, this._itemKey(floor, fs, it), false);
      this._rebatch(fs, true);
    }
    this._afterBuild();
  }

  _patch() {
    const floors = this.visibleFloors();
    let touched = false;
    let fresh = false;
    for (const floor of floors) {
      const fs = this._built.floors.get(floor.id);
      fs.group.position.y = floor.elevation;
      const sk = this._structKey(floor);
      if (sk !== fs.structKey) {
        this._buildStruct(floor, fs, sk);
        touched = true;
      }
      let unbatch = false;
      const seen = new Set();
      for (const it of floor.items) {
        seen.add(it.id);
        const st = fs.items.get(it.id);
        const key = this._itemKey(floor, fs, it);
        if (st && st.key === key) continue;
        if (st) unbatch = this._removeItem(fs, it.id) || unbatch;
        this._addItem(floor, fs, it, key, true);
        touched = true;
        fresh = true;
      }
      for (const id of [...fs.items.keys()]) {
        if (seen.has(id)) continue;
        unbatch = this._removeItem(fs, id) || unbatch;
        touched = true;
      }
      // Geändertes Objekt steckte im Sammel-Mesh: ohne die frisch gebauten neu bündeln
      if (unbatch) this._rebatch(fs, false);
    }
    if (!touched) return;
    this._buildGround(floors);
    if (fresh) this._scheduleBatch();
    this._afterBuild();
  }

  _afterBuild() {
    // Lampen je Raum (für das Raumleuchten) aus dem aktuellen Plan
    for (const R of this.dyn.rooms) {
      const floor = this.plan.floors.find((f) => f.id === R.floor.id) || R.floor;
      R.floor = floor;
      R.lights = floor.items.filter((it) => it.kind === 'light' && it.entity && pointInPolygon([it.x, it.y], R.room.points));
    }
    const ids = new Set();
    for (const L of this.dyn.lights) ids.add(L.it.entity);
    for (const R of this.dyn.rooms) if (R.room.presence) ids.add(R.room.presence);
    for (const O of this.dyn.openings) ids.add(O.it.entity);
    for (const R of this.dyn.shutters) ids.add(R.cover);
    for (const S of this.dyn.screens) ids.add(S.it.entity);
    for (const S of this.dyn.sensors) ids.add(S.it.entity);
    for (const P of this.dyn.people) ids.add(P.entity);
    ids.delete(null);
    ids.delete(undefined);
    this._watch = [...ids];
    this._updateSelectionBox();
    this._applyStates();
    this.requestRender();
  }

  _buildGround(floors) {
    const allB = floors.map(viewBounds);
    if (!allB.length) return;
    const minX = Math.floor(Math.min(...allB.map((b) => b.minX)) - 3);
    const maxX = Math.ceil(Math.max(...allB.map((b) => b.maxX)) + 3);
    const minY = Math.floor(Math.min(...allB.map((b) => b.minY)) - 3);
    const maxY = Math.ceil(Math.max(...allB.map((b) => b.maxY)) + 3);
    const base = Math.min(...floors.map((f) => f.elevation));
    const key = [minX, maxX, minY, maxY, base].join('|');
    if (key === this._groundKey) return;
    this._groundKey = key;
    if (this._ground) {
      this.root.remove(this._ground);
      this._disposeObj(this._ground);
    }
    const g = new THREE.Group();
    if (this.opts.theme === 'neon') {
      // Weltraum: runde Plattform mit Raster, die zum Rand ins All ausläuft
      const size = Math.ceil(Math.max(maxX - minX, maxY - minY) * 1.5) + 6;
      const disc = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({ map: spaceGround(size), transparent: true, depthWrite: false }),
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set((minX + maxX) / 2, base - 0.01, (minY + maxY) / 2);
      disc.renderOrder = -1;
      g.add(disc);
    } else {
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(maxX - minX, maxY - minY), new THREE.MeshStandardMaterial({ color: this.theme.ground, roughness: 1 }));
      ground.rotation.x = -Math.PI / 2;
      ground.position.set((minX + maxX) / 2, base - 0.012, (minY + maxY) / 2);
      g.add(ground);
    }
    this._ground = g;
    this.root.add(g);
  }

  _buildStruct(floor, fs, key) {
    if (fs.struct) {
      fs.group.remove(fs.struct);
      this._disposeObj(fs.struct);
      this._dropOwner(`s:${floor.id}`);
    }
    const g = new THREE.Group();
    this._tag(`s:${floor.id}`, () => {
      this._buildRooms(floor, g);
      this._buildWalls(floor, g);
      this._buildRailings(floor, g);
    });
    fs.struct = g;
    fs.structKey = key;
    fs.group.add(g);
  }

  _addItem(floor, fs, it, key, fresh) {
    const allow = (this._pointLights || 0) < MAX_POINT_LIGHTS && !this.lowEnd;
    let obj = null;
    const nDyn = this._tag(`i:${it.id}`, () => {
      obj = this._buildItem(floor, it, allow);
    });
    if (!obj) {
      fs.items.set(it.id, { key, obj: null });
      return;
    }
    if (obj.userData.hasPointLight) this._pointLights = (this._pointLights || 0) + 1;
    // statisch = keine Live-Zustände, kein Licht, keine Beschriftung → darf ins Sammel-Mesh
    let isStatic = nDyn === 0 && it.kind === 'furniture';
    if (isStatic) obj.traverse((o) => (o.isCSS2DObject ? (isStatic = false) : null));
    fs.items.set(it.id, { key, obj, static: isStatic, box: boxOf(obj), fresh, batched: false });
    fs.group.add(obj);
  }

  // entfernt ein Objekt; true = es steckte im Sammel-Mesh (das dann neu gebündelt werden muss)
  _removeItem(fs, id) {
    const st = fs.items.get(id);
    if (!st) return false;
    fs.items.delete(id);
    this._dropOwner(`i:${id}`);
    if (st.obj) {
      if (st.obj.userData.hasPointLight) this._pointLights--;
      st.obj.parent?.remove(st.obj);
      this._disposeObj(st.obj);
    }
    return !!st.batched;
  }

  _scheduleBatch() {
    clearTimeout(this._batchT);
    this._batchT = setTimeout(() => {
      if (!this._built) return;
      for (const fs of this._built.floors.values()) {
        if ([...fs.items.values()].some((st) => st.static && st.fresh)) this._rebatch(fs, true);
      }
      this.requestRender();
    }, 1200);
  }

  /**
   * Statische Möbel einer Etage zu wenigen großen Meshes zusammenfassen (eines je Material).
   * Spart Hunderte Draw-Calls; die Einzelobjekte bleiben unsichtbar erhalten (Quelle fürs
   * nächste Bündeln). Klicks werden über Vertex-Bereiche wieder dem Objekt zugeordnet.
   */
  _rebatch(fs, all) {
    if (fs.batch) {
      fs.group.remove(fs.batch);
      fs.batch.traverse((o) => o.geometry?.dispose());
      fs.batch = null;
    }
    fs.group.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(fs.group.matrixWorld).invert();
    const m = new THREE.Matrix4();
    const buckets = new Map();
    const members = [];
    for (const [id, st] of fs.items) {
      if (st.obj) st.obj.visible = true;
      st.batched = false;
      if (!st.static || !st.obj || (!all && st.fresh)) continue;
      st.obj.traverse((o) => {
        if (!(o.isMesh || o.isLineSegments) || !o.geometry || Array.isArray(o.material)) return;
        const key = (o.isMesh ? 'm' : 'l') + o.material.uuid;
        let b = buckets.get(key);
        if (!b) buckets.set(key, (b = { mat: o.material, line: !o.isMesh, geos: [], ranges: [], n: 0 }));
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        m.multiplyMatrices(inv, o.matrixWorld);
        g.applyMatrix4(m);
        const count = g.attributes.position.count;
        b.ranges.push({ start: b.n, end: b.n + count, pick: o.userData.pick || { type: 'item', id, entity: null } });
        b.n += count;
        b.geos.push(g);
      });
      st.batched = true;
      st.fresh = false;
      members.push(st);
    }
    if (!members.length) return;
    const grp = new THREE.Group();
    for (const b of buckets.values()) {
      const merged = b.geos.length > 1 ? mergeGeometries(b.geos, false) : b.geos[0];
      const parts = merged ? [[merged, b.ranges]] : b.geos.map((g, i) => [g, [{ ...b.ranges[i], start: 0, end: b.ranges[i].end - b.ranges[i].start }]]);
      if (merged && b.geos.length > 1) b.geos.forEach((g) => g.dispose());
      for (const [geo, ranges] of parts) {
        const obj = b.line ? new THREE.LineSegments(geo, b.mat) : new THREE.Mesh(geo, b.mat);
        if (!b.line) obj.userData.ranges = ranges;
        grp.add(obj);
      }
    }
    for (const st of members) st.obj.visible = false;
    fs.batch = grp;
    fs.group.add(grp);
  }

  get _settings() {
    return { colored_floors: false, outlines: 'subtle', ...(this.plan?.settings || {}) };
  }

  _buildRooms(floor, group) {
    const t = this.theme;
    const colored = !!this._settings.colored_floors;
    for (const room of floor.rooms) {
      const shape = new THREE.Shape(room.points.map(([x, y]) => new THREE.Vector2(x, -y)));
      const geo = new THREE.ShapeGeometry(shape);
      // UVs auf das Raumrechteck legen, damit der Verlauf in jedem Raum mittig sitzt
      const xs = room.points.map((p) => p[0]);
      const ys = room.points.map((p) => -p[1]);
      const minX = Math.min(...xs);
      const minY = Math.min(...ys);
      const w = Math.max(0.01, Math.max(...xs) - minX);
      const h = Math.max(0.01, Math.max(...ys) - minY);
      const pos = geo.attributes.position;
      const uv = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        uv[i * 2] = (pos.getX(i) - minX) / w;
        uv[i * 2 + 1] = (pos.getY(i) - minY) / h;
      }
      const kind = roomKind(room);
      let base;
      let mat;
      if (kind.outdoor) {
        // Außenbereich: Holz, Rasen oder Platten in Metern gekachelt (eine Textur = 2 m)
        for (let i = 0; i < pos.count; i++) {
          uv[i * 2] = pos.getX(i) / 2;
          uv[i * 2 + 1] = pos.getY(i) / 2;
        }
        base = this.opts.theme === 'neon' ? lerpHex(t.floor, kind.floor, 0.55) : col(kind.floor);
        mat = new THREE.MeshStandardMaterial({ color: base, map: outdoorTexture(kind.id), roughness: 0.95, metalness: 0, emissive: 0x000000 });
      } else {
        base = colored ? lerpHex(t.floor, room.color || '#7aa2f7', t.floorTint) : col(t.floor);
        mat = new THREE.MeshStandardMaterial({ color: base, map: floorGradient(), roughness: 0.9, metalness: 0, emissive: 0x000000 });
      }
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = kind.outdoor ? 0.0005 : 0.002;
      mesh.userData.pick = { type: 'room', id: room.id, entity: room.presence || null };
      group.add(mesh);

      if (colored) {
        const outline = new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(room.points.map(([x, y]) => new THREE.Vector3(x, 0.006, y))),
          new THREE.LineBasicMaterial({ color: room.color, transparent: true, opacity: this.opts.theme === 'neon' ? 0.6 : 0.4 }),
        );
        group.add(outline);
      }

      const c = centroid(room.points);
      let label = null;
      if (this.opts.labels) {
        const el = document.createElement('div');
        el.className = 'p3d-label room';
        el.textContent = room.name;
        Object.assign(el.style, labelStyle(this.theme, colored ? room.color : '#2ec4b0'));
        label = new CSS2DObject(el);
        label.position.set(c[0], 0.05, c[1]);
        group.add(label);
      }

      const lights = floor.items.filter((it) => it.kind === 'light' && it.entity && pointInPolygon([it.x, it.y], room.points));
      this.dyn.rooms.push({ room, floor, mat, base, lights, label, center: c });

      if (room.presence) this.dyn.people.push(this._makePerson(group, c, room.color, room.presence, room.id));
    }
  }

  /** Balkongeländer: Pfosten, Handlauf und Glasfüllung an den freien Balkonkanten. */
  _buildRailings(floor, group) {
    const rails = deriveRailings(floor);
    if (!rails.length) return;
    const H = 1.0;
    const neon = this.theme.furnitureMode === 'neon';
    const metal = new THREE.MeshStandardMaterial({ color: neon ? lerpHex(this.theme.floor, '#c0caf5', 0.55) : col('#8a90a2'), roughness: 0.4, metalness: 0.5 });
    const metalGeos = [];
    const glassGeos = [];
    for (const r of rails) {
      const len = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]);
      const ang = Math.atan2(r.b[1] - r.a[1], r.b[0] - r.a[0]);
      const place = (geo, along, y) => {
        geo.rotateY(-ang);
        geo.translate(r.a[0] + Math.cos(ang) * along, y, r.a[1] + Math.sin(ang) * along);
        return geo;
      };
      metalGeos.push(place(new THREE.BoxGeometry(len + 0.04, 0.045, 0.06), len / 2, H));
      metalGeos.push(place(new THREE.BoxGeometry(len, 0.03, 0.04), len / 2, 0.08));
      const n = Math.max(1, Math.round(len / 1.2));
      for (let i = 0; i <= n; i++) metalGeos.push(place(new THREE.BoxGeometry(0.045, H, 0.045), (i * len) / n, H / 2));
      glassGeos.push(place(new THREE.BoxGeometry(len - 0.06, H - 0.16, 0.012), len / 2, H / 2 + 0.03));
    }
    this._addParts(group, metalGeos, metal, null, null);
    this._addParts(group, glassGeos, this._glassMat(), null, null);
    if (this.theme.wallEdge !== undefined) {
      const pts = [];
      for (const r of rails) pts.push(new THREE.Vector3(r.a[0], H + 0.025, r.a[1]), new THREE.Vector3(r.b[0], H + 0.025, r.b[1]));
      const lines = new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: this.theme.wallEdge, transparent: true, opacity: (this.theme.wallEdgeOpacity ?? 0.7) * 0.8 }),
      );
      group.add(lines);
    }
  }

  _buildWalls(floor, group) {
    const t = this.theme;
    const mode = this.opts.walls;
    if (mode === 'off') return;
    const H = mode === 'low' ? Math.min(1.1, floor.wall_height) : floor.wall_height;
    const T = floor.wall_thickness;
    const walls = deriveWalls(floor);
    const geos = [];
    for (const wall of walls) {
      const len = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
      const ang = Math.atan2(wall.dir[1], wall.dir[0]);
      const ops = openingsOnWall(wall, floor.items, T);
      const pieces = [];
      let cur = 0;
      for (const o of ops) {
        if (o.s > cur) pieces.push([cur, o.s, 0, H]);
        if (o.z0 > 0.01) pieces.push([o.s, o.e, 0, Math.min(o.z0, H)]);
        if (o.z1 < H - 0.01) pieces.push([o.s, o.e, o.z1, H]);
        cur = Math.max(cur, o.e);
      }
      if (cur < len) pieces.push([cur, len, 0, H]);
      for (const [s, e, z0, z1] of pieces) {
        if (e - s < 0.005 || z1 - z0 < 0.005) continue;
        const g = boxGeo(e - s + (s === 0 ? T / 2 : 0) + (e >= len - 1e-6 ? T / 2 : 0), z1 - z0, T);
        const mid = (s + e) / 2 + ((e >= len - 1e-6 ? T / 4 : 0) - (s === 0 ? T / 4 : 0));
        const m = new THREE.Matrix4()
          .makeTranslation(wall.a[0] + wall.dir[0] * mid, (z0 + z1) / 2, wall.a[1] + wall.dir[1] * mid)
          .multiply(new THREE.Matrix4().makeRotationY(-ang));
        g.applyMatrix4(m);
        geos.push(g);
      }
    }
    const merged = merge(geos);
    if (!merged) return;
    // Verlauf von unten (dunkel) nach oben (hell) statt vieler Konturlinien
    shadeVertical(merged, t.wallBottom ?? t.wall, t.wallTop ?? t.wall, 0, H);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.85,
      transparent: t.wallOpacity < 1,
      opacity: t.wallOpacity,
      depthWrite: t.wallOpacity >= 0.85,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.renderOrder = 1;
    group.add(mesh);

    // Nur die Oberkante der Wände nachzeichnen: keine Linien an Fenstern, Türen oder Wandstößen
    const pts = this._wallTopOutline(walls, T, H + 0.004);
    if (pts.length) {
      const lines = new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: t.wallEdge, transparent: true, opacity: t.wallEdgeOpacity }),
      );
      lines.renderOrder = 2;
      group.add(lines);
    }
  }

  /** Linien entlang beider Wandseiten oben, an Ecken sauber verlängert bzw. gekürzt. */
  _wallTopOutline(walls, T, y) {
    const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.02;
    const out = [];
    for (const w of walls) {
      const n = [-w.dir[1], w.dir[0]];
      const len = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]);
      // Art der Enden bestimmen: Ecke (mit Richtung der anderen Wand), T-Stoß oder freies Ende
      const endInfo = (p, away) => {
        for (const o of walls) {
          if (o === w) continue;
          if (near(p, o.a)) return { kind: 'corner', d: o.dir };
          if (near(p, o.b)) return { kind: 'corner', d: [-o.dir[0], -o.dir[1]] };
        }
        for (const o of walls) {
          if (o === w) continue;
          if (projectToSegment(p, o.a, o.b).dist < 0.02) return { kind: 'tee' };
        }
        return { kind: 'free', away };
      };
      const ea = endInfo(w.a, [-w.dir[0], -w.dir[1]]);
      const eb = endInfo(w.b, w.dir);
      for (const side of [1, -1]) {
        const off = [n[0] * side * (T / 2), n[1] * side * (T / 2)];
        const adj = (info) => {
          if (info.kind === 'tee') return -T / 2;
          if (info.kind === 'free') return T / 2;
          // Innenseite (andere Wand läuft zur selben Seite) kürzen, Außenseite verlängern
          const dot = info.d[0] * n[0] * side + info.d[1] * n[1] * side;
          return dot > 0.1 ? -T / 2 : dot < -0.1 ? T / 2 : 0;
        };
        const t0 = -adj(ea);
        const t1 = len + adj(eb);
        if (t1 - t0 < 0.01) continue;
        const p0 = [w.a[0] + w.dir[0] * t0 + off[0], w.a[1] + w.dir[1] * t0 + off[1]];
        const p1 = [w.a[0] + w.dir[0] * t1 + off[0], w.a[1] + w.dir[1] * t1 + off[1]];
        out.push(new THREE.Vector3(p0[0], y, p0[1]), new THREE.Vector3(p1[0], y, p1[1]));
      }
      // freie Enden mit einer Querlinie schließen
      for (const [p, info, sign] of [[w.a, ea, -1], [w.b, eb, 1]]) {
        if (info.kind !== 'free') continue;
        const c = [p[0] + w.dir[0] * sign * (T / 2), p[1] + w.dir[1] * sign * (T / 2)];
        out.push(
          new THREE.Vector3(c[0] + n[0] * (T / 2), y, c[1] + n[1] * (T / 2)),
          new THREE.Vector3(c[0] - n[0] * (T / 2), y, c[1] - n[1] * (T / 2)),
        );
      }
    }
    return out;
  }

  // gemeinsam genutzte Materialien (gleiche Farbe = gleiches Material → bündelbar, weniger Zustandswechsel)
  _cached(key, make) {
    const mc = (this._mc ||= new Map());
    let v = mc.get(key);
    if (!v) {
      v = make();
      for (const m of v.isMaterial ? [v] : Object.values(v)) if (m) m.userData.shared = true;
      mc.set(key, v);
    }
    return v;
  }

  _materials(color) {
    return this._cached(`mats|${color}`, () => {
      const m = this._makeMaterials(color);
      dampDirect(m.body);
      dampDirect(m.soft);
      return m;
    });
  }

  _makeMaterials(color) {
    const t = this.theme;
    const outlines = this._settings.outlines;
    const edgeOpacity = outlines === 'off' ? 0 : outlines === 'strong' ? t.edgeOpacity : t.edgeOpacity * 0.32;
    const edge =
      edgeOpacity > 0
        ? new THREE.LineBasicMaterial({
            color: t.furnitureMode === 'neon' ? lerpHex(color, '#ffffff', 0.1) : 0x5b6577,
            transparent: true,
            opacity: edgeOpacity,
          })
        : null;
    if (t.furnitureMode === 'neon') {
      return {
        body: new THREE.MeshStandardMaterial({ color: lerpHex(t.floor, color, 0.45), roughness: 0.65, vertexColors: true }),
        soft: new THREE.MeshStandardMaterial({ color: lerpHex(t.floor, color, 0.65), roughness: 0.85, vertexColors: true }),
        edge,
        softEdge: outlines === 'strong' ? edge : null,
      };
    }
    return {
      body: new THREE.MeshStandardMaterial({ color: col(color), roughness: 0.75, vertexColors: true }),
      soft: new THREE.MeshStandardMaterial({ color: lerpHex(color, '#ffffff', 0.35), roughness: 0.95, vertexColors: true }),
      edge,
      softEdge: null,
    };
  }

  _extraMat(color, kind) {
    return this._cached(`extra|${kind}|${color}`, () => dampDirect(this._makeExtraMat(color, kind)));
  }

  _makeExtraMat(color, kind) {
    const neon = this.theme.furnitureMode === 'neon';
    if (kind === 'glass') return this._glassMat();
    if (kind === 'mirror') return new THREE.MeshStandardMaterial({ color: col(color), metalness: 0.25, roughness: 0.15, emissive: col('#7aa2f7'), emissiveIntensity: neon ? 0.22 : 0.08 });
    if (kind === 'water') {
      return new THREE.MeshStandardMaterial({ color: col(color), transparent: true, opacity: 0.45, roughness: 0.1, emissive: col(color), emissiveIntensity: neon ? 0.25 : 0.08, depthWrite: false });
    }
    return new THREE.MeshStandardMaterial({ color: neon ? lerpHex(this.theme.floor, color, 0.82) : col(color), roughness: 0.75, vertexColors: true });
  }

  _glassMat() {
    return new THREE.MeshStandardMaterial({
      color: this.theme.glass,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
      metalness: 0.1,
      emissive: 0x000000,
      depthWrite: false,
    });
  }

  _addParts(group, geos, mat, edgeMat, pick) {
    const g = merge(geos);
    if (!g) return null;
    if (mat.vertexColors) {
      g.computeBoundingBox();
      shadeVertical(g, 0x7b7f8c, 0xffffff, g.boundingBox.min.y, g.boundingBox.max.y);
    }
    const mesh = new THREE.Mesh(g, mat);
    mesh.userData.pick = pick;
    group.add(mesh);
    if (edgeMat && g.attributes.position.count < 2400) group.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 35), edgeMat));
    return mesh;
  }

  _buildItem(floor, it, allowPointLight) {
    const group = new THREE.Group();
    group.position.set(it.x, it.z, it.y);
    group.rotation.y = -it.rot * DEG;
    group.userData.itemId = it.id;
    const pick = { type: 'item', id: it.id, entity: it.entity || null };
    const mats = this._materials(it.color || '#8a90a2');

    if (it.kind === 'furniture') {
      const parts = furnitureParts(it.type, it.w, it.d, it.h, it);
      this._addParts(group, parts.body, mats.body, mats.edge, pick);
      this._addParts(group, parts.soft, mats.soft, mats.softEdge, pick);
      if (parts.glass.length) this._addParts(group, parts.glass, this._cached('glass', () => this._glassMat()), null, pick);
      // Teile mit eigener Farbe (Töpfe, Stämme, Wasser, Spiegel …) nach Farbe/Art gebündelt
      const byKey = new Map();
      for (const e of parts.extra) {
        const key = `${e.kind}|${e.color}`;
        if (!byKey.has(key)) byKey.set(key, { ...e, geos: [] });
        byKey.get(key).geos.push(e.geo);
      }
      for (const e of byKey.values()) this._addParts(group, e.geos, this._extraMat(e.color, e.kind), null, pick);
      if (parts.screen) {
        const smat = dampDirect(new THREE.MeshStandardMaterial({ color: 0x0b0c12, emissive: 0x000000, roughness: 0.3 }));
        const screen = new THREE.Mesh(parts.screen, smat);
        screen.userData.pick = pick;
        group.add(screen);
        if (it.entity) this.dyn.screens.push({ it, mat: smat });
      }
      if (parts.glow.length) {
        // Leuchtteile (Lichtring der Echos, Heizkörper): leuchten in der Katalogfarbe, wenn die Entität aktiv ist
        const entry = catalogEntry(it.type);
        const gmat = dampDirect(new THREE.MeshStandardMaterial({ color: mats.body.color.clone(), emissive: 0x000000, roughness: 0.5, vertexColors: false }));
        if (it.type.startsWith('echo')) gmat.color.set(0x1f2335);
        this._addParts(group, parts.glow, gmat, null, pick);
        if (it.entity) this.dyn.screens.push({ it, mat: gmat, color: entry.glow || '#7aa2f7', glowPart: true });
      }
      return group;
    }

    if (it.kind === 'light') return this._buildLight(floor, it, group, mats, pick, allowPointLight);
    if (it.kind === 'window' || it.kind === 'door') return this._buildOpening(floor, it, group, pick);
    if (it.kind === 'sensor') return this._buildSensor(floor, it, group, mats, pick);
    return null;
  }

  _buildLight(floor, it, group, mats, pick, allowPointLight) {
    const W = it.w;
    const H = it.h;
    const D = it.d;
    const emissive = new THREE.MeshStandardMaterial({ color: 0x3a3f55, emissive: 0x000000, roughness: 0.4 });
    const shell = this.theme.furnitureMode === 'neon' ? mats.body : new THREE.MeshStandardMaterial({ color: 0xd8dce8, roughness: 0.6 });
    const bulbPos = new THREE.Vector3(0, H / 2, 0);
    const shellGeos = [];
    const lampGeos = [];
    switch (it.type) {
      case 'ceiling':
        shellGeos.push(cylGeo(W / 2, W / 2, H * 0.4, 0, H * 0.8, 0, 28));
        lampGeos.push(cylGeo(W / 2 - 0.01, W / 2 - 0.01, H * 0.6, 0, H * 0.3, 0, 28));
        bulbPos.set(0, -0.05, 0);
        break;
      case 'spot':
        shellGeos.push(cylGeo(W / 2, W / 2, H, 0, H / 2 + 0.005, 0, 14));
        lampGeos.push(cylGeo(W / 2 - 0.01, W / 2 - 0.01, 0.01, 0, 0.0, 0, 14));
        bulbPos.set(0, -0.05, 0);
        break;
      case 'pendant': {
        const cord = Math.max(0.05, floor.wall_height - (it.z + H));
        shellGeos.push(cylGeo(0.006, 0.006, cord, 0, H + cord / 2, 0, 6));
        shellGeos.push(cylGeo(0.03, W / 2, H * 0.8, 0, H * 0.6, 0, 20, true));
        lampGeos.push(new THREE.SphereGeometry(Math.min(0.07, W * 0.2), 12, 8).translate(0, H * 0.25, 0));
        bulbPos.set(0, H * 0.1, 0);
        break;
      }
      case 'floor_lamp':
      case 'table_lamp': {
        const shadeH = Math.min(0.32, H * 0.35);
        shellGeos.push(cylGeo(W * 0.32, W * 0.38, 0.03, 0, 0.015, 0, 16));
        shellGeos.push(cylGeo(0.012, 0.012, H - shadeH, 0, (H - shadeH) / 2, 0, 6));
        lampGeos.push(cylGeo(W * 0.38, W / 2, shadeH, 0, H - shadeH / 2, 0, 20, false));
        bulbPos.set(0, H - shadeH / 2, 0);
        break;
      }
      case 'chain': {
        // Lichterkette: dünnes Kabel entlang der Punkte, Lämpchen alle ~12 cm
        const pts = it.pts || [];
        let sx = 0;
        let sz = 0;
        for (let i = 1; i < pts.length; i++) {
          const [ax, az] = pts[i - 1];
          const [bx, bz] = pts[i];
          const len = Math.hypot(bx - ax, bz - az);
          if (len < 0.01) continue;
          const wire = new THREE.CylinderGeometry(0.004, 0.004, len, 5);
          wire.rotateZ(Math.PI / 2);
          wire.rotateY(-Math.atan2(bz - az, bx - ax));
          wire.translate((ax + bx) / 2, 0.012, (az + bz) / 2);
          shellGeos.push(wire);
          const n = Math.max(1, Math.round(len / 0.12));
          for (let k = i === 1 ? 0 : 1; k <= n; k++) {
            lampGeos.push(new THREE.SphereGeometry(0.016, 6, 4).translate(ax + ((bx - ax) * k) / n, 0, az + ((bz - az) * k) / n));
          }
        }
        for (const [x, z] of pts) {
          sx += x;
          sz += z;
        }
        bulbPos.set(sx / Math.max(1, pts.length), 0, sz / Math.max(1, pts.length));
        break;
      }
      case 'strip':
        lampGeos.push(boxGeo(W, Math.max(H, 0.01), Math.max(D, 0.01), 0, Math.max(H, 0.01) / 2, 0));
        bulbPos.set(0, 0.15, 0);
        break;
      default:
        lampGeos.push(new THREE.SphereGeometry(Math.min(W, H) / 2, 16, 12).translate(0, H / 2, 0));
    }
    if (shellGeos.length) this._addParts(group, shellGeos, shell, mats.edge, pick);
    const lamp = this._addParts(group, lampGeos, emissive, null, pick);

    let point = null;
    if (allowPointLight && it.entity) {
      // Wie bei NeonPlan: das Licht färbt den Raum (Wände, Boden), die Leuchte selbst glüht kaum.
      // Die Lichtquelle sitzt dafür frei im Raum (nicht direkt an Wand oder Tisch → keine
      // grellen Flecken), Reichweite groß, Abnahme moderat.
      point = new THREE.PointLight(0xffd9a0, 0, it.type === 'strip' ? 6 : 9, 1.35);
      point.position.copy(bulbPos);
      const ceilingLike = ['ceiling', 'pendant', 'spot'].includes(it.type);
      if (ceilingLike) point.position.y = Math.min(point.position.y, -0.35);
      else point.position.y = Math.max(point.position.y, 1.35 - it.z);
      // Strip an der Wand/Möbelrückseite: Licht etwas nach vorn in den Raum
      if (it.type === 'strip') point.position.z += 0.5;
      // Lichterkette hängt meist an Wand/Decke: Licht ein Stück zur Raummitte ziehen
      if (it.type === 'chain') {
        const room = roomAt(floor, [it.x, it.y]);
        if (room) {
          const [cx, cy] = centroid(room.points);
          const a = it.rot * DEG;
          const dx = cx - it.x;
          const dy = cy - it.y;
          const lx = dx * Math.cos(a) + dy * Math.sin(a);
          const ly = -dx * Math.sin(a) + dy * Math.cos(a);
          point.position.x += (lx - point.position.x) * 0.45;
          point.position.z += (ly - point.position.z) * 0.45;
        }
      }
      group.add(point);
      group.userData.hasPointLight = true;
    }
    // weicher Lichtkegel am Boden für Strips/Leuchten (sieht im Neon-Look gut aus)
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
      map: haloGradient(),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ceilingLike = ['ceiling', 'pendant', 'spot'].includes(it.type);
    const haloR = it.type === 'strip' ? Math.max(0.6, W / 2 + 0.6) : it.type === 'chain' ? Math.max(W, D) / 2 + 0.8 : ceilingLike ? 2.4 : 1.3;
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), haloMat);
    halo.userData.noBox = true;
    halo.scale.set(haloR, it.type === 'strip' ? 0.9 : haloR, 1);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(0, -it.z + 0.012, it.type === 'strip' ? 0.2 : 0);
    group.add(halo);

    if (it.entity) this.dyn.lights.push({ it, mat: emissive, point, halo, haloMat, lamp });
    return group;
  }

  _buildOpening(floor, it, group, pick) {
    // Innentüren und Durchgänge bleiben unsichtbar: nur der Ausschnitt in der Wand
    if (it.kind === 'door' && !VISIBLE_DOORS.has(it.type)) return group;
    const W = it.w;
    const H = it.h;
    const D = Math.max(0.05, it.d);
    const fr = 0.05;
    const glassDoor = it.kind === 'door' && it.type === 'patio_door';
    const frameMat = this.theme.furnitureMode === 'neon'
      ? new THREE.MeshStandardMaterial({ color: lerpHex(this.theme.floor, it.color, 0.35), roughness: 0.6 })
      : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
    const edgeMat = new THREE.LineBasicMaterial({ color: col(it.color), transparent: true, opacity: 0.9 });
    const frame = [];
    frame.push(boxGeo(W, fr, D, 0, H - fr / 2, 0));
    frame.push(boxGeo(fr, H, D, -W / 2 + fr / 2, H / 2, 0));
    frame.push(boxGeo(fr, H, D, W / 2 - fr / 2, H / 2, 0));
    if (it.kind === 'window') frame.push(boxGeo(W, fr, D, 0, fr / 2, 0));
    this._addParts(group, frame, frameMat, edgeMat, pick);

    const pivot = new THREE.Group();
    const hingeSign = it.hinge === 'right' ? 1 : -1;
    const dirSign = it.invert ? -1 : 1;
    let leafMat;
    if (it.kind === 'window') {
      leafMat = this._glassMat();
      const iw = W - fr * 2;
      const ih = H - fr * 2;
      const sash = new THREE.Group();
      const glass = new THREE.Mesh(boxGeo(iw, ih, 0.012), leafMat);
      glass.userData.pick = pick;
      sash.add(glass);
      sash.add(new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo(iw, ih, 0.03)), edgeMat));
      if (it.open_style === 'swing') {
        pivot.position.set(hingeSign * (W / 2 - fr), fr, 0);
        sash.position.set(-hingeSign * (iw / 2), ih / 2, 0);
      } else {
        pivot.position.set(0, fr, 0);
        sash.position.set(0, ih / 2, 0);
      }
      pivot.add(sash);
    } else {
      leafMat = glassDoor
        ? this._glassMat()
        : this.theme.furnitureMode === 'neon'
          ? new THREE.MeshStandardMaterial({ color: lerpHex(this.theme.floor, it.color, 0.3), roughness: 0.7, emissive: 0x000000 })
          : new THREE.MeshStandardMaterial({ color: col(it.color), roughness: 0.7, emissive: 0x000000 });
      const lw = W - fr * 2;
      const lh = H - fr;
      const leafGeo = boxGeo(lw, lh, glassDoor ? 0.015 : 0.04, -hingeSign * (lw / 2), lh / 2, 0);
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.userData.pick = pick;
      pivot.position.set(hingeSign * (W / 2 - fr), 0, 0);
      pivot.add(leaf);
      pivot.add(new THREE.LineSegments(new THREE.EdgesGeometry(leafGeo), edgeMat));
    }
    group.add(pivot);
    const entry = { it, pivot, leafMat, axis: 'y', target: 0, current: 0, maxAngle: 0 };
    if (it.kind === 'window' && it.open_style !== 'swing') {
      entry.axis = 'x';
      entry.maxAngle = -0.22 * dirSign;
    } else if (it.kind === 'window') {
      entry.maxAngle = 1.1 * hingeSign * dirSign;
    } else {
      entry.maxAngle = 1.35 * hingeSign * dirSign;
    }
    if (it.entity) this.dyn.openings.push(entry);

    // Rollo: fährt von oben über das Fenster (eigenes oder das Rollo des Raums)
    const cover = windowCover(floor, it);
    if (cover) {
      const sw = W - fr * 2;
      const sh = H - fr * 2;
      const tex = slatPattern().clone();
      tex.needsUpdate = true;
      tex.repeat.set(1, sh / 0.06);
      const mat = new THREE.MeshStandardMaterial({
        color: this.theme.furnitureMode === 'neon' ? 0x6b7390 : 0xd8dce8,
        map: tex,
        roughness: 0.8,
      });
      const geo = boxGeo(sw, sh, 0.03, 0, -sh / 2, 0); // Oberkante bei y=0, wächst nach unten
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.pick = { type: 'item', id: it.id, entity: cover };
      const holder = new THREE.Group();
      holder.position.set(0, H - fr, D / 2 + 0.03);
      holder.add(mesh);
      holder.scale.y = 0.001;
      holder.visible = false;
      group.add(holder);
      this.dyn.shutters.push({ it, cover, holder, current: 0, target: 0 });
    }
    return group;
  }

  _buildSensor(floor, it, group, mats, pick) {
    const mat = new THREE.MeshStandardMaterial({ color: lerpHex('#24283b', it.color, 0.4), emissive: 0x000000, roughness: 0.5 });
    const puck = new THREE.Mesh(cylGeo(it.w / 2, it.w / 2, it.h, 0, it.h / 2, 0, 16), mat);
    puck.userData.pick = pick;
    group.add(puck);
    const entry = { it, mat, label: null, person: null };
    if (it.show === 'value' || (it.entity && domainOf(it.entity) === 'sensor')) {
      const el = document.createElement('div');
      el.className = 'p3d-label value';
      Object.assign(el.style, labelStyle(this.theme, it.color, true));
      const label = new CSS2DObject(el);
      label.position.set(0, it.h + 0.12, 0);
      group.add(label);
      entry.label = label;
    }
    if (it.show === 'person' && it.entity) {
      // Figur steht in der Mitte des Raums, in dem der Sensor hängt (Sensoren melden keine Position)
      const room = roomAt(floor, [it.x, it.y]);
      const pos = room ? centroid(room.points) : [it.x, it.y];
      const already = room && this.dyn.people.some((p) => p.roomId === room.id);
      if (!already) {
        const parent = this.root.children.find((c) => c.userData.floorId === floor.id);
        entry.person = this._makePerson(parent || this.root, pos, it.color, it.entity, room?.id);
        this.dyn.people.push(entry.person);
      }
    }
    if (it.entity) this.dyn.sensors.push(entry);
    return group;
  }

  _makePerson(group, [x, y], color, entity, roomId) {
    // Personen immer im Türkis der Sensoren, damit sie sich vom Raum abheben
    const pc = '#73daca';
    // Figur leuchtet nur noch leicht (früher 1,25 → stark überstrahlt), reagiert gedämpft auf Licht
    const mat = dampDirect(
      new THREE.MeshStandardMaterial({
        color: lerpHex('#1a1b26', pc, 0.55),
        emissive: col(pc),
        emissiveIntensity: 0.13,
        transparent: true,
        opacity: 0.92,
        roughness: 0.8,
      }),
    );
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.36, 32),
      new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.015;
    const fig = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.78, 4, 14), mat);
    body.position.y = 0.17 + 0.39 + 0.12;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), mat);
    head.position.y = 1.36;
    fig.add(body, head, ring);
    fig.position.set(x + 0.55, 0, y - 0.45);
    fig.visible = false;
    fig.scale.setScalar(0.001);
    group.add(fig);
    return { fig, mat, entity, roomId, shown: 0, target: 0 };
  }

  _updateSelectionBox() {
    if (this._selBox) {
      this._selBox.parent?.remove(this._selBox);
      this._selBox.geometry.dispose();
      this._selBox = null;
    }
    if (!this.selection || !this._built) return;
    for (const fs of this._built.floors.values()) {
      const st = fs.items.get(this.selection);
      if (!st?.box || st.box.isEmpty()) continue;
      const box = st.box.clone().expandByScalar(0.03);
      box.min.y += fs.group.position.y;
      box.max.y += fs.group.position.y;
      this._selBox = new THREE.Box3Helper(box, 0x2ec4b0);
      this.root.add(this._selBox);
      return;
    }
  }

  // ---- Live-Zustände -----------------------------------------------------

  _applyStates() {
    const hass = this.hass;
    if (!hass || !this.plan) return;
    const neon = this.theme.furnitureMode === 'neon';

    const lightById = new Map();
    for (const L of this.dyn.lights) {
      const info = lightInfo(hass, L.it.entity, L.it.glow);
      lightById.set(L.it.id, info);
      const c = new THREE.Color(...info.rgb);
      if (info.on) {
        L.mat.emissive.copy(c);
        L.mat.emissiveIntensity = (L.it.type === 'chain' ? 0.85 : it_isStrip(L.it) ? 0.32 : neon ? 0.42 : 0.5) * info.level;
        L.mat.color.copy(c).multiplyScalar(0.6);
      } else {
        L.mat.emissive.setRGB(0, 0, 0);
        L.mat.color.set(isUnavailable(hass, L.it.entity) ? 0x5a2733 : 0x3a3f55);
      }
      if (L.point) {
        L.point.color.copy(c);
        L.point.intensity = info.on ? (it_isStrip(L.it) ? 6 : neon ? 8 : 4.5) * (0.35 + 0.65 * info.level) : 0;
      }
      L.haloMat.color.copy(c);
      L.haloMat.opacity = info.on ? (neon ? 0.1 : 0.07) * info.level : 0;
    }

    for (const R of this.dyn.rooms) {
      const sum = new THREE.Color(0, 0, 0);
      let n = 0;
      for (const it of R.lights) {
        const info = lightById.get(it.id) || lightInfo(hass, it.entity, it.glow);
        if (!info.on) continue;
        sum.add(new THREE.Color(...info.rgb).multiplyScalar(info.level));
        n++;
      }
      const occupied = R.room.presence && isActive(hass, R.room.presence);
      if (n) {
        const k = neon ? 0.07 : 0.035;
        R.mat.emissive.copy(sum.multiplyScalar(k / Math.max(1, n * 0.7)));
      } else if (occupied) {
        R.mat.emissive.copy(col(R.room.color)).multiplyScalar(neon ? 0.05 : 0.02);
      } else {
        R.mat.emissive.setRGB(0, 0, 0);
      }
    }

    for (const O of this.dyn.openings) {
      const open = isActive(hass, O.it.entity);
      let f = open ? 1 : 0;
      const so = hass.states[O.it.entity];
      if (so && domainOf(O.it.entity) === 'cover' && typeof so.attributes?.current_position === 'number') f = so.attributes.current_position / 100;
      O.target = O.maxAngle * f;
      if (O.leafMat.emissive) {
        O.leafMat.emissive.set(open ? 0xff9e64 : 0x000000);
        O.leafMat.emissiveIntensity = open ? (neon ? 0.9 : 0.4) : 0;
      }
    }

    for (const R of this.dyn.shutters) R.target = coverClosed(hass, R.cover);

    for (const S of this.dyn.screens) {
      const on = glowActive(hass, S.it.entity, S.glowPart);
      S.mat.emissive.set(on ? S.color || 0x7aa2f7 : 0x000000);
      S.mat.emissiveIntensity = on ? (S.glowPart ? (neon ? 0.9 : 0.6) : neon ? 1.1 : 0.7) : 0;
    }

    for (const S of this.dyn.sensors) {
      const on = isActive(hass, S.it.entity);
      S.mat.emissive.copy(on ? col(S.it.color) : new THREE.Color(0, 0, 0));
      S.mat.emissiveIntensity = on ? 1.2 : 0;
      if (S.label) S.label.element.textContent = formatState(hass, S.it.entity);
    }

    for (const P of this.dyn.people) P.target = isActive(hass, P.entity) ? 1 : 0;

    this._watchStates = (this._watch || []).map((id) => hass.states?.[id]);
    this.requestRender();
  }

  _animate(dt) {
    let busy = false;
    const k = Math.min(1, dt * 7);
    if (this._camAnim) {
      // zeitbasiert (nicht über dt): das erste Bild nach einer Pause hätte sonst einen Sprung
      const A = this._camAnim;
      const now = performance.now();
      A.t0 ??= now;
      A.t = Math.min(1, (now - A.t0) / 750);
      // weich an- und auslaufen (easeInOutCubic)
      const e = A.t < 0.5 ? 4 * A.t * A.t * A.t : 1 - Math.pow(-2 * A.t + 2, 3) / 2;
      this.camera.position.lerpVectors(A.fp, A.tp, e);
      this.controls.target.lerpVectors(A.ft, A.tt, e);
      if (A.t >= 1) this._camAnim = null;
      busy = true;
    }
    if (this._flash) {
      const F = this._flash;
      F.t += dt;
      F.line.material.opacity = Math.max(0, 1 - Math.max(0, F.t - 0.6) / 1.1);
      if (F.t > 1.7) {
        this.root.remove(F.line);
        F.line.geometry.dispose();
        this._flash = null;
      }
      busy = true;
    }
    for (const O of this.dyn.openings) {
      const d = O.target - O.current;
      if (Math.abs(d) > 0.002) {
        O.current += d * k;
        busy = true;
      } else O.current = O.target;
      O.pivot.rotation[O.axis] = O.current;
    }
    for (const R of this.dyn.shutters) {
      const d = R.target - R.current;
      if (Math.abs(d) > 0.003) {
        R.current += d * Math.min(1, k * 0.6);
        busy = true;
      } else R.current = R.target;
      R.holder.visible = R.current > 0.01;
      R.holder.scale.y = Math.max(0.001, R.current);
    }
    for (const P of this.dyn.people) {
      const d = P.target - P.shown;
      if (Math.abs(d) > 0.01) {
        P.shown += d * k;
        busy = true;
      } else P.shown = P.target;
      P.fig.visible = P.shown > 0.02;
      P.fig.scale.setScalar(Math.max(0.001, P.shown));
    }
    return busy;
  }

  // ---- Kamera ------------------------------------------------------------

  fit(view = 'iso', animate = false) {
    const floors = this.visibleFloors();
    if (!floors.length) return;
    const bs = floors.map(viewBounds);
    const minX = Math.min(...bs.map((b) => b.minX));
    const maxX = Math.max(...bs.map((b) => b.maxX));
    const minY = Math.min(...bs.map((b) => b.minY));
    const maxY = Math.max(...bs.map((b) => b.maxY));
    const top = Math.max(...floors.map((f) => f.elevation + f.wall_height));
    const base = Math.min(...floors.map((f) => f.elevation));
    const cx = (minX + maxX) / 2;
    const cz = (minY + maxY) / 2;
    const size = Math.max(Math.hypot(maxX - minX, maxY - minY), 3);
    const dist = this._distFor(size, 1.08);
    const target = new THREE.Vector3(cx, (base + top) / 2 - 0.6, cz);
    const pos =
      view === 'top' ? new THREE.Vector3(cx, base + dist * 1.05, cz + 0.01) : new THREE.Vector3(cx - dist * 0.42, base + dist * 0.78, cz + dist * 0.62);
    this.camera.near = Math.max(0.05, dist / 200);
    this.camera.far = Math.max(dist * 20, 700);
    this.camera.updateProjectionMatrix();
    this._moveCamera(pos, target, animate);
    this._fitted = true;
  }

  _distFor(size, k) {
    const fov = (this.camera.fov * Math.PI) / 180;
    return (size / 2 / Math.tan(fov / 2)) * (this.camera.aspect < 1 ? (k + 0.05) / this.camera.aspect : k);
  }

  _moveCamera(pos, target, animate) {
    if (!animate) {
      this._camAnim = null;
      this.controls.target.copy(target);
      this.camera.position.copy(pos);
      this.controls.update();
      this.requestRender();
      return;
    }
    this._camAnim = { fp: this.camera.position.clone(), ft: this.controls.target.clone(), tp: pos, tt: target, t: 0 };
    this.requestRender();
  }

  /** Kamera auf einen Raum fahren (null = ganzer Plan); der Raum blitzt kurz auf. */
  focusRoom(room) {
    if (!room || !this.plan) return this.fit('iso', true);
    const floor = this.plan.floors.find((f) => f.rooms.some((r) => r.id === room.id));
    const elev = floor?.elevation || 0;
    const xs = room.points.map((p) => p[0]);
    const ys = room.points.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cz = (Math.min(...ys) + Math.max(...ys)) / 2;
    const size = Math.max(Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), 2.5);
    const dist = this._distFor(size, 1.45);
    // Blickrichtung behalten, aber nicht zu flach (sonst verdecken die Wände den Raum)
    const dir = this.camera.position.clone().sub(this.controls.target).normalize();
    if (dir.y < 0.62) {
      const h = Math.hypot(dir.x, dir.z) || 1;
      dir.set((dir.x / h) * 0.78, 0.62, (dir.z / h) * 0.78).normalize();
    }
    const target = new THREE.Vector3(cx, elev + 0.4, cz);
    this._moveCamera(target.clone().addScaledVector(dir, dist), target, true);
    // kurzes Aufleuchten der Raumkontur
    if (this._flash) {
      this.root.remove(this._flash.line);
      this._flash.line.geometry.dispose();
    }
    // ein Material für alle Aufleuchter: kein Shader-Kompilieren beim Klick (sonst Ruckler)
    this._flashMat ||= new THREE.LineBasicMaterial({ color: 0x2ec4b0, transparent: true, opacity: 1 });
    this._flashMat.opacity = 1;
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(room.points.map(([x, y]) => new THREE.Vector3(x, elev + 0.03, y))), this._flashMat);
    line.userData.keepMat = true;
    this.root.add(line);
    this._flash = { line, t: 0 };
  }

  // ---- Auswahl per Klick ---------------------------------------------------

  _setupPicking() {
    const el = this.renderer.domElement;
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let down = null;
    el.addEventListener('pointerdown', (ev) => {
      down = { x: ev.clientX, y: ev.clientY, t: performance.now(), button: ev.button };
    });
    el.addEventListener('contextmenu', (ev) => ev.preventDefault());
    el.addEventListener('pointerup', (ev) => {
      if (!down) return;
      const moved = Math.hypot(ev.clientX - down.x, ev.clientY - down.y);
      const held = performance.now() - down.t;
      const button = down.button;
      down = null;
      if (moved > 6 || !this.opts.onPick) return;
      const r = el.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, this.camera);
      let target = null;
      for (const h of ray.intersectObjects(this.root.children, true)) {
        if (!visibleDeep(h.object)) continue;
        const pk = pickOf(h);
        if (pk) {
          target = pk;
          break;
        }
      }
      this.opts.onPick(target, button === 2 || held > 550 ? 'hold' : 'tap', ev);
    });
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._ro?.disconnect();
    this._io?.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    this._disposeRoot();
    this.controls.dispose();
    this.composer?.dispose?.();
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.labelRenderer.domElement.remove();
  }
}

function visibleDeep(o) {
  for (let p = o; p; p = p.parent) if (!p.visible) return false;
  return true;
}

// Klickziel eines Treffers: direkt am Objekt oder über den Vertex-Bereich im Sammel-Mesh
function pickOf(hit) {
  const o = hit.object;
  if (o.userData.pick) return o.userData.pick;
  const r = o.userData.ranges;
  if (!r || hit.faceIndex == null) return null;
  const v = hit.faceIndex * 3;
  let lo = 0;
  let hi = r.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (v < r[mid].start) hi = mid - 1;
    else if (v >= r[mid].end) lo = mid + 1;
    else return r[mid].pick;
  }
  return null;
}

function labelStyle(theme, color, value = false) {
  const dark = theme.furnitureMode === 'neon';
  return {
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    fontSize: value ? '11.5px' : '12px',
    fontWeight: value ? '700' : '600',
    color: dark ? '#e6edf5' : '#14202e',
    background: dark ? 'rgba(13,20,30,0.78)' : 'rgba(255,255,255,0.88)',
    border: `1px solid ${color || '#2ec4b0'}${dark ? '66' : '88'}`,
    borderRadius: '99px',
    padding: '2px 10px',
    whiteSpace: 'nowrap',
    boxShadow: dark ? '0 4px 14px rgba(0,0,0,0.35)' : '0 2px 8px rgba(15,27,43,0.12)',
    backdropFilter: 'blur(4px)',
  };
}

export { hexToRgb };
