const eventNames44={goal:'Gol',yellow:'Cartão amarelo',red:'Expulsão',penalty:'Pênalti',shot:'Finalização',save:'Defesa',change:'Mudança'};
let postReplay44=-1, postTab44='Destaques';
function tieData44(f,pair){
  const inCup=!!f.c&&!f.group&&!f.preliminary;
  const second=!!f.second;
  const previous=second?f.c.rounds[f.round-1]:null;
  let prior=[0,0];
  if(previous){
    const i=previous.pairs.findIndex(p=>pair.every(x=>p.includes(x)));
    if(i>=0)prior=previous.pairs[i][0]===pair[0]?previous.result[i]:previous.result[i].slice().reverse();
  }
  return {prior,second,decider:inCup&&(f.def.legs!==2&&!f.c.profile43||second)&&f.def.tie!=='seed'};
}
function aggregateLive44(m){
  if(!m.tie44.second)return '';
  return 'Agregado '+(m.tie44.prior[0]+m.a)+' × '+(m.tie44.prior[1]+m.b);
}
function shootoutBeat44(m){
  const p=m.shoot44??={scores:[0,0],kicks:[0,0],log:[]};
  const side=p.log.length%2;
  const list=teamPlayers44(m,side).slice().sort((a,b)=>b.overall-a.overall);
  const athlete=list[p.kicks[side]%list.length];
  const goal=Math.random()<.62+(athlete.overall||55)*.0017;
  p.kicks[side]++;p.scores[side]+=+goal;
  const team=side?m.rival:m.team;
  p.log.push({side,team,name:athlete.name,goal});
  m.attack40={side,lane:1,outcome:goal?'penGoal':'penMiss',actor:athlete.name};
  tell30(m,athlete.name+' ('+team+') '+(goal?'converteu a cobrança.':'perdeu a cobrança.'),'penalty',true);
  const [a,b]=p.scores,[ka,kb]=p.kicks;
  const firstFive=ka<=5&&kb<=5;
  const winner=firstFive&&a>b+Math.max(0,5-kb)?0:firstFive&&b>a+Math.max(0,5-ka)?1:ka===kb&&ka>=5&&a!==b?(a>b?0:1):-1;
  if(winner>=0){p.winner=winner?m.rival:m.team;m.paused=true;}
  paintLive30();queueLive30();
}
function finishBroadcast44(m){
  const tie=m.tie44.decider&&(m.a+m.tie44.prior[0]===m.b+m.tie44.prior[1]);
  if(tie&&!m.shoot44?.winner){shootoutBeat44(m);return;}
  finishLive30();
}
function shouldPause44(m,kind){
  return kind&&m.pauseEvents44?.includes(kind);
}
function displayClock44(m){return m.shoot44?'Pênaltis':m.minute>90?'90+'+(m.minute-90)+'′':m.minute+'′';}
function fieldReplay44(r,i){
  postReplay44=i;render();
}
function setPostTab44(tab){postReplay44=-1;postTab44=tab;render();}
function eventRows44(log,handler,limit=0){
  const lines=limit?log.slice(0,limit):log;
  if(!lines.length)return '<p>Sem eventos nesta visualização.</p>';
  return lines.map(row=>`<div class="event30 ${esc(row.kind)}"><b>${row.minute}′</b><span>${esc(row.text)}</span>${row.play?action22('Rever',handler+'('+row.index44+')'):''}</div>`).join('');
}
function postGameCompact44(r){
  const m=r.report, log=(m?.log||[]).map((row,i)=>({...row,index44:i}));
  const featured=log.filter(x=>['goal','red','yellow','penalty','change'].includes(x.kind));
  const playedGoal=m?.events?.filter(x=>x.kind==='goal')||[];
  const named=new Map();
  for(const e of playedGoal)named.set(e.name,(named.get(e.name)||0)+1);
  const star=[...named].sort((a,b)=>b[1]-a[1])[0];
  const score=`<div class="score30 compact-score44">${badge22(r.club)}<div><strong>${r.a} × ${r.b}</strong><small>${m?.shoot44?'Pênaltis '+m.shoot44.scores.join(' × '):'Fim de jogo'}</small></div>${badge22(r.rival)}</div>`;
  const controls='<div class="actions">'+['Destaques','Estatísticas','Todos os lances'].map(t=>action22(t,"setPostTab44('"+t+"')",postTab44===t?'primary':'secondary')).join('')+'</div>';
  const replay=log[postReplay44]?.play;
  const pitch=replay?pitchView40({log,attack40:replay,speed:'slow',team:r.club,rival:r.rival,replay40:postReplay44}):'';
  const stats=m?`<p>Finalizações <strong>${m.shots.join(' × ')}</strong> · No alvo <strong>${(m.onTarget||[0,0]).join(' × ')}</strong>${m.dismissals?' · Expulsões '+m.dismissals.join(' × '):''}${m.substitutions?' · Trocas '+m.substitutions:''}${m.choices?' · Decisões bem-sucedidas '+m.successes+'/'+m.choices:''}</p>`:
    (slot<3?'<p>'+r.g+' gol(s) e '+r.ass+' assistência(s).</p>':'');
  return `<div class="broadcast-title44"><h1>Pós-jogo</h1><p>${esc([r.competition,r.stage42,dateLabel22(r.day)].filter(Boolean).join(' · '))}</p></div>`+
    score+`<div class="actions compact-actions44">${action22('Voltar à carreira',"go22('Início')",'primary')}${action22('Classificação',"go22('Classificação')")}${slot<3?action22('Mensagens',"phoneOpen30('Mensagens')"):action22('Gestão',"go22('Gestão')")}</div>`+
    (m?.shoot44?.winner?'<p><strong>'+esc(m.shoot44.winner)+'</strong> venceu nos pênaltis.</p>':'')+
    (star?'<p class="match-highlight44"><strong>'+esc(star[0])+'</strong> · '+star[1]+' gol(s)</p>':'')+
    controls+pitch+panel22(postTab44,postTab44==='Estatísticas'?stats:postTab44==='Todos os lances'?eventRows44(log,'fieldReplay44'):eventRows44(featured,'fieldReplay44',5));
}
function shotMap44(m){
  const shots=m.log.map((r,i)=>({...r,index44:i})).filter(r=>r.play&&['goal','save','shot'].includes(r.play.outcome));
  const goals=shots.filter(r=>r.play.outcome==='goal').length;
  const dots=shots.map(r=>{
    const p=r.play, x=p.x??(p.side?76:44), y=p.y??[13,35,57][p.lane];
    return `<circle cx="${x}" cy="${y}" r="${p.outcome==='goal'?3.3:2.4}" fill="${p.outcome==='goal'?'#d8fc62':p.outcome==='save'?'#58bbff':'#f2b290'}"><title>${esc(r.minute+'′ · '+(p.actor||r.text))}</title></circle>`;
  }).join('');
  return `<div class="shotmap44"><svg viewBox="0 0 120 70" role="img" aria-label="Mapa de origens das finalizações"><rect width="120" height="70" fill="#206044"/><g fill="none" stroke="#d2e2d8" stroke-width=".6"><rect x="4" y="4" width="112" height="62"/><path d="M60 4V66 M4 17h17v36H4 M116 17H99v36h17"/><circle cx="60" cy="35" r="9"/></g>${dots}</svg><p>
    <span class="map-key44">● Gol</span> <span class="map-key44 save">● Defesa</span> <span class="map-key44 miss">● Fora ou bloqueado</span> · ${goals} gol(s)</p></div>`+
    eventRows44(shots,'replay40',6);
}
