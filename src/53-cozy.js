// 治愈与脑洞系统：发呆模式、四季氛围粒子、雨后彩虹、星空流星许愿、12 只小柚子精灵、黄昏街头艺人、今日小记
let zenMode = false, zenOrbit = 0, sitIdle = 0;
let buskerPos = null;
let cozyReady = false, cozyCtx = null;

// 12 只藏在全城安静角落的小柚子精灵（无红点催促，路过偶遇）
const spriteSpots = [
  [-137.8, -24.0, "井巷东花坛后的安静角落"],
  [33.8, 12.0, "中央街心公园观星台后的草角"],
  [69.8, 22.8, "中央街心公园东侧树荫下"],
  [34.2, -26.2, "北苑街心绿地西北角"],
  [70.2, -16.2, "北苑街心绿地东侧花坛旁"],
  [18.2, 66.8, "白沙渡口石阶旁"],
  [129.0, -35.8, "万语夜市东头灯架下"],
  [58.5, -119.5, "松庭图书馆窗台下"],
  [-136.5, -91.2, "旧纺织场红砖墙角"],
  [117.2, 145.5, "河湾诊所花坛边"],
  [-51.0, 29.8, "弗赖堡共耕园木栏旁"],
  [-17.2, -9.2, "梧桐里石门旁"],
];

const dailyNotes = [
  "听说小猪「猪皮」在城郊湿地绿洲的风车大牧场里撒欢，最爱追着苹果跑。",
  "今天微风正好，傍晚 16:30 后白沙渡口边有街头吉他手在弹唱。",
  "城郊湿地绿洲半岛的环尾狐猴「条条」一早就在猴面包树下摆好了盘腿晒太阳的姿势。",
  "乘中央街心公园的「湿地跨海观光巴士」，就能直达城郊 5.7 万㎡ 湿地绿洲半岛找大象「踩踩背」松肩！",
  "试着在长椅上静静坐满 8 秒，会进入慢悠悠看云看日落的「发呆模式」。",
  "晴朗夜晚站上中央街心观星台，或城郊绿洲 3.2 米长颈鹿天空栈道抬头看天，说不定能撞见流星许个愿。",
  "全城安静角落藏着 12 只小小柚子精灵，不赶时间，偶遇就行。",
  "白沙河北岸新开了「白沙水族馆」与「拾木旧物家具行」，钓鱼捐赠能把活鱼请进玻璃大水箱！",
  "每逢第 4 天夜晚 18:30 后是「柚子河灯节」，可以去白沙河畔免费放一盏发光柚子河灯。",
];

function buildYuzuSprite(parent) {
  portrait = true;
  const o = group(parent);
  ball(o, yolk, 0, 0.24, 0, 0.34, 0.3, 0.34);
  for (const s of [-1, 1]) {
    ball(o, ink, s * 0.08, 0.27, 0.15, 0.032);
    ball(o, rose, s * 0.12, 0.22, 0.14, 0.042, 0.026, 0.02);
    const lf = group(o, s * 0.08, 0.4, 0);
    lf.rotation.z = -s * 0.55;
    ball(lf, leaf, 0, 0.06, 0, 0.08, 0.15, 0.04);
  }
  const flower = ball(o, red, 0, 0.44, 0.04, 0.09);
  flower.visible = false;
  o.flower = flower;
  portrait = false;
  return o;
}

function buildBusker(parent) {
  portrait = true;
  const o = group(parent);
  // 温暖绘本风街头吉他手
  cyl(o, 0x3b586b, 0, 0.58, 0, 0.36, 0.72, 0.85);
  ball(o, 0xf6c9a5, 0, 1.18, 0, 0.44);
  cyl(o, 0x9b5434, 0, 1.42, 0, 0.52, 0.11);
  ball(o, 0x9b5434, 0, 1.48, 0, 0.32, 0.18, 0.32);
  for (const s of [-1, 1]) ball(o, ink, s * 0.1, 1.2, 0.2, 0.035);
  // 手中木吉他
  const guitar = group(o, 0.06, 0.68, 0.25);
  guitar.rotation.z = 0.45;
  box(guitar, oak, 0, 0, 0, 0.32, 0.44, 0.12, 0.06, "wood");
  cyl(guitar, ink, 0, 0.02, 0.065, 0.11, 0.02).rotation.x = P / 2;
  rod(guitar, bark, [0, 0.2, 0], [0, 0.65, 0], 0.055);
  o.guitar = guitar;
  portrait = false;
  shade(o, 0, 0, 0.9, 0.9, 0.02);
  return o;
}

function initCozy() {
  if (cozyReady) return;
  cozyReady = true;

  // 1. 预创建 36 颗四季氛围粒子（挂载到 scene，城内与 5.7 万㎡ 绿洲大公园均可生效，零 GC 分配）
  const particles = [];
  for (let i = 0; i < 36; i++) {
    const p = ball(scene, yolk, 0, -20, 0, 1);
    p.visible = false;
    particles.push({ mesh: p, seed: i * 1.73, rx: (rand() - 0.5) * 32, rz: (rand() - 0.5) * 32, h: 0.8 + rand() * 5.2 });
  }

  // 2. 雨后彩虹拱桥（5 层柔和彩带，城内与绿洲均可仰望）
  const rainbow = group(scene, 0, 2, 118);
  const rbCols = [0xf28b79, 0xf6c373, 0xf2e38a, 0x8cd1a4, 0x84c2e6];
  for (let i = 0; i < rbCols.length; i++) {
    const seg = new T.Mesh(
      new T.TorusGeometry(68 - i * 1.7, 0.85, 8, 40, P),
      new T.MeshBasicMaterial({ color: rbCols[i], transparent: true, opacity: 0.42, fog: false }),
    );
    rainbow.add(seg);
  }
  rainbow.visible = false;

  // 3. 晴夜星空与划过流星（城内与绿洲晴夜均可见）
  const skyGroup = group(scene, 0, 0, 0);
  const stars = [];
  for (let i = 0; i < 28; i++) {
    const ang = (i / 28) * TAU + 0.2, dist = 120 + (i % 5) * 28;
    const st = new T.Mesh(
      new T.SphereGeometry(0.45, 6, 6),
      new T.MeshBasicMaterial({ color: 0xfff8d8, fog: false }),
    );
    st.position.set(cos(ang) * dist, 58 + (i % 4) * 14, sin(ang) * dist);
    skyGroup.add(st);
    stars.push(st);
  }
  const meteor = new T.Mesh(
    new T.BoxGeometry(0.32, 0.32, 8.5),
    new T.MeshBasicMaterial({ color: 0xfff5bd, fog: false }),
  );
  meteor.visible = false;
  skyGroup.add(meteor);
  skyGroup.visible = false;

  // 3.5 天空绘本风蓬松棉花糖浮云（14 朵共享材质，晴天洁白 / 黄昏染晚霞 / 雨天变灰蓝 / 深夜让位星空）
  const cloudGroup = group(scene, 0, 0, 0);
  const cloudMat = new T.MeshBasicMaterial({ color: 0xfffaf0, transparent: true, opacity: 0.88, fog: false });
  const cloudGeo = memo("skyCloud", () => new T.SphereGeometry(1, 9, 7));
  const clouds = [];
  for (let i = 0; i < 14; i++) {
    const cg = group(cloudGroup);
    const x0 = -220 + (i * 37) % 440;
    const z0 = -190 + ((i * 67) % 360);
    const y0 = 46 + (i % 4) * 5.2;
    const sc = 0.85 + (i % 3) * 0.32;
    for (const [px, py, pz, rx, ry, rz] of [
      [0, 0.3, 0, 6.2, 2.8, 3.8],
      [-4.2, -0.3, 0.6, 4.4, 2.2, 3.2],
      [4.5, -0.2, -0.4, 4.8, 2.3, 3.4],
      [1.2, 1.4, -0.2, 3.6, 2.0, 2.8],
    ]) {
      const pu = new T.Mesh(cloudGeo, cloudMat);
      pu.position.set(px * sc, py * sc, pz * sc);
      pu.scale.set(rx * sc, ry * sc, rz * sc);
      cg.add(pu);
    }
    cg.position.set(x0, y0, z0);
    clouds.push({ g: cg, x0, y0, z0, spd: 1.1 + (i % 4) * 0.35 });
  }

  // 4. 12 只隐藏小柚子精灵
  const spriteNodes = spriteSpots.map(([sx, sz], idx) => {
    const node = buildYuzuSprite(outside);
    at(node, sx, groundY(sx, sz) + 0.04, sz);
    node.flower.visible = (state.sprites || []).includes(idx);
    return node;
  });

  // 5. 黄昏街头吉他艺人（白沙渡口北侧广场 21, 64）
  const busker = buildBusker(outside);
  at(busker, 21, groundY(21, 64) + 0.08, 64);
  busker.rotation.y = 0.2;
  busker.visible = false;

  cozyCtx = { particles, rainbow, skyGroup, stars, meteor, cloudGroup, cloudMat, clouds, spriteNodes, busker, noteShown: false, lastPigPraise: 0 };
}

function showPostcard(title, text) {
  // 窄屏手机不自动弹右上角卡片，避免遮挡触控顶栏与小地图
  if (innerWidth < 700 || document.body.classList.contains("touchLane")) return;
  let card = $("postcard");
  if (!card) {
    card = document.createElement("div");
    card.id = "postcard";
    card.onclick = () => (card.hidden = true);
    hud.append(card);
  }
  card.innerHTML = `<strong>${title}</strong>${text}<small>点击收起 · 今日小记</small>`;
  card.hidden = false;
  clearTimeout(card._t);
  card._t = setTimeout(() => (card.hidden = true), 7500);
}

function makeStarWish() {
  panel(
    "✨ 星空高台 · 对流星许愿",
    "晴朗的夜空下，一颗流星正悄悄划过白沙河。许下一个愿望吧，明天一早会收到温柔回音。",
    [
      ["希望明天是个暖洋洋的大晴天", () => saveWish("希望明天是个暖洋洋的大晴天")],
      ["希望踩踩背和猪皮永远开心", () => saveWish("希望踩踩背和猪皮永远开心")],
      ["希望柚灯里的街坊们平平安安", () => saveWish("希望柚灯里的街坊们平平安安")],
    ],
  );
}

function saveWish(text) {
  state.wish = text;
  state.wishDay = state.day;
  fx("card");
  save();
  tell("✨ 愿望已悄悄寄给夜空，明早睡醒看看回音吧。");
  exit();
}

function cozyOptions() {
  if (!cozyCtx || state.inRoom || state.layer || aboard) return [];
  const res = [];
  // 1. 偶遇 12 只隐藏小柚子精灵（仅城内室外）
  if (!state.inPark) {
  for (let i = 0; i < spriteSpots.length; i++) {
    const [sx, sz, where] = spriteSpots[i];
    if (hypot(state.x - sx, state.z - sz) < 2.2) {
      const found = (state.sprites || []).includes(i);
      res.push({
        x: sx,
        z: sz,
        name: found ? "摸摸小柚子精灵" : "发现隐藏小柚子精灵！",
        fn: () => {
          pose("wave", 1.8);
          fx("bell");
          if (!found) {
            state.sprites = [...(state.sprites || []), i];
            cozyCtx.spriteNodes[i].flower.visible = true;
            if (state.sprites.length >= spriteSpots.length && !state.item["秘密守望者"])
              mark("秘密守望者");
            save();
            tell(`✨ 在${where}偶遇了小柚子精灵！（${state.sprites.length} / ${spriteSpots.length}）`);
          } else {
            tell(`小柚子精灵晃着头顶小红花冲你笑了笑（已偶遇 ${state.sprites.length} / ${spriteSpots.length}）`);
          }
        },
      });
    }
  }
  }
  // 2. 黄昏街头艺人驻足听曲（仅城内）
  if (!state.inPark && buskerPos && hypot(state.x - buskerPos[0], state.z - buskerPos[1]) < 3.0) {
    res.push({
      x: buskerPos[0],
      z: buskerPos[1],
      name: "驻足听街头吉他（15 分钟）",
      fn: () => {
        pose("sit", 4.5);
        tickClock(0.25);
        fx("card");
        tell("站在河风里听完一曲温柔的木吉他，烦恼好像飘走了。");
      },
    });
  }
  // 3. 晴朗夜晚在高台许愿（城内 2.2m 观星台 或 绿洲 3.2m 长颈鹿天空观景台）
  const hr = state.time;
  const onHighDeck = state.inPark
    ? (typeof oasisSkywalkY === "function" && oasisSkywalkY(state.x, state.z) > 2.0)
    : footY(state.x, state.z) > 1.5;
  if ((hr >= 20 || hr < 5) && state.weather !== 1 && onHighDeck) {
    res.push({ x: state.x, z: state.z, name: "✨ 对星空流星许愿", fn: makeStarWish });
  }
  return res;
}

function tickCozy(dt) {
  initCozy();
  const c = cozyCtx, t = elapsed, hr = state.time, rain = state.weather === 1;

  // 1. 坐长椅发呆模式（静坐 8 秒柔和环绕 + 6 倍温柔时间流逝看云/日落）
  const activeInput = held.size > 0 || joy.active || paper.open || vista || slice || aboard || state.inRoom;
  if (seat && !activeInput) {
    sitIdle += dt;
    if (sitIdle > 8) {
      if (!zenMode) {
        zenMode = true;
        tell("进入发呆模式 · 静静看云与灯火（按 E 起身）");
      }
      zenOrbit += dt * 0.075;
      if (!paused) tickClock((dt * 5) / 60);
    }
  } else {
    sitIdle = 0;
    if (zenMode) {
      zenMode = false;
      zenOrbit = 0;
    }
  }

  // 2. 今日小记开屏明信片（含昨日流星许愿的次日回音）
  if (!c.noteShown && elapsed > 3.5 && !paper.open && !state.inRoom && state.lastNoteDay !== state.day) {
    c.noteShown = true;
    state.lastNoteDay = state.day;
    if (state.wish && state.day > state.wishDay) {
      showPostcard("✨ 流星的温柔回音", `昨晚你许下的「${state.wish}」，今天正悄悄沿着白沙河实现呢。`);
      state.wish = "";
    } else {
      showPostcard("📮 柚灯里 · 今日小记", dailyNotes[(state.day - 1) % dailyNotes.length]);
    }
    save();
  }

  // 3. 四季氛围粒子（夏夜萤火虫 / 春花瓣 / 秋枫叶 / 冬雪花）
  const s = state.season || 0;
  const showPart = !state.inRoom && !state.inAqua && !state.layer && !vista && !slice && !rain &&
    (s !== 0 || hr >= 19.5 || hr < 5);
  const pCol = [0xffe77a, 0xffc6d4, 0xe88842, 0xffffff][s];
  const center = aboard || state;
  for (let i = 0; i < c.particles.length; i++) {
    const it = c.particles[i], m = it.mesh;
    if (!showPart) { m.visible = false; continue; }
    m.visible = true;
    if (m.material.color.getHex() !== pCol) m.material.color.setHex(pCol);
    const px = center.x + ((it.rx + (s === 0 ? sin(t * 0.6 + it.seed) * 2.5 : t * 0.6)) % 28 + 42) % 28 - 14;
    const pz = center.z + ((it.rz + cos(t * 0.5 + it.seed) * 2) % 28 + 42) % 28 - 14;
    const baseH = state.inPark ? oasisFootY(px, pz) : groundY(px, pz);
    const py = s === 0
      ? baseH + 0.7 + abs(sin(t * 1.1 + it.seed)) * 2.4
      : baseH + ((it.h - t * (s === 3 ? 0.9 : 0.65)) % 6 + 6) % 6 + 0.3;
    m.position.set(px, py, pz);
    const sc = s === 0 ? 0.065 + 0.035 * sin(t * 4.5 + it.seed) : s === 3 ? 0.065 : 0.095;
    m.scale.set(sc, s === 0 || s === 3 ? sc : sc * 0.35, sc);
  }

  // 4. 雨后双彩虹
  c.rainbow.visible = state.weather === 2 && hr >= 6.5 && hr <= 18.5 && !state.inRoom && !state.inAqua && !state.layer;

  // 5. 晴夜星空 & 周期流星 & 白天/黄昏蓬松棉花糖浮云
  const clearNight = !rain && (hr >= 20 || hr < 5) && !state.inRoom && !state.inAqua && !state.layer;
  c.skyGroup.visible = clearNight;
  if (clearNight) {
    const cyc = t % 16;
    if (cyc < 1.6) {
      const p = cyc / 1.6;
      c.meteor.visible = true;
      c.meteor.position.set(mix(-90, 110, p), mix(95, 58, p), mix(-130, -40, p));
      c.meteor.lookAt(110, 58, -40);
    } else c.meteor.visible = false;
  }
  const showClouds = !state.inRoom && !state.inAqua && !state.layer && !slice && hr >= 5.2 && hr <= 20.2;
  c.cloudGroup.visible = showClouds;
  if (showClouds) {
    const sunset = clamp(1 - abs(hr - 18.0) / 1.8, 0, 1) + clamp(1 - abs(hr - 6.0) / 1.4, 0, 1);
    if (rain) {
      c.cloudMat.color.setHex(0xc4d3dc);
      c.cloudMat.opacity = 0.78;
    } else if (sunset > 0.15) {
      c.cloudMat.color.setHex(0xfff8ec).lerp(_cBgGold, min(1, sunset) * 0.65);
      c.cloudMat.opacity = 0.86;
    } else {
      c.cloudMat.color.setHex(0xfffbf2);
      c.cloudMat.opacity = 0.84;
    }
    for (let i = 0; i < c.clouds.length; i++) {
      const cl = c.clouds[i];
      cl.g.position.x = ((cl.x0 + t * cl.spd + 240) % 480) - 240;
    }
  }

  // 6. 12 只隐藏小柚子精灵微跳动画
  for (let i = 0; i < c.spriteNodes.length; i++) {
    const node = c.spriteNodes[i], [sx, sz] = spriteSpots[i];
    const found = (state.sprites || []).includes(i);
    node.position.y = groundY(sx, sz) + 0.04 + (found ? 0.1 * abs(sin(t * 4 + i)) : 0.03 * sin(t * 2.2 + i));
    node.rotation.y = sin(t * 1.1 + i) * 0.6;
  }

  // 7. 黄昏街头吉他手（16:30–20:30 晴天）
  const showBusker = hr >= 16.5 && hr < 20.5 && !rain && !state.inRoom && !state.layer;
  c.busker.visible = showBusker;
  buskerPos = showBusker ? [21, 64] : null;
  if (showBusker) {
    c.busker.guitar.rotation.z = 0.45 + 0.06 * sin(t * 5);
    c.busker.rotation.y = 0.2 + 0.12 * sin(t * 1.3);
  }

  // 8. 猪皮散步搭子路过邻居时，邻居偶尔夸猪皮可爱（仅城内，如今猪皮严格留在绿洲内）
  if (parkState && !state.inPark && t < parkState.pig.followUntil && t - c.lastPigPraise > 18 && !state.inRoom && !state.layer) {
    for (const n of npc) {
      if (n.o.visible && hypot(n.o.position.x - parkState.pig.position.x, n.o.position.z - parkState.pig.position.z) < 4.2) {
        c.lastPigPraise = t;
        tell(`${who(n.id)}笑着挥手：“呀，小猪猪皮今天也在陪你逛街呢！”`);
        break;
      }
    }
  }
}
