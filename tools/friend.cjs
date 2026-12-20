require('./check.cjs')(async(t)=>{
 const {p,open,press,wait,assert,shot,state}=t
 const {walk,hit,use}=require('./live.cjs')(t)
 const pick=async s=>{await p.locator('dialog button').filter({hasText:s}).first().click();await wait(195)}
 await open();await wait(1200)
 console.log(await p.innerText('#prompt'))
 await hit('q');await shot('friend');await pick('听听有什么能帮忙');await hit('Escape')
 let v=await state(),i=v.memories.findIndex(m=>m.asked)
 assert.equal(i,8)
 await walk('早安便利店');await use();assert.equal((await state()).roomId,4)
 for(let j=0;j<2;j++){await hit('r');await pick('豆乳面包')}
 await use();await walk('16 号印刷间')
 console.log(await p.innerText('#prompt'))
 await hit('q');await pick('捎来豆乳面包');await shot('stamp');await hit('Escape')
 await hit('q');await pick('送个小礼物');await pick('豆乳面包')
 let g=await state();console.log(g.memories[i],g.wallet[1]);assert(g.memories[i].done&&g.memories[i].gifts.length)
 await hit('e');await hit('r');await pick('换一件外套');assert((await state()).coat===1)
 let saved=p.waitForEvent('download');await hit('p');console.log((await saved).suggestedFilename())
})
