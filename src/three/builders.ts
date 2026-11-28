import * as THREE from 'three';

/** Material estándar con un leve brillo "holográfico". */
function mat(color: string, opts: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.45,
    metalness: 0.05,
    clearcoat: 0.4,
    clearcoatRoughness: 0.4,
    emissive: new THREE.Color(color).multiplyScalar(0.08),
    ...opts
  });
}

function tag(mesh: THREE.Mesh, part: string) {
  mesh.userData.partId = part;
  mesh.name = part;
  return mesh;
}

function ellipsoid(rx: number, ry: number, rz: number, m: THREE.Material, part: string, pos: [number, number, number]) {
  const g = new THREE.SphereGeometry(1, 40, 28);
  g.scale(rx, ry, rz);
  const mesh = tag(new THREE.Mesh(g, m), part);
  mesh.position.set(...pos);
  return mesh;
}

function tube(points: [number, number, number][], r: number, m: THREE.Material, part: string, seg = 32) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const g = new THREE.TubeGeometry(curve, seg, r, 12, false);
  return tag(new THREE.Mesh(g, m), part);
}

function cyl(rt: number, rb: number, h: number, m: THREE.Material, part: string, pos: [number, number, number], radial = 32) {
  const mesh = tag(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, radial), m), part);
  mesh.position.set(...pos);
  return mesh;
}

const BONE = '#e9e1cf';
const LIG = '#f59e0b';

function knee() {
  const g = new THREE.Group();
  const bone = mat(BONE);
  // Fémur: diáfisis + cóndilos
  g.add(cyl(0.26, 0.3, 2.0, bone, 'femur', [0, 1.5, -0.05]));
  g.add(ellipsoid(0.3, 0.3, 0.42, bone, 'femur', [-0.28, 0.33, -0.02]));
  g.add(ellipsoid(0.28, 0.29, 0.4, bone, 'femur', [0.28, 0.35, -0.02]));
  g.add(ellipsoid(0.55, 0.25, 0.35, bone, 'femur', [0, 0.55, 0.0]));
  // Tibia
  const tibia = mat('#ddd3bd');
  g.add(cyl(0.6, 0.42, 0.28, tibia, 'tibia', [0, -0.2, 0]));
  g.add(cyl(0.34, 0.24, 2.0, tibia, 'tibia', [0, -1.3, 0.02]));
  g.add(ellipsoid(0.14, 0.18, 0.1, tibia, 'tibia', [0, -0.5, 0.36]));
  // Peroné (lateral = +x)
  const fib = mat('#cfc4ab');
  g.add(cyl(0.08, 0.07, 1.8, fib, 'perone', [0.5, -1.35, -0.14]));
  g.add(ellipsoid(0.14, 0.13, 0.13, fib, 'perone', [0.5, -0.42, -0.14]));
  // Rótula y tendón
  g.add(ellipsoid(0.22, 0.28, 0.1, mat('#f3ead6'), 'rotula', [0, 0.55, 0.5]));
  g.add(tube([[0, 0.3, 0.5], [0, -0.05, 0.47], [0, -0.48, 0.42]], 0.07, mat('#fcd34d'), 'tendon-rot'));
  // Meniscos (C)
  const menMat = mat('#7dd3fc', { transparent: true, opacity: 0.95 });
  const menMed = tag(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 12, 40, Math.PI * 1.55), menMat), 'menisco-med');
  menMed.rotation.set(Math.PI / 2, 0, Math.PI * 0.72);
  menMed.position.set(-0.28, -0.04, 0);
  const menLat = tag(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.055, 12, 40, Math.PI * 1.8), mat('#38bdf8')), 'menisco-lat');
  menLat.rotation.set(Math.PI / 2, 0, -Math.PI * 0.6);
  menLat.position.set(0.28, -0.04, 0);
  g.add(menMed, menLat);
  // Ligamentos
  g.add(tube([[0.12, 0.24, -0.16], [0.05, 0.1, 0.0], [-0.03, -0.05, 0.18]], 0.05, mat(LIG), 'lca'));
  g.add(tube([[-0.1, 0.24, 0.1], [-0.04, 0.08, -0.12], [0.0, -0.08, -0.3]], 0.055, mat('#fb7185'), 'lcp'));
  g.add(tube([[-0.6, 0.48, 0.0], [-0.63, 0.0, 0.02], [-0.58, -0.6, 0.04]], 0.05, mat('#a3e635'), 'lcm'));
  g.add(tube([[0.58, 0.42, -0.06], [0.6, 0.0, -0.1], [0.52, -0.36, -0.14]], 0.045, mat('#c084fc'), 'lcl'));
  return g;
}

function lungs() {
  const g = new THREE.Group();
  const air = mat('#cbd5e1');
  g.add(cyl(0.11, 0.11, 1.1, air, 'traquea', [0, 1.75, 0]));
  for (let i = 0; i < 7; i++) {
    const ring = tag(new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 24), mat('#94a3b8')), 'traquea');
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 1.3 + i * 0.14, 0);
    g.add(ring);
  }
  // Paciente derecho = -x (vista anterior)
  g.add(tube([[0, 1.22, 0], [-0.2, 1.08, 0], [-0.42, 0.85, 0]], 0.085, air, 'bronquio-d'));
  g.add(tube([[0, 1.22, 0], [0.3, 1.12, 0], [0.6, 0.95, 0]], 0.07, air, 'bronquio-i'));
  const lungOpts = { transparent: true, opacity: 0.88, roughness: 0.6 };
  g.add(ellipsoid(0.6, 0.62, 0.52, mat('#f472b6', lungOpts), 'lsd', [-0.85, 0.98, -0.02]));
  g.add(ellipsoid(0.52, 0.36, 0.4, mat('#fb923c', lungOpts), 'lmd', [-0.95, 0.28, 0.24]));
  g.add(ellipsoid(0.68, 0.76, 0.56, mat('#a78bfa', lungOpts), 'lid', [-0.92, -0.2, -0.12]));
  g.add(ellipsoid(0.56, 0.9, 0.5, mat('#22d3ee', lungOpts), 'lsi', [0.9, 0.72, 0.04]));
  g.add(ellipsoid(0.62, 0.78, 0.55, mat('#34d399', lungOpts), 'lii', [0.92, -0.24, -0.12]));
  const heart = ellipsoid(0.45, 0.55, 0.38, mat('#ef4444'), 'corazon', [0.22, -0.05, 0.42]);
  heart.rotation.z = 0.5;
  g.add(heart);
  const dg = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2.6);
  dg.scale(1.75, 0.55, 1.0);
  const dia = tag(new THREE.Mesh(dg, mat('#f87171', { side: THREE.DoubleSide, transparent: true, opacity: 0.75 })), 'diafragma');
  dia.position.set(0, -1.15, -0.05);
  g.add(dia);
  return g;
}

function spine() {
  const g = new THREE.Group();
  const bone = mat(BONE);
  const discM = mat('#60a5fa', { transparent: true, opacity: 0.95 });
  const names = ['l1', 'l2', 'l3', 'l4', 'l5'];
  const discNames = ['disco-l1-l2', 'disco-l2-l3', 'disco-l3-l4', 'disco-l4-l5', 'disco-l5-s1'];
  const step = 0.62;
  // lordosis: desplazamiento anterior máximo en L3
  const lord = (i: number) => 0.25 * Math.sin(((i + 0.5) / 6) * Math.PI);
  names.forEach((n, i) => {
    const y = 1.6 - i * step;
    const z = lord(i);
    const v = new THREE.Group();
    const s = 1 + i * 0.05;
    v.add(cyl(0.42 * s, 0.44 * s, 0.38, bone, n, [0, 0, 0]));
    const arch = tag(new THREE.Mesh(new THREE.TorusGeometry(0.24 * s, 0.07, 10, 24, Math.PI), bone), n);
    arch.rotation.set(Math.PI / 2, 0, Math.PI);
    arch.position.set(0, 0.05, -0.45 * s);
    v.add(arch);
    const sp = tag(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.5), bone), n);
    sp.position.set(0, -0.02, -0.92 * s);
    sp.rotation.x = -0.25;
    v.add(sp);
    for (const sx of [-1, 1]) {
      const tp = tag(new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.14), bone), n);
      tp.position.set(sx * 0.55 * s, 0.05, -0.5 * s);
      v.add(tp);
    }
    v.position.set(0, y, z);
    v.rotation.x = (i - 2) * 0.08;
    v.children.forEach((c) => (c.userData.partId = n));
    g.add(v);
    const d = cyl(0.4 * s, 0.42 * s, 0.17, discM, discNames[i], [0, y - step / 2 + 0.01, (z + lord(i + 1)) / 2]);
    d.rotation.x = (i - 1.5) * 0.08;
    g.add(d);
  });
  const sac = cyl(0.62, 0.15, 1.3, mat('#ddd3bd'), 'sacro', [0, 1.6 - 5 * step - 0.55, -0.15], 5);
  sac.rotation.x = -0.5;
  g.add(sac);
  return g;
}

function brain() {
  const g = new THREE.Group();
  const lobes: [string, string, [number, number, number], [number, number, number]][] = [
    ['frontal', '#60a5fa', [0.45, 0.6, 0.75], [0.48, 0.15, 0.68]],
    ['parietal', '#34d399', [0.47, 0.55, 0.62], [0.48, 0.45, -0.2]],
    ['occipital', '#f472b6', [0.42, 0.5, 0.45], [0.42, 0.08, -0.82]],
    ['temporal', '#fbbf24', [0.36, 0.34, 0.7], [0.66, -0.3, 0.15]]
  ];
  for (const [id, color, r, p] of lobes) {
    const m = mat(color);
    for (const sx of [-1, 1]) g.add(ellipsoid(r[0], r[1], r[2], m, id, [sx * p[0], p[1], p[2]]));
  }
  g.add(ellipsoid(0.72, 0.34, 0.45, mat('#a78bfa'), 'cerebelo', [0, -0.55, -0.75]));
  const stem = cyl(0.19, 0.12, 1.0, mat('#f87171'), 'tronco', [0, -0.72, -0.22]);
  stem.rotation.x = 0.25;
  g.add(stem);
  return g;
}

function innerEar() {
  const g = new THREE.Group();
  const canal = (color: string, part: string, rot: THREE.Euler, pos: [number, number, number]) => {
    const m = tag(new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 12, 48, Math.PI * 1.55), mat(color)), part);
    m.rotation.copy(rot);
    m.position.set(...pos);
    const amp = tag(new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), mat(color)), part);
    amp.position.set(0.45, 0, 0);
    m.add(amp);
    return m;
  };
  g.add(canal('#22d3ee', 'canal-ant', new THREE.Euler(0, Math.PI / 4, Math.PI * 0.15), [0.05, 0.55, 0.15]));
  g.add(canal('#f472b6', 'canal-post', new THREE.Euler(0, -Math.PI / 4, Math.PI * 0.6), [-0.1, 0.35, -0.4]));
  g.add(canal('#a3e635', 'canal-lat', new THREE.Euler(Math.PI / 2, 0, Math.PI * 0.9), [-0.35, 0.05, -0.05]));
  g.add(ellipsoid(0.28, 0.22, 0.22, mat('#c4b5fd'), 'vestibulo', [0.05, 0, 0]));
  // Cóclea: espiral de ~2,5 vueltas
  const pts: THREE.Vector3[] = [];
  const turns = 2.5;
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const a = t * turns * Math.PI * 2;
    const r = 0.38 * (1 - t * 0.75);
    pts.push(new THREE.Vector3(Math.cos(a) * r, t * 0.35, Math.sin(a) * r));
  }
  const coch = tag(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.07, 12, false), mat('#fb923c')), 'coclea');
  coch.rotation.set(Math.PI / 2.3, 0, 0.4);
  coch.position.set(0.6, -0.35, 0.3);
  g.add(coch);
  g.add(tube([[0.25, -0.05, 0.05], [0.4, -0.15, 0.15], [0.55, -0.3, 0.22]], 0.06, mat('#fb923c'), 'coclea', 12));
  const oto = mat('#fde047', { emissive: new THREE.Color('#fde047').multiplyScalar(0.35) });
  const otoPos: [number, number, number][] = [[-0.38, 0.0, -0.62], [-0.33, 0.04, -0.66], [-0.36, -0.04, -0.58], [-0.3, 0.0, -0.6]];
  otoPos.forEach((p) => {
    const s = tag(new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), oto), 'otoconias');
    s.position.set(...p);
    g.add(s);
  });
  return g;
}

export const BUILDERS: Record<string, () => THREE.Group> = { knee, lungs, spine, brain, innerEar };
