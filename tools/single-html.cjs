const { chromium }=require('playwright-core'),fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),{pathToFileURL}=require('url'),assert=require('assert/strict')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'柚灯里 Windows ')),archive='Yuzu-Lane-V-Windows.zip',R=process.env.RUN
;(async()=>{
try{
 fs.mkdirSync(path.join(tmp,'Yuzu-Lane-V'));fs.copyFileSync('Play.html',path.join(tmp,'Yuzu-Lane-V','Play.html'));assert.deepEqual(fs.readdirSync(path.join(tmp,'Yuzu-Lane-V')),['Play.html'])
 const play=path.join(tmp,'Yuzu-Lane-V','Play.html'),url=pathToFileURL(play).href
 console.log(require('crypto').createHash('sha256').update(fs.readFileSync(play)).digest('hex'))
 assert(fs.readFileSync(play,'utf8').includes(fs.readFileSync('dist/lane.js','utf8')))
 const errors=[],web=[]
 for(let i=0;i<2;i++){
  const b=await chromium.launchPersistentContext(path.join(tmp,'profile'),{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',offline:true,viewport:{width:1366,height:768}})
  try{
   const p=b.pages()[0]
   p.setDefaultTimeout(16000)
   p.on('pageerror',e=>errors.push(e.message))
   p.on('request',r=>{if(r.url()!==url&&!r.url().startsWith('data:'))web.push(r.url().slice(0,100))})
   const hit=async k=>{await p.keyboard.press(k);await p.waitForTimeout(225)}
   const pick=async t=>{await p.locator('dialog button').filter({hasText:t}).first().click();await p.waitForTimeout(180)}
   await p.goto(url)
   await p.waitForFunction(()=>window.lane?.state.steps>8)
   console.log('offline',await p.evaluate(()=>[navigator.platform,navigator.onLine,lane.state.inRoom,lane.state.quality,lane.state.tri]))
   assert.equal(await p.evaluate(()=>navigator.onLine),false)
   assert((await p.evaluate(()=>lane.state.tri))>10000)
   if(!i){
    await p.screenshot({path:R+'/street.png'})
    await hit('e')
    assert(await p.evaluate(()=>lane.state.inRoom))
    await hit('i');await pick('矮凳');await p.locator('[data-spot]').last().click()
    await hit('Escape');await pick('保存与回读');await pick('另存 1')
   }else{
    assert(await p.evaluate(()=>lane.state.inRoom&&!!lane.state.flat5[0].stuff[0]&&!!localStorage.getItem('Cozy.World.5.1')))
    await p.screenshot({path:R+'/restored.png'})
    await hit('e');assert(!(await p.evaluate(()=>lane.state.inRoom)))
    await hit('n');assert(await p.locator('button[data-go]').count()>70)
    await hit('Escape');await p.keyboard.down('w');await p.waitForTimeout(550);await p.keyboard.up('w')
   }
  }finally{await b.close()}
 }
 console.log({errors,web});assert.deepEqual(errors,[]);assert.deepEqual(web,[]);console.log('PASS')
}finally{fs.rmSync(tmp,{force:true,recursive:true})}
})()
