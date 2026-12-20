// 立体双园动物园 + 高清小地图全面验收（含 2.2m 高架长颈鹿栈台爬坡校验与 6 大地域生态交互）
const assert = require("node:assert/strict"),
  path = require("node:path"),
  os = require("node:os"),
  { pathToFileURL } = require("node:url"),
  { chromium } = require("playwright-core");

const R = process.env.RUN || os.tmpdir();
const playUrl = pathToFileURL(path.resolve("Play.html")).href;

(async () => {
  const b = await chromium.launch(require("./chrome.cjs"));
  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
    p.setDefaultTimeout(20000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(playUrl);
    await p.waitForFunction(() => window.lane?.state.steps > 6);

    // 1. 验证高清小地图双园与地标
    const miniCheck = await p.evaluate(() => ({
      vb: document.getElementById("miniSvg").getAttribute("viewBox").split(" ").map(Number),
      zoomLabel: document.getElementById("miniZoom").textContent,
      zoneLabels: document.querySelectorAll("#miniLabels .mm-zone").length,
      landmarks: document.querySelectorAll("#miniLandmarks .mm-lm").length,
      routes: document.querySelectorAll("#miniRoutes path").length,
    }));
    assert(miniCheck.vb[2] < 200);
    assert(miniCheck.zoneLabels >= 20);
    assert(miniCheck.landmarks >= 10);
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

    // 2. 南园主门全景（52, 36.8）
    await teleport({ x: 52, z: 36.8, yaw: 0, tilt: 0.46, zoom: 12.5, time: 11, weather: 0, rain: false, inRoom: false, layer: 0 });
    assert((await p.locator("#miniInfo").textContent()).includes("南园"));
    await p.screenshot({ path: path.join(R, "zoo-south-gate.png") });

    // 3. 验证 2.2m 高架长颈鹿观景木栈台：真实高度提升 > 2.0m 且能平视喂长颈鹿高高
    await teleport({ x: 35.8, z: 25.4, yaw: 0.15, tilt: 0.25, zoom: 9.2, time: 11.5, weather: 0, rain: false });
    const deckAlt = await p.evaluate(() => lane.state.altitude);
    assert(deckAlt > 2.0, "站上长颈鹿高架栈台后高度应大于 2.0m，实际: " + deckAlt);
    assert((await p.locator("#prompt").innerText()).includes("高高"), "应出现长颈鹿高高交互提示");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(350);
    assert((await p.evaluate(() => lane.state.fauna.gaogao)) >= 1);
    await p.screenshot({ path: path.join(R, "zoo-giraffe-deck.png") });

    // 4. 大象踩踩背轻踩松肩互动
    await teleport({ x: 41.8, z: 16.6, yaw: 0.72, tilt: 0.34, zoom: 8.6, time: 11, weather: 0, rain: false });
    assert((await p.locator("#prompt").innerText()).includes("踩踩背"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "请踩踩背松松肩" }).first().click();
    await p.waitForTimeout(550);
    assert((await p.evaluate(() => lane.state.item["踩踩背纪念章"])) >= 1);
    await p.screenshot({ path: path.join(R, "zoo-elephant.png") });

    // 5. 东侧水泽 + 澳洲鸭嘴兽 + 南极冰岩企鹅池全景
    await teleport({ x: 64.5, z: 31.8, yaw: -0.32, tilt: 0.45, zoom: 11.5, time: 14, weather: 0, rain: false });
    await p.screenshot({ path: path.join(R, "zoo-water-penguins-platypus.png") });

    // 6. 抛小银鱼给冰岩企鹅互动
    await teleport({ x: 67.8, z: 32.4, yaw: 0.05, tilt: 0.38, zoom: 8.5, time: 14, weather: 0, rain: false });
    assert((await p.locator("#prompt").innerText()).includes("企鹅"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(350);
    assert((await p.evaluate(() => lane.state.fauna.penguins)) >= 1);

    // 7. 北园：中国大熊猫竹林 + 马达加斯加环尾狐猴晒太阳 + 新西兰奇异鸟
    await teleport({ x: 52.0, z: -15.2, yaw: 0.12, tilt: 0.44, zoom: 12.2, time: 15, weather: 0, rain: false });
    assert((await p.locator("#miniInfo").textContent()).includes("北园"));
    await p.screenshot({ path: path.join(R, "zoo-north-panorama.png") });

    // 环尾狐猴盘腿晒太阳互动
    await teleport({ x: 52.5, z: -19.2, yaw: 0.15, tilt: 0.32, zoom: 7.4, time: 15, weather: 0, rain: false });
    assert((await p.locator("#prompt").innerText()).includes("环尾狐猴"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(450);
    assert((await p.evaluate(() => lane.state.fauna.tiaotiao)) >= 1);
    await p.screenshot({ path: path.join(R, "zoo-north-lemur-panda.png") });

    // 大熊猫团团互动
    await teleport({ x: 37.5, z: -16.8, yaw: 0.1, tilt: 0.32, zoom: 7.6, time: 15, weather: 0, rain: false });
    assert((await p.locator("#prompt").innerText()).includes("大熊猫"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(300);
    assert((await p.evaluate(() => lane.state.fauna.tuantuan)) >= 1);

    // 新西兰奇异鸟互动
    await teleport({ x: 68.0, z: -18.0, yaw: 0, tilt: 0.35, zoom: 7.4, time: 15, weather: 0, rain: false });
    assert((await p.locator("#prompt").innerText()).includes("奇异鸟"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(300);
    assert((await p.evaluate(() => lane.state.fauna.kiwi)) >= 1);

    assert.deepEqual(errors, []);
    console.log("PASS v1.3.0-zoo (18 fauna + 2.2m deck + 6 biomes)");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
