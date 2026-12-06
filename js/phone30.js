let phoneApp30='',shopCategory30='Todos';
const apps30=[['Social','HF Social','◎'],['Mensagens','Mensagens','✉'],['Loja','HF Shopping','▣'],['Casa','Minha Casa','⌂'],['Carteira','Carteira','▤'],['Apostas','HF Bet','★'],['Álbum','Álbum','▧'],['Família','Família','♥'],['Notícias','HF News','◉']];
function phoneOpen30(app){phoneApp30=app;notice='';page='Vida';render();}
function phoneShop30(name){shopCategory30=name;render();}
function readMail30(){life30().inbox.forEach(m=>m.read=true);render();}
function product30(p,collection=false){
  const l=life30(), owned=l.owned.includes(p.id), equipped=l.equipped[p.category]===p.id;
  return `<article class="product30"><div class="product-art30" aria-hidden="true">${p.icon}</div><small>${p.category}${equipped?' · Equipado':''}</small><h3>${p.name}</h3><p>${p.stat?'+'+p.value+' '+p.stat:'Item de coleção'}</p><strong>${money(p.price)}</strong><div class="actions">${owned?action22(equipped?'Guardar':'Equipar',"equip30('"+p.id+"')")+(collection?action22('Revender',"resale30('"+p.id+"')"):''):action22('Comprar',"buyGood30('"+p.id+"')",'primary')}</div></article>`;
}
function phoneContent30(){
  const l=life30();
  switch(phoneApp30){
    case 'Loja':{
      const filters=['Todos',...unique22(goods30.map(p=>p.category))];
      return `<p>Saldo disponível <strong>${money(s.cash)}</strong></p><div class="actions filters30">${filters.map(c=>`<button data-value="${c}" class="${c===shopCategory30?'primary':''}" onclick="phoneShop30(this.dataset.value)">${c}</button>`).join('')}</div><div class="products30">${goods30.filter(p=>shopCategory30==='Todos'||p.category===shopCategory30).map(p=>product30(p)).join('')}</div>`;
    }
    case 'Casa':{
      const list=l.owned.map(good30).filter(Boolean);
      const home=good30(l.equipped.Imóveis);
      const garage=list.filter(p=>p.category==='Garagem');
      const previous=s.inventory.length?panel22('Itens da carreira anterior',s.inventory.map((n,i)=>`<p>${esc(n)} ${action22('Vender','sell('+i+')')}</p>`).join('')):'';
      return `<div class="house30"><span aria-hidden="true">${home?.icon||'🏠'}</span><div><h2>${home?.name||'Moradia inicial'}</h2><p>Recuperação +${benefit30('recuperação')} · Conforto +${benefit30('conforto')}</p></div></div>`+
        panel22('Coleção',list.some(p=>p.category!=='Garagem')?`<div class="products30">${list.filter(p=>p.category!=='Garagem').map(p=>product30(p,true)).join('')}</div>`:'<p>As compras equipáveis aparecem aqui.</p>')+
        panel22('Garagem',garage.length?`<div class="products30">${garage.map(p=>product30(p,true)).join('')}</div>`:'<p>Nenhum veículo na garagem.</p>')+previous;
    }
    case 'Carteira':return `<div class="money30"><small>Saldo disponível</small><strong>${money(s.cash)}</strong><p>Salário ${money(s.salary)} · Próximo pagamento ${dateLabel22((Math.floor(s.day/30)+1)*30)}</p></div>`+
      panel22('Extrato',table22(['Data','Movimento','Valor','Saldo'],l.ledger.slice(-40).reverse().map(x=>[dateLabel22(x.day),esc(x.label),money(x.amount),money(x.balance)])));
    case 'Mensagens':return `<div class="actions">${action22('Marcar como lidas','readMail30()')}${action22('Falar com empresário',"go22('Carreira')")}</div>`+
      (l.inbox.length?l.inbox.slice().reverse().map(x=>`<article class="chat30 ${x.read?'':'unread'}"><div><strong>${esc(x.from)}</strong><small>${dateLabel22(x.day)}</small></div><p>${esc(x.message)}</p></article>`).join(''):'<p>Mensagens do elenco e da carreira aparecem aqui.</p>');
    case 'Social':return `<div class="social-top30"><div><strong>${s.followers||100}</strong><small>Seguidores</small></div><div><strong>${l.relations.elenco||0}</strong><small>Entrosamento</small></div><div><strong>${s.rival||0}</strong><small>Rivalidade</small></div></div>
      <article class="chat30"><strong>Vestiário</strong><p>Converse com o capitão para aproximar o elenco. O entrosamento melhora a chance de acertar passes na simulação.</p>${action22('Apoiar companheiro',"socialAction30('apoio')")}</article>
      <article class="chat30"><strong>Rival</strong><p>${l.used.rival===s.day?'Provocação respondida.':'O rival comentou sobre o próximo confronto.'}</p>${action22('Responder ao rival',"socialAction30('rival')")}</article>
      <section class="panel"><label>Nova publicação<input id="post" maxlength="200" placeholder="Compartilhe uma atualização"></label>${action22('Publicar','post()','primary')}</section>`+
      s.posts.slice(-16).reverse().map((x,i)=>`<article class="chat30"><strong>${esc(x.author||s.name)}</strong><p>${esc(x.text)}</p><small>${Number(x.likes)||0} curtidas</small> ${action22('Curtir','like('+(s.posts.length-1-i)+')')} ${action22('Comentar','comment('+(s.posts.length-1-i)+')')}${(x.comments||[]).map(c=>'<p>'+esc(c)+'</p>').join('')}</article>`).join('');
    case 'Apostas':{
      const fixtures=betGames30();
      return `<div class="money30"><small>HF Bet · saldo virtual</small><strong>${money(s.cash)}</strong></div>
      <p>Mercados de partidas do calendário simulado. O bilhete é apurado quando o jogo acontece, usando o mesmo resultado das competições.</p>
      ${fixtures.length?`<form class="fields bet-form30" onsubmit="bet30(event)"><label>Jogo${select22(fixtures.map(f=>[f.id,dateLabel22(f.item.day)+' · '+f.pair.join(' × ')]),fixtures[0].id,'void 0').replace('<select','<select name="game"')}</label>
      <label>Mercado${select22(Object.entries(markets30).map(([id,n])=>[id,n+' · '+odds30[id].toFixed(2).replace('.',',')]),'home',"$('exact30').hidden=this.value!=='exact'").replace('<select','<select name="market"')}</label><label id="exact30" hidden>Placar<input name="exact" placeholder="2-1" maxlength="3"></label>
      <label>Valor virtual<input type="number" name="amount" min="1" step="1" required></label><button class="primary">Registrar palpite</button></form>`:'<p>Avance o calendário para abrir novos jogos.</p>'}`+
      panel22('Meus bilhetes',table22(['Jogo','Palpite','Valor','Situação','Retorno'],l.tickets.slice(-20).reverse().map(t=>[esc(t.pair.join(' × ')),esc(markets30[t.market]+(t.market==='exact'?' '+t.exact:'')),money(t.amount),esc(t.status+(t.score?' · '+t.score:'')),t.payout?money(t.payout):'—'])));
    }
    case 'Família':return familyView();
    case 'Notícias':return newsCards20(12);
    case 'Álbum':return panel22('Lembranças',table22(['Data','Jogo','Placar','Competição'],l.album.slice().reverse().map(a=>[dateLabel22(a.day),esc(a.club+' × '+a.rival),a.a+' × '+a.b,esc(a.competition)])))+
      panel22('Temporadas',table22(['Ano','Clube','Jogos','Gols','Títulos','Saldo'],l.updates.slice().reverse().map(a=>[a.year,esc(a.club),a.games,a.goals,a.titles.length,money(a.balance)])));
    default:return `<div class="app-icons30">${apps30.map(([id,n,icon])=>`<button data-app="${id}" onclick="phoneOpen30(this.dataset.app)"><span aria-hidden="true">${icon}</span><b>${n}</b>${id==='Mensagens'&&l.inbox.some(m=>!m.read)?'<i>'+l.inbox.filter(m=>!m.read).length+'</i>':''}</button>`).join('')}</div>`;
  }
}
function phoneView30(){
  const app=apps30.find(a=>a[0]===phoneApp30);
  return `<div class="phone-layout30"><aside class="phone-aside30">${section22('Fora dos gramados','Celular',s.name)}<p>Abra seus aplicativos para acompanhar o que aconteceu na carreira.</p><div class="actions">${action22('Início da carreira',"go22('Início')")}</div></aside><section class="phone30"><div class="phone-status30"><span>${date()}</span><strong>HF</strong><span>● ● ●</span></div><div class="phone-body30">${app?`<div class="phone-title30">${action22('‹ Apps',"phoneOpen30('')")}<h2>${app[1]}</h2></div>`:'<div class="phone-wallpaper30"><strong>'+esc(s.name)+'</strong><small>'+esc(s.club)+'</small></div>'}${phoneContent30()}</div><button aria-label="Menu de aplicativos" class="phone-home30" onclick="phoneOpen30('')"></button></section></div>`;
}
function postGame30(){
  const r=life30().last;
  if(!r)return section22('Partidas','Pós-jogo','Os detalhes aparecem depois da primeira partida.');
  const m=r.report;
  return section22(r.competition,'Pós-jogo',dateLabel22(r.day))+
    `<div class="score30">${badge22(r.club)}<div><strong>${r.a} × ${r.b}</strong><small>Fim de jogo</small></div>${badge22(r.rival)}</div>
    <div class="actions">${action22('Voltar à carreira',"go22('Início')",'primary')}${action22('Classificação',"go22('Classificação')")}${slot<3?action22('Mensagens',"phoneOpen30('Mensagens')"):action22('Gestão',"go22('Gestão')")}</div>`+
    (m?panel22(m.mode,`<p>Finalizações ${m.shots.join(' × ')}${m.onTarget?' · No alvo '+m.onTarget.join(' × '):''} · Decisões bem-sucedidas ${m.successes}/${m.choices} · Substituições ${m.substitutions}</p>`+
      m.log.map(row=>`<div class="event30 ${row.kind}"><b>${row.minute}′</b>${esc(row.text)}</div>`).join('')):panel22('Resumo',`<p>${slot<3?'Você registrou '+r.g+' gol(s) e '+r.ass+' assistência(s).':'O resultado foi registrado na competição.'}</p>`));
}
