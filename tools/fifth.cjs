// Two real Chrome processes. The second opens the first's on-disk profile.
const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict'),os=require('node:os')
const profile=fs.mkdtempSync(os.tmpdir()+'/yuzu-test-'),R=process.env.RUN
;(async()=>{
 try{for(let round=0;round<2;round++){
 let b=await chromium.launchPersistentContext(profile,{viewport:{width:1440,height:900},executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"})
 try{
 let p=b.pages()[0],errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.setDefaultTimeout(6500)
 const wait=()=>p.waitForTimeout(260),shot=n=>p.screenshot({path:R+'/'+n+'.png'}),s=()=>p.evaluate(()=>lane.state),hit=async k=>{await p.keyboard.press(k);await wait()},pick=async n=>{await p.locator('dialog button').filter({hasText:n}).first().click();await wait()}
 await p.goto(process.env.URL||'http://127.0.0.1:8205/')
 await p.waitForFunction(()=>window.lane?.state.steps>8)
 if(!round){
 await hit('n')
 let names=await p.locator('button[data-go]').allTextContents()
 console.log('nav',names.length,names.filter((n,i)=>names.indexOf(n)!==i))
 assert.equal(names.length,new Set(names).size)
 await pick('东埠 · 往潮门');console.log(await p.innerText('dialog'));await hit('Escape')
 await hit('q')
 if(await p.isVisible('dialog'))await hit('Escape')
 await hit('e');assert((await s()).inRoom)
 await hit('i');await pick('矮凳');await shot('plan')
 await p.locator('[data-spot]').last().click();await wait()
 await hit('i');await pick('挪动');await pick('旋转')
 await hit('i');await pick('墙裙')
 await hit('i');await pick('地板')
 await hit('i');await pick('请朋友');console.log(await p.innerText('dialog'))
 await p.locator('dialog [data-option]').first().click();await wait();await shot('friend')
 await hit('Escape');await pick('保存与回读');await pick('另存 1')
 }else{
 let a=await s();console.log('restored',a.flat5[0]);assert(a.inRoom&&a.flat5[0].stuff[0].r===1&&a.flat5[0].wall===1&&a.flat5[0].floor===1&&a.flat5[0].guest)
 await hit('i');await pick('挪动');await pick('收进');assert(!(await s()).flat5[0].stuff[0])
 await hit('Escape');await pick('保存与回读');await pick('读取 1');await pick('确认回读')
 await p.waitForFunction(()=>window.lane?.state.steps>6&&lane.state.flat5[0].stuff[0]?.r===1)
 await hit('e');assert(!(await s()).inRoom)
 console.log('save resumed from slot')
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
 }}finally{fs.rmSync(profile,{recursive:true,force:true})}
 console.log('PASS')
})()
