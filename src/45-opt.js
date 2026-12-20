// Each articulated piece still has a parent transform. Gather only the visible rigs per frame.
const instancePools = new Map(),
  lensFrustum = new T.Frustum(),
  rigBall = new T.Sphere(),
  matrix = new T.Matrix4();
function streamRig(root) {
  root.userData.pieces = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.material.userData.style) return;
    const style = o.material.userData.style,
      key = o.geometry.uuid + style;
    if (!instancePools.has(key)) {
      let inst = new T.InstancedMesh(
        o.geometry,
        mat(style),
        style === "felt" ? 150 : 512,
      );
      inst.instanceMatrix.setUsage(T.DynamicDrawUsage);
      inst.frustumCulled = false;
      inst.receiveShadow = true;
      scene.add(inst);
      instancePools.set(key, inst);
    }
    root.userData.pieces.push([o, instancePools.get(key)]);
    o.visible = false;
  });
}
function updateRigs() {
  cam.updateMatrixWorld();
  lensFrustum.setFromProjectionMatrix(
    matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
  );
  for (let m of instancePools.values()) m.count = 0;
  for (let o of [hero, guest5, ...walkers, ...npc.map((n) => n.o)]) {
    if (!o?.visible || (state.inRoom && o !== hero && o!==guest5)) continue;
    rigBall.center.copy(o.position);
    rigBall.center.y += 0.92;
    rigBall.radius = 1.21;
    if (!lensFrustum.intersectsSphere(rigBall)) continue;
    o.updateWorldMatrix(true, true);
    for (let [piece, pool] of o.userData.pieces) {
      if(pool.count>=pool.instanceMatrix.count)continue;
      let parent=piece,off=false
      while(parent&&parent!==o){if(!parent.scale.x){off=true;break}parent=parent.parent}
      if(off)continue
      let i = pool.count++;
      pool.setMatrixAt(i, piece.matrixWorld);
      pool.setColorAt(i, piece.material.color);
    }
  }
  for (let m of instancePools.values())
    if ((m.visible = m.count > 0)) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    }
}
// One material batch for small groups with unique geometry. Leave repeated geometry instanced.
function combineStatic(p) {
  let inv = p.matrixWorld.clone().invert(),
    pool = new Map();
  p.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || !o.material.userData.style) return;
    let s = o.material.userData.style;
    if (!pool.has(s)) pool.set(s, []);
    pool.get(s).push(o);
  });
  for (let [style, list] of pool) {
    if (list.length < 3) continue;
    let position = [],
      normal = [],
      color = [],
      index = [];
    for (let o of list) {
      let g = o.geometry,
        m = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld);
      if(m.determinant()===0){o.removeFromParent();continue}
      let n = new T.Matrix3().getNormalMatrix(m),
        v = new V(),
        offset = position.length / 3;
      for (let j = 0; j < g.attributes.position.count; j++) {
        v.fromBufferAttribute(g.attributes.position, j).applyMatrix4(m);
        position.push(v.x, v.y, v.z);
        v.fromBufferAttribute(g.attributes.normal, j).applyNormalMatrix(n);
        normal.push(v.x, v.y, v.z);
        let c = o.material.color;
        color.push(c.r, c.g, c.b);
      }
      if (g.index) {
        for (let i of g.index.array) index.push(offset + i);
      } else
        for (let j = 0; j < g.attributes.position.count; j++)
          index.push(offset + j);
      o.removeFromParent();
    }
    let g = new T.BufferGeometry();
    for (let [k, v] of Object.entries({ position, normal, color }))
      g.setAttribute(k, new T.Float32BufferAttribute(v, 3));
    g.setIndex(index);
    let m = mat(style),
      c = m.clone();
    c.onBeforeCompile = m.onBeforeCompile;
    c.customProgramCacheKey = m.customProgramCacheKey;
    c.vertexColors = true;
    let o = new T.Mesh(g, c);
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
  }
}
