module.exports=({p,press,state,wait,assert})=>{
 const hit=async k=>{await press(k);await wait(200)}
 const walk=async text=>{
 await hit('n');await p.locator('button[data-go]').filter({hasText:text}).first().click()
 await p.locator('button[data-option="1"]').click()
 await p.waitForFunction(()=>!lane.state.auto,null,{timeout:155000})
 await wait(230)
 let q=await state()
 console.log('walk',text,q.x,q.z,await p.innerText('#prompt'))
 }
 async function use(){await hit('e');let a=await state();console.log('E',a.inRoom,a.layer,a.aboard,await p.innerText('#prompt'))}
 async function ride(code,stop){
 await p.waitForFunction(()=>document.querySelector('#prompt').textContent.includes("上车"),null,{timeout:119000})
 await use();assert.equal((await state()).aboard,code)
 await wait(7100)
 await p.waitForFunction(s=>document.querySelector('#prompt').textContent.includes(s+' 下车'),stop,{timeout:132000})
 await use();assert(!(await state()).aboard)
 }
 async function point(a){
 let yaw=(await state()).yaw,d=Math.atan2(Math.sin(yaw-a),Math.cos(yaw-a))
 await p.mouse.move(720,350);await p.mouse.down();await p.mouse.move(720+Math.round(d/.006),350,{steps:6});await p.mouse.up()
 }
 async function go(x,z){
 for(let j=0;j<6;j++){
 let a=await state(),d=Math.hypot(x-a.x,z-a.z)
 if(d<.29)break
 await point(Math.atan2(a.x-x,a.z-z))
 await p.keyboard.down('w');await wait(d*442);await p.keyboard.up('w')
 }
 await wait(270);let a=await state();console.log('step',a.x,a.z,await p.innerText('#prompt'))
 }
 return {hit,walk,use,ride,point,go}
}
