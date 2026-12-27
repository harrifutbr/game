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
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    def career(i):
        page.evaluate("""i=>{if(s)toHome22();choose(i);Object.assign(draft20,{name:'QA '+i,club:'Corinthians'});create20()}""",i)
    career(0)
    page.get_by_role('button',name='Celular',exact=True).click()
    page.get_by_role('button',name='HF Shopping').click()
    page.get_by_role('button',name='Comprar',exact=True).first.click()
    assert page.evaluate("s.cash===4620&&life30().ledger.at(-1).amount===-380")
    page.get_by_role('button',name='Equipar',exact=True).first.click()
    assert page.evaluate("benefit30('finalização')===2")
    page.get_by_role('button',name='‹ Apps').click()
    page.get_by_role('button',name='HF Social').click()
    page.get_by_role('button',name='Apoiar companheiro').click()
    assert page.evaluate("life30().relations.elenco===6&&life30().inbox.at(-1).from==='Capitão'")
    page.get_by_role('button',name='Apoiar companheiro').click()
    assert page.evaluate("life30().relations.elenco===6")
    page.get_by_role('button',name='‹ Apps').click()
    page.get_by_role('button',name='HF Bet').click()
    page.locator('[name=amount]').fill('50')
    page.get_by_role('button',name='Registrar palpite').click()
    assert page.evaluate("life30().tickets[0].status==='Pendente'&&s.cash===4570")
    bet=page.evaluate("""() => {
      for(let i=0;i<35&&life30().tickets[0].status==='Pendente';i++){
        if(pending22())finish(1,0);else advanceTime22(s.day+4);
      }
      const t=life30().tickets[0];
      const [year,def,r,i]=t.id.split('|');
      return {status:t.status,score:t.score,result:state22().results[def]?.[+r]?.[+i]?.join(' × ')};
    }""")
    assert bet['status'] in ('Ganho','Perdido') and bet['score']==bet['result'],bet
    for role in (3,6):
        career(role)
        page.get_by_role('button',name='Ajustes',exact=True).click()
        page.get_by_label('Código',exact=True).fill('MONEY1M')
        page.get_by_role('button',name='Ativar código').click()
        assert page.evaluate("s.budget===1100000&&s.cash===5000")
        page.get_by_label('Código',exact=True).fill('CLUBMAX')
        page.get_by_role('button',name='Ativar código').click()
        assert page.evaluate("management22().facility===5")
        if role==3:
            page.evaluate("advance('match');go22('Partida')")
            page.get_by_role('button',name='Simulação interativa').click()
            page.get_by_role('button',name='Muito rápida').click()
            page.get_by_role('heading',name='Sua decisão').wait_for()
            page.get_by_role('button',name='Colocar um reserva').click()
            assert page.evaluate("live30.subs===1&&live30.choices===1")
            page.get_by_role('button',name='Entrar no 2D').click()
            page.locator('#field22 canvas').wait_for()
            assert page.evaluate("match.sourceLive30.subs===1&&match.a===match.sourceLive30.a")
            page.get_by_role('button',name='Voltar à narração').click()
            assert page.evaluate("live30.paused&&live30.subs===1")
            page.evaluate("live30.stopChoices=false;clearTimeout(clock30);while(live30)liveBeat30()")
            page.get_by_role('heading',name='Pós-jogo').wait_for()
            assert page.evaluate("life30().last.report.substitutions===1&&totals06().games===1")
        else:
            page.get_by_label('Tamanho do time em 2D').select_option('11')
            page.evaluate("advance('match');go22('Partida')")
            page.get_by_role('button',name='Assistir em 2D').click()
            assert page.evaluate("match.players.length===22")
            page.locator('#field22 canvas').wait_for()
            page.evaluate("match.t=.01")
            # Empate em jogo eliminatório no 2D agora vai para os pênaltis, na tela da narração.
            page.wait_for_function("!match")
            page.evaluate("while(live30){clearTimeout(clock30);liveBeat30()}")
            page.get_by_role('heading',name='Pós-jogo').wait_for()
    assert not errors,errors
    print('Celular, compra e equipamento, impacto social, HF Bet liquidado pelo calendário, códigos de clube, simulação, substituição, pós-jogo e 11 × 11: OK.')
