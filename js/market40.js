let directoryQuery40='';
let marketCatalogue40;
function transferQuote40(p,club){
  return {...p,club,cost:Math.max(1000,Math.round((4000+p.overall*p.overall*3-(p.age-20)*180)/100)*100)};
}
function fullMarket40(){
  if(!marketCatalogue40)marketCatalogue40=playableClubs22.flatMap(club=>roster22(club,true).map(p=>transferQuote40(p,club)));
  const own=management22();
  const blocked=new Set(own.departures.concat(own.signings.map(p=>p.id)));
  return marketCatalogue40.filter(p=>p.club!==s.club&&!blocked.has(p.id));
}
function findOffer40(id){
  return marketPool22().find(p=>p.id===id)||fullMarket40().find(p=>p.id===id);
}
function playerPrice40(p){return Math.max(1000,Math.round(p.overall*p.overall*2/100)*100);}
function playerWage40(p){return Math.max(300,Math.round((p.overall-35)*30/50)*50);}
function offers40(){return management22().offers40??=[];}
function listPlayer40(id){
  if(slot<3||!roster22(s.club).some(p=>p.id===id))return;
  if(offers40().some(x=>x.id===id&&['Anunciado','Proposta'].includes(x.state)))return msg('Este atleta já está listado.');
  offers40().push({id,day:s.day,state:'Anunciado'});
  msg('Atleta colocado à venda.');
}
function transferDay40(){
  if(slot<3)return;
  const m=management22();
  if(window22())for(const bid of offers40()){
    if(bid.state==='Anunciado'&&s.day-bid.day>=2){
      const p=roster22(s.club).find(x=>x.id===bid.id);
      if(!p){bid.state='Encerrado';continue;}
      const rng=rng22(s.club+p.id+bid.day);
      bid.bid=Math.round(playerPrice40(p)*(.86+rng()*.38)/50)*50;
      bid.state='Proposta';bid.until=s.day+6;
      s.news.push('Proposta de venda recebida · '+p.name);
    }
  }
  for(const bid of offers40())if(bid.state==='Proposta'&&s.day>bid.until)bid.state='Expirada';
  if(s.day%30===0){
    const fee=Object.values(m.wages40||{}).reduce((n,x)=>n+x,0);
    if(fee)budgetChange22(-fee,'Folha mensal dos reforços contratados');
  }
}
function answerTransfer40(idx,decision){
  const bid=offers40()[idx];
  if(slot<3||!bid||bid.state!=='Proposta'||!window22()||s.day>bid.until)return;
  if(decision==='reject'){bid.state='Recusada';return msg('Proposta recusada.');}
  if(decision==='counter'){
    if(bid.counter)return;
    bid.counter=true;
    if(rng22(bid.id+bid.bid)()<.55){bid.bid=Math.round(bid.bid*1.12/50)*50;return msg('Contraproposta aceita. Confirme a venda na caixa de propostas.');}
    bid.state='Recusada';return msg('O comprador recusou a contraproposta.');
  }
  const roster=roster22(s.club),p=roster.find(x=>x.id===bid.id);
  if(!p||roster.length<=18||roster.filter(x=>x.position===p.position).length<=2)return msg('A venda deixaria o elenco sem cobertura suficiente.');
  if(!confirm('Vender '+p.name+' por '+money(bid.bid)+'?'))return;
  const m=management22();
  m.departures.push(p.id);
  m.signings=m.signings.filter(x=>x.id!==p.id);
  m.lineup=m.lineup.filter(x=>x!==p.id);
  if(m.wages40)delete m.wages40[p.id];
  budgetChange22(bid.bid,'Venda · '+p.name);
  bid.state='Aceita';bid.name=p.name;
  msg('Venda confirmada.');
}
function saleBox40(){
  const names=new Map(roster22(s.club).map(p=>[p.id,p.name]));
  return panel22('Caixa de propostas',table22(['Atleta','Situação','Valor','Prazo',''],offers40().map((b,i)=>[
    esc(names.get(b.id)||b.name||'Atleta vendido'),b.state,b.bid?money(b.bid):'—',b.until?dateLabel22(b.until):'—',
    b.state==='Proposta'&&window22()?'<div class="actions">'+action22('Aceitar',"answerTransfer40("+i+",'accept')")+
      action22('Recusar',"answerTransfer40("+i+",'reject')")+(!b.counter?action22('Contraproposta',"answerTransfer40("+i+",'counter')"):'')+'</div>':'—'
  ])));
}
function savedScouts40(){
  return management22().watch40??=[];
}
function watch40(id){
  if(slot<3)return;
  const box=savedScouts40(), idx=box.findIndex(p=>p.id===id);
  if(idx>=0){box.splice(idx,1);return msg('Atleta retirado dos observados.');}
  const player=findOffer40(id);
  if(!player||box.length>=60)return;
  box.push(player);msg('Atleta adicionado aos observados.');
}
function marketRows40(){
  if(marketTab31==='sell')return table22(['Atleta','Pos.','OVR','Cobertura','Valor estimado',''],roster22(s.club).filter(p=>
      (!marketPos31||p.position===marketPos31)&&key22(p.name).includes(key22(marketTerm31))).map(p=>[
      esc(p.name),p.position,p.overall,(roster22(s.club).filter(x=>x.position===p.position).length-1)+' opção(ões)',
      money(playerPrice40(p)),item22('Colocar à venda','','listPlayer40',p.id)]));
  if(marketTab31==='offers')return saleBox40();
  const q=key22(marketTerm31);
  const pool=marketTab31==='watch'?savedScouts40():q.length>=3?fullMarket40():marketPool22();
  const watch=new Set(savedScouts40().map(x=>x.id));
  const departed=new Set(management22().departures);
  const eligible=p=>!departed.has(p.id)&&p.club!==s.club;
  const limit=Number(marketLimit40);
  const list=pool.filter(p=>(!marketPos31||p.position===marketPos31)&&
    (!limit||p.cost<=limit)&&[p.name,p.club].some(n=>key22(n).includes(q)));
  list.sort((a,b)=>marketSort40==='overall'?b.overall-a.overall:marketSort40==='age'?a.age-b.age:a.cost-b.cost);
  return '<p>'+list.length+' atleta(s)</p>'+table22(['Jogador','Clube','Pos.','Idade','OVR','Preço','Salário/mês',''],list.slice(0,50).map(p=>[
    esc(p.name),esc(p.club),p.position,p.age,p.overall,money(p.cost),money(playerWage40(p)),
    ((window22()&&eligible(p))?item22('Contratar','','buyConfirm40',p.id):'')+
    item22(watch.has(p.id)?'Retirar dos observados':'Observar','','watch40',p.id)+
    (eligible(p)?item22(chosenRecruits32.has(p.id)?'Remover da comparação':'Comparar','','compareRecruit32',p.id):'')
  ]));
}
let marketLimit40='',marketSort40='price';
function moreMarket40(k,value){
  if(k==='limit')marketLimit40=value;else marketSort40=value;
  $('marketResults31').innerHTML=marketRows40();
}
function buyConfirm40(id){
  const p=findOffer40(id);
  if(!p||p.cost>(s.budget??100000))return msg('Orçamento insuficiente.');
  if(!confirm(p.name+' · '+money(p.cost)+' de transferência e '+money(playerWage40(p))+'/mês de salário. Confirmar?'))return;
  sign22(id);
  if(management22().signings.some(x=>x.id===id)){
    (management22().wages40??={})[id]=playerWage40(p);
    save();render();
  }
}
marketRows31=marketRows40;
marketView22=function(){
  const comparison=['buy','watch'].includes(marketTab31)?'<div id="comparison32">'+comparison32()+'</div>':'';
  return section22(mode06(slot),'Mercado Rápido',window22()?'Janela aberta':'Janela fechada')+
    '<p>Orçamento disponível <strong>'+money(s.budget??100000)+'</strong></p><div class="actions">'+
      [['buy','Comprar'],['sell','Vender'],['watch','Observados'],['offers','Propostas']].map(([id,label])=>action22(label,"setMarket31('"+id+"')",marketTab31===id?'primary':'secondary')).join('')+
      (slot>=6?action22('Técnicos',"go22('Técnicos')"):'')+'</div>'+
    (marketTab31==='offers'?'':`<div class="fields"><label>Nome ou clube<input type="search" value="${esc(marketTerm31)}" oninput="applyMarket31('q',this.value)"></label>
      <label>Posição${select22(positions31,marketPos31,"applyMarket31('pos',this.value)").replace('<select','<select aria-label="Posição"')}</label>
      ${marketTab31!=='sell'?`<label>Preço máximo<input type="number" min="0" value="${esc(marketLimit40)}" oninput="moreMarket40('limit',this.value)"></label>
      <label>Ordenar por${select22([['price','Preço'],['overall','Overall'],['age','Idade']],marketSort40,"moreMarket40('sort',this.value)")}</label>`:''}</div>`)+
    `<p><small>Digite pelo menos três letras para pesquisar todo o catálogo de atletas jogáveis. A lista mostra até 50 resultados.</small></p><div class="panel" id="marketResults31">${marketRows40()}</div>`+comparison;
};
function directory40(){
  return section22('Futebol','Pesquisar')+`<label>Clube ou competição<input type="search" placeholder="Ex.: Comercial, Paulista ou Libertadores" value="${esc(directoryQuery40)}" oninput="updateDirectory40(this.value)"></label><div id="directoryResults40">${directoryRows40()}</div>`;
}
function directoryRows40(){
  const q=key22(directoryQuery40);
  if(q.length<2)return '<p>Digite pelo menos duas letras.</p>';
  const d=state22(),clubs=unique22(playableClubs22.concat(Object.values(HF_DATA.countries).flat()));
  return panel22('Competições',grid22(leagueDefs22.filter(c=>key22(c.name+' '+(regions[c.region]||c.region)).includes(q)).slice(0,12).map(c=>item22(c.name,regions[c.region]||c.region,'searchCompetition40',(Object.hasOwn(regions,c.region)?'Estaduais':'Ligas nacionais')+'|'+c.id))
    .concat(cupDefs22.filter(c=>key22(c.name).includes(q)).slice(0,12).map(c=>item22(c.name,c.category,'searchCompetition40',c.category+'|'+c.id)))))+
    panel22('Clubes',grid22(clubs.filter(n=>key22(n).includes(q)).slice(0,40).map(n=>{
      const levels=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(n));
      return item22(n,levels.length?levels.map(l=>l.name).join(' · '):'Somente catálogo de referência','searchClub40',n);
    })));
}
function updateDirectory40(value){directoryQuery40=value;$('directoryResults40').innerHTML=directoryRows40();}
function searchCompetition40(id){page='Campeonatos';openChampionship31(id);}
function searchClub40(name){rosterPick22=name;go22('Elencos');}
