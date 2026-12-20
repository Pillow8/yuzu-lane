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
  function addButton(label,code){
    const b=document.createElement('button')
    b.textContent=label;b.dataset.code=code
    b.onclick=()=>tapKey(code)
    dock.append(b)
    return b
  }
  const indoor=addButton('屋里','KeyR'),decor=addButton('布置','KeyI')
  addButton('地图','KeyN');const viewButton=addButton('视角','KeyV')
  const lock=addButton('锁视角','KeyK')
  const jumpButton=addButton('跳','Space')
  const extra=addButton('更多','extra')
  extra.onclick=()=>{
    const wNames=['☀️ 晴天','🌧️ 细雨','🌈 雨后彩虹','⛅ 多云','🌫️ 晨雾']
    const items=[
      ['🗺️ 全城全景',()=>tapKey('KeyM')],
      ['🕒 时间光照',()=>tapKey('KeyT')],
      [(wNames[state.weather||0]||'☀️ 天气')+'（点击切换）',()=>{state.weather=((state.weather||0)+1)%3;state.rain=state.weather===1;save();redraw();tell('天气已切换为 '+wNames[state.weather]);exit()}],
      ['📷 拍立得拍照',()=>tapKey('KeyP')],
      ['👋 挥手 / 车铃',()=>tapKey('KeyG')],
      ['🏠 回到 16 号门前',()=>{if(state.inPark)exitOasis('south');else if(state.inAqua)exitAquariumWorld();else if(state.inRoom)enter(false);locate(-145,-22);invalidateCamera();tell('已回到柚灯里 16 号门前');exit()}],
      ['🐾 生物手账',()=>faunaBook()],
      ['🐟 白沙水族图鉴',()=>aquaBook()],
      ['👗 自由换装衣橱',()=>openWardrobe(false)],
      ['🎒 随身背包',()=>tapKey('KeyB')],
      ['📒 街坊手账',()=>tapKey('KeyJ')],
      ['🕯️ 灯下议事',()=>tapKey('KeyY')],
      [state.curveWorld?'🌐 滚筒地平线：开':'🌐 滚筒地平线：关',()=>{state.curveWorld=!state.curveWorld;save();redraw();tell(state.curveWorld?'已开启滚筒地平线':'已关闭滚筒地平线');exit()}],
      [state.comfort?'🌿 防晕舒适：已开':'🌿 防晕舒适：关',()=>{state.comfort=!state.comfort;invalidateCamera();save();redraw();tell(state.comfort?'已开启防晕舒适模式':'已关闭防晕舒适模式');exit()}],
      ['🔊 声音与音量',()=>tapKey('KeyL')],
      ['🏙️ 城市研究',()=>tapKey('KeyU')],
      ['🚇 地下剖面',()=>tapKey('KeyX')],
      ['🖼️ 净屏观景',()=>{exit();tapKey('KeyH')}]
    ]
    sheet('🧭 街巷随身栏',
      '<p>左手推圆盘行走（推到底亮金圈奔跑），右手滑动转向、双指缩放；点弹窗外空白处可快速关闭。</p>' +
      '<h3>🌤️ 出行与氛围</h3><div class="tiles">' + items.slice(0,6).map(([t],i)=>`<button data-tm="${i}">${t}</button>`).join('') + '</div>' +
      '<h3>📖 手账与装扮</h3><div class="tiles">' + items.slice(6,12).map(([t],i)=>`<button data-tm="${i+6}">${t}</button>`).join('') + '</div>' +
      '<h3>✨ 画面与舒适设置</h3><div class="tiles">' + items.slice(12).map(([t],i)=>`<button data-tm="${i+12}">${t}</button>`).join('') + '</div>'
    )
    paper.querySelectorAll('[data-tm]').forEach(el=>el.onclick=()=>items[+el.dataset.tm][1]())
  }
  const layout=()=>{
    indoor.hidden=!state.inRoom
    decor.hidden=!canDecorate()
    lock.hidden=!!aboard||slice
    syncLock(lock,lock)
    jumpButton.hidden=state.inRoom||!!aboard||ride
    stick.hidden=!!aboard||vista||slice
    const label=aboard?'车窗':'视角'
    if(viewButton.textContent!==label)viewButton.textContent=label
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
  function resetStick(){
    pointer=null
    clearJoy()
    stick.classList.remove('running')
    stick.firstChild.style.transform=''
  }
  function move(e){
    if(pointer!==e.pointerId)return
    const rect=stick.getBoundingClientRect(),r=rect.width*.33
    const dx=e.clientX-rect.x-rect.width/2,dy=e.clientY-rect.y-rect.height/2
    const len=Math.hypot(dx,dy),mag=Math.min(1,len/r)
    const scale=Math.min(1,r/(len||1))
    stick.firstChild.style.transform='translate('+dx*scale+'px,'+dy*scale+'px)'
    if(mag<=.14){stick.classList.remove('running');return clearJoy()}
    const gain=(mag-.14)/(.86*len)
    joy.x=dx*gain
    joy.y=-dy*gain
    joy.run=joy.run?mag>.84:mag>=.92
    stick.classList.toggle('running',joy.run)
    joy.active=true
  }
  stick.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;stick.setPointerCapture(pointer);move(e)}
  stick.onpointermove=move
  stick.onpointerup=stick.onlostpointercapture=stick.onpointercancel=e=>{if(pointer===e.pointerId)resetStick()}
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
    if(start){const camera=activeCamera();camera.zoom=clamp(camera.zoom+(start-gap())*.047,7.4,23.8);return}
    if(fingers.size===1)oldMove.call(pad,{pointerId:e.pointerId,buttons:1,movementX:e.clientX-prev.x,movementY:e.clientY-prev.y})
  }
  resetTouch=()=>{resetStick();fingers.clear()}
  syncTouch=layout
}
