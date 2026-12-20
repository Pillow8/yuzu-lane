// Movable objects are small independent groups. All coordinates stay in room space.
const occupiers5=[1,9,8,3,-1,0,2,-1,3,4,5,6,7], furnishings5=['柚木矮凳','条纹灯几','薄荷盆架','信笺小柜']
const scraps5=['套色试样','复诊 · 周三','送货顺序','海边录音','','夜班暗房','柚子酱配方','新家钥匙','潮汐手记','第一炉','今天轮我洗碗','图书归还日','交接本']
const mood5=[teal,rose,green,blue,rust,0x637893,0xdf9344,mint,0x576659,0xa36748,0xe19b70,0x538582,0x41617d]
function pad5(k){const f=(state.flat5[k]??={wall:0,floor:0,stuff:[null,null,null,null],extra:[]});if(!Array.isArray(f.extra))f.extra=[];return f}
function model5(p,i){
 let c=[rust,yolk,green,blue][i]
 for(let j of [-1,1])for(let n of [-1,1])cyl(p,wood,.206*j,.197,.168*n,.072,.39,.87)
 box(p,oak,0,.394,0,.575,.102,.484,.047,'wood')
 if(!i){
 box(p,rust,0,.471,0,.557,.086,.451,.04,'felt')
 box(p,wood,0,.653,-.217,.52,.36,.068,.033,'wood')
 }else if(i===1){
 cyl(p,teal,0,.55,0,.23,.22,.59);cyl(p,wood,0,.745,0,.054,.29)
 cyl(p,yolk,0,.896,0,.487,.33,.64,'felt')
 ring(p,cream,0,.78,0,.215,.023,true)
 }else if(i===2)planter(p,0,.45,0,.49)
 else{
 box(p,c,0,.648,0,.55,.45,.421,.044)
 for(let j of [-1,1]){
 flat(p,milk,0,.65+j*.105,.21,.47,.17,.04)
 ball(p,wood,0,.65+j*.105,.244,.07,.07,.056)
 }
 flat(p,cream,.04,.89,.05,.26,.027,.18).rotation.y=.31
 }
}
function dress5(k){
 if(occupiers5[k]==null||k===4)return
 const room=rooms[k],cfg=pad5(k),{o,walls}=room,[,,,w,d]=homes[k],accent=mood5[k]
 if(!room.props5){
 room.panel5=[];room.rugs5=[]
 let fixed=group(o)
 let rug=k===0?.92:min(1.4,w*.56)
 for(let j=-3;j<=3;j++){
 let a=flat(fixed,j%2?accent:cream,j*rug*.193,.108,d*.41,.18*rug,.011,.043)
 a.rotation.y=j%2?.4:-.4
 }
 const q=walls.find(t=>t.x===1).o
 let board=group(q,k<4?-d*.64:0,1.86,.221)
 box(board,bark,0,0,0,1.04,1.25,.077,.033,'wood')
 box(board,oak,0,0,.046,.96,1.16,.046,.02)
 sign(board,scraps5[k],0,.404,.101,.92,.236)
 for(let j of [-1,1]){
 let a=group(board,j*.204,-.08,.104)
 a.rotation.z=j*(.056+k*.013)
 flat(a,milk,0,0,0,.36,.51,.03)
 flat(a,j===1?accent:sea,0,.037,.021,.29,.33,.021)
 ball(a,yolk,j*.054,.09,.039,.112,.098,.017)
 ball(a,rust,0,.222,.046,.052,.052,.043)
 }
 kiln(board)
 if(k>=5){
 if(k===5||k===12){
 let rack=group(fixed,-w+1.72,0,-d+1.56)
 for(let i=-1;i<=1;i++){
 flat(rack,k===5?teal:rust,0,1.12,i*.68,.091,1.76,.674,'felt')
 flat(rack,cream,.051,1.84,i*.68,.013,.088,.675)
 }
 flat(rack,wood,0,2.11,0,.123,.126,2.28)
 rooms[k].blocks.push([-w+1.62,-d+.46,-w+1.83,-d+2.66])
 }
 if([6,8,9,10,11].includes(k)){
 let a=group(fixed,-w+.75,0,d-.97,-.13)
 if(k===6||k===9){
 for(let j=0;j<3;j++)basket5(a,.41,.09+j*.48,-.82,1+j%2)
 }else if(k===10){
 for(let s of [-1,1])rod(a,wood,[.42+s*.64,.09,-.94],[.42,2.55,-1.24],.11)
 box(a,cream,.42,1.54,-.97,1.44,1.46,.087)
 for(let j=-1;j<=1;j++)ball(a,j?green:rose,.42+j*.37,1.38+.21*j,-.902,.43,.57,.056)
 ball(a,yolk,.09,1.89,-.894,.259,.259,.061)
 }else if(k===11){
 for(let j=0;j<4;j++)box(a,j%2?oak:teal,.47,.3+.54*j,-.79,1.31,.5,.82,.076)
 for(let j=0;j<4;j++)flat(a,milk,.47,.3+.54*j,-.36,.29,.11,.05)
 }else{
 cyl(a,wood,.51,.79,-.77,.12,1.51)
 cyl(a,cream,.51,.157,-.77,.59,.15)
 cyl(a,yolk,.51,1.81,-.77,1.01,.73,.42,'felt')
 }
 rooms[k].blocks.push([-w+.6,d-2.39,-w+2.13,d-1.19])
 }

 let a=group(fixed,w-.8,.821,0)
 if([6,9,12].includes(k)){
 for(let j=-1;j<=1;j++){cyl(a,[rose,cream,teal][j+1],j*.252,.19,0,.224,.38);cyl(a,oak,j*.252,.39,0,.24,.068)}
 }else if([8,11].includes(k)){
 for(let j=0;j<5;j++)box(a,j%2?cream:accent,0,.043+j*.086,0,.57,.08,.39,.019).rotation.y=.087*j
 }else if(k===10){
 for(let j=-2;j<=2;j++)cyl(a,[sea,rose,oak,yolk,teal][j+2],j*.122,.142,0,.085,.285)
 }else{
 box(a,ink,0,.17,0,.57,.35,.22,.049);ring(a,cream,0,.187,.144,.128,.021);cyl(a,rose,.146,.363,0,.078,.037)
 }
 }
 kiln(fixed)
 for(let wall of walls){
 if(wall.z===1)continue
 let span=wall.x?d:w
 for(let [j,c] of [accent,0xc2755c,0x598783,0xcfa659].entries()){
 let p=group(wall.o)
 flat(p,c,0,.59,.106,span*2,.793,.022,'wood')
 flat(p,wood,0,1,.137,span*2,.066,.069,'wood')
 for(let u=-span+.29;u<span;u+=.55)flat(p,c,u,.599,.145,.045,.754,.047)
 kiln(p);room.panel5.push([p,j])
 }
 }
 for(let c of [0x905643,0xcdbb8d,0x798c80]){
 let a=group(o)
 for(let i=0;i<16;i++)flat(a,color(c,i%2?.97:1),0,.069,((i+.5)/8-1)*d,w*2,.014,d/8-.011,'wood')
 kiln(a);room.rugs5.push(a)
 }
 room.props5=furnishings5.map((_,i)=>{let a=group(o);model5(a,i);kiln(a);return a})
 }
 for(let [p,j] of room.panel5)p.visible=cfg.wall===j
 room.rugs5.forEach((a,j)=>a.visible=cfg.floor===j+1)
 room.props5.forEach((p,i)=>{
 let a=cfg.stuff[i];p.visible=!!a
 if(a){at(p,a.x,.085,a.z);p.rotation.y=a.r*P/2}
 })
 if(typeof buildFurnMesh==='function'){
 const sig=JSON.stringify(cfg.extra||[])
 if(room.extraSig5!==sig){
 room.extraSig5=sig
 if(room.extraGroup5)room.extraGroup5.removeFromParent()
 room.extraGroup5=group(o)
 for(const item of (cfg.extra||[])){
 const g=group(room.extraGroup5,item.x,.085,item.z,item.r*P/2)
 buildFurnMesh(g,item.id)
 }
 kiln(room.extraGroup5)
 }
 }
}
function overlaps5(k,x,z,rad,exclude=-1,excludeExtra=-1){
 let cfg=state.flat5[k]
 if(!cfg)return false
 const hitStuff=cfg.stuff.some((a,i)=>i!==exclude&&a&&abs(x-a.x)<.303+rad&&abs(z-a.z)<.303+rad)
 const hitExtra=(cfg.extra||[]).some((a,i)=>{
 if(i===excludeExtra||!a)return false
 if(typeof furnInfo==='function'&&furnInfo(a.id)?.flat)return false
 return abs(x-a.x)<.31+rad&&abs(z-a.z)<.31+rad
 })
 return hitStuff||hitExtra||!!(cfg.guest&&hypot(x-cfg.guest.x,z-cfg.guest.z)<rad+.26)
}
function spots5(k,i,excludeExtra=-1,ignoreBlocks=false){
 let [,,,w,d]=homes[k],out=[]
 for(let j=-Math.floor(d/.4);j<=Math.floor(d/.4);j++)
 for(let n=-Math.floor(w/.4);n<=Math.floor(w/.4);n++){
 let x=n*.4,z=j*.4
 if(abs(x)>w-.4||abs(z)>d-.4||abs(x)<.72&&z>d-1.66||hypot(state.x-x,state.z-z)<.82)continue
 if(!ignoreBlocks&&overlaps5(k,x,z,.36,i,excludeExtra))continue
 if(rooms[k].blocks.some(([a,b,c,e])=>x>a-.34&&x<c+.34&&z>b-.34&&z<e+.34))continue
 out.push({x,z,r:0})
 }
 return out
}
function moveExtra5(fid,idx=-1){
 let k=state.roomId,c=pad5(k),[,,,w,d]=homes[k]
 const info=furnInfo(fid)
 if(!info)return loft5()
 const cur=idx>=0?c.extra[idx]:null
 const spots=spots5(k,-1,idx,!!info.flat)
 let map='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-w,-d,w*2,d*2].join(' ')+'"><rect x="'+(-w)+'" y="'+(-d)+'" width="'+(2*w)+'" height="'+(2*d)+'" fill="#ddbb8d"/>'
 for(let [x,z,u,v] of rooms[k].blocks)map+='<rect fill="#926556" x="'+x+'" y="'+z+'" width="'+(u-x)+'" height="'+(v-z)+'"/>'
 for(let e of c.stuff)if(e)map+='<circle cx="'+e.x+'" cy="'+e.z+'" r=".29" fill="#446857"/>'
 c.extra.forEach((e,j)=>{map+='<circle cx="'+e.x+'" cy="'+e.z+'" r=".29" fill="'+(j===idx?'#b65232':'#2e6a7c')+'"/>'})
 map+='<circle cx="'+state.x+'" cy="'+state.z+'" r=".23" fill="#ffe393"/>'
 spots.forEach(({x,z},n)=>map+='<circle data-spot="'+n+'" style="cursor:pointer" fill="#fffae2" cx="'+x+'" cy="'+z+'" r=".156"/>')
 panel(info.name,'下方是门。黄色是你，白点可放置，红色为当前物件，青色为商店家具。'+map+'</svg>',[
 ...(cur?[['旋转 90°',()=>{cur.r=(cur.r+1)%4;dress5(k);save();moveExtra5(fid,idx)}],['收进仓库',()=>{c.extra.splice(idx,1);dress5(k);save();extraFurnMenu()}]]:[]),
 ['返回家具仓库',extraFurnMenu]])
 paper.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{
 const pos={id:fid,...spots[b.dataset.spot],r:cur?.r||0}
 if(idx>=0)c.extra[idx]=pos
 else if(c.extra.length<8)c.extra.push(pos)
 dress5(k);exit();save();tell('已摆好「'+info.name+'」')
 })
}
function extraFurnMenu(){
 let k=state.roomId,c=pad5(k)
 const owned=state.ownedFurn||[]
 if(!owned.length){
 return panel('商店家具仓库','还没有从「拾木旧物家具行」买过新家具。去白沙河北岸西段挑几件吧！',[
 ['带路去拾木旧物家具行',()=>{exit();pin('拾木旧物家具行',FURN_SHOP_X,FURN_SHOP_Z+4.6,true)}],
 ['返回安顿菜单',loft5],
 ])
 }
 const opts=owned.map(fid=>{
 const info=furnInfo(fid)
 const idx=c.extra.findIndex(x=>x.id===fid)
 return [(idx>=0?'✓ 挪动/转向 ':'+ 摆放 ')+(info?.name||fid),()=>{
 if(idx<0&&c.extra.length>=8)return tell('本间屋子商店家具已摆满 8 件（总计 12 件），先收起一件再摆吧！')
 moveExtra5(fid,idx)
 }]
 })
 opts.push(['返回安顿菜单',loft5])
 panel(`商店家具 · 本屋已摆 ${c.extra.length} / 8 件`,`本屋共可摆放 4 件基础家具 + 8 件商店家具（总计 12 件）。点选即可在平面图上放置或旋转。`,opts)
}
function move5(i){
 let k=state.roomId,c=pad5(k),[,,,w,d]=homes[k],a=c.stuff[i],spots=spots5(k,i)
 let map='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-w,-d,w*2,d*2].join(' ')+'"><rect x="'+(-w)+'" y="'+(-d)+'" width="'+(2*w)+'" height="'+(2*d)+'" fill="#ddbb8d"/>'
 for(let [x,z,u,v] of rooms[k].blocks)map+='<rect fill="#926556" x="'+x+'" y="'+z+'" width="'+(u-x)+'" height="'+(v-z)+'"/>'
 for(let [j,e] of c.stuff.entries())if(e)map+='<circle cx="'+e.x+'" cy="'+e.z+'" r=".29" fill="'+(i===j?'#b65232':'#446857')+'"/>'
 map+='<circle cx="'+state.x+'" cy="'+state.z+'" r=".23" fill="#ffe393"/>'
 spots.forEach(({x,z},n)=>map+='<circle data-spot="'+n+'" style="cursor:pointer" fill="#fffae2" cx="'+x+'" cy="'+z+'" r=".156"/>')
 panel(furnishings5[i],'下方是门。黄色是你，白点可放置，红色为当前物件。'+map+'</svg>',[
 ...(a?[['旋转 90°',()=>{a.r=(a.r+1)%4;dress5(k)}],['收进柜子',()=>{c.stuff[i]=null;dress5(k)}]]:[]),['其他物件',loft5]])
 paper.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{
 c.stuff[i]={...spots[b.dataset.spot],r:a?.r||0};dress5(k);exit();save()
 })
}
let guest5
function visitor5(){
 let a=state.inRoom&&state.flat5[state.roomId]?.guest
 if(guest5)guest5.visible=false
 if(!a)return
 if(a.day!==state.day||a.until<state.time){delete state.flat5[state.roomId].guest;return}
 if(!guest5||guest5.person!==a.id){
 guest5?.removeFromParent()
 guest5=citizen(inside,a.id);streamRig(guest5);guest5.person=a.id
 }
 guest5.visible=true;at(guest5,a.x,.081,a.z)
 guest5.rotation.y=atan2(state.x-a.x,state.z-a.z)
 guest5.act(elapsed,0,.033,'talk')
}
function loft5(){
 let k=state.roomId
 if(!state.inRoom||occupiers5[k]==null||k===4)return tell('到住宅里再按 I。')
 if(!canDecorate())return panel(homes[k][0],scraps5[k]+' · 拜访时请保留原样。')
 if(seat)rise()
 let c=pad5(k)
 panel('安顿下来',`本屋可摆 4 件基础家具 + 8 件「拾木家具行」添置家具（共 12 件）。更换墙裙保留原有窗框。`,[
 ...furnishings5.map((n,i)=>[(c.stuff[i]?'挪动 ':'摆放 ')+n,()=>move5(i)]),
 [`🪑 商店家具（已摆 ${c.extra.length}/8 · 库存 ${(state.ownedFurn||[]).length}）`,extraFurnMenu],
 ['更换墙裙',()=>{c.wall=(c.wall+1)%4;dress5(k)}],['更换地板',()=>{c.floor=(c.floor+1)%4;dress5(k)}],
 ['煮柚子茶',()=>{if(!state.item.柚子)return tell('需要一颗柚子。');mark('柚子',-1);mark('柚子茶');tickClock(.25);pose('sip');tell('留了一杯茶。')}],
 ['读一会儿',()=>{let book=['旧画报','两岸之间'].find(n=>state.item[n]);if(!book)return tell('带一本馆藏或旧画报回来吧。');tickClock(.25);pose('read',8);tell(book+' · '+bios[state.id][7],7)}],
 [c.guest?'送客':'请朋友喝茶',()=>{
 if(c.guest){delete c.guest;return}
 let known=state.memories.flatMap((m,i)=>i!==state.id&&m.days.length?[[who(i),()=>{
 let a=spots5(k,-1).sort((a,b)=>hypot(a.x,a.z)-hypot(b.x,b.z))[0]
 if(!a)return tell('给朋友留点空位。')
 c.guest={...a,id:i,day:state.day,until:state.time+1};m.visits++;tell(who(i)+' · '+bios[i][6],6)
 }]]:[])
 panel('来坐一小时',known.length?'朋友来坐一小时，最晚到午夜。':'先出门聊聊，认识一位邻居。',known)
 }]])
}
function slots5() {
  if (!save()) return;
  const opts = [], warnings = [];
  for (const i of [1, 2]) {
    const name = key + "." + i;
    let raw, snapshot;
    try {
      raw = localStorage.getItem(name);
      if (raw !== null) snapshot = readSave(raw);
    } catch {
      warnings.push("第 " + i + " 槽损坏或不可读，已跳过。");
    }
    opts.push(["另存 " + i + (raw !== null ? " · 覆盖旧记录" : ""), () => {
      function write() {
        try {
          const current = localStorage.getItem(key);
          readSave(current);
          localStorage.setItem(name, current);
          tell("已保存到 " + i);
        } catch { tell("未能保存，请检查浏览器存储。"); }
      }
      if (raw !== null) panel("覆盖第 " + i + " 份记录？", "此操作无法撤销。", [["确认覆盖", write]]);
      else write();
    }]);
    if (!snapshot) continue;
    opts.push(["读取 " + i + " · " + who(snapshot.id) + " 第" + snapshot.day + "天", () =>
      panel("回到这一天？", "会替换当前的自动进度。", [["确认回读", () => {
        try {
          const current = localStorage.getItem(name);
          if (current !== raw) return tell("存档已变动，请重新打开存档抽屉。");
          localStorage.setItem(key, JSON.stringify(readSave(current)));
          loading5 = true;
          location.reload();
        } catch { tell("第 " + i + " 槽无法读取，已保留自动进度。"); }
      }]])]);
  }
  panel("存档抽屉", "此浏览器与地址下有一个自动进度、两份手动记录。" + warnings.join(" "), opts);
}
