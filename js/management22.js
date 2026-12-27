// Elenco, mercado e decisões de comissão técnica e diretoria.
const formations22=['4-3-3','4-4-2','3-5-2','4-2-3-1'];
const tactics22=['Equilibrado','Ofensivo','Defensivo','Posse de bola'];
const positions22=['GOL','DEF','MEI','ATA'];
function clubInfo22(club){
  const homes=(clubLeagues22.get(club)||[]).map(l=>country22[l.region]||'BR');
  // A ficha de um xará de outro país não vale. Mônaco e Andorra são exceção: jogam na liga do vizinho.
  const fits=info=>!info[2]||!homes.length||homes.includes(info[2])||['MC','AD'].includes(info[2]);
  const names=[club,...Object.keys(aliasBR22).filter(name=>aliasBR22[name]===club)];
  return names.map(key22).filter(k=>k&&Object.hasOwn(HF_DATA.metadata,k)).map(k=>HF_DATA.metadata[k]).find(fits)||['','','','',''];
}
function roster22(club,historical=false){
  const management=management22();
  const current=club===s.club, key=key22(club);
  const imported=Object.hasOwn(s.rosters||{},club)?s.rosters[club]:[];
  const importedPlayers=(historical?[]:imported).map((p,i)=>({...p,id:'i-'+key+'-'+i,overall:p.overall||62,tag:'Importado'}));
  const source=typeof realSquad44==='function'?realSquad44(club):null;
  const list=importedPlayers.length?importedPlayers:sourcePlayers44(source,club);
  const random=rng22(club);
  const first=['Gabriel','Lucas','Rafael','Mateus','André','Daniel','Bruno','Felipe','Caio','João','Pedro','Vitor','Yuri','Léo','Nicolas','Leonardo','Enzo','Henry','Samuel','Gustavo'];
  const last=['Ferraz','Monteiro','Valença','Lopes','Moura','Campos','Vieira','Alves','Rocha','Costa','Dias','Pires','Bastos','Mendes','Freitas','Amaral','Matos','Pereira','Neves','Reis'];
  const pick=a=>a[Math.floor(random()*a.length)];
  const basis=clubBase45(club)-10; // com 23 nomes, a média dos onze melhores fica na força do clube
  const counts=positions22.map(pos=>list.filter(p=>p.position===pos).length);
  const quota=[3,7,7,6];
  for(let i=0;list.length<23;i++){
    const idx=counts.findIndex((n,k)=>n<quota[k]);
    if(idx<0)break;
    counts[idx]++;
    list.push({id:'g-'+key+'-'+i,name:pick(first)+' '+pick(last),position:positions22[idx],age:17+Math.floor(random()*19),overall:Math.max(15,Math.min(94,basis+Math.floor(random()*15))),tag:'Fictício'});
  }
  if(historical)return list;
  return list.filter(p=>!management.departures.includes(p.id)).concat(current?management.signings:[],(s.soldTo41||[]).filter(x=>x.club===club).map(x=>x.player));
}
function management22(){
  s.management22??={club:s.club,signings:[],departures:[],lineup:[],requests:[],transactions:[],facility:1,lastTrain:-1};
  if(s.management22.club!==s.club){
    const {requests,transactions}=s.management22;
    s.management22={club:s.club,signings:[],departures:[],lineup:[],requests,transactions,facility:1,lastTrain:-1};
  }
  return s.management22;
}
function window22(){
  const stamp=stamp22(s.day).slice(5);
  return refBR22.transfer_windows.some(([a,b])=>a.slice(5)<=stamp&&stamp<=b.slice(5));
}
function log22(text,amount=0){
  management22().transactions.push({date:date(),text,amount});
}
function budgetChange22(amount,description){
  s.budget=(s.budget??100000)+amount;
  log22(description,amount);
}
function lineup22(){
  if(slot>=6)return directorXI40();
  const d=management22(), roster=roster22(s.club);
  const lookup=new Map(roster.map(p=>[p.id,p])), used=new Set();
  const expected=plannedPositions31();
  const ranked=roster.slice().sort((a,b)=>b.overall-a.overall);
  const planned=expected.map((pos,i)=>{
    const p=lookup.get(d.lineup[i]);
    if(!p||p.position!==pos||used.has(p.id))return null;
    used.add(p.id);return p;
  });
  const take=pos=>{
    const p=ranked.find(p=>p.position===pos&&!used.has(p.id));
    if(p)used.add(p.id);
    return p;
  };
  return planned.map((p,i)=>p||take(expected[i])).map(p=>p||take(ranked.find(p=>!used.has(p.id))?.position)).filter(Boolean);
}
function replace22(i,id){
  if(slot<3||slot>=6)return;
  const player=roster22(s.club).find(p=>p.id===id);
  if(!player||player.position!==plannedPositions31()[i])return;
  const list=lineup22().map(p=>p.id);
  const existing=list.indexOf(id);
  if(existing>=0)list[existing]=list[i];
  list[i]=id;management22().lineup=list;
  save();render();
}
function changeTactic22(field,value){
  if(slot<3||slot>=6)return;
  const options=field==='formation'?formations22:tactics22;
  if(!options.includes(value))return;
  s[field]=value;
  if(field==='formation')management22().lineup=[];
  msg('Plano tático atualizado.');
}
function training22(){
  const m=management22();
  if(slot<3||slot>=6||m.lastTrain===s.day)return;
  m.lastTrain=s.day;
  s.prep22=Math.min(12,(s.prep22||0)+3);
  msg('Sessão concluída. Preparação da equipe +3.');
}
const projects22={
  facility:{label:'Centro de treinamento',cost:15000},
  stadium:{label:'Estádio',cost:22000},
  scouting:{label:'Observação de atletas',cost:8000},
  academy:{label:'Categorias de base',cost:12000}
};
const maxProject32=5;
function projectLevel32(id){
  return Math.min(maxProject32,Math.max(1,Math.trunc(Number(management22()[id])||1)));
}
function invest22(id){
  if(slot<3||!Object.hasOwn(projects22,id))return;
  const p=projects22[id],m=management22();
  const level=projectLevel32(id);
  if(level>=maxProject32)return msg(p.label+' já está no nível máximo.');
  if(slot<6){
    if(m.requests.some(x=>x.id===id&&x.pending))return msg('Já existe uma solicitação em análise.');
    m.requests.push({id,pending:true,day:s.day});
    return msg('Solicitação encaminhada à diretoria.');
  }
  if((s.budget??100000)<p.cost)return msg('Orçamento insuficiente.');
  budgetChange22(-p.cost,'Investimento · '+p.label);
  m[id]=level+1;
  msg(p.label+' · nível '+m[id]+'/5 · '+projectEffect32(id,m[id])+'.');
}
function processRequests22(){
  const m=s.management22;
  if(!m||slot<3||slot>=6)return;
  for(const r of m.requests.filter(x=>x.pending&&s.day-x.day>=3)){
    const p=projects22[r.id];
    r.pending=false;
    r.approved=projectLevel32(r.id)<maxProject32&&(s.budget??100000)>=p.cost*2;
    if(r.approved){
      budgetChange22(-p.cost,'Solicitação aprovada · '+p.label);
      m[r.id]=projectLevel32(r.id)+1;
    }
    s.news.push('Diretoria '+(r.approved?'aprovou':'recusou')+' o pedido de investimento em '+p.label+'.');
  }
}
function marketPool22(){
  const primary=clubLeagues22.get(s.club)?.[0]||leagueDefs22[0];
  const rng=rng22(s.club+' mercado '+stamp22(s.day).slice(0,7));
  const local=leaguesIn22(primary.region,state22()).flat();
  const clubs=unique22(local.concat(playableClubs22)).filter(n=>n!==s.club);
  const results=[];
  for(let i=0;i<32;i++){
    const club=clubs[Math.floor(rng()*Math.min(clubs.length,350))];
    const list=roster22(club);
    const p=list[Math.floor(rng()*list.length)];
    if(!p||results.some(x=>x.id===p.id)||roster22(s.club).some(x=>x.id===p.id))continue;
    results.push({...p,club,cost:Math.round((4000+p.overall*p.overall*3-(p.age-20)*180)/100)*100});
    if(results.length>=12+(projectLevel32('scouting')-1)*3)break;
  }
  return results;
}
function sign22(id){
  if(slot<3||!window22())return msg('O mercado está fechado.');
  const m=management22(), player=findOffer40(id);
  if(!player||roster22(s.club).length>=40)return msg('A contratação está indisponível.');
  if((s.budget??100000)<player.cost)return msg('Orçamento insuficiente.');
  m.departures.push(player.id);m.signings.push(player);
  budgetChange22(-player.cost,'Contratação · '+player.name);
  s.news.push(s.club+' contrata '+player.name+'.');
  msg('Jogador contratado.');
}
function sellPlayer22(id){
  if(slot<3||!window22())return msg('O mercado está fechado.');
  const r=roster22(s.club),p=r.find(x=>x.id===id);
  if(!p||r.length<=18||r.filter(x=>x.position===p.position).length<=2)return msg('A operação deixaria o elenco sem cobertura suficiente.');
  const m=management22();
  m.departures.push(id);m.signings=m.signings.filter(x=>x.id!==id);
  m.lineup=m.lineup.filter(x=>x!==id);
  budgetChange22(Math.round(p.overall*p.overall*2/100)*100,'Venda · '+p.name);
  msg('Venda concluída.');
}
const clubReputation22 = n => (clubOverall45(n)-60)*0.55;
function strength22(){
  if(slot<3)return (s.overall-60)*.26-(100-s.energy)*.12;
  const roster=lineup22();
  const level=roster.reduce((n,p)=>n+p.overall,0)/Math.max(1,roster.length);
  return (level-60)*.85+(slot>=6?(headCoach40().coach.rating-60)*.22:0)+(s.prep22||0)*.55+(projectLevel32('facility')-1)*1.4;
}
const level45=list=>list.reduce((n,p)=>n+p.overall,0)/Math.max(1,list.length);
const eleven45=team=>slot<3||team!==s.club?selection44(team):lineup22();
// Vantagem do seu time nesta partida, em pontos de OVR: a diferença entre os onze em campo, o mando e o que você acrescenta
// (preparação, centro de treinamento e técnico; no modo Jogador, a sua nota e a sua energia).
function edge45(item){
  const team=activeSide22(item), rival=item.pair.find(n=>n!==team);
  const own=level45(eleven45(team)), extra=strength22()-(slot<3?0:(own-60)*.85);
  return own-level45(eleven45(rival))+extra*.35+(item.pair[0]===team?homeEdge45:-homeEdge45);
}
simulate06=function(){
  if(typeof live30!=='undefined'){clearTimeout(clock30);live30=null;}
  const fixture=pending22();
  if(!fixture)return msg('Avance até a próxima partida.');
  const edge=edge45(fixture), style=slot>=6?directorPlan40().style:s.style;
  const own=goalRate45(edge)+(style==='Ofensivo'?.07:0);
  const against=goalRate45(-edge)+(style==='Defensivo'?-.06:style==='Ofensivo'?.04:0);
  const score=p=>Array.from({length:5},()=>+(Math.random()<p)).reduce((a,b)=>a+b,0);
  const a=score(own),b=score(against),g=slot<3?Math.min(a,score(s.pos==='Atacante'?.18:.08)):0;
  const ass=slot<3?Math.min(a-g,score(s.pos==='Meia'?.18:.08)):0;
  s.prep22=Math.max(0,(s.prep22||0)-2);
  finish(a,b,g,ass);
}
accept=function(){
  if(!s.offer||!clubLeagues22.has(s.offer.club))return;
  if(slot<3&&!window22())return msg('Contrato disponível durante a janela.');
  s.club=s.offer.club;s.salary=s.offer.salary;s.offer=null;
  if(slot>=3){s.budget=100000;management22();}
  msg('Contrato assinado.');
};
const positionAliases22={
  gol:'GOL',goleiro:'GOL',gk:'GOL',
  def:'DEF',defensor:'DEF',zagueiro:'DEF',lateral:'DEF',df:'DEF',
  mei:'MEI',meia:'MEI',meiocampista:'MEI',volante:'MEI',mf:'MEI',
  ata:'ATA',atacante:'ATA',ponta:'ATA',fw:'ATA'
};
importRoster=async function(input){
  const file=input.files[0];
  if(!file)return;
  try{
    if(file.size>2_000_000)throw Error();
    const {clubs}=JSON.parse(await file.text());
    if(!Array.isArray(clubs)||!clubs.length||clubs.length>1500)throw Error();
    const updated=Object.assign(Object.create(null),s.rosters||{});
    for(const c of clubs){
      const name=typeof c.name==='string'?c.name.trim():'';
      if(!name||name.length>100||['__proto__','constructor','prototype'].includes(name)||!Array.isArray(c.players)||c.players.length>60)throw Error();
      updated[name]=c.players.map(p=>{
        const position=typeof p.position==='string'?positionAliases22[key22(p.position)]:'';
        const overall=p.overall??62;
        if(typeof p.name!=='string'||!p.name.trim()||p.name.length>100||!position||!Number.isInteger(p.age)||p.age<15||p.age>80||!Number.isInteger(overall)||overall<1||overall>99)throw Error();
        return {name:p.name.trim(),position,age:p.age,overall};
      });
    }
    s.rosters=updated;
    rosterPick22=clubs[0].name.trim();
    msg('Elencos importados.');
  }catch{
    msg('Arquivo inválido. Confira o modelo de elencos incluído no jogo.');
  }
};
function clubStanding44(club,d=state22()){
  const ratings=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(club)).map(l=>{
    if(l.region==='BR')return [87,74,64,55][l.level]??45;
    if(l.region==='SP')return [68,57,48,40,33][l.level]??32;
    if(Object.hasOwn(regions,l.region))return 53-l.level*9;
    const top=new Set(['Inglaterra','Espanha','Alemanha','Itália','França']);
    return (top.has(l.region)?88:73)-l.level*14;
  });
  return Math.max(30,...ratings);
}
function careerIndex44(){
  const d=state22(), games=totals06(), standing=clubStanding44(s.club,d);
  const active=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(s.club));
  const origin=clubLeagues22.get(s.club)||[];
  const gained=active.reduce((max,l)=>{
    const start=origin.find(x=>x.region===l.region);
    return start?Math.max(max,start.level-l.level):max;
  },0);
  const titles=d.history.filter(h=>h.winner===s.club&&h.year>=2027).length;
  const form=(life30().recent40||[]).slice(-5);
  const points=form.reduce((n,m)=>n+(m.a>m.b?3:m.a===m.b?1:0),0);
  const formBoost=form.length?((points/form.length)-1)*3:0;
  const level=slot<3?s.overall+Math.min(8,2*(games.goals+games.assists)/Math.max(1,games.games))+formBoost:
    .65*standing+.35*(s.reputation??20)+gained*6+Math.min(12,titles*2)+formBoost+Math.min(8,games.games/18);
  return {standing,level:Math.round(Math.max(30,Math.min(99,slot<3?level:Math.max(standing-5,level)))),titles,gained};
}
offer=function(){
  if(slot<3&&!window22())return msg('A próxima janela de transferências ainda está fechada.');
  if(s.offer?.level44&&s.offer.day44===s.day)return msg('Você já tem uma proposta de hoje.');
  const d=state22(), assessment=careerIndex44();
  const active=unique22(leagueDefs22.flatMap(l=>d.teams[l.id]||l.clubs)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const options=active.filter(n=>n!==s.club&&!n.includes('(fic.)')).map(club=>({club,target:clubStanding44(club,d)}));
  const floor=slot<3?assessment.level-10:Math.max(assessment.standing-6,assessment.level-10);
  const candidates=options.filter(o=>o.target>=floor&&o.target<=assessment.level+11&&Math.abs(o.target-assessment.level)<=12);
  const best=(candidates.length?candidates:options.filter(o=>o.target>=floor)).sort((a,b)=>Math.abs(a.target-assessment.level)-Math.abs(b.target-assessment.level)).slice(0,18);
  if(!best.length)return msg('Nenhum clube no seu patamar está negociando hoje.');
  const random=rng22(s.club+'|'+s.day+'|'+assessment.level);
  const selected=best[Math.floor(random()*best.length)];
  const base=Math.round((850+Math.max(0,selected.target-32)**2*8)/50)*50;
  s.offer={club:selected.club,salary:Math.max(s.salary+250,base),level44:selected.target,day44:s.day};
  msg('Nova proposta compatível com sua trajetória.');
};
// Códigos de elenco do clube: primeiro a tabela revisada, depois o nome. Nome sem letras latinas não vira chave.
function squadIds45(club){
  if(Object.hasOwn(LINKS45,club))return [].concat(LINKS45[club]||[]);
  const names=[club,...Object.keys(aliasBR22).filter(name=>aliasBR22[name]===club)];
  const key=names.map(key22).find(k=>k&&Object.hasOwn(SQUADS44.lookup,k));
  return key?[SQUADS44.lookup[key]]:[];
}
function realSquad44(club){
  const [main,...extra]=squadIds45(club).map(id=>SQUADS44.clubs[id]).filter(Boolean);
  if(!main||!extra.length)return main||null;
  return {...main,players:extra.flatMap(c=>c.players).concat(main.players)};
}
// OVR estimado para o jogo, não notas oficiais EA.
// Força do clube: a tabela revisada em data/clubs45.js e, para quem não está nela, a faixa da divisão com uma pequena variação fixa.
const nationBase45=new Map(Object.entries(NATIONS45).map(([iso,level])=>[nation22(iso),level]));
function clubBase45(club){
  const known=[club,aliasBR22[club]].find(n=>n&&Object.hasOwn(FORCE45,n));
  if(known)return FORCE45[known];
  if(nationBase45.has(club))return nationBase45.get(club);
  const founded=s?.founded&&s.club===club?leagueDefs22.filter(l=>l.region===s.founded.region).slice(-1):[];
  const band=l=>{
    const list=BANDS45[l.region];
    return list?list[l.level]??list.at(-1)-8*(l.level-list.length+1):48-9*l.level;
  };
  const base=Math.max(30,...(clubLeagues22.get(club)||founded).map(band));
  return Math.max(20,Math.min(90,base+Math.round((rng22('club45:'+club)()-.5)*8)));
}
// Nota já conhecida do jogador: a revisada, a calculada pelo valor de mercado ou a da tabela LEVELS45.
// Sem valor de mercado, o cadastro só repete a média da liga: um garoto da base virava titular.
function knownLevel45([id,,,,reviewed,details]){
  return Number.isInteger(reviewed)&&(!details||details.marketValueEUR>0)?reviewed:LEVELS45.get(id);
}
function sourcePlayers44(source,club){
  if(!source)return [];
  const base=clubBase45(club), lift=LIFT45[clubLeagues22.get(club)?.[0]?.region]||0, seen=new Set();
  const level=p=>{const n=knownLevel45(p);return n&&p[5]?n+lift:n;};
  const list=source.players.filter(p=>!seen.has(p[0])&&seen.add(p[0]));
  // Com os titulares já avaliados, quem sobra sem nota é reserva. Sem ninguém avaliado, o elenco gira em torno da força do clube.
  const rated=list.filter(level).length>=6;
  const squad=list.map(player=>{
    const [id,name,position,age,,details]=player, known=level(player);
    const ageAdj=age<21?-4:age>34?-3:0, sway=rng22('ovr45:'+id)()-.5;
    const guess=rated?Math.min(base-6,Math.round(37+base*.4))+ageAdj+Math.round(sway*8):base-5+ageAdj+Math.round(sway*18);
    const overall=known??Math.max(15,Math.min(94,guess));
    return {id:'r-'+id,name,position,age,overall,...(details||{}),tag:!known?'Nome real · OVR estimado':details?'Nome real · OVR HF estimado TM':'Nome real · OVR HF revisado'};
  });
  if(rated||!squad.length)return squad;
  // As estimativas sobem ou descem juntas até os onze melhores baterem com a força do clube.
  const best=squad.map(p=>p.overall).sort((a,b)=>b-a).slice(0,11), gap=Math.round(base-best.reduce((n,x)=>n+x,0)/best.length);
  return squad.map((p,i)=>level(list[i])?p:{...p,overall:Math.max(15,Math.min(94,p.overall+gap))});
}
const clubOverallCache45=new Map();
function clubOverall45(club){
  if(clubOverallCache45.has(club))return clubOverallCache45.get(club);
  const players=sourcePlayers44(realSquad44(club),club).sort((a,b)=>b.overall-a.overall).slice(0,11);
  const base=clubBase45(club);
  const result=players.length?Math.round((players.reduce((n,p)=>n+p.overall,0)+Math.max(0,11-players.length)*base)/11):base;
  if(clubLeagues22.has(club))clubOverallCache45.set(club,result);
  return result;
}
