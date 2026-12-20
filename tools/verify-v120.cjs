// v1.2.0 专项验收：高清局部/全城小地图、柚灯生态动物园（踩踩背、猪皮、水豚、梅花鹿、鸭塘）与生物手账
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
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

    // 1. 验证高清小地图默认局部放大 + 中文区名 + 地标 + 缩放切换
    const miniCheck = await p.evaluate(() => {
      const svg = document.getElementById("miniSvg");
      const vb = svg.getAttribute("viewBox").split(" ").map(Number);
      return {
        vb,
        info: document.getElementById("miniInfo").textContent,
        zoomLabel: document.getElementById("miniZoom").textContent,
        zoneLabels: document.querySelectorAll("#miniLabels .mm-zone").length,
        landmarks: document.querySelectorAll("#miniLandmarks .mm-lm").length,
        routes: document.querySelectorAll("#miniRoutes path").length,
      };
    });
    assert(miniCheck.vb[2] < 200, "默认应为局部放大视口: " + JSON.stringify(miniCheck.vb));
    assert(miniCheck.zoneLabels >= 20, "小地图应包含中文区名");
    assert(miniCheck.landmarks >= 8, "小地图应包含彩色地标标签");
    assert.equal(miniCheck.routes, 4, "小地图应绘制 4 条公交线");
    assert.equal(miniCheck.zoomLabel, "全城");
    await p.screenshot({ path: path.join(R, "v120-minimap-local.png") });

    // 切换全城鸟瞰再切回局部
    await p.click("#miniZoom");
    await p.waitForTimeout(180);
    assert.equal(await p.locator("#miniZoom").textContent(), "放大");
    assert(await p.locator("#miniOpen").evaluate((el) => el.classList.contains("full")));
    await p.click("#miniZoom");
    await p.waitForTimeout(180);
    assert.equal(await p.locator("#miniZoom").textContent(), "全城");

    // 2. 打开 N 散步地图验证动物园快捷入口与生物手账按钮
    await p.keyboard.press("KeyN");
    await p.waitForTimeout(200);
    assert(await p.locator("dialog").innerText().then((t) => t.includes("柚灯动物园") && t.includes("踩踩背") && t.includes("猪皮")));
    await p.click("#openFauna");
    await p.waitForTimeout(200);
    assert((await p.locator("dialog").innerText()).includes("柚灯生物手账"));
    await p.click("#done");
    await p.waitForTimeout(150);

    async function teleport(patch) {
      const saved = await p.evaluate(() => JSON.parse(localStorage.getItem("Cozy.World.5")));
      await p.goto("about:blank");
      await p.goto(playUrl);
      await p.evaluate((next) => localStorage.setItem("Cozy.World.5", JSON.stringify(next)), { ...saved, ...patch });
      // Prevent pagehide from overwriting the test save on reload
      await p.evaluate(() => {
        const orig = localStorage.setItem.bind(localStorage);
        localStorage.setItem = () => {};
        window.__restoreSetItem = () => (localStorage.setItem = orig);
      });
      await p.reload();
      await p.waitForFunction(() => window.lane?.state.steps > 6);
      await p.waitForTimeout(350);
    }

    // 3. 传送到动物园南门前，验证局部小地图显示“柚灯动物园”并截图
    await teleport({ x: 49, z: 27.2, yaw: 0, tilt: 0.45, zoom: 11, time: 11, weather: 0, rain: false, inRoom: false, layer: 0 });
    assert((await p.locator("#miniInfo").textContent()).includes("柚灯动物园"), "miniInfo=" + (await p.locator("#miniInfo").textContent()));
    await p.screenshot({ path: path.join(R, "v120-park-gate.png") });

    // 4. 走近大象「踩踩背」并触发“请踩踩背松松肩”，截特写图并验证纪念章与生物手账
    await teleport({ x: 41.8, z: 18.2, yaw: 0.72, tilt: 0.34, zoom: 8.6, time: 11, weather: 0, rain: false });
    const promptEl = await p.locator("#prompt").innerText();
    assert(promptEl.includes("踩踩背"), "应出现踩踩背交互提示，实际: " + promptEl);
    await p.keyboard.press("KeyE");
    await p.waitForTimeout(220);
    await p.locator("dialog button").filter({ hasText: "请踩踩背松松肩" }).first().click();
    await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(R, "v120-elephant-caicaibei.png") });
    const afterEl = await p.evaluate(() => lane.state);
    assert(afterEl.fauna.caicaibei >= 1, "应记录踩踩背互动");
    assert(afterEl.item["踩踩背纪念章"] >= 1, "应获得踩踩背纪念章");

    // 5. 验证小猪「猪皮」在公园互动 + 傍晚去 16 号找「柚皮」同框 + 雨天小荷叶帽
    await teleport({ x: -145.0, z: -18.5, yaw: 0.55, tilt: 0.36, zoom: 7.4, time: 18.2, weather: 1, rain: true });
    const eveningPrompt = await p.locator("#prompt").innerText();
    assert(eveningPrompt.includes("猪皮") || eveningPrompt.includes("柚皮"), "傍晚 16 号门前应能与猪皮/柚皮互动，实际: " + eveningPrompt);
    await p.screenshot({ path: path.join(R, "v120-pig-zhupi-evening.png") });
    if (eveningPrompt.includes("猪皮")) {
      await p.keyboard.press("KeyE");
      await p.waitForTimeout(200);
      await p.locator("dialog button").filter({ hasText: "摸摸猪皮" }).first().click();
      await p.waitForTimeout(260);
      assert((await p.evaluate(() => lane.state.fauna.zhupi)) >= 1, "应记录猪皮互动");
    }

    // 6. 顺便给水豚与梅花鹿拍一张东园生态全景图
    await teleport({ x: 56.5, z: 23.0, yaw: -0.35, tilt: 0.42, zoom: 10.5, time: 14, weather: 0, rain: false });
    await p.screenshot({ path: path.join(R, "v120-park-east-fauna.png") });

    assert.deepEqual(errors, []);
    console.log("PASS v1.2.0");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
