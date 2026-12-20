"""Static files on loopback only. Use a stable origin for localStorage."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
import os,webbrowser,threading,urllib.request
base=Path(__file__).resolve().parents[1]/'dist'
port=int(os.getenv('PORT',8205))
url=f'http://127.0.0.1:{port}/'
class Local(SimpleHTTPRequestHandler):
 def end_headers(self):
  self.send_header('Cache-Control','no-cache')
  super().end_headers()
 def log_message(self,fmt,*args):
  if str(args[1]) not in ['200','304']:super().log_message(fmt,*args)
def launch():
 if not os.environ.get('NO_BROWSER'):webbrowser.open_new_tab(url)
try:
 server=ThreadingHTTPServer(('127.0.0.1',port),partial(Local,directory=str(base)))
except OSError:
 try:
  with urllib.request.urlopen(url,timeout=2) as r:same=b'Yuzu Lane V' in r.read(8205)
 except Exception:same=False
 if same:
  print('本机游戏已在运行',url);launch();raise SystemExit
 raise SystemExit(f'{port} 已被其他程序占用。指定其他端口可运行 PORT=8197 ./Start.command，存档随端口分开。')
print('柚灯里 Ⅴ  /  '+url+'   保持此窗口开启，Ctrl+C 关闭。',flush=True)
threading.Timer(.35,launch).start()
try:server.serve_forever()
except KeyboardInterrupt:pass
finally:server.server_close()
