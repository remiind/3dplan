// Vorschaubilder für die Bibliothek: jedes Objekt wird mit denselben Bauteilen wie in der 3D-Ansicht
// einmal klein gerendert (schräg von vorne rechts) und als Data-URL im Speicher gehalten.
import * as THREE from 'three';
import { Scene3D } from './scene3d.js';
import { CATALOG, newFloor, newItem } from './model.js';
import { SCENE_THEMES } from './theme.js';

const SIZE = 168;
const cache = new Map(); // `${theme}|${type}` → Data-URL
const listeners = new Set();
let queue = [];
let running = false;
let ctx = null; // { renderer, scene, camera }

/** Fertiges Vorschaubild oder null (wird dann im Hintergrund erzeugt). */
export function thumbnail(type, theme = 'neon') {
  return cache.get(`${theme}|${type}`) || null;
}

/** Wird aufgerufen, sobald neue Vorschaubilder fertig sind. */
export function onThumbnails(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Erzeugt fehlende Vorschaubilder für die übergebenen Typen (in kleinen Paketen, blockiert die Oberfläche nicht). */
export function requestThumbnails(types, theme = 'neon') {
  for (const type of types) {
    const key = `${theme}|${type}`;
    if (!cache.has(key) && !queue.some((q) => q.key === key)) queue.push({ key, type, theme });
  }
  if (!running && queue.length) {
    running = true;
    setTimeout(work, 30);
  }
}

function work() {
  const t0 = performance.now();
  let done = 0;
  try {
    while (queue.length && performance.now() - t0 < 24) {
      const job = queue.shift();
      cache.set(job.key, renderOne(job.type, job.theme));
      done++;
    }
  } catch (err) {
    // ohne WebGL gibt es eben keine Bilder – die Bibliothek fällt auf Farbflächen zurück
    console.warn('3DPlan: Vorschaubilder nicht möglich', err);
    queue = [];
  }
  if (done) for (const fn of listeners) fn();
  if (queue.length) {
    setTimeout(work, 16);
  } else {
    running = false;
    release();
  }
}

function setup() {
  if (ctx) return ctx;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(SIZE, SIZE, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);
  ctx = { renderer, scene, camera, lights: null, theme: null };
  return ctx;
}

function release() {
  if (!ctx) return;
  ctx.renderer.dispose();
  ctx.renderer.forceContextLoss?.();
  ctx = null;
}

function themeLights(c, themeName) {
  if (c.theme === themeName) return;
  if (c.lights) c.scene.remove(c.lights);
  const t = SCENE_THEMES[themeName] || SCENE_THEMES.neon;
  const g = new THREE.Group();
  g.add(new THREE.AmbientLight(0xffffff, t.ambient * 1.1));
  g.add(new THREE.HemisphereLight(0xc0caf5, 0x1a1b26, t.hemi + 0.35));
  const key = new THREE.DirectionalLight(0xffffff, themeName === 'day' ? 1.6 : 1.25);
  key.position.set(2, 4, 3);
  g.add(key);
  const rim = new THREE.DirectionalLight(0x7aa2f7, themeName === 'day' ? 0.3 : 0.7);
  rim.position.set(-3, 2, -2);
  g.add(rim);
  c.scene.add(g);
  c.lights = g;
  c.theme = themeName;
  c.renderer.toneMappingExposure = t.exposure ?? 1;
}

/** Minimaler Scene3D-Ersatz, der nur die Bau-Methoden nutzt. */
function builder(themeName) {
  const b = Object.create(Scene3D.prototype);
  b.opts = { theme: themeName, labels: false, walls: 'full' };
  b.theme = SCENE_THEMES[themeName] || SCENE_THEMES.neon;
  b.plan = { settings: { outlines: 'subtle', colored_floors: false } };
  b.hass = null;
  b.root = new THREE.Group();
  b.dyn = { lights: [], openings: [], screens: [], sensors: [], rooms: [], people: [], shutters: [] };
  return b;
}

// Wandstück, in dem Fenster und Türen sitzen (sonst schweben sie im Nichts)
function wallAround(it, theme) {
  const t = 0.16;
  const side = 0.32;
  const top = it.z + it.h + 0.3;
  const mat = new THREE.MeshStandardMaterial({ color: theme.wallTop, roughness: 0.9, transparent: true, opacity: 0.9 });
  const g = new THREE.Group();
  const add = (w, h, x, y) => {
    if (w <= 0.001 || h <= 0.001) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), mat);
    m.position.set(x, y, 0);
    g.add(m);
  };
  add(side, top, -it.w / 2 - side / 2, top / 2);
  add(side, top, it.w / 2 + side / 2, top / 2);
  add(it.w, top - it.z - it.h, 0, it.z + it.h + (top - it.z - it.h) / 2);
  add(it.w, it.z, 0, it.z / 2);
  return g;
}

function renderOne(type, themeName) {
  const c = setup();
  themeLights(c, themeName);
  const entry = CATALOG.find((e) => e.type === type);
  if (!entry) return null;
  const theme = SCENE_THEMES[themeName] || SCENE_THEMES.neon;
  const floor = newFloor('Vorschau', 0);
  const it = newItem(type, 0, 0, floor);
  it.rot = 0;
  const opening = it.kind === 'window' || it.kind === 'door';
  if (it.kind === 'light') {
    // Lampen im eingeschalteten Zustand, ohne Bodenschein; Pendel mit kurzem Kabel
    it.entity = 'light.vorschau';
    it.z = 0;
    floor.wall_height = it.h + 0.28;
  } else if (!opening) {
    it.z = 0;
  }
  if (entry.screen || type.startsWith('echo')) it.entity = 'media_player.vorschau';
  // in 3D ausgeblendete Türen trotzdem zeigen: Innentür wie Haustür, Durchgang nur als Ausschnitt
  const buildIt = { ...it };
  if (it.kind === 'door' && type === 'door') buildIt.type = 'front_door';

  const b = builder(themeName);
  const root = new THREE.Group();
  let obj = null;
  if (!(it.kind === 'door' && type === 'passage')) {
    obj = b._buildItem(floor, buildIt, false);
    if (obj) root.add(obj);
  }
  if (opening) root.add(wallAround(it, theme));

  for (const L of b.dyn.lights) {
    L.mat.emissive.set(0xffc98a);
    L.mat.emissiveIntensity = L.it.type === 'strip' ? 0.9 : 1.15;
    L.halo?.parent?.remove(L.halo); // sonst zählt der große Bodenschein zum Bildausschnitt
  }
  for (const S of b.dyn.screens) {
    S.mat.emissive.set(S.glowPart ? S.color : 0x3d59a1);
    S.mat.emissiveIntensity = 1;
  }

  // Bodenschein als Sockel
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  if (!opening && it.kind !== 'light') {
    const r = Math.max(size.x, size.z) * 0.62 + 0.04;
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(r, 40),
      new THREE.MeshBasicMaterial({ color: 0x7aa2f7, transparent: true, opacity: themeName === 'day' ? 0.1 : 0.14, depthWrite: false }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(center.x, 0.001, center.z);
    root.add(disc);
  }

  c.scene.add(root);
  // Kamera: schräg von vorne rechts (Front der Möbel zeigt nach +z), Wandobjekte eher frontal
  const flat = size.z < 0.12 && size.y > 0.05;
  const dir = flat || opening ? new THREE.Vector3(0.55, 0.35, 1.3) : new THREE.Vector3(1, 0.95, 1.35);
  dir.normalize();
  const radius = Math.max(0.08, size.length() / 2);
  const dist = (radius / Math.sin((c.camera.fov * Math.PI) / 360)) * 0.92;
  c.camera.position.copy(center).addScaledVector(dir, dist);
  c.camera.near = dist / 50;
  c.camera.far = dist * 4;
  c.camera.updateProjectionMatrix();
  c.camera.lookAt(center);
  c.renderer.render(c.scene, c.camera);
  const url = c.renderer.domElement.toDataURL('image/png');

  c.scene.remove(root);
  root.traverse((o) => {
    o.geometry?.dispose?.();
    const m = o.material;
    if (Array.isArray(m)) m.forEach((x) => x.dispose());
    else m?.dispose?.();
  });
  return url;
}
