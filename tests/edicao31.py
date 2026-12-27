from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(Path(__file__).resolve().parent.parent)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('HARRI_CHROMIUM'),args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    page.set_default_timeout(7000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.evaluate("choose(3);Object.assign(draft20,{name:'Diretor QA',club:'Corinthians'});create20()")
    page.get_by_role('button',name='Editar escalação').click()
    page.get_by_label('Formação').select_option('4-4-2')
    starter=page.evaluate('lineup22()[0].id')
    reserve=page.evaluate("roster22(s.club).find(p=>p.position==='GOL'&&p.id!==lineup22()[0].id).id")
    page.get_by_role('table').first.locator('select').first.select_option(reserve)
    assert page.evaluate('lineup22()[0].id')==reserve and starter!=reserve
    page.get_by_role('button',name='Partida',exact=True).click()
    assert page.get_by_role('table').first.locator('select').first.input_value()==reserve
    page.get_by_role('button',name='Mercado',exact=True).click()
    page.get_by_label('Posição',exact=True).select_option('DEF')
    assert page.locator('#marketResults31 tbody tr').count()>0
    assert all('DEF' in r for r in page.locator('#marketResults31 tbody tr').all_inner_texts())
    page.get_by_role('button',name='Comparar',exact=True).first.click()
    assert page.locator('#comparison32 tbody tr').count()==1
    page.get_by_label('Nome ou clube').fill('nome de teste inexistente')
    assert page.locator('#marketResults31 tbody tr').count()==0
    page.get_by_role('button',name='Elencos',exact=True).click()
    page.get_by_label('Posição',exact=True).select_option('GOL')
    # O elenco do Corinthians mudou com os dados novos. O filtro tem de mostrar todos os goleiros do elenco, e só eles.
    assert page.locator('#squadResults31 tbody tr').count()==page.evaluate("roster22(s.club).filter(p=>p.position==='GOL').length")>=3
    page.get_by_role('button',name='Campeonatos',exact=True).click()
    page.get_by_role('heading',name='Minhas competições').wait_for()
    page.get_by_label('Estado',exact=True).select_option('SP')
    assert page.get_by_role('button',name='Paulista A1',exact=False).count()>0
    page.get_by_label('Estado',exact=True).select_option('')
    page.get_by_label('Buscar campeonato').fill('Libertadores')
    page.get_by_role('button',name='Libertadores').first.click()
    page.get_by_role('heading',name='Libertadores').wait_for()
    page.get_by_role('button',name='Estatísticas').click()
    page.get_by_role('heading',name='Desempenho da equipe').wait_for()
    assert page.get_by_text('Assistências',exact=True).count()==0
    assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
    page.get_by_role('button',name='Gestão',exact=True).click()
    budget=page.evaluate("s.budget")
    page.evaluate("management22().facility=102;invest22('facility')")
    assert page.evaluate("projectLevel32('facility')")==5 and page.evaluate("s.budget")==budget
    page.evaluate("board30().youth=['a','b'];render()")
    page.get_by_text('Limite atingido.',exact=False).wait_for()
    assert not errors,errors
    print('Escalação salva no Início e pré-jogo, busca por posição, Campeonatos e estatísticas do Diretor: OK.')
