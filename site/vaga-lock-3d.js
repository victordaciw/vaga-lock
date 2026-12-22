/* =====================================================================
   Vaga Lock · a trava em 3D que abre e se arma com a rolagem
   three.js r160, geometria feita em código a partir dos vídeos da peça.

   Medidas (metros, estimadas pelos vídeos):
   - arco: 0,72 entre pernas, 0,60 de altura no eixo das dobradiças
   - tubo redondo ~33 mm; pernas quadradas 34 mm com faixa refletiva
   - haste telescópica: tubo grosso de 28 mm em cima, com a ponteira de borracha,
     e tubo fino de 22 mm embaixo, saindo da base
   - garfo embaixo da barra de cima, com o pino que prende a ponta da haste
   - a base da haste fica atrás das bases do arco; cadeado de latão na haste

   A haste nunca sai do garfo. Quando o arco tomba para a frente ou levanta,
   ela gira nas duas pontas e o tubo grosso corre sobre o fino.

   Rolagem (p de 0 a 1, ida e volta):
   0,00–0,08 deitada · 0,08–0,66 o arco levanta e a haste vem junto
   0,66–0,85 em pé · 0,85–0,97 entra o cadeado
   ===================================================================== */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const { PI, sin, cos, atan2, sqrt, min, max } = Math;
const DEG = PI / 180;
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, t) => a + (b - a) * t;
const sub = (p, a, b) => clamp01((p - a) / (b - a));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/* ---------------- medidas ---------------- */
const W = 0.72;          // distância entre as pernas (centro a centro)
const H = 0.60;          // altura da barra de cima, a partir do pino da dobradiça
const R = 0.10;          // raio das curvas do arco
const r = 0.0168;        // raio do tubo redondo
const SQ = 0.034;        // perna quadrada
const LEG_SQ = 0.32;     // até onde a perna é quadrada
const GROUND = -0.036;   // chão (o pino fica 3,6 cm acima)
const ZS = -0.12;        // base da haste, atrás das bases do arco
const T = new THREE.Vector3(0, H - 0.07, 0);               // pino do garfo, onde a ponta da haste fica presa
const L_ARMED = sqrt(T.y * T.y + (T.z - ZS) * (T.z - ZS)); // da base da haste ao pino, com a trava em pé
const A_FOLD_ARCH = (90 + 1.8) * DEG;                      // arco tombado para a frente, a barra encosta no chão
const PIN_DOWN = 0.012;                                    // o pino passa 1,2 cm abaixo do topo do tubo grosso
const TOP_OUT = L_ARMED + PIN_DOWN;                        // topo do tubo grosso com a trava em pé
const OUTER_LEN = 0.52;                                    // tubo grosso, de cima (com a ponteira)
const INNER_TOP = 0.47;                                    // até onde vai o tubo fino, que sai da base
const LOCK_Y = 0.42;                                       // furo do cadeado, perto do topo, como nas fotos

/* ---------------- texturas feitas em canvas ---------------- */
function gridTexture(base, line, cells = 8, jitter = 0.08) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  const s = 256 / cells;
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
    const k = 1 - jitter + Math.random() * jitter * 2;
    const col = new THREE.Color(base).multiplyScalar(k);
    g.fillStyle = "#" + col.getHexString(); g.fillRect(i * s, j * s, s, s);
    // brilho de prisma no canto de cada quadradinho
    const gr = g.createLinearGradient(i * s, j * s, i * s + s, j * s + s);
    gr.addColorStop(0, "rgba(255,255,255,.35)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,.12)");
    g.fillStyle = gr; g.fillRect(i * s, j * s, s, s);
  }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let i = 0; i <= cells; i++) {
    g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i * s); g.lineTo(256, i * s); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// "www.vagalock.com.br" em branco na barra de cima.
// Canvas: x = em volta do tubo (u), y = ao longo da barra (v). O texto é desenhado girado.
function urlTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 2048;
  const g = c.getContext("2d");
  const draw = () => {
    g.clearRect(0, 0, c.width, c.height);
    g.save();
    g.translate(256, 1024);
    g.rotate(-PI / 2);
    g.fillStyle = "#ffffff";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = '700 104px Inter, "Arial Black", Arial, sans-serif';
    const text = "www.vagalock.com.br";
    const wText = g.measureText(text).width;
    const target = 1560; // ~0,40 m de texto na barra
    g.scale(target / wText, 1);
    g.fillText(text, 0, 4);
    g.restore();
  };
  draw();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (document.fonts && document.fonts.load) {
    document.fonts.load('700 104px Inter').then(() => { draw(); t.needsUpdate = true; }).catch(() => {});
  }
  return t;
}

function blobTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(40,10,10,0.35)"); gr.addColorStop(0.5, "rgba(40,10,10,0.14)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/* ---------------- curva do arco ---------------- */
class Arc3 extends THREE.Curve {
  constructor(cx, cy, rad, a0, a1) { super(); this.cx = cx; this.cy = cy; this.rad = rad; this.a0 = a0; this.a1 = a1; }
  getPoint(t, out = new THREE.Vector3()) {
    const a = this.a0 + (this.a1 - this.a0) * t;
    return out.set(this.cx + this.rad * cos(a), this.cy + this.rad * sin(a), 0);
  }
}
function archPath() {
  const p = new THREE.CurvePath();
  const y0 = LEG_SQ - 0.012;
  p.add(new THREE.LineCurve3(new THREE.Vector3(-W / 2, y0, 0), new THREE.Vector3(-W / 2, H - R, 0)));
  p.add(new Arc3(-W / 2 + R, H - R, R, PI, PI / 2));
  p.add(new THREE.LineCurve3(new THREE.Vector3(-W / 2 + R, H, 0), new THREE.Vector3(W / 2 - R, H, 0)));
  p.add(new Arc3(W / 2 - R, H - R, R, PI / 2, 0));
  p.add(new THREE.LineCurve3(new THREE.Vector3(W / 2, H - R, 0), new THREE.Vector3(W / 2, y0, 0)));
  return p;
}

/* ---------------- materiais ---------------- */
function materials() {
  const paint = new THREE.MeshPhysicalMaterial({
    color: "#7d040c", metalness: 0.12, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03,
  });
  const silverMap = gridTexture("#d9dee5", "#9aa1ab");
  const silver = new THREE.MeshPhysicalMaterial({
    color: "#ffffff", map: silverMap, metalness: 0.92, roughness: 0.24, clearcoat: 0.7, clearcoatRoughness: 0.12,
    iridescence: 0.55, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 520],
  });
  const redMap = gridTexture("#b10a14", "#6d040b", 8, 0.12);
  const redTape = new THREE.MeshPhysicalMaterial({
    color: "#d8d8d8", map: redMap, metalness: 0.55, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06,
  });
  const rubber = new THREE.MeshStandardMaterial({ color: "#121212", roughness: 0.78, metalness: 0 });
  const hole = new THREE.MeshBasicMaterial({ color: "#0b0b0b" });
  const brass = new THREE.MeshPhysicalMaterial({ color: "#d9a641", metalness: 1, roughness: 0.2, clearcoat: 0.3 });
  const chrome = new THREE.MeshStandardMaterial({ color: "#f2f2f2", metalness: 1, roughness: 0.07 });
  const steel = new THREE.MeshStandardMaterial({ color: "#b9bcc2", metalness: 1, roughness: 0.3 });
  const url = urlTexture();
  const text = new THREE.MeshPhysicalMaterial({
    color: "#ffffff", map: url, transparent: true, alphaTest: 0.35, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  return { paint, silver, redTape, rubber, hole, brass, chrome, steel, text, silverMap, redMap };
}

/* ---------------- peças ---------------- */
const shadowy = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const box = (w, h, d, rad, mat, seg = 3) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, rad), mat);

// base presa no chão: chapa + duas orelhas com o pino (o pino passa em X, na altura y=0)
function makeBase(M, gap) {
  const g = new THREE.Group();
  const plateW = gap + 0.05, plateD = 0.11, t = 0.005;
  const plate = box(plateW, t, plateD, 0.0018, M.paint);
  plate.position.y = GROUND + t / 2; g.add(plate);
  // orelhas: trapézio de lado (no plano Y-Z), espessura em X
  const shape = new THREE.Shape();
  const h = -GROUND + 0.018;
  shape.moveTo(-0.05, 0); shape.lineTo(0.05, 0); shape.lineTo(0.022, h); shape.lineTo(-0.022, h); shape.closePath();
  const hole = new THREE.Path(); hole.absarc(0, -GROUND, 0.0045, 0, PI * 2, true); shape.holes.push(hole);
  const earGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 2, curveSegments: 16 });
  earGeo.rotateY(-PI / 2); // a forma passa para o plano Y-Z, a espessura para X
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(earGeo, M.paint);
    ear.position.set(sx * (gap / 2 + 0.002) + (sx > 0 ? 0.004 : 0), GROUND + t, 0);
    g.add(ear);
  }
  // pino da dobradiça
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, gap + 0.022, 20), M.steel);
  pin.rotation.z = PI / 2; g.add(pin);
  for (const sx of [-1, 1]) {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.003, 20), M.steel);
    head.rotation.z = PI / 2; head.position.x = sx * (gap / 2 + 0.012); g.add(head);
  }
  // furos dos parafusos de fixação
  for (const sz of [-1, 1]) {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.0012, 20), M.hole);
    bolt.position.set(0, GROUND + t + 0.0006, sz * 0.04); g.add(bolt);
  }
  return shadowy(g);
}

// o arco: tubo redondo em cima, pernas quadradas embaixo com faixa prata e vermelha
function makeArch(M) {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.TubeGeometry(archPath(), 420, r, 40, false), M.paint);
  g.add(tube);
  // texto na barra de cima
  const len = W - 2 * R;
  const tg = new THREE.CylinderGeometry(r * 1.004, r * 1.004, len * 0.98, 64, 1, true, PI, PI * 2);
  // troca u/v: u = em volta, v = ao longo (o canvas já foi desenhado assim)
  tg.rotateZ(-PI / 2);
  const txt = new THREE.Mesh(tg, M.text);
  txt.position.set(0, H, 0);
  txt.rotation.x = -0.18; // o texto olha um pouco para cima, como na peça
  g.add(txt);

  for (const sx of [-1, 1]) {
    const x = sx * W / 2;
    const leg = box(SQ, LEG_SQ + 0.012, SQ, 0.004, M.paint);
    leg.position.set(x, (LEG_SQ - 0.012) / 2, 0); g.add(leg);
    // colarinho onde o tubo redondo encontra a perna quadrada
    const collar = box(SQ + 0.002, 0.012, SQ + 0.002, 0.003, M.paint);
    collar.position.set(x, LEG_SQ - 0.004, 0); g.add(collar);
    const silver = box(SQ + 0.0024, 0.14, SQ + 0.0024, 0.0035, M.silver);
    silver.position.set(x, 0.04 + 0.07, 0); g.add(silver);
    const red = box(SQ + 0.0024, 0.13, SQ + 0.0024, 0.0035, M.redTape);
    red.position.set(x, 0.18 + 0.065, 0); g.add(red);
    // furo da dobradiça aparecendo na perna
    for (const sz of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.CircleGeometry(0.0046, 20), M.hole);
      h.rotation.y = sx * PI / 2; h.position.set(x + sx * (SQ / 2 + 0.0004), 0, 0); if (sz < 0) h.visible = false; g.add(h);
    }
  }
  // garfo de encaixe embaixo da barra
  const garfo = new THREE.Group();
  const top = box(0.046, 0.005, 0.036, 0.0015, M.paint); top.position.y = H - r - 0.0015; garfo.add(top);
  for (const sx of [-1, 1]) {
    const side = box(0.0045, 0.074, 0.036, 0.0015, M.paint);
    side.position.set(sx * 0.0205, H - r - 0.037, 0); garfo.add(side);
  }
  const gpin = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.05, 16), M.paint);
  gpin.rotation.z = PI / 2; gpin.position.copy(T); garfo.add(gpin); // o pino atravessa o garfo e a haste
  g.add(garfo);
  return shadowy(g);
}

// a haste telescópica, como nas fotos da peça: o tubo fino sai da dobradiça da base e o grosso,
// com a ponteira de borracha, fica preso no pino do garfo e corre sobre o fino
function makeStrut(M) {
  const g = new THREE.Group();
  // dobradiça da base e furo do pino
  const knuckle = box(0.028, 0.03, 0.028, 0.006, M.paint); knuckle.position.y = 0.012; g.add(knuckle);
  for (const sx of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.CircleGeometry(0.0042, 20), M.hole);
    h.rotation.y = sx * PI / 2; h.position.set(sx * 0.0143, 0, 0); g.add(h);
  }
  // tubo fino, preso na base
  const thin = box(0.0215, INNER_TOP - 0.015, 0.0215, 0.0025, M.paint);
  thin.position.y = (INNER_TOP + 0.015) / 2; g.add(thin);

  // tubo grosso, que corre: a origem do grupo é o topo dele
  const slide = new THREE.Group();
  const outer = box(0.028, OUTER_LEN, 0.028, 0.003, M.paint); outer.position.y = -OUTER_LEN / 2; slide.add(outer);
  const cap = box(0.03, 0.026, 0.03, 0.006, M.rubber); cap.position.y = 0.013; slide.add(cap);
  // furo do cadeado: fica em frente ao do tubo fino quando a trava está em pé
  for (const sx of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.CircleGeometry(0.0045, 20), M.hole);
    h.rotation.y = sx * PI / 2; h.position.set(sx * 0.0143, LOCK_Y - TOP_OUT, 0); slide.add(h);
  }
  g.add(slide);
  return { group: shadowy(g), slide };
}

// cadeado de latão: a alça passa no furo da haste (eixo X) e o corpo fica pendurado
function makeLock(M) {
  const g = new THREE.Group();
  const shackle = new THREE.Group();
  const sr = 0.0034, legLen = 0.05, bend = 0.015;
  const legA = new THREE.Mesh(new THREE.CylinderGeometry(sr, sr, legLen, 16), M.chrome);
  legA.rotation.z = PI / 2; legA.position.set(-0.004, 0, 0); shackle.add(legA);
  const legB = legA.clone(); legB.position.z = bend * 2; shackle.add(legB);
  const curve = new THREE.Mesh(new THREE.TorusGeometry(bend, sr, 12, 32, PI), M.chrome);
  curve.rotation.x = PI / 2; curve.rotation.z = -PI / 2; curve.position.set(legLen / 2 - 0.004, 0, bend);
  shackle.add(curve);
  g.add(shackle);
  const body = box(0.034, 0.016, 0.046, 0.004, M.brass);
  body.position.set(-0.004 - legLen / 2 - 0.012, 0, bend);
  g.add(body);
  // buraco da chave
  const key = new THREE.Mesh(new THREE.CircleGeometry(0.003, 16), M.hole);
  key.rotation.y = -PI / 2; key.position.set(body.position.x - 0.0171, 0, bend); g.add(key);
  return { group: shadowy(g), shackle };
}

/* ---------------- celular: cada linha do título ocupa a largura toda ---------------- */
const NARROW = matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)");
let lastFitW = 0;
function fitWall(force) {
  const wall = document.querySelector(".vl-hero__wall");
  if (!wall) return;
  const lines = [...wall.children];
  if (!NARROW.matches) { lines.forEach((l) => (l.style.fontSize = "")); wall.classList.remove("is-fit"); lastFitW = 0; return; }
  const cw = wall.clientWidth;
  if (!force && cw === lastFitW) return; // a barra de endereço do celular muda a altura: não refaz à toa
  lastFitW = cw;
  wall.classList.add("is-fit");
  const cs = getComputedStyle(wall);
  const avail = cw - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const sizes = lines.map((l) => {
    l.style.fontSize = "100px"; l.style.display = "inline-block";
    const w = l.getBoundingClientRect().width; l.style.display = "";
    return w > 0 ? (100 * avail) / w : 0;
  });
  // o título não passa de 34% da altura da tela, para sobrar espaço para a peça
  const maxH = (window.visualViewport?.height || innerHeight) * 0.34;
  const total = sizes.reduce((a, x) => a + x * 0.9, 0);
  const k = total > maxH ? maxH / total : 1;
  lines.forEach((l, i) => (l.style.fontSize = (sizes[i] * k).toFixed(2) + "px"));
}
fitWall(true);
if (document.fonts?.ready) document.fonts.ready.then(() => fitWall(true));
let fitTimer = 0;
addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => fitWall(false), 120); });
NARROW.addEventListener?.("change", () => fitWall(true));

/* ---------------- montagem da cena ---------------- */
async function init() {
  const root = document.querySelector(".vl-hero");
  const track = document.querySelector(".vl-track");
  if (!root || !track) return;
  const stage = root.querySelector(".vl-hero__stage");
  const canvas = stage.querySelector("canvas");
  const steps = [...root.querySelectorAll(".vl-steps li")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchOnly = matchMedia("(hover: none), (pointer: coarse)").matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) { stage.classList.add("is-off"); return; }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.setPixelRatio(min(window.devicePixelRatio || 1, touchOnly ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(renderer), 0.03).texture;
  pm.dispose();
  scene.environmentIntensity = 0.6;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.05, 20);

  const key = new THREE.DirectionalLight(0xfff4ea, 2.6);
  key.position.set(1.1, 2.4, 1.5);
  key.castShadow = true;
  key.shadow.mapSize.set(touchOnly ? 1024 : 2048, touchOnly ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -0.9, right: 0.9, top: 0.9, bottom: -0.9, near: 0.5, far: 6 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(-2, 1.2, -2.5); scene.add(rim);
  const warm = new THREE.DirectionalLight(0xffc400, 0.7); warm.position.set(-2.2, 0.4, 1.2); scene.add(warm);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e4dc, 0.35));

  const M = materials();

  const rig = new THREE.Group(); scene.add(rig);           // gira com o mouse e a rolagem
  const model = new THREE.Group(); rig.add(model);
  model.position.z = 0.05;

  // bases
  const baseL = makeBase(M, SQ + 0.002); baseL.position.x = -W / 2; model.add(baseL);
  const baseR = makeBase(M, SQ + 0.002); baseR.position.x = W / 2; model.add(baseR);
  const baseS = makeBase(M, 0.03); baseS.position.z = ZS; model.add(baseS);

  // arco
  const archPivot = new THREE.Group(); model.add(archPivot);
  archPivot.add(makeArch(M));

  // haste
  const strutPivot = new THREE.Group(); strutPivot.position.z = ZS; model.add(strutPivot);
  const strut = makeStrut(M); strutPivot.add(strut.group);

  // cadeado (preso à haste)
  const lockHold = new THREE.Group(); lockHold.position.y = LOCK_Y; strut.group.add(lockHold);
  const lock = makeLock(M); lockHold.add(lock.group);

  // chão: só a sombra
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ color: 0x2a0a0a, opacity: 0.2 }));
  ground.rotation.x = -PI / 2; ground.position.y = GROUND - 0.0005; ground.receiveShadow = true;
  rig.add(ground);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, toneMapped: false }));
  blob.rotation.x = -PI / 2; blob.position.set(0, GROUND, -0.1); blob.renderOrder = -1; rig.add(blob);

  /* ---------- pose para um progresso p ---------- */
  function pose(p) {
    const ta = easeInOut(sub(p, 0.08, 0.66));
    const th = lerp(A_FOLD_ARCH, 0, ta);
    archPivot.rotation.x = th;
    // a haste vai da base dela até o pino do garfo, que gira junto com o arco
    const py = T.y * cos(th), pz = T.y * sin(th) - ZS;
    strutPivot.rotation.x = atan2(pz, py);
    strut.slide.position.y = sqrt(py * py + pz * pz) + PIN_DOWN;
    const tl = sub(p, 0.85, 0.97);
    lockHold.visible = tl > 0;
    const slide = easeOut(sub(tl, 0, 0.55));
    const swing = easeOut(sub(tl, 0.35, 1));
    lock.group.position.set(-0.2 * (1 - slide), 0.05 * (1 - slide), 0);
    lock.group.rotation.x = lerp(-0.25, 1.2, swing);
    lock.shackle.position.x = 0.012 * (1 - sub(tl, 0.75, 1));
    blob.position.z = lerp(0.26, -0.06, ta);
    blob.scale.set(1, lerp(1.25, 0.55, ta), 1);
    // degrau atual
    const st = p < 0.08 ? 0 : p < 0.36 ? 1 : p < 0.85 ? 2 : 3;
    steps.forEach((li, i) => { li.classList.toggle("is-done", i < st); li.classList.toggle("is-now", i === st); });
    return ta;
  }

  /* ---------- câmera ---------- */
  const target = new THREE.Vector3();
  const T_HALF = Math.tan((camera.fov / 2) * DEG);
  // distância que faz a peça (≈1,04 m de largura com folga, 0,84 m de altura) caber no palco
  const fitDist = () => max(0.42 / T_HALF, 0.52 / (T_HALF * camera.aspect));
  function placeCamera(ta, mx, my) {
    const el = lerp(42, 13, ta) * DEG - my * 6 * DEG;
    const dist = NARROW.matches ? lerp(fitDist() * 1.12, fitDist(), ta) : lerp(2.5, 2.35, ta);
    // mira no meio da peça, girando junto com ela
    const cz = lerp(0.24, -0.02, ta) + model.position.z, ry = rig.rotation.y;
    target.set(cz * sin(ry), lerp(0.02, 0.27, ta), cz * cos(ry));
    camera.position.set(target.x, target.y + dist * sin(el), target.z + dist * cos(el));
    camera.lookAt(target);
  }

  const resize = () => {
    const rc = stage.getBoundingClientRect();
    const w = max(1, Math.round(rc.width)), h = max(1, Math.round(rc.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    needs = true;
  };
  let needs = true;
  new ResizeObserver(resize).observe(stage);
  resize();

  // entrada do mouse, como no DFC
  let tx = 0, ty = 0, mx = 0, my = 0, lastInput = -1e9;
  const onPointer = (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; lastInput = performance.now(); needs = true; };
  addEventListener("pointermove", onPointer, { passive: true });
  addEventListener("pointerdown", onPointer, { passive: true });

  const progress = () => {
    const rc = track.getBoundingClientRect();
    const span = rc.height - innerHeight;
    return span > 0 ? clamp01(-rc.top / span) : 0;
  };

  pose(0); rig.rotation.y = -34 * DEG; placeCamera(0, 0, 0);
  try { await renderer.compileAsync(scene, camera); } catch (e) {}

  let pv = reduce ? 1 : progress(), last = performance.now(), lastKey = "", shown = false, raf = 0, visible = true, lastDraw = 0;
  const loop = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; loop(); }).observe(root);
  addEventListener("scroll", loop, { passive: true });

  function frame(now = performance.now()) {
    raf = 0;
    const dt = min(0.05, max(0, (now - last) / 1000)); last = now;
    const p = reduce ? 1 : progress();
    pv += (p - pv) * (1 - Math.exp(-dt * 7));        // segue a rolagem com suavidade
    if (Math.abs(p - pv) < 0.0004) pv = p;
    let ax = tx, ay = ty;
    if (!reduce && touchOnly && now - lastInput > 2600) { const t = now / 1000; ax = 0.6 * sin(t * 0.5); ay = 0.12 * sin(t * 0.33 + 1.3); }
    const k = 1 - Math.exp(-dt * (touchOnly ? 3 : 8));
    mx += (ax - mx) * k; my += (ay - my) * k;
    const keyStr = pv.toFixed(4) + "|" + mx.toFixed(3) + "|" + my.toFixed(3);
    const idleSway = touchOnly && !needs && p === pv && now - lastInput > 2600;
    if ((needs || keyStr !== lastKey) && !(idleSway && now - lastDraw < 40)) {
      lastDraw = now;
      const ta = pose(pv);
      rig.rotation.y = (-34 + mx * 22 + pv * 30) * DEG;
      placeCamera(ta, mx, my);
      renderer.render(scene, camera);
      lastKey = keyStr; needs = false;
      if (!shown) { shown = true; stage.classList.add("is-on"); }
    }
    if (Math.abs(p - pv) > 0 || touchOnly || needs) loop();
    else if (now - lastInput < 1500) loop();
  }
  addEventListener("pointermove", loop, { passive: true });
  frame();
  root.dataset.ready = "1";
  window.__vl = { setProgress: (p) => { pv = p; pose(p); needs = true; frame(); } }; // para testes
}
init();
