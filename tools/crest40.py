"""Materializa os escudos das referências públicas de equipes ESPN usadas pelo catálogo."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import run, PIPE
from io import BytesIO
from PIL import Image
import json
import re
import unicodedata

def key(name):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', name.lower()))

cache = Path('../hf40-data')
clubs = {}
for file in sorted(cache.glob('*.json')):
    try:
        rows=json.loads(file.read_text())['sports'][0]['leagues'][0]['teams']
    except (KeyError,IndexError,ValueError):
        continue
    for row in rows:
        team=row['team']
        logos=team.get('logos',[])
        if not logos: continue
        url=logos[0]['href']
        if not re.fullmatch(r'https://a\.espncdn\.com/i/teamlogos/soccer/500/\d+\.png',url):
            continue
        ident=url.split('/')[-1].split('.')[0]
        entry=clubs.setdefault(ident,{'url':url,'names':set()})
        entry['names'].update(key(team[k]) for k in ['displayName','shortDisplayName','name'] if team.get(k) and len(key(team[k]))>=4)
        entry['ref']=file.stem

def download(pair):
    ident,entry=pair
    p=Path('assets/crests')/(ident+'.png')
    if not p.exists():
        try:
            res=run(['curl','-fsSL','--max-time','10',entry['url']],stdout=PIPE,stderr=PIPE)
            if res.returncode or not res.stdout.startswith(b'\x89PNG\r\n\x1a\n'):return None
            with Image.open(BytesIO(res.stdout)) as original:
                original.thumbnail((98,98))
                original.save(p,optimize=True)
        except OSError:
            return None
    return ident

with ThreadPoolExecutor(max_workers=20) as pool:
    keep=list(filter(None,pool.map(download,clubs.items())))
ref={}
collisions=set()
for ident in sorted(keep):
    for name in clubs[ident]['names']:
        if name in ref and ref[name]!=ident:collisions.add(name)
        ref[name]=ident
for name in collisions:ref.pop(name,None)
manifest={'crests':ref,'files':sorted(keep),'sources':{i:clubs[i]['url'] for i in keep}}
Path('data/crests40.js').write_text('const CRESTS40='+json.dumps(manifest,separators=(',',':'))+';\n')
print(len(keep),len(ref))
