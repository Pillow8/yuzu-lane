// No camera injection or saved starts. Record one continuous take of the live canvas and the game's own master bus.
require("./check.cjs")(
  async (ctx) => {
    const { p, open, state, press, wait, assert, fs } = ctx
    const { go, hit, point, walk } = require("./live.cjs")(ctx)
    const file = process.env.RUN+"/Yuzu-V.webm"
    fs.writeFileSync(file, "",{flag:"wx"})
    await p.exposeFunction("storeVideoPart", (base64) => fs.appendFileSync(file, Buffer.from(base64, "base64")))
    await p.addInitScript(() => {
      const create = AudioContext.prototype.createAnalyser
      AudioContext.prototype.createAnalyser = function () {
        const node = create.call(this)
        window.outputMeter = node
        return node
      }
    })
    await open()
    await press("h")
    await wait(500)
    await p.evaluate(() => {
      const meter = window.outputMeter
      let stream = document.querySelector("#stage").captureStream(30)
      let track = meter.context.createMediaStreamDestination()
      meter.connect(track)
      stream.addTrack(track.stream.getAudioTracks()[0])
      let pending = Promise.resolve()
      let recorder = new MediaRecorder(stream, {
        mimeType: "video/webm;codecs=vp8,opus",
        videoBitsPerSecond: 5400000,
      })
      recorder.ondataavailable = (e) => {
        if (!e.data.size) return
        pending = pending.then(async () => {
          let bytes = new Uint8Array(await e.data.arrayBuffer()),
            chunk = ""
          for (let k = 0; k < bytes.length; k += 16384)
            chunk += String.fromCharCode(...bytes.subarray(k, k + 16384))
          await window.storeVideoPart(btoa(chunk))
        })
      }
      window.finishVideo = () =>
        new Promise((resolve) => {
          recorder.onstop = () => pending.then(resolve)
          recorder.stop()
        })
      recorder.start(1000)
      // Telemetry in a separate sidecar. No overlay or frame editing.
      const start=performance.now()
      window.visitTrail=[]
      window.tracker=setInterval(()=>{
        const s=lane.state
        const mode=s.aboard || (s.ride?'bike':s.inRoom?'inside':s.upper?'bridge':s.auto?'follow':'walk')
        window.visitTrail.push({sec:+((performance.now()-start)/1000).toFixed(2),mode,room:s.inRoom?s.roomId:null,x:+s.x.toFixed(2),z:+s.z.toFixed(2),alt:+s.altitude.toFixed(3),ridingView:!!s.onboard,overview:!!s.vista})
      },500)
    })
    try {
      await wait(1400)
      await press('g');await wait(1400)
      await hit('e');await wait(1500)
      async function key(k,ms){await p.keyboard.down(k);await wait(ms);await p.keyboard.up(k)}
      await key('ArrowLeft',680);await wait(1000);await hit('e')
      await point(-Math.PI/2);await key('w',780);await hit('f')
      if((await state()).ride){await key('w',3400);await hit('f')}
      await point(-.4);await walk('半页旧书屋')
      await hit('e');assert.equal((await state()).roomId,24);await wait(1600)
      await key('ArrowRight',890);await wait(1100);await key('ArrowLeft',600)
      await hit('e')
      assert(!(await state()).inRoom)
      await point(-.9);await walk('晒蓝廊西阶');await point(-Math.PI/2);await p.keyboard.down('w');await p.waitForFunction(()=>lane.state.upper&&lane.state.x>-1.85,null,{timeout:13500});await p.keyboard.up('w');await wait(380)
      let view=await state();console.log('bridge',view.upper,view.altitude,view.x);assert(view.upper)
      await key('ArrowRight',1690);await wait(2300);await hit('e');await wait(1300)
      await point(-2.14)
      await walk('夜市')
      await key('ArrowRight',1730);await wait(2300)
      await point(-.13)
      await walk('潮汐面包房')
      await hit('e');await wait(2100)
      if((await state()).inRoom){await key('ArrowRight',960);await hit('e')}
      await point(-.59);await walk('F1 北码头')
      await point(2.8)
      await p.waitForFunction(()=>document.querySelector('#prompt').textContent.includes("上车"),null,{timeout:99000})
      await hit('e');await wait(2600);await hit('v');await wait(3700);await hit('v')
      await p.waitForFunction(()=>document.querySelector('#prompt').textContent.includes("南堤 下车"),null,{timeout:60000})
      await hit('e');await wait(2600)
      await key('ArrowLeft',1170)
      await hit('m');await wait(2800)
      await p.mouse.move(500,358);await p.mouse.down()
      await p.mouse.move(905,358,{steps:180});await p.mouse.up();await wait(2000)
    } finally {
      await p.evaluate(() => finishVideo())
      const trail=await p.evaluate(()=>{clearInterval(tracker);return window.visitTrail})
      fs.writeFileSync(process.env.RUN+"/record-route.json",JSON.stringify(trail,null,1))
      console.log("recorded",trail.length,[...new Set(trail.map(t=>t.mode))],[...new Set(trail.map(t=>t.room))])
    }
    console.log(file, fs.statSync(file).size)
  },
  1280,
  800,
)
