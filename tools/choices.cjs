// Run twice with a fresh browser profile. Only navigation to the door / camera are instrumented.
// Same lens in each pair. Decisions, sleep, gifts and mail use the game's controls.
require('./check.cjs')(async ({p,open,wait,press,shot,assert,state,fs})=>{
  const branch=Number(process.argv[2])
  assert([0,1].includes(branch))
  const rooms=[24,23,4], people=[6,0,8], gifts=['木刻书签','旧纱锭','蓝布徽章']
  const labels=[['合开早读桌','保留一架织机','搭一把公用伞'],['移到巷口自取','办一回小画展','接雨水给花床']][branch]
  await require('./lab.cjs')(p,open)
  async function hit(k){await press(k);await wait(220)}
  async function pick(label){await p.locator('dialog button').filter({hasText:label}).first().click();await wait(210)}
  async function visit(i){
    await p.evaluate(i=>{const [,x,z]=lab.dest()[i];lab.pos(x,z,0,10)},i)
    await hit('e');assert.equal((await state()).roomId,i);await hit('r')
  }
  const visible=()=>p.evaluate(()=>lab.results4.filter(b=>b.a.visible).map(({i,k})=>[i,k]))
  for(let [i,room] of rooms.entries()){
    await visit(room);await pick('问问街坊');await pick(labels[i])
    let s=await state();assert.equal(s.plots4[i].k,branch);assert(!s.plots4[i].reply)
  }
  assert.deepEqual(await visible(),[])
  await visit(0);await pick('睡到明早')
  await p.reload();await p.waitForFunction(()=>window.lab&&lane.state.steps>4)
  const day2=await state()
  assert.equal(day2.day,2)
  const observed=[]
  for(let [i,room] of rooms.entries()){
    assert.equal(day2.memories[people[i]].proposal,day2.plots4[i].reply)
    assert(day2.plots4[i].reply.length>4)
    await visit(room);await pick('问问街坊');await pick('记下来')
    assert.equal((await state()).item[gifts[i]],1)
  }
  await visit(0);await pick('睡到明早');await p.reload()
  await p.waitForFunction(()=>window.lab&&lane.state.steps>4)
  const final=await state()
  assert.equal(final.day,3);assert(gifts.every(g=>final.item[g]===1))
  await hit('h')
  for(let i=0;i<3;i++){
    const position=await p.evaluate(([i,k])=>{
      let a=lab.results4.find(g=>g.i===i&&g.k===k).a.position
      const {x,y,z}=a
      lab.pos(x,z+3,0,10)
      if(i===2)lab.view([x+2.5,y+3.5,z+5.6],[x,y+1.15,z],54)
      else if(i===1)lab.view([x+.56,y+1.77,z+2.24],[x,y+1.02,z],72)
      else lab.view([x+.8,y+3.1,z+.65],[x+.2,y+.69,z],72)
      return [x,y,z]
    },[i,branch])
    await wait(680)
    const seen=await visible()
    assert.deepEqual(seen,[[0,branch],[1,branch],[2,branch]])
    await shot('choice-'+i+'-'+branch)
    observed.push({label:labels[i],position,day:final.day,gift:gifts[i],state:final.plots4[i],seen})
  }
  console.log(JSON.stringify(observed))
  fs.writeFileSync(process.env.RUN+'/choice-'+branch+'.json',JSON.stringify(observed,null,2))
},1120,700)
