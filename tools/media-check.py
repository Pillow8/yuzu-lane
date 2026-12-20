"""Read the whole capture and check decoded A/V endpoints. No transcoding."""
from pathlib import Path
import subprocess,json,hashlib
import os,sys
p=Path(sys.argv[1])/'Yuzu-V.webm'
assert (p.parent/'output').read_text().strip().endswith('PASS')
probe=subprocess.run(['ffprobe','-v','error','-show_frames','-show_entries',
    'frame=media_type,best_effort_timestamp_time,width,height,sample_rate,nb_samples',
    '-of','json',str(p)],capture_output=True,check=True)
assert not probe.stderr,probe.stderr[:400]
frames=json.loads(probe.stdout)['frames']
result={'file':str(p),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size}
for k in ['audio','video']:
    stream=[f for f in frames if f['media_type']==k]
    t=[float(f['best_effort_timestamp_time']) for f in stream]
    assert t==sorted(t) and t[-1]>120 and t[0]<1
    d={'frames':len(t),'firstSec':t[0],'lastSec':t[-1],'largestGapSec':round(max(y-x for x,y in zip(t,t[1:])),4)}
    if k=='video':
        assert all((f['width'],f['height'])==(1280,800) for f in stream)
        d.update(width=1280,height=800)
    result[k]=d
assert abs(result['audio']['lastSec']-result['video']['lastSec'])<.5
print(json.dumps(result,indent=2))
(Path(os.environ['RUN'])/'media-check.json').write_text(json.dumps(result,indent=2)+'\n')
