"""Two offline editions from the same untouched game frames. No image compositing."""
from pathlib import Path
from html import escape as esc
import json, subprocess, base64, tempfile, hashlib,sys
assert Path('src').exists()
def run(k):
 for a in sorted(Path('runs').glob('*-'+k+'-*'),reverse=True):
  if (a/'output').read_text().rstrip().endswith('PASS'):return a
 raise ValueError('Missing '+k)
def read(p):return json.loads(Path(p).read_text())
def uri(p,m):return 'data:'+m+';base64,'+base64.b64encode(p.read_bytes()).decode()
atlas=read('data/original.json')
regions=atlas['places']
audit=read(run('audit')/'audit.json')
walk=read(run('spots')/'visits.json')
frames=read(run('final')/'frames.json')
ref=read(run('reference')/'frames.json')
routes=read('data4/samples.json')
def photo(n,k='final'):return run(k)/(n+'.png')
detail=read(run('detail')/'frames.json')
use={'lane':'stoop1','day':'sun4','station':'stop0'}
for k,v in use.items():assert frames[k]['params']==detail[v]['params']
cache={}
def source(p):
 assert p.is_file(),p
 if not single:return p.as_posix()
 if p not in cache:
  with tempfile.TemporaryDirectory() as tmp:
   out=Path(tmp)/'frame.jpg'
   subprocess.run(['sips','-Z','832','-s','format','jpeg','-s','formatOptions','63',str(p),'--out',str(out)],check=True,stdout=subprocess.DEVNULL)
   cache[p]=uri(out,'image/jpeg')
 return cache[p]
def card(k,name,text='',stage='final',extra=''):
 if stage=='final' and (k in use or k.startswith('time') or k in ['sky'+str(i) for i in range(5)]):
  stage='detail';k=use.get(k,k)
 p=photo(k,stage)
 details=esc(text)
 evidence.append((stage,k,str(p),name))
 return f'<figure class="{extra}"><button type="button" aria-label="{esc(name)}"><img loading="lazy" decoding="async" alt="{esc(name)}" src="{source(p)}"></button><figcaption><b>{esc(name)}</b><span>{details}</span></figcaption></figure>'
toc=[]
def section(id,title,comment,content,cols=3):
 toc.append((id,title))
 return f'<section id="{id}"><div class="heading"><small>卷 {len(toc):02d}</small><h2>{title}</h2><p>{comment}</p></div><div class="grid c{cols}">{content}</div></section>'
def book():
 logo=uri(Path('dist/fruit.svg'),'image/svg+xml')
 hero=card('day','井巷 · 08:18','沿着柚子灯走到印刷间')
 view=section('city','城与河','384 × 360 米的连续街区，延续同一张地图。白沙渡把住宅、工作与照护连到河的两侧。',card('city','01　全城鸟瞰','固定镜头，远景简化')+card('plan','02　南北两岸','近俯视，画面上方为北'),2)
 text=''
 for k,n in [('lane','井巷 16 号'),('book','半页旧书屋'),('skywalk','晒蓝廊'),('market','万语夜市'),('villa','白沙岸'),('bank','潮门'),('mill','旧纺织场'),('west','船工里'),('station','潮门站台'),('room0','印刷间')]:
  assert ref[k]['params']==frames[k]['params']
  for s,label in [('reference','Ⅳ'),('final','Ⅴ')]:text+=card(k,label+'　'+n,'',s)
 view+=section('pairs','两代街景','左为第四代，右为第五代。沿用镜头位置、焦距、时刻和画幅比例，人物与车辆所在帧会有差别。室内均使用入门相机。',text,2)
 text=''
 picks=read('tools/select.json')
 for i,(q,p) in enumerate(zip(regions,walk)):
  id=q['id'];image=picks.get(id,id)
  text+=card(image,f'{i+1:02d}　'+q['name'],p['n']+'　/　'+p['text'])
 view+=section('districts','二十三个街区','每处挑一帧。图下附附近一处可参与的街坊活动与原话，按 N 可找同名地点。',text)
 view+=section('time','灯亮以前','万语街同一位置，按游戏时钟分九次取景。摊贩看钟出摊，窗灯在入夜后分批熄灭。',''.join(card('time'+str(i),n) for i,n in enumerate(['05:18　破晓前','07:18　早市','09:48　上午','12:18　正午','15:48　午后','17:51　黄昏','18:28　薄暮','20:21　晚市','02:22　深夜'])))
 view+=section('sky','一场过路雨','14 时的同一段路。注意路面、雨伞与摊位的变化。',''.join(card('sky'+str(i),n) for i,n in enumerate(['晴朗','小雨','雨后','多云','薄雾']))+card('weather1','雨中的玩家','游戏视角','life'))
 view+=section('flats','屋里的日子','同一座城，截然不同的居住条件。这里是代表性房间，面积不等同于经济模型中的全户面积。',''.join(card('room'+str(i),r[0],f'室内净框 {r[3]*2:g} × {r[4]*2:g} m') for i,r in enumerate(audit['rooms'])))
 text=card('plan','矮凳放在哪里','I · 选择白点','fifth')+card('friend','客人来了','小林来印刷间做客','fifth')
 for i,n in enumerate(['夜市隔屏','河边休憩角','合摆印刷桌']):text+=card('after'+str(i),n,'次日现场','life')+card('result'+str(i),n,'次日回信','life')
 view+=section('life','留一盏灯','朋友来坐一小时，议题等到第二天。保留界面和选择产生的街景。',text,2)
 view+=section('travel','去往另一岸','跟随线路在立体街道中移动。',''.join(card(n,l) for n,l in [('hall','M1　站厅'),('station','地下站台'),('tram','T1　电车'),('bus','B2　环线'),('boat','F1　白沙渡'),('walktop','晒蓝廊上'),('garage','单车库'),('water','蓄水廊'),('orchard','共用菜畦')]))
 text=''
 for i,(k,a,b,t) in enumerate([('book','paper','street','旧书屋门外的换书摊'),('market','street','alive','棚口与吊灯高度'),('room10','home','fixing','家庭公寓的照片与画架'),('at3','streetscan','fixing','北苑空地与跳房子'),('at0','streetscan','fixing','货栈的托盘')]):
  text+=card(k,'前　'+t,a,a)+card(k,'后　'+t,b,b)
 view+=section('changes','修改簿','取自开发过程，显示每处改动前后。原始分辨率与最终摄影可能不同。',text,2)
 text=''.join(card('at'+str(i),f'{i+1:02d}　({a[0]}, {a[1]})','目标格 · 实际落点见 frames.json') for i,a in enumerate(routes))
 view+=section('scan','随街走查','沿用四代留存的 36 个抽样点与朝向，从井巷计算路径后在最后一个可达格拍摄。包含空场、遮挡和地图边缘，未按好看程度筛选。',text,4)
 if not single:
  toc.append(('film','连续实录'))
  view+='<section id="film"><h2>沿街，过桥，乘船</h2><p>连续采集游戏画布与原声。HTML 菜单在画布之外，选择时画面会短暂停留。</p><video controls playsinline preload="metadata" poster="'+str(photo('skywalk'))+'" src="media/Yuzu-V.webm"></video></section>'
 nav=''.join(f'<a href="#{id}">{t}</a>' for id,t in toc)
 more='内嵌 JPEG 版 · 可将本文件单独分享 · 不含录像' if single else '<a href="dist/index.html">打开游戏</a>　<a href="GAMEPLAY.md">操作指南</a>　<a href="QA.md">验收记录</a>　<a href="Gallery-Self.html">独立图册</a>'
 return f'''<!doctype html><html lang="zh-CN"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>人间烟火 · 柚灯里Ⅴ实机图册</title><style>{Path("tools/album.css").read_text()}</style>
 <body id="top"><header><div class="cover"><div><img id="lamp" alt="" src="{logo}"><small>YUZU LANE　/　V</small><h1>柚灯里<span>人间烟火</span></h1><p>早上，印刷桌旁多放了一把椅子。<br>夜里，河那边有人等最后一班船。</p><small>THE CITY WE CALL HOME</small></div>{hero}</div></header><nav>{nav}</nav><main><aside>{more}<p>浏览器游戏原帧 · 点击照片放大，用左右键翻页，Esc 退出。固定镜头使用取景脚本，普通走查保留角色视角。全部街区与故事均为虚构。</p></aside>{view}</main>
 <footer>柚灯里Ⅴ　 ·　{len(evidence)} 张实机记录　<a href="#top">回到封面 ↑</a></footer>
 <dialog aria-label="照片"><img id="big" alt=""><div><button id="prev" aria-label="上一张">←</button><span id="cap"></span><button id="next" aria-label="下一张">→</button><button id="quit" aria-label="关闭">×</button></div></dialog>
 <script>
 const shots=[...document.querySelectorAll("figure img")], d=document.querySelector("dialog"),el=id=>document.getElementById(id)
 let n=0
 function show(i){{n=(i+shots.length)%shots.length;let a=shots[n];el("big").src=a.src;el("big").alt=a.alt;el("cap").textContent=(n+1)+" / "+shots.length+"　"+a.alt;if(!d.open)d.showModal()}}
 shots.forEach((a,i)=>a.parentElement.onclick=()=>show(i))
 el("prev").onclick=()=>show(n-1);el("next").onclick=()=>show(n+1);el("quit").onclick=()=>d.close()
 d.onclick=e=>{{if(e.target===d)d.close()}}
 d.onkeydown=e=>{{if(e.key==="ArrowLeft")show(n-1);if(e.key==="ArrowRight")show(n+1)}}
 </script></body></html>'''
for single in [False,True]:
 toc.clear();evidence=[]
 target=Path('Gallery-Self.html' if single else 'Gallery.html')
 target.write_text(book());print(target,target.stat().st_size,len(evidence))
 if not single:Path('proof/index.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=1))
