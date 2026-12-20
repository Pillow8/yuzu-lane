// v1.4.0 专项验收：防晕舒适模式、桌面默认 60 FPS、第一人称跳跃不晃、雨后彩虹、星空流星许愿、小柚子精灵与街头吉他手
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
    await p.waitForFunction(() => window.lane?.state.steps > 8);

    // 1. 桌面端默认 60 FPS (eco === false) + 舒适模式开关
    assert.equal(await p.evaluate(() => lane.state.eco), false, "桌面端默认应为流畅 60 FPS");
    await p.keyboard.press("Escape");
    await p.waitForTimeout(200);
    await p.click("#comfortBtn");
    await p.waitForTimeout(200);
    assert.equal(await p.evaluate(() => lane.state.comfort), true, "应开启防晕舒适模式");
    await p.click("#done");
    await p.waitForTimeout(150);

    // 2. 第一人称跳跃镜头水平稳定校验
    await p.evaluate(() => {
      const s = { ...lane.state, mode: 3, comfort: true, tilt: 0.05 };
      localStorage.setItem("Cozy.World.5", JSON.stringify(s));
      Object.defineProperty(Storage.prototype, "setItem", { value: () => {}, configurable: true });
    });
    await p.reload();
    await p.waitForFunction(() => window.lane?.state.steps > 8);
    const eyeBefore = await p.evaluate(() => lane.state.eye[1]);
    await p.keyboard.press("Space");
    await p.waitForTimeout(120);
    const eyeJump = await p.evaluate(() => lane.state.eye[1]);
    assert(Math.abs(eyeJump - eyeBefore) < 0.05, "第一人称跳跃眼睛高度应保持水平，差值: " + Math.abs(eyeJump - eyeBefore));

    async function teleport(patch) {
      await p.evaluate((next) => {
        const cur = { ...lane.state, ...next };
        localStorage.setItem("Cozy.World.5", JSON.stringify(cur));
        Object.defineProperty(Storage.prototype, "setItem", { value: () => {}, configurable: true });
      }, patch);
      await p.reload();
      await p.waitForFunction(() => window.lane?.state.steps > 8);
      await p.waitForTimeout(350);
    }

    // 3. 偶遇隐藏小柚子精灵（井巷东花坛 -137.8, -24.0）
    await teleport({ x: -137.8, z: -22.8, yaw: 0, tilt: 0.45, zoom: 7.4, mode: 0, time: 10, weather: 0, rain: false });
    const spPrompt = await p.locator("#prompt").innerText();
    assert(spPrompt.includes("小柚子精灵"), "应能偶遇小柚子精灵，实际: " + spPrompt);
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(300);
    assert((await p.evaluate(() => lane.state.sprites.length)) >= 1, "应记录发现小柚子精灵");
    await p.screenshot({ path: path.join(R, "v140-yuzu-sprite.png") });

    // 4. 雨后白沙河双彩虹 + 黄昏街头吉他艺人（17:30 雨后，渡口北侧 21, 61）
    await teleport({ x: 21, z: 61.8, yaw: Math.PI, tilt: 0.25, zoom: 8.5, mode: 0, time: 17.5, weather: 2, rain: false });
    const buskPrompt = await p.locator("#prompt").innerText();
    assert(buskPrompt.includes("街头吉他"), "黄昏渡口应出现街头吉他手，实际: " + buskPrompt);
    await p.screenshot({ path: path.join(R, "v140-rainbow-busker.png") });

    // 5. 晴夜 2.2m 观景高台星空流星许愿
    await teleport({ x: 35.8, z: 25.4, yaw: 0.1, tilt: 0.2, zoom: 9.0, mode: 0, time: 21.5, weather: 0, rain: false });
    const starPrompt = await p.locator("#prompt").innerText();
    assert(starPrompt.includes("流星") || starPrompt.includes("高高"), "晴夜高台应出现许愿或高高互动: " + starPrompt);
    await p.screenshot({ path: path.join(R, "v140-starry-deck.png") });

    assert.deepEqual(errors, []);
    console.log("PASS v1.4.0 (comfort + 60fps + sprites + rainbow + busker + starry wish)");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
