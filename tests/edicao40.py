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
    assert page.locator('#app').get_by_role('heading',name='Próximos jogos').count()==1
    page.locator('#nav').get_by_role('button',name='Classificação',exact=True).click()
    page.locator('#myClub40').wait_for()
    assert 'Paulista' in page.locator('main h1').inner_text()
    page.get_by_role('button',name='Calendário',exact=True).click()
    page.get_by_role('heading',name='Calendário',exact=True).wait_for()
    assert page.evaluate("fixtures40().future.some(f=>f.def.id==='state:SP')")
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
    assert page.evaluate('live30.log[0].play!==null')
    page.get_by_role('button',name='Rever',exact=True).first.click()
    assert page.evaluate('live30.paused && live30.replay40===0')
    page.evaluate("while(live30)liveBeat30()")
    page.get_by_role('heading',name='Pós-jogo').wait_for()
    page.locator('#nav').get_by_role('button',name='Classificação',exact=True).click()
    page.get_by_text('Estatísticas e premiações da competição',exact=True).click()
    page.get_by_role('heading',name='Artilheiros',exact=True).wait_for()
    page.get_by_role('heading',name='Goleiros · mínimo de 180 minutos',exact=True).wait_for()
    page.get_by_role('heading',name='Premiações',exact=True).wait_for()
    page.get_by_role('button',name='Mercado',exact=True).click()
    page.get_by_role('button',name='Vender',exact=True).click()
    page.get_by_role('button',name='Colocar à venda',exact=True).first.click()
    page.evaluate("for(let i=0;i<10&&!offers40().some(x=>x.state==='Proposta');i++){if(pending22())finish(1,1);else advance(1)}")
    assert page.evaluate("offers40().some(x=>x.state==='Proposta')")
    page.evaluate("go22('Mercado');setMarket31('offers')")
    page.get_by_role('button',name='Aceitar',exact=True).click()
    assert page.evaluate("offers40()[0].state==='Aceita'")
    assert page.evaluate("""() => {
        const d=state22(),list=leagueDefs22.find(x=>x.id==='BR:3').clubs.slice();
        const data={year:2027,cups:{'state:SP':{champion:'Clube QA Campeão',rounds:[{pairs:[['Clube QA Campeão','Clube QA Vice']]}]}}};
        const teams={'BR:3':list};
        const b=cupPath40(data,teams);
        return b.D==='Clube QA Campeão'&&teams['BR:3'].includes(b.D)&&b.Copa==='Clube QA Vice';
    }""")
    assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    assert not errors,errors
    print('Diretor, técnico, escalação automática, classificação, agenda, rankings, minicampo, replay, mercado e vagas: OK.')
