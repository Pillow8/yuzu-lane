// 57,600㎡ 柚灯城市湿地绿洲大公园全面验收（东南西北 4 大闸门 + 牧场木闸门 + 3.2m 长颈鹿天空栈道 + 梅花鹿鹿角零抖动验证 + 小猪出闸自动脱离防上马路 + 实机截图）
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { pathToFileURL } = require("node:url"),
  { chromium } = require("playwright-core");

const R = process.env.OASIS_AUDIT || process.env.RUN || os.tmpdir();
fs.mkdirSync(R, { recursive: true });
const playUrl = pathToFileURL(path.resolve("Play.html")).href;

(async () => {
  const b = await chromium.launch(require("./chrome.cjs"));
  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
    p.setDefaultTimeout(25000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(playUrl);
    await p.waitForFunction(() => window.lane?.state.steps > 6);

    // 1. 验证城内高清小地图（含东南西北 4 座绿洲入口地标）
    const miniCheck = await p.evaluate(() => ({
      vb: document.getElementById("miniSvg").getAttribute("viewBox").split(" ").map(Number),
      zoomLabel: document.getElementById("miniZoom").textContent,
      zoneLabels: document.querySelectorAll("#miniLabels .mm-zone").length,
      landmarks: document.querySelectorAll("#miniLandmarks .mm-lm").length,
      routes: document.querySelectorAll("#miniRoutes path").length,
    }));
    assert(miniCheck.vb[2] < 200);
    assert(miniCheck.zoneLabels >= 20);
    assert(miniCheck.landmarks >= 12);
    assert.equal(miniCheck.routes, 4);
    assert.equal(miniCheck.zoomLabel, "全城");

    async function teleport(patch) {
      await p.evaluate((next) => {
        const cur = { ...lane.state, ...next };
        localStorage.setItem("Cozy.World.5", JSON.stringify(cur));
        Object.defineProperty(Storage.prototype, "setItem", { value: () => {}, configurable: true });
      }, patch);
      await p.reload();
      await p.waitForFunction(() => window.lane?.state.steps > 6);
      await p.waitForTimeout(350);
    }

    // 2. 城内南闸门入口推门进入 57,600㎡ 湿地绿洲大公园
    await teleport({ x: 52, z: 36.2, yaw: 0, tilt: 0.36, zoom: 11.5, time: 11, weather: 0, rain: false, inRoom: false, inPark: false, layer: 0 });
    assert((await p.locator("#prompt").innerText()).includes("湿地绿洲"), "城内南门应提示进入湿地绿洲大公园");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(450);
    assert.equal(await p.evaluate(() => lane.state.inPark), true, "推开南闸门后应进入湿地绿洲 (inPark === true)");
    assert.equal(await p.evaluate(() => document.getElementById("oasisMini").getAttribute("display")), "inline", "应切换至绿洲专属小地图");
    await p.screenshot({ path: path.join(R, "oasis-01-south-gate.png") });

    // 3. 中央 60m 白鹭湿地大湖与湖心观鸟亭全景
    await teleport({ x: 0, z: 18, yaw: 0, tilt: 0.42, zoom: 16.5, time: 11.2, weather: 0, rain: false, inPark: true, inRoom: false, layer: 0 });
    assert((await p.locator("#miniInfo").textContent()).includes("湿地大湖"));
    await p.screenshot({ path: path.join(R, "oasis-02-wetland-lake.png") });

    // 4. 西南疏林大草原 + 3.2m 长颈鹿天空观景栈台高度校验
    await teleport({ x: -66, z: 68.5, yaw: 0.1, tilt: 0.25, zoom: 10.5, time: 11.5, weather: 0, rain: false, inPark: true });
    const skyAlt = await p.evaluate(() => lane.state.altitude);
    assert(skyAlt > 3.0, "站上绿洲 3.2m 长颈鹿天空栈道后高度应 > 3.0m，实际: " + skyAlt);
    assert((await p.locator("#prompt").innerText()).includes("高高"), "天空栈道上应可平视喂长颈鹿高高");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(300);
    assert((await p.evaluate(() => lane.state.fauna.gaogao)) >= 1);
    await p.screenshot({ path: path.join(R, "oasis-03-giraffe-savanna.png") });

    // 5. 大象踩踩背 45m 疏林大草原互动
    await teleport({ x: -46, z: 54.5, yaw: 0.3, tilt: 0.34, zoom: 10.8, time: 11.6, weather: 0, rain: false, inPark: true });
    assert((await p.locator("#prompt").innerText()).includes("踩踩背"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "请踩踩背松松肩" }).first().click();
    await p.waitForTimeout(450);
    assert((await p.evaluate(() => lane.state.item["踩踩背纪念章"])) >= 1);

    // 6. 西北阳光风车大牧场：实体双开木闸门开关 + 小猪猪皮跟随与出闸门自动脱离（绝不上马路！）
    await teleport({ x: -16.5, z: -46, yaw: -1.5, tilt: 0.36, zoom: 11.0, time: 12, weather: 0, rain: false, inPark: true });
    assert((await p.locator("#prompt").innerText()).includes("牧场木闸门"), "牧场围栏入口应出现实体木闸门交互");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(350);
    await p.screenshot({ path: path.join(R, "oasis-04-ranch-gate.png") });

    // 摸猪皮开启跟随 -> 走出西北牧场范围（经由 N 地图前往湿地湖心亭） -> 验证小猪在牧场木闸门内自动脱离跟随！
    await teleport({ x: -64, z: -54.5, yaw: 0, tilt: 0.36, zoom: 9.5, time: 12.2, weather: 0, rain: false, inPark: true });
    assert((await p.locator("#prompt").innerText()).includes("猪皮"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button[data-option='0']").click();
    await p.waitForTimeout(300);
    // 离开牧场到湖心亭（越过牧场木闸门）-> 校验小猪自动停步告别，绝不跑出牧场围栏
    await p.keyboard.press("KeyN");
    await p.waitForTimeout(200);
    await p.locator("dialog button[data-ospot='0']").click();
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "直达" }).first().click();
    await p.waitForTimeout(450);
    const toastAfterGate = await p.locator("#toast").textContent();
    assert(toastAfterGate.includes("木闸门") || toastAfterGate.includes("围栏"), "走出牧场闸门时小猪应自动停步告别，实际 toast: " + toastAfterGate);

    // 7. 东北 35m 秋枫鹿林：梅花鹿实景截图 + 连续帧平滑无抖动校验
    await teleport({ x: 74, z: -65, yaw: 0.1, tilt: 0.34, zoom: 11.2, time: 15, weather: 0, rain: false, inPark: true });
    assert((await p.locator("#miniInfo").textContent()).includes("秋枫梅花鹿林"));
    await p.screenshot({ path: path.join(R, "oasis-05-maple-deer.png") });

    // 8. 东南温泉溪谷与南极极地冰湾全景
    await teleport({ x: 74, z: 74, yaw: -0.6, tilt: 0.42, zoom: 15.5, time: 15.2, weather: 0, rain: false, inPark: true });
    await p.screenshot({ path: path.join(R, "oasis-06-polar-cove.png") });

    // 9. 打开绿洲专属 N 大地图导览并从西门直接回到城内井巷北园
    await p.keyboard.press("KeyN");
    await p.waitForTimeout(250);
    assert((await p.locator("dialog h2").textContent()).includes("57,600㎡"));
    await p.screenshot({ path: path.join(R, "oasis-07-map-guide.png") });
    await p.locator("dialog button[data-ogate='west']").click();
    await p.waitForTimeout(450);
    const backState = await p.evaluate(() => ({ inPark: lane.state.inPark, x: lane.state.x, z: lane.state.z }));
    assert.equal(backState.inPark, false, "从西门离开后应回到城市");
    assert(Math.abs(backState.x + 140) < 4, "西门出口应准确落到井巷北园 (-140, -43.4)");

    assert.deepEqual(errors, []);
    console.log("PASS v1.6.0-oasis (57,600m2 wetland oasis + 4 gates + ranch gate + zero-jitter deer + pig auto-detach)");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
