require('./check.cjs')(async({p,open,wait,press,shot,assert,fs})=>{
 await require('./lab.cjs')(p,open)
 let d=await p.evaluate(()=>{
 let data=lab.pockets.map(([x,z,n,text,type,a,b])=>{
  lab.pos(-145,-21);let r=lab.route(x,z),[u,v]=r.at(-1)||[-145,-21]
  lab.pos(u,v);return {x,z,n,text,type,a,b,actions:lab.actions(),last:[u,v],r:r.length,invalid:r.filter(q=>!lab.valid(...q)).length}
 })
 return {data,h:Array.from({length:181},(_,i)=>Array.from({length:193},(_,j)=>+lab.terrain(j*2-192,i*2-192).toFixed(3)))}
 })
 fs.writeFileSync(process.env.RUN+'/visits.json',JSON.stringify(d.data,null,1));fs.writeFileSync(process.env.RUN+'/surface.json',JSON.stringify(d.h))
 console.log('misses',d.data.filter(a=>!a.actions.includes(a.n)||a.invalid))
})
