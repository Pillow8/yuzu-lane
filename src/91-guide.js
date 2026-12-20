const stories = [
  "长跨库房和短驳车共享一块硬地。夜班从巷里过来，在分拣仓领一单，送到早安便利店。",
  "巷口的早餐和夜班在六点相遇。门牌上楼是租屋，背后的小园由整条街共用。北门能不能常开？",
  "老铁路旁保留了织机、锯木间和陶窑。带一张自印的明信片去版画室，看看今天征什么稿。",
  "板楼之间留下接送孩子的空场。两居室里，备课桌到了晚饭时间还要腾给孩子。",
  "共用庭院把小学、住宅和图书馆接在一起。近处就有书，复诊却要过河。",
  "斜排塔楼把阳光让给中央绿地。大堂、共享工位与餐厅在上班时间最忙。",
  "食物、旧物、不同语言的招牌在棚下相遇。更新后陆岚能住回摊位旁边，代价是更高的房租。",
  "天桥连着两座塔楼，地面有酒店和短班。清晨到岗的保洁班长要从船工里出发。",
  "工装按班次收好，两张床只隔一把椅子。沿堤走，隔壁是带泳池的独门住宅。",
  "六个泳池和一排独享水面的庭院。打开步桥，看看哪些住户的通勤还需要绕行。",
  "层层晾晒的出租房与对岸的办公楼隔水相望。住得近不代表走得近。",
  "修理铺和帆布行接着码头的订单。南岸不是一条纯粹的休闲带。",
  "店铺楼上还有早班人的家。试着在开船以前从田禾家去北岸。",
  "公共诊所与阅览室相邻，北部居民复诊时却需要跨河。",
  "早饭摊在门岗外，送餐、取件和晾晒共用同一片院落。",
  "前廊、充电车道与草坪占据街角，屋后的光伏和车库服务同一户人家。",
  "盆栽、玄关与售货机挤在电线杆旁的窄缝里。卧室沿进深展开。",
  "折顶与高窗下，花店和露台把家门口变成了路人的停留处。",
  "烟囱和凸窗维持连续的街墙，前院和不同颜色的门把每家分开。",
  "窄山墙朝向慢行道，背面紧靠护岸。从台阶去看渡船。",
  "楼下可穿行的柱廊是邻居的客厅，食阁和花房不怕阵雨。",
  "切角让出步行转角，外圈的百叶窗和内院的遮阴树各自缓和日晒。",
  "木板、屋面光伏、共耕畦和地库单车把日常出行与种植放在一起。",
];
const strolls = [
  ["九种门前", [14, 15, 16, 17, 18, 19, 20, 21, 22]],
  ["租屋到金融港", [10, 6, 7]],
  ["码头与庭院", [0, 8, 9, 19]],
  ["工厂再生", [11, 0, 2]],
  ["灯火与夜班", [1, 6, 12]],
  ["公共生活", [3, 4, 13]],
  ["高处与低处", [5, 1, 8, 9]],
];

function plan(g) {
  let size = 385,
    N = size * 361,
    prev = new Int32Array(N).fill(-1),
    todo = new Int32Array(N),
    head = 0,
    end = 1;
  let id = (x, z) => Math.round(x) + 192 + size * (Math.round(z) + 192),
    xx = (k) => (k % size) - 192,
    zz = (k) => Math.floor(k / size) - 192;
  let from = id(state.x, state.z),
    best = from,
    gap = Infinity;
  todo[0] = from;
  prev[from] = from;
  let meshGrid = walkGrid();
  while (head < end) {
    let t = todo[head++],
      x = xx(t),
      z = zz(t),
      d = hypot(g.x - x, g.z - z);
    if (d < gap) {
      best = t;
      gap = d;
      if (d < 0.81) break;
    }
    for (let a of [1, -1, size, -size]) {
      let j = t + a;
      if (prev[j] === -1 && !meshGrid[j]) {
        prev[j] = t;
        todo[end++] = j;
      }
    }
  }
  let route = [];
  while (best !== from) {
    route.push([xx(best), zz(best)]);
    best = prev[best];
  }
  return route.reverse();
}
let gridMemo;
function walkGrid() {
  if (gridMemo?.mask === state.mask) return gridMemo;
  let a = new Uint8Array(385 * 361);
  const paint = ([x, z, u, v], r = 0.36) => {
    for (let i = max(-192, Math.ceil(z - r)); i <= min(168, v + r); i++)
      a.fill(
        1,
        (i + 192) * 385 + 192 + max(-192, Math.ceil(x - r)),
        (i + 192) * 385 + 193 + min(192, Math.floor(u + r)),
      );
  };
  for (let t of walls) paint(t);
  for (let a of lifts)
    if (!a.i) paint([a.x - 1.4, a.z - 1.76, a.x + 1.4, a.z - 0.3]);
  for (let t of [
    [-192, -192, -192, 168],
    [192, -192, 192, 168],
    [-192, -192, 192, -192],
    [-192, 168, 192, 168],
    [147, -69.5, 181, -46.5],
    [-192, 68, -87.6, 98],
    [87.6, 68, 192, 98],
    [-76.4, 68, state.mask & 2 ? -11.8 : 76.4, 98],
  ])
    paint(t);
  if (state.mask & 2) paint([-8.2, 68, 76.4, 98]);
  if (!(state.mask & 1)) paint([-141.5, -39.21, -136.5, -38.79]);
  a.mask = state.mask;
  return (gridMemo = a);
}
function pin(name, x, z, follow = false) {
  if (state.upper) changeLevel(false, Math.sign(state.x) || 1);
  state.goal = { name, x, z };
  auto =
    follow &&
    !state.layer &&
    !state.inRoom &&
    !ride &&
    !aboard &&
    !slice &&
    !vista;
  routePath = auto ? plan(state.goal) : [];
  tell(auto ? "跟走中 · WASD 可接手" : "已标记 " + name);
}
// The atlas is north-positive. World actors, doors and waiting points already use z.
const atlasBoxes = A.places.flatMap((place, i) =>
  place.box.map(([a, b, c, d]) => ({ place, i, x: a, z: -d, w: c - a, h: d - b })));
const mapBase = '<rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/>' +
  '<path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>' +
  A.roads.map(([a, b, c, d]) => `<path stroke="#beb6a3" stroke-width="7" d="M${a} ${-b}L${c} ${-d}"/>`).join("");
function mapBlocks(tag) {
  return atlasBoxes.map(({ place: p, i, x, z, w, h }) => {
    const rect = `<rect x="${x}" y="${z}" width="${w}" height="${h}" rx="3" fill="#${p.color}" opacity="${tag && state.seen.includes(i) ? .89 : .56}"/>`;
    if (!tag) return rect;
    return `<g data-go="${tag(p.name, p.entry[0], -p.entry[1])}">${rect}<text x="${x + w/2}" y="${z + h/2 + 2}">${w < 25 ? p.id : p.name}</text></g>`;
  }).join("");
}
function mapStops(line, tag) {
  return line.stops.filter(([x,,name]) => name && abs(x) <= 192).map(([x,,name,z]) => {
    const go = tag ? `data-go="${line.layer ? tag("M1  潮门  Quay", 26.5, 32) : tag(station5(line,name,z), x,z)}"` : "";
    return `<circle ${go} cx="${x}" cy="${z}" r="${tag ? 2.8 : 5}" fill="white" stroke="#244e48" stroke-width="${tag ? 1 : 2}"/>`;
  }).join("");
}
function clearClosedGoal() {
  const g = state.goal;
  if (g && !(state.mask & 4) && homes.some(([name,x,z],i) =>
      suites[i]?.policyC && (g.name === name || (g.x === x && g.z === z)))) {
    state.goal = null;
    routePath = [];
    auto = false;
  }
}
clearClosedGoal();
const mini = $("minimap"), miniOpen = $("miniOpen"), miniToggle = $("miniToggle");
miniOpen.innerHTML = `<svg viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="miniBase">${mapBase}${mapBlocks()}</g>
  <g id="miniPolicy" stroke-linecap="round">
    <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
    <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
  </g>
  <g id="miniStops">${ways.map(l => mapStops(l)).join("")}</g>
  <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.8">
    ${homes.map(([,x,z],i) => `<circle data-home="${i}" cx="${x}" cy="${z}" r="4.4"/>`).join("")}
  </g>
  <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.8">
    ${npc.map(n => `<circle r="5"><title>${who(n.id)}</title></circle>`).join("")}
  </g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="3">
    <circle r="10" fill="none" stroke="#a33566" stroke-width="5"/>
    <path d="M0 -13L10 9L0 5L-10 9Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-27 -41Q0 -57 27 -41Z" fill="#d4432f" fill-opacity=".45" stroke="#fff4dc" stroke-width="2"/>
    <circle r="9" fill="#d4432f" stroke="#fff" stroke-width="4"/>
  </g>
</svg>`;
const miniDots = [...$("miniPeople").children];
let miniMask = -1;
function attr(node, key, value) {
  if (node.getAttribute(key) !== String(value)) node.setAttribute(key, value);
}
function updateMini() {
  const hide = state.inRoom || !!state.layer || vista || slice || hud.hidden || !!lens;
  if (mini.hidden !== hide) mini.hidden = hide;
  if (hide) return;
  if (miniOpen.hidden === state.miniMap) miniOpen.hidden = !state.miniMap;
  attr(miniToggle, "aria-expanded", state.miniMap);
  const label = state.miniMap ? "收起地图" : "小地图";
  if (miniToggle.textContent !== label) miniToggle.textContent = label;
  if (!state.miniMap) return;
  if (miniMask !== state.mask) {
    miniMask = state.mask;
    attr($("miniGate"), "stroke", miniMask & 1 ? "#268868" : "#aa4832");
    attr($("miniBridge"), "display", miniMask & 2 ? "inline" : "none");
    attr($("miniHomes").children[7], "display", miniMask & 4 ? "inline" : "none");
  }
  const pos = (x,z) => `translate(${x.toFixed(2)} ${z.toFixed(2)})`;
  for (const n of npc) {
    const { x, z } = n.o.position;
    attr(miniDots[n.id], "transform", pos(x,z));
  }
  const { x, z } = aboard || state;
  attr($("miniPlayer"), "transform", pos(x,z) + ` rotate(${-actualYaw * 180 / P})`);
  const g = state.goal, marker = $("miniGoal");
  attr(marker, "display", g ? "inline" : "none");
  if (!g) return;
  const edge = abs(g.x) > 192 || g.z < -192 || g.z > 168;
  attr(marker.firstElementChild, "display", edge ? "none" : "inline");
  attr(marker.lastElementChild, "display", edge ? "inline" : "none");
  const angle = atan2(g.x - x, z - g.z) * 180 / P;
  attr(marker, "transform", edge ? pos(clamp(g.x,-180,180),clamp(g.z,-180,156)) + ` rotate(${angle})` : pos(g.x,g.z));
}
for (const type of ["pointerdown","pointerup","click"])
  mini.addEventListener(type, e => e.stopPropagation());
mini.addEventListener("keydown", e => {
  if (e.code === "Space" || e.code === "Enter") e.stopPropagation();
});
miniOpen.onclick = guide;
miniToggle.onclick = () => {
  state.miniMap = !state.miniMap;
  updateMini();
  save();
};

function guide() {
  let x = aboard?.x ?? (state.inRoom ? homes[state.roomId][1] : state.x),
    z = aboard?.z ?? (state.inRoom ? homes[state.roomId][2] : state.z);
  let targets = [],
    g = state.goal;
  let tag = (name, x, z) => {
    targets.push([name, x, z]);
    return targets.length - 1;
  };
  let route = (name, x, z) =>
    '<button data-go="' + tag(name, x, z) + '">' + name + "</button>";
  let svg = '<svg viewBox="-196 -196 392 368" class="atlas">' + mapBase + mapBlocks(tag);
  for (let [j, l] of ways.entries()) {
    svg +=
      '<path fill="none" stroke="' +
      ["#228476", "#e78443", "#436284", "#913a66"][j] +
      '" stroke-width="2.3" d="' +
      ["M-148 0H170", "M174 40H23V44H174", "M19 70L42 96", "M-32 48H32"][j] +
      '"/>';
    svg += mapStops(l, tag);
  }
  let roomsUI = homes
    .map(([t, x, z], i) => {
      if (suites[i]?.policyC && !(state.mask & 4)) return "";
      svg +=
        '<circle data-go="' +
        tag(t, x, z) +
        '" cx="' +
        x +
        '" cy="' +
        z +
        '" r="2.3" fill="#ffce53" stroke="#61473c"/>';
      return route(t, x, z);
    })
    .join("");
  if (g)
    svg +=
      '<circle cx="' +
      g.x +
      '" cy="' +
      g.z +
      '" r="6" fill="none" stroke="#af3134" stroke-width="2"/>';
  svg +=
    '<circle cx="' +
    x +
    '" cy="' +
    z +
    '" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>';
  sheet(
    "人间烟火　" + state.seen.length + " / 23",
    "<p>" +
      zones[zone(x, z)] +
      "　·　红点是你，白点是车站，金点可入内。选地点后可跟走。" +
      (g ? "目标　" + g.name : "") +
      "</p>" +
      svg +
      "<details><summary>街坊小事 · " +
      Object.keys(state.visitedStalls).length +
      ' / 23</summary><div class="tiles">' +
      pockets.map(([u, v, n]) => route(n, u, v)).join("") +
      '</div></details><h3>高低街</h3><div class="tiles">' +
      route("晒蓝廊西阶", -13, -148) +
      route("晒蓝廊东梯", 4, -151) +
      route("旧轨高台", -160, -155) +
      "</div>" +
      '<h3>电车 · 巴士 · 渡船 · 地下</h3><div class="tiles">' +
      ways
        .map((l) =>
          l.layer
            ? ""
            : l.stops
                .filter((a) => a[2])
                .map((a) => route(station5(l,a[2],a[3]), a[0], a[3]))
                .join(""),
        )
        .join("") +
      lifts
        .filter((a) => !a.i)
        .map((a) => route(a.label, a.x, a.z))
        .join("") +
      '</div><h3>门牌和日常</h3><div class="tiles">' +
      roomsUI +
      route("井巷花床", -145, -49) +
      route("红邮筒", -141, -22) +
      route("柚子树", -145, -54) +
      route("街边花摊", 40, -10) +
      route("夜市", 125, -31) +

      route("摸摸柚皮", -147, -20) +
      route("坐在树下", 49, 26) +
      route("西埠 · 船工灶", -146, 38) +
      '</div><h3>散步签</h3><div class="tiles">' +
      strolls
        .map(([n], i) => '<button data-tour="' + i + '">' + n + "</button>")
        .join("") +
      '</div><h3>十户居民 · 此刻</h3><div class="tiles">' +
      npc
        .map((n) => route(who(n.id), n.o.position.x, n.o.position.z))
        .join("") +
      "</div>",
  );
  paper.scrollTop = 0;
  paper.querySelectorAll("[data-tour]").forEach(
    (el) =>
      (el.onclick = () => {
        let [name, ids] = strolls[+el.dataset.tour];
        panel(
          name,
          "按顺序选一站，或挑喜欢的地方开始。",
          ids.map((i) => {
            let t = A.places[i];
            return [
              (state.seen.includes(i) ? "✓ " : "") + t.name,
              () => pin(t.name, t.entry[0], -t.entry[1], true),
            ];
          }),
        );
      }),
  );
  paper.querySelectorAll("[data-go]").forEach(
    (el) =>
      (el.onclick = () => {
        let a = targets[+el.dataset.go];
        panel(
          a[0],
          explain5(...a) +
            "<p>直线 " +
            Math.round(hypot(a[1] - x, a[2] - z)) +
            " 米。地面步行可自动跟走，按方向键转动镜头。</p>",
          [
            ["标记方向", () => pin(...a)],
            ["跟走至附近", () => pin(...a, true)],
            ["街区档案", () => survey(zone(a[1], a[2]))],
          ],
        );
      }),
  );
}
function survey(i) {
  let p = A.places[i],
    r0 = p.routes[state.mask];
  const entries = [
    ["A 井巷开门", "深夜穿行缩短路程，也会带来噪声。"],
    ["B 白沙步桥", "穿越原本私用的岸线，改变两岸可达性。"],
    ["C 万语更新", "陆岚搬入市场旁，月支出增加 130 C。"],
  ];
  sheet(
    p.name + "  /  城市札记",
    "<p>" +
      stories[i] +
      "</p><p>虚构实验 · 原规划台账，年代 " +
      p.year +
      "。地块 " +
      p.land +
      " ㎡　楼面 " +
      p.gfa +
      " ㎡　覆盖 " +
      p.bcr +
      "%　容积率 " +
      p.far +
      "　住宅 " +
      p.units +
      "　岗位 " +
      (p.jobs ?? "未计") +
      "　距西埠装卸口（直线 m） " +
      p.truck +
      "</p><p>站口 " +
      r0.metro +
      " m　诊所 " +
      r0.clinic +
      " m　公园 " +
      r0.park +
      " m</p><h3>政策实验 · 可组合</h3>" +
      row(
        entries.map(([n], j) => (state.mask & (1 << j) ? "✓ " : "") + n),
        "policy",
      ) +
      "<p>" +
      entries.map(([, t]) => t).join(" ") +
      "</p><h3>十户月账 · C</h3><table><tr><th>户</th><th>㎡</th><th>收入</th><th>租金</th><th>结余</th><th>通勤 min</th></tr>" +
      residents
        .map((a) => {
          let v = a.versions[state.mask];
          return (
            "<tr>" +
            [a.name, v.area, a.wage, v.rent, v.balance, v.minutes]
              .map((x) => "<td>" + x + "</td>")
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      '</table><p>结余扣除租金、必要支出和交通。实验会按差额调整钱包，保留个人消费。</p><h3>1935 → 1985 → 2026</h3><p>水运和纺织催生工人街巷，北侧板楼和学校随人口增长。港口逐步转向商务，仓库和低租工位面临更新。X 查看地上地下剖面。</p><div class="tiles">' +
      A.places
        .map((a, i) => '<button data-place="' + i + '">' + a.name + "</button>")
        .join("") +
      "</div>",
  );
  buttons("policy", (j) => {
    if (
      aboard ||
      state.inRoom ||
      ride ||
      state.layer ||
      abs(state.z - 83) < 16 ||
      distance({ x: -139, z: -39 }) < 4
    )
      return panel("请先走到地面安全处", "过桥、乘车、入室和门下不能切换。");
    let old = state.mask;
    state.mask ^= 1 << j;
    clearClosedGoal();
    updateMini();
    residents.forEach(
      (a, k) =>
        (state.wallet[k] +=
          a.versions[state.mask].balance - a.versions[old].balance),
    );
    auto = false;
    dirty = true;
    save();
    survey(i);
  });
  paper
    .querySelectorAll("[data-place]")
    .forEach((a) => (a.onclick = () => survey(+a.dataset.place)));
  paper.scrollTop = 0;
}
