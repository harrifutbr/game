# Harri Fut 3.0

Jogo de carreira para navegador nos modos **Jogador**, **Treinador** e **Diretor de Futebol**. Esta edição parte dos arquivos do jogo original e mantém o motor original com suas carreiras locais e amplia o modo de acompanhar partidas, a gestão e a vida pessoal. A apresentação e o ciclo das partidas 2D usam Phaser 3.90, incluído no pacote.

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

## Novidades da edição 3.0

- **Partida** permite narração interativa com três velocidades, pausa e avanço manual. O jogo mostra probabilidades por decisão. Passe, drible, chute, defesa, pressão, recuo e substituição mudam a partida. Você também pode passar para o 2D e voltar à narração com o mesmo placar e minuto.
- **Celular** reúne loja, casa, garagem, carteira, mensagens, rede social, família, álbum, notícias e o HF Bet. As compras debitam o saldo e entram em inventário. Fatores como equipamento, atributos de treino, energia e entrosamento têm efeitos de jogo.
- **HF Bet** usa exclusivamente saldo virtual. Jogadas fictícias de outras equipes são apuradas pelo calendário e aparecem na carteira. Há vencedores, empate, total de gols e placar exato.
- **Treino** avança por simulação, com foco selecionável, energia e descanso. O desafio opcional de finalização dura poucos segundos.
- **Gestão** acompanha objetivos e revisões, promoções da base, patrocínio do clube e leitura pré-jogo a partir da tabela do adversário.
- **Ajustes → Códigos da carreira** aceita MONEY100K, MONEY1M, MONEY10M e RESETMONEY. Em Treinador e Diretor estes códigos mexem no orçamento do clube. CLUB100K, CLUB1M e CLUB10M são atalhos, TEAMREADY dá preparação máxima e CLUBMAX melhora a estrutura. O Jogador também tem STAR100K. GODMODE funciona nos três papéis.
- **Pós-jogo e Álbum** registram decisões, resultados e temporadas. A partir dos 36 anos ou da temporada de 2030, Jogador pode abrir uma trajetória de Treinador ou Diretor com o histórico da carreira.

## Backup opcional com Supabase

Execute o arquivo `supabase/backup.sql` no SQL Editor do seu projeto e preencha `url` e `key` em `config.js` com a URL e a chave publicável do projeto. Use somente chave publicável ou anon. Em Ajustes, a conta pode enviar e restaurar manualmente os espaços. O arquivo SQL limita o acesso ao backup de cada conta. A opção de nuvem não foi testada contra um projeto real nesta entrega.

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
- Alguns estaduais e divisões incluem clubes fictícios. Os elencos são gerados pelo jogo ou vêm da importação do usuário. Escudos usam iniciais. Bandeiras de países cobertos e dos estados brasileiros são arquivos locais em SVG. Escudos oficiais e uniformes oficiais completos estão pendentes.
- O 2D permite 7 × 7 e 11 × 11. A narração usa escalação, mudanças táticas e substituições do Treinador. Arbitragem completa, replay e troca nominal no próprio campo 2D estão pendentes.
- O mercado e os investimentos usam valores virtuais. O progresso começa local. O login e o backup manual são opcionais e precisam de um Supabase próprio. A sincronização automática e a atualização automática das bases estão pendentes.

## Verificação

Os testes de navegador estão em `tests/navegador.py` e `tests/edicao30.py`. Eles cobrem o editor, os três papéis, escalação e preparação do Treinador, solicitações e investimentos, importação de elenco, negociação, Phaser, conclusão da partida, temporada e histórico, backup e restauração, PWA offline e largura da tela móvel.

Para reproduzir, instale Playwright para Python e seu Chromium e execute `python tests/navegador.py` e `python tests/edicao30.py`. A variável opcional `HARRI_CHROMIUM` aponta para um executável Chromium já instalado.

O script `tools/importar.py` regenera as bases a partir dos quatro repositórios extraídos e do JSON paulista. O ZIP inclui as bases já processadas.
