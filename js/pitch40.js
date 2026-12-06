const pitchLanes40=['esquerda','meio','direita'];
function attackLane40(m,side){
  const lanes=m.lanes40[side], weights=[1,1,1];
  if(side===1&&m.blockLane40!==undefined)weights[m.blockLane40]=.35;
  if(side===0&&m.style40==='Posse de bola')weights[1]=1.55;
  let roll=Math.random()*weights.reduce((a,b)=>a+b,0);
  let lane=0;while(lane<2&&roll>=weights[lane])roll-=weights[lane++];
  lanes[lane]++;
  m.attack40={side,lane,outcome:'settled'};
  return lane;
}
function replay40(index){
  if(!live30?.log[index]?.play)return;
  live30.replay40=index;live30.paused=true;
  paintLive30();queueLive30();
}
function liveTab40(tab){
  if(!live30)return;
  live30.tab40=tab;
  paintLive30();
}
function pitchView40(m){
  const replay=m.replay40===undefined?null:m.log[m.replay40];
  const play=replay?.play||m.attack40;
  const side=play?.side||0, lane=play?.lane??1, y=[13,35,57][lane];
  const fromX=side?76:44,targetX=side?4:116, attackX=side?22:98;
  const from=play?[fromX,y]:[60,35], to=play?[play.outcome==='goal'?targetX:attackX,play.outcome==='goal'?35:(y+70)/3]:[60,35];
  const color=side?'#ffd1a6':'#e6fc8b';
  const path=play?`<path d="M${from.join(',')} Q${attackX},${y} ${to.join(',')}" stroke="${color}" stroke-width="1.4" stroke-dasharray="3 2" fill="none"/><circle cx="${from[0]}" cy="${from[1]}" r="2.5" fill="${color}"/>`:'';
  const animation=play&&m.speed!=='very'?`<animate attributeName="cx" from="${from[0]}" to="${to[0]}" dur="${m.speed==='slow'?0.95:.42}s" fill="freeze"/><animate attributeName="cy" from="${from[1]}" to="${to[1]}" dur="${m.speed==='slow'?0.95:.42}s" fill="freeze"/>`:'';
  return `<figure class="pitch40"><svg viewBox="0 0 120 70" role="img" aria-label="Campo tático e trajetória da bola">
    <rect width="120" height="70" rx="2" fill="#1d5038"/>${[0,24,48,72,96].map(x=>`<rect x="${x}" width="12" height="70" fill="#286247"/>`).join('')}
    ${play?`<rect y="${lane*23.3}" width="120" height="23.3" fill="${color}" opacity=".13"/>`:''}
    <g fill="none" stroke="#dae9d4" stroke-width=".55"><rect x="4" y="4" width="112" height="62"/><path d="M60 4V66 M4 17h17v36H4 M116 17H99v36h17 M4 28h6v14H4 M116 28h-6v14h6"/><circle cx="60" cy="35" r="9"/></g>
    ${path}<circle cx="${to[0]}" cy="${to[1]}" r="2" fill="white">${animation}</circle></svg>
    <figcaption>${play?esc((side?m.rival:m.team)+' · '+pitchLanes40[lane]+(replay?' · '+replay.minute+'′':'')+(play.outcome==='goal'?' · gol':play.outcome==='save'?' · defesa':'')):'Aguardando o primeiro lance'}</figcaption></figure>`;
}
function broadcastTabs40(m){
  const tab=m.tab40||'Lances';
  let html='<div class="actions">'+['Lances','Estatísticas','Escalação'].map(n=>action22(n,"liveTab40('"+n+"')",tab===n?'primary':'secondary')).join('')+'</div>';
  if(tab==='Estatísticas'){
    html+=panel22('Ataques por setor',table22(['Setor',m.team,m.rival],pitchLanes40.map((n,i)=>[n,m.lanes40[0][i],m.lanes40[1][i]])));
  }
  if(tab==='Escalação'){
    html+=panel22('Em campo',table22(['Atleta','Pos.','OVR'],m.lineup.map(p=>[esc(p.name),esc(p.position),p.overall])));
  }
  if(tab==='Lances'){
    html+=`<section class="panel" id="liveContent30" aria-label="Lances da partida">${m.log.map((row,i)=>`<div class="event30 ${row.kind}"><b>${row.minute}′</b><span>${esc(row.text)}</span>${row.play?action22('Rever','replay40('+i+')'):''}</div>`).join('')}</section>`;
  }
  return html;
}
function directorBench40(m){
  if(slot<6||m.subs>=5||m.minute<57||m.minute%9!==0)return;
  const reserve=m.bench.slice().sort((a,b)=>b.overall-a.overall);
  const underPressure=m.pressure < -12;
  const favoured=underPressure?'DEF':'ATA';
  const targets=m.lineup.filter(p=>p.position===favoured).sort((a,b)=>playerReadiness40(a)-playerReadiness40(b)||a.overall-b.overall);
  const replace=targets[0], incoming=reserve.find(p=>p.position===favoured);
  if(!replace||!incoming||!underPressure&&m.minute<69&&m.stamina>72)return;
  m.bench=m.bench.filter(p=>p.id!==incoming.id);
  m.lineup[m.lineup.indexOf(replace)]=incoming;
  m.subs++;
  m.stamina=Math.min(100,m.stamina+7);
  m.skill+=(incoming.overall-replace.overall)/220;
  if(underPressure){
    m.blockLane40=m.lanes40[1].indexOf(Math.max(...m.lanes40[1]));
    m.defence+=1.8;
  }else m.attack+=1.2;
  tell30(m,`${headCoach40().coach.name} tira ${replace.name} e coloca ${incoming.name}. ${underPressure?'Reforço na '+pitchLanes40[m.blockLane40]+' após as chegadas do rival.':'Fôlego novo para o ataque.'}`,'change');
}
