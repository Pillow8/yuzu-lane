"""Bundle the shipped classic scripts without changing their order or save logic."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo
from base64 import b64encode
from hashlib import sha256
import re, sys
root=Path(__file__).resolve().parent.parent
dist=root/'dist'
page=(dist/'index.html').read_text(encoding='utf8')
icon='data:image/svg+xml;base64,'+b64encode((dist/'fruit.svg').read_bytes()).decode()
page=page.replace('fruit.svg',icon)
css=(dist/'lane.css').read_text(encoding='utf8').replace('Songti SC,serif','Songti SC,SimSun,serif').replace('"PingFang SC",','"PingFang SC","Microsoft YaHei",')
page=page.replace('<link rel="stylesheet" href="lane.css" />','<style>'+css+'</style>')
page=page.replace('</body>', '<noscript>请在开启 JavaScript 的 Edge 或 Chrome 浏览器中打开。</noscript></body>')
for path in ['city/atlas.js','city/day.js','city/route.js','lane.js']:
    tag=f'<script src="{path}"></script>'
    js=(dist/path).read_text(encoding='utf8')
    assert page.count(tag)==1 and '</script' not in js.lower()
    page=page.replace(tag,'<script>\n'+js+'\n</script>')
assert not re.search(r'(?:src|href)="(?!data:)',page.split('<script>')[0])
intro="""柚灯里Ⅴ · 人间烟火
Yuzu Lane V   /   Windows 离线游玩版

1. 右键点击 ZIP，选择“全部解压”，把游戏放在以后会保留的文件夹。
2. 双击 Play.html（隐藏扩展名时显示为 Play）。如果没有进入游戏，
   右键选择“打开方式”，用新版 Microsoft Edge 或 Google Chrome 打开。
3. 等街巷加载完，点击游戏画面。按 F11 可切换全屏。无需联网或安装游戏。

第一站在井巷 16 号。按 E 进门、I 摆家具、R 看看屋里。
出门按 N 找半页旧书屋，或按 Y 去夜市听街坊商量事情。

存档保存在浏览器本地。Esc 菜单里可以手动保存与回读。
请用同一浏览器、同一用户和相同文件路径继续玩。不要在压缩包内直接运行。
避免隐私窗口、移动或重命名游戏文件以及清除浏览器数据，以免找不到进度。

启动需要 WebGL 2。如果停留在加载页，试试开启浏览器图形加速并重启浏览器。
电脑较慢时按 Esc 选择低画质和节能 30 FPS。按键无响应可先切换到英文输入法。

———————— 详细指南 ————————
"""
guide=(root/'GAMEPLAY.md').read_text(encoding='utf8')
guide=guide.replace('启动方式','打开方式').replace('自动同步到其他端口、设备或隐私窗口','自动同步到其他浏览器、文件路径或设备')
guide=re.sub(r'^#+ |^\|[-|]+\|$', '',guide, flags=re.M)
guide=re.sub(r'^\|(.+)\|$',lambda m:m.group(1).replace('|','　'),guide,flags=re.M)
license=(dist/'THREE-LICENSE.txt').read_text(encoding='utf8')
page=page.replace('</body>','<template id="three-license">'+license+'</template></body>')
play=root/'Play.html'
if '--check' in sys.argv:
    if not play.exists() or play.read_bytes()!=page.encode('utf8'):
        sys.exit('Play.html 缺失或与 dist 不匹配，请依次运行 ./tools/build.sh 和 python3 tools/windows-player.py')
    sys.exit(0)
out=root/'Yuzu-Lane-V-Windows.zip'
items={'Play.html':page.encode('utf8'),'README.txt':(intro+guide).replace('\n','\r\n').encode('utf-8-sig'),'THREE-LICENSE.txt':license.replace('\n','\r\n').encode('utf-8-sig')}
with ZipFile(out.with_suffix('.tmp'),'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
    for file,data in items.items():
        info=ZipInfo('Yuzu-Lane-V/'+file,(2026,12,20,19,3,0))
        info.create_system=0
        info.external_attr=32
        z.writestr(info,data,compress_type=ZIP_DEFLATED,compresslevel=9)
with ZipFile(out.with_suffix('.tmp')) as z:
    assert z.testzip() is None and len(z.infolist())==3
play.with_suffix('.tmp').write_bytes(items['Play.html'])
play.with_suffix('.tmp').replace(play)
out.with_suffix('.tmp').replace(out)
print(out, out.stat().st_size, sha256(out.read_bytes()).hexdigest())
