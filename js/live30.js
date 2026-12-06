let live30=null, clock30=0;
const interval30={slow:1450,fast:620,very:180};
const chance30=n=>Math.max(.08,Math.min(.91,n));
const roll30=p=>Math.random()<chance30(p);
function liveOptions30(m,kind){
  const strength=m.skill, passSkill=slot<3?(life30().attrs.Passe||0)*.002:0, defendSkill=slot<3?(life30().attrs.Defesa||0)*.002:0, energy=m.stamina/100, combo=m.cohesion/100;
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
function tell30(m,text,kind=''){
  m.log.unshift({minute:m.minute,text,kind});
}
function goal30(m,side,how){
  if(side===0)m.a++;else m.b++;
  tell30(m,'Gol do '+(side===0?m.team:m.rival)+'. '+how,'goal');
}
function liveReport30(m,mode='Simulação interativa'){
  return {mode,shots:m.shots,choices:m.choices,successes:m.successes,log:m.log.slice(0,12),started:m.started,substitutions:m.subs};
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
    if(ok){m.defence++;tell30(m,'Você fez a defesa.','change');}
    else goal30(m,1,'A finalização passou por você.');
  }else if(id==='chutar'){
    m.shots[0]++;
    if(ok){m.g++;goal30(m,0,'Você finalizou para marcar.');}
    else{m.attack--;tell30(m,'Sua finalização não entrou.','change');}
  }else if(id==='passar'){
    if(ok){
      m.attack+=2;tell30(m,'O passe chegou e abriu espaço pelo lado.','change');
      if(roll30(.27+m.cohesion*.002)){m.ass++;m.shots[0]++;goal30(m,0,'Assistência sua para o companheiro.');}
    }else{m.defence--;tell30(m,'O passe foi interceptado e o rival prepara a transição.','change');}
  }else{
    if(ok){m.attack+=2;tell30(m,'Você passou pelo marcador. Seu time segue com a bola perto da área.','change');}
    else{m.defence--;m.stamina-=3;tell30(m,'O marcador tomou a bola. A defesa precisou recompor.','change');}
  }
  if(manual)m.paused=false;
  paintLive30();queueLive30();
}
function liveBeat30(){
  const m=live30;
  if(!m||m.finished||m.choice)return;
  m.minute=Math.min(90,m.minute+3);
  m.stamina=Math.max(15,m.stamina-1.4);
  if(m.minute===90){finishLive30();return;}
  if(!m.half&&m.minute>=45){
    m.half=true;m.minute=45;m.stamina=Math.min(100,m.stamina+13);
    tell30(m,'Intervalo. A equipe recuperou energia.','change');
  }else if(slot<6&&m.minute>=m.nextChoice&&(slot>=3||m.started||m.minute>55)){
    m.nextChoice=m.minute+(slot<3?18:22);
    m.choice=slot>=3?'coach':s.pos==='Goleiro'?'keeper':'player';
    tell30(m,m.choice==='coach'?'A equipe aguarda sua orientação.':m.choice==='keeper'?'O rival finaliza de perto.':'Você recebe a bola perto da área.','change');
    if(!m.stopChoices){const options=liveOptions30(m,m.choice);resolveLive30(options[0][0],false);return;}
  }else{
    const own=roll30(.49+(m.attack+m.skill*8)*.033);
    const side=own?0:1;
    const stamina=(m.stamina-60)*.0009;
    const chance=own?.13+m.attack*.014+m.skill*.23+stamina:.17-m.defence*.014-stamina;
    m.shots[side]++;
    if(roll30(chance*.9)){
      goal30(m,side,own?'O time aproveitou o espaço na área.':'O adversário aproveitou a finalização.');
    }else{
      const target=own?m.team:m.rival;
      const list=['arriscou de fora e a bola saiu.','colocou a defesa sob pressão.','teve uma boa chegada e o goleiro fechou o ângulo.','levantou a bola na área. A defesa afastou.'];
      tell30(m,target+' '+list[Math.floor(Math.random()*list.length)]);
    }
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
  live30.paused=!live30.paused;paintLive30();queueLive30();
}
function startLive30(){
  const f=pending22();
  if(!f)return msg('Avance até a data da partida.');
  const team=activeSide22(f),rival=f.pair.find(n=>n!==team);
  const key=[s.day,f.def.id,f.round,f.index,team].join('|');
  if(!live30||live30.key!==key||live30.owner!==s){
    const roster=slot>=3?lineup22():[],bench=slot>=3?roster22(s.club).filter(p=>!roster.some(q=>p.id===q.id)):[];
    const l=life30(), chosen=localStorage.getItem('hf30-speed');
    const started=slot>=3||s.energy>=42;
    live30={key,owner:s,team,rival,competition:f.def.name,minute:0,a:0,b:0,g:0,ass:0,stamina:slot<3?Math.min(100,s.energy+(l.attrs.Resistência||0)*.25):96,
      skill:(strength22()+(slot<3?benefit30('finalização')+benefit30('defesa')+(l.attrs['Finalização']||0)*.22:0))/140,
      cohesion:l.relations.elenco||0,attack:s.style==='Ofensivo'?2:0,defence:s.style==='Defensivo'?2:0,
      shots:[0,0],choices:0,successes:0,log:[],lineup:roster.slice(),bench,subs:0,
      started,nextChoice:13,choice:'',speed:Object.hasOwn(interval30,chosen)?chosen:'fast',stopChoices:true,paused:false};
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
  const html=`<div class="live30">
    ${section22(m.competition,'Simulação interativa')}
    <div class="score30">${badge22(m.team)}<div><strong>${m.a} × ${m.b}</strong><small>${m.minute}′ ${m.paused?'· Pausado':''}</small></div>${badge22(m.rival)}</div>
    <progress max="90" value="${m.minute}" aria-label="Tempo de partida"></progress>
    <div class="actions live-actions30">${[['slow','Lenta'],['fast','Rápida'],['very','Muito rápida']].map(([id,n])=>action22(n,"speed30('"+id+"')",m.speed===id?'primary':'secondary')).join('')}
    ${action22(m.paused?'Retomar':'Pausar','pauseLive30()')}${action22('Próximo lance',"if(!live30.choice){live30.paused=true;liveBeat30()}")}${m.minute>0?action22('Entrar no 2D','start(live30)'):''}${action22('Sair','leaveLive30()')}</div>
    ${slot<6?`<label><input type="checkbox" ${m.stopChoices?'checked':''} onchange="live30.stopChoices=this.checked"> Pausar nas minhas decisões</label>`:''}
    <p>Finalizações <b>${m.shots.join(' × ')}</b> · Energia <b>${Math.round(m.stamina)}%</b>${slot===3||slot===4||slot===5?' · Substituições '+m.subs+'/5':''}</p>
    ${m.choice?panel22('Sua decisão',grid22(liveOptions30(m,m.choice).map(([id,label,p,what])=>item22(label,Math.round(chance30(p)*100)+'% · '+what,'resolveLive30',id)))):''}
    <section class="panel" id="liveContent30" aria-label="Lances da partida">${m.log.map(row=>`<div class="event30 ${row.kind}"><b>${row.minute}′</b><span>${esc(row.text)}</span></div>`).join('')}</section></div>`;
  $('app').innerHTML=html;$('liveContent30').scrollTop=saved;
}
