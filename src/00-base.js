import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const $ = (id) => document.getElementById(id),
  P = Math.PI,
  TAU = 2 * P,
  { cos, sin, abs, min, max, hypot, atan2 } = Math,
  V = T.Vector3;
const clamp = (x, a, b) => max(a, min(x, b)),
  mix = (a, b, t) => a + (b - a) * t;
let seed = 516;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const pick = (a) => a[Math.floor(rand() * a.length)],
  jitter = (n) => (rand() - 0.5) * n * 2;
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(34, 1, 0.06, 1600),
  r = new T.WebGLRenderer({
    canvas: $("stage"),
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
r.toneMapping = T.ACESFilmicToneMapping;
r.toneMappingExposure = 1.08;
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFShadowMap;
r.shadowMap.autoUpdate = false;
scene.background = new T.Color(0xb8deda);
const hemi = new T.HemisphereLight(0xfff7ef, 0xf1bcad, 1.82),
  sun = new T.DirectionalLight(0xffebc5, 2.1),
  fill = new T.DirectionalLight(0xc3eaff, 0.48);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.00028;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 3.2;
Object.assign(sun.shadow.camera, {
  left: -27,
  right: 27,
  top: 27,
  bottom: -27,
  near: 0.8,
  far: 115,
});
fill.position.set(-15, 8, -20);
scene.add(hemi, sun, sun.target, fill);
const cream = 0xffedc7,
  milk = 0xfff7df,
  linen = 0xfad6a0,
  red = 0xd5573d,
  rust = 0xa44433,
  maroon = 0x763f3b,
  wood = 0xb56c40,
  oak = 0xd99855,
  bark = 0x744732,
  mint = 0x90bf9c,
  teal = 0x237678,
  ink = 0x283e4b,
  sea = 0x528f9b,
  blue = 0x436284,
  yolk = 0xffb52a,
  leaf = 0x648c43,
  green = 0x297758,
  rose = 0xf08c7c;
const color = (c, m = 1) => new T.Color(c).multiplyScalar(m);
function at(o, x = 0, y = 0, z = 0) {
  o.position.set(x, y, z);
  return o;
}
function group(p, x, y, z, rot = 0) {
  let o = new T.Group();
  p.add(o);
  o.rotation.y = rot;
  return at(o, x, y, z);
}
const outside = group(scene),
  inside = group(scene),
  people = group(outside);
inside.visible = false;
const sight = { value: new T.Vector4() },
  worldCurve = { value: new T.Vector3() }, // focus XZ, curvature in 1/metres
  seasonU = { value: 0 };
const timeU = { value: 0 },
  glowU = { value: 0 },
  wetU = { value: 0 };
const fineBud = new T.SphereGeometry(0.5, 9, 7);
let portrait = false;
const geos = new Map(),
  materials = new Map();
function memo(k, fn) {
  if (!geos.has(k)) geos.set(k, fn());
  return geos.get(k);
}
// Project the curved surface only in the colour pass. Shadow casters and receivers
// both stay in the original world space so the cached shadow map moves with the land.
function curveShader(s, style) {
  s.uniforms.worldCurve = worldCurve;
  s.vertexShader = `uniform vec3 worldCurve;
    ${style ? "uniform float tm; varying vec3 vp;" : ""}
    ` + s.vertexShader.replace("#include <project_vertex>", `
    vec4 p0 = vec4(transformed, 1.);
    #ifdef USE_BATCHING
      p0 = batchingMatrix * p0;
    #endif
    #ifdef USE_INSTANCING
      p0 = instanceMatrix * p0;
    #endif
    p0 = modelMatrix * p0;
    ${style ? "vp = p0.xyz;" : ""}
    ${style === "canopy" ? "transformed.x+=.039*sin(tm*1.56+vp.x+vp.y*.527);" : ""}
    ${T.ShaderChunk.project_vertex.replace("gl_Position =", `
      float run = max(length(p0.xz - worldCurve.xy) - 9., 0.);
      float arc = min(run, 60.);
      mvPosition.xyz -= viewMatrix[1].xyz * (worldCurve.z * arc * (2. * run - arc));
      gl_Position =`)}`);
  // A fixed screen-space pattern gives overlapping leaves the same coverage.
  s.fragmentShader = `float coverageNoise() {
    return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  }
  ` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    #ifdef OPAQUE
      if (opacity < 1. && coverageNoise() >= opacity) discard;
    #endif`);
}
function curvePlainShader(s) {
  curveShader(s, null);
}
// The sea spans kilometres. Keep its outer rim, but spend vertices only around
// the playable coast; bending just the four corners would sink the whole river.
function seaGrid(w, d) {
  const g = new T.BoxGeometry(1, 1, 1, 100, 1, 100);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    if (abs(x) < .5) p.setX(i, x * 780 / w);
    if (abs(z) < .5) p.setZ(i, z * 780 / d);
  }
  return g;
}
// Terrain draping and static batching can leave very long triangles. Bisect
// their longest horizontal edges once at load, sharing midpoints across faces.
function prepareCurveMesh(o) {
  if (!o.isMesh) return;
  const m = o.material;
  if (m.onBeforeCompile === T.Material.prototype.onBeforeCompile)
    m.onBeforeCompile = curvePlainShader;
  if (o.isInstancedMesh) return;
  const g = o.geometry, sx = abs(o.scale.x), sz = abs(o.scale.z);
  const style = m.customProgramCacheKey();
  if (style === "water" && sx > 1000) {
    o.geometry = seaGrid(sx, sz);
    return;
  }
  // Road paint is only millimetres above the asphalt. Other surfaces can
  // tolerate longer chords, especially the many narrow strips on facades.
  const span = style === "road" ? 2.4 : style === "paving" ? 3.8 : 8;
  const ids = g.index?.array, count = ids ? ids.length : g.attributes.position.count;
  let pos = g.attributes.position.array;
  const length2 = (a, b) =>
    ((pos[3 * a] - pos[3 * b]) * sx) ** 2 + ((pos[3 * a + 2] - pos[3 * b + 2]) * sz) ** 2;
  let start = 0;
  for (; start < count; start += 3) {
    const a = ids ? ids[start] : start,
      b = ids ? ids[start + 1] : start + 1,
      c = ids ? ids[start + 2] : start + 2;
    if (max(length2(a, b), length2(b, c), length2(c, a)) > span * span) break;
  }
  if (start === count) return;
  const attrs = Object.entries(g.attributes).map(([name, a]) => ({
    name, size: a.itemSize, data: Array.from(a.array),
  }));
  pos = attrs.find(a => a.name === "position").data;
  const indices = [], midpoints = new Map();
  function split(a, b, c) {
    const ab = length2(a, b), bc = length2(b, c), ca = length2(c, a);
    if (max(ab, bc, ca) <= span * span) {
      indices.push(a, b, c);
      return;
    }
    if (bc > ab && bc >= ca) [a, b, c] = [b, c, a];
    else if (ca > ab) [a, b, c] = [c, a, b];
    const key = min(a, b) * 4294967296 + max(a, b);
    let mid = midpoints.get(key);
    if (mid === undefined) {
      mid = pos.length / 3;
      midpoints.set(key, mid);
      for (const { size, data } of attrs)
        for (let j = 0; j < size; j++) data.push((data[a * size + j] + data[b * size + j]) * .5);
    }
    split(a, mid, c);
    split(mid, b, c);
  }
  for (let i = 0; i < start; i++) indices.push(ids ? ids[i] : i);
  for (let i = start; i < count; i += 3)
    if (ids) split(ids[i], ids[i + 1], ids[i + 2]);
    else split(i, i + 1, i + 2);
  const refined = new T.BufferGeometry();
  for (const { name, size, data } of attrs)
    refined.setAttribute(name, new T.Float32BufferAttribute(data, size));
  refined.setIndex(indices);
  o.geometry = refined;
}
// Staggered rows of rounded leaves. Fade the small shapes before they alias
// in the distance, leaving the larger sunlit washes visible across the hills.
const meadowPaint = `
  vec2 field = q.xz;
  float wash = noise2(field*.31)*.65 + noise2(field*1.17)*.35;
  vec2 grid = mat2(.96,.28,-.28,.96)*field*vec2(1.72,2.06);
  float footprint = max(length(dFdx(grid)),length(dFdy(grid)));
  grid.x += .5*mod(floor(grid.y),2.);
  vec2 cell = floor(grid), bud = fract(grid)-.5;
  float tint = hash(cell);
  bud.y *= mix(-1.,1.,step(.5,fract(tint*7.)));
  bud *= 1.29-.43*fract(tint*11.);
  float tip = max(abs(bud.x)*.866 + bud.y*.5,-bud.y);
  float leafEdge = mix(tip,length(bud),.44);
  float leaf = (1.-smoothstep(.237,.29+min(.08,footprint),leafEdge))
             * (1.-smoothstep(.11,.45,footprint));
  float grassMask = smoothstep(.008,.12,diffuseColor.g-diffuseColor.b);
  vec3 dye = mix(vec3(.48,.74,.91),vec3(.91,1.09,.89),wash);
  dye += leaf*mix(vec3(-.17,-.15,-.09),vec3(.35,.19,.09),tint);
  diffuseColor.rgb *= mix(vec3(.96),dye,grassMask)*(1.-.07*wet);`;

// The kiln stores RGB only. A negative blue channel tags ceramic faces inside
// a clay batch. Decode before lighting, including on unbatched roof meshes.
const roofPaint = `
  if (diffuseColor.b < 0.) diffuseColor.b = -1.-diffuseColor.b;
  float across = (q.x+q.z)*1.62;
  float scallop = cos(across*6.283185);
  float band = q.y*4.28 + scallop*.102;
  float lip = smoothstep(.15,.94,cos(band*6.283185));
  float seam = smoothstep(.68,.98,cos((band+.19)*6.283185));
  diffuseColor.rgb *= 1. + (.15*lip-.105*seam+.04*scallop)*roofDetail;
  diffuseColor.rgb *= mix(vec3(.97,1.,1.04),vec3(1.08,1.015,.96),n);
  finishClay = vec3(.103,.115,32.);`;

// Rim strength, specular strength and Blinn exponent. The normal and view
// vector come from Lambert after r187's batching, instancing and face flips.
const surfaceFinish = {
  clay: ".102,.047,19.", glaze: ".13,.22,48.", steel: ".083,.26,58.",
  glass: ".095,.17,49.", water: ".046,.18,39.", canopy: ".108,.029,14.",
  felt: ".088,.021,11.", wood: ".047,.038,23.",
  road: ".004,.004+.115*wet,30.", paving: ".009,.009+.104*wet,32.",
  grass: ".008,.008,13.",
};
function mat(style = "clay") {
  if (materials.has(style)) return materials.get(style);
  let m = new T.MeshLambertMaterial({ color: 0xffffff });
  const formulas = {
    clay: `
      #if defined(USE_COLOR) || defined(USE_INSTANCING_COLOR) || defined(USE_BATCHING_COLOR)
        if (diffuseColor.b < 0.) { ${roofPaint} } else
      #endif
      { diffuseColor.rgb *= .974+.052*n; }`,
    roof: roofPaint,
    glaze: "diffuseColor.rgb *= .965+.07*n;",
    steel: "diffuseColor.rgb *= .97+.06*n+.07*sin(q.y*4.);",
    road: `
      float wash=noise2(q.xz*.69);
      diffuseColor.rgb *= .82+.16*wash+.046*n;
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.24,.37,.46),wet*smoothstep(.42,.91,wash)*.39);`,
    wood: `
      vec2 grain=vec2(q.x+q.z,q.y*4.+q.z*.64);
      float vein=noise2(grain*1.53);
      float rings=sin(grain.y*10.+vein*5.+n*.45);
      diffuseColor.rgb *= vec3(1.035,1.,.974)*(.91+.17*vein+.043*rings);`,
    plaster: `
      float wash=noise2(q.xy*1.32+q.z);
      diffuseColor.rgb *= (.926+.106*wash+.042*n)*(1.-wet*.055);`,
    brick: `
      vec2 b=vec2((q.x+q.z)*2.35,q.y*4.9);
      b.x+=.5*mod(floor(b.y),2.);
      vec2 edge=(.5-abs(fract(b)-.5))*vec2(2.,1.);
      float mortar=1.-smoothstep(.017,.087,min(edge.x,edge.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*(.894+.17*hash(floor(b))+.04*n),
                           vec3(.84,.61,.42),.23*mortar)*(1.-wet*.075);`,
    felt: `
      float nap=noise2(vec2(q.x-q.z,q.y+q.z)*5.);
      diffuseColor.rgb *= .924+.082*nap+.07*n;`,
    grass: meadowPaint,
    paving: `
      vec2 tile=q.xz*vec2(.88,1.4);
      vec2 seam=.5-abs(fract(tile)-.5);
      float wash=noise2(q.xz*.91);
      diffuseColor.rgb *= .715+.093*hash(floor(tile))+.115*wash+.047*n
                        + .092*smoothstep(.003,.029,min(seam.x,seam.y));
      float puddle=smoothstep(.44,.82,wash);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.49,.57),(.17+.4*puddle)*wet);
      finishClay.y *= .48+.87*puddle;`,
    glass:
      "float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",
    canopy: `
      float fleck=noise2(q.xz*3.4+q.y*1.72);
      float dapples=smoothstep(.57,.86,fleck)*smoothstep(.24,.68,n);
      diffuseColor.rgb *= .79+.23*noise2(q.xz*.93+q.y*.36)+.066*n;
      if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}
      diffuseColor.rgb *= 1.+vec3(.51,.31,.09)*dapples*(1.-.72*glow);`,
    water:
      "vec2 u=q.xz*vec2(.92,1.85);float a=noise2(u+vec2(tm*.55,tm*.28));float s=noise2(u*1.28-vec2(tm*.42,-tm*.36));float c1=abs(sin((q.x*.65+q.z*.45+a*2.2+tm*.85)*2.1));float c2=abs(cos((q.x*.48-q.z*.72+s*2.2-tm*.7)*2.1));float caust=pow(max(0.,1.-min(c1,c2)*1.6),2.4);float shoreFoam=smoothstep(11.5,14.8,abs(q.z-83.))*step(abs(q.z-83.),17.5)*(.45+.55*a);diffuseColor.rgb*=.84+.24*a+.18*s;diffuseColor.rgb+=vec3(.24,.38,.36)*caust*.55+vec3(.26,.34,.32)*smoothstep(1.42,1.72,a+s)+vec3(.32,.36,.34)*shoreFoam*.38;",
  };
  m.customProgramCacheKey = () => style;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      sight,
      season: seasonU, hours5,
      tm: timeU,
      glow: glowU,
      wet: wetU,
    });
    curveShader(s, style);
    s.fragmentShader =
      `varying vec3 vp;vec3 finishClay;uniform vec4 sight;uniform float season,hours5;uniform float tm,glow,wet;
 float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 ` +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec3 q=vp;
 if(sight.w>0.0 && q.y>sight.y-.82){
 vec3 axis=cameraPosition-sight.xyz, delta=q-sight.xyz;
 float u=dot(delta,axis)/max(.01,dot(axis,axis));
 if(u>0.0 && u<1.05 && dot(delta,delta)>2.35){
 float r2=dot(delta-u*axis,delta-u*axis);
 float edge=.59+.37*u+.057*sin(7.*u);
 if(r2<edge*1.3 && coverageNoise()>=smoothstep(edge*.7,edge*1.3,r2)) discard;
 }}
 finishClay = vec3(${surfaceFinish[style] || ".026,.013,15."});
 float n=noise2(vec2(q.x+q.z,q.y+q.z)*4.6);
 ${style === "clay" || style === "roof" ? "float roofDetail=1.-smoothstep(.1,.49,max(fwidth(q.y*4.28),fwidth((q.x+q.z)*1.62)));" : ""}
 float key5=hash(floor(vec2((q.x+q.z)*.31,(q.y+.06)*.31)));
 float shut5=smoothstep(20.5+key5*4.,21.+key5*4.,hours5);
 float sleep5=hours5<5.8?1.-smoothstep(4.6+key5,5.8+key5,hours5):shut5;
 float light5=glow*(key5>.83?.92:(1.-sleep5)*smoothstep(.09,.29,key5));
 
 ${formulas[style] || formulas.clay}`,
      );
    // Reuse each shadow-attenuated IncidentLight. No second shadow lookup
    // or specular reflection from a key light blocked by a wall.
    const grounded = ["plaster", "brick", "wood", "canopy"].includes(style);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <lights_lambert_pars_fragment>",
      T.ShaderChunk.lights_lambert_pars_fragment.replace(
        "vec3 irradiance = dotNL * directLight.color;",
        `vec3 irradiance = dotNL * directLight.color;
         vec3 halfDir = directLight.direction + geometryViewDir;
         halfDir *= inversesqrt(max(.0001,dot(halfDir,halfDir)));
         float spec = pow(saturate(dot(geometryNormal,halfDir)),finishClay.z);
         reflectedLight.directSpecular += irradiance * (spec*finishClay.y);`,
      ),
    ).replace("#include <opaque_fragment>", `
      #if NUM_DIR_LIGHTS > 0 && NUM_HEMI_LIGHTS > 0
        vec3 keyDir = directionalLights[0].direction;
        vec3 keyTint = directionalLights[0].color;
        float facingKey = dot(normal,keyDir);
        float sky = saturate(dot(normal,viewMatrix[1].xyz)*.5+.5);
        float edgeLight = pow(1.-saturate(dot(normal,geometryViewDir)),2.65);
        vec3 bounce = mix(vec3(1.,.64,.49),vec3(.69,.74,1.),sky);
        float wrap = 1.-smoothstep(-.62,.55,facingKey);
        vec3 ambientTint = hemisphereLights[0].skyColor;
        outgoingLight += diffuseColor.rgb*bounce*ambientTint*(.038+.087*wrap);
        outgoingLight += reflectedLight.directSpecular;
        vec3 rimTint = ambientTint*(.08+.29*sky) + keyTint*(.08+.28*saturate(facingKey));
        outgoingLight += rimTint*edgeLight*finishClay.x;
        ${style === "canopy" ? `
          float transmission = saturate(-dot(keyDir,geometryViewDir)) * saturate(.42-facingKey);
          outgoingLight += keyTint*vec3(.093,.061,.012)*transmission*(.25+.75*edgeLight);` : ""}
        ${grounded ? `
          float lift = smoothstep(.18,4.5,q.y);
          outgoingLight *= (.84+.16*smoothstep(-.04,.67,q.y))*(.957+.098*lift);
          outgoingLight += diffuseColor.rgb*ambientTint*(.024*lift*sky);` : ""}
      #endif
      #include <opaque_fragment>`);
    if (style === "paving" || style === "plaster" || style === "brick")
      s.fragmentShader = s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `float pool=0.;
 vec2 l=vec2(min(abs(q.x+16.77),abs(q.x+5.78)),q.z+2.34);
 vec2 m=vec2(min(abs(q.x-16.69),abs(q.x-5.76)),q.z-2.36);
 pool=max(0.,1.-min(length(l),length(m))*.4);if(abs(q.x)>20.&&abs(q.x)<45.)pool+=.48*max(0.,1.-abs(q.z)*.29);
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`,
      );
    if (style === "glass")
      s.fragmentShader = s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));",
      );
    if (style === "water")
      s.fragmentShader = s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "float wband=1.-smoothstep(5.5,16.5,abs(q.z-83.));float lwave=smoothstep(.42,.92,sin(q.x*.34+tm*1.45+sin(q.z*.9+tm)*1.2)*.5+.5);float shimmer=pow(max(0.,sin(q.x*1.8-tm*1.8)*cos(q.z*2.2+tm*1.3)),4.);totalEmissiveRadiance+=vec3(.12,.24,.26)*shimmer*(1.-glow*.55)+vec3(.88,.44,.11)*glow*wband*(.14+.36*lwave);",
      );
  };
  materials.set(style, m);
  return m;
}
function causticWaterMat(hex, opacity = 0.28) {
  const m = new T.MeshLambertMaterial({ color: hex, transparent: true, opacity, depthWrite: false });
  m.customProgramCacheKey = () => "aquawater";
  m.onBeforeCompile = (s) => {
    s.uniforms.tm = timeU;
    s.uniforms.worldCurve = worldCurve;
    s.vertexShader = `uniform vec3 worldCurve; varying vec3 vAqPos;
      ` + s.vertexShader.replace("#include <project_vertex>", `
      vec4 p0 = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        p0 = instanceMatrix * p0;
      #endif
      p0 = modelMatrix * p0;
      vAqPos = p0.xyz;
      ${T.ShaderChunk.project_vertex.replace("gl_Position =", `
        float run = max(length(p0.xz - worldCurve.xy) - 9., 0.);
        float arc = min(run, 60.);
        mvPosition.xyz -= viewMatrix[1].xyz * (worldCurve.z * arc * (2. * run - arc));
        gl_Position =`)}`);
    s.fragmentShader = `uniform float tm; varying vec3 vAqPos;
      ` + s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      float aqA = sin(vAqPos.x * 1.45 + vAqPos.y * 0.95 + tm * 1.35);
      float aqB = cos(vAqPos.z * 1.35 - vAqPos.y * 1.15 - tm * 1.12);
      float aqCaust = smoothstep(0.62, 0.98, (aqA * aqB) * 0.5 + 0.5);
      float aqRay = smoothstep(0.2, 0.95, sin((vAqPos.x + vAqPos.z) * 0.55 + tm * 0.55) * 0.5 + 0.5) * smoothstep(0.4, 9.0, vAqPos.y);
      totalEmissiveRadiance += vec3(0.22, 0.56, 0.68) * (aqCaust * 0.36 + aqRay * 0.16);`);
  };
  return m;
}
function instFishGeo() {
  return memo("instFish", () => {
    const g = new T.SphereGeometry(0.14, 8, 6);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      z *= 2.35;
      // 后端收窄再展开成柔和流线尾鳍
      if (z < -0.14) {
        const tailT = (-0.14 - z) / 0.2;
        x *= max(0.18, 0.55 - tailT * 0.32);
        y *= 0.65 + tailT * 0.95;
      } else {
        x *= 0.72;
        y *= 1.02;
      }
      p.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  });
}
const unique = new Map();
function mesh(p, geo, c, x, y, z, w, h, d, style = "clay") {
  let raw = c?.isMaterial,
    key = raw ? "" : style + ":" + color(c).getHexString();
  // Keep painted canvas lettering in its authored display colours. Render
  // targets (including the live window) still get the final filmic pass.
  if (raw && c.isMeshBasicMaterial && c.map?.isCanvasTexture) c.toneMapped = false;
  if (raw && c.onBeforeCompile === T.Material.prototype.onBeforeCompile)
    c.onBeforeCompile = curvePlainShader;
  if (!raw && !unique.has(key)) {
    let m = mat(style).clone();
    m.customProgramCacheKey = mat(style).customProgramCacheKey;
    m.onBeforeCompile = mat(style).onBeforeCompile;
    m.color.copy(color(c));
    m.userData.style = style;
    if (style === "roof") {
      m.userData.style = "clay";
      m.color.b = -1 - m.color.b;
    }
    unique.set(key, m);
  }
  const o = new T.Mesh(geo, raw ? c : unique.get(key));
  p.add(o);
  o.scale.set(w, h, d);
  o.castShadow = !raw && style !== "water";
  o.receiveShadow = !raw;
  return at(o, x, y, z);
}
const cube = new T.BoxGeometry(),
  oval = new T.SphereGeometry(0.5, 14, 10),
  seedGeo = new T.SphereGeometry(0.5, 7, 4),
  fleck = new T.IcosahedronGeometry(0.5, 0);
function box(p, c, x, y, z, w, h, d, b = 0.05, style = "clay") {
  let geo = cube;
  if (
    b > 0 &&
    (portrait || b >= 0.04 || style === "felt" || style === "paving")
  ) {
    let l = min(w, h, d),
      a = min(b, l * 0.49);
    let k = [w, h, d, a].map((x) => x.toFixed(3)).join("/");
    geo = memo(k, () =>
      new RoundedBoxGeometry(w, h, d, 1, a).scale(1 / w, 1 / h, 1 / d),
    );
  }
  return mesh(p, geo, c, x, y, z, w, h, d, style);
}
function ball(p, c, x, y, z, w, h = w, d = w, s = "clay") {
  return mesh(
    p,
    portrait
      ? w > 0.27
        ? oval
        : fineBud
      : w > 0.48
        ? oval
        : w > 0.21
          ? seedGeo
          : fleck,
    c,
    x,
    y,
    z,
    w,
    h,
    d,
    s,
  );
}
function cyl(p, c, x, y, z, w, h, top = 1, s = "clay", n = 16) {
  let geo = memo(
    "cy" + top + "/" + n,
    () => new T.CylinderGeometry(0.5 * top, 0.5, 1, n),
  );
  return mesh(p, geo, c, x, y, z, w, h, w, s);
}
function ring(p, c, x, y, z, rad, t, plane = false) {
  let geo = memo(
    "ring" + rad + "/" + t,
    () => new T.TorusGeometry(rad, t, 7, 28),
  );
  let o = mesh(p, geo, c, x, y, z, 1, 1, 1);
  if (plane) o.rotation.x = P / 2;
  return o;
}
function rod(p, c, a, b, d, top = 1, s = "clay") {
  let u = new V(...a),
    v = new V(...b),
    o = cyl(p, c, 0, 0, 0, d, u.distanceTo(v), top, s, 10);
  o.position.lerpVectors(u, v, 0.5);
  o.quaternion.setFromUnitVectors(new V(0, 1, 0), v.sub(u).normalize());
  return o;
}
// Normalized profiles run from sole to crown. Sizes are full extents.
const clayProfiles = {
  cheek: [
    [0, -0.5],
    [0.28, -0.45],
    [0.46, -0.28],
    [0.5, -0.07],
    [0.47, 0.17],
    [0.35, 0.39],
    [0.18, 0.48],
    [0, 0.5],
  ],
  pear: [
    [0, -0.5],
    [0.32, -0.46],
    [0.48, -0.31],
    [0.5, -0.1],
    [0.44, 0.14],
    [0.32, 0.36],
    [0.14, 0.48],
    [0, 0.5],
  ],
  ear: [
    [0, -0.5],
    [0.38, -0.44],
    [0.5, -0.25],
    [0.43, 0.04],
    [0.26, 0.31],
    [0.1, 0.48],
    [0, 0.5],
  ],
  pad: [
    [0, -0.5],
    [0.41, -0.48],
    [0.5, -0.29],
    [0.48, 0.08],
    [0.36, 0.36],
    [0.18, 0.47],
    [0, 0.5],
  ],
  petal: [
    [0, -0.5],
    [0.24, -0.42],
    [0.47, -0.18],
    [0.5, 0.04],
    [0.38, 0.27],
    [0.16, 0.46],
    [0, 0.5],
  ],
  trunk: [
    [0, -0.5],
    [0.29, -0.46],
    [0.47, -0.34],
    [0.5, -0.21],
    [0.47, 0.01],
    [0.48, 0.23],
    [0.41, 0.38],
    [0.23, 0.47],
    [0, 0.5],
  ],
};
function sculpt(p, c, x, y, z, w, h, d, profile = "cheek", detail = 16, style = "clay") {
  const geo = memo("lathe/" + profile + "/" + detail, () => {
    const points = new T.SplineCurve(clayProfiles[profile].map(([r, y]) => new T.Vector2(r, y))).getPoints(detail);
    for (const pt of points) pt.x = max(0, pt.x);
    const g = new T.LatheGeometry(points, detail);
    if (profile === "trunk") {
      // Round rump, tucked waist, rising brisket. The long axis becomes +Z.
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getY(i);
        pos.setZ(i, pos.getZ(i) * (1 - 0.025 * cos(u * 10)) - 0.12 * u - 0.06 * sin(6 * u));
      }
      g.rotateX(P / 2);
      g.computeVertexNormals();
    }
    return g;
  });
  return mesh(p, geo, c, x, y, z, w, h, d, style);
}
// Each knot is [x,y,z,radius]. Match the radius to the path's arc length.
function taper(p, c, knots, sides = 9, steps = (knots.length - 1) * 4, style = "clay") {
  const geo = memo("sweep/" + sides + "/" + steps + "/" + knots.join("/"), () => {
    const path = new T.CatmullRomCurve3(knots.map((k) => new V(k[0], k[1], k[2])));
    const radii = new T.SplineCurve(knots.map((k, i) => new T.Vector2(i, k[3])));
    const frames = path.computeFrenetFrames(steps, false),
      xyz = [],
      indices = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps,
        center = path.getPointAt(u);
      const radius = max(0.00001, radii.getPoint(path.getUtoTmapping(u)).y);
      for (let j = 0; j < sides; j++) {
        const a = (j * TAU) / sides,
          v = center
            .clone()
            .addScaledVector(frames.normals[i], radius * cos(a))
            .addScaledVector(frames.binormals[i], radius * sin(a));
        xyz.push(v.x, v.y, v.z);
        if (i) {
          const b = i * sides + j,
            n = i * sides + ((j + 1) % sides);
          indices.push(b - sides, n - sides, b, n - sides, n, b);
        }
      }
    }
    for (let j = 1; j < sides - 1; j++) {
      const b = steps * sides;
      indices.push(0, j + 1, j, b, b + j, b + j + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  });
  return mesh(p, geo, c, 0, 0, 0, 1, 1, 1, style);
}

// Bake each piece into its joint's local space. One draw per animal, with
// shared vertex buffers but independent joint transforms and blink timing.
let animalClay;
function skinAnimal(root, key, height) {
  const parts = [],
    joints = [];
  root.traverse((m) => {
    if (!m.isMesh) return;
    parts.push(m);
    if (!joints.includes(m.parent)) joints.push(m.parent);
  });
  const g = memo("fauna/" + key, () => {
    const pos = [],
      norm = [],
      rgb = [],
      index = [],
      bones = [],
      weights = [];
    const v = new V(),
      n = new T.Matrix3(),
      dye = new T.Color();
    for (const part of parts) {
      const geo = part.geometry,
        a = geo.attributes,
        base = pos.length / 3;
      const bone = joints.indexOf(part.parent);
      part.updateMatrix();
      n.getNormalMatrix(part.matrix);
      for (let i = 0; i < a.position.count; i++) {
        v.fromBufferAttribute(a.position, i).applyMatrix4(part.matrix);
        pos.push(v.x, v.y, v.z);
        const paint = part.paint?.(v.x, v.y, v.z, i);
        const col = paint == null ? part.material.color : dye.setHex(paint);
        rgb.push(col.r, col.g, col.b);
        v.fromBufferAttribute(a.normal, i).applyNormalMatrix(n);
        norm.push(v.x, v.y, v.z);
        bones.push(bone, 0, 0, 0);
        weights.push(1, 0, 0, 0);
      }
      if (geo.index) for (const i of geo.index.array) index.push(base + i);
      else for (let i = 0; i < a.position.count; i++) index.push(base + i);
    }
    const out = new T.BufferGeometry();
    for (const [k, data] of Object.entries({ position: pos, normal: norm, color: rgb }))
      out.setAttribute(k, new T.Float32BufferAttribute(data, 3));
    out.setAttribute("skinIndex", new T.Uint16BufferAttribute(bones, 4));
    out.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
    out.setIndex(index);
    return out;
  });
  for (const part of parts) part.removeFromParent();
  if (!animalClay) {
    const base = mat("clay");
    animalClay = base.clone();
    animalClay.vertexColors = true;
    animalClay.onBeforeCompile = base.onBeforeCompile;
    animalClay.customProgramCacheKey = base.customProgramCacheKey;
  }
  const skin = new T.SkinnedMesh(g, animalClay);
  skin.bind(
    new T.Skeleton(
      joints,
      joints.map(() => new T.Matrix4()),
    ),
    new T.Matrix4(),
  );
  skin.castShadow = skin.receiveShadow = true;
  skin.boundingSphere = new T.Sphere(new V(0, height * 0.5, 0), max(1, height * 0.85));
  root.add(skin);
}
function brush(w, h, paint) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d"), w, h);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const shadow = new T.MeshBasicMaterial({
  transparent: true,
  depthWrite: false,
  map: brush(64, 64, (b) => {
    let f = b.createRadialGradient(32, 32, 0, 32, 32, 32);
    f.addColorStop(0, "#45232b88");
    f.addColorStop(0.47, "#56294042");
    f.addColorStop(1, "#5b372000");
    b.fillStyle = f;
    b.fillRect(0, 0, 64, 64);
  }),
});
const plane = new T.PlaneGeometry();
function shade(p, x, z, w, d, y = 0.052) {
  let o = mesh(p, plane, shadow, x, y, z, w, d, 1);
  o.rotation.x = -P / 2;
  return o;
}
function sign(p, t, x, y, z, w, h, bg = "#276665", fg = "#fff6d4") {
  box(p, bark, x, y, z, w + 0.1, h + 0.1, 0.108, 0.05, "wood");
  let tex = brush(384, Math.round((384 * h) / w), (b, a, k) => {
    b.fillStyle = bg;
    b.fillRect(0, 0, a, k);
    let tone=b.createLinearGradient(0,0,0,k);tone.addColorStop(0,"#fff1bc30");tone.addColorStop(1,"#231e251c");b.fillStyle=tone;b.fillRect(0,0,a,k)
    b.lineWidth=3;
    b.strokeStyle = fg;
    b.beginPath();
    b.roundRect(9, 9, a - 18, k - 18, 16);
    b.stroke();
    b.fillStyle = fg;
    b.textAlign = "center";
    b.textBaseline = "middle";
    b.font =
      "800 " + min(k * 0.66, 326 / t.length) + 'px "PingFang SC",system-ui';
    b.fillText(t, a / 2, k * 0.507, 303);
    for(let x of [24,360]){b.fillStyle="#ffcb65";b.beginPath();b.arc(x,k*.51,6,0,TAU);b.fill()}
  });
  return mesh(
    p,
    plane,
    new T.MeshBasicMaterial({ map: tex }),
    x,
    y,
    z + 0.06,
    w,
    h,
    1,
  );
}
// Bake transforms and consolidate repeated parts per independent moving or cutaway set.
function batch(p) {
  p.updateWorldMatrix(true, true);
  let inv = p.matrixWorld.clone().invert(),
    bins = new Map();
  p.traverse((o) => {
    if (!o.isMesh || !o.material.userData.style || o.isInstancedMesh) return;
    let k = o.geometry.uuid + o.material.userData.style;
    if (!bins.has(k)) bins.set(k, []);
    bins.get(k).push(o);
  });
  for (let list of bins.values()) {
    if (list.length < 5) continue;
    let a = list[0],
      o = new T.InstancedMesh(
        a.geometry,
        mat(a.material.userData.style),
        list.length,
      );
    o.castShadow = a.castShadow;
    o.receiveShadow = true;
    list.forEach((b, i) => {
      o.setMatrixAt(i, new T.Matrix4().multiplyMatrices(inv, b.matrixWorld));
      o.setColorAt(i, b.material.color);
      b.removeFromParent();
    });
    p.add(o);
  }
  combineStatic(p);
}
const walls = [],
  interiorWalls = [],
  places = [],
  lamps = [],
  facades = [],
  critters = [],
  steams = [],
  petals = [];
function block(x, z, w, d, inside = false) {
  (inside ? interiorWalls : walls).push([
    x - w / 2,
    z - d / 2,
    x + w / 2,
    z + d / 2,
  ]);
}
function action(x, z, name, fn, reach = 2.05, room = false) {
  places.push({ x, z, name, fn, reach, room });
}
function lamp(p, x, y, z, w = 0.35) {
  const m = new T.MeshBasicMaterial({ color: 0xffda83 });
  lamps.push(m);
  ball(p, m, x, y, z, w, w * 1.18, w);
  cyl(p, ink, x, y + w * 0.66, z, w * 1.38, w * 0.52, 0.36);
}
