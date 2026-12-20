const shelters = [];
function parasol(i) {
  let q = group(people);
  cyl(q, bark, 0.251, 1.376, 0, 0.033, 1.33);
  cyl(q, [rose, teal, yolk][i % 3], 0, 2.073, 0, 1.54, 0.34, 0.11, "felt", 10);
  for (let j = 0; j < 10; j++)
    ball(
      q,
      [rose, teal, yolk][i % 3],
      0.651 * cos((j * TAU) / 10),
      1.91,
      0.651 * sin((j * TAU) / 10),
      0.48,
      0.161,
      0.476,
    );
  batch(q);
  return q;
}

for (let n of npc) shelters[n.id] = parasol(n.id);
const drops = new T.BufferGeometry(),
  drips = new Float32Array(760 * 6);
drops.setAttribute("position", new T.BufferAttribute(drips, 3));
const shower = new T.LineSegments(
  drops,
  new T.LineBasicMaterial({
    color: 0xd8f3ff,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  }),
);
shower.frustumCulled = false;
outside.add(shower);
function life(dt) {
  const t = elapsed,
    hr = state.time,
    rain = state.weather === 1;
  if (rain) state.watered = 1;
  shower.visible = rain && !vista;
  if (shower.visible) {
    for (let i = 0; i < drips.length; i += 6) {
      let y = terrain(state.x,state.z)+13 - ((i * 3.77 + t * 12) % 13);
      drips[i] = drips[i + 3] =
        (aboard ? aboard.x : state.x) + sin(i * 31.223) * 12;
      drips[i + 1] = y;
      drips[i + 4] = y + 0.36;
      drips[i + 2] =
        (aboard ? aboard.z : state.z) + sin(i * 8.159) * 12 + 0.14 * y;
      drips[i + 5] = drips[i + 2] + 0.062;
    }
    drops.attributes.position.needsUpdate = true;
  }
  for (let n of npc) {
    let i = n.id,
      q = n.o;
    if (elapsed > (n.refresh || 0) && n.until < elapsed) {
      let a = breakTime(i, hr) || errand5(i,hr) || window.journey(i, state.mask, hr * 60);
      n.refresh = elapsed + (distance(q.position) < 32 ? 0.17 : 1.2);
      let x = a.x,
        z = -a.y;
      if (!valid(x, z, 0.16, true))
        scan: for (let u = 0.4; u < 12; u += 0.46)
          for (let v = 0; v < TAU; v += 0.57) {
            if (valid(x + u * cos(v), z + u * sin(v), 0.16, true)) {
              x += u * cos(v);
              z += u * sin(v);
              break scan;
            }
          }
      n.x = x;
      n.z = z;
      n.mode = a.custom
        ? a.custom
        : a.moving
          ? "idle"
          : a.service === 0
            ? "work"
            : a.service === 2
              ? "shop"
              : "idle";
    }
    let d = hypot(q.position.x - n.x, q.position.z - n.z),
      t0 = min(1, d > 5 ? 1 : dt * 7);
    if(d>.04){let diff=atan2(n.x-q.position.x,n.z-q.position.z)-q.rotation.y;q.rotation.y+=atan2(sin(diff),cos(diff))*min(1,dt*9)}
    at(
      q,
      mix(q.position.x, n.x, t0),
      0.081 + groundY(mix(q.position.x,n.x,t0),mix(q.position.z,n.z,t0)),
      mix(q.position.z, n.z, t0),
    );
    let gap = distance(q.position, aboard || state);
    if (gap < 2.1)
      q.rotation.y = atan2(state.x - q.position.x, state.z - q.position.z);
    q.visible =
      !state.layer && !state.inRoom && !vista && i !== state.id && gap < 43;
    if (q.visible) q.act(t, d * t0, dt, n.until > t ? "wave" : n.mode);
    shelters[i].visible = rain && q.visible;
    shelters[i].position.copy(q.position);
  }
  extras(dt);
  let k = kitty.position;
  if (!kitty.position.y) at(kitty, -147, 0.08, -19.89);
  if (!state.inRoom && state.item.摸猫 >= 2 && distance(k) < 4.6 && !ride) {
    let d = distance(k),
      a = atan2(state.x - k.x, state.z - k.z);
    let x = k.x + sin(a) * dt,
      z = k.z + cos(a) * dt;
    if (d > 1 && valid(x, z, 0.14)) {
      k.x = x;
      k.z = z;
    }
    kitty.rotation.y = a;
    const place = places.find((a) => a.name === "摸摸柚皮");
    place.x = k.x;
    place.z = k.z;
  }
  other.visible = hr > 6 && hr < 20 && !rain;
}
let ac,
  gains = [],
  master,
  meter,
  soundTick = 0,
  musicTick = 0,
  lastBell = -1,
  stepTick = 0,
  bit = 0;
function soundStart() {
  if (ac) {
    if (ac.state === "suspended") ac.resume();
    return;
  }
  ac = new AudioContext();
  master = ac.createGain();
  meter = ac.createAnalyser();
  master.connect(meter);
  meter.connect(ac.destination);
  gains = state.volume.map(() => {
    let g = ac.createGain();
    g.connect(master);
    return g;
  });
  let buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
    data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  let src = ac.createBufferSource(),
    filter = ac.createBiquadFilter();
  src.buffer = buf;
  src.loop = true;
  src.connect(filter);
  filter.connect(gains[0]);
  src.start();
  ac.wind = filter;
  volumes();
}
function volumes() {
  if (!ac) return;
  master.gain.value = state.mute || document.hidden ? 0 : 0.45;
  gains.forEach((g, i) => (g.gain.value = state.volume[i] / 100));
}
function note(
  f,
  len = 0.17,
  amp = 0.18,
  chan = 2,
  type = "sine",
  delay = 0,
  end = f,
) {
  if (!ac || state.mute || !state.volume[chan]) return;
  let o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime + delay;
  o.type = type;
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(end, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(amp, t + 0.009);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g);
  g.connect(gains[chan]);
  o.start(t);
  o.stop(t + len + 0.02);
}
function fx(name) {
  if (name === "cat") {
    note(650, 0.33, 0.21, 2, "triangle", 0, 411);
    return;
  }
  let f =
    { door: 189, bell: 1221, shop: 784, chat: 447, card: 533 }[name] || 654;
  note(f, 0.192, 0.26, 2, "triangle");
  note(1.5 * f, 0.32, 0.17, 2, "sine", 0.09);
}
function sounds() {
  if (!ac) return;
  let t = ac.currentTime,
    d = state.inRoom || state.inPark || state.inAqua ? 99 : hypot(state.x - tram.position.x, state.z),
    close = 1 / (1 + d * 0.086);
  ac.wind.frequency.setTargetAtTime(
    state.inRoom
      ? 79
      : state.weather === 1
        ? 2944
        : state.z > 65 && state.z < 102
          ? 978
          : aboard
            ? 620
            : 260 + sin(t) * 54,
    t,
    0.25,
  );
  if (lastBell !== halt) {
    lastBell = halt;
    if (halt >= 0 && d < 29) {
      note(885, 0.512, 0.52 * close, 0);
      note(660, 0.73, 0.4 * close, 0, "sine", 0.24);
    }
  }
  if (t > soundTick) {
    soundTick = t + 1.82 + Math.random() * 2.7;
    if (aboard || state.layer || [0, 2, 11].includes(zone())) {
      note(aboard?.code === "M1" ? 49 : 85, 0.93, 0.11, 0, "triangle", 0, 64);
      note(132, 0.15, 0.07, 0, "triangle", 0.36, 82);
    } else if (!state.inRoom && !aboard) {
      if ([1, 6, 12].includes(zone())) {
        for (let i = 0; i < 4; i++)
          note(206 + i * 41, 0.191, 0.051, 0, "triangle", i * 0.141, 166);
      } else
        for (let i = 0; i < 3; i++)
          note(
            state.time > 19 ? 3370 : 1750,
            0.12,
            0.052,
            0,
            "sine",
            i * 0.161,
            state.time > 19 ? 3120 : 2410,
          );
    }
  }
  if (t > musicTick) {
    // 24 小时分时段 lo-fi 小调：清晨清亮 / 午后温暖大七 / 黄昏夕阳小调 / 蓝夜八音盒
    const hr = state.time;
    const slot = hr >= 5 && hr < 9 ? 0 : hr >= 9 && hr < 17 ? 1 : hr >= 17 && hr < 20 ? 2 : 3;
    const scales = [
      [0, 4, 7, 12, 14, 16, 12, 7, 4, 7, 9, 12, 7, 4, 2, 0],     // 清晨清亮五声
      [0, 7, 12, 14, 16, 7, 4, 2, 0, 4, 11, 7, -3, 2, 4, 7],     // 午后温暖大七
      [0, 3, 7, 10, 12, 10, 7, 5, 3, 7, 10, 14, 10, 7, 3, 0],    // 黄昏夕阳小调
      [12, 7, 4, 0, 7, 11, 12, 16, 14, 11, 7, 4, 2, 7, 11, 12],  // 蓝夜八音盒
    ];
    const roots = [220, 196, 174.61, 164.81];
    const n = scales[slot][bit++ % 16];
    const slow = (typeof zenMode !== "undefined" && zenMode) || (aboard && onboard);
    musicTick = t + (bit % 4 === 0 ? (slow ? 2.8 : 2.3) : (slow ? 1.05 : 0.84));
    note(roots[slot] * 2 ** (n / 12), slot === 3 ? 2.3 : 1.88, slot === 3 ? 0.28 : 0.34, 1, slot === 3 ? "sine" : "triangle");
    if (bit % 4 === 1) note(roots[slot] * 0.5, 2.5, 0.25, 1, "triangle");
  }
}
for (let k of ["pointerdown", "keydown"])
  addEventListener(k, soundStart, { capture: true });
document.addEventListener("visibilitychange", volumes);
function audioMenu() {
  sheet(
    "声音与距离",
    ["巷子里的风和雨", "音乐", "脚步与动作"]
      .map(
        (s, i) =>
          "<p>" +
          s +
          ' <input aria-label="' +
          s +
          '" data-v="' +
          i +
          '" type="range" value="' +
          state.volume[i] +
          '"></p>',
      )
      .join("") +
      '<button id="mute">' +
      (state.mute ? "恢复声音" : "全部静音") +
      "</button>",
  );
  paper.querySelectorAll("[data-v]").forEach(
    (el) =>
      (el.oninput = () => {
        state.volume[+el.dataset.v] = +el.value;
        volumes();
        save();
      }),
  );
  $("mute").onclick = () => {
    state.mute = !state.mute;
    volumes();
    audioMenu();
  };
}
const towns = [
  [-149, -21],
  [-157, -21],
  [-145, -48],
  [-142, 32],
  [-162, -92],
  [-25, -9],
  [21, -7],
  [-53, -9],
  [-21, -44],
  [48, -45],
  [-50, 25],
  [42, 13],
  [46, 50],
  [22, 63],
  [-52, 52],
  [42, -91],
  [61, -115],
  [-51, -112],
  [122, -88],
  [123, -30],
  [125, -28],
  [129, -31],
  [112, -36],
  [136, -31],
  [110, 34],
  [120, 35],
  [150, 36],
  [119, 47],
  [131, 146],
  [-140, 146],
  [-130, 131],
  [105, 130],
  [20, 102],
  [21, 146],
  [15, 41, 1],
  [9, 43, 2],
  [-2, 44, 2],
  [-5, 36, 1],
  [-9, 43, 2],
  [13, 16],
  [-11, 18],
];
const walkers = Array.from({ length: 13 }, (_, i) => {
  let o = citizen(outside, (i * 7 + 1) % 10);
  streamRig(o);
  return o;
});
function extras(dt) {
  let j = 0,
    a = aboard || state;
  if (!state.inRoom && !state.layer && !vista)
    for (let [i, [x, z]] of pockets.entries()) {
      if (
        !eventOpen(i) ||
        hypot(x - a.x, z - a.z) > 25 ||
        j > walkers.length - 2
      )
        continue;
      for (let s of [-1, 1]) {
        let o = walkers[j++],
          X = x + 0.83 * s,
          Z = z + 0.49 + (state.rain ? -0.68 : 0.13 * sin(elapsed));
        if (!valid(X, Z, 0.15, true)) {
          o.visible = false;
          continue;
        }
        o.visible = true;
        at(o, X, 0.09 + groundY(X, Z), Z);
        o.rotation.y = -s * 1.57;
        o.act(
          elapsed,
          0,
          dt,
          s * sin(elapsed * 1.5) > 0 ? "talk" : i % 3 ? "work" : "wave",
        );
      }
    }
  j=rush5(dt,j);j=passers5(dt,j);for (let [x, z, i = 0] of towns) {
    if (
      (state.time<5||state.time>22.6)&&x%4!==0||
      i !== state.layer ||
      state.inRoom ||
      vista ||
      hypot(x - a.x, z - a.z) > 30 ||
      j >= walkers.length
    )
      continue;
    let o = walkers[j++],
      u = elapsed * 0.63 + x;
    at(
      o,
      x + sin(u) * 1.6,
      levels[i] + 0.09 + (i ? 0 : terrain(x + sin(u) * 1.6, z)),
      z,
    );
    o.rotation.y = cos(u) > 0 ? 1.44 : -1.46;
    o.visible = (i!==0||valid(o.position.x,z,.18,true))&&hypot(state.x-o.position.x,state.z-z)>.72;
    o.act(elapsed, abs(cos(u)) * dt, dt, j % 2 ? "talk" : "idle");
  }
  for (; j < walkers.length; j++) walkers[j].visible = false;
}
let nextAmbience = 0;
function neighbourhoodSound() {
  if (!ac || elapsed < nextAmbience) return;
  nextAmbience = elapsed + 1.48;
  const a = aboard || state;
  if (state.inRoom) {
    if ([17, 18, 20, 21, 22, 23].includes(state.roomId))
      note(360, 0.16, 0.05, 0, "triangle", 0.17, 210);
    return;
  }
  for (let l of ways)
    if (l.layer === state.layer && l.open) {
      let d = hypot(a.x - l.x, a.z - l.z);
      if (d < 36) {
        let f = { M1: 55, B2: 77, T1: 123, F1: 98 }[l.code];
        note(
          l.wait ? 2 * f : f,
          1.42,
          0.11 / (1 + d * 0.25),
          0,
          "triangle",
          0,
          l.wait ? f : f * 1.2,
        );
      }
    }
  // 白沙海底世界专属深海空灵声景（轻柔水波回响与梦幻深海低频）
  if (state.inAqua) {
    const hz = [196, 246.9, 293.7, 392][Math.floor(elapsed * 0.5) % 4];
    note(hz, 1.4, 0.032, 0, "sine", 0, hz * 1.04);
    note(hz * 2, 0.85, 0.018, 0, "sine", 0.25, hz * 1.98);
    return;
  }
  // 5.7 万㎡ 湿地绿洲专属生态声景：林间鸟鸣、湖畔微风与夜间猫头鹰（完全隔绝城市车声）
  if (state.inPark) {
    if (state.time >= 5 && state.time < 20) {
      const chirp = 1950 + (Math.floor(elapsed * 7) % 5) * 210;
      note(chirp, 0.09, 0.036, 0, "sine", 0, chirp * 1.18);
      note(chirp * 1.12, 0.11, 0.028, 0, "sine", 0.13, chirp * 0.96);
    } else {
      note(440, 0.26, 0.032, 0, "sine", 0, 392);
    }
    return;
  }
  let n = zone(a.x, a.z);
  // 靠近街头艺人时混入柔和吉他分解和弦
  if (typeof buskerPos !== "undefined" && buskerPos && !state.layer) {
    const bd = hypot(a.x - buskerPos[0], a.z - buskerPos[1]);
    if (bd < 18) {
      const gain = 0.065 * (1 - bd / 18);
      const chord = [261.6, 329.6, 392, 493.9];
      chord.forEach((hz, idx) => note(hz, 0.55, gain, 1, "triangle", idx * 0.16));
    }
  }
  if (n >= 14 && state.time > 6 && state.time < 21) {
    let hz = [311, 392, 740, 587, 220, 165, 466, 523, 659][n - 14];
    note(hz, 0.16, 0.028, 0, n % 2 ? "sine" : "triangle", 0.07, hz * 0.94);
    if (eventOpen(n)) note(hz * 1.5, 0.24, 0.026, 0, "sine", 0.31);
  }
  let f = [0, 2, 11].includes(n)
    ? 112
    : [6, 12, 20, 17].includes(n)
      ? 298
      : n === 7
        ? 523
        : abs(a.z - 83) < 30
          ? 175
          : 0;
  if (f && state.time < 22)
    for (let j = 0; j < 3; j++)
      note(f * (1 + 0.04 * j), 0.21, 0.039, 0, "sine", j * 0.22, f * 0.76);
}
