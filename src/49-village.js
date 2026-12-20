// The 3 public dilemmas are resolved by the following morning, even if neglected.
const forums5=[
 ["晚市收摊以后",125,-31,2,"孩子窗下只剩收摊声，汤面摊却靠夜班客维持生意。","收掉两张外桌","保留夜宵，添隔屏","留了一条安静的回家路，陆岚少卖了几碗面。","添了木隔屏，夜班人还有地方吃饭。",-8,6],
 ["河边的钥匙",5,108,3,"堤岸业主在讨论门前的空地。院里想清静，散步的人想看水。","共用休憩角","留下私家庭院","周岑分担了靠椅和养护费用。","庭院多了一排盆栽，岸边仍没有休息的地方。",-16,0],
 ["旧厂的星期天",-117,-125,1,"版画师想合租一个摊位，厂里打算按整天收费。","合摆印刷桌","给旧机器让路","多了印刷桌，许渔收到第一笔摊位分成。","留出检修道，花了点钱换零件。",12,-5]
]
function civic5(i){
 let [name,x,z,id,text,a,b,yes,no]=forums5[i],f=state.forum[i]
 panel(name,f?(f.settled?(f.choice?no:yes)+'　'+who(id)+' 的随身钱变化 '+f.amount+' C':"明早再来，大家还在商量。"):text,
 f?[["读一遍旧议题",()=>tell(text,6)]]:[a,b,"留给邻居决定"].map((label,k)=>[label,()=>{
 state.forum[i]={choice:k,day:state.day,by:state.id}
 tell("等明天街坊回话。")
 }]))
}
function settle5(){
 forums5.forEach(([name,x,z,id,text,a,b,yes,no,m,n],i)=>{
 let f=state.forum[i]
 if(!f&&state.day>=i+3)f=state.forum[i]={choice:2,day:state.day-1,by:-1}
 if(!f||f.settled||f.day>=state.day)return
 if(f.choice===2){f.delegated=true;f.choice=Number(stamp5(id,state.day)>.46)}
 let delta=f.choice?n:m
 f.amount=max(delta,-state.wallet[id]);state.wallet[id]+=f.amount
 f.settled=state.day;state.memories[id].news=f.choice?no:yes
 })
}
function evening5(){
 for(let [i,[,x,z]] of forums5.entries()){
 for(let k=0;k<2;k++)routine5(x+2.66,z-1.56,()=>{
 let a=state.forum[i];return a?.settled&&a.choice===k
 },p=>{
 if(i===0&&k)for(let j=-2;j<=2;j++)flat(p,j%2?teal:mint,j*.42,.87,0,.4,1.73,.14,'wood')
 else if(i===1&&k||i===0&&!k)for(let j=-1;j<=1;j++)planter(p,j,.03,0,.74)
 else if(i===2&&k){ring(p,ink,0,.62,0,.56,.12);basket5(p,1,0,0,0)}
 else{
 flat(p,wood,0,.46,0,2.31,.19,.67,'wood')
 for(let j of [-1,1])flat(p,teal,j*.81,.2,0,.17,.47,.57)
 if(i===2)basket5(p,0,.56,0,0)
 }
 })
 }
}
const friends5=[8,6,5,4,7,2,1,4,0,6], stops5=[0,2,6,7,12,3,4,8,1,20]
function hearts5(){
 const t=state.time,key=state.day*96+Math.floor(t*4),w=state.weather
 if(key===state.thoughtAt&&w===state.lastSky)return
 state.lastSky=w
 let changed=key!==state.thoughtAt
 state.thoughtAt=key
 for(let i=0;i<10;i++){
 let b=state.hearts[i],job=window.diary.days[i],busy=job[0]<job[1]?t*60>=job[0]&&t*60<job[1]:t*60>=job[0]||t*60<job[1]
 if(changed){
 b.food=min(1,b.food+.071);b.company=min(1,b.company+.048);b.rest=min(1,b.rest+(busy?.066:.032))
 }
 const shy=stamp5(i,2),afford=state.wallet[i]>12,friend=friends5[i]
 let rank=[['吃饭',b.food+(afford?.08:-.27)],['歇脚',b.rest+(w===1?.17:0)],['找'+who(friend),b.company+shy*.15],['逛街',.35+stamp5(key,i)*.24]]
 rank.sort((a,b)=>b[1]-a[1])
 let choice=busy?'当班':(t<5.5||t>22.5)?'睡觉':w===1&&shy<.54?'避雨':rank[0][0]
 b.mood=b.rest>.84?'困倦':choice==='避雨'?'惦记天气':b.company>.78?'想见朋友':'自在'
 b.what=choice;b.place=stops5[i]
 if(choice.startsWith('找'))b.place=stops5[friend]
 if(changed){
 if(choice==='吃饭')b.food=.08
 if(choice==='歇脚'||choice==='睡觉')b.rest=.11
 if(choice.startsWith('找')){b.company=.09;b.met=state.day;b.bond++;b.last='第'+state.day+'天想去找'+who(friend)}
 b.recent.push([key,choice]);if(b.recent.length>12)b.recent.shift()
 }
 }
}
function errand5(i,t){
 let b=state.hearts[i]
 if(!b||['当班','睡觉'].includes(b.what)||t%1>.34)return
 let [x,z]=pockets[b.place]
 return {x:x+(i%2?.95:-.92),y:-z-(b.what==='避雨'?.24:1.19),custom:b.what==='吃饭'?'sip':b.what==='歇脚'?'read':b.what==='逛街'?'shop':'talk'}
}
function local5(){
 let [x,z]=state.inRoom?homes[state.roomId].slice(1):[state.x,state.z]
 let items=[]
 for(let [i,[name,u,v]] of forums5.entries()){
 let dist=hypot(u-x,v-z),a=state.forum[i]
 items.push([name+' · '+(a?.settled?'已回信':a?'商议中':Math.round(dist)+' m'),()=>{
 if(a||dist<6)civic5(i)
 else if(state.inRoom||state.layer||aboard)tell('先回街上，再跟走到现场。')
 else pin(name,u,v,true)
 }])
 }
 let neighbours=state.hearts.map((m,i)=>who(i)+'　'+m.what+' · '+m.mood+(state.memories[i].news?'　'+state.memories[i].news:'')).join('<br>')
 panel('灯下议事簿','到现场六米内再决定。不参加的议题从第三天开始逐个交给邻居。<p>'+neighbours+'</p>',items)
}
