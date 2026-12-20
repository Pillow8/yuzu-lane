require('./check.cjs')(async({p,open,state,press,wait,shot,assert,fs})=>{
 await require('./lab.cjs')(p,open)
 const hit=async k=>{await press(k);await wait(178)}
 const pick=async t=>{await p.locator('dialog button').filter({hasText:t}).first().click();await wait(176)}
 const at=async(a,b,h=10)=>{await p.evaluate(([a,b,h])=>lab.pos(a,b,0,h),[a,b,h]);await wait(425)}
 const visit=async k=>{
 let [,a,b]=await p.evaluate(k=>lab.dest()[k],k)
 await at(a,b);await hit('e');assert.equal((await state()).roomId,k);await hit('r')
 }
 await visit(29);let v=(await state()).wallet[1];await pick('换领巾');assert((await state()).ribbon)
 await visit(30);await pick('洗晒外衣');assert.equal((await state()).wallet[1],v-11)
 await visit(25);await pick('买 柚子')
 await visit(0);await hit('Escape');await hit('i');await pick('煮柚子茶');assert.equal((await state()).item.柚子茶,1)
 let list=[[125,-31,'晚市','添隔屏'],[5,108,'钥匙','共用'],[-117,-125,'星期天','合摆']]
 for(let [a,b,n,m] of list){await at(a,b,18);await hit('y');await pick(n);await pick(m)}
 let start=await state()
 await visit(0);await pick('睡到明早');await p.reload();await p.waitForFunction(()=>window.lane?.state.steps>4)
 let end=await state()
 console.log(start.forum,end.forum,end.hearts[0],end.wallet)
 for(let [i,f] of Object.entries(end.forum)){
 assert.equal(f.settled,2);let id=[2,3,1][i]
 assert.equal(end.wallet[id],start.wallet[id]+f.amount)
 }
 assert.equal(Object.keys(end.forum).length,3)
 for(let [i,[a,b,n]] of list.entries()){await at(a,b,18);await shot('after'+i);await hit('y');await pick(n);await shot('result'+i);await hit('Escape')}
 await at(125,-31,18)
 for(let i of [0,1,2,3,4]){
 await hit('t');await p.click('[data-set=rain][data-id="'+i+'"]');await wait(310)
 let s=await state();console.log('weather',i,s.actors5);assert.equal(s.weather,i);await shot('weather'+i)
 }
})
