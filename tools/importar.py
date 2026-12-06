"""Gera data/base.js a partir dos quatro repositórios extraídos e do recorte paulista."""
from pathlib import Path
import csv
import json
import re
import sys
import unicodedata

root, paulista = map(Path, sys.argv[1:3])
def key(text):
    return ''.join(c for c in unicodedata.normalize('NFKD',text.lower()) if c.isascii() and c.isalnum())

aliases, states, countries = {}, {}, {}
state_codes = dict(zip(map(key, ['São Paulo','Rio de Janeiro','Minas Gerais','Rio Grande do Sul','Rio Grande do Norte','Paraíba','Paraná','Santa Catarina','Pernambuco','Bahia','Goiás','Ceará','Pará','Alagoas','Mato Grosso','Maranhão','Espírito Santo','Distrito Federal','Amazonas']), 'SP RJ MG RS RN PB PR SC PE BA GO CE PA AL MT MA ES DF AM'.split()))
club_files = sorted((root/'clubs-master').glob('*/*/*.clubs.txt'))
for path in club_files:
    current = None
    state = None
    country = path.name.split('.')[0].upper()
    for line in path.read_text(encoding='utf-8-sig').splitlines():
        if line.startswith('=='):
            state = state_codes.get(key(line)) if country == 'BR' else None
        if not line.strip() or line.lstrip().startswith(('#','=')):
            continue
        if line.lstrip().startswith('|') and current:
            for alias in line.split('|')[1:]:
                if key(alias): aliases.setdefault((country,key(alias)),current)
        elif not line[0].isspace():
            current = line.split('#')[0].split(',')[0].strip()
            if len(current)<3 or current.endswith(':') or re.search(r'\(\d{4}-\d{4}\)',current):
                current = None
                continue
            aliases[(country,key(current))] = current
            countries.setdefault(country,[]).append(current)
            if state: states.setdefault(state,[]).append(current)
metadata = {}
with next(root.glob('OpenFootballBase-*/data/source/clubs_football.csv')).open(encoding='utf-8-sig') as f:
    for row in csv.DictReader(f):
        if 'féminin' in row['categorie'].lower(): continue
        country = row['pays_iso'].upper()
        names = [n for n in [row['nom_local'],row['nom_anglais']] if n]
        if len(country)!=2 or not names: continue
        c = aliases.get((country,key(names[0])),names[0])
        countries.setdefault(country,[]).append(c)
        details = [row['ville'],row['stade'],row['pays_iso'],row['date_creation'],row['ligue_actuelle']]
        for name in [c,*names]:
            metadata.setdefault(key(name),details)
            aliases.setdefault((country,key(name)),c)

registry = {}
for p in sorted((root/'leagues-master').glob('**/leagues.txt')):
    section = 'Internacional'
    for line in p.read_text(encoding='utf-8-sig').splitlines():
        headline = re.fullmatch(r'=+\s*(.*?)\s*=+\s*',line)
        if headline:
            section = headline[1]
        m = re.match(r'^([a-z0-9][.a-z0-9_-]*)\s+(.+)',line)
        if m:
            name = re.sub(r'^\d{4}(?:/\d\d)?[-–][0-9/]*\s+','',m[2].split('#')[0].strip())
            if name: registry.setdefault(section,{})[m[1]]=name

leagues, historical = {}, {}
country_keys={'br':'BR','en':'Inglaterra','es':'Espanha','de':'Alemanha','it':'Itália','pt':'Portugal','fr':'França','at':'Áustria','be':'Bélgica','gr':'Grécia','nl':'Países Baixos','sco':'Escócia','tr':'Turquia','mx':'México','ar':'Argentina','uy':'Uruguai','ja':'Japão'}
for p in sorted((root/'football.json-master').glob('*/*.json')):
    prefix, _, division = p.stem.partition('.')
    source=json.loads(p.read_text(encoding='utf-8-sig'))
    matches = source.get('matches',[])
    if not matches: continue
    history_key=p.parent.name+'/'+p.stem
    historical[history_key]=[source['name'],[[m.get('date'),m['team1'],m['team2'],(m.get('score') or {}).get('ft') if isinstance(m.get('score'),dict) else m.get('score')] for m in matches]]
    if prefix not in country_keys or not division.isdigit(): continue
    names=list(dict.fromkeys(m[k] for m in matches for k in ('team1','team2')))
    if len(names)<4: continue
    leagues.setdefault(country_keys[prefix],{})[division]=[source['name'],p.parent.name,names]
    for name in names:
        alias=aliases.get((prefix.upper(),key(name)))
        if alias and key(alias) in metadata: metadata.setdefault(key(name),metadata[key(alias)])

sp = json.loads(paulista.read_text())
out = {'metadata':metadata,'countries':{k:list(dict.fromkeys(v)) for k,v in countries.items()},
       'states':{k:list(dict.fromkeys(v)) for k,v in states.items()},'leagues':leagues,'registry':registry,
       'paulista':sp,'historical':[[k,v[0],len(v[1])] for k,v in historical.items()]}
compact=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('\u2028','\\u2028').replace('\u2029','\\u2029')
Path('data/base.js').write_text('const HF_DATA='+compact(out)+';\n',encoding='utf-8')
Path('data/historico.json').write_text(compact(historical),encoding='utf-8')
print(f'{len(metadata)} fichas, {len(historical)} edições, {sum(len(x) for x in registry.values())} registros')
