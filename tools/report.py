from pathlib import Path
import json,math,statistics as stats
def run(key):
 return next(p for p in sorted(Path("runs").glob("*-"+key+"-*"),reverse=True) if (p/"output").read_text().rstrip().endswith("PASS"))
def read(p):return json.loads(p.read_text())
def pt(g,n):
 return sorted(g)[math.ceil(n*len(g))-1]
def band(v):return f'{min(v):g}–{max(v):g}'
r=run("walk")
v=run("V")
iv=run("IV")
assert (r/'build.sha256').read_text()==(v/'build.sha256').read_text()
a=read(r/"gaps.json")
g=a['gaps']
minute=[json.loads(t) for t in (r/'minutes.jsonl').read_text().splitlines()]
def series(k):return [m[k] for m in minute]
assert len(g)>=sum(series('frames')) and len(minute)>=20
report=f"""# 柚灯里Ⅴ · 实机性能

测试机 Apple M4，24 GB 统一内存。Playwright 启动本机 Google Chrome 无头窗口，WebGL 2 报告 {a['renderer']}。默认中画质，CSS 1440 × 900，DPR 1，实际缓冲区 {minute[0]['buffer']}。未测温度、功耗、整机内存占用、显存字节、GPU 利用率及 GPU 每帧耗时。没有在不同设备或浏览器之间作性能外推。

## 长路线

- 连续 {sum(series('wallMs'))/60000:.2f} 分钟，{len(g):,} 个有效画面间隔，合计 {sum(g)/60000:.2f} 分钟。平均 **{1000*len(g)/sum(g):.2f} FPS**。最低单分钟 {min(series('fps')):.2f} FPS。
- 中位 {pt(g,.5):.1f} ms，P95 **{pt(g,.95):.1f} ms**，P99 **{pt(g,.99):.1f} ms**，最长 **{max(g):.1f} ms**。超过 50.5 ms 共 {sum(x>50.5 for x in g)} 次，超过 100 ms 共 {sum(x>100 for x in g)} 次。
- 每分钟平均绘制调用 {band(series('meanDraw'))}，单帧峰值 {max(series('peakDraw')):,}。每分钟平均提交三角形 {min(series('meanTri')):,}–{max(series('meanTri')):,}，峰值 {max(series('peakTri')):,}。以 Three.js 最后一次 render 计，并非屏幕实际可见像素。
- 近景活动人物范围 {min(x[0] for x in series('actors'))}–{max(x[1] for x in series('actors'))}。按可见开关计玩家、核心人物、背景人物或室内职员及访客，含视野边缘未投影到画面的角色，不计静态乘客。路上启用的 32 米分区峰值 {max(series('activeTiles'))}。基础地块常驻，通过显隐切换。立面近饰累计加载 {minute[-1]['loads']} 次、释放 {minute[-1]['disposed']} 次，末次保留 {minute[-1]['near']} 栋。
- Chrome JS 堆分钟采样 {band(series('heapMiB'))} MiB，首末 {minute[0]['heapMiB']} / {minute[-1]['heapMiB']} MiB。几何资源计数 {band(series('geometry'))}，纹理 {band(series('textures'))}。几何资源与纹理数为渲染器资源计数，每分钟末取值，不能换算显存。室内首次进入后会缓存。单次游玩不能排除更长时间的增长。
- 数据来自 [{r.name}]({r}/output) 的实时时钟。通过键鼠控制正式包，[采样脚本](tools/soak.cjs) 只读 lane.state。以 requestAnimationFrame 发现 steps 变化的时刻度量浏览器输出间隔，菜单打开暂停并切断样本，启动加载另计，未使用引擎内部 dt 上限计算帧率。百分位为全部间隔排序后取上整秩。每分钟在 [原始行记录]({r}/minutes.jsonl) 单独统计，收尾可能差少量间隔。[逐帧和卡顿位置]({r}/gaps.json) 中 hitches 依次为浏览器时间、帧间隔、帧号、室内标志、层、线路、X、Z、近饰累计加载数。cpuSec 是渲染进程与 GPU 进程各自的 CPU 时间增量。

## 先测第四代，再在相同位置测第五代

各约五秒，站在印刷间门口、进门后各一次。分别选择两档限帧，测到上限只说明该镜头跟得上。两份样本分别在 [{iv.name}]({iv}/output) 和 [{v.name}]({v}/output)。

|构建|位置|上限|FPS|P99 ms|绘制调用|三角形|
|---|---|---:|---:|---:|---:|---:|
"""
for d,name in [(iv,'Ⅳ'),(v,'Ⅴ')]:
 for i in range(2):
  for k,l in [('street','门口'),('inside','室内')]:
   m=read(d/(k+str(i)+'.json'))
   report+=f"|{name}|{l}|{[30,60][i]}|{m['rate']:.2f}|{pt(m['gaps'],.99):.1f}|{m['calls']}|{m['tri']:,}|\n"
report+="""
## 逐分钟统计

|分钟|FPS|P95 ms|P99 ms|最长 ms|绘制峰值|三角形峰值|活跃人峰值|堆 MiB|几何 / 纹理|加载 / 释放|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
"""
for m in minute:report+='|{minute}|{fps}|{p95}|{p99}|{maxGap:.1f}|{peakDraw}|{peakTri}|{actors[1]}|{heapMiB}|{geometry} / {textures}|{loads} / {disposed}|\n'.format(**m)
report+='\n## 按状态累计的渲染观察次数\n\n'+'　'.join(f'{k} × {n}' for k,n in a['modes'].items())+'\n'
Path('PERFORMANCE.md').write_text(report)
print(report[:830],a['modes'],sorted(a['hitches'],key=lambda h:-h[1])[:4])
