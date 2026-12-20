require('./check.cjs')(async ({p,open,wait,press,shot,assert,state})=>{
 await require('./lab.cjs')(p,open)
 const hit=async k=>{await press(k);await wait(185)}
 const pick=async t=>{await p.locator('dialog button').filter({hasText:t}).first().click();await wait(178)}
 async function visit(i,hr=10){
  await p.evaluate(([i,t])=>{let [,x,z]=lab.dest()[i];lab.pos(x,z,0,t)},[i,hr]);await hit('e')
  assert.equal((await state()).roomId,i);await hit('r')
 }
 for(let [i,v] of [[24,'自取'],[23,'小画展'],[4,'雨水']]){await visit(i);await pick('问问街坊');await pick(v)}
 await visit(25);await pick('浏览');await pick('柚子')
 assert.equal((await state()).item.柚子,1)
 await visit(26,22);assert((await p.innerText('dialog')).includes('打烊'));await hit('Escape')
 await visit(26);await pick('坐下来');assert((await state()).seat);await hit('e');assert(!(await state()).seat)
 await visit(0);await pick('睡到明早')
 await hit('b');await shot('letters');await hit('Escape')
 let s=await state();console.log(s.plots4,s.day)
 assert(Object.values(s.plots4).every(v=>v.reply))
 await visit(24);await pick('问问街坊');await pick('记下来')
 await visit(0);await pick('睡到明早');await p.reload();await wait(1750)
 let end=await state();assert(end.plots4[0].thanks&&end.day===3&&end.item.木刻书签===1)
 await p.evaluate(()=>lab.pos(-13,-148));await p.evaluate(()=>{lab.opts.yaw=-Math.PI/2})
 await p.keyboard.down("w");await p.waitForFunction(()=>lane.state.x>-3);await p.keyboard.up("w")
 let h=await state();console.log(h.altitude,h.upper);assert(h.altitude>6&&h.upper)
 await shot('onTop');await hit("e");assert(!(await state()).upper)
 await hit("e");assert((await state()).upper);await hit("e")
})
