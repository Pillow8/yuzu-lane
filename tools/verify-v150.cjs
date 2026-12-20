// v1.5.0 验收：拾木旧物家具行 + 室内 12 件家具扩容 + 白沙水族馆 + 亲水垂钓 + 柚子河灯节 + 全端 UI 截图审计
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { pathToFileURL } = require("node:url"),
  { chromium } = require("playwright-core");

const R = process.env.AUDIT_DIR || process.env.RUN || os.tmpdir();
fs.mkdirSync(R, { recursive: true });
const playUrl = pathToFileURL(path.resolve("Play.html")).href;
const onlineUrl = pathToFileURL(path.resolve("online/index.html")).href;

(async () => {
  const b = await chromium.launch(require("./chrome.cjs"));
  try {
    // ---------------- A. 桌面端功能验收 + 实机截图 ----------------
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    p.setDefaultTimeout(25000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(playUrl);
    await p.waitForFunction(() => window.lane?.state.steps > 6);
    await p.waitForTimeout(350);
    await p.screenshot({ path: path.join(R, "06-ui-desktop.png") });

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

    // 1. 拾木旧物家具行：买家具并核验余额扣减
    await teleport({ x: -22.5, z: 61.1, yaw: 0, tilt: 0.36, zoom: 11.8, time: 11, weather: 0, rain: false, inRoom: false, layer: 0, wallet: Array(10).fill(500) });
    assert((await p.locator("#miniInfo").textContent()).includes("家具行"), "小地图应显示拾木旧物家具行");
    assert((await p.locator("#prompt").innerText()).includes("家具行"), "应出现逛家具行提示");
    await p.screenshot({ path: path.join(R, "01-furn-shop.png") });
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button[data-option='0']").click();
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "买下" }).first().click();
    await p.waitForTimeout(250);
    const ownedAfterBuy = await p.evaluate(() => lane.state.ownedFurn.slice());
    assert(ownedAfterBuy.length === 1, "应成功购入 1 件商店家具");
    await p.keyboard.press("Escape");

    // 2. 回 16 号室内摆放商店家具（验证 12 件扩容机制与存档持久化）
    await teleport({ x: 0, z: 1.2, yaw: 0, tilt: 0.48, zoom: 9.2, time: 11.5, inRoom: true, roomId: 0, layer: 0, ownedFurn: ownedAfterBuy });
    await p.keyboard.press("KeyI");
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "商店家具" }).first().click();
    await p.waitForTimeout(200);
    await p.locator("dialog button[data-option='0']").click();
    await p.waitForTimeout(200);
    await p.locator("dialog [data-spot]").first().click();
    await p.waitForTimeout(350);
    const extraPlaced = await p.evaluate(() => lane.state.flat5[0].extra.length);
    assert.equal(extraPlaced, 1, "应在 16 号成功摆放 1 件商店家具");
    await p.screenshot({ path: path.join(R, "02-room-extra-furn.png") });

    // 3. 白沙水族馆：露天中庭 3 大活体展缸观赏
    await teleport({ x: 4.5, z: 59.5, yaw: 0, tilt: 0.34, zoom: 11.8, time: 14, weather: 0, rain: false, inRoom: false, layer: 0 });
    const aqInfo = await p.locator("#miniInfo").textContent();
    assert(aqInfo.includes("海底世界") || aqInfo.includes("水族馆"), "小地图应显示白沙海底世界/水族馆");
    await p.screenshot({ path: path.join(R, "03-aquarium-hall.png") });

    // 4. 白沙亲水垂钓栈桥：抛竿 -> 等咬钩 -> 提竿钓起 -> 收进背包或捐赠
    await teleport({ x: 8.5, z: 66.5, yaw: 3.14, tilt: 0.34, zoom: 10.8, time: 16.5, weather: 0, rain: false, inRoom: false, layer: 0 });
    assert((await p.locator("#miniInfo").textContent()).includes("垂钓"), "小地图应显示垂钓栈桥");
    await p.screenshot({ path: path.join(R, "04-fishing-pier.png") });
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    await p.locator("dialog button").filter({ hasText: "抛竿垂钓" }).first().click();
    await p.waitForFunction(() => document.querySelector("dialog button[data-option='0']")?.textContent?.includes("提竿"), { timeout: 6000 });
    await p.locator("dialog button[data-option='0']").click();
    await p.waitForTimeout(250);
    const caughtTotal = await p.evaluate(() => Object.values(lane.state.caught || {}).reduce((a, b) => a + b, 0));
    assert(caughtTotal >= 1, "应成功钓起至少 1 条水产");
    const donateBtn = p.locator("dialog button").filter({ hasText: "直接捐赠给白沙水族馆" });
    if (await donateBtn.count()) await donateBtn.first().click();
    else await p.locator("dialog button").filter({ hasText: "收入随身背包" }).first().click();
    await p.waitForTimeout(250);

    // 5. 柚子河灯节（第 4 天夜晚）：免费放柚子河灯
    await teleport({ x: -0.5, z: 66.5, yaw: 2.85, tilt: 0.34, zoom: 11.4, day: 4, time: 20.2, weather: 0, rain: false, inRoom: false, layer: 0 });
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(200);
    assert((await p.locator("dialog h2").textContent()).includes("柚子河灯节"), "第 4 天夜晚应触发柚子河灯节");
    await p.locator("dialog button[data-option='0']").click();
    await p.waitForTimeout(450);
    assert((await p.evaluate(() => lane.state.lanterns)) >= 1, "应记录放飞河灯数量");
    await p.screenshot({ path: path.join(R, "05-lantern-festival.png") });

    // 6. 桌面端 N 散步地图弹窗截图
    await p.keyboard.press("KeyN");
    await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(R, "07-ui-desktop-guide.png") });
    await p.keyboard.press("Escape");

    assert.deepEqual(errors, []);
    await p.close();

    // ---------------- B. 移动端全尺寸实机 UI 截图审计 ----------------
    for (const [tag, vp, openExtra] of [
      ["08-ui-mobile-portrait.png", { width: 390, height: 844 }, false],
      ["09-ui-mobile-extra.png", { width: 390, height: 844 }, true],
      ["10-ui-mobile-360.png", { width: 360, height: 780 }, false],
      ["11-ui-mobile-landscape.png", { width: 844, height: 390 }, false],
    ]) {
      const mp = await b.newPage({ isMobile: true, hasTouch: true, viewport: vp, deviceScaleFactor: 2 });
      const merr = [];
      mp.on("pageerror", (e) => merr.push(e.message));
      await mp.goto(onlineUrl);
      await mp.waitForFunction(() => window.lane?.state.steps > 6);
      await mp.waitForTimeout(350);
      if (openExtra) {
        await mp.locator('[data-code="extra"]').tap();
        await mp.waitForTimeout(250);
      }
      await mp.screenshot({ path: path.join(R, tag) });
      assert.deepEqual(merr, []);
      await mp.close();
    }

    console.log("PASS v1.5.0 (furniture shop + 12-item room + aquarium + fishing + lantern festival + mobile/desktop UI)");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
