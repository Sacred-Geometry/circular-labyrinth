// Builds the statue library: three original figures, modelled here from primitives, written as meshopt-compressed glTF.
// The figures are original work, released under CC0 1.0 (public domain). Every figure is 1 unit tall, feet on y = 0, facing +z;
// the page scales it (center: 8 ft, niches: by recess). Proportions follow φ: head = height ÷ φ⁴, navel (belt) at height ÷ φ.
//
// Dev-only. Run from a scratch folder that has the tools installed (nothing here is needed to view the site):
//   npm i three@0.170.0 @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
//   node make-statues.mjs <path to this repo>/statues
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import { mkdirSync } from 'node:fs';

const PHI = (1 + Math.sqrt(5)) / 2, out = process.argv[2] || 'statues', Q = 28;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

class Fig {
  constructor() { this.parts = { accent: [], metal: [] }; }
  add(mat, g, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const m = new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), V(...s));
    g.applyMatrix4(m); g.deleteAttribute('uv'); this.parts[mat].push(g); return this;
  }
  // a limb: a tapered capsule-like cylinder between two points, with a round end
  limb(mat, a, b, r0, r1) {
    const A = V(...a), B = V(...b), len = A.distanceTo(B), g = new THREE.CylinderGeometry(r1, r0, len, Q, 1);
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()), m = new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, V(1, 1, 1));
    g.applyMatrix4(m); g.deleteAttribute('uv'); this.parts[mat].push(g);
    this.add(mat, new THREE.SphereGeometry(r1, Q, 16), b);
    return this;
  }
  // profile points are [radius, height]
  lathe(mat, pts, p = [0, 0, 0], s = [1, 1, 1]) { return this.add(mat, new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), Q), p, [0, 0, 0], s); }
}

const HEAD = PHI ** -4;                       // head height = figure ÷ φ⁴
const NAVEL = 1 / PHI;                        // belt line at figure ÷ φ above the feet (the golden section)
const robe = (f, top, flare, hem) => f.lathe('accent', [[0, 0], [hem, 0], [hem * 0.97, 0.02], [flare, 0.2], [flare * 0.78, NAVEL * 0.75], [0.082, NAVEL], [0.088, NAVEL + 0.08], [0.108, top - 0.04], [0.07, top], [0.034, top + 0.012], [0, top + 0.014]]);
const head = (f, top, p = 0) => {                                   // ellipsoid head whose height is φ⁻⁴ of the figure
  const hy = top + HEAD * 0.5 - 0.012; f.add('accent', new THREE.SphereGeometry(HEAD * 0.4, Q, 20), [0, hy, p], [0, 0, 0], [0.9, 1.25, 1]);
  f.add('accent', new THREE.CylinderGeometry(0.03, 0.036, 0.04, 16), [0, top + 0.012, 0]);
};
const belt = f => f.add('metal', new THREE.TorusGeometry(0.087, 0.008, 8, 32), [0, NAVEL, 0], [Math.PI / 2, 0, 0]);

// 1. Wayfarer: a hooded walker in a long cloak with a staff
function wayfarer() {
  const f = new Fig(), top = 1 - HEAD + 0.012;
  robe(f, top, 0.16, 0.185); belt(f); head(f, top);
  f.add('accent', new THREE.SphereGeometry(HEAD * 0.52, Q, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), [0, top + HEAD * 0.5 + 0.004, -0.012], [-0.35, 0, 0], [1, 1.15, 1.05]);   // hood
  f.add('accent', new THREE.SphereGeometry(0.115, Q, 16), [0, top - 0.035, 0], [0, 0, 0], [1.1, 0.5, 0.78]);                                                                   // shoulders
  f.limb('accent', [0.105, top - 0.03, 0.01], [0.17, NAVEL + 0.05, 0.08], 0.036, 0.028);                                                                                          // right arm to the staff
  f.limb('accent', [-0.105, top - 0.03, 0.005], [-0.13, NAVEL - 0.1, 0.03], 0.034, 0.026);
  f.add('metal', new THREE.CylinderGeometry(0.0095, 0.0125, 1.0, 12), [0.17, 0.5, 0.085]);                                                                                        // staff
  f.add('metal', new THREE.SphereGeometry(0.026, 16, 12), [0.17, 1.0, 0.085]);
  return f;
}
// 2. Water-bearer: a figure with an urn on the hip, the other hand open
function bearer() {
  const f = new Fig(), top = 1 - HEAD + 0.012;
  robe(f, top, 0.145, 0.17); belt(f); head(f, top, 0.004);
  f.add('accent', new THREE.SphereGeometry(0.108, Q, 16), [0, top - 0.035, 0], [0, 0, 0], [1.05, 0.5, 0.75]);
  f.limb('accent', [-0.1, top - 0.03, 0], [-0.17, NAVEL + 0.08, 0.04], 0.034, 0.027);                                                                                              // arm round the urn
  f.limb('accent', [0.1, top - 0.03, 0], [0.19, NAVEL + 0.02, 0.09], 0.034, 0.025);                                                                                                // open hand
  f.add('accent', new THREE.SphereGeometry(0.03, 16, 12), [0.2, NAVEL + 0.0, 0.1], [0, 0, 0], [0.8, 1.1, 0.5]);
  f.lathe('metal', [[0, 0], [0.05, 0], [0.06, 0.02], [0.082, 0.1], [0.075, 0.17], [0.045, 0.21], [0.05, 0.235], [0.058, 0.25], [0.04, 0.25], [0.036, 0.215], [0, 0.2]], [-0.2, NAVEL - 0.1, 0.045]);    // urn
  f.add('metal', new THREE.TorusGeometry(0.04, 0.007, 8, 20, Math.PI), [-0.278, NAVEL + 0.04, 0.045], [0, 0, Math.PI / 2 * 3]);
  return f;
}
// 3. Sky-watcher: both arms raised in a V, the robe turning in the wind
function watcher() {
  const f = new Fig(), top = 1 - HEAD + 0.012;
  robe(f, top, 0.15, 0.2); belt(f); head(f, top);
  f.add('accent', new THREE.SphereGeometry(0.108, Q, 16), [0, top - 0.035, 0], [0, 0, 0], [1.1, 0.5, 0.75]);
  for (const s of [-1, 1]) {
    f.limb('accent', [s * 0.1, top - 0.025, 0], [s * 0.2, top + 0.075, 0.015], 0.036, 0.028);
    f.limb('accent', [s * 0.2, top + 0.075, 0.015], [s * 0.265, 1.0 - 0.03, 0.025], 0.028, 0.021);
    f.add('accent', new THREE.ConeGeometry(0.075, 0.2, 20, 1, true), [s * 0.14, top + 0.03, 0.008], [0, 0, s * -0.85], [1, 1, 0.8]);                                                  // sleeves
  }
  f.add('metal', new THREE.TorusGeometry(0.115, 0.008, 8, 48), [0, top + HEAD * 0.5 + 0.045, -0.02], [0.18, 0, 0]);                                                               // a thin halo ring
  return f;
}

// fit to 1 unit tall, feet on y = 0, centred on x and z
function fit(f) {
  const all = [].concat(f.parts.accent, f.parts.metal), box = new THREE.Box3();
  for (const g of all) { g.computeBoundingBox(); box.union(g.boundingBox); }
  const h = box.max.y - box.min.y, s = 1 / h, c = box.getCenter(V());
  for (const g of all) g.applyMatrix4(new THREE.Matrix4().makeScale(s, s, s).multiply(new THREE.Matrix4().makeTranslation(-c.x, -box.min.y, -c.z)));
  return f;
}

await MeshoptEncoder.ready;
mkdirSync(out, { recursive: true });
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const COLORS = { accent: [0.85, 0.68, 0.34, 1], metal: [0.6, 0.42, 0.24, 1] };
const FIGURES = { wayfarer, bearer, 'sky-watcher': watcher };
for (const [name, make] of Object.entries(FIGURES)) {
  const f = fit(make()), doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(name), mesh = doc.createMesh(name);
  doc.getRoot().getAsset().copyright = 'CC0 1.0 Universal, original figure for Sacred-Geometry/circular-labyrinth'; doc.getRoot().getAsset().generator = 'tools/make-statues.mjs';
  let tris = 0;
  for (const [mat, list] of Object.entries(f.parts)) {
    if (!list.length) continue;
    const g = mergeGeometries(list, false), m = doc.createMaterial(mat).setBaseColorFactor(COLORS[mat]).setMetallicFactor(1).setRoughnessFactor(0.3);
    const pos = doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.attributes.position.array)).setBuffer(buf);
    const nor = doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.attributes.normal.array)).setBuffer(buf);
    const idx = doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.index.array)).setBuffer(buf);
    mesh.addPrimitive(doc.createPrimitive().setAttribute('POSITION', pos).setAttribute('NORMAL', nor).setIndices(idx).setMaterial(m)); tris += g.index.count / 3;
  }
  scene.addChild(doc.createNode(name).setMesh(mesh));
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high' }));
  await io.write(`${out}/${name}.glb`, doc);
  console.log(name, Math.round(tris), 'triangles');
}
