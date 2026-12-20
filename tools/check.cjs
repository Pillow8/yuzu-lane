const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("fs")
module.exports = async (fn, w = 1440, h = 900) => {
  const b = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--disable-background-networking"],
  })
  try {
    const browserContext = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }),
      p = await browserContext.newPage()
    p.setDefaultTimeout(12000)
    let errors = []
    p.on("pageerror", (e) => {
      console.log(e.stack)
      errors.push(e.message)
    })
    p.on("console", (e) => {
      if (e.type() === "error") {
        console.log(e.text().slice(0, 650))
        errors.push(e.text())
      }
    })
    let state = () => p.evaluate(() => lane.state),
      wait = (ms) => p.waitForTimeout(ms),
      press = (k) => p.keyboard.press(k),
      tap = (id) => p.click("#" + id)
    const url = process.env.URL || "http://127.0.0.1:8205/"
    async function open() {
      await p.goto(url)
      await p.waitForFunction(() => window.lane?.state.steps >= 3)
    }
    async function hold(key, n) {
      let v = (await state()).elapsed
      await p.keyboard.down(key)
      await p.waitForFunction((u) => lane.state.elapsed >= u, v + n)
      await p.keyboard.up(key)
    }
    async function shot(n) {
      await wait(230)
      await p.screenshot({ path: process.env.RUN + "/" + n + ".png" })
    }
    await fn({ b, p, w, h, state, wait, press, tap, open, hold, shot, url, assert, fs })
    assert.deepEqual(errors, [])
    console.log("PASS")
  } finally {
    await b.close()
  }
}
