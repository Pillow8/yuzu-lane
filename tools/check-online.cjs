const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict')
const R=process.env.RUN,url=process.argv[2]||require('url').pathToFileURL(require('path').resolve('online/index.html')).href
;(async()=>{
// A single-process browser cannot recreate its renderer after the last page closes.
for(const mobile of [true,false]){
 const b=await chromium.launch(require('./chrome.cjs'))
 try{
 const p=await b.newPage({hasTouch:mobile,isMobile:mobile,viewport:mobile?{width:844,height:390}:{width:1366,height:768},deviceScaleFactor:mobile?2:1})
 p.setDefaultTimeout(process.env.COZY_SINGLE_PROCESS ? 60000 : 20000)
 const err=[]
 p.on('pageerror',e=>{err.push(e.message);console.log(e.message)})
 const state=()=>p.evaluate(()=>lane.state),wait=n=>p.waitForTimeout(n),shot=name=>p.screenshot({path:R+'/'+name+'.png'})
 const response=await p.goto(url)
 assert(response.ok());assert((await response.body()).equals(fs.readFileSync('online/index.html')))
 await p.waitForFunction(()=>window.lane?.state.steps>8)
 console.log(url,mobile,(await state()).draw,(await state()).quality)
 if(mobile){
 const tap=async k=>{await p.tap(k);await wait(320)}
 await shot('street');await tap('[data-key=E]');assert((await state()).inRoom)
 await tap('[data-code=KeyI]');assert(await p.isVisible('dialog'));await tap('#done');await tap('[data-key=E]')
 assert(!(await state()).inRoom);await tap('[data-code=KeyN]');await shot('guide');await tap('#done')
 const cdp=await p.context().newCDPSession(p)
 const fire=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
 const a=await p.locator('#stick').boundingBox(),x=a.x+a.width/2,y=a.y+a.height/2
 let start=await state()
 await fire('touchStart',[{x,y}]);await fire('touchMove',[{x:x+40,y}]);await wait(750);await fire('touchEnd',[])
 let s=await state()
 console.log('moved',Math.hypot(start.x-s.x,start.z-s.z));assert(Math.hypot(start.x-s.x,start.z-s.z)>.3)
 await fire('touchStart',[{x:510,y:165}]);await fire('touchMove',[{x:427,y:165}]);await fire('touchEnd',[])
 await wait(200);assert(Math.abs((await state()).yaw-s.yaw)>.05)
 await p.setViewportSize({width:390,height:844});await wait(670);await shot('phone');await tap('[data-code=extra]');await tap('button[data-option="0"]');assert((await p.innerText('dialog')).includes('灯下议事簿'));await tap('#done')
 }else{assert.equal(await p.locator('#stick').count(),0);await p.keyboard.press('e');await wait(460);assert((await state()).inRoom);await shot('desktop')}
 assert.deepEqual(err,[]);await p.close()
 }finally{await b.close()}
}
console.log('PASS')
})()
