"""Importa nomes, id, posições e idades das fichas públicas de elenco."""
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path
import json, re, subprocess, unicodedata

def key(s):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD',s.lower()))
sources = Path('../hf40-data')
paths = sorted(sources.glob('*.json'),key=lambda p:(p.stem=='bra.copa_do_brazil',p.stem))
catalogue={}
for path in paths:
    if not re.fullmatch(r'[a-z0-9_.]+',path.stem):continue
    doc=json.loads(path.read_text())['sports'][0]['leagues'][0]
    for entry in doc['teams']:
        team=entry['team']
        ident=str(team.get('id',''))
        if ident.isdecimal(): catalogue.setdefault(ident,(path.stem,team))

positions={'G':'GOL','GK':'GOL','D':'DEF','DF':'DEF','M':'MEI','MF':'MEI','F':'ATA','FW':'ATA'}
def fetch(pair):
    ident,(league,team)=pair
    url=f'https://site.api.espn.com/apis/site/v2/sports/soccer/{league}/teams/{ident}/roster'
    p=sources/'rosters'/f'{ident}.json'
    try:
        if not p.exists():
            r=subprocess.run(['curl','-fsSL','--max-time','10',url],capture_output=True)
            if r.returncode:return None
            p.write_bytes(r.stdout)
        doc=json.loads(p.read_text())
    except (OSError,ValueError):return None
    raw=doc.get('athletes') or []
    if raw and isinstance(raw[0],dict) and 'items' in raw[0]:
        raw=[p for block in raw for p in block.get('items',[])]
    players={}
    for pl in raw:
        i=pl.get('id')
        name=pl.get('displayName')
        age=pl.get('age')
        pos=positions.get((pl.get('position') or {}).get('abbreviation'))
        if not isinstance(i,str) or not name or not pos or not isinstance(age,int) or not 15<=age<=65:continue
        players[i]=[i,name,pos,age]
    if len(players)<4:return None
    names=[key(team[k]) for k in ['displayName','shortDisplayName','name'] if team.get(k)]
    return ident,{'names':names,'source':url,'season':doc.get('season',{}).get('year'),'players':list(players.values())}
(sources/'rosters').mkdir(exist_ok=True)
with ThreadPoolExecutor(max_workers=24) as pool:
    entries=dict(x for x in pool.map(fetch,catalogue.items()) if x)
by_name={}
for ident,entry in entries.items():
    for name in entry['names']:
        if len(name)>=4 and name not in by_name:by_name[name]=ident
out={'captured':'2026-12-06','clubs':entries,'lookup':by_name}
Path('data/squads44.js').write_text('const SQUADS44='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(entries),sum(len(r['players']) for r in entries.values()))
