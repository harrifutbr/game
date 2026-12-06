# Harri Fut 2.2

Jogo de carreira para navegador nos modos **Jogador**, **Treinador** e **Diretor de Futebol**. Esta edição parte dos arquivos do jogo original e mantém seus controles, física, imprensa, vida pessoal e carreiras locais. A apresentação e o ciclo das partidas 2D usam Phaser 3.90, incluído no pacote.

## Publicar no GitHub Pages

1. Extraia o ZIP. Envie **todo o conteúdo extraído**, incluindo `.nojekyll`, para a raiz da branch de publicação. O `index.html` deve ficar na raiz junto das pastas `assets`, `css`, `data`, `js` e `vendor`.
2. No repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch que recebeu os arquivos e a pasta **/(root)**.
3. Abra o endereço exibido pelo GitHub Pages. O jogo é estático e dispensa compilação, banco de dados, chaves e configurações em `config.js`.

Para testar localmente, execute `python -m http.server 8000` na pasta do jogo e abra `http://localhost:8000/`. A instalação da PWA e a primeira preparação para jogar offline exigem acesso inicial pelo endereço servido. O modo offline começa após a instalação do *service worker* e do cache de dados.

## Jogar

| Papel | Fluxo de carreira |
| --- | --- |
| Jogador | Escolher posição e clube, treinar, descansar, jogar ou simular, negociar propostas na janela, evoluir e receber convocações simuladas. Inclui família, compras, redes sociais, imprensa e estatísticas. |
| Treinador | Definir formação e estilo, escalar e trocar titulares, treinar, contratar, negociar saídas, solicitar investimentos, dirigir a equipe em 2D ou simular. A diretoria avalia pedidos após avanço no calendário. |
| Diretor de Futebol | Assumir ou fundar clube, gerir o orçamento, aprovar projetos diretamente, contratar e vender atletas, acompanhar partidas em 2D ou simular. |

Na **Partida**, use as setas ou WASD para mover, Espaço para chutar, X para passar e Q para trocar o atleta no modo Treinador. No celular, use os botões exibidos na partida. O Diretor acompanha os dois times controlados pela IA.

O jogo tem nove espaços locais, três por papel. O **Modo Editor** cadastra clubes para novas carreiras no navegador. Em **Ajustes**, exporte o progresso em JSON. Para restaurar, abra um espaço do mesmo papel, escolha o arquivo e confirme a substituição do progresso daquele espaço. Os saves anteriores preservam o perfil, o progresso pessoal e os campeões registrados na antiga estrutura integrada. As rodadas da temporada em andamento são recalculadas pelo calendário novo. Em **Elencos**, use `modelo-elencos.json` para importar jogadores de sua fonte.

## Dados esportivos

| Base enviada | Uso no jogo |
| --- | --- |
| OpenFootballBase Data 1.38.1 | Fichas de referência, país, cidade, estádio e cadastro de clubes. |
| OpenFootball Clubs | Identificação por região e nomes alternativos para aproximar os registros das quatro bases. |
| OpenFootball Leagues | Nomes e códigos de competições no Catálogo de Ligas. |
| OpenFootball football.json | 291 edições consultáveis no Arquivo Histórico, com datas e placares quando disponíveis, e participantes de algumas ligas incluídas no mundo simulado. |

O recorte paulista parcial de 2027 fornece os participantes das séries A1 a A4, a estrutura inicial do Paulista e janelas de transferência do calendário brasileiro. As janelas de referência vão de 4 de janeiro a 2 de março e de 19 de julho a 10 de setembro. O jogo aplica esse padrão recorrente. As fontes dos arquivos parciais de 2027 estão conservadas em `data/base.js`. Consulte as licenças das bases e do Phaser em `licenses/`.

O calendário começa em 2027. O avanço para dia, semana, mês ou próxima partida para quando houver jogo pendente. A carreira usa um calendário comum, com resolução de sobreposição de partidas do usuário. A base inclui ligas, estaduais, copas regionais, nacionais e continentais, mundiais de clubes e torneios de seleções. Parte das competições contém fase de grupos e mata-mata. As tabelas de liga, o histórico de campeões e as promoções e quedas são atualizados pela simulação.

## Limites desta versão

- Os arquivos esportivos são retratos parciais, com participantes de anos diferentes. Torneios, classificação para copas, datas de rodadas, chaves e regulamentos são simulados. Os formatos oficiais completos, as datas oficiais de cada jogo, as regras de inscrição dos elencos e a cobertura das divisões e torneios do mundo inteiro estão pendentes.
- Alguns estaduais e divisões incluem clubes fictícios. Os elencos são gerados pelo jogo ou vêm da importação do usuário. Escudos usam iniciais e as bandeiras de países usam símbolos Unicode. Escudos oficiais e bandeiras estaduais estão pendentes.
- As partidas são 7 × 7. O Treinador define um onze para a simulação e comanda uma equipe reduzida na partida 2D. O motor 11 × 11, arbitragem completa, elenco nominal no campo e substituições em tempo de jogo estão pendentes.
- O mercado e os investimentos usam valores virtuais. O progresso é local. Login, sincronização em nuvem e atualização automática das bases estão pendentes.

## Verificação

Os testes de navegador estão em `tests/navegador.py`. Eles cobrem o editor, os três papéis, escalação e preparação do Treinador, solicitações e investimentos, importação de elenco, negociação, Phaser, conclusão da partida, temporada e histórico, backup e restauração, PWA offline e largura da tela móvel.

Para reproduzir, instale Playwright para Python e seu Chromium e execute `python tests/navegador.py`. A variável opcional `HARRI_CHROMIUM` aponta para um executável Chromium já instalado.

O script `tools/importar.py` regenera as bases a partir dos quatro repositórios extraídos e do JSON paulista. O ZIP inclui as bases já processadas.
