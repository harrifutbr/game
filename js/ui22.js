const flagsAssets30=new Set(["ad", "ae", "af", "ag", "ai", "al", "am", "ao", "aq", "ar", "arab", "as", "asean", "at", "au", "aw", "ax", "az", "ba", "bb", "bd", "be", "bf", "bg", "bh", "bi", "bj", "bl", "bm", "bn", "bo", "bq", "br", "br-ac", "br-al", "br-am", "br-ap", "br-ba", "br-ce", "br-df", "br-es", "br-go", "br-ma", "br-mg", "br-ms", "br-mt", "br-pa", "br-pb", "br-pe", "br-pi", "br-pr", "br-rj", "br-rn", "br-ro", "br-rr", "br-rs", "br-sc", "br-se", "br-sp", "br-to", "bs", "bt", "bv", "bw", "by", "bz", "ca", "cc", "cd", "cefta", "cf", "cg", "ch", "ci", "ck", "cl", "cm", "cn", "co", "cp", "cr", "cu", "cv", "cw", "cx", "cy", "cz", "de", "dg", "dj", "dk", "dm", "do", "dz", "eac", "ec", "ee", "eg", "eh", "er", "es", "es-ct", "es-ga", "es-pv", "et", "eu", "fi", "fj", "fk", "fm", "fo", "fr", "ga", "gb", "gb-eng", "gb-nir", "gb-sct", "gb-wls", "gd", "ge", "gf", "gg", "gh", "gi", "gl", "gm", "gn", "gp", "gq", "gr", "gs", "gt", "gu", "gw", "gy", "hk", "hm", "hn", "hr", "ht", "hu", "ic", "id", "ie", "il", "im", "in", "io", "iq", "ir", "is", "it", "je", "jm", "jo", "jp", "ke", "kg", "kh", "ki", "km", "kn", "kp", "kr", "kw", "ky", "kz", "la", "lb", "lc", "li", "lk", "lr", "ls", "lt", "lu", "lv", "ly", "ma", "mc", "md", "me", "mf", "mg", "mh", "mk", "ml", "mm", "mn", "mo", "mp", "mq", "mr", "ms", "mt", "mu", "mv", "mw", "mx", "my", "mz", "na", "nc", "ne", "nf", "ng", "ni", "nl", "no", "np", "nr", "nu", "nz", "om", "pa", "pc", "pe", "pf", "pg", "ph", "pk", "pl", "pm", "pn", "pr", "ps", "pt", "pw", "py", "qa", "re", "ro", "rs", "ru", "rw", "sa", "sb", "sc", "sd", "se", "sg", "sh", "sh-ac", "sh-hl", "sh-ta", "si", "sj", "sk", "sl", "sm", "sn", "so", "sr", "ss", "st", "sv", "sx", "sy", "sz", "tc", "td", "tf", "tg", "th", "tj", "tk", "tl", "tm", "tn", "to", "tr", "tt", "tv", "tw", "tz", "ua", "ug", "um", "un", "us", "uy", "uz", "va", "vc", "ve", "vg", "vi", "vn", "vu", "wf", "ws", "xk", "xx", "ye", "yt", "za", "zm", "zw"]);
// Interface da edição 2.2 e integração com as telas da versão original.
let homePane22='', homeRole22=-1, sub22='', focus22='', archive22=null;
const roleNames22=['Jogador','Treinador','Diretor de Futebol'];
const navGroups22=['Início','Partida','Campeonatos','Carreira','Imprensa','Elencos','Estatísticas','Ajustes'];
const descriptions22=['Entre em campo, treine e construa sua carreira.','Escale o time, defina a tática e prepare o elenco.','Cuide do orçamento, contrate e desenvolva seu clube.'];
const editorKey22='hf22-editor';
let custom22;
try{custom22=JSON.parse(localStorage.getItem(editorKey22))||[];}catch{custom22=[];}
if(!Array.isArray(custom22))custom22=[];
mode06=i=>roleNames22[Math.floor(i/3)]||roleNames22[0];
function go22(p){clearTimeout(clock30);if(p==='Classificação')return openTable40();if(p==='Vida')phoneApp30='';sub22='';focus22='';notice='';page=p;render();}
function setFocus22(id){focus22=id;render();}
function setSub22(id){sub22=id;focus22='';render();}
const crestFiles45=new Set(Object.values(CRESTS40.crests).map(String));
function clubName22(name){
  const info=clubInfo22(name);
  const initials=name.split(/[ -]+/).filter(Boolean).slice(0,3).map(w=>w[0]).join('');
  const hue=Math.floor(rng22(name)()*360);
  const region=(s?.club===name?s.founded?.region:null)||clubLeagues22.get(name)?.find(d=>Object.hasOwn(regions,d.region))?.region;
  const regional=region?'<img class="country-flag30" src="./assets/flags/br-'+region.toLowerCase()+'.svg" alt="'+esc(regions[region])+'">':'';
  const iso=(region?'BR':info[2]||country22[clubLeagues22.get(name)?.[0]?.region])?.toLowerCase();
  const image=iso&&flagsAssets30.has(iso)?'<img class="country-flag30" src="./assets/flags/'+iso+'.svg" alt="'+iso.toUpperCase()+'">':'';
  const alias=Object.keys(aliasBR22).find(n=>aliasBR22[n]===name&&Object.hasOwn(CRESTS40.crests,key22(n)));
  const linked=Object.hasOwn(LINKS45,name)?squadIds45(name)[0]||'':null;
  const crest=crestFiles45.has(linked)?linked:linked===''?null:(Object.hasOwn(CRESTS40.crests,key22(name))?CRESTS40.crests[key22(name)]:null)||CRESTS40.crests[key22(alias||'')];
  const crestFile=key22(name)==='comercialsp'?'comercial-sp.svg':crest?crest+'.png':null;
  const mark=crestFile?`<img class="club-mark crest40" src="./assets/crests/${crestFile}" alt="" loading="lazy">`:
    `<span class="club-mark original-mark40" style="--club-color:hsl(${hue} 60% 34%)">${esc(initials.toUpperCase())}</span>`;
  return `${mark}<span>${esc(name)}${image}${regional}${region?' <small class="state-flag30">'+esc(region)+'</small>':''}</span>`;
}
function section22(kicker,title,subtitle=''){
  return `<div class="page-heading"><span class="eyebrow">${esc(kicker)}</span><h1>${esc(title)}</h1>${subtitle?'<p>'+esc(subtitle)+'</p>':''}</div>`;
}
function action22(text,handler,cls='secondary'){
  return `<button class="${cls}" onclick="${handler}">${esc(text)}</button>`;
}
function panel22(title,contents){
  return `<section class="panel"><h2>${esc(title)}</h2>${contents}</section>`;
}
function grid22(cards){
  return '<div class="card-grid">'+cards.join('')+'</div>';
}
function item22(title,subtitle,fn,arg){
  return `<button class="list-card" data-value="${esc(arg)}" onclick="${fn}(this.dataset.value)"><span><strong>${esc(title)}</strong><small>${esc(subtitle)}</small></span><span aria-hidden="true">›</span></button>`;
}
function select22(values,selected,handler){
  return `<select onchange="${handler}">${values.map(([value,label])=>`<option value="${esc(value)}" ${value===selected?'selected':''}>${esc(label)}</option>`).join('')}</select>`;
}
function table22(head,rows){
  if(!rows.length)return '<p class="empty">Nenhum registro.</p>';
  return `<div class="scroll-table"><table><thead><tr>${head.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function editor22(){
  return section22('Personalização','Modo Editor','Clubes criados aqui ficam disponíveis para novas carreiras neste navegador.')+
    panel22('Adicionar clube',`<form class="fields" onsubmit="editClub22(event)"><label>Nome<input name="name" required maxlength="60"></label><label>Cidade<input name="city" maxlength="60"></label><label>Estádio<input name="stadium" maxlength="60"></label><label>Estado<select name="region">${Object.entries(regions).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label><label>Cor do clube<input name="color" type="color" value="#d8fc62"></label><button class="primary">Cadastrar clube</button></form>`)+
    panel22('Clubes cadastrados',table22(['Clube','Estado','Cidade','Estádio',''],custom22.map((c,i)=>[esc(c.name),esc(c.region),esc(c.city),esc(c.stadium),action22('Remover','removeClub22('+i+')')])));
}
function editClub22(e){
  e.preventDefault();
  const fields=Object.fromEntries(new FormData(e.target));
  fields.name=fields.name.trim();
  if(!fields.name||!Object.hasOwn(regions,fields.region)||[...playableClubs22,...custom22.map(x=>x.name),'__proto__','constructor','prototype'].some(n=>key22(n)===key22(fields.name)))return alert('Informe um nome de clube disponível.');
  custom22.push(fields);localStorage.setItem(editorKey22,JSON.stringify(custom22));render();
}
function removeClub22(i){
  if(!confirm('Retirar o clube do editor? Carreiras existentes serão preservadas.'))return;
  custom22.splice(i,1);localStorage.setItem(editorKey22,JSON.stringify(custom22));render();
}
function setHome22(p,r=-1){homePane22=p;homeRole22=r;render();}
function slots22(role=-1){
  const ids=Array.from(slots.keys()).filter(i=>role<0?slots[i]:Math.floor(i/3)===role);
  return ids.length?grid22(ids.map(i=>{
    const v=slots[i];
    return `<section class="panel slot-card"><span class="eyebrow">${mode06(i)} · Espaço ${i%3+1}</span><h2>${esc(v?.name||'Espaço disponível')}</h2>${v?'<p>'+esc(v.club)+'</p>':''}${action22(v?'Continuar':'Nova carreira','choose('+i+')','primary')}${v?action22('Excluir','removeSlot('+i+')'):''}</section>`;
  })):'<p class="empty">Você ainda não tem carreiras salvas.</p>';
}
function home22(){
  const last=Number(localStorage.getItem('hf22-last'));
  const change=action22('‹ Menu inicial',"setHome22('')");
  if(homePane22==='editor')return change+editor22();
  if(homePane22==='saves')return change+section22('Armazenamento local','Minhas carreiras')+slots22();
  if(homePane22==='slots')return change+section22('Selecione um espaço',roleNames22[homeRole22])+slots22(homeRole22);
  if(homePane22==='settings')return change+section22('Preferências','Configurações')+panel22('Som e controles',`<label class="check"><input type="checkbox" ${localStorage.hfMute==='1'?'':'checked'} onchange="localStorage.hfMute=this.checked?'0':'1'"> Ativar som das partidas</label><p>Use as setas ou WASD para mover. Espaço chuta, X passa e Q alterna jogador no controle de equipe. Os botões aparecem também na tela de jogo.</p>`)+panel22('Backup de carreira','<p>Abra uma carreira e use Ajustes para exportar ou importar o seu arquivo de progresso.</p>');
  return `<section class="cover22">
    <div class="cover-body"><span class="eyebrow">Harri Fut 4.4</span><h1>O futebol<br>é seu<span>.</span></h1><p>Jogador, Treinador e Diretor de Futebol</p><div class="actions">${action22('Nova carreira',"document.getElementById('roles22').scrollIntoView({behavior:'smooth'})",'primary')}${slots[last]?action22('Continuar','choose('+last+')'):''}</div></div>
    </section><section id="roles22" class="home-section">${section22('Carreira','Escolha como jogar')}
    <div class="role-grid">${roleNames22.map((r,i)=>`<button class="role-card role-${i}" onclick="setHome22('slots',${i})"><span class="role-number" aria-hidden="true">${['10','4-3-3','HF'][i]}</span><strong>${r}</strong><small>${descriptions22[i]}</small><span class="role-link">Abrir carreira ›</span></button>`).join('')}</div>
    <div class="actions menu-actions">${action22('Minhas carreiras ('+slots.filter(Boolean).length+')',"setHome22('saves')")}${action22('Modo Editor',"setHome22('editor')")}${action22('Configurações',"setHome22('settings')")}</div>
    </section>`;
}
clubCards20=function(q){
  const names=unique22(playableClubs22.concat(custom22.map(c=>c.name)));
  const filter=key22(q);
  const matches=names.filter(n=>key22(n).includes(filter)).slice(0,72);
  $('clubcards20').innerHTML=matches.map(n=>`<button class="club20 ${draft20.club===n?'selected20':''}" data-club="${esc(n)}" onclick="draft20.club=this.dataset.club;$('selected20').textContent=draft20.club;document.querySelectorAll('.club20').forEach(b=>b.classList.toggle('selected20',b===this))">${clubName22(n)}</button>`).join('')||'<p>Nenhum clube encontrado.</p>';
};
create20=function(){
  const d=draft20,club=(d.kind==='found'?d.clubName:d.club).trim();
  if(!d.name.trim()||!key22(club))return alert('Preencha o nome e escolha um clube.');
  const custom=custom22.find(c=>c.name===club);
  if(d.kind==='found'&&[...playableClubs22,...custom22.map(x=>x.name),'__proto__','constructor','prototype'].some(n=>key22(n)===key22(club)))return alert('Escolha um nome disponível para o clube.');
  s={name:d.name.trim(),club,pos:slot<3?d.pos:mode06(slot),nation:d.nation,
    age:Math.max(slot<3?16:18,Math.min(75,Math.trunc(d.age)||18)),formation:d.formation,style:d.style,
    comp:'BR',div:1,day:0,season:1,cash:5000,salary:2500,overall:60,energy:100,played:0,goals:0,points:0,gf:0,ga:0,
    inventory:[],news:['Início de carreira · '+club],posts:[],rival:0,friends:0,mode:'Completo',table:[],history:[],offer:null,budget:100000};
  if(d.kind==='found'||custom)s.founded={city:(custom?.city||d.city).slice(0,60),stadium:(custom?.stadium||d.stadium||'Estádio Municipal').slice(0,60),color:custom?.color||d.color,region:custom?.region||d.region};
  family().age=s.age;
  homePane22='';go22('Início');save();
};
const chooseOriginal22=choose;
choose=function(i){
  if(!Number.isInteger(i)||i<0||i>8)return;
  sub22='';focus22='';notice='';rosterPick22='';
  if(slots[i])localStorage.setItem('hf22-last',String(i));
  chooseOriginal22(i);
};
function localView22(){
  if(!s)return;
  for(const [object,key,limit] of [[s,'news',180],[s,'posts',120],[totals06(),'matches',300],[family(),'events',100],[s.management22||{},'transactions',100]]){
    if(object[key]?.length>limit)object[key]=object[key].slice(-limit);
  }
}
save=function(){
  if(!s)return;
  localView22();
  if(s.max99){s.overall=99;s.energy=100;s.health=100;s.potential=99;s.attrs=Object.fromEntries(attributeNames.map(x=>[x,99]));}
  slots[slot]=s;
  try{localStorage.setItem('hfbSlots',JSON.stringify(slots));localStorage.setItem('hf22-last',String(slot));}
  catch{notice='Armazenamento indisponível. Exporte sua carreira em Ajustes.';}
};
const legacyRemove22=removeSlot;
removeSlot=function(i){try{legacyRemove22(i);}catch{alert('Não foi possível atualizar as carreiras locais.');}};
function toHome22(){clearTimeout(clock30);live30=null;save();homePane22='';s=null;render();}
function renderNav22(){
  const pages=navGroups22.slice();
  pages.splice(2,0,'Classificação','Calendário');pages.push('Pesquisar');
  pages.splice(4,0,...(slot>=3?['Gestão']:['Vida']));
  if(slot>=3)pages.splice(5,0,'Mercado');
  $('nav').innerHTML=pages.map(n=>`<button data-page="${n}" ${page===n?'aria-current="page"':''} onclick="go22(this.dataset.page)">${n==='Vida'?'Celular':n}</button>`).join('');
}
function badge22(team){
  return `<div class="team-badge">${clubName22(team)}</div>`;
}
function fixtureBox22(inDay=false){
  const due=pending22(), f=due||peek22();
  if(!f)return panel22('Agenda','<p>Próximos confrontos serão definidos no calendário.</p>'+action22('Avançar para próxima partida',"advance('match')",'primary'));
  const team=activeSide22(f)||s.club;
  const rival=f.pair?.find(n=>n!==team)||'A definir';
  const home=f.pair?.[1]===team?rival:team, away=home===team?rival:team;
  const force45=f.pair?'<p class="fixture-stage42">Força dos onze em campo: '+[home,away].map(n=>Math.round(level45(eleven45(n)))).join(' × ')+'</p>':'';
  return `<section class="fixture-card"><div class="fixture-meta"><span class="eyebrow">${esc(f.def.name)}</span><span>${dateLabel22(f.day)}${due?' · Disponível':''}</span></div><p class="fixture-stage42">${esc(phase42(f))}</p><div class="versus">${badge22(home)}<b>×</b>${badge22(away)}</div>${force45}${aggregate42(f,[home,away])?'<p class="aggregate42">'+esc(aggregate42(f,[home,away]))+'</p>':''}<div class="actions">${due?(inDay&&slot<6?action22(slot<3?'Jogar em 2D':'Comandar em 2D','start()','primary'):inDay?action22('Assistir em 2D','start()','primary'):action22('Abrir partida',"go22('Partida')",'primary'))+(inDay?action22('Simulação interativa','startLive30()','primary'):'')+action22('Resultado imediato','simulate06()'):action22('Avançar até o jogo',"advance('match')",'primary')}</div></section>`;
}
function agendaView22(){
  const d=state22();
  const coming = leagueDefs22.flatMap(def=>
    regular22(def,d).slice(d.results[def.id]?.length||0).filter(item=>ownIndex22(item)>=0));
  const cupDates=cupDefs22.flatMap(def=>{
    const next=roundCup22(def,d);
    return next&&ownIndex22(next)>=0?[next]:[];
  });
  const rows=coming.concat(cupDates).sort((a,b)=>a.day-b.day).slice(0,8);
  let last=Math.max(s.day-1,d.lastPlayed??-2);
  return panel22('Próximos jogos confirmados',table22(['Data prevista','Competição','Mandante','Visitante'],rows.map(item=>{
    const [a,b]=item.pairs[ownIndex22(item)];
    last=Math.max(last+1,item.day);
    return [dateLabel22(last),esc(item.def.name)+'<small class="stage42">'+esc(phase42(item))+'</small>',esc(a),esc(b)];
  })));
}
function notices22(){
  const notes=[];
  if(pending22())notes.push('Partida pendente. Jogue ou simule para avançar.');
  if(s.offer)notes.push('Proposta de '+s.offer.club+' disponível em Carreira.');
  if(slot>=3){
    const pending=management22().requests.filter(x=>x.pending);
    notes.push(...pending.map(x=>'Em análise · '+projects22[x.id].label));
    if(window22())notes.push('Janela de transferências aberta.');
  }
  notes.push(...s.news.slice(-7).reverse());
  return notes.map((n,i)=>`<div class="notice-row"><span aria-hidden="true">${i?'':'●'}</span>${esc(n)}</div>`).join('');
}
function dashboard22(){
  const stats=totals06();
  return `<div class="dashboard-lead"><div>${section22(mode06(slot)+' · '+date(),s.name)}<div class="identity-club">${clubName22(s.club)}</div></div><div class="quick-stats"><div><small>${slot<3?'Overall':'Orçamento'}</small><strong>${slot<3?s.overall:money(s.budget??100000)}</strong></div><div><small>Partidas</small><strong>${stats.games}</strong></div><div><small>${slot<3?'Energia':'Reputação'}</small><strong>${slot<3?s.energy+'%':s.reputation??20}</strong></div></div></div>
    <div class="dash-layout"><div>${fixtureBox22()}${paulRoute41()}${panel22('Próximos jogos',fixtureTable40(fixtures40().future.slice(0,5))+action22('Calendário completo',"go22('Calendário')"))}${slot>=3&&slot<6?'<div class="actions">'+action22('Editar escalação',"go22('Escalação')",'primary')+'</div>':''}${panel22('Calendário',`<div class="actions">${action22('+1 dia','advance(1)')}${action22('+1 semana','advance(7)')}${action22('Próximo mês',"advance('month')")}${action22('Próxima partida',"advance('match')")}</div>`)}${slot<3?panel22('Preparação',`<div class="actions">${select22(['Finalização','Passe','Defesa','Resistência'].map(f=>[f,f]),life30().focus,'life30().focus=this.value;save()')}${action22('Treinar','train()')}${action22('Descansar','rest()')}${s.challenge30?.day===s.day?['esquerda','centro','direita'].map(n=>action22(n,"aim30('"+n+"')")).join(''):action22('Desafio rápido','challenge30()')}</div>`):''}</div><aside>${panel22('Notificações e pendências',notices22())}</aside></div>`;
}
function historyRows22(id){
  return state22().history.filter(r=>r.id===id).slice().reverse().map(r=>[r.year,esc(r.winner)]);
}
function leaguesView22(){
  const d=state22();
  const categories=['Estaduais','Ligas nacionais','Copas estaduais','Copas nacionais','Copas regionais','Continentais','Mundiais','Seleções','Arquivo histórico','Catálogo de ligas'];
  const heading=section22('Temporada '+d.year,'Competições');
  const back=action22('‹ Voltar',"setSub22('')");
  if(!sub22)return heading+competitionHome31(categories);
  if(sub22==='Arquivo histórico')return back+heading+archiveView22();
  if(sub22==='Catálogo de ligas'){
    const entries=Object.entries(HF_DATA.registry).sort(([a],[b])=>a.localeCompare(b));
    return back+heading+panel22('Referência OpenFootball',select22([['','Selecione um país ou região'],...entries.map(([n])=>[n,n])],focus22,'setFocus22(this.value)')+
      table22(['Código','Competição'],Object.entries(HF_DATA.registry[focus22]||{}).map(([a,b])=>[esc(a),esc(b)])));
  }
  const leagues=leagueDefs22.filter(l=>sub22==='Estaduais'?Object.hasOwn(regions,l.region):sub22==='Ligas nacionais'&&!Object.hasOwn(regions,l.region));
  const cups=cupDefs22.filter(c=>c.category===sub22);
  if(!focus22)return back+heading+grid22(leagues.map(d=>item22(d.name,(regions[d.region]||d.region)+' · '+(d.yearRef?'Referência '+d.yearRef:'Simulação'),'setFocus22',d.id))
    .concat(cups.map(c=>item22(c.name,c.category,'setFocus22',c.id))));
  const l=leagues.find(x=>x.id===focus22);
  if(l){
    const dates=regular22(l,d);
    const current=d.results[l.id]?.length||0;
    const sequence=dates.slice(Math.max(0,current-2),current+5);
    return back+section22(sub22,l.name,(l.yearRef?'Base de participantes '+l.yearRef+' · ':'')+current+' / '+dates.length+' rodadas')+
      favoriteButton40(l.id)+standingsTable40(l,d)+leadersPanel40(l,d)+
      panel22('Rodadas',sequence.map(item=>`<details ${item.round===current?'open':''}><summary>Rodada ${item.round+1} · ${dateLabel22(d.rescheduled?.[l.id+':'+item.round]??item.day)}</summary>${table22(['Mandante','Placar','Visitante'],item.pairs.map(([a,b],i)=>[esc(a),d.results[l.id]?.[item.round]?.[i]?.join(' × ')||'×',esc(b)]))}</details>`).join(''))+
      panel22('Campeões',table22(['Ano','Campeão'],historyRows22(l.id)));
  }
  const def=cups.find(x=>x.id===focus22);
  if(!def)return back+heading;
  const cup=cupAt22(def,d),pool=cup?.seed||((def.every>1&&(d.year-2029)%def.every!==0)?[]:def.pool(d));
  return back+section22(def.category,def.name,(def.id==='state:SP'&&(!cup||cup.profile43)?'Grupos, play-in e mata-mata de ida e volta':def.id==='state:RJ'&&(!cup||cup.profile43)?'Mata-mata de ida e volta':def.groups?'Grupos e mata-mata':def.legs===2?'Mata-mata de ida e volta':'Mata-mata em jogo único')+' · simulação')+
    favoriteButton40(def.id)+(def.id==='state:SP'?paulPanel40():def.id==='state:RJ'?rioPanel43():'')+leadersPanel40(def,d)+
    panel22(cup?.champion?'Campeão':def.id==='state:SP'&&!cup?'Projeção de participantes':'Participantes',cup?.champion?esc(cup.champion):pool.length?pool.map(esc).join(' · '):'Sem participantes definidos nesta temporada.')+
    (cup?.groups?.length?panel22('Classificação dos grupos',grid22(cupTables22(cup).map((rows,i)=>`<div><h3>Grupo ${String.fromCharCode(65+i)}</h3>${table22(['Equipe','J','SG','Pts'],rows.map(r=>[esc(r.name),r.j,r.gf-r.ga,r.p]))}</div>`))):'')+
    panel22('Fases',cup?.rounds.length?cup.rounds.map((r,i)=>`<details ${i===cup.rounds.length-1?'open':''}><summary>${esc(phase42({...r,def,c:cup,round:i},d))} · ${dateLabel22(r.day)}</summary>${table22(['Mandante','Placar','Visitante','Classificado'],r.pairs.map(([a,b],j)=>[esc(a),r.result[j].join(' × '),esc(b),esc(r.winners[j]||'—')]))}</details>`).join(''):'<p>Aguardando o início.</p>')+
    panel22('Campeões',table22(['Ano','Campeão'],historyRows22(def.id)));
}
function archiveView22(){
  const opts=HF_DATA.historical.map(([id,label,count])=>[id,label+' · '+id+' · '+count+' jogos']);
  const selected=archive22?.[focus22];
  return panel22('Resultados e agendas históricas',select22([['','Selecione uma edição'],...opts.slice().reverse()],focus22,'loadArchive22(this.value)')+
    (selected?table22(['Data','Mandante','Placar','Visitante'],selected[1].map(([d,a,b,score])=>[esc(d||'—'),esc(a),Array.isArray(score)?esc(score.join(' × ')):'—',esc(b)])):''));
}
async function loadArchive22(id){
  if(!id)return setFocus22('');
  try{
    if(!archive22){
      const res=await fetch('./data/historico.json');
      if(!res.ok)throw Error('archive');
      archive22=await res.json();
    }
    if(page==='Campeonatos'&&sub22==='Arquivo histórico')setFocus22(id);
  }catch{alert('O arquivo histórico não pôde ser aberto. Use o endereço publicado ou um servidor local.');}
}
function managementView22(){
  const director=slot>=6,m=management22(),metadata=clubInfo22(s.club);
  const identity=s.founded?[s.founded.city,s.founded.stadium]:metadata.slice(0,2);
  return section22(mode06(slot),s.club,identity.filter(Boolean).join(' · '))+
    panel22('Orçamento',`<div class="big-value">${money(s.budget??100000)}</div>${action22('Abrir mercado',"go22('Mercado')")}`)+
    (director?'':panel22('Comissão técnica',action22('Treinar equipe','training22()','primary')+`<p>Preparação: ${s.prep22||0}/12</p>`))+
    clubCoachPanel40()+lineupPanel31()+
    panel22(director?'Projetos do clube':'Solicitações de investimento',projectCards32(director)+
      (!director?table22(['Solicitação','Data','Situação'],m.requests.slice(-12).reverse().map(r=>[esc(projects22[r.id].label),dateLabel22(r.day),r.pending?'Em análise':r.approved?'Aprovada':'Recusada'])):''))+
    boardView30()+panel22('Movimentações',table22(['Data','Operação','Valor'],m.transactions.slice(-30).reverse().map(x=>[esc(x.date),esc(x.text),money(x.amount)])));
}
function marketView22(){
  const open=window22();
  const windows=refBR22.transfer_windows.map(([a,b])=>a.slice(5).split('-').reverse().join('/')+' a '+b.slice(5).split('-').reverse().join('/')).join(' · ');
  return section22(mode06(slot),'Mercado de transferências',(open?'Janela aberta':'Janela fechada')+' · '+windows)+
    panel22('Atletas disponíveis',table22(['Jogador','Clube','Pos.','OVR','Valor',''],marketPool22().map(p=>[esc(p.name),esc(p.club),esc(p.position),p.overall,money(p.cost),open?item22('Contratar','', 'sign22',p.id):'—'])))+
    panel22('Seu elenco',table22(['Jogador','Pos.','OVR',''],roster22(s.club).map(p=>[esc(p.name),esc(p.position),p.overall,open?item22('Negociar saída','', 'sellPlayer22',p.id):'—'])));
}
let rosterPick22='';
function filterRoster22(query=''){
  const names=unique22(playableClubs22.concat([s.club],custom22.map(c=>c.name),Object.keys(s.rosters||{})));
  const f=key22(query);
  const list=names.filter(n=>key22(n).includes(f)).slice(0,150);
  if(!list.includes(rosterPick22))list.unshift(rosterPick22);
  $('rosterPick22').innerHTML=list.map(n=>`<option ${n===rosterPick22?'selected':''}>${esc(n)}</option>`).join('');
}
function rostersView22(){
  rosterPick22||=s.club;
  const info=clubInfo22(rosterPick22);
  return section22('Dados esportivos','Central de elencos','Os atletas gerados pelo jogo são fictícios. Você pode importar o seu próprio elenco.')+
    panel22('Pesquisar clube',`<div class="fields"><label>Nome<input type="search" oninput="filterRoster22(this.value)"></label><label>Clube<select id="rosterPick22" onchange="rosterPick22=this.value;render()"></select></label><label>Importar elenco JSON<input type="file" accept="application/json,.json" onchange="importRoster(this)"></label></div><p><a href="./modelo-elencos.json" download>Baixar modelo JSON</a></p>`)+
    panel22(rosterPick22,`<p><strong>OVR inicial estimado: ${clubOverall45(rosterPick22)}</strong> · ${esc(info.filter(Boolean).join(' · '))}</p>`+
      table22(['Jogador','Posição','Idade','OVR','Origem'],roster22(rosterPick22).map(p=>[esc(p.name),esc(p.position),p.age,p.overall,esc(p.tag)])));
}
function careerView22(){
  const role=mode06(slot);
  return section22(role,s.name,s.club+' · '+(s.nation||'Brasil'))+
    panel22('Contrato e trajetória',`<p>Salário: ${money(s.salary)} · Temporada ${state22().year}</p>${s.selection22?'<p>Seleção: '+esc(s.selection22)+'</p>':''}${action22('Buscar proposta','offer()','primary')}${'<p>Nível de mercado '+careerIndex44().level+'/99 · Acessos no clube atual: '+careerIndex44().gained+'</p>'}${s.offer?'<p>'+esc(s.offer.club)+' · '+money(s.offer.salary)+(s.offer.level44?' · Nível do clube '+s.offer.level44:' · Proposta anterior ao novo critério')+'</p>'+(slot<3?action22('Salário fixo',"contract30('fixed')")+action22('Salário + bônus por titularidade',"contract30('bonus')"):action22('Assinar contrato','accept()')):''}`)+
    (slot<3?panel22('Empresário',life30().contract?.sponsor?'<p>Patrocínio ativo · '+money(life30().contract.sponsor)+'/mês</p>':(totals06().games>=5&&(s.followers||100)>=150?action22('Assinar patrocínio HF Sports','sponsor30()'):'<p>Disponível com 5 partidas e 150 seguidores.</p>'))+panel22('Perfil do jogador',`<p>${esc(s.pos)} · Idade ${family().age} · Overall ${s.overall} · Energia ${s.energy}%</p>`):'')+nextRoleView30();
}
function statisticsView22(){
  const t=totals06();
  return section22(mode06(slot),'Estatísticas')+
    panel22('Totais',table22(['Partidas','Gols','Assistências'],[[t.games,t.goals,t.assists]]))+
    panel22('Por equipe',table22(['Equipe','Partidas','Gols','Assistências'],Object.entries(t.clubs).map(([n,p])=>[esc(n),p.games,p.goals,p.assists])))+
    panel22('Marcas',t.milestones.map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>Nenhuma marca registrada.</p>')+
    panel22('Resultados recentes',t.matches.slice(-30).reverse().map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>Nenhuma partida disputada.</p>');
}
function legacy22(p){
  const old=page;page=p;
  originalRender();page=old;renderNav22();
  return $('app').innerHTML;
}
const controls22 = () => panel22('Controles','<p>Setas ou WASD para mover. Espaço para chutar e X para passar. Segure para cima ou para baixo na hora do chute e escolha o canto. Sem a bola, X pede o passe e encostar no rival tenta o desarme. Durante jogos de Treinador, Q alterna o atleta. O Diretor acompanha a partida sem controle direto.</p>');
render=function(){
  cancelAnimationFrame(raf);
  if(match?.phaser22)match.phaser22.destroy(true);
  match=null;
  $('app').classList.toggle('in-career',!!s);
  document.body.classList.remove('career20');
  $('topBack22').hidden=!s;
  if(!s){$('nav').innerHTML='';$('app').innerHTML=home22();return;}
  state22();
  renderNav22();
  let html;
  switch(page){
    case 'Início':html=dashboard22();break;
    case 'Partida':html=section22('Central de jogo','Partida')+fixtureBox22(true)+lineupPanel31()+scoutingView30()+agendaView22()+controls22();break;
    case 'Escalação':html=section22(mode06(slot),s.club)+lineupPanel31()+action22('Voltar ao início',"go22('Início')");break;
    case 'Campeonatos':html=leaguesView22();break;
    case 'Calendário':html=scheduleView40();break;
    case 'Pesquisar':html=directory40();break;
    case 'Gestão':html=managementView22();break;
    case 'Mercado':html=marketView22();break;
    case 'Técnicos':html=slot>=6?coachMarket40():marketView22();break;
    case 'Elencos':html=rostersView22();break;
    case 'Carreira':html=careerView22();break;
    case 'Estatísticas':html=action22('Recordes da carreira',"go22('Recordes')")+statisticsView22();break;
    case 'Recordes':html=recordsPage40();break;
    case 'Imprensa':renderPress20();html=$('app').innerHTML;break;
    case 'Vida':html=phoneView30();break;
    case 'Ao vivo':paintLive30();queueLive30();return;
    case 'Pós-jogo':html=postGame30();break;
    case 'Ajustes':html=settings30();break;
    default:html=legacy22(page);
  }
  $('app').innerHTML=(notice?`<div class="flash22" role="status">${esc(notice)}</div>`:'')+html;
  if(page==='Elencos')filterRoster22();
};
go=go22;

exportSave=function(){
  const file=new Blob([JSON.stringify({format:'harri-fut-4.0',role:mode06(slot),career:s})],{type:'application/json'});
  const url=URL.createObjectURL(file), link=document.createElement('a');
  link.href=url;link.download='harri-fut-carreira.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
};
importSave=async function(input){
  const file=input.files[0];
  if(!file)return;
  const previous=s;
  try{
    if(file.size>4_000_000)throw Error('Arquivo de carreira grande demais.');
    const raw=JSON.parse(await file.text());
    const wrapped=['harri-fut-2.2','harri-fut-3.0','harri-fut-4.0'].includes(raw?.format);
    const career=wrapped?raw.career:raw;
    if(wrapped&&raw.role!==mode06(slot))throw Error('Abra um espaço do modo '+raw.role+' para restaurar esta carreira.');
    if(!career||!['name','club'].every(k=>typeof career[k]==='string'&&career[k].trim())||
       !['day','season','cash','salary','overall','energy','played','goals','points','gf','ga'].every(k=>Number.isFinite(career[k]))||
       !Number.isInteger(career.day)||career.day<0||career.day>36525||
       !['inventory','table','posts','news','history'].every(k=>Array.isArray(career[k]))||
       !career.inventory.every(n=>items.some(([item])=>item===n))||
       !career.news.every(n=>typeof n==='string'))throw Error('Arquivo de carreira inválido.');
    if(career.family&&(!Number.isFinite(career.family.age)||!Number.isFinite(career.family.bond)||!Array.isArray(career.family.children)||!Array.isArray(career.family.events)))throw Error('Dados familiares inválidos.');
    if(career.season22&&(!Number.isInteger(career.season22.year)||!career.season22.teams||!career.season22.results||!career.season22.cups||!Array.isArray(career.season22.history)))throw Error('Dados de temporada inválidos.');
    if(!confirm('Substituir o progresso deste espaço pela carreira importada?'))return;
    s=career;
    page='Início';render();
    msg('Carreira importada.');
  }catch(e){
    s=previous;
    page='Ajustes';msg(e.message||'Arquivo de carreira inválido.');
  }
};
