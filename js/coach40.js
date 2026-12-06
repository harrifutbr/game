const coachesNamed40={
  Palmeiras:{name:'Abel Ferreira',rating:87,formation:'4-2-3-1',style:'Equilibrado',source:'https://www.palmeiras.com.br/noticias/abel-ferreira-renova-com-palmeiras-ate-fim-de-2027-orgulho-gratidao-e-responsabilidade/'}
};
const coachFirst40=['Artur','Abel','Caetano','Damião','Elias','Fabiano','Gilberto','Hugo','Ivan','Jonas','Laerte','Márcio','Nelson','Otávio','Paulo','Régis','Samuel','Tadeu','Ulisses','Vicente','Wilson','Álvaro','Silas','Renato'];
const coachLast40=['Avelar','Barbosa','Caldas','Duarte','Espíndola','Fagundes','Gouveia','Holanda','Ibiapina','Junqueira','Lacerda','Matos','Nogueira','Oliveira','Prazeres','Queiroz','Ribeiro','Sales','Teixeira','Viana','Ferraz','Rios','Frota','Vidigal','Pereira','Ramos','Machado','Portela','Campos','Pinto','Torres'];
function candidate40(i,boundClub=''){
  const rand=rng22('coach40:'+i);
  const name=coachFirst40[i%coachFirst40.length]+' '+coachLast40[Math.floor(i/coachFirst40.length)%coachLast40.length]+' '+coachLast40[Math.floor(i/(coachFirst40.length*coachLast40.length))%coachLast40.length];
  const rating=49+Math.floor(rand()*35);
  return {id:'coach-'+i,name,rating,formation:formations22[Math.floor(rand()*4)],style:tactics22[Math.floor(rand()*4)],boundClub};
}
function managerState40(){
  return s.coach40??={jobs:{},history:[],departed:[],crew:{},selected:'',marketIndex:0};
}
function initialCoach40(club){
  const actual=coachesNamed40[club];
  if(actual)return {...actual,id:'official-'+key22(club),boundClub:club};
  const idx=playableClubs22.indexOf(club);
  return idx>=0?candidate40(idx,club):{...candidate40(2050),name:'Auxiliar do '+club};
}
function coachPay40(p){return 1800+(p.rating-45)*140;}
function headCoach40(){
  const d=managerState40();
  if(!Object.hasOwn(d.jobs,s.club)){
    const coach=initialCoach40(s.club);
    d.jobs[s.club]={coach,until:yearStart22(state22().year+1),since:s.day,played:0,points:0,salary:coachPay40(coach)};
  }
  return d.jobs[s.club];
}
function availableCoaches40(){
  const d=managerState40(), present=new Set(Object.values(d.jobs).map(j=>j.coach.id));
  const pool=Array.from({length:27},(_,i)=>candidate40(1600+i))
    .concat(Object.values(d.crew),{id:'leonardo-jardim',name:'Leonardo Jardim',rating:86,formation:'4-2-3-1',style:'Posse de bola',source:'https://www.flamengo.com.br/noticias/futebol/nota-oficial-saidas-de-jose-boto-leonardo-jardim-e-sua-comissao-tecnica'});
  return pool.filter((p,i)=>!present.has(p.id)&&pool.findIndex(q=>q.id===p.id)===i).sort((a,b)=>b.rating-a.rating);
}
function changeCoach40(id){
  if(slot<6)return;
  const d=managerState40(),j=headCoach40();
  const p=id==='interim'?{...candidate40(2050),id:'interim-'+key22(s.club),name:'Interino do '+s.club}:availableCoaches40().find(x=>x.id===id);
  if(!p)return;
  const severance=j.until>s.day&&!j.coach.id.startsWith('interim-')?j.salary*2:0;
  const signing=id==='interim'?0:coachPay40(p);
  if((s.budget??100000)<severance+signing)return msg('Orçamento insuficiente para multa e assinatura.');
  if(!confirm('Confirmar '+p.name+'? Multa '+money(severance)+' · assinatura '+money(signing)+'.'))return;
  if(severance)budgetChange22(-severance,'Multa do técnico · '+j.coach.name);
  if(signing)budgetChange22(-signing,'Assinatura do técnico · '+p.name);
  d.crew[j.coach.id]=j.coach;
  delete d.crew[p.id];
  d.history.push({club:s.club,name:j.coach.name,played:j.played,points:j.points,day:s.day});
  d.jobs[s.club]={coach:p,salary:id==='interim'?0:coachPay40(p),until:s.day+365,since:s.day,played:0,points:0};
  s.news.push(s.club+' anuncia '+p.name+'.');
  msg('Comando técnico atualizado.');
}
function renewCoach40(){
  if(slot<6)return;
  const j=headCoach40();
  if(j.coach.id.startsWith('interim-')||j.until-s.day>180)return;
  if((s.budget??100000)<j.salary)return msg('Orçamento insuficiente para a renovação.');
  if(!confirm('Renovar por mais uma temporada? Taxa '+money(j.salary)+'.'))return;
  budgetChange22(-j.salary,'Renovação · '+j.coach.name);
  j.until=Math.max(s.day,j.until)+365;
  msg('Contrato renovado.');
}
function directorPlan40(){
  const j=headCoach40();
  return j.coach;
}
function playerReadiness40(p){
  const opts=managerState40().condition||{};
  return Math.max(40,Math.min(100,opts[p.id]??100));
}
function directorXI40(){
  const roster=roster22(s.club);
  const shape=directorPlan40().formation.split('-').map(Number);
  const count=[1,shape[0],shape.slice(1,-1).reduce((a,b)=>a+b,0),shape.at(-1)];
  const ranked=roster.slice().sort((a,b)=>(b.overall-(100-playerReadiness40(b))*.35)-(a.overall-(100-playerReadiness40(a))*.35)||b.overall-a.overall||a.id.localeCompare(b.id));
  const eleven=positions22.flatMap((pos,i)=>ranked.filter(x=>x.position===pos).slice(0,count[i]));
  return eleven.concat(ranked.filter(p=>!eleven.includes(p))).slice(0,11);
}
function directorsResult40(a,b){
  if(slot<6)return;
  const j=headCoach40(),d=managerState40();
  j.played++;j.points+=a>b?3:a===b?1:0;
  const lineup=directorXI40();
  d.condition=Object.fromEntries(roster22(s.club).map(p=>[p.id,Math.max(45,Math.min(100,playerReadiness40(p)+(lineup.includes(p)?-11:7)))]));
}
function coachDay40(){
  if(slot<6)return;
  const d=managerState40(), j=headCoach40();
  for(const id of Object.keys(d.condition||{}))d.condition[id]=Math.min(100,d.condition[id]+2);
  if(j.until<=s.day&&!j.coach.id.startsWith('interim-')){
    d.history.push({club:s.club,name:j.coach.name,played:j.played,points:j.points,day:s.day});
    d.crew[j.coach.id]=j.coach;
    d.jobs[s.club]={coach:{...candidate40(2050),id:'interim-'+key22(s.club),name:'Interino do '+s.club},salary:0,until:s.day+365,since:s.day,played:0,points:0};
    s.news.push('Contrato de '+j.coach.name+' encerrado. Um interino assumiu.');
    return;
  }
  if(s.day%30===0&&j.salary)budgetChange22(-j.salary,'Salário da comissão · '+j.coach.name);
}
function clubCoachPanel40(){
  if(slot<6)return '';
  const j=headCoach40(),p=j.coach;
  return panel22('Comissão técnica',`<h3>${esc(p.name)} · nível ${p.rating}</h3><p>${esc(p.formation)} · ${esc(p.style)} · ${p.source?'Referência real':'Simulado'}</p>
    <p>Salário mensal ${money(j.salary)} · Contrato até ${dateLabel22(j.until)} · ${j.points} pontos em ${j.played} jogos</p>
    <div class="actions">${action22('Mercado de técnicos',"go22('Técnicos')",'primary')}${j.until-s.day<=180&&!p.id.startsWith('interim-')?action22('Renovar','renewCoach40()'):''}${!p.id.startsWith('interim-')?action22('Demitir',"changeCoach40('interim')"):''}</div>`);
}
function coachMarket40(){
  return section22(mode06(slot),'Mercado de técnicos')+clubCoachPanel40()+
    panel22('Técnicos disponíveis',`<label>Buscar por nome ou estilo<input type="search" oninput="coachList40(this.value)"></label><div id="coachResults40">${coachRows40('')}</div>`);
}
function coachRows40(q){
  return table22(['Técnico','Nível','Esquema','Estilo','Salário mensal',''],availableCoaches40().filter(p=>key22(p.name+' '+p.style).includes(key22(q))).map(p=>[
    esc(p.name)+(p.source?' · real':' · simulado'),p.rating,p.formation,esc(p.style),money(coachPay40(p)),item22('Contratar','','changeCoach40',p.id)]));
}
function coachList40(q){$('coachResults40').innerHTML=coachRows40(q);}
