const dir=process.env.RUN
require('./check.cjs')(async({p,open,press,wait,fs,tap})=>{
await open()
console.log(await p.title())
for(const fps of [0,1]){
 if(fps){await press('Escape');await p.click('[data-set=fps][data-id="1"]');await press('Escape')}
 for(const at of ['street','inside']){
 if(at==='inside')await press('e')
 await wait(1100)
 let val=await p.evaluate(()=>new Promise(resolve=>{
 let t0=performance.now(),last=0,prev=0,a=[]
 function run(t){let s=lane.state;if(s.steps!==prev){if(last)a.push(t-last);prev=s.steps;last=t}
 if(t-t0<5000)requestAnimationFrame(run);else{let gl=document.querySelector('#stage').getContext('webgl2');resolve({active:s.inRoom,eco:s.eco,rate:a.length*1000/a.reduce((a,b)=>a+b),draw:s.draw,calls:s.calls,tri:s.tri,device:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),gaps:a})}}
 requestAnimationFrame(run)
 }))
 let n=at+fps;fs.writeFileSync(dir+'/'+n+'.json',JSON.stringify(val))
 console.log(n,val.rate,val.device,val.eco,val.active,val.tri)
 await p.screenshot({path:dir+'/'+n+'.png'})
 if(at==='inside')await press('e')
 }
}
})
