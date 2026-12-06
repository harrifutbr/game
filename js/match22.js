// Reutiliza física, passe, chute, áudio e desenho do motor Canvas original.
const tickOriginal22=tick06;
tick06=function(now){
  if(!match)return;
  if(match.paused){match.last=now;if(!match.phaser22)raf=requestAnimationFrame(tick06);return;}
  tickOriginal22(now);
};
const shapes22={
  '4-3-3':[[65,260],[215,120],[215,400],[325,165],[325,355],[413,235],[390,330]],
  '4-4-2':[[65,260],[185,150],[185,370],[310,125],[310,395],[405,215],[405,305]],
  '3-5-2':[[65,260],[195,260],[260,102],[260,418],[330,260],[415,185],[415,335]],
  '4-2-3-1':[[65,260],[185,155],[185,365],[305,155],[305,365],[365,260],[430,260]]
};
function switch22(){
  if(!match||slot<3||slot>=6)return;
  const {ball,p,players}=match;
  match.p=players.filter(q=>q.team===0&&q!==p).sort((a,b)=>Math.hypot(a.x-ball.x,a.y-ball.y)-Math.hypot(b.x-ball.x,b.y-ball.y))[0];
}
function pause22(){
  if(!match)return;
  match.paused=!match.paused;
  keys={};
  $('pause22').textContent=match.paused?'Retomar':'Pausar';
}
addEventListener('keydown',e=>{
  if(!match||e.repeat)return;
  if(e.key.toLowerCase()==='q')switch22();
  if(e.key==='Escape')pause22();
});
addEventListener('blur',()=>{keys={};if(match&&!match.paused)pause22();});
function direction22(n,k){
  return `<button aria-label="${k.replace('Arrow','')}" onpointerdown="keys['${k}']=true;this.setPointerCapture(event.pointerId)" onlostpointercapture="keys['${k}']=false" onpointerup="keys['${k}']=false" onpointercancel="keys['${k}']=false">${n}</button>`;
}
const originalKick22=kick06;
kick06=function(pass){if(match&&!match.paused&&slot<6)originalKick22(pass);};
start=function(fromLive=null){
  clearTimeout(clock30);live30=null;
  const fixture=pending22();
  if(!fixture)return msg('Avance até a data da partida.');
  const team=activeSide22(fixture), opponent=fixture.pair.find(n=>n!==team);
  $('app').innerHTML=`<section class="game22 panel">
    <span class="eyebrow">${esc(fixture.def.name)}</span><p class="fixture-stage42">${esc(phase42(fixture))}</p>${aggregate42(fixture,fixture.pair)?'<p class="aggregate42">'+esc(aggregate42(fixture,fixture.pair))+'</p>':''}<div id="score" class="scoreboard"></div>
    <div id="field22" aria-label="Campo de futebol em 2D"></div>
    ${slot<6?`<div class="controls"><div class="direction">${[['↑','ArrowUp'],['←','ArrowLeft'],['↓','ArrowDown'],['→','ArrowRight']].map(([n,k])=>direction22(n,k)).join('')}</div><div class="actions">${action22('A · Chutar','kick06(false)','primary')}${action22('B · Passar','kick06(true)')}${slot>=3?action22('Trocar atleta','switch22()'):''}</div></div>`:''}
    <p id="matchEvent">Apito inicial.</p><div class="actions"><button id="pause22" onclick="pause22()">Pausar</button>${fromLive?action22('Voltar à narração','returnLive30()'):action22('Sair da partida',"go22('Partida')")}</div>
    </section>`;
  keys={};
  match={a:0,b:0,g:0,ass:0,t:90,last:performance.now(),cool:0,ball:{x:450,y:260,vx:0,vy:0},
    players:[],lastTouch:null,previous:null,opponent22:opponent,team22:team,watch:slot>=6,paused:false,
    homeSpeed22:1+Math.max(-.2,Math.min(.26,strength22()/100)),color22:s.founded?.color&&/^#[a-f\d]{6}$/i.test(s.founded.color)?s.founded.color:'#e8e9e6'};
  const full=localStorage.getItem('hf30-field')==='11';
  const tactic=slot>=6?directorPlan40():s;
  const shape=full?shapeFull30(tactic.formation):shapes22[tactic.formation]||shapes22['4-3-3'];
  const styleShift=({Ofensivo:24,Defensivo:-33,'Posse de bola':8})[tactic.style]||0;
  for(let side=0;side<2;side++){
    const setup=side?(full?shapeFull30('4-4-2'):shapes22['4-4-2']):shape;
    setup.forEach(([x,y],i)=>{
      const hx=side?900-x:x+(i?styleShift:0);
      match.players.push({team:side,i,x:hx,y,hx,hy:y});
    });
  }
  if(!match.watch){
    const index=full?(slot>=3?10:({Goleiro:0,Defensor:2,Meia:6,Atacante:10})[s.pos]??10):(slot>=3?5:({Goleiro:0,Defensor:2,Meia:4,Atacante:5})[s.pos]??5);
    match.p=match.players[index];
    if(index>=(full?9:5))match.p.x=430;
  }
  if(fromLive){
    match.sourceLive30=fromLive;
    Object.assign(match,{a:fromLive.a,b:fromLive.b,g:fromLive.g,ass:fromLive.ass,t:Math.max(1,90-fromLive.minute)});
  }
  sound06('whistle');
  bootField22(match);
};
function returnLive30(){
  if(!match?.sourceLive30)return;
  const {sourceLive30:m,a,b,g,ass,t}=match;
  Object.assign(m,{a,b,g,ass,minute:Math.min(89,Math.floor(90-t)),choice:'',paused:true});
  tell30(m,'A transmissão volta à narração após o trecho em 2D.','change');
  live30=m;page='Ao vivo';render();
}
function shapeFull30(formation){
  const counts=(formations22.includes(formation)?formation:'4-3-3').split('-').map(Number);
  return [[65,260],...counts.flatMap((n,i)=>Array.from({length:n},(_,j)=>
    [185+i*228/(counts.length-1),275+(j-(n-1)/2)*(n===1?0:330/n)]))];
}
function bootField22(session){
  const host=$('field22');
  if(!window.Phaser){
    const canvas=document.createElement('canvas');
    canvas.id='field';canvas.width=900;canvas.height=520;host.append(canvas);
    raf=requestAnimationFrame(tick06);
    return;
  }
  session.phaser22=new Phaser.Game({
    type:Phaser.CANVAS,width:900,height:520,parent:host,banner:false,
    audio:{noAudio:true},input:{keyboard:false,mouse:false,touch:false},
    scene:{
      create(){
        if(match!==session)return;
        const surface=this.textures.createCanvas('football-pitch',900,520);
        session.surface22=surface.canvas;
        this.add.image(0,0,'football-pitch').setOrigin(0);
        this.game.canvas.setAttribute('aria-label','Campo de futebol em 2D');
      },
      update(){if(match===session&&session.surface22)tick06(performance.now());}
    }
  });
}
if('serviceWorker' in navigator && ['https:','http:'].includes(location.protocol)){
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
render();
