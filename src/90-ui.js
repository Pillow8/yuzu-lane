const cameras = ["斜俯跟随", "远焦俯视", "近身跟随", "第一人称"];
function clock() {
  let a = Math.floor(state.time * 60);
  return (
    "第" +
    state.day +
    "天  " +
    [Math.floor(a / 60), a % 60]
      .map((i) => String(i).padStart(2, "0"))
      .join(":")
  );
}
function canDecorate() {
  return state.inRoom && (state.roomId === 0 || (state.roomId !== 4 && occupiers5[state.roomId] === state.id));
}
function syncLock(button, label) {
  const pressed = String(state.camLock);
  if (button.getAttribute("aria-pressed") !== pressed)
    button.setAttribute("aria-pressed", pressed);
  const text = state.camLock ? "已锁定" : "锁视角";
  if (label.textContent !== text) label.textContent = text;
}
const shortcuts = [...$("dock").querySelectorAll("[data-shortcut]")];
function tapKey(code) {
  for (const type of ["keydown", "keyup"])
    window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true }));
}
for (const b of shortcuts) b.onclick = () => tapKey("Key" + b.dataset.shortcut);
function updateDock() {
  for (const b of shortcuts) {
    const k = b.dataset.shortcut;
    const show = aboard ? k === "V" || k === "E"
      : slice ? k === "P"
      : k === "I" ? canDecorate() : k === "R" ? state.inRoom : k !== "E";
    if (b.hidden === show) b.hidden = !show;
    if (k === "V") {
      const label = aboard ? "车窗" : "视角";
      if (b.firstElementChild.textContent !== label) b.firstElementChild.textContent = label;
    }
    if (k === "K") syncLock(b, b.firstElementChild);
  }
}
function redraw() {
  $("who").textContent =
    (state.inRoom
      ? homes[state.roomId][0]
      : state.inAqua
        ? "白沙海底世界"
        : state.inPark
          ? "湿地绿洲大公园"
          : slice
            ? "联合剖面"
            : state.layer
              ? floorNames[state.layer]
              : vista
                ? "全城总览"
                : zones[zone()]) +
    " · " +
    residents[state.id].name;
  $("clock").textContent =
    (state.weather === 1
      ? "☂"
      : state.time < 6 || state.time > 18
        ? "☾"
        : "☀") +
    "　" +
    clock();
  $("purse").innerHTML = "<i>C</i> " + state.wallet[state.id];
  $("energy").textContent = state.eco ? "节能 30" : "流畅 60";
  updateDock();
  syncTouch?.();
  updateMini();
  $("toast").hidden = elapsed > notice;
  let a = $("prompt");
  a.innerHTML = vista
    ? "<kbd>M</kbd>回到街上　·　拖动绕行"
    : options()
        .map((t) => "<kbd>" + t.k + "</kbd>" + t.name)
        .join("　");
  if (slice)
    a.innerHTML = "X  回到街道 · 路面 / 管线 / 站厅 −5.6 m / 站台 −11.15 m";
  if (!a.innerHTML && state.layer === 1)
    a.innerHTML = "M1 · 站厅中部下站台　两端北侧回地面";
  if (!a.innerHTML && state.layer === 2)
    a.innerHTML =
      state.x > 190
        ? "东郊折返站 · 中央黄线候车"
        : "中央黄线乘车 · 东侧电梯回站厅";
  if (state.layer === 0 && !a.innerHTML && state.goal && !state.inRoom) {
    let g = state.goal,
      ang = atan2(g.x - state.x, state.z - g.z) + actualYaw;
    a.innerHTML =
      '<span style="display:inline-block;transform:rotate(' +
      ang +
      'rad)">↑</span>　' +
      g.name +
      " · " +
      Math.round(distance(g)) +
      " m";
  }
  a.hidden = !a.innerHTML;
}
function reset() {
  const leavingRoom = state.inRoom;
  if (leavingRoom) captureCamera();
  leaveVehicle();
  seat = ride = false;
  until = 0;
  state.bike = null;
  state.roomId = 0;
  state.inRoom = false;
  state.inPark = false;
  state.inAqua = false;
  if (parkState) parkState.pig.followUntil = 0;
  if (leavingRoom) restoreCamera(false);
  state.facing = 2.66;
  slice = vista = auto = false;
  state.goal = null;
  state.upper = false;
  state.layer = 0;
  locate(-145, -20.99);
  space();
  save();
  tell("回到 16 号门前");
}
function exit() {
  paper.close();
  clearInput();
  save();
  redraw();
}
function sheet(t, html) {
  clearInput();
  save();
  paper.innerHTML =
    '<button id="done">回去　×</button><small class="kicker">柚灯里 Ⅴ · 人间烟火</small><h2>' +
    t +
    "</h2>" +
    html;
  if (!paper.open) paper.showModal();
  $("done").onclick = exit;
}
function row(labels, key, fn, i = -1) {
  return (
    '<div class="row">' +
    labels
      .map(
        (a, j) =>
          '<button class="' +
          (i === j ? "on" : "") +
          '" data-set="' +
          key +
          '" data-id="' +
          j +
          '">' +
          a +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
function buttons(key, fn) {
  paper
    .querySelectorAll('[data-set="' + key + '"]')
    .forEach((a) => (a.onclick = () => fn(Number(a.dataset.id))));
}
function clockMenu() {
  sheet(
    "这一刻的光",
    '<div class="lead">此刻是 <b>' +
      clock() +
      "</b>。轻轻拨动天色与微风，街巷灯火与小店营业都会随之流转。</div>" +
      "<h3>天光时刻</h3>" +
      row(
        ["清晨 06:30", "上午 09:20", "午后 14:00", "晚霞 17:55", "蓝夜 20:15"],
        "hr",
      ) +
      "<h3>四季流转（每七天自然换季）</h3>" +
      row(["盛夏", "春花", "秋色", "冬青", "随日历"], "season", null, state.holdSeason ? state.season : 4) +
      "<h3>天气与时光流速</h3>" +
      row(["晴朗", "小雨", "雨后", "多云", "薄雾"], "rain", null, state.weather) +
      '<div style="height:8px"></div>' +
      row(
        ["暂停时光", "常速漫步", "十倍流光", "六十倍快进"],
        "rate",
        null,
        [0, 1, 10, 60].indexOf(paused ? 0 : speed),
      ),
  );
  buttons("hr", (i) => {
    state.time = [6.5, 9.3334, 14, 17.917, 20.25][i];
    dirty = true;
    exit();
  });
  buttons("season", (i) => {
    state.holdSeason=i!==4;state.season=state.holdSeason?i:[0,2,3,1][Math.floor((state.day-1)/7)%4];
    dirty = true;
    exit();
  });
  buttons("rain", (i) => {
    state.weather = i;
    state.rain = i===1||i===2;
    exit();
  });
  buttons("rate", (i) => {
    paused = i === 0;
    speed = [1, 1, 10, 60][i];
    exit();
  });
}
function view(i) {
  invalidateCamera();
  state.mode = i;
  state.tilt = [0.55, 0.686, 0.39, 0.075][i];
  vista = false;
  tell(cameras[i]);
  exit();
}
function menu() {
  sheet(
    "歇一会儿",
    '<div class="key-grid">' +
      '<span class="key-item"><kbd>WASD</kbd> 漫步 / <kbd>Shift</kbd> 轻跑</span>' +
      '<span class="key-item"><kbd>E</kbd> 推门与互动</span>' +
      '<span class="key-item"><kbd>F</kbd> 借还单车</span>' +
      '<span class="key-item"><kbd>V</kbd> / <kbd>K</kbd> 视角与锁定</span>' +
      '<span class="key-item"><kbd>Y</kbd> 灯下议事</span>' +
      '<span class="key-item"><kbd>I</kbd> 布置小家</span>' +
      '</div>' +
      (aboard ? "" : "<h3>镜头与漫游体验</h3>" + row(cameras, "view", null, state.mode) + '<div class="row" style="margin-top:8px"><button id="lockCam" class="' + (state.camLock ? "on" : "") + '">' + (state.camLock ? "已锁俯仰(可左右转) · 解锁 (K)" : "锁定上下俯仰与视角 (K)") + '</button><button id="comfortBtn" class="' + (state.comfort ? "on" : "") + '">' + (state.comfort ? "防晕舒适模式：已开启" : "防晕舒适模式：关闭") + "</button></div>") +
      '<div class="row" style="margin-top:8px"><button id="curveBtn" aria-pressed="' + state.curveWorld +
      '" class="' + (state.curveWorld ? "on" : "") + '">滚筒地平线：' + (state.curveWorld ? "开" : "关") + "</button></div>" +
      "<h3>画面与流畅度</h3>" +
      row(["低", "中", "高"], "q", null, state.quality) +
      '<div style="height:8px"></div>' +
      row(["节能 30 FPS", "流畅 60 FPS"], "fps", null, state.eco ? 0 : 1) +
      '<h3>我的柚灯纪念册</h3>' +
      '<div class="meta-pills">' +
      '<span class="pill mint">🐾 陆地伙伴 ' + Object.values(state.fauna || {}).filter((n) => n > 0).length + ' / ' + faunaMeta.length + '</span>' +
      '<span class="pill mint">🐟 水族馆藏 ' + (state.aquarium || []).length + ' / 10</span>' +
      '<span class="pill warm">🪑 家具藏品 ' + (state.ownedFurn || []).length + ' / 16</span>' +
      '<span class="pill warm">🍊 小柚子精灵 ' + (state.sprites || []).length + ' / 12</span>' +
      '</div><div class="row"><button id="wardrobeBtn">👗 自由换装</button><button id="slots5">保存与回读</button><button id="nav">N 散步地图</button><button id="fauna">🐾 生物手账</button><button id="aquaBtn">🐟 水族图鉴</button><button id="audio">L 声音</button><button id="return">回家</button><button id="again">回到巷口</button><button id="research">U 街巷风物志</button></div><p class="sub-note">门廊带 ◆ 标记或走近城内建筑大门皆可按 <kbd>E</kbd> 推门进入；按 <kbd>X</kbd> 可看城市地上地下剖面。</p>',
  );
  if ($("wardrobeBtn")) $("wardrobeBtn").onclick = () => openWardrobe(false);
  $("slots5").onclick = slots5;
  $("nav").onclick = guide;
  $("fauna").onclick = faunaBook;
  if ($("aquaBtn")) $("aquaBtn").onclick = aquaBook;
  $("research").onclick = () => survey(zone());
  $("audio").onclick = audioMenu;
  $("return").onclick = () => {
    exit();
    reset();
    enter(true);
  };
  buttons("view", view);
  if ($("lockCam"))
    $("lockCam").onclick = () => {
      state.camLock = !state.camLock;
      tell(state.camLock ? "已锁定俯仰与场景视角 · 可自由左右转向" : "已解锁视角");
      save();
      redraw();
      menu();
    };
  if ($("comfortBtn"))
    $("comfortBtn").onclick = () => {
      state.comfort = !state.comfort;
      if (state.comfort && state.mode === 3) {
        state.mode = 0;
        state.tilt = 0.55;
      }
      invalidateCamera();
      tell(state.comfort ? "已开启防晕舒适模式（柔和转向 · 收窄视野 · 移动微暗角）" : "已关闭防晕舒适模式");
      save();
      redraw();
      menu();
    };
  $("curveBtn").onclick = () => {
    state.curveWorld = !state.curveWorld;
    save();
    redraw();
    menu();
  };
  buttons("q", (i) => {
    state.quality = i;
    resize();
    menu();
  });
  buttons("fps", (i) => {
    state.eco = !i;
    menu();
  });
  $("again").onclick = () => {
    vista = false;
    reset();
    exit();
  };
}
function journal() {
  diary();
}
function overview() {
  if (slice || state.layer) return tell("先回到地面");
  if (aboard) return tell("先下车再看地图");
  if (state.inRoom) return tell("先走出室内，再看全景");
  vista = !vista;
  invalidateCamera();
  dirty = true;
  redraw();
}
$("menu").onclick = menu;
$("book").onclick = () => journal();
$("purse").onclick = () => bag();
$("clock").onclick = clockMenu;
$("map").onclick = overview;
$("energy").onclick = () => {
  state.eco = !state.eco;
  save();
  redraw();
};
paper.addEventListener("cancel", (e) => {
  e.preventDefault();
  exit();
});
paper.addEventListener("click", (e) => {
  if (e.target === paper) exit();
});
if ($("hudRestore"))
  $("hudRestore").onclick = () => {
    hud.hidden = false;
    $("hudRestore").hidden = true;
    updateMini();
  };
addEventListener("keydown", (e) => {
  if (paper.open) {
    if (
      ["KeyY","KeyI","KeyU", "KeyJ", "KeyT", "KeyB", "KeyL", "KeyN", "KeyR"].includes(e.code)
    )
      exit();
    return;
  }
  if(e.repeat)return; if(e.code==="KeyI")return loft5(); if(e.code==="KeyY")return local5();
  if (e.code === "Escape") {
    e.preventDefault();
    if (slice) {
      invalidateCamera();
      slice = false;
      space();
    } else if (vista) overview();
    else menu();
    return;
  }
  if (e.code === "KeyU")
    return survey(
      state.inRoom
        ? zone(homes[state.roomId][1], homes[state.roomId][2])
        : zone((aboard || state).x, (aboard || state).z),
    );
  if (e.code === "KeyX" && !state.inRoom && !aboard && !vista) {
    slice = !slice;
    invalidateCamera();
    space();
    return;
  }
  if (e.code === "KeyH") {
    hud.hidden = !hud.hidden;
    if ($("hudRestore")) $("hudRestore").hidden = !hud.hidden;
    updateMini();
    return;
  }
  if (slice) {
    if (e.code === "KeyP") photoQueued = true;
    return;
  }
  if (e.code === "KeyK" && !aboard) {
    state.camLock = !state.camLock;
    tell(state.camLock ? "已锁定俯仰与场景视角 · 可自由左右转向" : "已解锁视角");
    save();
    redraw();
    return;
  }
  if (e.code === "KeyM") overview();
  if (e.code === "KeyT") clockMenu();
  if (e.code === "KeyJ") journal();
  if (aboard && e.code === "KeyV") {
    onboard = !onboard;
    vehicleCamera.yaw = onboard ? 2.03 : state.yaw;
    vehicleCamera.tilt = onboard ? 0.28 : 0.51;
    invalidateCamera();
    if (onboard) tell("车窗慢游模式 · 静静看沿途风景（H 净屏 · E 到站下车）");
  }
  if (!aboard && e.code === "KeyV") view((state.mode + 1) % 4);
  if (e.code === "KeyP" && vista) photoQueued = true;
  if (vista && e.code === "KeyN") guide();
  if (vista && e.code === "KeyB") bag();
  if (vista || paper.open) return;
  if (e.code === "KeyR" && state.inRoom) {
    if (seat) rise();
    houseMenu();
  }
  if (e.code === "KeyB") bag();
  if (e.code === "KeyG") {
    if (ride) fx("bell");
    else pose("wave", 2.35);
  }
  if (e.code === "KeyP") {
    photoQueued = true;
  }
  if (e.code === "KeyN") guide();
  if (e.code === "KeyL") audioMenu();
  if (!seat && !ride && e.code === "Space" && !jump) {
    vY = 3.84;
    e.preventDefault();
  }
  if (["KeyE", "KeyF", "KeyQ"].includes(e.code))
    options()
      .find((t) => t.k === e.code.slice(3))
      ?.fn();
  if (/^(Key[WASD]|ShiftLeft|ShiftRight|Arrow(Left|Right|Up|Down))$/.test(e.code)) held.add(e.code);
});
addEventListener("keyup", (e) => held.delete(e.code));
addEventListener("blur", () => {
  clearInput();
  save();
});
document.addEventListener("visibilitychange", clearInput);
addEventListener("pagehide", () => { clearInput(); save(); });
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId);
  document.activeElement?.blur();
};
pad.onpointermove = (e) => {
  if (!pad.hasPointerCapture(e.pointerId) || !e.buttons) return;
  if (vista) {
    state.orbit = (state.orbit ?? 0.434) - e.movementX * 0.007;
    return;
  }
  const camera = activeCamera(), first = camera.mode === 3 || onboard;
  const sens = state.comfort ? 0.6 : 1;
  const mx = state.comfort ? clamp(e.movementX, -42, 42) : e.movementX;
  const my = state.comfort ? clamp(e.movementY, -42, 42) : e.movementY;
  camera.yaw -= mx * 0.006 * sens;
  if (my && (!state.camLock || first)) camera.tilt = clamp(
    camera.tilt + my * (first ? 0.004 : -0.004) * sens,
    first ? -0.82 : 0.2,
    1.235,
  );
};
pad.onwheel = (e) => {
  const camera = activeCamera();
  camera.zoom = clamp(camera.zoom + e.deltaY * 0.015, 7.4, 23.8);
  e.preventDefault();
};
window.lane = {
  get state() {
    return {
      ...structuredClone(state),
      onboard,
      altitude: hero.position.y,
      audio: ac?.state,
      aboard: aboard?.code || false,
      loads,
      dropsLOD,
      near: stock.filter((b) => b.trim).length,
      stops: ways.map((l) => [l.code, l.index, l.wait, l.x, l.z]),
      auto,
      halt,
      trainX: tram.position.x,
      people: npc.map((n) => [n.id, n.o.position.x, n.o.position.z, n.mode]),
      actors5:Number(hero.visible)+(state.inRoom?Number(!!guest5?.visible)+socialProps.filter(a=>a.k===state.roomId).reduce((n,a)=>n+Number(a.host.visible)+Number(a.client.visible),0):walkers.filter(q=>q.visible).length+npc.filter(n=>n.o.visible).length),pass5,tiles5:[...tiles.values()].filter(a=>a.p.visible).length,steps: countFrames,
      ride,
      rideYaw,
      seat,
      vista,
      elapsed,
      tri: r.info.render.triangles,
      calls: r.info.render.calls,
      geometry: r.info.memory.geometries,
      textures: r.info.memory.textures,
      draw: [pad.width, pad.height],
      eye: cam.position.toArray(),
      look: look.toArray(),
      fov: cam.fov,
    };
  },
};
warmDoor();
requestAnimationFrame(play);
let photoQueued = false;
function savePhoto() {
  photoQueued = false;
  const placeName = state.inRoom
    ? homes[state.roomId][0]
    : zones[zone((aboard || state).x, (aboard || state).z)];
  const name = placeName + "-" + state.day + "-" + Date.now();
  // 拍立得暖白相纸相框 + 底部时间地点印记
  const frame = document.createElement("canvas");
  const bw = Math.round(pad.width * 0.042), bottomH = Math.round(pad.height * 0.13);
  frame.width = pad.width + bw * 2;
  frame.height = pad.height + bw + bottomH;
  const ctx = frame.getContext("2d");
  ctx.fillStyle = "#fffaf0";
  ctx.fillRect(0, 0, frame.width, frame.height);
  ctx.drawImage(pad, bw, bw);
  ctx.fillStyle = "rgba(255, 241, 210, 0.08)";
  ctx.fillRect(bw, bw, pad.width, pad.height);
  ctx.strokeStyle = "#eadbc0";
  ctx.lineWidth = Math.max(2, bw * 0.08);
  ctx.strokeRect(bw, bw, pad.width, pad.height);
  ctx.fillStyle = "#36564b";
  ctx.font = `600 ${Math.max(16, Math.round(bottomH * 0.34))}px "Songti SC", "PingFang SC", serif`;
  ctx.fillText(`柚灯里 · ${placeName}`, bw + 4, pad.height + bw + Math.round(bottomH * 0.62));
  ctx.fillStyle = "#8a6d4b";
  ctx.textAlign = "right";
  ctx.font = `500 ${Math.max(13, Math.round(bottomH * 0.26))}px system-ui, sans-serif`;
  ctx.fillText(clock(), frame.width - bw - 4, pad.height + bw + Math.round(bottomH * 0.62));
  frame.toBlob((b) => {
    if (!b) return tell("暂未能保存");
    let a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "柚灯里-拍立得-" + name + ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    state.photos.push(name);
    save();
    tell("拍立得照片已保存！");
  });
}
