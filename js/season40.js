function primaryLeague40(){
  const d=state22(),p=peek22();
  const leagues=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(s.club));
  return leagues.find(l=>l.id===p?.def.id)||leagues.find(l=>l.region==='BR')||leagues[0];
}
function openTable40(){
  const def=primaryLeague40();
  page='Campeonatos';notice='';
  if(def){sub22=Object.hasOwn(regions,def.region)?'Estaduais':'Ligas nacionais';focus22=def.id;}
  else{sub22='';focus22='';}
  render();
}
function fixtures40(){
  const d=state22(), played=[], future=[];
  for(const def of leagueDefs22){
    if(!(d.teams[def.id]||def.clubs).includes(s.club))continue;
    for(const item of regular22(def,d)){
      const i=ownIndex22(item);
      if(i<0)continue;
      const result=d.results[def.id]?.[item.round]?.[i];
      (result?played:future).push({...item,day:d.rescheduled?.[def.id+':'+item.round]??item.day,pair:item.pairs[i],score:result});
    }
  }
  for(const def of cupDefs22){
    const cup=d.cups[def.id];
    if(cup){
      for(const [round,item] of cup.rounds.entries()){
        const i=ownIndex22({def,pairs:item.pairs});
        if(i>=0)played.push({...item,def,round,c:cup,pair:item.pairs[i],score:item.result[i]});
      }
      const next=roundCup22(def,d),i=next?ownIndex22(next):-1;
      if(i>=0)future.push({...next,pair:next.pairs[i]});
    }else if(!def.players&&!def.id.startsWith('play:')&&
      (def.every===1||(d.year-2029)%def.every===0)&&def.pool(d).includes(s.club)){
      future.push({def,day:yearStart22(d.year)+competitionDates40(def,null)[0],pair:[s.club,null]});
    }
  }
  let last=Math.max(s.day-1,d.lastPlayed??-1);
  future.sort((a,b)=>a.day-b.day);
  for(const item of future)if(item.pair[1]){item.day=Math.max(item.day,last+1);last=item.day;}
  return {played,future};
}
function fixtureTable40(items){
  return table22(['Data','Competição','Mandante','Placar','Visitante'],items.map(r=>[
    dateLabel22(r.day),esc(r.def.name)+'<small class="stage42">'+esc(phase42(r))+'</small>',esc(r.pair[0]),r.score?r.score.join(' × '):'—',esc(r.pair[1]||'A definir')
  ]));
}
let calendarMonth40='';
function scheduleView40(){
  const {played,future}=fixtures40(), year=state22().year;
  const choices=Array.from({length:12},(_,i)=>[year+'-'+String(i+1).padStart(2,'0'),new Intl.DateTimeFormat('pt-BR',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(year,i,1)))]);
  if(!choices.some(([x])=>x===calendarMonth40))calendarMonth40=stamp22(s.day).slice(0,7);
  const inMonth=rows=>rows.filter(item=>stamp22(item.day).startsWith(calendarMonth40));
  return section22('Temporada '+year,'Calendário',s.club)+
    `<label>Mês${select22(choices,calendarMonth40,"calendarMonth40=this.value;render()")}</label>`+
    paulRoute41()+panel22('Jogos do mês',fixtureTable40(inMonth(played.concat(future)).sort((a,b)=>a.day-b.day)))+
    panel22('Próximos jogos',fixtureTable40(future.slice(0,8)));
}
function cupPath40(d,teams){
  const cup=d.cups['state:SP'];
  if(!cup?.champion)return {};
  const final=cup.rounds.at(-1);
  const runner=final?.pairs[0]?.find(n=>n!==cup.champion);
  const remaining=cup.rounds.slice().reverse().flatMap(r=>r.pairs.flat());
  const order=unique22([cup.champion,runner,...remaining].filter(Boolean));
  const national=new Set(['BR:0','BR:1','BR:2','BR:3'].flatMap(id=>teams[id]||[]));
  const eligibleD=order.filter(n=>!national.has(n));
  const choice=d.paulChoice40||'D';
  const candidateD=choice==='Copa'?(eligibleD.find(n=>n!==cup.champion)||eligibleD[0]):eligibleD[0];
  const registered=new Set(['BR:0','BR:1','BR:2','BR:3'].flatMap(id=>teams[id]||[]).slice(0,64));
  const candidateCup=order.find(n=>n!==candidateD&&!registered.has(n))||order.find(n=>n!==candidateD);
  if(candidateD&&teams['BR:3']?.length){
    const baseline=d.teams?.['BR:3']||leagueDefs22.find(x=>x.id==='BR:3').clubs;
    let idx=teams['BR:3'].findLastIndex(n=>baseline.includes(n));
    if(idx<0)idx=teams['BR:3'].length-1;
    teams['BR:3'][idx]=candidateD;
  }
  const berths={D:candidateD||null,Copa:candidateCup||null,year:d.year+1};
  for(const [club,league] of [[berths.D,'Brasileirão Série D'],[berths.Copa,'Copa do Brasil']]){
    if(club===s.club)s.news.push('Vaga confirmada via Copa Paulista · '+league+' '+berths.year);
  }
  return berths;
}
function pickPaul40(kind){
  const d=state22();
  if(d.cups['state:SP']?.champion!==s.club||!['D','Copa'].includes(kind))return;
  d.paulChoice40=kind;msg('Preferência registrada para a próxima temporada.');
}
function paulPanel40(){
  const d=state22(), b=d.berths40,c=d.cups['state:SP'];
  const path='O título permite indicar preferência por Série D ou Copa do Brasil na temporada seguinte. O jogo aplica elegibilidade e repasse na virada do ano. A edição jogável usa os grupos da referência de 2026 como modelo, com ajustes por elegibilidade no seu save.';
  return panel22('Vagas nacionais',`<p>${path}</p>${b?'<p>'+b.year+' · Série D: '+esc(b.D||'vaga não preenchida')+' · Copa do Brasil: '+esc(b.Copa||'vaga não preenchida')+'</p>':''}
    ${c?.champion===s.club?`<p>Preferência atual · ${d.paulChoice40==='Copa'?'Copa do Brasil':'Série D'}</p><div class="actions">${action22('Preferir Série D',"pickPaul40('D')")}${action22('Preferir Copa do Brasil',"pickPaul40('Copa')")}</div>`:''}`);
}
function recordPlayers40(d,item,i,team,a,b,g,ass,report){
  const hasEvents=Array.isArray(report?.events);
  if(!hasEvents&&(slot>=3||(!g&&!ass)))return;
  const data=(d.playerGames40??={});
  data[[item.def.id,item.round,i].join('|')]={team,name:s.name,g,ass,events:hasEvents?report.events.map(e=>({...e})):null,position:({'Goleiro':'GOL','Defensor':'DEF','Zagueiro':'DEF','Lateral':'DEF','Meia':'MEI','Atacante':'ATA'})[s.pos]||'ATA'};
}
const playerDigest40=new WeakMap();
function seasonLeaders40(def,d){
  if(!playerDigest40.has(d))playerDigest40.set(d,new Map());
  const cache=playerDigest40.get(d), rounds=resultsFor40(def,d);
  if(cache.get(def.id)?.count===rounds.length)return cache.get(def.id);
  const squads=new Map(), logs=[];
  const getSquad=club=>{
    if(!squads.has(club)){
      const roster=roster22(club,true).sort((a,b)=>b.overall-a.overall);
      squads.set(club,positions22.flatMap((pos,i)=>roster.filter(p=>p.position===pos).slice(0,[1,4,3,3][i])));
    }
    return squads.get(club);
  };
  rounds.forEach((round,r)=>round.pairs.forEach((pair,i)=>{
    const own=d.playerGames40?.[[def.id,r,i].join('|')], score=round.scores[i];
    const random=rng22(d.seed+'stats'+def.id+r+'|'+i);
    const athletes=[];
    pair.forEach((club,side)=>{
      const tally=getSquad(club).map(p=>({id:club+'|'+p.id,club,name:p.name,position:p.position,age:p.age,g:0,ass:0,y:0,r:0,saves:0,against:0,clean:0,rating:6.1+random()*.8,minutes:90}));
      const pool=tally.filter(p=>p.position!=='GOL');
      if(!pool.length)return;
      const pick=()=>pool[Math.floor(random()*pool.length)];
      const scored=score[side], conceded=score[1-side], keeper=tally.find(p=>p.position==='GOL');
      const entered=own?.team===club&&(own.g||own.ass)?{id:'career|'+own.name,club,name:own.name,position:own.position||'ATA',age:family().age,g:0,ass:0,y:0,r:0,saves:0,against:0,clean:0,rating:6.3,minutes:90}:null;
      if(entered)tally.push(entered);
      const named=(name,id)=>{
        if(id==='career44'&&entered)return entered;
        let found=tally.find(p=>p.id===club+'|'+id||p.name===name);
        if(!found){
          found={id:club+'|'+(id||name),club,name,position:'—',age:0,g:0,ass:0,y:0,r:0,saves:0,against:0,clean:0,rating:6.5,minutes:90};
          tally.push(found);
        }
        return found;
      };
      const actual=own?.events?.filter(e=>(e.side===0?own.team:pair.find(n=>n!==own.team))===club)||[];
      const goals=actual.filter(e=>e.kind==='goal');
      for(let goal=0;goal<scored;goal++){
        const event=goals[goal];
        const scorer=event?named(event.name,event.id):entered&&goal<own.g?entered:pick();
        scorer.g++;scorer.rating+=.82;
        if(event?.assist){const p=named(event.assist);p.ass++;p.rating+=.47;}
        else if(!event&&entered&&goal>=own.g&&goal<own.g+own.ass){entered.ass++;entered.rating+=.47;}
        else if(!event&&random()<.75){
          const helper=pick();
          if(helper!==scorer){helper.ass++;helper.rating+=.47;}
        }
      }
      if(own?.events){
        for(const e of actual.filter(e=>e.kind==='yellow'||e.kind==='red')){
          const p=named(e.name,e.id);
          if(e.kind==='yellow'||e.second){p.y++;p.rating-=.19;}
          if(e.kind==='red'){p.r++;p.minutes=Math.max(1,e.minute);p.rating-=.85;}
        }
      }else{
        for(let y=0;y<3;y++)if(random()<.56){const p=pick();p.y++;p.rating-=.19;}
        if(random()<.06){const p=pick();p.r++;p.minutes=55;p.rating-=.85;}
      }
      if(keeper){
        keeper.saves=Math.floor(random()*6)+Math.max(0,2-scored);
        keeper.against=conceded;keeper.clean=+(conceded===0);
        keeper.rating+=keeper.saves*.13+keeper.clean*.55-conceded*.20;
      }
      for(const p of tally)p.rating=Math.min(10,Math.max(1,p.rating+(scored>conceded?.24:scored<conceded?-.18:0)));
      athletes.push(...tally);
    });
    const max=athletes.reduce((best,p)=>!best||p.rating>best.rating?p:best,null);
    logs.push({round:r,day:round.day,pair,score,athletes,mvp:max});
  }));
  const stats={count:rounds.length,logs,rows:aggregatePlayers40(logs)};
  cache.set(def.id,stats);
  return stats;
}
function aggregatePlayers40(logs){
  const rows=new Map();
  for(const m of logs)for(const p of m.athletes){
    const t=rows.get(p.id)||{...p,g:0,ass:0,y:0,r:0,saves:0,against:0,clean:0,rating:0,minutes:0,games:0};
    for(const k of ['g','ass','y','r','saves','against','clean','rating','minutes'])t[k]+=p[k];
    t.games++;
    rows.set(p.id,t);
  }
  return [...rows.values()].map(p=>({...p,rating:p.rating/p.games}));
}
function leadersPanel40(def,d){
  return `<details class="panel" ontoggle="if(this.open&&!this.dataset.ready){this.dataset.ready='1';fillLeaders40(this,'${def.id}')}"><summary>Estatísticas e premiações da competição</summary><div></div></details>`;
}
function fillLeaders40(el,id){
  const def=leagueDefs22.find(l=>l.id===id)||cupDefs22.find(c=>c.id===id);
  if(!def)return;
  const stats=seasonLeaders40(def,state22()),rows=stats.rows;
  const list=[['g','Artilheiros'],['ass','Assistências'],['y','Mais amarelados'],['r','Mais expulsos']];
  const ranks=grid22(list.map(([key,title])=>panel22(title,table22(['Atleta','Clube','Total','Por 90'],rows.filter(r=>r[key]>0)
    .sort((a,b)=>b[key]-a[key]||a.name.localeCompare(b.name)).slice(0,12).map(r=>[esc(r.name),esc(r.club),r[key],(90*r[key]/r.minutes).toFixed(2)])))));
  const keepers=rows.filter(p=>p.position==='GOL'&&p.minutes>=180).sort((a,b)=>b.clean-a.clean||b.saves-a.saves);
  el.querySelector('div').innerHTML='<p>Dados da competição e temporada abertas. Nos jogos sem registro nominal, autoria, defesas e disciplina são reconstruídas pelo simulador a partir dos placares.</p>'+
    ranks+panel22('Goleiros · mínimo de 180 minutos',table22(['Atleta','Clube','Defesas','Sem sofrer gol','Sofridos','Defesas %'],keepers.slice(0,12).map(p=>[esc(p.name),esc(p.club),p.saves,p.clean,p.against,Math.round(100*p.saves/Math.max(1,p.saves+p.against))+'%'])))+
    awards40(stats.logs,def,state22());
}
function xiAwards40(logs){
  const players=aggregatePlayers40(logs);
  return positions22.flatMap((pos,i)=>players.filter(p=>p.position===pos).sort((a,b)=>b.rating-a.rating||b.minutes-a.minutes).slice(0,[1,4,3,3][i]));
}
function awards40(logs,def,d){
  if(!logs.length)return '<p>Premiações disponíveis depois dos primeiros jogos.</p>';
  const last=logs.at(-1),month=stamp22(last.day).slice(0,7);
  const monthStats=aggregatePlayers40(logs.filter(m=>stamp22(m.day).startsWith(month)));
  const bestMonth=monthStats.filter(p=>p.games>=2).sort((a,b)=>b.rating-a.rating||b.minutes-a.minutes)[0];
  const xi=xiAwards40(logs.filter(m=>m.round===last.round));
  const final=def.clubs?regular22(def,d).length===(last.round+1):!!d.cups[def.id]?.champion;
  const roundMVP=logs.filter(m=>m.round===last.round&&m.mvp).map(m=>m.mvp).sort((a,b)=>b.rating-a.rating)[0];
  const seasonMVP=final?aggregatePlayers40(logs).filter(p=>p.games>=2).sort((a,b)=>b.rating-a.rating)[0]:null;
  const rows=[['Craque da última rodada',roundMVP?.name,roundMVP?.club],['Melhor do mês · '+month,bestMonth?.name,bestMonth?.club]];
  if(seasonMVP)rows.push(['Craque do campeonato',seasonMVP.name,seasonMVP.club]);
  const periods=unique22(logs.map(game=>stamp22(game.day).slice(0,7))).reverse();
  const weeks=unique22(logs.map(game=>game.round)).reverse();
  return panel22('Premiações',table22(['Destaque','Atleta','Clube'],rows.map(([a,b,c])=>[esc(a),esc(b||'Em apuração'),esc(c||'—')]))+
    '<details><summary>Craques por partida · rodada recente</summary>'+table22(['Partida','Placar','Craque','Nota'],logs.filter(m=>m.round===last.round&&m.mvp).map(m=>[esc(m.pair.join(' × ')),m.score.join(' × '),esc(m.mvp.name),m.mvp.rating.toFixed(1)]))+'</details>'+
    '<details><summary>Seleção da rodada</summary>'+awardXI40(xi)+'</details>'+
    (final?'<details><summary>Seleção do campeonato</summary>'+awardXI40(xiAwards40(logs))+'</details>':'')+
    `<details><summary>Consultar outras rodadas e meses</summary><div class="fields"><label>Rodada${select22([['','Escolha uma rodada'],...weeks.map(r=>['r:'+r,'Rodada '+(r+1)])],'',"historicAwards40('"+def.id+"',this.value)")}</label><label>Mês${select22([['','Escolha um mês'],...periods.map(p=>['m:'+p,p])],'',"historicAwards40('"+def.id+"',this.value)")}</label></div><div id="historicAward40"></div></details>`);
}
function historicAwards40(id,selection){
  const output=$('historicAward40');
  const def=leagueDefs22.find(l=>l.id===id)||cupDefs22.find(c=>c.id===id);
  if(!selection||!def){output.innerHTML='';return;}
  const [type,v]=selection.split(':');
  const selected=seasonLeaders40(def,state22()).logs.filter(m=>type==='r'?m.round===Number(v):stamp22(m.day).startsWith(v));
  if(type==='r')output.innerHTML=awardXI40(xiAwards40(selected));
  else{
    const first=aggregatePlayers40(selected).filter(p=>p.games>=2).sort((a,b)=>b.rating-a.rating)[0];
    output.innerHTML=first?'<p>Melhor do mês · <strong>'+esc(first.name)+'</strong> · '+esc(first.club)+'</p>':'<p>Ainda em apuração.</p>';
  }
}
function awardXI40(list){
  return table22(['Posição','Atleta','Clube','Nota'],list.map(p=>[p.position,esc(p.name),esc(p.club),p.rating.toFixed(2)]));
}
function personalRecords40(){
  const totals=totals06();
  return panel22('Carreira · totais do save',table22(['Nome','Jogos','Gols','Assistências','Idade'],[[esc(s.name),totals.games,totals.goals,totals.assists,family().age]]))+
    panel22('Marcas do jogador',totals.milestones.map(n=>'<p>'+esc(n)+'</p>').join('')||'<p>Marcas aparecem durante a carreira.</p>');
}
function resultsFor40(def,d){
  if(!def.clubs)return (d.cups[def.id]?.rounds||[]).map(r=>({...r,scores:r.result}));
  return regular22(def,d).slice(0,d.results[def.id]?.length||0).map(r=>({...r,day:d.rescheduled?.[def.id+':'+r.round]??r.day,scores:d.results[def.id][r.round]}));
}
function standingsTable40(def,d){
  const rows=standings22(def,d);
  const results=resultsFor40(def,d), form=new Map(rows.map(r=>[r.name,[]]));
  for(const round of results)round.pairs.forEach(([a,b],i)=>{
    const [x,y]=round.scores[i], day=d.rescheduled?.[def.id+':'+round.round]??round.day;
    form.get(a)?.push({own:x,other:y,rival:b,day});
    form.get(b)?.push({own:y,other:x,rival:a,day});
  });
  const previous=results.at(-1), previousRows=rows.map(r=>({...r}));
  const mapping=new Map(previousRows.map(r=>[r.name,r]));
  previous?.pairs.forEach(([a,b],i)=>{
    const [x,y]=previous.scores[i];
    for(const [n,f,g] of [[a,x,y],[b,y,x]]){
      const r=mapping.get(n);r.gf-=f;r.ga-=g;r.w-=+(f>g);r.p-=f>g?3:f===g?1:0;
    }
  });
  const old=new Map(rank07({rows:previousRows}).map((r,i)=>[r.name,i]));
  const members=leagueDefs22.filter(l=>l.region===def.region);
  const top=members.some(x=>x.level===def.level-1), bottom=members.some(x=>x.level===def.level+1);
  const gain=top?Math.min(def.region==='BR'?4:2,Math.floor(rows.length/3),Math.floor((d.teams[members.find(x=>x.level===def.level-1).id]||members.find(x=>x.level===def.level-1).clubs).length/3)):0;
  const loss=bottom?Math.min(def.region==='BR'?4:2,Math.floor(rows.length/3),Math.floor((d.teams[members.find(x=>x.level===def.level+1).id]||members.find(x=>x.level===def.level+1).clubs).length/3)):0;
  const zones=[
    ...(def.id==='BR:0'?[['lib','#63a7ff','Libertadores · fase de grupos',0,4],['pre','#bc92ff','Libertadores · fase preliminar',4,6],['sula','#49d6d5','Sul-Americana',6,12]]:[]),
    ...(def.paul?[['play','#efc660','Mata-mata estadual',0,def.level===3?4:8]]:gain?[['up','#80df82','Acesso direto',0,gain]]:[]),
    ...(loss?[['down','#f8757f','Rebaixamento',rows.length-loss,rows.length]]:[])
  ];
  const groups=def.id==='SP:3'?groups22(def,d):[rows.map(r=>r.name)];
  const renderGroup=(names,groupIndex)=>{
    const groupRows=rows.filter(r=>names.includes(r.name));
    return (groups.length>1?'<h3>Grupo '+String.fromCharCode(65+groupIndex)+'</h3>':'')+
      table22(['Pos.','Clube','Pts','J','V','E','D','GP','GC','SG','Últimas 5'],groupRows.map((r,i)=>{
        const zone=groups.length>1?(i===groupRows.length-1&&loss?zones.at(-1):i<4?zones.find(z=>z[0]==='play'):null):zones.find(z=>i>=z[3]&&i<z[4]);
        const delta=groups.length===1&&results.length>1?(old.get(r.name)-i):0;
        const markers=form.get(r.name).slice(-5).map((x,j,all)=>{
          const state=x.own>x.other?'V':x.own<x.other?'D':'E';
          const tip=dateLabel22(x.day)+' · '+x.rival+' · '+x.own+' × '+x.other;
          return `<button class="form40 form-${state} ${j===all.length-1?'latest40':''}" type="button" title="${esc(tip)}" aria-label="${esc(tip)}" data-result="${esc(tip)}" onclick="showForm40(this)">${{V:'✓',E:'–',D:'×'}[state]}</button>`;
        }).join('');
        const tag=zone?` style="--zone40:${zone[1]}" title="${zone[2]}"`:'';
        return [`<span class="rank40"${tag}>${i+1}${delta>0?' ↗':delta<0?' ↘':''}</span>`,
          `<span class="club-table40 ${r.name===s.club?'own40':''}" ${r.name===s.club&&groupIndex===0||r.name===s.club&&groups.length>1?'id="myClub40"':''}>${clubName22(r.name)}</span>`,
          '<strong>'+r.p+'</strong>',r.j,r.w,r.p-3*r.w,r.j-r.w-(r.p-3*r.w),r.gf,r.ga,r.gf-r.ga,
          '<span class="recent40">'+(markers||'—')+'</span>'];
      }));
  };
  return panel22('Classificação',
    (rows.some(r=>r.name===s.club)?action22('Meu clube',"document.getElementById('myClub40')?.scrollIntoView({block:'center'})"):'')+
    groups.map(renderGroup).join('')+
    '<div class="legend40">'+zones.map(z=>`<span><i style="background:${z[1]}"></i>${z[2]}</span>`).join('')+
    '<span>✓ Vitória · – Empate · × Derrota</span></div><p id="formResult40" role="status"></p>'+
    (def.id==='BR:0'?'<p><small>Faixas continentais desta edição simulada. Vagas extraordinárias podem ter critérios diferentes na competição real.</small></p>':''));
}
function showForm40(button){$('formResult40').textContent=button.dataset.result;}
function podiumForSave40(d){
  const relevant=leagueDefs22.filter(l=>(d.teams[l.id]||l.clubs).includes(s.club));
  if(d.cups['state:SP']?.seed.includes(s.club))relevant.push(cupDefs22.find(c=>c.id==='state:SP'));
  return relevant.flatMap(def=>seasonLeaders40(def,d).logs);
}
function updateCareerTotals40(d){
  const state=s.records40??={players:{},years:[]};
  if(state.years.includes(d.year))return;
  const rows=aggregatePlayers40(podiumForSave40(d));
  for(const p of rows.filter(p=>p.g>0&&p.id!=='career|'+s.name)){
    const rec=state.players[p.id]??={name:p.name,club:p.club,age:p.age,g:0,ass:0};
    rec.g+=p.g;rec.ass+=p.ass;rec.age=p.age+1;
  }
  const top=Object.entries(state.players).sort((a,b)=>b[1].g-a[1].g).slice(0,300);
  state.players=Object.fromEntries(top);state.years.push(d.year);
}
let recordsAge40='';
function recordsPage40(){
  return section22('História da carreira','Recordes e destaques')+
    panel22('Referência histórica verificada','<p>Cristiano Ronaldo · <strong>950 gols oficiais</strong> no recorte de 25/10/2025, por clubes e seleção. Referência fixa.</p><p><a href="https://ge.globo.com/futebol/futebol-internacional/futebol-saudita/noticia/2025/10/25/cristiano-ronaldo-marca-em-vitoria-do-al-nassr-e-fica-a-50-gols-do-milesimo.ghtml">Fonte e data do 950º gol</a></p>')+
    panel22('Gols acumulados no save',`<label>Faixa de idade${select22([['','Todas'],['u21','Até 21 anos'],['prime','22 a 34 anos'],['veteran','35 anos ou mais']],recordsAge40,"recordsAge40=this.value;render()")}</label><div id="saveRecords40">${recordRows40()}</div><p>Universo simulado. A lista reúne dados das competições acompanhadas na carreira.</p>`);
}
function recordRows40(){
  const d=state22();
  const base=new Map(Object.entries(s.records40?.players||{}).map(([id,p])=>[id,{...p}]));
  for(const p of aggregatePlayers40(podiumForSave40(d)).filter(p=>p.g>0&&p.id!=='career|'+s.name)){
    const row=base.get(p.id)||{name:p.name,age:p.age,club:p.club,g:0,ass:0};
    row.g+=p.g;row.ass+=p.ass;
    base.set(p.id,row);
  }
  if(slot<3)base.set('user',{name:s.name,age:family().age,club:s.club,g:totals06().goals,ass:totals06().assists});
  const list=[...base.values()].filter(p=>!recordsAge40||(recordsAge40==='u21'?p.age<=21:recordsAge40==='prime'?p.age>=22&&p.age<=34:p.age>=35));
  return table22(['Atleta','Clube','Idade','Gols','Assistências'],list.sort((a,b)=>b.g-a.g||b.ass-a.ass).slice(0,30)
    .map(p=>[esc(p.name),esc(p.club),p.age,p.g,p.ass]));
}
function formReport40(){
  const games=(life30().recent40||[]).slice(-5).reverse();
  const rows=games.map(g=>{
    const lanes=g.report?.lanes;
    const against=lanes?.[1];
    const lane=against?pitchLanes40[against.indexOf(Math.max(...against))]:'—';
    return [dateLabel22(g.day),esc(g.rival),g.a+' × '+g.b,g.report?.onTarget?.join(' × ')||'—',lane];
  });
  return panel22('Leitura dos últimos cinco jogos',table22(['Data','Adversário','Placar','Chutes no alvo','Setor mais usado pelo rival'],rows));
}
function libQualifiers40(d){
  const br=cupPool22(['BR'],d,4,6);
  const opposition=cupPool22(['Chile','Colômbia'],d,4,5);
  return br.slice(0,opposition.length).map((name,i)=>[name,opposition[i]]);
}
function competitionDates40(def,c){
  if((!c||c.profile43)&&def.id==='state:SP')return offsets22(198,7,14);
  if((!c||c.profile43)&&def.id==='state:RJ')return [174,181,195,202,216,223,237,244,261,268];
  return def.id==='lib'&&c&&!c.pre40?def.days.slice(1):def.days;
}
function compFavorites40(){
  return s.competitionFavorites40??=[];
}
function favoriteCompetition40(id){
  if(!leagueDefs22.some(d=>d.id===id)&&!cupDefs22.some(c=>c.id===id))return;
  const list=compFavorites40(),i=list.indexOf(id);
  if(i>=0)list.splice(i,1);else list.push(id);
  save();render();
}
function favoriteButton40(id){
  return action22(compFavorites40().includes(id)?'Remover dos favoritos':'Favoritar competição',"favoriteCompetition40('"+id+"')");
}
function paulRoute41(){
  const d=state22(), def=cupDefs22.find(c=>c.id==='state:SP'), cup=d.cups[def.id];
  const nowInSP=leagueDefs22.some(l=>l.region==='SP'&&(d.teams[l.id]||l.clubs).includes(s.club));
  const expected=def.pool(d).includes(s.club), inSeed=cup?.seed.includes(s.club);
  const b=d.berths40;
  if(!nowInSP&&!inSeed&&b?.D!==s.club&&b?.Copa!==s.club)return '';
  const first=dateLabel22(yearStart22(d.year)+competitionDates40(def,null)[0]);
  const label=b?.D===s.club?'Vaga na Série D confirmada nesta temporada.':b?.Copa===s.club?'Vaga na Copa do Brasil confirmada nesta temporada.':
    cup?(inSeed?cup.champion?'Edição encerrada. Consulte o resultado e a vaga.':cup.alive.includes(s.club)?'Seu clube participa desta edição.': 'Seu clube disputou esta edição e foi eliminado.':'A edição atual já começou com as inscrições do save anterior.'):
    expected?'Seu clube está na projeção de vagas. Início em '+first+' · inscrição e adversário a confirmar.':'Seu clube está fora da projeção atual. A vaga depende da posição no estadual e das desistências.';
  return panel22('Copa Paulista',`<p><strong>${label}</strong></p><p>Chegue à final para disputar a indicação a uma vaga nacional na próxima temporada. Subir no Paulista muda sua divisão estadual. O acesso nacional passa pela vaga na Copa Paulista e, depois, pelo acesso na Série D.</p>${action22('Abrir Copa Paulista',"searchCompetition40('Copas estaduais|state:SP')")}`);
}
function paulClubKey41(name){
  const key=key22(canonBR22(name));
  const variants={
    gremionovorizontino:'novorizontino',rtbragantino:'bragantino',
    ituano:'ituano',ituanofcsp:'ituano',mirassolfcsp:'mirassol',
    saojose:'saojosesp',saocaetano:'saocaetano',adsaocaetano:'saocaetano'
  };
  return variants[key]||key;
}
function phase42(item,d=state22()){
  const {def,round}=item;
  if(def.clubs)return Number.isInteger(round)?'Rodada '+(round+1)+'/'+regular22(def,d).length:'Rodada a definir';
  const c=item.c||d.cups[def.id];
  if(!c||!Number.isInteger(round))return 'Fase a definir';
  const saved=c.rounds[round];
  if(c.profile43==='sp'){
    if(round<6)return 'Fase de grupos · rodada '+(round+1)+'/6';
    return ({6:'Play-in',8:'Quartas de final',10:'Semifinal',12:'Final'}[round-round%2])+(round%2?' · jogo de volta':' · jogo de ida');
  }
  if(c.profile43==='rj'){
    const bronze=item.pair&&round>=8&&c.bronze43?.includes(item.pair[0]);
    return (bronze?'Disputa de terceiro lugar':['Primeira fase','Oitavas de final','Quartas de final','Semifinal','Final'][Math.floor(round/2)])+(round%2?' · jogo de volta':' · jogo de ida');
  }
  if(item.preliminary||saved?.preliminary)return 'Fase preliminar';
  const offset=c.pre40?1:0;
  if(item.group||saved?.group)return 'Fase de grupos · rodada '+(round+1-offset)+'/3';
  const previous=c.rounds.slice(0,round).filter(r=>!r.group&&!r.preliminary);
  const initial=c.groups?.length?c.groups.length*2:c.seed.length;
  const completed=previous.reduce((n,r)=>n+(r.winners||[]).filter(Boolean).length,0);
  const remaining=Math.max(2,initial-completed);
  const size=2**Math.ceil(Math.log2(remaining));
  const label={2:'Final',4:'Semifinal',8:'Quartas de final',16:'Oitavas de final',32:'Fase de 32',64:'Fase de 64',128:'Fase de 128'}[size]||'Mata-mata';
  const returnLeg=item.second??(def.legs===2&&previous.length%2===1);
  return def.legs===2?label+(returnLeg?' · jogo de volta':' · jogo de ida'):label+' · jogo único';
}
function aggregate42(item,pair,d=state22()){
  const c=item.c||d.cups[item.def.id];
  if((item.def.legs!==2&&!c?.profile43)||!pair||!Number.isInteger(item.round)||!(item.second??item.round%2===1)||c?.profile43==='sp'&&item.round<6)return '';
  const first=c?.rounds[item.round-1];
  const match=first?.pairs.findIndex(p=>p.includes(pair[0])&&p.includes(pair[1]));
  if(match===undefined||match<0)return '';
  const old=first.result[match];
  const placed=first.pairs[match][0]===pair[0]?old:[old[1],old[0]];
  return 'Agregado antes da volta · '+pair[0]+' '+placed.join(' × ')+' '+pair[1];
}
const paulistaGroups43=[
  ['Bandeirante','Linense','Grêmio Prudente','Marília'],
  ['Comercial-SP','Noroeste','XV de Piracicaba','União São João'],
  ['Juventus-SP','Osasco Sporting','Paulista','Primavera'],
  ['Santo André','EC São Bernardo','São Caetano','São José-SP']
];
const rioFirst43=[
  ['Bonsucesso','Cabofriense'],['Macaé','Americano'],['São Cristóvão','Araruama'],['Santa Cruz-RJ','Pérolas Negras'],
  ['Goytacaz','America-RJ'],['Duque de Caxias','Olaria'],['Serrano-RJ','São Gonçalo-RJ'],['Belford Roxo','Resende']
];
const rioDirect43=['Bangu','Nova Iguaçu','Volta Redonda','Sampaio Corrêa-RJ','Maricá','Boavista-RJ','Portuguesa-RJ','Madureira'];
function paulEntrants43(d){
  const levels=leagueDefs22.filter(l=>l.region==='SP'&&l.level<4);
  const all=levels.flatMap(l=>d.teams[l.id]||l.clubs);
  const a4=levels.find(l=>l.level===3);
  const relegated=(d.results[a4.id]?.length||0)===regular22(a4,d).length?
    groups22(a4,d).map(group=>standings22(a4,d).filter(row=>group.includes(row.name)).at(-1)?.name):[];
  const actual=new Map(all.filter(n=>!relegated.includes(n)).map(n=>[paulClubKey41(n),n]));
  const substitutions=levels.flatMap(l=>standings22(l,d).map(p=>p.name)).filter(n=>!relegated.includes(n));
  const used=new Set();
  const template=paulistaGroups43.map(group=>group.map(n=>actual.get(paulClubKey41(n))||null));
  for(const g of template)for(const n of g){if(n)used.add(paulClubKey41(n));}
  const priority=substitutions.filter(n=>!used.has(paulClubKey41(n)));
  return template.map(g=>g.map(n=>{
    if(n)return n;
    while(priority.length){
      const replacement=priority.shift(),key=paulClubKey41(replacement);
      if(!used.has(key)){used.add(key);return replacement;}
    }
    return null;
  }));
}
function buildRegional43(def,d){
  if(def.id==='state:SP'){
    const groups=paulEntrants43(d), seed=groups.flat().filter(Boolean);
    if(seed.length!==16)return null;
    return {profile43:'sp',alive:seed.slice(),seed,groups,rounds:[],champion:null};
  }
  if(def.id==='state:RJ'){
    const seed=rioFirst43.flat().concat(rioDirect43);
    return {profile43:'rj',alive:seed.slice(),seed,first:rioFirst43,direct:rioDirect43,rounds:[],champion:null};
  }
  return null;
}
function seededPairs43(names){return names.slice(0,names.length/2).map((n,i)=>[names.at(-i-1),n]);}
function regionRound43(def,c,d,day){
  const round=c.rounds.length;
  const group=c.profile43==='sp'&&round<6;
  if(group)return {def,c,day,round,group:true,pairs:c.groups.flatMap(g=>schedule07(g)[round])};
  const second=round%2===1, previous=c.rounds.at(-1);
  if(second)return {def,c,day,round,second,pairs:previous.pairs.map(([a,b])=>[b,a])};
  let pairs;
  if(c.profile43==='sp'){
    if(round===6)pairs=seededPairs43(c.playIn43);
    else if(round===8)pairs=c.groupWinners43.map((n,i)=>[c.alive.at(-1-i),n]);
    else pairs=seededPairs43(c.alive);
  }else{
    if(round===0)pairs=c.first;
    else if(round===2)pairs=c.alive.map((n,i)=>[n,c.direct[i]]);
    else if(round===8)pairs=[c.alive,c.bronze43];
    else pairs=Array.from({length:c.alive.length/2},(_,i)=>c.alive.slice(i*2,i*2+2));
  }
  return {def,c,day,round,second,pairs};
}
function regionalResult43(d,item,result,userIndex=-1){
  const {def,c,pairs,round,day}=item;
  if(item.group){
    c.rounds.push({pairs,result,winners:[],day,group:true});
    if(round===5){
      const tables=cupTables22(c);
      const campaign=(a,b)=>b.p-a.p||b.w-a.w||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.name.localeCompare(b.name);
      c.groupWinners43=tables.map(t=>t[0]).sort(campaign).map(p=>p.name);
      c.playIn43=tables.flatMap(t=>t.slice(1,3)).sort(campaign).map(p=>p.name);
      c.alive=c.groupWinners43.concat(c.playIn43);
    }
    return;
  }
  const previous=c.rounds.at(-1);
  const winners=pairs.map(([a,b],i)=>{
    if(!item.second)return null;
    const [x,y]=result[i], [u,v]=previous.result[i];
    const diff=(x+v)-(y+u);
    return diff>0?a:diff<0?b:i===userIndex&&item.penWinner44&&[a,b].includes(item.penWinner44)?item.penWinner44:rng22(d.seed+def.id+round+i)()<.5?a:b;
  });
  c.rounds.push({pairs,result,winners,day});
  if(!item.second)return;
  if(c.profile43==='sp'){
    const campaign=c.playIn43||[];
    c.alive=winners.sort((a,b)=>campaign.indexOf(a)-campaign.indexOf(b));
    if(round===7)c.alive=c.groupWinners43.concat(c.alive);
    if(round===13)c.champion=c.alive[0];
  }else{
    if(round===7)c.bronze43=pairs.map((pair,i)=>pair.find(n=>n!==winners[i]));
    c.alive=winners;
    if(round===9){c.champion=winners[0];c.third43=winners[1];}
  }
  if(c.champion===s.club){s.news.push('Título conquistado · '+def.name);if(slot>=3)s.budget=(s.budget??100000)+18000;}
}
function rioPodium43(cup){
  if(!cup?.profile43||!cup.champion)return [];
  const finalists=cup.rounds.at(-1)?.pairs[0]||[];
  return [cup.champion,finalists.find(n=>n!==cup.champion),cup.third43].filter(Boolean);
}
const rioLabels43={D:'Série D',Copa:'Copa do Brasil',Regional:'Copa Sul-Sudeste'};
function rioPath43(d,teams,paul){
  const podium=rioPodium43(d.cups['state:RJ']), slots=['D','Copa','Regional'], out={year:d.year+1};
  const national=new Set(['BR:0','BR:1','BR:2','BR:3'].flatMap(id=>teams[id]||[]));
  for(const club of podium){
    const open=slots.filter(key=>!out[key]&&!(key==='D'&&national.has(club)));
    if(!open.length)continue;
    const preference=d.rioOptions43?.[club];
    const key=open.includes(preference)?preference:open[0];
    out[key]=club;
  }
  if(out.D&&teams['BR:3']?.length){
    const baseline=d.teams?.['BR:3']||leagueDefs22.find(l=>l.id==='BR:3').clubs;
    const idx=teams['BR:3'].findLastIndex(n=>baseline.includes(n)&&n!==paul.D);
    if(idx>=0)teams['BR:3'][idx]=out.D;
  }
  for(const key of slots)if(out[key]===s.club)s.news.push('Vaga confirmada via Copa Rio · '+rioLabels43[key]+' '+out.year);
  return out;
}
function chooseRio43(key){
  const d=state22();
  if(!Object.hasOwn(rioLabels43,key)||!rioPodium43(d.cups['state:RJ']).slice(0,2).includes(s.club))return;
  (d.rioOptions43??={})[s.club]=key;msg('Preferência registrada para a Copa Rio.');
}
function rioPanel43(){
  const d=state22(),b=d.rioBerths43;
  const qualifying=b?Object.keys(rioLabels43).filter(k=>b[k]).map(k=>esc(rioLabels43[k]+': '+b[k])).join(' · '):'';
  const options=rioPodium43(d.cups['state:RJ']).slice(0,2).includes(s.club)?'<div class="actions">'+Object.entries(rioLabels43).map(([id,name])=>action22('Preferir '+name,"chooseRio43('"+id+"')")).join('')+'</div>':'';
  return panel22('Copa Rio · referência FERJ 2026','<p>24 clubes. Oito entram diretamente nas oitavas. Os três primeiros disputam vagas na Série D, na Copa do Brasil e na Copa Sul-Sudeste da temporada seguinte.</p>'+
    (qualifying?'<p>'+b.year+' · '+qualifying+'</p>':'')+options);
}
