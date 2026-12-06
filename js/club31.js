const positions31=[['','Todas as posições'],['GOL','Goleiros'],['DEF','Defensores'],['MEI','Meias'],['ATA','Atacantes']];
let marketTab31='buy', marketTerm31='', marketPos31='', rosterTerm31='', rosterPos31='';
function setMarket31(tab){
  marketTab31=tab;marketTerm31='';marketPos31='';render();
}
function marketRows31(){
  const buying=marketTab31==='buy',open=window22(),q=key22(marketTerm31);
  const candidates=buying?marketPool22():roster22(s.club);
  const list=candidates.filter(p=>(!marketPos31||p.position===marketPos31)&&[p.name,p.club||s.club].some(n=>key22(n).includes(q)));
  const title=buying?['Jogador','Clube','Pos.','Idade','OVR','Valor','']:['Jogador','Pos.','Idade','OVR',''];
  return '<p>'+list.length+' atleta(s)</p>'+table22(title,list.map(p=>buying?
    [esc(p.name),esc(p.club),esc(p.position),p.age,p.overall,money(p.cost),(open?item22('Contratar','','sign22',p.id):'')+item22(chosenRecruits32.has(p.id)?'Remover da comparação':'Comparar','','compareRecruit32',p.id)]:
    [esc(p.name),esc(p.position),p.age,p.overall,open?item22('Negociar saída','','sellPlayer22',p.id):'—']));
}
function applyMarket31(name,value){
  if(name==='q')marketTerm31=value;else marketPos31=value;
  $('marketResults31').innerHTML=marketRows31();
}
marketView22=function(){
  const windows=refBR22.transfer_windows.map(([a,b])=>a.slice(5).split('-').reverse().join('/')+' a '+b.slice(5).split('-').reverse().join('/')).join(' · ');
  const comparison=marketTab31==='buy'?'<div id="comparison32">'+comparison32()+'</div>':'';
  return section22(mode06(slot),'Mercado de transferências',(window22()?'Janela aberta':'Janela fechada')+' · '+windows)+
    '<p>Orçamento disponível <strong>'+money(s.budget??100000)+'</strong></p>'+
    '<div class="actions">'+action22('Pesquisar atletas',"setMarket31('buy')",marketTab31==='buy'?'primary':'secondary')+
    action22('Meu elenco e vendas',"setMarket31('sell')",marketTab31==='sell'?'primary':'secondary')+(slot>=6?action22('Técnicos',"go22('Técnicos')"):'')+'</div>'+
    panel22(marketTab31==='buy'?'Atletas disponíveis':'Meu elenco',
      `<div class="fields"><label>Buscar jogador ou clube<input type="search" value="${esc(marketTerm31)}" oninput="applyMarket31('q',this.value)"></label><label>Posição${select22(positions31,marketPos31,"applyMarket31('pos',this.value)").replace('<select','<select aria-label="Posição"')}</label></div><div id="marketResults31">${marketRows31()}</div>`)+comparison;
};
function filterSquad31(name,value){
  if(name==='q')rosterTerm31=value;else rosterPos31=value;
  $('squadResults31').innerHTML=squadRows31();
}
function squadRows31(){
  const list=roster22(rosterPick22).filter(p=>(!rosterPos31||p.position===rosterPos31)&&key22(p.name).includes(key22(rosterTerm31)));
  return table22(['Jogador','Posição','Idade','OVR','Origem'],list.map(p=>[esc(p.name),esc(p.position),p.age,p.overall,esc(p.tag)]));
}
rostersView22=function(){
  rosterPick22||=s.club;
  return section22('Dados esportivos','Central de elencos','Nomes de referência, atletas fictícios e importações')+
    panel22('Pesquisar elenco',`<div class="fields"><label>Buscar clube<input type="search" oninput="filterRoster22(this.value)"></label><label>Clube<select id="rosterPick22" onchange="rosterPick22=this.value;render()"></select></label><label>Buscar jogador<input type="search" value="${esc(rosterTerm31)}" oninput="filterSquad31('q',this.value)"></label><label>Posição${select22(positions31,rosterPos31,"filterSquad31('pos',this.value)").replace('<select','<select aria-label="Posição"')}</label></div><label>Importar elenco JSON<input type="file" accept="application/json,.json" onchange="importRoster(this)"></label><p><a href="./modelo-elencos.json" download>Baixar modelo JSON</a></p>`)+
    panel22(rosterPick22,`<p>${esc(clubInfo22(rosterPick22).filter(Boolean).join(' · '))}</p>${realSquad44(rosterPick22)?'<p><a href="'+esc(realSquad44(rosterPick22).source)+'" target="_blank" rel="noopener">Fonte do elenco de referência</a> · OVR simulado</p>':'<p>Sem elenco real de referência para este clube na edição.</p>'}<div id="squadResults31">${squadRows31()}</div>`);
};
function plannedPositions31(){
  const shape=(formations22.includes(s.formation)?s.formation:formations22[0]).split('-').map(Number);
  return ['GOL',...Array(shape[0]).fill('DEF'),...Array(shape.slice(1,-1).reduce((a,b)=>a+b,0)).fill('MEI'),...Array(shape.at(-1)).fill('ATA')];
}
function lineupPanel31(){
  if(slot<3)return '';
  if(slot>=6){
    const coach=directorPlan40(), xi=directorXI40();
    return panel22('Escalação do técnico',`<p>${esc(coach.name)} · ${coach.formation} · ${esc(coach.style)}</p>`+
      table22(['Titular','Pos.','OVR','Condição'],xi.map(p=>[esc(p.name),p.position,p.overall,playerReadiness40(p)+'%']))+
      `<details><summary>Reservas</summary>${table22(['Atleta','Pos.','OVR'],roster22(s.club).filter(p=>!xi.some(x=>x.id===p.id)).map(p=>[esc(p.name),p.position,p.overall]))}</details>`);
  }
  const roster=roster22(s.club), lineup=lineup22(), expected=plannedPositions31();
  const rosterOptions=(p,i)=>roster.filter(x=>x.position===expected[i]||x.id===p.id)
    .sort((a,b)=>b.overall-a.overall).map(x=>[x.id,x.name+' · '+x.overall+' OVR']);
  return panel22('Escalação do próximo jogo',
    `<div class="fields"><label>Formação${select22(formations22.map(f=>[f,f]),s.formation||'4-3-3',"changeTactic22('formation',this.value)")}</label><label>Estilo${select22(tactics22.map(f=>[f,f]),s.style||'Equilibrado',"changeTactic22('style',this.value)")}</label>${action22('Escalar melhores por posição','resetLineup31()')}</div>`+
    table22(['Vaga','Titular','OVR'],lineup.map((p,i)=>[expected[i],select22(rosterOptions(p,i),p.id,'replace22('+i+',this.value)'),p.overall]))+
    `<details><summary>Reservas</summary>${table22(['Jogador','Pos.','OVR'],roster.filter(r=>!lineup.some(p=>p.id===r.id)).map(r=>[esc(r.name),esc(r.position),r.overall]))}</details>`);
}
function resetLineup31(){if(slot>=6)return;management22().lineup=[];msg('Melhores atletas de cada posição escalados.');}
const playerStats31=statisticsView22;
statisticsView22=function(){
  if(slot<3)return playerStats31()+personalRecords40();
  const m=management22(), b=board30(), d=state22(), roster=roster22(s.club);
  const leagues=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(s.club));
  const rows=leagues.map(def=>{
    const table=standings22(def,d), i=table.findIndex(r=>r.name===s.club), r=table[i];
    return [esc(def.name),i+1,r.j,r.w,r.p-3*r.w,r.j-r.w-(r.p-3*r.w),r.gf,r.ga,r.p];
  });
  const finances=m.transactions.filter(x=>/^(Contratação|Venda|Investimento|Solicitação aprovada|Patrocínio mensal)/.test(x.text));
  const transferIn=finances.filter(x=>x.text.startsWith('Venda')).reduce((n,x)=>n+x.amount,0);
  const transferOut=finances.filter(x=>x.text.startsWith('Contratação')).reduce((n,x)=>n-x.amount,0);
  return section22(mode06(slot),slot>=6?'Indicadores do clube':'Desempenho da equipe',s.club+' · '+d.year)+
    panel22('Campanha',table22(['Competição','Pos.','J','V','E','D','GP','GC','Pts'],rows)+
      `<p>Temporada · ${s.played} jogos em todas as competições · ${s.gf} gols do time · ${s.ga} sofridos</p><p>Meta da diretoria · ${b.points}/${b.target} pontos em ${b.played} jogos do ciclo.</p>`)+
    panel22('Orçamento e mercado',`<div class="big-value">${money(s.budget??100000)}</div><p>Contratações registradas ${money(transferOut)} · Vendas registradas ${money(transferIn)} · Saldo de transferências ${money(transferIn-transferOut)}</p>`)+
    panel22('Elenco e estrutura',`<p>${roster.length} atletas · ${Math.round(roster.reduce((n,p)=>n+p.overall,0)/Math.max(1,roster.length))} OVR médio · ${b.youth.length} promovido(s) da base nesta temporada.</p>`+
      table22(['Área','Nível'],Object.entries(projects22).map(([id,p])=>[esc(p.label),projectLevel32(id)])))+
    formReport40()+panel22('Resultados recentes',totals06().matches.slice(-12).reverse().map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>Nenhuma partida disputada.</p>');
};
let championshipTerm31='', championshipType31='', championshipRegion31='';
function openChampionship31(key){
  [sub22,focus22]=key.split('|');render();
}
function championshipCards31(){
  const d=state22(), q=key22(championshipTerm31);
  const all=leagueDefs22.map(l=>({id:l.id,name:l.name,region:l.region,type:Object.hasOwn(regions,l.region)?'Estaduais':'Ligas nacionais',mine:(d.teams[l.id]||l.clubs).includes(s.club)}))
    .concat(cupDefs22.map(c=>({id:c.id,name:c.name,region:c.category==='Copas estaduais'?c.id.slice(6):'',type:c.category,mine:(d.cups[c.id]?.seed||(!c.id.startsWith('play:')&&!c.players&&(c.every===1||(d.year-2029)%c.every===0)?c.pool(d):[])).includes(s.club)})));
  const rows=all.filter(x=>(!championshipType31||x.type===championshipType31)&&(!championshipRegion31||x.region===championshipRegion31)&&
    key22(x.name+' '+(regions[x.region]||x.region)+' '+x.type).includes(q));
  const search=championshipTerm31||championshipType31||championshipRegion31;
  const renderCards=xs=>grid22(xs.map(x=>item22(x.name,(regions[x.region]||x.region||x.type)+(x.mine?' · Meu clube':''),'openChampionship31',x.type+'|'+x.id)));
  return search?(rows.length?'<p>'+rows.length+' competição(ões)</p>'+renderCards(rows):'<p>Nenhuma competição encontrada.</p>'):
    paulRoute41()+panel22('Minhas competições',renderCards(rows.filter(x=>x.mine)))+
    (compFavorites40().length?panel22('Favoritos',renderCards(rows.filter(x=>compFavorites40().includes(x.id)))):'')+
    panel22('Acesso rápido',renderCards(rows.filter(x=>['BR:0','BR:1','SP:0','SP:1','SP:2','SP:3','cup:BR','lib','ucl'].includes(x.id)&&!x.mine)));
}
function filterChampionship31(field,value){
  if(field==='q')championshipTerm31=value;
  if(field==='type')championshipType31=value;
  if(field==='region')championshipRegion31=value;
  $('competitionResults31').innerHTML=championshipCards31();
}
function competitionHome31(categories){
  return `<div class="fields"><label>Buscar campeonato<input type="search" value="${esc(championshipTerm31)}" placeholder="Ex.: Paulista, Série B, Libertadores" oninput="filterChampionship31('q',this.value)"></label>
    <label>Tipo${select22([['','Todos os tipos'],...categories.slice(0,8).map(n=>[n,n])],championshipType31,"filterChampionship31('type',this.value)")}</label>
    <label>Estado${select22([['','Todos os estados'],...Object.entries(regions).sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'))],championshipRegion31,"filterChampionship31('region',this.value)").replace('<select','<select aria-label="Estado"')}</label></div>
    <div class="actions">${action22('Arquivo histórico',"setSub22('Arquivo histórico')")}${action22('Catálogo de ligas',"setSub22('Catálogo de ligas')")}</div><div id="competitionResults31">${championshipCards31()}</div>`;
}
function projectEffect32(id,level){
  const ranks=level-1;
  return {
    facility:'Força da equipe na simulação +'+(ranks*1.4).toFixed(1).replace('.',','),
    stadium:'Bônus por jogo como mandante '+money(ranks*350),
    scouting:'Até '+(12+ranks*3)+' atletas na oferta do mês',
    academy:level===1?'Promoções liberadas no nível 2':'Até 2 promoções por temporada · '+money(ranks*700)+'/mês'
  }[id];
}
function projectCards32(director){
  return grid22(Object.entries(projects22).map(([id,p])=>{
    const level=projectLevel32(id);
    const pending=management22().requests.some(x=>x.pending&&x.id===id);
    return `<article class="panel"><h3>${p.label}</h3><p>Nível <strong>${level}/5</strong></p><p>${projectEffect32(id,level)}</p>
      ${level>=5?'<strong>Nível máximo</strong>':pending?'<strong>Solicitação em análise</strong>':
        `<p><small>Próximo nível · ${projectEffect32(id,level+1)}</small></p>${action22((director?'Investir':'Solicitar')+' · '+money(p.cost),"invest22('"+id+"')")}`}</article>`;
  }));
}
let comparisonOwner32=null, chosenRecruits32=new Set();
function comparison32(){
  if(comparisonOwner32!==s){comparisonOwner32=s;chosenRecruits32=new Set();}
  const recruits=[...chosenRecruits32].map(findOffer40).filter(Boolean);
  for(const id of chosenRecruits32)if(!recruits.some(p=>p.id===id))chosenRecruits32.delete(id);
  const starters=lineup22();
  const budget=s.budget??100000;
  return panel22('Comparador de reforços',recruits.length?
    table22(['Atleta','Pos.','Idade','OVR','Titular de referência','Custo','Saldo após a compra'],recruits.map(p=>{
      const rival=starters.filter(x=>x.position===p.position).sort((a,b)=>a.overall-b.overall)[0];
      return [esc(p.name),esc(p.position),p.age,p.overall,rival?esc(rival.name)+' · '+rival.overall+' OVR':'Vaga sem titular',money(p.cost),money(budget-p.cost)];
    }))+ '<p>Cada saldo considera a compra daquele atleta individualmente.</p>':
    '<p>Use Comparar na lista de atletas para selecionar até três nomes.</p>');
}
function compareRecruit32(id){
  if(comparisonOwner32!==s||!findOffer40(id))return;
  if(chosenRecruits32.has(id))chosenRecruits32.delete(id);
  else if(chosenRecruits32.size<3)chosenRecruits32.add(id);
  else return msg('Você pode comparar até três atletas.');
  $('comparison32').innerHTML=comparison32();
  $('marketResults31').innerHTML=marketRows31();
}
