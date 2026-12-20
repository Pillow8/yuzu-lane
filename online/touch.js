// A small control layer for the hosted edition. Existing action prompts remain authoritative.
if (touchLane) {
  document.body.classList.add('touchLane')
  const stick=document.createElement('div')
  stick.id='stick'
  stick.setAttribute('aria-label','拖动走路，推到底跑步')
  stick.innerHTML='<i></i>'
  const dock=document.createElement('div')
  dock.id='thumb'
  hud.append(stick,dock)
  const hints=document.getElementById('prompt')
  function tapKey(code){
    for(const type of ['keydown','keyup'])
      window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}))
  }
  function addButton(label,code){
    const b=document.createElement('button')
    b.textContent=label;b.dataset.code=code
    b.onclick=()=>tapKey(code)
    dock.append(b)
    return b
  }
  const indoor=addButton('屋里','KeyR'),decor=addButton('布置','KeyI')
  addButton('地图','KeyN');addButton('视角','KeyV')
  const jumpButton=addButton('跳','Space')
  const extra=addButton('更多','extra')
  extra.onclick=()=>{
    panel('街巷随身栏','左手拖动圆盘行走，推到底跑步。右手滑动画面转向，双指缩放。点底部提示进门、聊天或乘车。骑行时上下加减速，左右转向。',[
      ['灯下议事','Y'],['背包','B'],['街坊手账','J'],['全景','M'],['声音','L'],['挥手 / 车铃','G'],['城市研究','U'],['地下剖面','X'],['拍照','P'],['时间','T']
    ].map(([t,k])=>[t,()=>tapKey('Key'+k)]))
  }
  const layout=()=>{
    indoor.hidden=decor.hidden=!state.inRoom
    jumpButton.hidden=state.inRoom||!!aboard||ride
    stick.hidden=!!aboard||vista||slice
    for(let b of dock.children)if(b.dataset.code==='KeyV')b.textContent=aboard?'车窗':'视角'
  }
  // Avoid re-creating the element being pressed while the desktop HUD refreshes.
  const actions=document.createElement('div')
  actions.id='actions';hud.append(actions)
  let last=''
  function syncActions(){
    layout()
    const keys=[...hints.querySelectorAll('kbd')]
    hints.classList.toggle('replaced',keys.length>0)
    if(last===hints.innerHTML)return
    last=hints.innerHTML
    actions.replaceChildren()
    for(let k of keys){
      const b=document.createElement('button')
      b.textContent=(k.nextSibling?.textContent||k.textContent).trim().split('　')[0]
      b.dataset.key=k.textContent.trim()
      b.onclick=()=>tapKey('Key'+b.dataset.key)
      actions.append(b)
    }
  }
  new MutationObserver(syncActions).observe(hints,{childList:true})
  syncActions()
  let pointer=null
  const moving=new Set()
  function holdKey(code,on){
    if(on){held.add(code);moving.add(code)}
    else if(moving.delete(code))held.delete(code)
  }
  function resetStick(){
    pointer=null
    moving.forEach(code=>held.delete(code));moving.clear()
    stick.firstChild.style.transform=''
  }
  function move(e){
    if(pointer!==e.pointerId)return
    let rect=stick.getBoundingClientRect()
    let dx=e.clientX-rect.x-rect.width/2,dy=e.clientY-rect.y-rect.height/2
    const len=Math.hypot(dx,dy),r=rect.width*.33,scale=Math.min(1,r/(len||1))
    dx*=scale;dy*=scale
    stick.firstChild.style.transform='translate('+dx+'px,'+dy+'px)'
    holdKey('KeyA',dx<-.34*r);holdKey('KeyD',dx>.34*r)
    holdKey('KeyW',dy<-.34*r);holdKey('KeyS',dy>.34*r)
    holdKey('ShiftLeft',len>r*1.12)
  }
  stick.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;stick.setPointerCapture(pointer);move(e)}
  stick.onpointermove=move
  stick.onpointerup=stick.onlostpointercapture=stick.onpointercancel=e=>{if(pointer===e.pointerId)resetStick()}
  new MutationObserver(()=>{if(paper.open)resetStick()}).observe(paper,{attributes:true,attributeFilter:['open']})
  const fingers=new Map(),oldMove=pad.onpointermove
  function gap(){const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
  pad.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})})
  for(let name of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(name,e=>fingers.delete(e.pointerId))
  pad.onpointermove=e=>{
    if(e.pointerType!=='touch')return oldMove.call(pad,e)
    const prev=fingers.get(e.pointerId)
    if(!prev)return
    const start=fingers.size===2?gap():0
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(start){state.zoom=clamp(state.zoom+(start-gap())*.047,7.4,23.8);return}
    if(fingers.size===1)oldMove.call(pad,{pointerId:e.pointerId,buttons:1,movementX:e.clientX-prev.x,movementY:e.clientY-prev.y})
  }
  const clear=()=>{resetStick();fingers.clear()}
  addEventListener('blur',clear);document.addEventListener('visibilitychange',clear)
}
