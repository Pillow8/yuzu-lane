const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),{pathToFileURL}=require('url')
require('./check.cjs')(async({p,wait,press,shot})=>{
 let root=path.resolve(process.argv[2]||'.'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'yuzu-standalone-'))
 try{
 for(let single of [false,true]){
 let target=path.join(root,single?'Gallery-Self.html':'Gallery.html')
 if(single){let copy=path.join(tmp,'测试 图册.html');fs.copyFileSync(target,copy);target=copy}
 await p.goto(pathToFileURL(target).href)
 let results=await p.evaluate(async()=>{
 let errors=[],a=[...document.querySelectorAll("img[src]")],external=[]
 for(let el of a){
 if(!el.src.startsWith('data:'))external.push(el.getAttribute('src').slice(0,65))
 el.loading='eager'
 try{await el.decode()}catch{errors.push(el.alt)}
 }
 for(let x of document.links)if(x.hash&&!document.querySelector(x.hash))errors.push(x.hash)
 return {images:a.length,errors,external:external.length}
 })
 console.log('single',single,results);assert(!results.errors.length&&results.images>=115)
 if(single)assert.equal(results.external,0)
 await p.locator('header figure button').click()
 await press('ArrowRight');assert((await p.innerText('#cap')).startsWith('2 /'))
 await p.click('#prev');assert((await p.innerText('#cap')).startsWith('1 /'))
 await press('Escape')
 await p.click('nav a[href="#pairs"]');await wait(260);await shot(single?'self':'pairs')
 await p.click('#pairs figure:nth-child(2) button');await p.click('#next');await p.click('#quit')
 if(!single){
 await p.click('a[href="#film"]');await p.locator('video').evaluate(async a=>{a.muted=true;await a.play()})
 await wait(1100);assert(await p.locator('video').evaluate(a=>a.currentTime>.24&&a.videoWidth===1280))
 }
 await p.click('footer a');await wait(160)
 await p.setViewportSize({width:390,height:844})
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1))
 await shot('small'+single)
 await p.setViewportSize({width:1440,height:900});await p.evaluate(()=>scrollTo(0,0));await shot('cover'+single)
 }
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
})
