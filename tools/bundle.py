"""Pack the portable edition from the exact tested game. Do not ship local caches."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZIP_STORED
from hashlib import sha256
from html.parser import HTMLParser
import json, re,os
assert Path('dist/lane.js').is_file()
class Links(HTMLParser):
 def __init__(self,p):super().__init__();self.root=p.parent;self.feed(p.read_text())
 def handle_starttag(self,t,attrs):
  for k,u in attrs:
   if k in ['href','src'] and u and not u.startswith(('data:','#','http')):
    assert (self.root/u).is_file(),u
for p in ['Gallery.html','Gallery-Self.html','dist/index.html']:Links(Path(p))
for f in Path('.').glob('*.md'):
 for u in re.findall(r'\]\(([^()]+)\)',f.read_text()):
  if not u.startswith(('http','#','mailto')):assert Path(u).exists(),(f,u)
assert b''.join(p.read_bytes() for p in sorted(Path('src').glob('*.js')))==Path('logs/scene.js').read_bytes()
out=Path('Yuzu-V-Project.zip')
files=[p for d in 'src dist data data4 media proof checkpoints tools runs'.split() for p in Path(d).rglob('*') if p.is_file() and not p.name.startswith('.') and '__pycache__' not in p.parts and not(d=='runs' and p.suffix=='.webm')]
files+=list(Path('.').glob('*.md'))+[Path(i) for i in ['Gallery.html','Gallery-Self.html','package.json','package-lock.json','Start.command','Yuzu-V-Web.zip','logs/scene.js']]
with ZipFile(out.with_suffix('.partial'),'w',allowZip64=True) as z:
 for p in sorted(files):
  z.write(p,'Cozy-V/'+p.as_posix(),ZIP_STORED if p.suffix in ('.png','.tgz','.zip','.webm') else ZIP_DEFLATED)
with ZipFile(out.with_suffix('.partial')) as z: assert z.testzip() is None
os.replace(out.with_suffix('.partial'),out)
with open('SHA256SUMS.txt','w') as f:
 for p in [out,Path('Yuzu-V-Web.zip'),Path('media/Yuzu-V.webm'),Path('Gallery.html'),Path('Gallery-Self.html'),Path('dist/lane.js')]:
  with p.open('rb') as stream:
   h=sha256()
   for b in iter(lambda:stream.read(1<<20),b''):h.update(b)
   print(h.hexdigest(),p,sep='  ',file=f)
print(out,len(files),out.stat().st_size)
