// Run after all three build commands. Test hooks live only in a temporary test page.
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");
const esbuild = require("esbuild");
const read = (f) => fs.readFileSync(f, "utf8");
const source = fs
  .readdirSync("src")
  .filter((f) => f.endsWith(".js"))
  .sort()
  .map((f) => read("src/" + f))
  .join("");
if (fs.existsSync("logs/scene.js")) assert.equal(read("logs/scene.js"), source);
const play = read("Play.html"),
  online = read("online/index.html");
assert(play.includes(read("dist/lane.js")));
assert(online.includes(read("online/touch.css")) && online.includes("viewport-fit=cover"));
assert(!online.includes(read("dist/lane.js")));
execFileSync(process.execPath, ["tools/online.cjs", "--check"]);
execFileSync("python3", [
  "-c",
  `from zipfile import ZipFile
with ZipFile('Yuzu-Lane-V-Windows.zip') as z:
    assert z.testzip() is None
    assert z.read('Yuzu-Lane-V/Play.html') == open('Play.html','rb').read()`,
]);
console.log("PASS build, archive and standalone HTML");

// Run synchronously between rendered frames so vehicles and neighbours cannot drift mid-assertion.
function inspectWorld() {
  const check = (v, message) => {
    if (!v) throw Error(message);
  };
  const camera = (s = state) => JSON.stringify([s.mode, s.yaw, s.tilt, s.zoom]);
  const memories = () => JSON.stringify([state.camOutdoor, state.camIndoor]);
  const keypress = (k) => tapKey("Key" + k);
  const codes = () =>
    options()
      .map((a) => a.k)
      .join("");
  const atPoint = (x, z, layer = 0) => {
    Object.assign(state, { x, z, layer, inRoom: false, upper: false });
    space();
    invalidateCamera();
  };
  const dock = (k) => document.querySelector('[data-shortcut="' + k + '"]');
  const lock = dock("K");
  check(!$("keys") && dock("N") && lock && !state.camLock, "initial dock");
  for (let i = 0; i < 4; i++) {
    state.camIndoor = null;
    view(i);
    state.yaw = 0.7 + i;
    state.zoom = 11 + i;
    const outside = camera();
    enter(true);
    check(camera() === outside && (i !== 3 || state.tilt === 0.075), "first entry " + i);
    view((i + 1) % 4);
    state.yaw = -0.4 - i;
    state.zoom = 16 + i;
    const inside = camera();
    frame(0.016);
    check(camera() === inside, "render-only tilt");
    enter(false);
    check(camera() === outside, "outdoor " + i);
    enter(true);
    check(camera() === inside, "indoor " + i);
    enter(false);
    const saved = memories();
    lock.click();
    check(state.camLock && lock.getAttribute("aria-pressed") === "true", "dock lock");
    enter(true);
    enter(true, 1);
    enter(false);
    reset();
    check(camera() === outside && memories() === saved, "locked transition " + i);
    keypress("V");
    const changed = camera();
    enter(true);
    enter(false);
    check(camera() === changed && memories() === saved && state.mode === (i + 1) % 4, "locked V");
    keypress("K");
  }
  check(lock === dock("K"), "dock identity");
  enter(true, 0);
  redraw();
  check(!dock("I").hidden && !dock("R").hidden, "owner");
  choose(2);
  redraw();
  check(!dock("I").hidden, "shared room 0");
  enter(true, 1);
  redraw();
  check(dock("I").hidden, "guest");
  choose(9);
  redraw();
  check(!dock("I").hidden, "host");
  choose(1);
  enter(true, 4);
  redraw();
  check(dock("I").hidden, "store");
  enter(false);
  view(2);
  keypress("K");
  const locked = camera();
  atPoint(-113, -126.67);
  keypress("E");
  check(seat, "sit");
  keypress("E");
  choose(2);
  choose(1);
  check(!seat && camera() === locked, "stand/switch");
  for (const [x, z] of [
    [-148, 3.4],
    [-148, 5],
    [40, 98.5],
  ]) {
    atPoint(x, z);
    check(
      options()[0].kind === "station" && /^EQ?F$/.test(codes()),
      "platform " + x + "," + z + " " + codes(),
    );
  }
  const person = npc[0].o,
    old = person.position.clone();
  atPoint(-148, 3.4);
  person.visible = true;
  person.position.set(-148, 0, 3.4);
  check(codes() === "EQF" && options()[1].name.includes(who(0)), "NPC allocation");
  person.position.copy(old);
  atPoint(-54, 33, 3);
  mount();
  check(!ride && !codes().includes("F"), "garage layer");
  atPoint(-148, 5);
  keypress("F");
  check(ride, "borrow");
  for (const k of ["KeyA", "KeyD"]) {
    const angle = rideYaw;
    held.add(k);
    step(0.08);
    held.clear();
    check((rideYaw - angle) * (k === "KeyA" ? 1 : -1) > 0.1 && camera() === locked, "bike " + k);
  }
  held.add("KeyA");
  step(0.08);
  held.clear();
  const heading = rideYaw;
  keypress("F");
  check(!ride && state.facing === heading + P && camera() === locked, "parking heading");
  view(3);
  enter(true);
  check(state.tilt === 0.075, "locked first");
  const originalYaw = state.yaw;
  held.add("ArrowLeft");
  step(0.08);
  clearInput();
  check(state.yaw > originalYaw && state.mode === 3, "first person control");
  enter(false);
  const before = camera(),
    saved = memories();
  for (const l of ways) {
    const [x, z, , waitZ] = l.stops[0];
    atPoint(x, waitZ, l.layer);
    Object.assign(l, { x, z, wait: 5, index: 0, open: true });
    keypress("E");
    redraw();
    check(aboard === l && !!vehicleCamera && !dock("E").hidden && dock("K").hidden, l.code + " board");
    keypress("V");
    vehicleCamera.yaw += 0.41;
    vehicleCamera.zoom += 2;
    frame(0.02);
    save();
    check(
      onboard && !framing && camera(JSON.parse(localStorage.getItem(key))) === before,
      l.code + " cabin save",
    );
    if (!l.layer) {
      l.x += 1;
      updateMini();
      check(
        $("miniPlayer")
          .getAttribute("transform")
          .startsWith("translate(" + l.x.toFixed(2) + " "),
        "moving marker",
      );
      l.x = x;
    }
    keypress("V");
    keypress("E");
    check(
      !aboard && !vehicleCamera && !onboard && camera() === before && saved === memories(),
      l.code + " exit",
    );
  }
  atPoint(-148, 3.4);
  keypress("E");
  keypress("V");
  reset();
  check(!vehicleCamera && !onboard && camera() === before, "vehicle reset");
  keypress("K");
  view(0);
  const unlocked = camera(),
    outdoorMemory = memories();
  atPoint(-148, 3.4);
  keypress("E");
  keypress("V");
  reset();
  check(camera() === unlocked && !vehicleCamera && memories() === outdoorMemory, "unlocked reset");
  check(
    $("miniPeople").children.length === 10 && $("miniStops").querySelector('[cx="-148"][cy="3.4"]'),
    "static layers",
  );
  const dots = [...$("miniPeople").children];
  for (const mask of [0, 1, 3, 2, 6, 7, 5, 4, 0]) {
    if (mask !== state.mask) {
      survey(0);
      paper.querySelector('[data-set="policy"][data-id="' + Math.log2(mask ^ state.mask) + '"]').click();
      exit();
    }
    updateMini();
    check(
      state.mask === mask &&
        ($("miniGate").getAttribute("stroke") === "#268868") === !!(mask & 1) &&
        ($("miniBridge").getAttribute("display") !== "none") === !!(mask & 2) &&
        ($("miniHomes").children[7].getAttribute("display") !== "none") === !!(mask & 4),
      "mask " + mask,
    );
    if (mask === 4) pin(...homes[7].slice(0, 3));
  }
  check(!state.goal && dots.every((d, i) => d === $("miniPeople").children[i]), "closed goal, stable NPCs");
  pin("远方", 230, 45);
  updateMini();
  check($("miniGoal").lastElementChild.getAttribute("display") === "inline", "edge arrow");
  state.goal = null;
  const watch = new MutationObserver(() => {});
  for (const toggle of [
    () => keypress("H"),
    () => overview(),
    () => keypress("X"),
    () => enter(!state.inRoom),
    () => atPoint(-54, 33, state.layer ? 0 : 3),
  ]) {
    toggle();
    updateMini();
    check(mini.hidden, "hidden map");
    watch.observe(mini, { subtree: true, attributes: true, childList: true });
    updateMini();
    updateMini();
    check(!watch.takeRecords().length, "hidden writes");
    watch.disconnect();
    toggle();
    updateMini();
  }
  reset();
  const legacy = JSON.parse(localStorage.getItem(key));
  for (const k of ["camIndoor", "camOutdoor", "camLock", "miniMap"]) delete legacy[k];
  const restored = readSave(JSON.stringify(legacy));
  check(!restored.camLock && restored.miniMap && restored.id === legacy.id, "legacy defaults");
  const bad = {
    ...legacy,
    camLock: 1,
    miniMap: "yes",
    camIndoor: { mode: 9, yaw: "2", tilt: 0.31, zoom: 0 },
    camOutdoor: { mode: 3, tilt: null, yaw: 0.2, zoom: 12 },
  };
  const clean = readSave(JSON.stringify(bad));
  check(
    !clean.camLock &&
      clean.miniMap &&
      clean.camIndoor.tilt === 0.31 &&
      clean.camIndoor.yaw === legacy.yaw &&
      clean.camIndoor.zoom === legacy.zoom &&
      clean.camIndoor.mode === legacy.mode &&
      clean.camOutdoor.mode === 3 &&
      clean.camOutdoor.tilt === legacy.tilt,
    "camera fields",
  );
  localStorage.setItem(key + ".2", JSON.stringify(legacy));
  for (const corrupt of [
    "{",
    JSON.stringify({ ...legacy, wallet: [] }),
    JSON.stringify({ ...legacy, flat5: { 0: {} } }),
  ]) {
    localStorage.setItem(key + ".1", corrupt);
    slots5();
    check(
      paper.textContent.includes("第 1 槽") &&
        paper.textContent.includes("读取 2") &&
        !paper.textContent.includes("读取 1"),
      "isolated slots",
    );
    exit();
  }
  const initial = JSON.parse(localStorage.getItem(key));
  slots5();
  [...paper.querySelectorAll("button")].find((b) => b.textContent.includes("读取 2")).click();
  localStorage.setItem(key + ".2", "{}");
  paper.querySelector("[data-option]").click();
  check(
    !loading5 && camera(JSON.parse(localStorage.getItem(key))) === camera(initial),
    "slot replaced before confirm",
  );

  // Check the rendered orbit, including the short arc and asymmetric wall response.
  atPoint(-148, 5);
  Object.assign(state, { mode: 0, zoom: 20, yaw: P - 0.02, tilt: 0.55 });
  frame(0);
  state.yaw = -P + 0.02;
  frame(0.016);
  check(abs(actualYaw) > 3 && abs(sin(actualYaw) - sin(state.yaw)) > 0.001, "short arc");
  const wall = front.get("lane");
  Object.assign(state, { x: wall.dx, z: wall.dz, yaw: wall.rot + P });
  frame(0.016);
  const shortened = framing.d;
  check(shortened < 12 && state.zoom === 20, "immediate wall");
  Object.assign(state, { x: -148, z: 5, yaw: 0 });
  frame(0.08);
  check(framing.d < 20 && framing.d > shortened, "gradual recovery " + shortened + " " + framing.d);
  view(3);
  frame(0.01);
  check(!framing && actualYaw === state.yaw, "first person damping");
  view(0);
  frame(0.01);
  setLens({ eye: [12, 13, 14], look: [0, 1, 0], fov: 43 });
  frame(0.01);
  check(!framing && cam.position.x === 12 && cam.fov === 43, "photo");
  setLens(null);
  frame(0.01);
  check(framing.x === state.x, "photo exit");
  for (const k of ["M", "X"]) {
    keypress(k);
    frame(0.01);
    check(!framing, "special camera " + k);
    keypress(k);
    check(!framing, "scene invalidation " + k);
  }
  changeLevel(true, 1);
  check(!framing, "upper");
  changeLevel(false, 1);
  atPoint(-51, 32);
  frame(0.01);
  keypress("E");
  check(state.layer === 3 && !framing, "lift");
  reset();
  frame(0.016);
  warmDoor();
  check(!framing, "warmDoor");
  frame(0.016);
  check(framing.x === state.x, "warm first frame");
  redraw();
  return "PASS cameras, bike, EQF, 4 lines, 8 masks, saves, occlusion and smoothing";
}

const hooks = `
window.inspectWorld = ${inspectWorld.toString()};
window.probe = {
  joy, clearInput, step, held, view, updateMini, redraw,
  prepare() {
    Object.assign(state,{x:-148,z:5,yaw:0,tilt:.55,mode:0,camLock:false});
    auto=false; clearInput(); redraw();
  },
  follow(){auto=true;routePath=[[-148,55]]},
  toast(){tell("井巷 · 小地图与提示位置检查",60)},
  move() {
    const start=[state.x,state.z]; step(.04);
    return [state.x-start[0],start[1]-state.z];
  },
  rideTest() {
    clearInput(); mount(); pace=2;
    joy.x=.7; joy.y=.03; joy.active=true;
    step(.05);
    const ok=ride && pace<2 && rideYaw!==0;
    mount(); return ok;
  }
};`;
function testPage(dir, mobile) {
  const touch = mobile ? "const touchLane=true;\n" : "";
  const contents =
    touch +
    (mobile ? source.replace("quality: 1,", "quality: 0,") : source) +
    "\n" +
    (mobile ? read("online/touch.js") : "") +
    "\n" +
    hooks;
  const js = esbuild.buildSync({
    stdin: { contents, resolveDir: path.resolve("src") },
    bundle: true,
    write: false,
    minify: true,
  }).outputFiles[0].text;
  const file = path.join(dir, mobile ? "mobile.html" : "desktop.html");
  const html = play
    .replace(read("dist/lane.js"), () => js)
    .replace("</style>", () => (mobile ? read("online/touch.css") : "") + "</style>");
  fs.writeFileSync(file, html);
  return pathToFileURL(file).href;
}
async function desktop(p) {
  console.log(await p.evaluate(() => inspectWorld()));
  await p.evaluate(() => {
    window.canvasHits = 0;
    document.querySelector("#stage").addEventListener("pointerdown", () => canvasHits++);
  });
  await p.click("#miniToggle");
  assert(!(await p.isVisible("#miniOpen")) && !(await p.isVisible("dialog")));
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem("Cozy.World.5")).miniMap), false);
  assert.equal(
    await p.evaluate(() => {
      const observer = new MutationObserver(() => {});
      observer.observe(document.getElementById("minimap"), {
        subtree: true,
        childList: true,
        attributes: true,
      });
      probe.updateMini();
      probe.updateMini();
      const changes = observer.takeRecords().length;
      observer.disconnect();
      return changes;
    }),
    0,
  );
  await p.click("#miniToggle");
  await p.click("#miniOpen");
  assert(await p.isVisible("dialog"));
  await p.click("#done");
  await p.keyboard.press("h");
  assert(!(await p.isVisible("#minimap")) && !(await p.isVisible("#dock")));
  await p.keyboard.press("h");
  assert.equal(await p.evaluate(() => canvasHits), 0);
  await p.keyboard.press("k");
  const drag = async (dx = 130, dy = 0) => {
    const a = await p.evaluate(() => [lane.state.yaw, lane.state.tilt]);
    await p.mouse.move(610, 360);
    await p.mouse.down();
    await p.mouse.move(610 + dx, 360 + dy, { steps: 4 });
    await p.mouse.up();
    const b = await p.evaluate(() => [lane.state.yaw, lane.state.tilt]);
    return { dyaw: Math.abs(b[0] - a[0]), dtilt: Math.abs(b[1] - a[1]) };
  };
  // 锁视角时：允许左右自由摇头转向，锁定上下俯仰不晃动
  const locked = await drag(130, 90);
  assert(locked.dyaw > 0.05 && locked.dtilt === 0);
  const zoomBefore = await p.evaluate(() => lane.state.zoom);
  await p.mouse.wheel(0, 100);
  await p.waitForFunction((n) => lane.state.zoom > n, zoomBefore);
  await p.evaluate(() => probe.view(3));
  assert((await drag(130, 60)).dtilt > 0.05);
  console.log("PASS lock drag, first-person look, minimap clicks, H");
}
function layout() {
  const box = (sel) => document.querySelector(sel).getBoundingClientRect();
  const targets = [
    "#book",
    "#clock",
    "#purse",
    "#menu",
    "#minimap",
    "#toast",
    "#actions",
    "#thumb",
    "#stick",
  ];
  for (const [i, sel] of targets.entries()) {
    const a = box(sel);
    if (
      !a.width ||
      !a.height ||
      a.left < 0 ||
      a.right > innerWidth + 0.1 ||
      a.top < 0 ||
      a.bottom > innerHeight + 0.1
    )
      throw Error("offscreen " + sel + " " + JSON.stringify(a));
    for (const other of targets.slice(0, i)) {
      const b = box(other);
      if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
        throw Error("overlap " + sel + " " + other);
    }
  }
  if (innerWidth === 844 && document.elementFromPoint(510, 165).id !== "stage") throw Error("touch origin");
  if (box("#actions").left < innerWidth / 2) throw Error("action alignment");
}
async function mobile(p) {
  assert.equal(await p.evaluate(() => lane.state.miniMap), false);
  await p.tap("#miniToggle");
  for (const [width, height] of [
    [320, 700],
    [360, 780],
    [390, 844],
    [430, 932],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.evaluate(() => {
      probe.toast();
      probe.redraw();
    });
    await p.waitForFunction(() => document.querySelector("#actions [data-key=E]"));
    await p.evaluate(layout);
    if (width === 390) {
      for (const [i, f] of [52, 20, 65, 76].entries()) {
        await p.evaluate((i) => probe.view(i), i);
        await p.waitForFunction((f) => Math.abs(lane.state.fov - f) < 0.1, f);
      }
      await p.evaluate(() => probe.view(0));
    }
    if (width === 390 || width === 844)
      await p.screenshot({ path: path.join(process.env.RUN || os.tmpdir(), "v110-" + width + ".png") });
    console.log("PASS layout", width, height);
  }
  await p.tap('[data-code="KeyK"]');
  assert(await p.evaluate(() => lane.state.camLock));
  await p.tap('[data-code="KeyK"]');
  await p.evaluate(() => probe.prepare());
  const cdp = await p.context().newCDPSession(p);
  const rect = await p.locator("#stick").boundingBox(),
    radius = rect.width * 0.33;
  const fire = (type, mag = 0, theta = 0) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints:
        type === "touchEnd"
          ? []
          : [
              {
                x: rect.x + rect.width / 2 + radius * mag * Math.cos(theta),
                y: rect.y + rect.height / 2 - radius * mag * Math.sin(theta),
              },
            ],
    });
  const joy = () => p.evaluate(() => ({ ...probe.joy }));
  await p.evaluate(() => probe.follow());
  await fire("touchStart", 0.1);
  assert(!(await joy()).active && (await p.evaluate(() => lane.state.auto)));
  await fire("touchEnd");
  await p.evaluate(() => probe.prepare());
  for (const angle of [0.19, 0.64, 1.24, 2.51, 3.63, 5.19]) {
    await fire("touchStart", 0.57, angle);
    const j = await joy(),
      [dx, dy] = await p.evaluate(() => probe.move());
    assert(Math.abs(Math.hypot(j.x, j.y) - 0.5) < 0.02 && !j.run, "linear magnitude");
    assert(
      Math.abs(dx - 0.045 * Math.cos(angle)) < 0.004 && Math.abs(dy - 0.045 * Math.sin(angle)) < 0.004,
      "angle " + angle,
    );
    await fire("touchEnd");
    assert.deepEqual(await joy(), { active: false, x: 0, y: 0, run: false });
    await p.evaluate(() => probe.prepare());
  }
  await fire("touchStart", 0.95);
  assert((await joy()).run);
  await fire("touchMove", 0.88);
  assert((await joy()).run);
  await fire("touchMove", 0.81);
  assert(!(await joy()).run);
  await p.keyboard.down("w");
  const [x, y] = await p.evaluate(() => probe.move());
  assert(Math.abs(x) < 0.001 && y > 0.07);
  await p.keyboard.up("w");
  await fire("touchMove", 0.08);
  assert(!(await joy()).active);
  await fire("touchMove", 0.96);
  await p.keyboard.press("Escape");
  assert(!(await joy()).active);
  await fire("touchEnd");
  await p.click("#done");
  await p.evaluate(() => probe.prepare());
  assert(await p.evaluate(() => probe.rideTest()));
  await p.evaluate(() => probe.prepare());
  for (const type of ["blur", "visibilitychange"]) {
    await fire("touchStart", 0.9);
    await p.evaluate((name) => (name === "blur" ? window : document).dispatchEvent(new Event(name)), type);
    assert(!(await joy()).active);
    await fire("touchEnd");
  }
  const lockBtn = p.locator('[data-code="KeyK"]');
  assert.equal(await lockBtn.getAttribute("aria-pressed"), "false");
  await lockBtn.tap();
  assert.equal(await lockBtn.getAttribute("aria-pressed"), "true");
  assert.equal(await lockBtn.textContent(), "已锁定");
  await lockBtn.tap();
  assert.equal(await lockBtn.getAttribute("aria-pressed"), "false");
  console.log("PASS analog angles, dead zone, hysteresis, keyboard, riding and clearInput");
}
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cozy-v110-"));
  try {
    for (const touch of [false, true]) {
      const b = await chromium.launch(require("./chrome.cjs"));
      try {
        const p = await b.newPage({
          isMobile: touch,
          hasTouch: touch,
          viewport: touch ? { width: 390, height: 844 } : { width: 1366, height: 768 },
        });
        const errors = [];
        p.on("pageerror", (e) => {
          console.error(e);
          errors.push(e.message);
        });
        p.setDefaultTimeout(60000);
        await p.goto(testPage(dir, touch));
        await p.waitForFunction(() => window.lane?.state.steps > 3);
        await (touch ? mobile : desktop)(p);
        assert.deepEqual(errors, []);
      } finally {
        await b.close();
      }
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log("PASS v1.1.0");
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
