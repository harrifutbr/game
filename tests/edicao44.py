from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

root=Path(__file__).resolve().parent.parent
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('HARRI_CHROMIUM'),args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    page.set_default_timeout(9000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.evaluate("choose(6);Object.assign(draft20,{name:'Diretor QA',club:'Comercial-SP'});create20()")
    assert page.evaluate("""() => {
        const d=state22(), league=leagueDefs22.find(l=>l.id==='SP:3');
        const def=cupDefs22.find(l=>l.id==='play:SP:1');
        const seed=['A','B','C','D','E','F','G','H'];
        const first={pairs:[['A','H'],['B','G'],['C','F'],['D','E']],result:[[2,1],[2,1],[2,1],[2,1]],winners:[null,null,null,null]};
        const second={...first,winners:['A','B','C','D']};
        const semi={pairs:[['A','D'],['B','C']],winners:['A','B']};
        const c={seed,rounds:[first,second,{...semi,winners:[null,null]},semi]};
        return phase42({def:league,round:0},d).startsWith('Rodada 1/')
          &&phase42({def,round:0,c})==='Quartas de final · jogo de ida'
          &&phase42({def,round:1,c})==='Quartas de final · jogo de volta'
          &&phase42({def,round:2,c})==='Semifinal · jogo de ida'
          &&phase42({def,round:4,c})==='Final · jogo de ida'
          &&aggregate42({def,round:1,c},['H','A']).includes('H 1 × 2 A');
    }""")
    assert page.locator('#app').get_by_role('heading',name='Próximos jogos').count()==1
    page.locator('#nav').get_by_role('button',name='Classificação',exact=True).click()
    page.locator('#myClub40').wait_for()
    assert 'Paulista' in page.locator('main h1').inner_text()
    page.get_by_role('button',name='Início',exact=True).click()
    page.get_by_role('button',name='Abrir Copa Paulista').click()
    page.get_by_role('heading',name='Copa Paulista',exact=True).wait_for()
    assert page.get_by_role('heading',name='Vagas nacionais').count()==1
    page.get_by_role('button',name='Calendário',exact=True).click()
    page.get_by_role('heading',name='Calendário',exact=True).wait_for()
    assert page.evaluate("fixtures40().future.some(f=>f.def.id==='state:SP')")
    assert page.evaluate("!paulEntrants43(state22()).flat().some(name=>['Palmeiras','Corinthians','São Paulo','Santos'].includes(name))")
    assert page.evaluate("paulEntrants43(state22()).flat().length===16")
    assert page.evaluate("""() => {
      const original=state22(),d={...original,cups:{}};
      const sp=cupDefs22.find(x=>x.id==='state:SP'),rj=cupDefs22.find(x=>x.id==='state:RJ');
      for(const [def,amount] of [[sp,14],[rj,10]]){
        const c=cupAt22(def,d,true);
        const seed=c.seed.slice();
        if(def===sp&&(!seed.includes('Comercial-SP')||seed.length!==16))return false;
        if(def===rj&&seed.length!==24)return false;
        for(let i=0;i<amount;i++){
          const round=roundCup22(def,d), tally=round.pairs.map(()=>[1,1]);
          if(i===0&&def===sp&&(!round.group||round.pairs.length!==8))return false;
          if(i===6&&def===sp&&(!phase42(round,d).startsWith('Play-in')||round.pairs.length!==4))return false;
          if(i===2&&def===rj&&round.pairs.length!==8)return false;
          regionalResult43(d,round,tally);
        }
        if(!c.champion||!seed.includes(c.champion)||def===rj&&!c.third43)return false;
      }
      return true;
    }""")
    page.get_by_role('button',name='Mercado',exact=True).click()
    page.get_by_role('button',name='Técnicos',exact=True).click()
    before=page.evaluate('headCoach40().coach.id')
    page.get_by_role('button',name='Contratar',exact=True).first.click()
    assert page.evaluate('headCoach40().coach.id')!=before
    assert page.evaluate('directorXI40().length===11')
    page.get_by_role('button',name='Partida',exact=True).click()
    page.get_by_role('heading',name='Escalação do técnico').wait_for()
    assert page.get_by_label('Formação').count()==0
    page.evaluate("advance('match');go22('Partida');startLive30();clearTimeout(clock30);live30.paused=true;liveBeat30()")
    page.locator('.pitch40 svg').wait_for()
    assert page.evaluate("live30.log[0].play!==null")
    assert page.evaluate("roster22(s.club).some(p=>p.name==='Lee Winston') && Object.keys(SQUADS44.clubs).length>=200")
    page.evaluate("""() => {
      const m=live30, p=m.lineup.find(p=>p.position==='DEF');
      card44(m,0,p); card44(m,0,p);
      goal30(m,0,'Gol de teste.',m.lineup.find(p=>p.position==='ATA'));
      paintLive30();
    }""")
    assert page.evaluate("live30.lineup.length===10&&live30.events44.some(e=>e.kind==='red'&&e.name)")
    page.locator('.moment44.goal').wait_for()
    page.get_by_role('button',name='Rever',exact=True).first.click()
    assert page.evaluate('live30.paused && live30.replay40===0')
    assert page.evaluate("""() => {
      const m=live30;m.tie44={prior:[0,0],second:false,decider:true};
      m.a=m.b=1;
      let n=0; while(!m.shoot44?.winner&&n++<40)shootoutBeat44(m);
      if(!m.shoot44?.log.every(x=>x.name)||!m.shoot44?.winner)return false;
      return Math.abs(m.shoot44.kicks[0]-m.shoot44.kicks[1])<=1;
    }""")
    page.evaluate("while(live30)liveBeat30()")
    page.get_by_role('heading',name='Pós-jogo').wait_for()
    page.locator('#nav').get_by_role('button',name='Classificação',exact=True).click()
    page.get_by_text('Estatísticas e premiações da competição',exact=True).click()
    page.get_by_role('heading',name='Artilheiros',exact=True).wait_for()
    page.get_by_role('heading',name='Goleiros · mínimo de 180 minutos',exact=True).wait_for()
    page.get_by_role('heading',name='Premiações',exact=True).wait_for()
    page.get_by_role('button',name='Mercado',exact=True).click()
    page.get_by_role('button',name='Vender',exact=True).click()
    sale=page.evaluate("""() => {
        const [a,b]=roster22(s.club);
        offers40().push({id:a.id,day:s.day,state:'Anunciado'});
        return {old:a.id,newId:b.id,day:s.day,budget:s.budget};
    }""")
    page.get_by_role('button',name='Receber propostas',exact=True).nth(1).click()
    assert page.evaluate("marketTab31==='offers'&&offers40().every(x=>x.state==='Proposta'&&x.bids.length===3)")
    assert page.get_by_role('button',name='Aceitar proposta',exact=True).count()==6
    best=page.evaluate("offers40()[0].bids[0]")
    page.get_by_role('button',name='Aceitar proposta',exact=True).first.click()
    assert page.evaluate("offers40()[0].state==='Aceita'") and page.evaluate('s.day')==sale['day']
    assert page.evaluate('s.budget')==sale['budget']+best['amount']
    assert page.evaluate("([club,id])=>roster22(club).some(p=>p.id===id)",[best['club'],sale['old']])
    assert page.evaluate("""() => {
        const d=state22(),list=leagueDefs22.find(x=>x.id==='BR:3').clubs.slice();
        const data={year:2027,cups:{'state:SP':{champion:'Clube QA Campeão',rounds:[{pairs:[['Clube QA Campeão','Clube QA Vice']]}]}}};
        const teams={'BR:3':list};
        const b=cupPath40(data,teams);
        return b.D==='Clube QA Campeão'&&teams['BR:3'].includes(b.D)&&b.Copa==='Clube QA Vice';
    }""")
    page.evaluate("""() => {
      const d=state22(), l=leagueDefs22.find(x=>x.id==='SP:0');
      d.teams[l.id]=l.clubs.concat(s.club);
      s.reputation=60;offer();
    }""")
    assert page.evaluate("s.offer.level44>=65&&!s.offer.club.includes('(fic.)')")
    assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    assert not errors,errors
    print('Diretor, técnico, escalação automática, classificação, agenda, rankings, minicampo, replay, mercado e vagas: OK.')
