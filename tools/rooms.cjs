require('./check.cjs')(async({p,open,wait,press,shot,state,assert,fs})=>{
 await require('./lab.cjs')(p,open)
 let homes=await p.evaluate(()=>lab.dest())
 await press('h')
 const results=[]
 for(let [i,[n,x,z]] of homes.entries()){
 await p.evaluate(([x,z])=>{lab.opts.mask=7;lab.pos(x,z)},[x,z]);await wait(375)
 await press('e');await wait(317)
 let q=await state()
 results.push([i,n,q.inRoom,q.roomId])
 console.log(i,n,q.inRoom,q.roomId)
 if(!q.inRoom||q.roomId!==i)continue
 await shot('room-'+i)
 await press('r');await wait(150)
 assert(await p.isVisible('dialog'))
 await press('Escape');await press('e');await wait(150)
 assert(!(await state()).inRoom)
 }
 fs.writeFileSync(process.env.RUN+'/rooms.json',JSON.stringify(results))
 await p.evaluate(()=>{lab.opts.mask=0;lab.pos(26.5,32)})
 await press('x');await wait(600);await shot('section');await press('x')
 for(let [key,x,z] of [['bikeRoom',-51,32],['cistern',44,29],['westLift',-24,32]]){
 await p.evaluate(([x,z])=>lab.pos(x,z),[x,z]);await press('e');await wait(475)
 let q=await state();console.log(key,q.layer);assert(q.layer>0);await shot(key)
 await press('e');await wait(360);assert.equal((await state()).layer,0)
 }
},1440,900)
