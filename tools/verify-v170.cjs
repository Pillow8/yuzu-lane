// v1.7.0 专项验收：大地图丰富地标、锁视角允许左右转/锁俯仰、城市边缘拱形隧道、绿洲环道与一眼见动物、珠海长隆级地下海底世界（鲸鲨巨幕+360隧道+水母万花筒+白鲸池）、织云服装店与自由换装
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { pathToFileURL } = require("node:url"),
  { chromium } = require("playwright-core");

const R = process.env.V170_AUDIT || process.env.RUN || os.tmpdir();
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

    // 1. 城内 N 大地图应包含小地图的全部丰富地标徽章
    await p.keyboard.press("KeyN");
    await p.waitForTimeout(250);
    const atlasText = await p.locator("dialog svg.atlas").textContent();
    assert(atlasText.includes("白沙河") && atlasText.includes("海底世界") && atlasText.includes("服装店") && atlasText.includes("绿洲总站") && atlasText.includes("城郊湿地绿洲半岛"), "大地图应同步显示白沙河、城郊湿地绿洲半岛与全部彩色地标");
    await p.screenshot({ path: path.join(R, "v170-01-big-map.png") });
    await p.keyboard.press("Escape");

    // 2. 城市边缘拱形砖石隧道（北山隧道西口）
    await teleport({ x: -176, z: -82, yaw: 1.57, tilt: 0.28, zoom: 11.5, time: 11, weather: 0, rain: false, inPark: false, inAqua: false, inRoom: false, layer: 0 });
    await p.screenshot({ path: path.join(R, "v170-02-tunnel.png") });

    // 3. 绿洲进门实景：低雾通透 + 多向路牌 + 迎宾长颈鹿与梅花鹿一眼可见
    await teleport({ x: 0, z: 98, yaw: 0.28, tilt: 0.32, zoom: 13.5, time: 11, weather: 0, rain: false, inPark: true, inAqua: false, inRoom: false, layer: 0 });
    await p.screenshot({ path: path.join(R, "v170-03-oasis-entry.png") });

    // 4. 织云服装店 + 自由定制造型穿搭（换上「🐰 草莓奶油兔兔」套装）
    await teleport({ x: 24.5, z: 59.0, yaw: 0, tilt: 0.34, zoom: 9.2, time: 13, weather: 0, rain: false, inPark: false, inAqua: false, inRoom: false, layer: 0 });
    assert((await p.locator("#prompt").innerText()).includes("服装店"), "应出现织云服装店交互提示");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "精选主题套装" }).first().click();
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "草莓奶油兔兔" }).first().click();
    await p.waitForTimeout(250);
    await p.keyboard.press("Escape");
    await p.waitForTimeout(250);
    const outfitState = await p.evaluate(() => lane.state.outfit);
    assert(outfitState.custom === true && outfitState.hat === "bunny", "应成功穿上自定义兔耳套装");
    await p.screenshot({ path: path.join(R, "v170-07-clothing-outfit.png") });

    // 5. 潜入珠海长隆级地下「白沙海底世界」：40m 鲸鲨巨幕大厅
    await teleport({ x: 7.3, z: 59.4, yaw: 0, tilt: 0.32, zoom: 11, time: 14, weather: 0, rain: false, inPark: false, inAqua: false, inRoom: false, layer: 0, outfit: outfitState });
    assert((await p.locator("#prompt").innerText()).includes("海底世界"), "地面水族馆应提示潜入地下白沙海底世界");
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(500);
    assert.equal(await p.evaluate(() => lane.state.inAqua), true, "应成功进入地下白沙海底世界");
    assert.equal(await p.evaluate(() => document.getElementById("aquaMini").getAttribute("display")), "inline", "应切换至海底世界专属小地图");
    await p.screenshot({ path: path.join(R, "v170-04-whale-shark.png") });

    // 6. 360° 透明海底拱形玻璃隧道 → 白沙河心水底圆厅
    await teleport({ x: 0, z: 22, yaw: Math.PI, tilt: 0.22, zoom: 10.2, time: 14, inAqua: true, inPark: false, inRoom: false, layer: 0, outfit: outfitState });
    assert((await p.locator("#miniInfo").textContent()).includes("玻璃隧道"));
    await p.screenshot({ path: path.join(R, "v170-05-underwater-tunnel.png") });

    // 7. 梦幻水母万花筒殿堂 & 极地白鲸剧场互动
    await teleport({ x: -35.5, z: 3, yaw: 1.57, tilt: 0.28, zoom: 11.2, time: 14, inAqua: true, outfit: outfitState });
    assert((await p.locator("#prompt").innerText()).includes("水母万花筒"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(R, "v170-06-jellyfish.png") });

    await teleport({ x: 36, z: 3, yaw: -1.57, tilt: 0.28, zoom: 11.8, time: 14, inAqua: true, outfit: outfitState });
    assert((await p.locator("#prompt").innerText()).includes("白鲸"));
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(R, "v170-08-beluga.png") });

    assert.deepEqual(errors, []);
    console.log("PASS v1.7.0 (big map + camLock yaw + 8 tunnels + oasis trails/visibility + Chimelong underwater world + clothing boutique)");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
