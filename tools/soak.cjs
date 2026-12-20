// Real-time release run. Browser inputs only. Lane state is read for instrumentation, never mutated.
require("./check.cjs")(async ({ p, b, open, state, press, tap, wait, assert, fs }) => {
  await open()
  const cdp = await p.context().newCDPSession(p)
  await cdp.send("Performance.enable")
  const sys = await b.newBrowserCDPSession()
  const cpu = async () => {
    let a = (await sys.send("SystemInfo.getProcessInfo")).processInfo
    return ["renderer", "GPU"].map((k) => a.filter((t) => t.type === k).reduce((a, c) => a + c.cpuTime, 0))
  }
  const snap = async () =>
    Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((k) => [k.name, k.value]))
  const length = Number(process.env.MINUTES || 26)
  let url = process.env.RUN+"/minutes.jsonl"
  fs.writeFileSync(url, "", {flag:"wx"})
  const whole=[];let start = Date.now()
  await p.evaluate(() => {
    window.hitches=[];window.total=[];window.modes={};window.rec = { t: 0, count: 0, gaps: [], calls: [], tri: [], actors:[], tiles:[], extras:[], places: {} }
    function inspect(t) {
      let v = window.rec
      if (document.querySelector("dialog").open) v.t = 0
      else {
        let g = lane.state
        if (g.steps !== v.count) {
          if (v.t){if(t-v.t>50.5)window.hitches.push([t,t-v.t,g.steps,g.inRoom,g.layer,g.aboard,g.x,g.z,g.loads]);v.gaps.push(t-v.t);window.total.push(t-v.t)}
          let k=g.aboard||(g.ride?"bike":g.inRoom?"indoor":g.layer?"underground":g.auto?"guided":"free")
          window.modes[k]=(window.modes[k]||0)+1
          v.count = g.steps
          v.t = t
          v.calls.push(g.calls)
          v.tri.push(g.tri);v.tiles.push(g.tiles5);v.actors.push(g.actors5);v.extras.push(g.pass5)
          let town = document.getElementById("who").textContent.split(" · ")[0]
          v.places[town] = (v.places[town] || 0) + 1
        }
      }
      requestAnimationFrame(inspect)
    }
    requestAnimationFrame(inspect)
  })
  let previous = await snap(),
    proc = await cpu(),
    ts = Date.now()
  const samples = (async () => {
    for (let m = 1; m <= length; m++) {
      await wait(Math.max(1, start + m * 60000 - Date.now()))
      let data = await p.evaluate(() => {
        let a = window.rec
        window.rec = { ...a, gaps: [], calls: [], tri: [], actors:[], tiles:[], extras:[], places: {} }
        let g = lane.state,
          ms = a.gaps.reduce((s, d) => s + d, 0)
        a.gaps.sort((x, y) => x - y)
        return {
          p99:+a.gaps[Math.floor(.99*a.gaps.length)]?.toFixed(1),maxGap:Math.max(...a.gaps), actors:[Math.min(...a.actors),Math.max(...a.actors)],extras:Math.max(...a.extras),activeTiles:Math.max(...a.tiles),
          meanDraw:Math.round(a.calls.reduce((v,w)=>v+w,0)/a.calls.length),meanTri:Math.round(a.tri.reduce((v,w)=>v+w,0)/a.tri.length),
          frames: a.gaps.length,
          activeMs: Math.round(ms),
          fps: +((a.gaps.length * 1000) / ms).toFixed(2),
          p95: +a.gaps[Math.floor(0.95 * a.gaps.length)]?.toFixed(1),
          over50: a.gaps.filter((v) => v > 50.5).length,
          peakDraw: Math.max(...a.calls),
          peakTri: Math.max(...a.tri),
          geometry: g.geometry,
          textures: g.textures,
          buffer: g.draw,
          places: a.places,
          loads:g.loads,disposed:g.dropsLOD,near:g.near,modeCounts:window.modes,day: g.day,
          hour: +g.time.toFixed(2),
          weather: g.weather,
        }
      })
      let now = await snap(),
        u = await cpu(),
        dt = Date.now() - ts
      ts = Date.now()
      let row = JSON.stringify({
        minute: m,
        wallMs: dt,
        ...data,
        heapMiB: +(now.JSHeapUsedSize / 1048576).toFixed(2),
        taskPct: +(((now.TaskDuration - previous.TaskDuration) * 1e5) / dt).toFixed(1),
        cpuSec: u.map((a, i) => +(a - proc[i]).toFixed(2)),
      })
      console.log(row)
      fs.appendFileSync(url, row + "\n")
      previous = now
      proc = u
    }
  })()
  let act = async (k, ms) => {
    await p.keyboard.down(k)
    await wait(ms)
    await p.keyboard.up(k)
  }

  const {walk,go,use,hit,ride,point}=require('./live.cjs')({p,press,state,wait,assert})
  const elapsed=()=>(Date.now()-start)/1000
  async function reset(){
    if(await p.locator('#paper').evaluate(d=>d.open))await hit('Escape')
    await hit('Escape');await tap('again');await wait(400)
  }
  const pick=async t=>{await p.locator('dialog button').filter({hasText:t}).first().click();await wait(204)}
  const set=async(key,id)=>{await hit('t');await p.click('[data-set='+key+'][data-id="'+id+'"]');await wait(201)}
  async function tour(){
    await use();await hit("r");await pick('睡到明早')
    await hit('i');await pick('矮凳');await p.locator('[data-spot]').last().click();await wait(367)
    await hit('i');await pick('挪动');await pick('旋转')
    console.log('start', (await state()).flat5)
    await act("ArrowRight",970)
    await use();await point(-Math.PI/2);await act("w",780);await hit('f')
    if((await state()).ride){await act('w',4950);await hit("f")}
    await point(-.22)
    await walk('早安便利店');await use();await hit('r');await pick('豆乳面包');await hit('b');await pick('豆乳面包');console.log('breakfast',(await state()).wallet,(await state()).item);await use()
    await walk('12 号花房');await use();await hit('r');await pick('观察旧物');await wait(1170);await hit('Escape');await use()
    await walk('半页旧书屋');await use();await hit('r');await pick('问问街坊近况');await pick('早读桌');await use()
    await walk('夜市');await hit('y');await pick('晚市收摊');await pick('添隔屏');console.log('vote',(await state()).forum)
    let neighbors=await state();await wait(60000);let later=await state()
    console.log('watch',neighbors.time,later.time,neighbors.actors5,later.actors5,later.hearts.map(a=>a.what),JSON.stringify(later.people)!==JSON.stringify(neighbors.people))
    await set('rain',1)
    await act('ArrowLeft',1600)
    await walk('潮汐面包房');await use()
    if((await state()).inRoom){await act('ArrowLeft',1400);await use()}
    await set('rain',2)
    await walk('M1 潮门')
    await use()
    if((await state()).layer!==1)throw Error('missed lift')
    await go(26,43);await go(4,43);await use();await go(0,45)
    await ride("M1","东郊折返站");await act('ArrowRight',680);await ride('M1','潮门')
    await go(4,43);await use();await go(26,43);await go(26,34.8);await use()
    if((await state()).layer)await reset()
    await set('rain',0);await set('hr',2)
    await walk('F1 北码头');await ride('F1','南堤')
    await walk('河湾社区诊所');await use()
    if((await state()).inRoom){await act('ArrowLeft',1000);await use()}
    await walk('B2 午市');await ride('B2','东埠')
    await walk('T1 万语');await ride('T1','井巷')
    await set('hr',3);await walk('16 号印刷间');await use();await hit('r');await pick('睡到明早')
    let d=await state()
    console.log('next day', d.day,d.plots4,d.forum,d.flat5)
    await use();await walk('夜市');await hit('y');await pick('晚市收摊');console.log('letter',await p.innerText('dialog'));await hit('Escape')
    await set('hr',4);await wait(13000);await set('hr',1)
  }
  const activity=async()=>{
   try{await tour()}catch(e){console.log('recovery',e.message);await reset()}
   let n=0
   while(elapsed()<length*60){
    let name=['井巷花床','半页旧书屋','晒蓝廊西阶','图书馆','T1 花市','夜市','B2 公园','临水会客厅','河湾社区诊所','夜班宿舍','联合办公','昼夜洗衣','早安便利店','小雪理发'][n++%14]
    try{
     if((await state()).time>21){await hit('t');await p.click('[data-set=hr][data-id="1"]')}

     await point(.3*Math.sin(n));await walk(name);await act("ArrowRight",720);await hit("g")
     if(name==='晒蓝廊西阶'){await point(-Math.PI/2);await act('w',7850);let s=await state();console.log('upper',s.upper,s.altitude,s.x,s.z);if(s.upper)await use()}
     if(/屋|室|售|宿舍|便利店|诊所|图书馆|办公|客厅|洗衣|理发/.test(name)){await use();if((await state()).inRoom){await wait(2820);await use()}}
     if(await p.locator('dialog').evaluate(d=>d.open))await hit('Escape')
    }catch(e){if(elapsed()>=length*60)return;console.log(e.message);await reset()}
   }
  }
  await Promise.race([activity().catch(e=>console.error(e)),samples])
  await samples
  console.log('end route', (await state()).day,(await state()).forum)
  const data=await p.evaluate(()=>({hitches:window.hitches,gaps:window.total,modes:window.modes,renderer:(()=>{let g=document.querySelector('#stage').getContext('webgl2'),d=g.getExtension('WEBGL_debug_renderer_info');return d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):'n/a'})()}))
  fs.writeFileSync(process.env.RUN+'/gaps.json',JSON.stringify(data),{flag:'wx'})
  console.log('elapsedMs',Date.now()-start,data.modes,data.renderer)
})
