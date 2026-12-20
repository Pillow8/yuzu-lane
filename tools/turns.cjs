// Position at the rack. Forward motion uses real keys and the normal rate.
require('./check.cjs')(async({p,open,state,press,wait,shot,assert,fs})=>{
 await require('./lab.cjs')(p,open)
 const hit=async k=>{await press(k);await wait(225)}
 const pick=async t=>{await p.locator('dialog button').filter({hasText:t}).first().click();await wait(176)}
 await p.evaluate(()=>{lab.pos(-148,6.72);lab.opts.yaw=-Math.PI/2})
 await hit('f');let a=await state();assert(a.ride)
 await p.keyboard.down('w')
 let trace=[]
 for(let i=0;i<24;i++){
 await wait(1000);let s=await state();trace.push([s.elapsed,s.x,s.z,s.ride]);if(i===9)await shot('rack')
 }
 await p.keyboard.up('w');await hit('f')
 console.log('bike',trace[0],trace.at(-1))
 fs.writeFileSync(process.env.RUN+'/bike.json',JSON.stringify(trace))
 assert(!(await state()).ride&&trace.every(t=>t[3]))
 await p.evaluate(()=>lab.pos(-113,-126.67))
 await hit('e');assert((await state()).seat);await shot('bench')
 await hit('e');assert(!(await state()).seat)
 for(let i=0;i<7;i++){await p.evaluate(()=>lab.room(0));await hit('r');await pick('睡到明早')}
 let s=await state()
 console.log('auto',s.forum,'day',s.day,'season',s.season)
 assert.equal(s.season,2);assert.equal(Object.keys(s.forum).length,3);assert(Object.values(s.forum).every(f=>f.by===-1&&f.delegated&&f.settled))
 assert(trace.at(-1)[1]-trace[0][1]>140)
})
