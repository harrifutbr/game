let live30=null, clock30=0;
const interval30={slow:1450,fast:620,very:180};
const chance30=n=>Math.max(.08,Math.min(.91,n));
const roll30=p=>Math.random()<chance30(p);
const bounded32=(n,min,max)=>Math.max(min,Math.min(max,n));
function liveOptions30(m,kind){
  const strength=m.skill+m.edge45*.004, passSkill=slot<3?(life30().attrs.Passe||0)*.002:0, defendSkill=slot<3?(life30().attrs.Defesa||0)*.002:0, energy=m.stamina/100, combo=m.cohesion/100;
  if(kind==='keeper')return [
    ['linha','Esperar na linha',.64+strength+defendSkill,'Defender a finalização'],
    ['sair','Sair para fechar o ângulo',.58+energy*.12,'Abafar a jogada']
  ];
  if(kind==='coach')return [
    ['baixar','Recuar o bloco',.63+energy*.15,'Conter a pressão'],
    ['pressionar','Pressionar a saída',.46+energy*.3,'Recuperar a posse'],
    ['trocar','Colocar um reserva',m.subs>=5?.2:.67,'Estabilizar a equipe'],
    ['manter','Manter o plano',.54+combo*.17,'Manter o controle']
  ].filter(([id])=>id!=='trocar'||m.subs<5);
  return [
    ['passar','Passe para o companheiro',.58+combo*.18+energy*.1+passSkill,'Completar o passe'],
    ['driblar','Tentar o drible',.35+energy*.21+strength,'Superar o marcador'],
    ['chutar','Finalizar',.19+strength+energy*.13+m.attack*.025,'Marcar gol']
  ];
}
function tell30(m,text,kind='',withPlay=false){
  m.log.unshift({minute:m.minute,text,kind,play:withPlay&&m.attack40?{...m.attack40}:null});
  if(shouldPause44(m,kind))m.paused=true;
}
function goal30(m,side,how,scorer=namedPlayer44(m,side,'attack'),helper=null){
  if(side===0)m.a++;else m.b++;
  if(scorer.id==='career44')m.g++;
  if(helper?.id==='career44')m.ass++;
  m.onTarget[side]++;
  if(!m.attack40||m.attack40.side!==side)attackLane40(m,side);
  Object.assign(m.attack40,{outcome:'goal',actor:scorer.name,assist:helper?.name||''});
  m.events44.push({kind:'goal',side,id:scorer.id,name:scorer.name,assist:helper?.name||null,minute:m.minute});
  tell30(m,'Gol de '+scorer.name+' ('+(side===0?m.team:m.rival)+'). '+how+(helper?' Passe de '+helper.name+'.':''),'goal',true);
}
function liveReport30(m,mode='Simulação interativa'){
  return {mode,shots:m.shots,onTarget:m.onTarget,lanes:m.lanes40,choices:m.choices,successes:m.successes,log:m.log.slice(0,40),events:m.events44.slice(),shoot44:m.shoot44||null,dismissals:m.ejected44.map(x=>x.length),started:m.started,substitutions:m.subs};
}
function finishLive30(){
  const m=live30;
  if(!m||m.finished)return;
  m.finished=true;clearTimeout(clock30);
  const report=liveReport30(m);
  live30=null;
  finish(m.a,m.b,m.g,m.ass,report);
}
function resolveLive30(id,manual=true){
  const m=live30;
  if(!m?.choice||m.finished)return;
  if(m.choice!=='coach')attackLane40(m,m.choice==='keeper'?1:0);
  const kind=m.choice, opt=liveOptions30(m,kind).find(x=>x[0]===id);
  if(!opt)return;
  const ok=roll30(opt[2]);m.choice='';
  if(manual){m.choices++;m.successes+=+ok;}
  if(kind==='coach'){
    const lines={
      baixar:['O bloco recuou e fechou o meio.','O bloco recuou tarde. O rival ganhou espaço.'],
      pressionar:['A pressão recuperou a bola no ataque.','A pressão deixou espaço nas costas da equipe.'],
      trocar:['O reserva entrou e trouxe fôlego ao time.','O reserva entrou e ainda está se ajustando.'],
      manter:['A equipe sustentou o plano e controlou a posse.','O rival encontrou espaço mantendo a pressão.']
    };
    if(id==='trocar'){
      m.subs++;m.stamina=Math.min(100,m.stamina+9);
      const idx=m.lineup.findLastIndex(p=>p.position==='DEF');
      const outgoing=m.lineup[idx>=0?idx:m.lineup.length-1];
      const reserve=m.bench.findIndex(p=>p.position===outgoing?.position);
      const player=m.bench.splice(Math.max(0,reserve),1)[0];
      if(player&&outgoing){
        m.lineup[m.lineup.indexOf(outgoing)]=player;
        m.skill+=(player.overall-outgoing.overall)/210;
        m.edge45+=(player.overall-outgoing.overall)/11;
        m.defence+=ok?1.6:.5;
        tell30(m,'Sai '+outgoing.name+'. Entra '+player.name+'.','change');
      }
    }
    if(id==='baixar')m.defence+=ok?2:-1;
    if(id==='pressionar'){m.attack+=ok?2:0;m.defence+=ok?0:-1;m.stamina-=5;}
    if(id==='manter')m.defence+=ok?1:-1;
    tell30(m,lines[id][ok?0:1],'change');
  }else if(kind==='keeper'){
    m.shots[1]++;
    if(ok){m.onTarget[1]++;m.defence++;m.attack40.outcome='save';m.attack40.actor=s.name;tell30(m,s.name+' fez a defesa.','change',true);}
    else goal30(m,1,'A finalização passou por você.');
  }else if(id==='chutar'){
    m.shots[0]++;
    if(ok){goal30(m,0,'Finalizou para marcar.',{id:'career44',name:s.name});}
    else{m.attack--;m.attack40.actor=s.name;tell30(m,s.name+' finalizou para fora.','change',true);}
  }else if(id==='passar'){
    if(ok){
      m.attack+=2;m.attack40.actor=s.name;tell30(m,s.name+' encontrou espaço com o passe pelo setor '+pitchLanes40[m.attack40.lane]+'.','change',true);
      if(Math.random()<bounded32(.2*2**(m.edge45/20)+m.cohesion*.002,.05,.6)){m.shots[0]++;const teammate=m.lineup.find(p=>p.position==='ATA'&&p.id!=='career44')||namedPlayer44(m,0,'attack');goal30(m,0,'Finalização após troca de passes.',teammate,{id:'career44',name:s.name});}
    }else{m.defence--;tell30(m,'O passe foi interceptado e o rival prepara a transição.','change');}
  }else{
    if(ok){m.attack+=2;tell30(m,'Você passou pelo marcador. Seu time segue com a bola perto da área.','change');}
    else{m.defence--;m.stamina-=3;tell30(m,'O marcador tomou a bola. A defesa precisou recompor.','change');}
  }
  if(manual&&!shouldPause44(m,m.log[0]?.kind))m.paused=false;
  paintLive30();queueLive30();
}
function liveBeat30(){
  const m=live30;
  if(!m||m.finished||m.choice)return;
  delete m.replay40;
  if(m.shoot44){finishBroadcast44(m);return;}
  if(m.minute===90&&!m.extra44){
    m.extra44=2+Math.min(3,Math.floor(m.events44.length/3));
    tell30(m,'Mais '+m.extra44+' minutos de acréscimo.','change');
    paintLive30();queueLive30();return;
  }
  m.minute=Math.min(90+(m.extra44||0),m.minute+3);
  m.stamina=Math.max(15,m.stamina-1.4);
  if(m.extra44&&m.minute>=90+m.extra44){finishBroadcast44(m);return;}
  if(slot<3&&!m.started&&!m.entered44&&m.minute>=54){
    const index=m.lineup.findLastIndex(p=>p.position===m.careerPosition44);
    if(index>=0){
      const outgoing=m.lineup[index];
      m.lineup[index]={id:'career44',name:s.name,position:m.careerPosition44,overall:s.overall};
      m.entered44=true;
      tell30(m,'Sai '+outgoing.name+'. Entra '+s.name+'.','change');
    }
  }
  if(!m.half&&m.minute>=45){
    m.half=true;m.minute=45;m.stamina=Math.min(100,m.stamina+13);
    tell30(m,'Intervalo · finalizações no alvo '+m.onTarget.join(' × ')+' · energia recuperada.','change');
  }else if(slot<6&&m.minute>=m.nextChoice&&(slot>=3||!m.ejected44[0].includes('career44')&&(m.started||m.entered44))){
    m.nextChoice=m.minute+(slot<3?18:22);
    m.choice=slot>=3?'coach':s.pos==='Goleiro'?'keeper':'player';
    tell30(m,m.choice==='coach'?'A equipe aguarda sua orientação.':m.choice==='keeper'?'O rival finaliza de perto.':'Você recebe a bola perto da área.','change');
    if(!m.stopChoices){const options=liveOptions30(m,m.choice);resolveLive30(options[0][0],false);return;}
  }else{
    const numerical=(m.ejected44[1].length-m.ejected44[0].length)*.08;
    // O time mais forte ataca mais e conclui melhor. A média de gols segue a mesma conta das outras partidas (goalRate45).
    const share=bounded32(.5+m.edge45*.008,.25,.75);
    const own=roll30(share+m.attack*.033+numerical);
    const side=own?0:1;
    const lane=attackLane40(m,side);
    if(m.minute>6&&Math.random()<.10&&teamPlayers44(m,1-side).length>8){
      const booked=namedPlayer44(m,1-side,'defender');
      card44(m,1-side,booked,Math.random()<.07);
      paintLive30();queueLive30();return;
    }
    const actor=namedPlayer44(m,side,'attack');Object.assign(m.attack40,{actor:actor.name,outcome:'shot'});
    const stamina=(m.stamina-74)*.0009;
    // Cinco oportunidades divididas pelos ataques do jogo. O resto dos minutos fica com cartões, intervalo e as suas decisões, que também dão gol no modo Jogador.
    const level=goalRate45(own?m.edge45:-m.edge45)*5/[21,22,26][Math.floor(slot/3)]/(own?share:1-share)*(own&&slot<3?.55:1);
    const chance=own?level+m.attack*.012+stamina:level-m.defence*.008-stamina;
    m.possessions[side]++;
    m.pressure=bounded32(m.pressure*.62+(own?1:-1)*21,-60,60);
    m.shots[side]++;
    if(Math.random()<bounded32(chance,.03,.8)){
      const ways=['Finalização no canto após troca de passes.','A bola sobrou na área e foi para a rede.','O ataque aproveitou a abertura na defesa.'];
      goal30(m,side,ways[(m.minute+m.a+m.b)%ways.length]+' Ataque pelo setor '+pitchLanes40[lane]+'.',actor);
    }else{
      const keeper=namedPlayer44(m,1-side,'keeper');
      const list=['arriscou de fora e a bola saiu.','finalizou sob pressão, por cima.','finalizou e '+keeper.name+' fez a defesa.','chutou na zaga e ganhou escanteio.'];
      const outcome=Math.floor(Math.random()*list.length);
      if(outcome===2){m.onTarget[side]++;m.attack40.outcome='save';m.attack40.keeper=keeper.name;}
      tell30(m,actor.name+' chegou pelo setor '+pitchLanes40[lane]+' e '+list[outcome],'',true);
    }
    directorBench40(m);
    m.attack*=.84;m.defence*=.84;
  }
  paintLive30();queueLive30();
}
function queueLive30(){
  clearTimeout(clock30);
  const m=live30;
  if(m&&page==='Ao vivo'&&!m.paused&&!m.choice&&!m.finished)clock30=setTimeout(liveBeat30,interval30[m.speed]);
}
function speed30(speed){
  if(!live30||!Object.hasOwn(interval30,speed))return;
  live30.speed=speed;localStorage.setItem('hf30-speed',speed);paintLive30();queueLive30();
}
function pauseLive30(){
  if(!live30)return;
  live30.paused=!live30.paused;delete live30.replay40;paintLive30();queueLive30();
}
function startLive30(){
  const f=pending22();
  if(!f)return msg('Avance até a data da partida.');
  const team=activeSide22(f),rival=f.pair.find(n=>n!==team);
  const key=[s.day,f.def.id,f.round,f.index,team].join('|');
  if(!live30||live30.key!==key||live30.owner!==s){
    const roster=slot>=3?lineup22():selection44(team),bench=slot>=3?roster22(s.club).filter(p=>!roster.some(q=>p.id===q.id)):[];
    const l=life30(), chosen=localStorage.getItem('hf30-speed');
    const started=slot>=3||s.energy>=42;
    const tie44=tieData44(f,[team,rival]);
    const style40=slot>=6?directorPlan40().style:s.style;
    const who=({'Goleiro':'GOL','Defensor':'DEF','Meia':'MEI','Atacante':'ATA'})[s.pos]||'ATA';
    if(slot<3&&started){
      const i=roster.findLastIndex(p=>p.position===who);
      if(i>=0)roster[i]={id:'career44',name:s.name,position:who,overall:s.overall};
    }
    live30={key,owner:s,team,rival,competition:f.def.name,stage42:phase42(f),ida42:aggregate42(f,f.pair),tie44,pauseEvents44:[],minute:0,a:0,b:0,g:0,ass:0,stamina:slot<3?Math.min(100,s.energy+(l.attrs.Resistência||0)*.25):96,
      skill:(strength22()+(slot<3?benefit30('finalização')+benefit30('defesa')+(l.attrs['Finalização']||0)*.22:0))/140,
      edge45:edge45(f),cohesion:l.relations.elenco||0,attack:style40==='Ofensivo'?2:0,defence:style40==='Defensivo'?2:0,style40,lanes40:[[0,0,0],[0,0,0]],
      shots:[0,0],onTarget:[0,0],possessions:[0,0],pressure:0,choices:0,successes:0,log:[],lineup:roster.slice(),away44:selection44(rival),events44:[],cards44:[{},{}],ejected44:[[],[]],bench,subs:0,
      started,careerPosition44:who,nextChoice:13,choice:'',speed:Object.hasOwn(interval30,chosen)?chosen:'fast',stopChoices:true,paused:false};
    tell30(live30,started?'Bola em jogo.':'O treinador preservou você no banco por causa da energia.');
  }
  page='Ao vivo';notice='';render();queueLive30();
}
function leaveLive30(){
  if(!confirm('Encerrar a sessão ao vivo sem registrar o placar?'))return;
  clearTimeout(clock30);live30=null;go22('Partida');
}
function paintLive30(){
  const m=live30;
  if(!m||page!=='Ao vivo')return;
  const saved=$('liveContent30')?.scrollTop||0;
  const momentum=Math.abs(m.pressure)<18?'Jogo equilibrado':(m.pressure>0?m.team:m.rival)+' pressiona';
  const trigger=(id,label)=>`<label><input type="checkbox" ${m.pauseEvents44.includes(id)?'checked':''} onchange="togglePause44('${id}',this.checked)"> ${label}</label>`;
  const html=`<div class="live30 compact-live44">
    <div class="broadcast-title44"><h1>Simulação interativa</h1><p>${esc(m.competition)} · ${esc(m.stage42||'')}</p></div>
    <div class="score30 compact-score44 sticky-score44">${badge22(m.team)}<div><strong>${m.a} × ${m.b}</strong><small>${displayClock44(m)}${m.paused?' · Pausado':''}</small><small>${esc(m.shoot44?'Pênaltis '+m.shoot44.scores.join(' × '):aggregateLive44(m))}</small></div>${badge22(m.rival)}</div>
    <div class="broadcast41"><div>${pitchView40(m)}<p class="latest-event44" aria-live="off">${esc(m.log[0]?.text||'')}</p></div><div>${broadcastTabs40(m)}</div></div>
    <div class="actions live-actions30 compact-actions44">${[['slow','Lenta'],['fast','Rápida'],['very','Muito rápida']].map(([id,n])=>action22(n,"speed30('"+id+"')",m.speed===id?'primary':'secondary')).join('')}
    ${action22(m.paused?'Retomar':'Pausar','pauseLive30()')}${action22(m.shoot44?.winner?'Encerrar partida':'Próximo lance',"if(!live30.choice){live30.paused=true;liveBeat30()}")}
    ${m.minute>0&&m.minute<90?action22('Entrar no 2D','start(live30)'):''}${action22('Sair','leaveLive30()')}</div>
    ${m.choice?panel22('Sua decisão',grid22(liveOptions30(m,m.choice).map(([id,label,p,what])=>item22(label,Math.round(chance30(p)*100)+'% · '+what,'resolveLive30',id)))):''}
    <details class="pause-options44"><summary>Pausas e ritmo</summary><div class="actions">${trigger('goal','Gol')}${trigger('red','Expulsão')}${trigger('penalty','Pênalti')}${slot<6?`<label><input type="checkbox" ${m.stopChoices?'checked':''} onchange="live30.stopChoices=this.checked"> Decisões táticas</label>`:''}</div></details>
    <p class="rhythm44">${esc(momentum)} · No alvo ${m.onTarget.join(' × ')} · Expulsões ${m.ejected44.map(x=>x.length).join(' × ')}</p></div>`;
  $('app').innerHTML=html;if($('liveContent30'))$('liveContent30').scrollTop=saved;
}
function selection44(club){
  const list=roster22(club).slice().sort((a,b)=>b.overall-a.overall);
  const starters=positions22.flatMap((p,i)=>list.filter(x=>x.position===p).slice(0,[1,4,3,3][i]));
  return starters.concat(list.filter(p=>!starters.includes(p))).slice(0,11);
}
function teamPlayers44(m,side){return side===0?m.lineup:m.away44;}
function namedPlayer44(m,side,role){
  const all=teamPlayers44(m,side);
  const pool=all.filter(p=>role==='keeper'?p.position==='GOL':role==='defender'?p.position==='DEF':p.position==='ATA'||p.position==='MEI');
  const choose=pool.length?pool:all;
  return choose[Math.floor(Math.random()*choose.length)]||{id:'none',name:side===0?m.team:m.rival};
}
function card44(m,side,p,straight=false){
  if(!teamPlayers44(m,side).includes(p)||p.id==='career44'&&m.ejected44[0].includes(p.id))return;
  const ledger=m.cards44[side], old=ledger[p.id]||0;
  const red=straight||old>0;
  ledger[p.id]=straight?old:old+1;
  const list=teamPlayers44(m,side);
  const team=side===0?m.team:m.rival;
  if(red){list.splice(list.indexOf(p),1);m.ejected44[side].push(p.id);}
  m.attack40={side,lane:1,outcome:red?'red':'yellow',actor:p.name};
  m.events44.push({kind:red?'red':'yellow',side,id:p.id,name:p.name,minute:m.minute,second:red&&!straight});
  const caption=red?(straight?'Vermelho direto para ':'Segundo amarelo para '):'Cartão amarelo para ';
  tell30(m,caption+p.name+' ('+team+').'+(red?' A equipe fica com '+list.length+' atletas.':''),red?'red':'yellow',true);
}

function togglePause44(kind,enabled){
  const m=live30;if(!m)return;
  m.pauseEvents44=m.pauseEvents44.filter(x=>x!==kind);
  if(enabled)m.pauseEvents44.push(kind);
}
