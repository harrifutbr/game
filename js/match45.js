// Motor da partida 2D: posse, passe, drible, desarme e goleiro, com a força dos dois times.
// Substitui kick06, strike06 e tick06 de upgrade.js. match22.js continua cuidando da pausa e da tela.
const limit45=(n,min,max)=>Math.max(min,Math.min(max,n));
const goalX45=team=>team?10:890;      // linha do gol que o time ataca
const way45=team=>team?-1:1;          // sentido do ataque
const gap45=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const spread45=n=>(Math.random()+Math.random()-1)*n;
const skill45=(m,team)=>team?-m.edge45:m.edge45;
const minute45=m=>limit45(Math.floor(90-m.t),0,90);

// Nomes reais em campo, na ordem das posições do desenho tático.
function names45(eleven,size){
  const order=positions22.flatMap(pos=>eleven.filter(p=>p.position===pos));
  if(size>=11)return order;
  const quota={GOL:1,DEF:2,MEI:2,ATA:2};
  const picked=positions22.flatMap(pos=>eleven.filter(p=>p.position===pos).sort((a,b)=>b.overall-a.overall).slice(0,quota[pos]));
  return picked.concat(order.filter(p=>!picked.includes(p))).slice(0,size);
}
function setup45(m){
  // Vindo da narração, valem as trocas e as expulsões que já aconteceram.
  const live=m.sourceLive30;
  m.edge45=limit45((live?live.edge45:edge45(pending22()))/45,-1,1);
  m.crowd45=m.players.length>14;
  Object.assign(m,{owner45:null,held45:0,idle45:0,shots45:[0,0],onTarget45:[0,0],lanes45:[[0,0,0],[0,0,0]],events45:[],log45:[],by45:[null,null],kickoff45:null});
  for(const side of [0,1]){
    for(const id of live?.ejected44[side]||[]){
      const out=m.players.filter(q=>q.team===side&&q.i!==0&&q!==m.p).at(-1);
      if(id&&out)m.players.splice(m.players.indexOf(out),1);
    }
    const club=side?m.opponent22:m.team22, team=m.players.filter(q=>q.team===side);
    const list=names45(live?(side?live.away44:live.lineup):eleven45(club),team.length);
    team.forEach((q,i)=>Object.assign(q,{id:list[i]?.id||'none',name:list[i]?.name||club,wait45:0,think45:0,fx:way45(side),fy:0,mx:0,my:0}));
  }
  if(m.p&&slot<3)Object.assign(m.p,{id:'career44',name:s.name});
}

function take45(m,q){
  m.owner45=q;m.held45=0;m.shot45=null;m.kickoff45=null;
  q.think45=.16+Math.random()*.22;
  if(m.lastTouch!==q){m.previous=m.lastTouch;m.lastTouch=q;}
  m.by45[q.team]=q;
  if(slot<3||m.watch)return;
  // Treinador: o comando vai para quem está com a bola ou, sem ela, para o jogador de linha mais perto da jogada.
  if(q.team===0)m.p=q;
  else if(m.p?.i===0||gap45(m.p,q)>90)m.p=m.players.filter(p=>p.team===0&&p.i!==0).sort((a,b)=>gap45(a,q)-gap45(b,q))[0];
}
strike06=function(q,target,speed){
  const m=match,b=m.ball,dx=target.x-b.x,dy=target.y-b.y,d=Math.hypot(dx,dy)||1;
  b.vx=dx/d*speed;b.vy=dy/d*speed;
  if(m.lastTouch!==q){m.previous=m.lastTouch;m.lastTouch=q;}
  m.by45[q.team]=q;m.owner45=null;m.shot45=null;q.wait45=.34;
};
function note45(m,text,kind='',q=null,outcome=''){
  $('matchEvent').textContent=text;
  if(!kind&&!outcome)return;
  const lane=q?(q.y<177?0:q.y<343?1:2):1;
  const play=q?{side:q.team,lane,outcome,actor:q.name,x:4+(q.x-10)/880*112,y:4+(q.y-10)/500*62}:null;
  const row={minute:minute45(m),text,kind,play};
  const list=m.sourceLive30?m.sourceLive30.log:m.log45;
  list.unshift(row);if(list.length>60)list.pop();
}
function shoot45(m,q,aim=null){
  const gx=goalX45(q.team), far=Math.hypot(gx-q.x,260-q.y), skill=q===m.p?.25+skill45(m,0)*.5:skill45(m,q.team);
  const foe=Math.min(...m.players.filter(p=>p.team!==q.team).map(p=>gap45(p,q)));
  const y=aim??260+(Math.random()<.5?-1:1)*(22+Math.random()*30);
  const miss=(12+far*.2+(foe<34?12:0)+(m.owner45===q?0:14))*(1-.3*skill); // de primeira a bola sai menos certa
  const extra=q===m.p&&slot<3?benefit30('finalização')*5+(life30().attrs['Finalização']||0)*2:0;
  strike06(q,{x:gx+way45(q.team)*20,y:y+spread45(miss*2.4)},500+extra+skill*30);
  m.shot45={team:q.team,q,age:0,tried:new Set()};
  m.shots45[q.team]++;m.lanes45[q.team][q.y<177?0:q.y<343?1:2]++;
  if(m.sourceLive30)m.sourceLive30.shots[q.team]++;
  sound06('kick');
}
function pass45(m,q,mate){
  const d=gap45(q,mate), speed=limit45(200+d*1.3,290,520), t=d/speed;
  const skill=q===m.p?.3:skill45(m,q.team), miss=d*.10*(1-.4*skill);
  strike06(q,{x:mate.x+mate.mx*t*.8+spread45(miss),y:mate.y+mate.my*t*.8+spread45(miss)},speed);
  m.pass45=mate;
}
// Melhor passe: linha livre, companheiro solto e, de preferência, à frente.
function bestPass45(m,q,toward=null){
  const foes=m.players.filter(p=>p.team!==q.team);
  let best=null;
  for(const mate of m.players){
    if(mate.team!==q.team||mate===q)continue;
    const dx=mate.x-q.x,dy=mate.y-q.y,d=Math.hypot(dx,dy);
    if(d<40||d>380)continue;
    const lane=Math.min(...foes.map(f=>{
      const k=limit45(((f.x-q.x)*dx+(f.y-q.y)*dy)/(d*d),0,1);
      return Math.hypot(f.x-q.x-dx*k,f.y-q.y-dy*k);
    }));
    const free=Math.min(...foes.map(f=>gap45(f,mate)));
    let score=dx*way45(q.team)*.75+Math.min(free,90)*.55+Math.min(lane,50)*1.3-Math.abs(d-150)*.2-(mate.i===0?150:0);
    if(toward)score+=(dx*toward[0]+dy*toward[1])/d*130;
    if(lane<17)score-=120;
    if(mate===m.p&&slot<3)score+=m.call45>0?160:18;
    if(!best||score>best.score)best={mate,score};
  }
  return best;
}
// Botões do jogador: chutar escolhe o canto com ↑ ou ↓; passar sem a bola pede o passe.
kick06=function(pass){
  const m=match,p=m?.p;
  if(!m||!p||m.cool>0)return;
  const b=m.ball,mine=m.owner45===p||!m.owner45&&p.wait45<=0&&gap45(p,b)<25;
  m.idle45=0;
  if(!mine){if(pass&&m.owner45?.team===0)m.call45=1.2;return;}
  const dx=+!!(keys.ArrowRight||keys.d)-+!!(keys.ArrowLeft||keys.a),dy=+!!(keys.ArrowDown||keys.s)-+!!(keys.ArrowUp||keys.w);
  if(!pass)return shoot45(m,p,dy?260+dy*44:null);
  const d=Math.hypot(dx,dy), best=bestPass45(m,p,d?[dx/d,dy/d]:null);
  if(best){pass45(m,p,best.mate);sound06('kick');}
};
function walk45(q,tx,ty,speed,dt){
  const x=tx-q.x,y=ty-q.y,l=Math.hypot(x,y),step=Math.min(l,speed*(q.wait45>0?.42:1)*dt);
  if(l<1){q.mx=q.my=0;return;}
  q.x=limit45(q.x+x/l*step,18,882);q.y=limit45(q.y+y/l*step,18,502);
  q.mx=x/l*step/dt;q.my=y/l*step/dt;q.fx=x/l;q.fy=y/l;
}
// Decisão de quem está com a bola e não é controlado por você.
function decide45(m,q){
  const gx=goalX45(q.team),far=Math.hypot(gx-q.x,260-q.y),foes=m.players.filter(p=>p.team!==q.team);
  const press=Math.min(...foes.map(f=>gap45(f,q))),best=bestPass45(m,q);
  q.think45=.2+Math.random()*.2;
  if(q.i===0){
    if(m.held45<.6)return;
    if(best&&best.score>-20)return pass45(m,q,best.mate);
    return strike06(q,{x:q.x+way45(q.team)*300,y:90+Math.random()*340},430);
  }
  if(far<250){
    const wide=Math.abs(q.y-260)/(Math.abs(gx-q.x)+40);
    if(far<105&&wide<1.4||Math.random()<(m.crowd45?.2:.14)+(250-far)/250*.85-wide*.22)return shoot45(m,q);
  }
  if(!best)return;
  const calm=(q.team===0&&(slot>=6?directorPlan40():s).style==='Posse de bola')?.12:0;
  if(m.call45>0&&q.team===0&&best.mate===m.p||Math.random()<(press<42?.34:.06)+calm+limit45(best.score,-60,170)/620)pass45(m,q,best.mate);
}
function dribble45(m,q,dt){
  const gx=goalX45(q.team),dir=way45(q.team);
  let ty=260+(q.y-260)*.45,tx=gx;
  if(q.i===0){tx=q.x;ty=q.y;}
  else{
    const foe=m.players.filter(f=>f.team!==q.team&&(f.x-q.x)*dir>-8&&gap45(f,q)<74).sort((a,b)=>gap45(a,q)-gap45(b,q))[0];
    if(foe){ty=q.y+(q.y>=foe.y?1:-1)*(q.y>455||q.y<65?-60:60);tx=q.x+dir*52;}
  }
  walk45(q,tx,ty,(m.crowd45?156:148)*(1+.07*skill45(m,q.team)),dt);
}
function keeper45(m,q,dt){
  const own=goalX45(1-q.team),dir=way45(q.team),b=m.ball,skill=skill45(m,q.team);
  const incoming=!m.owner45&&(b.vx*dir<-150);
  if(incoming&&m.shot45&&m.shot45.team!==q.team){
    if(m.shot45.age<.11-.03*skill)return;
    const t=Math.max(0,(q.x-b.x)/b.vx),y=limit45(b.y+b.vy*t,190,330);
    return walk45(q,q.x,y,205*(1+.14*skill),dt);
  }
  // Adversário com a bola perto da área: o goleiro sai para fechar o ângulo.
  const far=Math.hypot(b.x-own,b.y-260),threat=far<180&&m.owner45?.team!==q.team,out=threat?limit45(far*.42,16,64):limit45(far*.13,12,52);
  // Bola solta dentro da área: o goleiro sai para buscar.
  if(!m.owner45&&far<95&&Math.hypot(b.vx,b.vy)<220)return walk45(q,b.x,b.y,165,dt);
  walk45(q,own+dir*out,260+limit45((b.y-260)*out/Math.max(40,far)*(threat?1.08:1.35),-50,50),(threat?165:135)*(1+.08*skill),dt);
}
// Lugar de quem está sem a bola: o bloco sobe e desce com ela, os atacantes um passo à frente e os zagueiros atrás.
function place45(m,q,mine){
  const own=goalX45(1-q.team),b=m.ball,deep=Math.abs(q.hx-own)/430,run=Math.abs(b.x-own);
  return [own+way45(q.team)*deep*(mine?run+135:run*.8+45),q.hy+(b.y-260)*(mine?.2:.34)];
}
function moveTeam45(m,team,dt){
  const b=m.ball,own=m.owner45,skill=skill45(m,team),mine=own?.team===team,dir=way45(team);
  const free=m.players.filter(q=>q.team===team&&(q!==m.p||m.idle45>3));
  const field=free.filter(q=>q.i!==0&&q!==own);
  const ahead={x:b.x+b.vx*.28,y:b.y+b.vy*.28},goal=own&&!mine?own:ahead;
  const chasers=mine?[]:field.slice().sort((a,c)=>gap45(a,goal)-gap45(c,goal)).slice(0,own?m.crowd45&&Math.abs(own.x-goalX45(1-team))<330?2:1:Math.abs(b.x-goalX45(1-team))<260?2:1);
  const receiver=!own&&m.pass45?.team===team&&field.includes(m.pass45)?m.pass45:null;
  for(const q of free){
    if(q===own){
      q.think45-=dt;
      if(q.think45<=0)decide45(m,q);
      if(m.owner45===q)dribble45(m,q,dt);
      continue;
    }
    if(q.i===0){keeper45(m,q,dt);continue;}
    if(q===receiver||chasers.includes(q)&&!receiver){walk45(q,goal.x-(own&&!mine?dir*6:0),goal.y,152*(1+.07*skill),dt);continue;}
    let [tx,ty]=place45(m,q,mine);
    if(mine)ty+=Math.sin(m.t*.8+q.i*1.9)*34;
    else{
      const mark=m.players.filter(f=>f.team!==team&&f.i!==0&&f!==own&&Math.hypot(f.x-tx,f.y-ty)<105).sort((a,c)=>gap45(a,q)-gap45(c,q))[0];
      if(mark){tx=tx*.45+(mark.x-dir*20)*.55;ty=ty*.45+mark.y*.55;}
    }
    walk45(q,limit45(tx,60,840),limit45(ty,30,490),126*(1+.07*skill),dt);
  }
}
function user45(m,dt){
  const p=m.p;if(!p)return;
  const dx=+!!(keys.ArrowRight||keys.d)-+!!(keys.ArrowLeft||keys.a),dy=+!!(keys.ArrowDown||keys.s)-+!!(keys.ArrowUp||keys.w);
  m.idle45=dx||dy||keys[' ']||keys.x?0:m.idle45+dt;
  if(m.idle45>3)return;
  if(dx||dy){
    const pace=(m.owner45===p?154:170)*(slot<3?.94+s.energy*.0006+(life30().attrs.Velocidade||0)*.002:1), d=Math.hypot(dx,dy);
    walk45(p,p.x+dx/d*99,p.y+dy/d*99,pace,dt);
  }else p.mx=p.my=0;
  if(keys[' '])kick06(false);
  if(keys.x)kick06(true);
}
// Quem alcança a bola: domínio, interceptação, desarme e defesa.
function contest45(m){
  const b=m.ball,own=m.owner45;
  if(own){
    const box=Math.abs(own.x-goalX45(1-own.team))<130;
    if(own.i===0&&box&&m.held45<4)return;
    for(const f of m.players){
      if(f.team===own.team||f.wait45>0||f.i===0&&!box&&Math.abs(f.x-goalX45(1-f.team))>150||gap45(f,own)>21)continue;
      // Ir reto para cima do marcador facilita o desarme; cortar para o lado é o drible.
      const run=Math.hypot(own.mx,own.my),head=run>40?(own.mx*(f.x-own.x)+own.my*(f.y-own.y))/run/Math.max(1,gap45(f,own)):0;
      const chance=(m.crowd45?.25:.34)+(head>.85?.16:0)+.17*skill45(m,f.team)+(f===m.p?.05:0)+(own===m.p&&m.crowd45?.05:0)+(slot<3&&f===m.p?(life30().attrs.Defesa||0)*.003:0);
      if(Math.random()<chance){
        own.wait45=.6;
        if(Math.random()<.68)take45(m,f);
        else{m.owner45=null;const a=Math.random()*6.28;b.vx=Math.cos(a)*150;b.vy=Math.sin(a)*150;f.wait45=.12;}
      }else f.wait45=.75;
      return;
    }
    return;
  }
  const speed=Math.hypot(b.vx,b.vy),shot=m.shot45;
  for(const q of m.players){
    if(q.wait45>0||m.kickoff45!==null&&q.team!==m.kickoff45)continue;
    const d=gap45(q,b),keeper=q.i===0&&Math.abs(q.x-goalX45(1-q.team))<120;
    if(shot&&shot.team!==q.team){
      const wide=Math.abs((q.x-b.x)*b.vy-(q.y-b.y)*b.vx)/speed; // a que distância do corpo a bola vai passar
      if(shot.tried.has(q)||(keeper?d>42||wide>40:d>12))continue;
      shot.tried.add(q);
      // De longe o goleiro tem tempo de chegar; de perto, quase não tem. No canto a defesa é mais difícil.
      const save=keeper?limit45((m.crowd45?.42+shot.age*1.25:.52+shot.age*1.2)-Math.max(0,wide-10)*.012+.13*skill45(m,q.team)+(q===m.p?(life30().attrs.Defesa||0)*.004+benefit30('defesa')*.01:0),.12,.97):.3;
      if(Math.random()>=save)continue;
      if(keeper){
        m.onTarget45[shot.team]++;if(m.sourceLive30)m.sourceLive30.onTarget[shot.team]++;
        note45(m,'Defesa de '+q.name+' no chute de '+shot.q.name+'.','',shot.q,'save');
        if(Math.random()<limit45(.5+shot.age*.75,.5,.9)){take45(m,q);return;}
      }else if(Math.random()<.5){take45(m,q);return;} // zagueiro bloqueia e fica com a bola
      const a=(Math.random()<.5?-1:1)*(.6+Math.random()*.8),dir=way45(q.team);
      b.vx=dir*Math.cos(a)*speed*.45;b.vy=Math.sin(a)*speed*.6;m.shot45=null;q.wait45=.25;return;
    }
    if(shot&&speed>230||d>(keeper?21:16))continue; // companheiro não corta o chute do próprio time
    if(m.pass45&&m.pass45.team!==q.team&&speed>190){
      if(m.lost45===m.pass45&&q.miss45===m.pass45)continue;
      if(Math.random()>.42+.14*skill45(m,q.team)){q.miss45=m.pass45;m.lost45=m.pass45;q.wait45=.3;continue;}
    }
    m.pass45=null;take45(m,q);return;
  }
}
function goal45(m,side){
  // Desvio na defesa conta para quem finalizou por último.
  const scorer=m.lastTouch?.team===side?m.lastTouch:m.by45[side]||m.players.find(q=>q.team===side&&q.i===5);
  const helper=scorer===m.lastTouch&&m.previous?.team===side&&m.previous!==scorer?m.previous:null;
  if(side)m.b++;else m.a++;
  if(m.p&&scorer===m.p)m.g++;else if(m.p&&helper===m.p)m.ass++;
  m.onTarget45[side]++;
  const live=m.sourceLive30,event={kind:'goal',side,id:scorer.id,name:scorer.name,assist:helper?.name||null,minute:minute45(m)};
  (live?live.events44:m.events45).push(event);
  if(live)live.onTarget[side]++;
  note45(m,'Gol de '+scorer.name+' ('+(side?m.opponent22:m.team22)+').'+(helper?' Passe de '+helper.name+'.':''),'goal',scorer,'goal');
  sound06('goal');
  Object.assign(m.ball,{x:450,y:260,vx:0,vy:0});
  m.players.forEach(q=>Object.assign(q,{x:q.hx,y:q.hy,wait45:0,mx:0,my:0}));
  Object.assign(m,{owner45:null,shot45:null,pass45:null,lastTouch:null,previous:null,by45:[null,null],kickoff45:1-side,cool:.8});
}
function ball45(m,dt){
  const b=m.ball,own=m.owner45;
  if(m.shot45)m.shot45.age+=dt;
  if(own){
    m.held45+=dt;
    b.x=limit45(own.x+own.fx*13,12,888);b.y=limit45(own.y+own.fy*13,12,508);b.vx=own.mx;b.vy=own.my;
    return;
  }
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=Math.pow(.48,dt);b.vy*=Math.pow(.48,dt);
  if(b.y<10||b.y>510){b.y=limit45(b.y,10,510);b.vy*=-.65;}
  if(b.x>=10&&b.x<=890)return;
  if(Math.abs(b.y-260)<62)return goal45(m,b.x>890?0:1);
  if(m.shot45)note45(m,m.shot45.q.name+' finalizou para fora.','',m.shot45.q,'shot');
  // Saiu pela linha de fundo: tiro de meta.
  const side=b.x>890?1:0,keeper=m.players.find(q=>q.team===side&&q.i===0);
  Object.assign(keeper,{x:goalX45(1-side)+way45(side)*36,y:260,fx:way45(side),fy:0,mx:0,my:0,wait45:0});
  m.pass45=null;m.cool=.35;take45(m,keeper);
}
function end45(m){
  sound06('whistle');
  if(!m.team22)return finish(m.a,m.b,m.g,m.ass);
  s.prep22=Math.max(0,(s.prep22||0)-2);
  const {a,b,sourceLive30:live}=m,g=slot<3?m.g:0,ass=slot<3?m.ass:0,fixture=pending22();
  const tie=fixture?tieData44(fixture,[m.team22,m.opponent22]):null;
  // Empate em jogo eliminatório: a decisão por pênaltis acontece na tela da narração.
  if(tie?.decider&&a+tie.prior[0]===b+tie.prior[1]){
    if(live){live30=live;page='Ao vivo';render();}else startLive30();
    Object.assign(live30,{a,b,g,ass,minute:92,extra44:2,half:true,choice:'',paused:false});
    if(!live)Object.assign(live30,{shots:m.shots45,onTarget:m.onTarget45,lanes40:m.lanes45,events44:m.events45,log:m.log45});
    tell30(live30,'Fim do tempo normal em '+a+' × '+b+'. A vaga será decidida nos pênaltis.','change');
    paintLive30();queueLive30();
    return;
  }
  finish(a,b,g,ass,live?liveReport30(live,'Simulação interativa e 2D'):
    {mode:'Partida em 2D',shots:m.shots45,onTarget:m.onTarget45,lanes:m.lanes45,choices:0,successes:0,log:m.log45.slice(0,40),events:m.events45,shoot44:null,dismissals:[0,0],started:true,substitutions:0});
}
// No celular o campo encolhe: jogadores, bola e nomes crescem na mesma medida para continuar dando leitura.
addEventListener('resize',()=>{if(match)match.zoom45=0;});
function draw45(m){
  const c=(m.surface22||$('field')).getContext('2d'),b=m.ball;
  m.zoom45||=limit45(560/($('field22')?.clientWidth||900),1,1.8);
  const z=m.zoom45,r=12*(1+(z-1)*.5);
  for(let i=0;i<10;i++){c.fillStyle=i%2?'#287342':'#32834b';c.fillRect(i*90,0,90,520);}
  c.strokeStyle='#dcebdc';c.lineWidth=2;c.strokeRect(10,10,880,500);
  c.beginPath();c.moveTo(450,10);c.lineTo(450,510);c.stroke();
  c.beginPath();c.arc(450,260,65,0,Math.PI*2);c.stroke();
  c.strokeRect(10,145,120,230);c.strokeRect(770,145,120,230);c.strokeRect(0,198,10,124);c.strokeRect(890,198,10,124);
  c.textAlign='center';
  for(const q of m.players){
    c.fillStyle='#0005';c.beginPath();c.ellipse(q.x+3,q.y+r*.66,r+1,r*.66,0,0,7);c.fill();
    c.fillStyle=q.team?'#e15a57':m.color22||'#e8e9e6';c.beginPath();c.arc(q.x,q.y,r,0,7);c.fill();
    if(q===m.p){c.strokeStyle='#ffdc63';c.lineWidth=4;c.stroke();}
    c.fillStyle=q.team?'white':'#172720';c.font='bold '+Math.round(r*.92)+'px sans-serif';c.fillText(q.i+1,q.x,q.y+r*.34);
  }
  c.font='600 '+Math.round(12*z)+'px sans-serif';c.fillStyle='white';
  for(const q of new Set([m.owner45,m.p]))if(q)c.fillText(q.name,limit45(q.x,60*z,900-60*z),q.y>490-22*z?q.y-r-6:q.y+r+13*z);
  c.fillStyle='white';c.beginPath();c.arc(b.x,b.y,r*.5,0,7);c.fill();
}
tick06=function(now){
  const m=match;
  if(!m)return;
  if(!m.lanes45)setup45(m);
  const dt=Math.min(.04,Math.max(0,(now-m.last)/1000));
  m.last=now;m.t-=dt;m.cool-=dt;m.call45=(m.call45||0)-dt;
  if(m.sourceLive30)m.sourceLive30.minute=Math.max(m.sourceLive30.minute,Math.min(89,minute45(m)));
  if(m.t<=0)return end45(m);
  for(const q of m.players)q.wait45-=dt;
  if(m.cool<=0&&dt){
    user45(m,dt);
    moveTeam45(m,0,dt);moveTeam45(m,1,dt);
    contest45(m);
  }
  ball45(m,dt);
  if(match!==m)return;
  draw45(m);
  const line=(m.team22||s.club)+' '+m.a+' × '+m.b+' '+(m.opponent22||opponent())+' · '+minute45(m)+'′';
  if(m.line45!==line)$('score').textContent=m.line45=line;
  if(!m.phaser22)raf=requestAnimationFrame(tick06);
};
