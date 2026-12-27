// Calendário e estado compacto da simulação. Datas representadas em UTC sem horários.
const msDay22 = 86400000, epoch22 = Date.UTC(2027, 0, 1);
const yearStart22 = year => (Date.UTC(year, 0, 1) - epoch22) / msDay22;
const stamp22 = day => new Date(epoch22 + day * msDay22).toISOString().slice(0, 10);
const dateLabel22 = day => stamp22(day).split('-').reverse().join('/');
const dayOf22 = stamp => (Date.parse(stamp) - epoch22) / msDay22;
const key22 = name => name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
const unique22 = list => [...new Set(list)];
const flag22 = iso => /^[A-Z]{2}$/.test(iso || '') ? String.fromCodePoint(...[...iso].map(c => c.charCodeAt(0) + 127397)) : '⚽';
const country22 = {BR:'BR',Argentina:'AR',Portugal:'PT',Inglaterra:'GB',Espanha:'ES',Itália:'IT',Alemanha:'DE',França:'FR',Uruguai:'UY',Japão:'JP',México:'MX',EUA:'US',Áustria:'AT',Bélgica:'BE',Grécia:'GR','Países Baixos':'NL',Escócia:'GB',Turquia:'TR',Chile:'CL',Colômbia:'CO',Marrocos:'MA','África do Sul':'ZA',Egito:'EG','Arábia Saudita':'SA','Coreia do Sul':'KR',Austrália:'AU','Nova Zelândia':'NZ'};
const aliasBR22 = {
  'CA Bragantino':'Bragantino','RB Bragantino':'Bragantino','Red Bull Bragantino':'Bragantino',
  'CA Mineiro':'Atlético-MG','Atlético Mineiro':'Atlético-MG','Clube Atlético Mineiro':'Atlético-MG',
  'SC Corinthians Paulista':'Corinthians','Corinthians SP':'Corinthians','SE Palmeiras':'Palmeiras','Palmeiras SP':'Palmeiras',
  'São Paulo FC':'São Paulo','Santos FC':'Santos','Santos SP':'Santos','AA Ponte Preta':'Ponte Preta',
  'Botafogo FR':'Botafogo','Botafogo RJ':'Botafogo','CR Flamengo':'Flamengo','Flamengo RJ':'Flamengo',
  'CR Vasco da Gama':'Vasco','Vasco da Gama':'Vasco','CR Vasco':'Vasco',
  'Fluminense FC':'Fluminense','Fluminense RJ':'Fluminense','Grêmio FBPA':'Grêmio','Grêmio RS':'Grêmio',
  'SC Internacional':'Internacional','Internacional RS':'Internacional','Cruzeiro EC':'Cruzeiro','Cruzeiro MG':'Cruzeiro',
  'EC Bahia':'Bahia','Bahia BA':'Bahia','EC Vitória':'Vitória','Vitória BA':'Vitória',
  'São Bernardo FC':'São Bernardo','AA Portuguesa':'Portuguesa','Portuguesa SP':'Portuguesa',
  'Guarani FC':'Guarani','Guarani SP':'Guarani','Mirassol FC':'Mirassol','Mirassol SP':'Mirassol',
  'Chapecoense AF':'Chapecoense','Chapecoense SC':'Chapecoense','Coritiba FC':'Coritiba','Coritiba FBC':'Coritiba','Athletico Paranaense':'Athletico-PR',
  'CA Paranaense':'Athletico-PR','Atlético Paranaense':'Athletico-PR','Athletico PR':'Athletico-PR','Coritiba PR':'Coritiba',
  'Ceará SC':'Ceará','Fortaleza EC':'Fortaleza','Santos Brasil':'Santos','Botafogo SP':'Botafogo-SP','Oeste SP':'Oeste',
  'Clube do Remo':'Remo','Remo PA':'Remo','Paysandu SC':'Paysandu','Goiás EC':'Goiás',
  'EC Juventude':'Juventude','AC Goianiense':'Atlético-GO','Atlético Goianiense':'Atlético-GO',
  'Cuiabá EC':'Cuiabá','Criciúma EC':'Criciúma','Sport Recife':'Sport','Sport Club do Recife':'Sport'
};
const canonBR22 = n => aliasBR22[n] || n;
const paulNames22 = Object.fromEntries(HF_DATA.paulista.clubs.map(c => [c.id,c.name]));
const paul22 = [...HF_DATA.paulista.competitions].sort((a,b) => a.id.localeCompare(b.id));
const refBR22 = HF_DATA.paulista.brazil_calendar;
const nationalLabel22 = ['Série A','Série B','Série C','Série D'];
const leagueDefs22 = [];
function addLeague22(region, level, name, names, options={}) {
  const id=region+':'+level, before45=unique22(names.filter(Boolean));
  // Divisão revisada em data/clubs45.js. A lista antiga fica guardada para as carreiras que já estavam em andamento.
  const revised=Object.hasOwn(DIVISIONS45,id);
  const clubs=revised?DIVISIONS45[id].split('|'):before45;
  if (clubs.length >= 2) leagueDefs22.push({id,region,level,name,clubs,...(revised?{before45}:{}),...options,...INFO45[id]});
}
const legacyBR22 = real08.BR.map(line => line.split('|').map(canonBR22));
const topBR22 = unique22((HF_DATA.leagues.BR?.[1]?.[2] || legacyBR22[0]).map(canonBR22));
const nextBR22 = unique22(legacyBR22.flat().concat(Object.values(HF_DATA.states).flat().map(canonBR22))).filter(c=>!topBR22.includes(c));
[topBR22,...[0,20,40].map(i=>nextBR22.slice(i,i+20))].forEach((names,i)=>addLeague22('BR',i,'Brasileirão '+nationalLabel22[i],names,{start:refBR22.competitions['Serie '+'ABCD'[i]].start,end:refBR22.competitions['Serie '+'ABCD'[i]].end,yearRef:2026}));
for (const [region,label] of Object.entries(regions)) {
  if (region==='SP') {
    paul22.forEach((p,i)=>addLeague22(region,i,'Paulista A'+(i+1),(p.clubs||p.groups.flat()).map(id=>paulNames22[id]),{paul:p,yearRef:2027}));
    const known=Object.values(paulNames22);
    const reserve=unique22(real08.SP.at(-1).split('|').concat((HF_DATA.states.SP||[]).map(canonBR22))).filter(n=>!known.some(k=>key22(k)===key22(n))&&!legacyBR22.flat().includes(n));
    addLeague22(region,4,'Paulista Segunda Divisão · simulação',reserve.slice(0,16));
    continue;
  }
  const names = unique22((HF_DATA.states[region] || []).map(canonBR22));
  const extra = Array.from({length:16},(_,i)=>label+' '+['União','Esportivo','Estrela','Atlético','Central','Ferroviário','Olimpo','Aurora'][i%8]+' '+(i<8?'FC':'AC')+' (fic.)');
  const participants = names.concat(extra).slice(0,24);
  addLeague22(region,0,'Campeonato '+label+' · 1ª divisão',participants.slice(0,12));
  addLeague22(region,1,'Campeonato '+label+' · 2ª divisão',participants.slice(12));
}
const registryCountries22={'Inglaterra':'England','Alemanha':'Germany','Itália':'Italy','Espanha':'Spain','Portugal':'Portugal','França':'France','Países Baixos':'Netherlands','Áustria':'Austria','Escócia':'Scotland','Bélgica':'Belgium','Grécia':'Greece','Turquia':'Turkey','Argentina':'Argentina','Uruguai':'Uruguay','Japão':'Japan','México':'Mexico','EUA':'United States'};
for(const [region,iso] of Object.entries(country22)) {
  if(region==='BR')continue;
  const leagues = HF_DATA.leagues[region] || {};
  const used = [];
  const levels = Math.max(Object.keys(leagues).length,2);
  for(let i=0;i<levels;i++){
    const ref = leagues[i+1];
    const pool = unique22((foreign[region]?.split('|')||[]).concat(HF_DATA.countries[iso]||[]));
    const clubs = (ref?.[2] || pool.slice(0,16+used.length)).filter(n=>!used.includes(n)).slice(0,24);
    used.push(...clubs);
    const label = HF_DATA.registry[registryCountries22[region]]?.[i+1] || ref?.[0]?.replace(/\s+\d{4}(?:\/\d{2})?$/,'') || region+' · Liga '+(i+1);
    addLeague22(region,i,label,clubs,{yearRef:ref?.[1]});
  }
}
const sets22 = {
  sul:['BR','Argentina','Uruguai','Chile','Colômbia'],
  euro:['Inglaterra','Espanha','Alemanha','Itália','França','Portugal','Países Baixos','Bélgica','Turquia','Escócia'],
  asia:['Japão','Coreia do Sul','Arábia Saudita','Austrália'],
  africa:['Marrocos','África do Sul','Egito'],
  norte:['México','EUA'], oceania:['Nova Zelândia'],
  NTSA:'BR AR UY CO CL EC PY PE BO VE'.split(' '),
  NTEU:'GB ES PT FR DE IT NL BE HR CH AT TR GR DK SE PL NO CZ'.split(' '),
  NTNA:'US MX CA CR JM PA HN GT'.split(' '), NTAS:'JP KR AU SA IR IQ QA UZ'.split(' '),
  NTAF:'MA SN EG ZA NG CM CI GH DZ TN'.split(' '), NTOC:'NZ FJ NC SB'.split(' ')
};
const nationNames22 = new Intl.DisplayNames(['pt-BR'],{type:'region'});
const nation22 = iso => flag22(iso)+' '+nationNames22.of(iso);
const cupDefs22 = [];
function addCup22(id,name,category,days,pool,{legs=1,every=1,tie='penalties',players=false,groups=false}={}){
  cupDefs22.push({id,name,category,days,pool,legs,every,tie,players,groups});
}
const offsets22 = (start,step,n=5)=>Array.from({length:n},(_,i)=>start+i*step);
const leaguesIn22 = (region,data) => leagueDefs22.filter(d=>d.region===region).map(d=>data?.teams[d.id] || d.clubs);
const cupPool22 = (regions,data,from=0,to=4) => regions.flatMap(r=>(leaguesIn22(r,data)[0]||[]).slice(from,to));
const nationalCups22 = {BR:'Copa do Brasil',Inglaterra:'FA Cup',Espanha:'Copa del Rey',Alemanha:'DFB-Pokal',Itália:'Coppa Italia',França:'Coupe de France',Portugal:'Taça de Portugal',Argentina:'Copa Argentina',México:'Copa México',Japão:'Copa do Imperador'};
for (const region of Object.keys(country22)) {
  addCup22('cup:'+region,nationalCups22[region] || 'Copa nacional · '+region,'Copas nacionais',region==='BR'?[5,54,110,208,278,338]:offsets22(61,49),d=>unique22((region==='BR'?[d.berths40?.Copa,d.rioBerths43?.Copa]:[]).concat(leaguesIn22(region,d).flat())).filter(Boolean).slice(0,region==='BR'?64:32));
}
for (const region of Object.keys(regions)){
  addCup22('state:'+region,({SP:'Copa Paulista',RJ:'Copa Rio',RS:'Copa FGF'})[region]||'Copa estadual · '+regions[region],'Copas estaduais',offsets22(189,24,region==='SP'?7:5),d=>region==='SP'?paulEntrants43(d).flat().filter(Boolean):region==='RJ'?rioFirst43.flat().concat(rioDirect43):leaguesIn22(region,d).flat().slice(0,32));
}
addCup22('super:BR','Supercopa do Brasil','Copas nacionais',[23],d=>unique22(['BR:0','cup:BR'].map(id=>d.history.findLast(h=>h.id===id&&h.year===d.year-1)?.winner).filter(Boolean).concat(cupPool22(['BR'],d,0,2))).slice(0,2));
addCup22('regional:NE','Copa do Nordeste','Copas regionais',offsets22(82,21,4),d=>cupPool22(['AL','BA','CE','MA','PB','PE','PI','RN','SE'],d,0,2).slice(0,16));
addCup22('regional:CV','Copa Verde','Copas regionais',offsets22(83,21,4),d=>cupPool22(['AC','AM','AP','DF','ES','GO','MT','MS','PA','RO','RR','TO'],d,0,2).slice(0,16));
addCup22('regional:SS','Copa Sul-Sudeste','Copas regionais',offsets22(85,21,4),d=>unique22([d.rioBerths43?.Regional,...cupPool22(['MG','SP','RJ','SC','PR','RS'],d,0,2)].filter(Boolean)));
for (const [id,name,zone,low,high,days] of [
 ['lib','Libertadores','sul',0,4,offsets22(117,42)],['sula','Sul-Americana','sul',4,8,offsets22(124,42)],
 ['recopa','Recopa Sul-Americana','sul',0,1,[44]],
 ['ucl','Champions League','euro',0,3,offsets22(117,42)],['uel','Europa League','euro',3,6,offsets22(124,42)],
 ['uecl','Conference League','euro',6,9,offsets22(131,42)],['uefas','Supercopa da UEFA','euro',0,1,[51]],
 ['concacaf','Champions Cup CONCACAF','norte',0,8,offsets22(117,42)],
 ['caf','Champions League CAF','africa',0,5,offsets22(117,42)],
 ['afc','Champions League Elite AFC','asia',0,4,offsets22(117,42)],
 ['ofc','Champions League OFC','oceania',0,8,offsets22(117,42)]
]){
  const groupStages=['lib','sula','ucl','uel','uecl','concacaf','caf','afc'].includes(id);
  addCup22(id,name,'Continentais',id==='lib'?[89,...offsets22(days[0],28,8)]:groupStages?offsets22(days[0],28,8):days,d=>{
    const winnerYear = d.year-1;
    if(id==='recopa'||id==='uefas'){
      const refs=id==='recopa'?['lib','sula']:['ucl','uel'];
      return unique22(refs.map(k=>d.history.findLast(h=>h.id===k&&h.year===winnerYear)?.winner).filter(Boolean).concat(cupPool22(sets22[zone],d,0,1))).slice(0,2);
    }
    if(id==='lib')return unique22(cupPool22(sets22.sul,d,0,4).concat(cupPool22(['Argentina','Uruguai'],d,4,5),libQualifiers40(d).flat()));
    if(id==='sula'){
      const lib=cupDefs22.find(c=>c.id==='lib').pool(d);
      return unique22(cupPool22(['BR'],d,6,12).concat(cupPool22(sets22.sul.filter(k=>k!=='BR'),d,4,10))).filter(n=>!lib.includes(n));
    }
    return cupPool22(sets22[zone],d,low,high);
  },{groups:groupStages});
}
const worldPool22 = d => unique22(['lib','ucl','caf','afc','concacaf','ofc'].map(k=>d.history.findLast(h=>h.id===k&&h.year===d.year-1)?.winner).filter(Boolean).concat(cupPool22(['BR','Argentina','Inglaterra','Espanha','Marrocos','Japão','México','Nova Zelândia'],d,0,2))).slice(0,16);
addCup22('clubworld','Mundial de Clubes','Mundiais',[157,164,171,178],worldPool22,{every:4});
addCup22('inter','Copa Intercontinental','Mundiais',[342,349,356],d=>worldPool22(d).slice(0,8));
for (const [id,name,first,zone] of [['wc','Copa do Mundo',2030,'WORLD'],['copa','Copa América',2028,'NTSA'],['euro','Eurocopa',2028,'NTEU'],['gold','Copa Ouro',2027,'NTNA'],['asian','Copa da Ásia',2027,'NTAS'],['afcon','Copa Africana',2027,'NTAF'],['ofcnt','Copa das Nações OFC',2028,'NTOC']]){
  addCup22(id,name,'Seleções',offsets22(160,7,8),d=>(d.year-first)%(id==='gold'||id==='afcon'?2:4)===0?(zone==='WORLD'?Object.entries(sets22).filter(([k])=>k.startsWith('NT')).flatMap(([,ls])=>ls.slice(0,5)):sets22[zone]).map(nation22):[],{players:true,groups:true});
}
for(const def of leagueDefs22.filter(d=>d.paul)){
  const legs=def.level===0?1:2;
  addCup22('play:'+def.id,def.name+' · mata-mata','Estaduais',offsets22(def.level===0?71:119,7,3*legs),d=>{
    const table=standings22(def,d);
    if(def.level===3){
      const groups=groups22(def,d);
      const a=table.filter(x=>groups[0].includes(x.name)).slice(0,4);
      const b=table.filter(x=>groups[1].includes(x.name)).slice(0,4);
      return a.concat(b).map(x=>x.name);
    }
    return table.slice(0,8).map(x=>x.name);
  },{legs,tie:def.paul.rules.knockout_tie==='better_campaign'?'seed':'penalties'});
}
const playableClubs22 = unique22(leagueDefs22.flatMap(d=>d.clubs)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
const clubLeagues22 = new Map();
const currentClubs45 = new Set(playableClubs22);
// Primeiro as listas atuais. Depois os nomes que só existem nas antigas, para as carreiras em andamento.
for (const [d,names] of leagueDefs22.map(d=>[d,d.clubs]).concat(leagueDefs22.map(d=>[d,(d.before45||[]).filter(n=>!currentClubs45.has(n))]))) for (const n of names) {
  if(!clubLeagues22.has(n))clubLeagues22.set(n,[]);
  clubLeagues22.get(n).push(d);
}
Object.assign(aliasBR22,ALIAS45);
function rng22(text){
  let seed=2166136261;
  for(const c of text){seed=Math.imul(seed^c.charCodeAt(0),16777619);}
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
// Carreira criada antes da revisão das divisões: continua com os clubes, a ordem e a tabela que já tinha.
function keepLists45(d){
  for(const l of leagueDefs22)if(l.before45)d.teams[l.id]??=l.before45.slice();
  d.lists45=true;
  return d;
}
function state22(){
  if(s.season22) return s.season22.lists45?s.season22:keepLists45(s.season22);
  const year = s.world10?.year || +stamp22(s.day).slice(0,4);
  const data = {year,teams:{},results:{},cups:{},history:[],seed:Math.random().toString(36).slice(2),pendingDay:-1};
  if(s.world10){
    for(const [region,ls] of Object.entries(s.world10.groups||{})){
      ls.forEach((l,i)=>{for(const h of l.history||[])data.history.push({id:region+':'+i,year:h.year,winner:h.champion});});
    }
    delete s.world10;
  }
  if(s.founded || !clubLeagues22.has(s.club)){
    const options=leagueDefs22.filter(d=>d.region===(s.founded?.region||'SP'));
    const def=options.at(-1);
    data.teams[def.id]=unique22(def.clubs.concat(s.club));
  }
  if(clubLeagues22.has(s.club)&&!currentClubs45.has(s.club))keepLists45(data);
  data.lists45=true;
  // Legacy saves keep their date and scores. This season's past fixtures are simulated.
  s.season22=data;
  return data;
}
const fixtureCache22 = new WeakMap();
function groups22(def,d){
  const names=d.teams[def.id]||def.clubs;
  const initial=def.paul?.groups?.[0]?.map(id=>paulNames22[id]);
  if(initial && !d.teams[def.id])return [initial,names.filter(n=>!initial.includes(n))];
  return [names.slice(0,Math.ceil(names.length/2)),names.slice(Math.ceil(names.length/2))];
}
function regular22(def,d){
  if(!fixtureCache22.has(d))fixtureCache22.set(d,new Map());
  const cache=fixtureCache22.get(d);
  if(cache.has(def.id))return cache.get(def.id);
  const names=d.teams[def.id]||def.clubs;
  let rounds=schedule07(names),dates;
  if(def.paul){
    if(def.level===3){
      const [a,b]=groups22(def,d).map(schedule07);
      rounds=Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||[]).concat(b[i]||[]));
    }else rounds=rounds.slice(0,def.level===0?8:names.length-1+(names.length%2));
    const start=dayOf22(def.paul.start),end=def.level===0?63:def.level===3?112:105;
    const options=Array.from({length:end-start+1},(_,i)=>i+start).filter(i=>[0,3].includes(i%7));
    dates=rounds.map((_,i)=>i===0?start:options[Math.floor(i*(options.length-1)/Math.max(1,rounds.length-1))]);
    if(dates[1]<=start)dates[1]=start+1;
  }else if(regions[def.region]){
    rounds=rounds.slice(0,Math.ceil(rounds.length/2));
    dates=offsets22(10,7,rounds.length);
  }else{
    const start=def.start?dayOf22(def.start):78,end=def.end?dayOf22(def.end):332;
    const options=Array.from({length:end-start+1},(_,i)=>i+start).filter(i=>[1,5,6].includes(i%7));
    dates=rounds.map((_,i)=>options[Math.floor(i*(options.length-1)/Math.max(1,rounds.length-1))]);
  }
  const result=rounds.map((pairs,i)=>({def,round:i,day:yearStart22(d.year)+dates[i],pairs}));
  cache.set(def.id,result);
  return result;
}
function standings22(def,d=state22()){
  const rows=new Map((d.teams[def.id]||def.clubs).map(name=>[name,{name,j:0,p:0,gf:0,ga:0,w:0}]));
  for(const item of regular22(def,d)){
    const result=d.results[def.id]?.[item.round];
    if(!result)break;
    item.pairs.forEach(([a,b],i)=>{
      const [x,y]=result[i];
      for(const [name,g,h] of [[a,x,y],[b,y,x]]){
        const r=rows.get(name);r.j++;r.gf+=g;r.ga+=h;r.p+=g>h?3:g===h?1:0;r.w+=+(g>h);
      }
    });
  }
  return rank07({rows:[...rows.values()]});
}
function cupAt22(def,d,create=false){
  const existing=d.cups[def.id];
  if(existing){
    if(create&&!existing.profile43&&!existing.rounds.length){
      const revised=buildRegional43(def,d);
      if(revised)return d.cups[def.id]=revised;
    }
    return existing;
  }
  if(def.every>1 && (d.year-2029)%def.every!==0)return null;
  if(!create)return null;
  const regional=buildRegional43(def,d);
  if(regional)return d.cups[def.id]=regional;
  const pool=unique22(def.pool(d));
  if(def.id==='lib'){
    const prelim=libQualifiers40(d);
    if(prelim.length===2)return d.cups[def.id]={pre40:true,prelim,alive:pool.slice(),seed:pool,groups:[],rounds:[],champion:null};
  }
  const clubs=def.groups&&pool.length>=8?pool.slice(0,Math.floor(pool.length/4)*4):pool;
  if(clubs.length<2)return null;
  const groups=def.groups&&clubs.length>=8?Array.from({length:clubs.length/4},(_,i)=>clubs.slice(i*4,(i+1)*4)):[];
  return d.cups[def.id]={alive:clubs.slice(),seed:clubs,groups,rounds:[],champion:null};
}
function roundCup22(def,d,create=false){
  const c=cupAt22(def,d,create);
  const days=competitionDates40(def,c);
  if(!c||c.champion||c.rounds.length>=days.length)return null;
  const day=yearStart22(d.year)+days[c.rounds.length];
  if(c.profile43)return regionRound43(def,c,d,day);
  if(c.pre40&&c.rounds.length===0)return {def,c,round:0,day,pairs:c.prelim,preliminary:true};
  const groupDay=c.rounds.length-(c.pre40?1:0);
  if(c.groups?.length&&groupDay<3){
    const pairs=c.groups.flatMap(g=>schedule07(g)[groupDay]);
    return {def,c,round:c.rounds.length,day,pairs,group:true};
  }
  const previous=c.rounds.at(-1);
  const second=def.legs===2 && c.rounds.length%2===1;
  const alive=c.alive.slice(), byes=[], pairs=[];
  if(second) previous.pairs.forEach(([a,b])=>pairs.push([b,a]));
  else{
    const size=2**Math.ceil(Math.log2(alive.length));
    byes.push(...alive.splice(0,size-alive.length));
    while(alive.length>1)pairs.push([alive.shift(),alive.pop()]);
  }
  return {def,c,second,byes,round:c.rounds.length,day,pairs};
}
function cupTables22(cup){
  return (cup.groups||[]).map(names=>{
    const rows=names.map(name=>({name,j:0,p:0,gf:0,ga:0,w:0}));
    const lookup=new Map(rows.map(r=>[r.name,r]));
    for(const item of cup.rounds.filter(r=>r.group)){
      item.pairs.forEach(([a,b],i)=>{
        if(!lookup.has(a)||!lookup.has(b))return;
        const [x,y]=item.result[i];
        result07({rows},a,b,x,y);
      });
    }
    return rank07({rows});
  });
}
// Chance de gol em cada uma das cinco oportunidades do jogo. A cada 13 pontos de vantagem ela dobra.
// Assim o campeão e o lanterna fecham com pontuação parecida com a das temporadas reais de data/historico.json.
const homeEdge45=2;
const goalRate45=edge=>Math.max(.04,Math.min(.7,.27*2**(edge/13)));
function scoreCPU22(d,item,a,b,i){
  const rnd=rng22([d.seed,d.year,item.def.id,item.round,i].join(':'));
  const edge=clubOverall45(a)-clubOverall45(b)+homeEdge45;
  return [edge,-edge].map(x=>{let goals=0;const chance=goalRate45(x);for(let j=0;j<5;j++)goals+=+(rnd()<chance);return goals;});
}
function playRound22(d,item,userIndex=-1,userScore=[]){
  const {def,pairs,round,c}=item;
  const result=pairs.map(([a,b],i)=>i===userIndex?userScore:scoreCPU22(d,item,a,b,i));
  settle30(d,item,result);
  if(c?.profile43)return regionalResult43(d,item,result,userIndex);
  if(!c){
    (d.results[def.id]??=[])[round]=result;
    const planned=regular22(def,d)[round].day;
    if(item.day!==planned)(d.rescheduled??={})[def.id+':'+round]=item.day;
    return;
  }
  if(item.group){
    c.rounds.push({pairs,result,winners:[],day:item.day,group:true});
    if(c.rounds.filter(r=>r.group).length===3){
      const tables=cupTables22(c);
      c.alive=[...tables.map(t=>t[0].name),...tables.map(t=>t[1].name)];
    }
    return;
  }
  const firstLeg=def.legs===2&&!item.second;
  const previous=c.rounds.at(-1);
  const winners=result.map(([x,y],i)=>{
    let [a,b]=pairs[i];
    if(firstLeg)return null;
    if(item.second){x+=previous.result[i][1];y+=previous.result[i][0];}
    if(x!==y)return x>y?a:b;
    if(def.tie==='seed')return c.seed.indexOf(a)<c.seed.indexOf(b)?a:b;
    return i===userIndex&&item.penWinner44&&[a,b].includes(item.penWinner44)?item.penWinner44:rng22(d.seed+def.id+round+i)()<.5?a:b;
  });
  c.rounds.push({pairs,result,winners,day:item.day,preliminary:!!item.preliminary});
  if(item.preliminary){
    const qualifiers=new Set(pairs.flat());
    const main=c.seed.filter(n=>!qualifiers.has(n)).concat(winners);
    const candidates=main.slice(0,Math.floor(main.length/4)*4);
    c.alive=candidates;
    c.groups=Array.from({length:candidates.length/4},(_,i)=>candidates.slice(i*4,(i+1)*4));
    return;
  }
  if(!firstLeg){
    const byes=item.second?c.alive.filter(n=>!pairs.flat().includes(n)):item.byes;
    c.alive=byes.concat(winners);
    if(c.alive.length===1){
      c.champion=c.alive[0];
      if(c.champion===s.club || c.champion===s.selection22){
        s.news.push('Título conquistado · '+def.name);
        if(slot>=3)s.budget=(s.budget??100000)+18000;
      }
    }
  }
}
function activeSide22(item){
  if(item.def.players)return slot<3?s.selection22:'';
  return s.club;
}
function ownIndex22(item){const name=activeSide22(item);return name?item.pairs.findIndex(p=>p.includes(name)):-1;}
function events22(d,upTo){
  const events=[];
  for(const def of leagueDefs22){
    const next=regular22(def,d)[d.results[def.id]?.length||0];
    if(next?.day<=upTo)events.push(next);
  }
  for(const def of cupDefs22){
    const nextOn=competitionDates40(def,d.cups[def.id])[d.cups[def.id]?.rounds.length||0];
    if(yearStart22(d.year)+nextOn>upTo || nextOn===undefined)continue;
    if(def.id.startsWith('play:')){
      const league=leagueDefs22.find(l=>l.id===def.id.slice(5));
      if((d.results[league.id]?.length||0)<regular22(league,d).length)continue;
    }
    const item=roundCup22(def,d,true);
    if(item?.day<=upTo)events.push(item);
  }
  return events.sort((a,b)=>a.day-b.day||a.def.id.localeCompare(b.def.id));
}
function pending22(simulateOwn=false, limit=s.day){
  const d=state22();
  for(;;){
    const item=events22(d,limit).map(item=>ownIndex22(item)>=0&&!simulateOwn?{...item,day:Math.max(item.day,(d.lastPlayed??-2)+1)}:item).filter(item=>item.day<=limit).sort((a,b)=>a.day-b.day)[0];
    if(!item)return null;
    const index=ownIndex22(item);
    if(index>=0&&!simulateOwn)return {...item,index,pair:item.pairs[index]};
    playRound22(d,item);
  }
}
function peek22(){
  const pending=pending22();
  if(pending)return pending;
  const d=state22(), candidates=[];
  for(const def of leagueDefs22){
    if(!(d.teams[def.id]||def.clubs).includes(s.club))continue;
    const item=regular22(def,d).slice(d.results[def.id]?.length||0).find(x=>ownIndex22(x)>=0);
    if(item)candidates.push({...item});
  }
  for(const def of cupDefs22){
    if(!d.cups[def.id] && (def.id.startsWith('play:') || !def.pool(d).includes(def.players?s.selection22:s.club)))continue;
    const c=d.cups[def.id];
    if(c?.champion||c&&!c.alive.includes(def.players?s.selection22:s.club)&&!(c.profile43==='rj'&&(c.rounds.length<=2&&c.direct.includes(s.club)||c.rounds.length>=8&&c.bronze43?.includes(s.club))))continue;
    if(def.every>1&&(d.year-2029)%def.every!==0)continue;
    const known=roundCup22(def,d);
    if(known&&ownIndex22(known)>=0)candidates.push(known);
    else if(!c)candidates.push({def,day:yearStart22(d.year)+competitionDates40(def,null)[0],pairs:[]});
  }
  for(const item of candidates)item.day=Math.max(item.day,(d.lastPlayed??-2)+1);
  const next=candidates.sort((a,b)=>a.day-b.day)[0];
  if(!next)return null;
  return {...next,pair:next.pairs[ownIndex22(next)]};
}
function closeSeason22(){
  const d=state22(), teams={};
  pending22(true,yearStart22(d.year+1)-1);
  for(const region of unique22(leagueDefs22.map(l=>l.region))){
    const defs=leagueDefs22.filter(l=>l.region===region);
    const tables=defs.map(l=>standings22(l,d));
    const rankings=tables.map(rows=>rows.map(r=>r.name));
    const carry=rankings.map(names=>names.slice());
    defs.forEach((l,i)=>{
      const playoff=d.cups['play:'+l.id];
      const winner=playoff?.champion || rankings[i][0];
      d.history.push({id:l.id,year:d.year,winner});
      if(winner===s.club)s.news.push('Campeão · '+l.name+' '+d.year);
    });
    for(let i=0;i<defs.length-1;i++){
      if(defs[i+1].level!==defs[i].level+1)continue;
      const count=Math.min(region==='BR'?4:2,Math.floor(rankings[i].length/3), Math.floor(rankings[i+1].length/3));
      if(!count)continue;
      const higher=defs[i],lower=defs[i+1];
      const down=higher.id==='SP:3'?groups22(higher,d).map(g=>rankings[i].filter(n=>g.includes(n)).at(-1)):rankings[i].slice(-count);
      const playoff=d.cups['play:'+lower.id];
      const finalists=playoff?.rounds.at(-1)?.pairs.flat();
      const up=finalists?.length===2?finalists.slice(0,count):rankings[i+1].slice(0,count);
      carry[i]=carry[i].filter(n=>!down.includes(n)).concat(up);
      carry[i+1]=carry[i+1].filter(n=>!up.includes(n)).concat(down);
    }
    defs.forEach((l,i)=>{teams[l.id]=carry[i];});
  }
  for(const [id,c] of Object.entries(d.cups))if(c.champion)d.history.push({id,year:d.year,winner:c.champion});
  recordSeason30(d);updateCareerTotals40(d);
  const berths40=cupPath40(d,teams),rioBerths43=rioPath43(d,teams,berths40);
  s.season22={year:d.year+1,teams,berths40,rioBerths43,results:{},cups:{},history:d.history.filter(h=>h.year>=d.year-9),seed:d.seed};
  s.season++;s.played=s.goals=s.points=s.gf=s.ga=0;
  s.news.push('Nova temporada · '+(d.year+1)+' · acessos e rebaixamentos atualizados');
}
function advanceTime22(target){
  const initial=s.day;
  while(s.day<target){
    if(pending22())break;
    const next=s.day+1;
    if(next>=yearStart22(state22().year+1))closeSeason22();
    s.day=next;s.energy=Math.min(100,s.energy+8);
    familyStep();
    processRequests22();
    moneyDay30();coachDay40();transferDay40();
    if(s.day%30===0&&slot>=3&&projectLevel32('academy')>1){
      budgetChange22((projectLevel32('academy')-1)*700,'Receita de formação · categorias de base');
    }
    if(slot<3&&s.overall>=75&&totals06().games>=15&&!s.selection22){
      const iso=Object.keys(country22).find(k=>k===s.nation || k==='BR'&&s.nation==='Brasil');
      const code=country22[iso];
      if(code){s.selection22=nation22(code);s.news.push('Convocação simulada para '+s.selection22);}
    }
  }
  return s.day>initial;
}
advance=function(n){
  const now=new Date(epoch22+s.day*msDay22);
  const nextMonth=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1));
  const target=n==='match'?(peek22()?.day??yearStart22(state22().year+1)):n==='month'?(nextMonth-epoch22)/msDay22:s.day+n;
  advanceTime22(target);
  msg(pending22()?'Partida disponível na agenda.':'Calendário atualizado.');
};
date=()=>dateLabel22(s.day);
league=()=>peek22()?.def.name||'Intervalo de temporada';
opponent=()=>{
  if(match?.opponent22)return match.opponent22;
  const item=peek22();
  return item?.pair?.find(n=>n!==activeSide22(item))||'A definir';
};
finish=function(a,b,g=0,ass=0,report=null){
  const item=pending22();
  if(!item)return msg('Avance até o dia da partida.');
  const team=activeSide22(item), other=item.pair.find(n=>n!==team);
  const score=item.pair[0]===team?[a,b]:[b,a];
  const d=state22();
  recordPlayers40(d,item,item.index,team,a,b,g,ass,report);
  item.penWinner44=report?.shoot44?.winner;
  playRound22(d,item,item.index,score);
  d.lastPlayed=s.day;
  const t=totals06();
  if(!Object.hasOwn(t.clubs,team))Object.defineProperty(t.clubs,team,{value:{games:0,goals:0,assists:0},enumerable:true,writable:true});
  const c=t.clubs[team];
  for(const row of [t,c]){row.games++;row.goals+=g;row.assists+=ass;}
  const line=date()+' · '+team+' '+a+' × '+b+' '+other+' · '+item.def.name;
  t.matches.push(line);s.news.push(line);
  for(const goal of [1,50,100,250,500,1000])if(t.goals>=goal&&t.goals-g<goal)t.milestones.push(goal+' gols na carreira');
  s.played++;s.goals+=g;s.gf+=a;s.ga+=b;s.points+=a>b?3:a===b?1:0;s.energy=Math.max(0,s.energy-12);
  resultLife30(item,a,b,g,ass,report);directorsResult40(a,b);
  if(slot>=3&&!item.def.players){
    const home=item.pair[0]===team;
    budgetChange22(home?2200:850,home?'Bilheteria · mandante':'Receita de partida · visitante');
    if(home&&projectLevel32('stadium')>1)budgetChange22((projectLevel32('stadium')-1)*350,'Bônus de bilheteria · estádio');
    if(a>b)budgetChange22(1800,'Prêmio de vitória');
  }
  page='Pós-jogo';msg(a+' × '+b+' · '+item.def.name);
};
