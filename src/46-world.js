import doors from "../data/doors.json";
const A = window.atlas,
  glints = [],
  layers = [
    outside,
    ...[-5.6, -11.15, -3.6, -4.68].map((y) => group(scene, 0, y, 0)),
  ],
  levels = [0, -5.6, -11.15, -3.6, -4.68],
  floorNames = ["路面", "M1 · 潮门站厅", "M1 · 站台", "B1 · 单车库", "蓄水廊"],
  sections = group(scene);
let slice = false,
  aboard = null,
  halt = -1,
  tram,
  loads = 0,
  dropsLOD = 0;
const tiles = new Map(),
  stock = [],
  front = new Map();
function cell(x, z) {
  const i = Math.floor(x / 32),
    j = Math.floor(z / 32),
    key = i + "," + j;
  if (!tiles.has(key))
    tiles.set(key, { x: i * 32 + 16, z: j * 32 + 16, p: group(outside) });
  return tiles.get(key).p;
}
function kiln(p) {
  p.updateWorldMatrix(true, true);
  combineStatic(p);
  p.traverse((o) => {
    if (o.isMesh) o.frustumCulled = true;
  });
}
function release(p) {
  p.removeFromParent();
  p.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material.vertexColors) {
      o.geometry.dispose();
      o.material.dispose();
    } else if (o.material.map && o.material !== shadow) {
      o.material.map.dispose();
      o.material.dispose();
    } else if (!o.material.userData.style) {
      let j = lamps.indexOf(o.material);
      if (j >= 0) lamps.splice(j, 1);
      o.material.dispose();
    }
  });
}
function archY(x, z) {
  return state.layer ? levels[state.layer] : groundY(x, z);
}
const flat = (o, c, x, y, z, w, h, d, s = "clay") =>
  box(o, c, x, y, z, w, h, d, 0, s);
function building(
  id,
  k,
  x,
  z,
  w,
  d,
  n,
  num,
  title = "",
  rot = 0,
  key = "",
  paint,
) {
  const o = group(outside, x, terrain(x, z), z, rot),
    b = {
      id,
      k,
      x,
      z,
      w,
      d,
      n,
      num,
      title,
      rot,
      key,
      paint,
      o,
      h: ["mill", "shed", "hall"].includes(k) ? 7.3 : 3.23 * n,
      dx: x + (d / 2 + 1.08) * sin(rot),
      dz: z + (d / 2 + 1.08) * cos(rot),
    };
  if (key) front.set(key, b);
  stock.push(b);
  if (k === "deck") block(x, z, w * 0.25, d * 0.8);
  else if (k !== "site")
    block(x, z, abs(sin(rot)) > 0.71 ? d : w, abs(sin(rot)) > 0.71 ? w : d);
  shell(b);
  lintels(b);facade5(b);
  kiln(o);
}
function stream(x, z, h, height, first) {
  let eye = cam.position,
    dx = eye.x - x,
    dz = eye.z - z,
    all = vista || slice || (lens && eye.y > 92),
    queue = [];
  const dist = (u, v) => hypot(u - x, v - z);
  for (let t of tiles.values())
    t.p.visible = all || dist(t.x, t.z) < (first || lens ? 148 : 85);
  for (let b of stock) {
    let D = max(abs(b.x - x) - b.w / 2, abs(b.z - z) - b.d / 2);
    let show = !!all || D < (first || lens ? 168 : 92);
    if (
      show &&
      !first &&
      !all &&
      !lens &&
      !state.inRoom &&
      !state.layer &&
      D < 50
    )
      for (let u = 0.035; u <= 1; u += 0.03) {
        let X = x + u * dx - b.x,
          Z = z + u * dz - b.z;
        if (
          abs(X * cos(b.rot) - Z * sin(b.rot)) < b.w / 2 + 0.2 &&
          abs(X * sin(b.rot) + Z * cos(b.rot)) < b.d / 2 + 0.55 &&
          h + height * u < b.o.position.y + b.h + 1.9
        ) {
          show = false;
          break;
        }
      }
    if (b.k === "site" && !(state.mask & 4)) show = false;
    if (show !== b.o.visible) {
      b.o.visible = show;
      if (D < 35) dirty = true;
    }
    let near =
      !all && !state.inRoom && !state.layer && D < [14, 23, 35][state.quality];
    if (near && !b.trim) queue.push([D, b]);
    if (b.trim) {
      b.trim.visible = show && !all;
      if (D > 48 && !all && !state.inRoom) {
        release(b.trim);
        b.trim = null;
        dropsLOD++;
      }
    }
  }
  if (queue.length) {
    let b = queue.sort((a, b) => a[0] - b[0])[0][1],
      old = seed;
    seed = 103 + b.num * 317;
    b.trim = group(outside, b.x, terrain(b.x, b.z), b.z, b.rot);
    detail(b);
    heirloom(b);frontage5(b);backs5(b);
    kiln(b.trim);
    b.trim.visible = b.o.visible;
    loads++;
    seed = old;
    dirty = true;
  }
}
