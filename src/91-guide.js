const stories = [
  "长跨旧货仓与清晨的短驳车共享一片风口，早班的脚步声总比日出先到。",
  "六点的早茶香与夜班灯光在巷口撞个满怀；推开北边小门，后院就是一整条街的秘密花园。",
  "老铁轨旁留着旧织机、锯木香与陶窑余温，带一张自印明信片去版画室，说不定正好赶上征印。",
  "板楼间留出一片能接住夕阳与笑声的空场，晚饭后书桌轻轻一挪，便成了孩子的画台。",
  "一处共享院落把小学、民居和图书馆牵在一起；窗边翻书听风，唯独过河去看诊得绕一段水路。",
  "斜排塔楼替中央绿地让出了午后日光，玻璃大堂与街角咖啡馆把白昼织得明快而从容。",
  "南来北往的香料、热汤与各国招牌在灯棚下相遇；晚风起时，这里是整座城最暖的一盏烟火。",
  "天桥牵起两座高楼，楼下穿梭着早班与晴风；天际线的光每天清晨从这里滑向白沙河。",
  "码头边的工装按班次晾在风里，沿着河堤多走几步，便能听见隔壁水岸庭院的微澜。",
  "六方浅水池映着云影与垂柳；若南北两岸搭起轻巧步桥，河风就能把两边日常轻轻连上。",
  "阳台上晾着晴日的衣裳，隔水望着对岸写字楼的晚霞——住得近，也盼走得更近。",
  "旧修理铺与帆布行仍接手码头的活计，咸湿河风里夹着桐油香与敲打声，自有踏实的生活气。",
  "沿街小铺的二楼住着早起的人，第一班渡船鸣笛前，窗灯已经替白沙河点亮了一角。",
  "诊所与河湾阅览室比邻而居，树影落在窗台，把候诊的片刻也拉得温软安静。",
  "弄堂口总飘着热豆浆的雾气，取件、寒暄与晒太阳都在同一片暖融融的院落里发生。",
  "斜阳铺过前廊与草坪，屋后悄悄蓄着日光，留给一家人慢悠悠的午后与晚风。",
  "窄巷电线杆旁摆着细心照料的盆栽，门帘一挑，有限的进深里也能安放一整屋清净。",
  "折顶与高窗把天光引进来，花店与小露台让每个路过的人都不自觉放慢脚步。",
  "红砖烟囱与凸窗排成绵延的街墙，每一扇不同颜色的木门后，都藏着独一无二的日常。",
  "细长的山墙面向慢行道，背后就是白沙河水光；坐上石阶，正好数着渡船一班班靠岸。",
  "楼下四面通透的柱廊是邻里共同的客厅，哪怕突然落起阵雨，楼下的茶座和花房依然从容。",
  "切角街口替行人留出了转弯的余地，外墙百叶与内院树荫一明一暗，把烈日筛成碎金。",
  "原木立面、屋顶日光与楼下整排单车并肩而立，风吹过花床时，整片社区都带着青草香。",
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
    [-192, 68, -87.6, 98],
    [87.6, 68, 192, 98],
    [-76.4, 68, state.mask & 2 ? -11.8 : 76.4, 98],
  ])
    paint(t);
  if (state.mask & 4) paint([147, -69.5, 181, -46.5]);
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
const mini = $("minimap"),
  miniOpen = $("miniOpen"),
  miniToggle = $("miniToggle"),
  miniZoomBtn = $("miniZoom"),
  miniInfo = $("miniInfo");
const miniRoutesSvg = ways
  .map(
    (l, j) =>
      `<path fill="none" stroke="${["#228476", "#e78443", "#436284", "#913a66"][j]}" stroke-width="2.6" stroke-opacity=".75" stroke-dasharray="${j === 3 ? "5 3" : ""}" d="${["M-148 0H170", "M174 40H23V44H174", "M19 70L42 96", "M-32 48H32"][j]}"/>`,
  )
  .join("");
const miniLabelsSvg = atlasBoxes
  .map(({ place: p, x, z, w, h }) => {
    const short = p.name.length > 5 ? p.name.slice(0, 4) : p.name;
    return `<text class="mm-zone" x="${(x + w / 2).toFixed(1)}" y="${(z + h / 2 + 3).toFixed(1)}">${short}</text>`;
  })
  .join("") +
  '<text class="mm-river" x="-118" y="86">白沙河</text><text class="mm-river" x="118" y="86">白沙河</text>';
function homeCoord(keyword) {
  const h = homes.find(([name]) => name.includes(keyword));
  return h ? [h[1], h[2]] : null;
}
const miniLandmarks = [
  ["绿洲总站", 52, 35.4, "#2f8c56"],
  ["绿洲北站", 52, -9.8, "#2b7a4f"],
  ["绿洲西站", -140, -45, "#368c5d"],
  ["绿洲东站", 112, -45, "#368c5d"],
  ["16号", -145, -22, "#d85d3f"],
  ["夜市", ...(homeCoord("万语晚市") || [137, -26]), "#df8630"],
  ["旧书屋", ...(homeCoord("旧书屋") || [-130, -108]), "#8d5837"],
  ["图书馆", ...(homeCoord("图书馆") || [61, -118]), "#40718a"],
  ["诊所", ...(homeCoord("诊所") || [119, 149]), "#c64c5d"],
  ["版画室", ...(homeCoord("版画室") || [-139, -94]), "#7e5194"],
  ["咖啡", ...(homeCoord("南风咖啡") || [-130, -25]), "#2f7872"],
  ["M1地铁", 26.5, 32, "#913a66"],
  ["白沙渡", 19, 70, "#3a6ea5"],
  [fairWheel.name, fairWheel.gate.x, fairWheel.gate.z, "#d95c32"],
  ["海底世界", AQUA_X, AQUA_Z - 1, "#1e7fa3"],
  ["垂钓台", PIER_FISH_X, PIER_FISH_Z + 1.5, "#37729c"],
  ["家具行", FURN_SHOP_X, FURN_SHOP_Z, "#b9733a"],
  ["服装店", BOUTIQUE_X, BOUTIQUE_Z, "#c44d73"],
];
const miniLandmarksSvg = miniLandmarks
  .map(
    ([label, lx, lz, col]) => {
      const below = label === "垂钓台" || label === "服装店" || label === "绿洲总站";
      return `<g ${label === fairWheel.name ? 'id="miniFair"' : ""} transform="translate(${lx} ${lz})"><circle r="4.6" fill="${col}" stroke="#fff" stroke-width="1.6"/><text class="mm-lm" y="${below ? 11.5 : -7.5}">${label}</text></g>`;
    },
  )
  .join("");
const oasisMiniSvg = `
  <rect x="-124" y="-124" width="248" height="248" rx="14" fill="#88bc6e"/>
  <rect x="-106" y="-106" width="92" height="92" rx="10" fill="#98cc78" stroke="#62944b" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="-90" y="-88" width="32" height="36" rx="5" fill="#a8d585" stroke="#7d5c38" stroke-width="1.2"/>
  <rect x="-52" y="-96" width="32" height="28" rx="5" fill="#bfe29b" stroke="#ffffff" stroke-width="1.5"/>
  <rect x="-106" y="14" width="92" height="92" rx="10" fill="#c4d172" stroke="#859648" stroke-width="1.5"/>
  <rect x="-58" y="40" width="26" height="23" rx="5" fill="#d3d884" stroke="#8c673b" stroke-width="1.2"/>
  <rect x="-44" y="68" width="26" height="28" rx="5" fill="#d6dc88" stroke="#8c673b" stroke-width="1.2"/>
  <rect x="14" y="14" width="92" height="92" rx="10" fill="#7fc19c" stroke="#458a6d" stroke-width="1.5"/>
  <rect x="58" y="54" width="48" height="50" rx="10" fill="#d2e8f2" stroke="#5ba0bd" stroke-width="1.5"/>
  <rect x="14" y="-106" width="92" height="92" rx="10" fill="#6ca967" stroke="#447d43" stroke-width="1.5"/>
  <rect x="54" y="-100" width="50" height="54" rx="10" fill="#cc9758" opacity=".82"/>
  <circle cx="0" cy="0" r="55" fill="none" stroke="#ead9b8" stroke-width="5.5"/>
  <path d="M0 -114V114M-114 0H114" stroke="#ead9b8" stroke-width="7"/>
  <ellipse cx="0" cy="0" rx="36" ry="27" fill="#52b9c2" stroke="#d5c69c" stroke-width="3"/>
  <circle cx="-21" cy="16" r="4.2" fill="#8bc271"/><circle cx="-22" cy="-14" r="3.6" fill="#8bc271"/><circle cx="22" cy="-13" r="3.8" fill="#8bc271"/>
  <path d="M0 -31V31M-39 0H39" stroke="#c89460" stroke-width="5.5"/>
  <circle cx="0" cy="0" r="9.5" fill="#9bc97b" stroke="#c89460" stroke-width="2"/>
  <circle cx="44" cy="48" r="9" fill="#62c5be" stroke="#7d8a8c" stroke-width="2"/>
  <circle cx="68" cy="44" r="10" fill="#78d0d6"/>
  <circle cx="84" cy="80" r="13" fill="#469cc4"/>
  <text class="mm-zone" x="-74" y="-68">风车小猪</text>
  <text class="mm-zone" x="-36" y="-80">云朵羊圈</text>
  <text class="mm-zone" x="-76" y="-32">羊驼坡</text>
  <text class="mm-zone" x="-76" y="72">长颈鹿</text>
  <text class="mm-zone" x="-45" y="54">大象区</text>
  <text class="mm-zone" x="-31" y="84">斑马牧场</text>
  <text class="mm-zone" x="78" y="-72">秋枫鹿林</text>
  <text class="mm-zone" x="34" y="-44">青竹熊猫</text>
  <text class="mm-zone" x="48" y="34">温泉红树</text>
  <text class="mm-zone" x="82" y="84">极地冰洞</text>
  <text class="mm-river" x="0" y="3">白鹭湿地大湖</text>
  ${OASIS_GATES.map((g) => `<g transform="translate(${g.ox} ${g.oz})"><circle r="6" fill="#2d7a53" stroke="#fff" stroke-width="2"/><text class="mm-lm" y="${g.oz < 0 ? 14 : -9}">${g.shortLabel || g.name.slice(0, 4)}</text></g>`).join("")}
`;
const aquaMiniSvg = `
  <rect x="-72" y="-52" width="144" height="114" rx="12" fill="#0d263d"/>
  <rect x="-26" y="-42" width="52" height="25" rx="6" fill="#1e6e9c" stroke="#62d9f2" stroke-width="2"/>
  <rect x="-28" y="-15" width="56" height="30" rx="5" fill="#183854"/>
  <rect x="-58" y="-12" width="32" height="30" rx="6" fill="#2b1e54" stroke="#b596ff" stroke-width="1.6"/>
  <rect x="26" y="-12" width="32" height="30" rx="6" fill="#174969" stroke="#7be0ff" stroke-width="1.6"/>
  <rect x="42" y="-7" width="16" height="20" rx="4" fill="#3da5cf"/>
  <rect x="-5" y="13" width="10" height="25" fill="#277aa6" stroke="#62d9f2" stroke-width="1.5"/>
  <circle cx="0" cy="41" r="9" fill="#2889b8" stroke="#7ef2ff" stroke-width="2"/>
  <text class="mm-river" x="0" y="-28">🐋 40m 鲸鲨巨幕海池</text>
  <text class="mm-zone" x="0" y="0" style="fill:#dff8ff;stroke:#0d263d">鲸鲨全景大厅</text>
  <text class="mm-zone" x="-42" y="4" style="fill:#ffdff8;stroke:#2b1e54">水母万花筒</text>
  <text class="mm-zone" x="42" y="4" style="fill:#e8faff;stroke:#144969">极地白鲸池</text>
  <text class="mm-zone" x="0" y="27" style="fill:#dff8ff;stroke:#0d263d">360°隧道</text>
  <text class="mm-zone" x="0" y="43" style="fill:#fff6d4;stroke:#0d263d">河心圆厅</text>
  <circle cx="0" cy="12" r="4.5" fill="#f0a63a" stroke="#fff" stroke-width="1.5"/>
`;
miniOpen.innerHTML = `<svg id="miniSvg" viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="cityMini">
    <g id="miniBase">${mapBase}${mapBlocks()}<rect x="31" y="6.8" width="42" height="27.6" rx="4" fill="#90c772" stroke="#538d47" stroke-width="1.4"/><rect x="31" y="-29.5" width="42" height="19" rx="4" fill="#82bd6a" stroke="#457d42" stroke-width="1.4"/><text class="mm-zone" x="52" y="21">街心公园</text><text class="mm-zone" x="52" y="-18">北苑绿地</text></g>
    <g id="miniRoutes">${miniRoutesSvg}</g>
    <g id="miniPolicy" stroke-linecap="round">
      <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
      <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
    </g>
    <g id="miniStops">${ways.map(l => mapStops(l)).join("")}</g>
    <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.5">
      ${homes.map(([,x,z],i) => `<circle data-home="${i}" cx="${x}" cy="${z}" r="3.4"/>`).join("")}
    </g>
    <g id="miniLabels">${miniLabelsSvg}</g>
    <g id="miniLandmarks">${miniLandmarksSvg}</g>
    <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.6">
      ${npc.map(n => `<circle r="4.2"><title>${who(n.id)}</title></circle>`).join("")}
    </g>
  </g>
  <g id="oasisMini" display="none">${oasisMiniSvg}</g>
  <g id="aquaMini" display="none">${aquaMiniSvg}</g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="2.4">
    <circle r="8.5" fill="none" stroke="#a33566" stroke-width="4"/>
    <path d="M0 -11L8.5 7.5L0 4L-8.5 7.5Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-21 -32Q0 -44 21 -32Z" fill="#d4432f" fill-opacity=".42" stroke="#fff4dc" stroke-width="1.8"/>
    <circle r="6.8" fill="#d4432f" stroke="#fff" stroke-width="3"/>
  </g>
</svg>`;
const miniSvg = $("miniSvg");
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
  if (miniZoomBtn.hidden === state.miniMap) miniZoomBtn.hidden = !state.miniMap;
  if (miniInfo.hidden === state.miniMap) miniInfo.hidden = !state.miniMap;
  attr(miniToggle, "aria-expanded", state.miniMap);
  const label = state.miniMap ? "收起" : "小地图";
  if (miniToggle.textContent !== label) miniToggle.textContent = label;
  const zLabel = state.miniZoom ? "全城" : "放大";
  if (miniZoomBtn.textContent !== zLabel) miniZoomBtn.textContent = zLabel;
  miniOpen.classList.toggle("full", !state.miniZoom);
  if (!state.miniMap) return;
  const inPark = !!state.inPark, inAqua = !!state.inAqua;
  attr($("cityMini"), "display", !inPark && !inAqua ? "inline" : "none");
  attr($("oasisMini"), "display", inPark ? "inline" : "none");
  attr($("aquaMini"), "display", inAqua ? "inline" : "none");
  const pos = (x,z) => `translate(${x.toFixed(2)} ${z.toFixed(2)})`;
  if (!inPark && !inAqua) {
    if (miniMask !== state.mask) {
      miniMask = state.mask;
      attr($("miniGate"), "stroke", miniMask & 1 ? "#268868" : "#aa4832");
      attr($("miniBridge"), "display", miniMask & 2 ? "inline" : "none");
      attr($("miniHomes").children[7], "display", miniMask & 4 ? "inline" : "none");
    }
    for (const n of npc) {
      const { x, z } = n.o.position;
      attr(miniDots[n.id], "transform", pos(x,z));
    }
  }
  const { x, z } = aboard || state;
  let vx, vz, vw, vh;
  if (inAqua) {
    vx = -72; vz = -52; vw = 144; vh = 114;
    if (state.miniZoom) {
      const half = 42;
      vw = vh = half * 2;
      vx = clamp(x - half, -72, 72 - vw);
      vz = clamp(z - half, -52, 62 - vh);
    }
  } else if (inPark) {
    vx = -124; vz = -124; vw = 248; vh = 248;
    if (state.miniZoom) {
      const half = 66;
      vw = vh = half * 2;
      vx = clamp(x - half, -124, 124 - vw);
      vz = clamp(z - half, -124, 124 - vh);
    }
  } else {
    vx = -196; vz = -196; vw = 392; vh = 368;
    if (state.miniZoom) {
      const half = 76;
      vw = vh = half * 2;
      vx = clamp(x - half, -196, 196 - vw);
      vz = clamp(z - half, -196, 172 - vh);
    }
  }
  attr(miniSvg, "viewBox", `${vx.toFixed(1)} ${vz.toFixed(1)} ${vw} ${vh}`);
  attr($("miniPlayer"), "transform", pos(x,z) + ` rotate(${-actualYaw * 180 / P})`);
  const g = state.goal;
  let spotName;
  if (inAqua) {
    spotName = z > 33 ? "白沙河心 · 360°水底圆厅"
      : z > 13 ? "360° 透明海底玻璃隧道"
      : x < -25 ? "西翼 · 梦幻水母万花筒殿堂"
      : x > 25 ? "东翼 · 极地白鲸剧场池"
      : "鲸鲨 40m 全景巨幕大厅";
  } else if (inPark) {
    spotName = oasisLakeFactor(x, z) < 1.15 ? "白鹭湿地大湖"
      : x < -14 && z < -64 && x > -56 ? "西北 · 白栅栏云朵羊圈"
      : x < -10 && z < -10 ? "西北 · 阳光萌宠大牧场"
      : x < -14 && x > -47 && z > 65 ? "西南 · 斑马疏林牧场"
      : x < -10 && z > 10 ? "西南 · 热带疏林大草原"
      : x > 50 && z > 50 ? "东南 · 南极冰洞海湾"
      : x > 10 && z > 10 ? "东南 · 温泉溪谷与红树滩"
      : x > 50 && z < -40 ? "东北 · 秋枫梅花鹿林"
      : x > 10 && z < -10 ? "东北 · 翠竹熊猫谷"
      : "柚灯湿地绿洲 · 主环道";
  } else {
    const inSouth = x >= 29 && x <= 75 && z >= 5 && z <= 37;
    const inNorth = x >= 29 && x <= 75 && z >= -31 && z <= -9;
    const inAquaHall = x >= AQUA_X - 9.5 && x <= AQUA_X + 9.5 && z >= AQUA_Z - 5.5 && z <= AQUA_Z + 6.5;
    const inBoutique = x >= BOUTIQUE_X - 7 && x <= BOUTIQUE_X + 7 && z >= BOUTIQUE_Z - 4 && z <= BOUTIQUE_Z + 6;
    const inPier = x >= PIER_LANTERN_X - 4.5 && x <= PIER_FISH_X + 5.5 && z > 63.2 && z <= 70;
    const inFurn = x >= FURN_SHOP_X - 8 && x <= FURN_SHOP_X + 8 && z >= FURN_SHOP_Z - 5 && z <= FURN_SHOP_Z + 7.5;
    spotName = inSouth ? "中央街心公园 · 绿洲巴士总站" : inNorth ? "北苑街心绿地 · 绿洲北站" : inAquaHall ? "白沙海底世界入口" : inBoutique ? "织云服装穿搭工坊" : inPier ? "白沙垂钓与河灯台" : inFurn ? "拾木旧物家具行" : zones[zone(x, z)];
  }
  const infoText = spotName +
    (g ? ` → ${g.name} ${Math.round(hypot(g.x - x, g.z - z))}m` : "");
  if (miniInfo.textContent !== infoText) miniInfo.textContent = infoText;
  const marker = $("miniGoal");
  attr(marker, "display", g ? "inline" : "none");
  if (!g) return;
  const padIn = state.miniZoom ? 10 : 12;
  const minX = vx + padIn, maxX = vx + vw - padIn, minZ = vz + padIn, maxZ = vz + vh - padIn;
  const edge = g.x < minX || g.x > maxX || g.z < minZ || g.z > maxZ;
  attr(marker.firstElementChild, "display", edge ? "none" : "inline");
  attr(marker.lastElementChild, "display", edge ? "inline" : "none");
  const angle = atan2(g.x - x, z - g.z) * 180 / P;
  attr(marker, "transform", edge ? pos(clamp(g.x, minX, maxX), clamp(g.z, minZ, maxZ)) + ` rotate(${angle})` : pos(g.x, g.z));
}
for (const type of ["pointerdown","pointerup","click"])
  mini.addEventListener(type, e => e.stopPropagation());
mini.addEventListener("keydown", e => {
  if (e.code === "Space" || e.code === "Enter") e.stopPropagation();
});
$("miniFair").onclick = e => {
  e.stopPropagation();
  const { name, gate: { x, z } } = fairWheel;
  panel(name, "白沙滨水游园广场 · 摩天轮与旋转木马", [
    ["标记方向", () => pin(name, x, z)],
    ["跟走至附近", () => pin(name, x, z, true)],
  ]);
};
miniOpen.onclick = guide;
miniToggle.onclick = () => {
  state.miniMap = !state.miniMap;
  updateMini();
  save();
};
miniZoomBtn.onclick = () => {
  state.miniZoom = !state.miniZoom;
  updateMini();
  save();
};

function guide() {
  if (state.inAqua) {
    const { x, z } = state;
    const halls = [
      ["🐋 40m 鲸鲨全景巨幕大厅", 0, -9.2],
      ["🌊 360° 透明海底玻璃隧道", 0, 24],
      ["✨ 白沙河心 · 360°水底圆厅", 0, 40],
      ["🪼 西翼 · 梦幻水母万花筒殿堂", -35.5, 3],
      ["🐳 东翼 · 极地白鲸剧场池", 36, 3],
      ["🐠 活体捐赠珊瑚展廊", 0, 8],
    ];
    const svg = `<svg viewBox="-72 -52 144 114" class="atlas">${aquaMiniSvg}` +
      `<circle cx="${x}" cy="${z}" r="4.5" fill="#e44c37" stroke="#fff" stroke-width="1.8"/></svg>`;
    sheet(
      "🐋 白沙海底世界 · 140×96m 地下巨型海洋馆",
      `<p>潜行于白沙河底 14 米的梦幻深海世界：40 米鲸鲨巨幕、360° 河心玻璃隧道、水母万花筒与极地白鲸池。点击展厅可瞬间前往。</p>${svg}` +
      `<h3>🌊 五大海洋馆展厅</h3><div class="tiles">` +
      halls.map(([n], i) => `<button data-ahall="${i}">${n}</button>`).join("") +
      `<button id="openAqua">🐟 查看白沙水族图鉴</button>` +
      `<button id="leaveAquaNow">⬆️ 乘玻璃扶梯返回白沙河地面</button></div>`,
    );
    paper.scrollTop = 0;
    if ($("openAqua")) $("openAqua").onclick = aquaBook;
    if ($("leaveAquaNow")) $("leaveAquaNow").onclick = () => { exit(); exitAquariumWorld(); };
    paper.querySelectorAll("[data-ahall]").forEach((el) => (el.onclick = () => {
      const [n, ax, az] = halls[+el.dataset.ahall];
      state.x = ax; state.z = az; invalidateCamera(); exit(); tell("已前往 " + n); save();
    }));
    return;
  }
  if (state.inPark) {
    const { x, z } = state;
    const spots = [
      ["🌿 白鹭湿地湖心亭（锦鲤/白鹭）", 0, 0],
      ["🐘 踩踩背母子 · 大象榕荫保护区", -45, 54],
      ["🦒 高高家族 · 3.2m 长颈鹿天空栈道", -52, 71],
      ["🦓 斑斑斑马群 · 斑马疏林牧场", -31, 66],
      ["🐷 猪皮一家 · 风车红屋小猪院", -64, -54.5],
      ["🦙 毛球羊驼群 · 羊驼干草山坡", -70, -24],
      ["🐰 五只垂耳兔 · 霍比特三叶草兔丘", -46, -43],
      ["🐑 云朵绵羊群 · 白栅栏绵羊圈", -36, -66],
      ["🍊 柚墩墩四口 · 阶梯岩石温泉谷", 38, 44],
      ["🦩 七只火烈鸟 · 红树浅水泻湖", 60, 44],
      ["🇦🇺 平平安安 · 鹅卵石拱桥清溪", 46, 72.5],
      ["🐧 六只企鹅 · 南极冰洞海湾", 76, 76],
      ["🐼 团团圆圆 · 翠竹海熊猫谷", 34, -40],
      ["🍎 红豆栗子 · 树冠高木桥廊", 52, -40],
      ["🇲🇬 条条狐猴群 · 猴面包树阳光台", 38, -73],
      ["🦌 苔苔家族 · 三色秋枫鹿林", 72, -62],
      ["🇳🇿 两只奇异鸟 · 蕨类苔藓幽谷", 76, -24],
      ["🦉 咕咕 · 双层松木守望塔", 86, -31.5],
    ];
    const svg = `<svg viewBox="-124 -124 248 248" class="atlas">${oasisMiniSvg}` +
      (state.goal ? `<circle cx="${state.goal.x}" cy="${state.goal.z}" r="7" fill="none" stroke="#af3134" stroke-width="2.5"/>` : "") +
      `<circle cx="${x}" cy="${z}" r="5.5" fill="#e44c37" stroke="#fff" stroke-width="2"/></svg>`;
    sheet(
      "🌿 城郊 · 柚灯湿地绿洲生态半岛（57,600㎡）",
      `<p>位于柚灯里东海城郊的生态活态绿洲：16 处分区围栏/地形栖息地、20 个物种 54+ 位动物伙伴与 4 条城市观光接驳专线。点击任意展区可标记方向或乘园内观光车直达。</p>${svg}` +
      `<h3>🐾 16 处分区栖息地与 20 个物种</h3><div class="tiles">` +
      spots.map(([n], i) => `<button data-ospot="${i}">${n}</button>`).join("") +
      `<button id="openFauna">📖 打开《柚灯生物手账》</button></div>` +
      `<h3>🚌 四条返城观光接驳专线</h3><div class="tiles">` +
      OASIS_GATES.map((g) => `<button data-ogate="${g.id}">🚌 ${g.name} → 回${g.cityLabel}</button>`).join("") +
      `</div>`,
    );
    paper.scrollTop = 0;
    if ($("openFauna")) $("openFauna").onclick = faunaBook;
    paper.querySelectorAll("[data-ospot]").forEach((el) => (el.onclick = () => {
      const [n, sx, sz] = spots[+el.dataset.ospot];
      panel(n, `直线距离约 ${Math.round(hypot(sx - x, sz - z))} 米。`, [
        ["标记方向（跟随箭头散步）", () => { state.goal = { name: n, x: sx, z: sz }; exit(); tell("已标记 " + n); }],
        ["乘坐绿洲观光车直达附近", () => {
          const tx = clamp(sx, -108, 108), tz = clamp(sz, -108, 108);
          state.x = tx; state.z = tz;
          if (!oasisValid(state.x, state.z)) { state.x = 0; state.z = 0; }
          invalidateCamera(); exit(); tell("已抵达 " + n); save();
        }],
      ]);
    }));
    paper.querySelectorAll("[data-ogate]").forEach((el) => (el.onclick = () => { exit(); exitOasis(el.dataset.ogate); }));
    return;
  }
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
  // 城郊 5.7 万㎡ 湿地绿洲生态半岛按真实地理比例绘于东海湾外侧，并用绿色生态接驳线连回城内 4 座接驳站！
  const peninsulaSvg =
    '<g id="atlasOasisPeninsula" style="cursor:pointer">' +
    '<rect x="196" y="-192" width="146" height="360" rx="13" fill="#b7e2eb" opacity=".88"/>' +
    '<path d="M52 35.4 C132 35.4,174 34,218 28" fill="none" stroke="#2f8c56" stroke-width="3.2" stroke-dasharray="6 4"/>' +
    '<path d="M112 -45 C166 -45,186 -36,216 -32" fill="none" stroke="#2f8c56" stroke-width="2.4" stroke-dasharray="5 4" opacity=".85"/>' +
    '<rect x="214" y="-122" width="116" height="230" rx="22" fill="#89be6f" stroke="#3e7c4c" stroke-width="3"/>' +
    '<rect x="223" y="-110" width="44" height="58" rx="8" fill="#9ccf7a" opacity=".9"/>' +
    '<rect x="274" y="-110" width="46" height="58" rx="8" fill="#73b16d" opacity=".9"/>' +
    '<rect x="223" y="28" width="44" height="66" rx="8" fill="#c3d177" opacity=".92"/>' +
    '<rect x="274" y="28" width="46" height="66" rx="8" fill="#86c6b8" opacity=".92"/>' +
    '<ellipse cx="272" cy="-12" rx="24" ry="18" fill="#4fb9c4" stroke="#e4d6ab" stroke-width="2.5"/>' +
    '<text x="272" y="-148" style="fill:#1c5b43;font-size:10.5px;font-weight:800">🌿 城郊湿地绿洲半岛</text>' +
    '<text x="272" y="-134" style="fill:#2b6e52;font-size:7.6px;font-weight:700">57,600㎡ · 乘观光巴士直达</text>' +
    '<text x="245" y="-82" style="fill:#254d32;font-size:6.8px;font-weight:700">阳光牧场</text>' +
    '<text x="297" y="-82" style="fill:#204930;font-size:6.8px;font-weight:700">竹海鹿林</text>' +
    '<text x="272" y="-9" style="fill:#fffbe8;font-size:7px;font-weight:800">白鹭大湖</text>' +
    '<text x="245" y="64" style="fill:#3a4b1f;font-size:6.8px;font-weight:700">大象草原</text>' +
    '<text x="297" y="64" style="fill:#1d4e59;font-size:6.8px;font-weight:700">温泉企鹅</text>' +
    '<text x="272" y="124" style="fill:#185562;font-size:7.6px;font-weight:700">点此乘观光专线入园 →</text>' +
    "</g>";
  let svg = '<svg viewBox="-196 -196 544 368" class="atlas">' + mapBase + mapBlocks(tag) +
    '<rect x="31" y="6.8" width="42" height="27.6" rx="4" fill="#90c772" stroke="#538d47" stroke-width="1.4"/>' +
    '<rect x="31" y="-29.5" width="42" height="19" rx="4" fill="#82bd6a" stroke="#457d42" stroke-width="1.4"/>' +
    '<text x="52" y="21" style="fill:#2a5d36;font-size:6.5px;font-weight:700">街心公园</text>' +
    '<text x="52" y="-18" style="fill:#2a5d36;font-size:6.2px;font-weight:700">北苑绿地</text>' +
    '<text x="-118" y="86" style="fill:#185562;font-size:8px">白沙河</text><text x="118" y="86" style="fill:#185562;font-size:8px">白沙河</text>' +
    peninsulaSvg;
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
  // 同步小地图的全部彩色地标徽章到大地图（大地图与小地图信息完全一致，点击即可标点导航！）
  svg += miniLandmarks
    .map(([label, lx, lz, col]) => `<g data-go="${tag(label, lx, lz)}" transform="translate(${lx} ${lz})"><circle r="4.2" fill="${col}" stroke="#fff" stroke-width="1.5"/><text y="-6.8" style="font-size:6.8px;font-weight:800">${label}</text></g>`)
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
      '<h3>🚌 城郊 57,600㎡ 湿地绿洲半岛 · 观光接驳专线</h3><div class="tiles">' +
      route("🚌 绿洲巴士总站（中央街心公园）", 52, 35.4) +
      route("🚌 北环接驳站（北苑街心绿地）", 52, -9.8) +
      route("🚌 社区微巴站（井巷 16 号北园）", -140, -45) +
      route("🚌 东海快线站（万语街夜市北口）", 112, -45) +
      '<button id="enterOasisNow">🚌 立即乘观光巴士前往城郊湿地绿洲半岛</button>' +
      '<button id="openFauna">📖 打开全部 21 种生物手账</button>' +
      "</div>" +
      '<h3>🏛 亲水海底世界 · 垂钓河灯 · 家具与穿搭</h3><div class="tiles">' +
      '<button id="enterAquaNow">🐋 潜入地下巨型「白沙海底世界」</button>' +
      '<button id="openWardrobeNow">👗 打开自由穿搭 / 织云服装工坊</button>' +
      route("🏛 白沙海底世界地面入口", AQUA_X + 2.8, AQUA_Z + 3.2) +
      route("👗 织云穿搭工坊（服装店）", BOUTIQUE_X, BOUTIQUE_Z + 3.8) +
      route("🎡 柚灯摩天轮 · 白沙滨水游园广场", fairWheel.gate.x, fairWheel.gate.z) +
      route("🎣 白沙亲水垂钓栈桥", PIER_FISH_X, PIER_FISH_Z) +
      route("🏮 放柚子河灯木台", PIER_LANTERN_X, PIER_LANTERN_Z) +
      route("🪑 拾木旧物家具行（16 款家具）", FURN_SHOP_X, FURN_SHOP_Z + 4.6) +
      '<button id="openAqua">🐟 查看白沙水族图鉴</button>' +
      "</div>" +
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
      route("坐在树下", 58.5, 35.8) +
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
  if ($("openFauna")) $("openFauna").onclick = faunaBook;
  if ($("openAqua")) $("openAqua").onclick = aquaBook;
  if ($("enterOasisNow")) $("enterOasisNow").onclick = () => { exit(); enterOasis("south"); };
  if ($("atlasOasisPeninsula")) $("atlasOasisPeninsula").onclick = () => { exit(); enterOasis("south"); };
  if ($("enterAquaNow")) $("enterAquaNow").onclick = () => { exit(); enterAquariumWorld(); };
  if ($("openWardrobeNow")) $("openWardrobeNow").onclick = () => openWardrobe(false);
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
    ["A 井巷夜灯门", "夜归的人少绕半条街，巷子里多了一缕温柔的晚风。"],
    ["B 白沙水岸步桥", "把南北两岸的夕阳连在一起，过河散步不必再绕远路。"],
    ["C 万语市集新居", "让陆岚住回热气腾腾的摊位旁，早晚少赶一程渡船。"],
  ];
  sheet(
    p.name + " · 风物志",
    '<div class="lead">' +
      stories[i] +
      '</div><div class="meta-pills">' +
      `<span class="pill warm">始建 ${p.year} 年</span>` +
      (p.units ? `<span class="pill">约 ${p.units} 户人家</span>` : `<span class="pill">公共与商贸街区</span>`) +
      `<span class="pill mint">近地铁 ${Math.round(r0.metro)}m</span>` +
      `<span class="pill mint">近公园 ${Math.round(r0.park)}m</span>` +
      '</div><h3>城市微光心愿 · 轻点改变街巷</h3>' +
      row(
        entries.map(([n], j) => (state.mask & (1 << j) ? "✓ " : "") + n),
        "policy",
      ) +
      '<div class="note-card">' +
      entries
        .map(
          ([n, t], j) =>
            `<div class="note-row"><b>${n.slice(2)}</b><span>${t}${state.mask & (1 << j) ? "（已点亮）" : ""}</span></div>`,
        )
        .join("") +
      '</div><h3>十户街坊 · 烟火近况</h3><div class="ledger-grid">' +
      residents
        .map((a) => {
          let v = a.versions[state.mask];
          return (
            '<div class="ledger-card"><div class="l-top">' +
            `<span class="l-name">${a.name}</span><span class="l-tag">${a.job}</span>` +
            `</div><div class="l-sub">余钱 ${Math.round(v.balance)} C · 通勤约 ${Math.max(1, Math.round(v.minutes))} 分钟</div></div>`
          );
        })
        .join("") +
      '</div><p class="sub-note">从旧水运与老纺织巷，到白沙河畔的电车与灯火。按 <kbd>X</kbd> 可漫览地上地下的城市剖面。</p><h3>换一片街区看看</h3><div class="tiles">' +
      A.places
        .map((a, idx) => '<button data-place="' + idx + '">' + a.name + "</button>")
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
  if ($("openFauna")) $("openFauna").onclick = faunaBook;
  if ($("openAqua")) $("openAqua").onclick = aquaBook;
  if ($("enterOasisNow")) $("enterOasisNow").onclick = () => { exit(); enterOasis("south"); };
  if ($("atlasOasisPeninsula")) $("atlasOasisPeninsula").onclick = () => { exit(); enterOasis("south"); };
  if ($("enterAquaNow")) $("enterAquaNow").onclick = () => { exit(); enterAquariumWorld(); };
  if ($("openWardrobeNow")) $("openWardrobeNow").onclick = () => openWardrobe(false);
}
