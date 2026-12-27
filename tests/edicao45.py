"""Elencos, bandeiras, força dos clubes, divisões e motor 2D. Uso: python tests/edicao45.py"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

class Server(ThreadingHTTPServer):
    request_queue_size=128  # no Windows, a fila padrão recusa parte dos arquivos

root=Path(__file__).resolve().parent.parent
server=Server(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('HARRI_CHROMIUM'),args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    page.set_default_timeout(20000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.evaluate("choose(6);Object.assign(draft20,{name:'Diretor QA',club:'Palmeiras'});create20()")

    data=page.evaluate("""()=>{
      const clubs=[...currentClubs45], owners={};
      for(const club of clubs){const id=squadIds45(club)[0];if(id)(owners[id]??=[]).push(club);}
      return {
        real:Object.values(owners).flat().length,
        moscow:owners['tm-932']||[],
        shared:Object.values(owners).filter(list=>list.length>1),
        korea:clubs.filter(club=>clubInfo22(club)[2]==='KP'),
        links:Object.keys(LINKS45).filter(club=>[].concat(LINKS45[club]||[]).some(id=>!SQUADS44.clubs[id])),
        repeated:leagueDefs22.filter(l=>new Set(l.clubs).size!==l.clubs.length).map(l=>l.id),
        far:clubs.filter(club=>Object.hasOwn(FORCE45,club)&&Math.abs(level45(selection44(club))-FORCE45[club])>5),
        stars:[['Corinthians','Yuri Alberto'],['Flamengo','Pedro'],['Real Madrid CF','Kylian Mbappé']].filter(([club,name])=>!roster22(club,true).some(p=>p.name===name)),
        champions:cupDefs22.find(c=>c.id==='ucl').pool(state22())
      };
    }""")
    # Antes, 1.207 dos 1.545 clubes das ligas mostravam os jogadores do Lokomotiv Moscou e 270 levavam a bandeira da Coreia do Norte.
    assert data['real']>500 and not data['moscow'] and not data['korea'],data
    assert not data['shared'] and not data['links'] and not data['repeated'] and not data['far'] and not data['stars'],data
    assert {'Liverpool FC','Manchester City FC','Real Madrid CF'}<=set(data['champions']),data['champions']

    # Motor 2D sem desenho: o forte ganha quase sempre, o jogo igual é disputado e ninguém faz trinta gols.
    games=page.evaluate("""()=>{
      const nothing=()=>{}, blank={getContext:()=>new Proxy({},{get:()=>nothing,set:()=>true})};
      const saved={pending22,bootField22,render,sound06,finish}, out={};
      bootField22=render=sound06=nothing;
      for(const [club,rival] of [['Palmeiras','Comercial-SP'],['Palmeiras','Flamengo']]){
        const list=out[rival]=[], f={def:leagueDefs22.find(l=>l.id==='BR:0'),round:0,day:s.day,index:0,pair:[club,rival],pairs:[[club,rival]]};
        pending22=()=>f;finish=(a,b)=>{list.push([a,b]);match=null;};
        for(let i=0;i<20;i++){start();match.surface22=blank;match.phaser22={destroy:nothing};let now=match.last;while(match)tick06(now+=1000/60);}
      }
      ({pending22,bootField22,render,sound06,finish}=saved);return out;
    }""")
    easy,even=games['Comercial-SP'],games['Flamengo']
    assert sum(a>b for a,b in easy)>=16,easy
    assert 1<=sum(a+b for a,b in even)/20<=7 and any(b>=a for a,b in even),even
    assert max(a+b for a,b in easy+even)<=16,games

    # Carreira criada antes da revisão continua com as divisões que já tinha.
    assert page.evaluate("""()=>{
      const d=state22();delete d.lists45;d.teams={};state22();
      const old=leagueDefs22.filter(l=>l.before45);
      return old.length>50&&old.every(l=>JSON.stringify(d.teams[l.id])===JSON.stringify(l.before45));
    }""")
    assert not errors,errors
    print('Elencos, bandeiras, força, divisões, partida 2D e carreira antiga: OK.')
    browser.close()
server.shutdown()
