require('./check.cjs')(async({p,open,state,press,wait,shot,fs})=>{
 await require('./lab.cjs')(p,open)
 await press('n');await shot('map');await press('Escape');await press('u');await shot('study')
 await p.click('[data-set=policy][data-id="2"]');await press('Escape')
 let data=await p.evaluate(()=>{
 const rooms=lab.dest(),buildings=lab.list()
 lab.pos(-145,-21)
 let paths=[...atlas.places.map(a=>[a.name,a.entry[0],-a.entry[1]]),...rooms].map(([n,x,z])=>{
 let a=lab.route(x,z),end=a.at(-1)||[-145,-21]
 return [n,a.length,Math.hypot(end[0]-x,end[1]-z).toFixed(2),a.filter(([x,z])=>!lab.valid(x,z)).length]})
 let probes=rooms.map(([n,x,z],i)=>{lab.pos(x,z);let a=lab.actions();lab.room(i);return [n,a[0],lab.actions()[0]]})
 return {paths,probes,rooms,buildings}
 })
 fs.writeFileSync(process.env.RUN+'/audit.json',JSON.stringify(data,null,2));console.log(data.paths.filter(a=>a[2]>1.5||a[3]),data.probes)
 await press('Escape')
})
