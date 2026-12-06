"""Testes de ponta a ponta. Instale Playwright para Python e seu Chromium."""
import os
import json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from pathlib import Path
from playwright.sync_api import sync_playwright

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(Path(__file__).resolve().parent.parent)))
Thread(target=server.serve_forever,daemon=True).start()

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('HARRI_CHROMIUM'),args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    def career(slot,club='Corinthians',founded=False):
        page.evaluate("""([i,club,found])=>{if(s)toHome22();choose(i);Object.assign(draft20,{name:'Carreira '+i,club,kind:found?'found':'existing',clubName:club,city:'Ribeirão Preto'});create20()}""",[slot,club,founded])
    page.get_by_role('button',name='Modo Editor').click()
    page.get_by_role('textbox',name='Nome').fill('Futebol Aurora do Vale')
    page.get_by_role('textbox',name='Cidade').fill('Capital')
    page.get_by_role('button',name='Cadastrar clube').click()
    assert page.get_by_text('Futebol Aurora do Vale',exact=True).count()==1
    career(3)
    page.get_by_role('button',name='Elencos',exact=True).click()
    roster_payload={'clubs':[{'name':'Corinthians','players':[{'name':'Atleta QA','position':'Goleiro','age':23,'overall':85}]}]}
    page.locator('input[type=file]').set_input_files({'name':'elenco.json','mimeType':'application/json','buffer':json.dumps(roster_payload).encode()})
    page.get_by_text('Atleta QA',exact=True).wait_for()
    assert page.evaluate("roster22(s.club)[0].overall")==85
    page.get_by_role('button',name='Gestão',exact=True).click()
    page.locator('article').filter(has=page.get_by_role('heading',name='Centro de treinamento',exact=True)).get_by_role('button').click()
    assert page.evaluate('management22().requests[0].pending')
    assert page.evaluate('s.budget')==100000
    page.evaluate('advance(3)')
    assert page.evaluate('management22().requests[0].approved')
    assert page.evaluate('s.budget')==85000
    page.get_by_role('button',name='Treinar equipe').click()
    assert page.evaluate('s.prep22')==3
    page.get_by_label('Formação').select_option('3-5-2')
    assert page.evaluate('s.formation')=='3-5-2'
    page.get_by_role('button',name='Mercado',exact=True).click()
    page.once('dialog',lambda d:d.accept())
    page.get_by_role('button',name='Contratar').first.click()
    assert page.evaluate('management22().signings.length')==1
    assert page.evaluate('roster22(s.club).length')==24
    career(6,'Atlético da Estação',True)
    assert page.evaluate("state22().teams['SP:4'].includes(s.club)")
    page.get_by_role('button',name='Gestão',exact=True).click()
    page.locator('article').filter(has=page.get_by_role('heading',name='Estádio',exact=True)).get_by_role('button').click()
    assert page.evaluate("s.budget===78000 && management22().stadium===2 && !management22().requests.length")
    page.evaluate("advance('match');go22('Partida');start()")
    page.locator('#field22 canvas').wait_for()
    assert page.evaluate("!!match.phaser22 && match.watch && !match.p")
    page.evaluate('match.t=0.01')
    page.wait_for_function('totals06().games===1')
    assert page.evaluate("totals06().goals===0")
    career(1,'Futebol Aurora do Vale')
    assert page.evaluate("state22().teams['AC:1'].includes(s.club)")
    career(0)
    page.evaluate("s.overall=80;s.nation='Brasil'")
    season=page.evaluate("""() => {
      const dates=[], matches={};
      for(let i=0;i<140 && state22().year===2027;i++){
        const item=pending22();
        if(item){
          dates.push(s.day);
          matches[item.def.id]=(matches[item.def.id]||0)+1;
          finish(2,0,1,1);
        }else advanceTime22(s.day+10);
      }
      save();
      return {year:state22().year,results:dates.length,unique:new Set(dates).size,matches,
        champions:state22().history.filter(h=>h.year===2027).length,
        promoted:state22().teams['BR:0'].length,bytes:localStorage.getItem('hfbSlots').length};
    }""")
    print(season)
    assert season['year']==2028 and season['results']==season['unique'] and season['results']>=40
    assert season['champions']>=130 and season['promoted']==20
    assert 'cup:BR' in season['matches'] and 'play:SP:0' in season['matches']
    assert page.evaluate("state22().history.some(item=>item.id==='ucl'&&item.year===2027)")
    page.get_by_role('button',name='Ajustes',exact=True).click()
    with page.expect_download() as download_info:
        page.get_by_role('button',name='Exportar carreira').click()
    exported=download_info.value.path().read_bytes()
    restored=json.loads(exported)
    assert restored['role']=='Jogador' and restored['career']['season22']['year']==2028
    page.once('dialog',lambda d:d.accept())
    page.locator('input[type=file]').set_input_files({'name':'carreira.json','mimeType':'application/json','buffer':exported})
    page.get_by_text('Carreira importada.',exact=True).wait_for()

    page.context.set_offline(True)
    page.reload(wait_until='load')
    page.get_by_role('heading',name='O futebol é seu.').wait_for()
    page.get_by_role('button',name='Continuar',exact=True).click()
    assert page.evaluate('state22().year')==2028
    page.get_by_role('button',name='Campeonatos',exact=True).click()
    page.get_by_role('button',name='Arquivo histórico').click()
    page.locator('main select').select_option('2026/br.1')
    page.get_by_role('table').wait_for()
    assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    assert not errors,errors
    print('Three roles, editor, market, tactics, requests, 2D, yearly rollover, unique match dates, offline reload and archive, roster and career imports, mobile layout: passed.')
