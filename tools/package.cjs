const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('child_process'),{pathToFileURL}=require('url')
require('./check.cjs')(async({p,wait,press,state,shot,assert})=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'yuzu-deploy-'))
 try{
 execFileSync('unzip',['-q','Yuzu-V-Web.zip','-d',tmp])
 await p.goto(pathToFileURL(path.join(tmp,'index.html')).href)
 await p.waitForFunction(()=>window.lane?.state.steps>6)
 console.log(await p.title(),(await state()).draw)
 await shot('newFolder');await press('e');await wait(580)
 assert((await state()).inRoom);await press('i');await wait(150);assert(await p.isVisible('dialog'))
 await press('Escape');await press('e');await wait(360)
 assert(!(await state()).inRoom)
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
})
