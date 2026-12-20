require('./check.cjs')(async({p,open,state,press,wait,shot,assert,fs})=>{
 await require('./lab.cjs')(p,open)
 const results=[]
 for(let [i,code,x,z,dest] of [[0,'T1',-148,3.4,'联排'],[1,'B2',123,37.5,'公园'],[2,'F1',19,67.4,'南堤'],[3,'M1',0,45,'东郊折返站']]){
 await p.evaluate(([i,x,z])=>{lab.pos(x,z,i===3?2:0);lab.line(i,0)},[i,x,z]);await wait(355);await press('e');await wait(230)
 let q=await state();assert.equal(q.aboard,code)
 await press("v");await wait(2400);assert((await state()).onboard);await shot("inside-"+code);await press("v");await wait(3760);let mid=await state();assert.equal(mid.aboard,code)
 await shot('aboard-'+code)
 await p.waitForFunction(s=>document.querySelector('#prompt').textContent.includes(s+' 下车'),dest,{timeout:48000})
 await press('e');await wait(340);let end=await state();assert(!end.aboard)
 let a=[code,q.stops[i],mid.stops[i],end.x,end.z];console.log(a);results.push(a)
 }
 fs.writeFileSync(process.env.RUN+'/lines.json',JSON.stringify(results))
})
