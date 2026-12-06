const goods30=[
 ['cleats','Equipamento','Chuteiras de treino',380,'finalização',2,'🥾'],['boots','Equipamento','Chuteiras de jogo',1350,'finalização',5,'👟'],
 ['gloves','Equipamento','Luvas profissionais',690,'defesa',4,'🧤'],['kit','Equipamento','Kit de recuperação',980,'recuperação',3,'🎒'],
 ['coat','Moda','Jaqueta do atleta',330,'imagem',1,'🧥'],['watch','Moda','Relógio esportivo',920,'imagem',2,'⌚'],
 ['phone','Tecnologia','Celular Pro',1450,'imagem',3,'📱'],['console','Tecnologia','Console',2300,'conforto',2,'🎮'],
 ['bed','Móveis','Cama ortopédica',820,'recuperação',5,'🛏️'],['sofa','Móveis','Sofá modular',1550,'conforto',3,'🛋️'],
 ['desk','Móveis','Escrivaninha',440,'conforto',1,'🪑'],['tv','Tecnologia','TV 4K',1800,'conforto',2,'📺'],
 ['bike','Garagem','Bicicleta urbana',820,'',0,'🚲'],['scooter','Garagem','Scooter',5600,'',0,'🛵'],
 ['car','Garagem','Carro compacto',22000,'imagem',2,'🚗'],['sport','Garagem','Carro esportivo',95000,'imagem',7,'🏎️'],
 ['flat','Imóveis','Apartamento',55000,'recuperação',3,'🏢'],['house','Imóveis','Casa com jardim',135000,'recuperação',5,'🏡']
].map(([id,category,name,price,stat,value,icon])=>({id,category,name,price,stat,value,icon}));
const good30=id=>goods30.find(p=>p.id===id);
function life30(){
  return s.life30??={ledger:[],owned:[],equipped:{},tickets:[],inbox:[],relations:{},used:{},contract:null,updates:[],album:[],focus:'Finalização',attrs:{}};
}
function ledger30(amount,label){
  if(!Number.isFinite(amount))return;
  s.cash=Math.round((s.cash+amount)*100)/100;
  const life=life30();
  life.ledger.push({day:s.day,amount,label,balance:s.cash});
  if(life.ledger.length>300)life.ledger.shift();
}
function benefit30(type){
  const l=life30();
  return goods30.filter(p=>p.stat===type&&l.equipped[p.category]===p.id).reduce((n,p)=>n+p.value,0);
}
function buyGood30(id){
  const l=life30(), p=good30(id);
  if(!p||slot>=3||l.owned.includes(id))return;
  if(s.cash<p.price)return msg('Saldo insuficiente.');
  if(!confirm('Comprar '+p.name+' por '+money(p.price)+'?'))return;
  ledger30(-p.price,'Compra · '+p.name);
  l.owned.push(id);
  msg(p.name+' agora está na sua coleção.');
}
function equip30(id){
  const p=good30(id),l=life30();
  if(!p||!l.owned.includes(id))return;
  if(l.equipped[p.category]===id){delete l.equipped[p.category];return msg(p.name+' guardado.');}
  l.equipped[p.category]=id;
  msg(p.name+' equipado'+(p.stat?' · '+p.stat+' +'+p.value:'')+'.');
}
function resale30(id){
  const p=good30(id),l=life30();
  if(!p||!l.owned.includes(id))return;
  const price=Math.floor(p.price*.65);
  if(!confirm('Revender '+p.name+' por '+money(price)+'?'))return;
  l.owned=l.owned.filter(n=>n!==id);
  if(l.equipped[p.category]===id)delete l.equipped[p.category];
  ledger30(price,'Revenda · '+p.name);msg('Venda registrada na Carteira.');
}
function mail30(from,message,kind=''){
  const l=life30();l.inbox.push({day:s.day,from,message,kind,read:false});
  if(l.inbox.length>100)l.inbox.shift();
}
function socialAction30(action){
  const l=life30();
  if(l.used[action]===s.day)return msg('Essa conversa já aconteceu hoje.');
  l.used[action]=s.day;
  if(action==='apoio'){
    const n=l.relations.elenco||0;
    l.relations.elenco=Math.min(100,n+6);s.friends=l.relations.elenco;
    mail30('Capitão','Valeu por falar comigo. Vamos procurar mais passes um para o outro no próximo jogo.');
    return msg('Entrosamento +'+(l.relations.elenco-n)+'. O capitão respondeu em Mensagens.');
  }
  const n=s.rival||0;
  s.rival=Math.min(100,n+8);
  mail30('Rival','Vi sua resposta. A gente se encontra em campo.');
  msg('Rivalidade +'+(s.rival-n)+'. Resposta recebida em Mensagens.');
}
function train30(){
  const l=life30(), focus=l.focus;
  if(l.used.training===s.day)return msg('Treino de hoje já concluído.');
  if(s.energy<15)return msg('Você precisa descansar antes do treino.');
  l.used.training=s.day;s.energy-=15;
  l.attrs[focus]=Math.min(30,(l.attrs[focus]||0)+2);
  if(totals06().games>0&&s.day%2===0)s.overall=Math.min(99,s.overall+1);
  msg(focus+' · evolução '+l.attrs[focus]+'/30. Energia '+s.energy+'%.');
}
train=train30;
rest=function(){
  const l=life30();
  if(l.used.rest===s.day)return msg('Descanso de hoje já realizado.');
  l.used.rest=s.day;
  const before=s.energy;s.energy=Math.min(100,s.energy+24+benefit30('recuperação'));
  msg('Descanso concluído · energia +'+(s.energy-before)+'%.');
};
function moneyDay30(){
  if(s.day%30)return;
  if(slot<3){
    ledger30(s.salary,'Salário · '+s.club);
    ledger30(-650,'Despesas básicas');
    const familyAmount=familyCost();
    if(familyAmount)ledger30(-familyAmount,'Despesas familiares');
    const car=good30(life30().equipped.Garagem);
    if(car&&car.price>5000)ledger30(-Math.round(car.price*.012),'Manutenção · '+car.name);
    const contract=life30().contract;
    if(contract?.sponsor){ledger30(contract.sponsor,'Patrocínio · HF Sports');}
    mail30('Carteira','Você recebeu '+money(s.salary)+'. Consulte o extrato para ver despesas e bônus.');
  }else{
    s.cash+=s.salary-650-familyCost();
    const fee=board30().sponsor;if(fee)budgetChange22(fee,'Patrocínio mensal do clube');
  }
  s.news.push('Salário creditado e despesas do mês pagas.');
}
function contract30(kind){
  if(slot>=3||!s.offer)return;
  const next={...s.offer};
  const base=next.salary;
  if(kind==='bonus')next.salary=Math.round(base*.87);
  if(!window22())return msg('A janela está fechada.');
  s.offer=next;
  life30().contract={club:next.club,mode:kind,appearance:kind==='bonus'?Math.round(base*.24):0,day:s.day,sponsor:life30().contract?.sponsor||0};
  accept();
}
function sponsor30(){
  if(slot>=3||totals06().games<5||(s.followers||100)<150)return;
  const l=life30();
  l.contract??={club:s.club,appearance:0};
  if(l.contract.sponsor)return;
  l.contract.sponsor=430+benefit30('imagem')*40;
  mail30('Empresário','Patrocínio mensal assinado com a HF Sports. O pagamento cai no próximo salário.');
  msg('Patrocínio assinado.');
}
function resultLife30(item,a,b,g,ass,report){
  const d=life30();
  boardResult30(a,b);
  const pay=(a>b?200:0)+(report?.started===false?0:(d.contract?.appearance||0));
  if(pay&&slot<3)ledger30(pay,'Bônus de partida · '+item.def.name);
  if(slot<3){
    const delta=4+g*8+ass*6+(a>b?5:0)+benefit30('imagem');
    s.followers=(s.followers||100)+delta;
    const person=a>b?'Capitão':a<b?'Treinador':'Empresário';
    const text=a>b?'Boa vitória. Nossa atuação de hoje vai repercutir.':a<b?'Vamos rever os lances e preparar a próxima rodada.':'Ponto somado. Agora é recuperar para o próximo jogo.';
    mail30(person,text);
  }
  const rival=item.pair.find(n=>n!==activeSide22(item));
  const recap={day:s.day,club:activeSide22(item),rival,competition:item.def.name,stage42:phase42(item),a,b,g,ass,report:report||null};
  d.last=recap;
  (d.recent40??=[]).push(recap);if(d.recent40.length>10)d.recent40.shift();
  if(g>0||a>b||item.c?.champion){d.album.push({...recap,report:null});if(d.album.length>40)d.album.shift();}
}
function recordSeason30(d){
  const l=life30();
  l.updates.push({year:d.year,club:s.club,games:s.played,goals:s.goals,balance:s.cash,titles:d.history.filter(h=>h.year===d.year&&h.winner===s.club).map(h=>h.id)});
  if(l.updates.length>15)l.updates.shift();
  if(slot<3)mail30('HF News','Retrospectiva de '+d.year+' disponível no Álbum.');
}
const odds30={home:2.15,draw:3.1,away:2.45,over:1.85,under:1.95,exact:7.5};
const markets30={home:'Vitória mandante',draw:'Empate',away:'Vitória visitante',over:'Mais de 2,5 gols',under:'Menos de 2,5 gols',exact:'Placar exato'};
function betGames30(){
  const d=state22();
  const primary=leagueDefs22.filter(l=>l.level===0&&!Object.hasOwn(regions,l.region));
  const choices=[...primary.filter(l=>l.region==='BR'),...primary.filter(l=>l.region!=='BR')].slice(0,12);
  return choices.flatMap(def=>{
    const item=regular22(def,d)[d.results[def.id]?.length||0];
    if(!item||item.day<=s.day||item.day>s.day+42)return [];
    return item.pairs.map((pair,i)=>({id:[d.year,def.id,item.round,i].join('|'),item,pair})).filter(x=>!x.pair.includes(s.club)).slice(0,2);
  }).sort((a,b)=>a.item.day-b.item.day).slice(0,18);
}
function bet30(e){
  e.preventDefault();
  const l=life30(), fields=Object.fromEntries(new FormData(e.target));
  const game=betGames30().find(q=>q.id===fields.game);
  const amount=Number(fields.amount),market=fields.market;
  const exact=typeof fields.exact==='string'?fields.exact.trim():'';
  if(slot>=3||!game||!Object.hasOwn(odds30,market)||!Number.isInteger(amount)||amount<1||amount>s.cash||market==='exact'&&!/^\d-\d$/.test(exact))return msg('Confira o jogo, o palpite e o saldo disponível.');
  if(l.tickets.filter(t=>t.status==='Pendente').length>=24)return msg('Você atingiu 24 bilhetes pendentes.');
  if(!confirm('Confirmar aposta fictícia de '+money(amount)+'?'))return;
  ledger30(-amount,'HF Bet · aposta');
  l.tickets.push({id:game.id,pair:game.pair,market,amount,exact,odd:odds30[market],status:'Pendente'});
  if(l.tickets.length>140)l.tickets.splice(l.tickets.findIndex(t=>t.status!=='Pendente'),1);
  msg('Bilhete confirmado. O resultado será apurado pelo calendário.');
}
function settle30(d,item,result){
  const tickets=s.life30?.tickets;
  if(!tickets?.some(t=>t.status==='Pendente'))return;
  result.forEach(([x,y],i)=>{
    const id=[d.year,item.def.id,item.round,i].join('|');
    for(const t of tickets.filter(t=>t.id===id&&t.status==='Pendente')){
      const hit={home:x>y,draw:x===y,away:x<y,over:x+y>2,under:x+y<3,exact:x+'-'+y===t.exact}[t.market];
      t.score=x+' × '+y;t.status=hit?'Ganho':'Perdido';
      t.payout=hit?Math.round(t.amount*t.odd*100)/100:0;
      if(hit)ledger30(t.payout,'HF Bet · prêmio');
      mail30('HF Bet',t.pair.join(' × ')+' · '+t.score+' · bilhete '+t.status.toLowerCase()+'.');
    }
  });
}
const baseCheat30=cheat;
cheat=function(){
  const code=$('code').value.trim().toUpperCase();
  const amounts={MONEY100K:100000,MONEY1M:1000000,MONEY10M:10000000,CLUB100K:100000,CLUB1M:1000000,CLUB10M:10000000};
  if(Object.hasOwn(amounts,code)){
    if(slot>=3)budgetChange22(amounts[code],'Código · '+code);
    else ledger30(amounts[code],'Código · '+code);
    return msg((slot>=3?'Orçamento do clube':'Saldo pessoal')+' atualizado.');
  }
  if(code==='RESETMONEY'){
    if(slot>=3)budgetChange22(-(s.budget??100000),'Código · '+code);
    else ledger30(-s.cash,'Código · '+code);
    return msg('Saldo zerado.');
  }
  if(code==='GODMODE'&&slot>=3){
    budgetChange22(1e12-(s.budget??100000),'Código · '+code);s.max99=true;s.noAge=true;s.prep22=12;
    return msg('GODMODE ativado no clube.');
  }
  if(code==='TEAMREADY'&&slot>=3){s.prep22=12;s.energy=100;return msg('Equipe pronta · preparação 12/12.');}
  if(code==='CLUBMAX'&&slot>=3){
    for(const id of Object.keys(projects22))management22()[id]=5;
    return msg('Estrutura do clube no nível 5.');
  }
  if(code==='STAR100K'&&slot<3){s.followers=(s.followers||100)+100000;return msg('Seu perfil ganhou 100 mil seguidores.');}
  if(code==='GODMODE'&&slot<3){ledger30(1e12-s.cash,'Código · GODMODE');s.max99=true;s.noAge=true;return msg('GODMODE ativado.');}
  return baseCheat30();
};
adjust=function(){
  const input=$('amount');
  if(!input.value.trim())return;
  const n=Number(input.value);
  if(!Number.isFinite(n)||Math.abs(n)>1e12)return msg('Digite um valor válido.');
  if(slot>=3)budgetChange22(Math.max(-(s.budget??100000),n),'Ajuste manual');
  else ledger30(Math.max(-s.cash,n),'Ajuste manual');
  msg(slot>=3?'Orçamento do clube alterado.':'Saldo pessoal alterado.');
};

function challenge30(){
  const l=life30();
  if(l.used.challenge===s.day)return msg('O desafio de hoje já foi concluído.');
  if(s.energy<8)return msg('Descanse antes do desafio.');
  const key=['esquerda','centro','direita'][Math.floor(Math.random()*3)];
  s.challenge30={key,day:s.day};msg('Finalização rápida · mire para '+key+'.');
}

function aim30(dir){
  const c=s.challenge30,l=life30();
  if(!c||c.day!==s.day||l.used.challenge===s.day)return;
  l.used.challenge=s.day;delete s.challenge30;s.energy=Math.max(0,s.energy-8);
  if(dir!==c.key)return msg('Finalização fora do alvo. Energia −8.');
  l.attrs['Finalização']=Math.min(30,(l.attrs['Finalização']||0)+1);
  msg('Você acertou o alvo · finalização +1.');
}
function board30(){
  const m=management22(),year=state22().year;
  if(m.board?.year===year)return m.board;
  return m.board={year,played:0,points:0,target:15,nextReview:10,bonus:false,sponsor:0,youth:[]};
}
function boardResult30(a,b){
  if(slot<3)return;
  const board=board30();
  board.played++;board.points+=a>b?3:a===b?1:0;
  if(!board.bonus&&board.points>=board.target&&board.played<=board.nextReview){
    board.bonus=true;budgetChange22(8000,'Meta da diretoria · '+board.target+' pontos');
    s.reputation=Math.min(100,(s.reputation??20)+5);
    s.news.push('Meta da diretoria cumprida. Bônus de '+money(8000)+' no caixa do clube.');
  }else if(board.played===board.nextReview&&!board.bonus){
    s.reputation=Math.max(0,(s.reputation??20)-4);
    s.news.push('A diretoria revisou o desempenho após 10 jogos. Reputação −4.');
  }
}
function clubSponsor30(){
  if(slot<6)return;
  const b=board30();
  if(b.sponsor||b.played<5)return;
  b.sponsor=b.points>=8?3000:1500;
  s.news.push('Patrocínio do clube aprovado. '+money(b.sponsor)+' por mês até o fim da temporada.');
  msg('Patrocínio assinado.');
}
function promoteYouth30(){
  if(slot<3)return;
  const m=management22(),b=board30();
  if(projectLevel32('academy')<2||b.youth.length>=2||roster22(s.club).length>=40)return;
  const seed=rng22(s.club+b.year+':'+b.youth.length),p={
    id:'youth-'+b.year+'-'+b.youth.length,name:['Gabriel Avelar','Mateus Pimenta','Lucas Fontoura','Rafael Vidal'][Math.floor(seed()*4)],
    position:positions22[Math.floor(seed()*positions22.length)],age:17,overall:52+Math.floor(seed()*15),tag:'Base'
  };
  m.signings.push(p);b.youth.push(p.id);
  s.news.push(p.name+' foi promovido ao elenco profissional.');
  msg('Atleta da base promovido e disponível no elenco.');
}
function boardView30(){
  const b=board30();
  return panel22('Metas e categorias de base',`<p>Meta inicial · ${b.target} pontos nas primeiras ${b.nextReview} partidas</p><progress value="${Math.min(b.points,b.target)}" max="${b.target}" aria-label="Pontos da meta"></progress>
    <p>${b.points} pontos em ${b.played} jogos · ${b.bonus?'Bônus recebido':b.played>=b.nextReview?'Revisão concluída':'Avaliação em andamento'}</p>
    ${slot>=6?`<p>Patrocínio do clube · ${b.sponsor?money(b.sponsor)+'/mês':'Disponível após cinco jogos'}</p>${!b.sponsor&&b.played>=5?action22('Assinar patrocínio do clube','clubSponsor30()'):''}`:''}
    <p>Promoções da base · ${b.youth.length}/2 na temporada</p>${b.youth.length>=2?'<p>Limite atingido. Novas vagas na próxima temporada.</p>':projectLevel32('academy')<2?'<p>Alcance o nível 2 para liberar promoções.</p>':roster22(s.club).length>=40?'<p>Abra uma vaga no elenco para promover.</p>':action22('Promover atleta da base','promoteYouth30()')}`);
}
function scoutingView30(){
  const f=peek22();
  if(!f?.pair)return '';
  const rival=f.pair.find(n=>n!==activeSide22(f));
  const def=leagueDefs22.find(l=>(state22().teams[l.id]||l.clubs).includes(rival)&&!Object.hasOwn(regions,l.region));
  const row=def&&standings22(def).find(r=>r.name===rival);
  if(!row?.j)return '';
  return panel22('Leitura do adversário',`<p>${esc(rival)} · ${esc(def.name)}</p><p>${row.j} jogos · ${(row.gf/row.j).toFixed(1)} gols feitos e ${(row.ga/row.j).toFixed(1)} sofridos por partida.</p>`);
}
function nextRole30(role){
  if(slot>=3||!['Treinador','Diretor de Futebol'].includes(role)||(family().age<36&&state22().year<2030))return;
  const first=role==='Treinador'?3:6;
  const dest=[first,first+1,first+2].find(i=>!slots[i]);
  if(dest===undefined)return msg('Abra espaço entre as carreiras de '+role+'.');
  if(!confirm('Criar uma carreira de '+role+' a partir da sua trajetória atual?'))return;
  const previous=s;
  save();
  s=JSON.parse(JSON.stringify(previous));
  slot=dest;
  s.pos=role;s.budget=100000;s.formation='4-3-3';s.style='Equilibrado';s.offer=null;s.reputation=Math.max(20,s.reputation||20);
  s.management22=null;s.selection22=null;s.noAge=false;s.max99=false;
  s.news.push('Nova etapa da carreira · '+role+'.');
  go22('Início');save();
}
function nextRoleView30(){
  if(slot>=3)return '';
  const available=family().age>=36||state22().year>=2030;
  return panel22('Depois dos gramados',available?
    '<p>Abra uma carreira de gestão com seu clube atual, histórico e progresso de temporada.</p><div class="actions">'+action22('Virar Treinador',"nextRole30('Treinador')")+action22('Virar Diretor de Futebol',"nextRole30('Diretor de Futebol')")+'</div>':
    '<p>As carreiras de gestão ficam disponíveis a partir dos 36 anos ou da temporada de 2030.</p>');
}
