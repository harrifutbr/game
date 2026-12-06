# Harri Fut 4.4

Jogo de carreira para navegador nos modos **Jogador**, **Treinador** e **Diretor de Futebol**. Esta edição parte dos arquivos do jogo original e mantém o motor original com suas carreiras locais e amplia o modo de acompanhar partidas, a gestão e a vida pessoal. A apresentação e o ciclo das partidas 2D usam Phaser 3.90, incluído no pacote.

## Atualizar uma instalação existente

Este pacote cumulativo pode ser aplicado sobre o Harri Fut 3.0, 3.1 ou 3.2. Extraia e substitua os arquivos nos mesmos caminhos no repositório. O pacote omite `config.js` para preservar a configuração do seu Supabase. As carreiras já existentes permanecem no armazenamento do navegador.

## Harri Fut 4.4

- Placar compacto e fixo, minicampo com nomes, destaques separados para gol, cartões e cobranças; mapa de chutes, pausas selecionáveis, acréscimos, placar de agregado e disputa narrada de pênaltis. O pós-jogo abre nos destaques e oferece estatísticas e narração completa em abas.
- Os gols e cartões com registro nominal na simulação entram nas estatísticas da competição. O jogo ainda reconstrói estatísticas em partidas sem eventos nominais. A disciplina entre partidas, as bolas paradas completas e a arbitragem do modo 2D têm cobertura parcial.
- Os convites de carreira consideram nível, desempenho, acessos, títulos e reputação. O clube interessado precisa estar em patamar compatível. Convites antigos podem ser substituídos ao procurar uma proposta nova.
- Elencos de referência de 241 clubes no arquivo de dados, com 6.979 nomes na fonte antes dos cortes posicionais do jogo. OVR é simulado. O Comercial-SP tem três nomes confirmados na referência de 22/11/2026. O jogo completa lacunas com atletas fictícios identificados. As referências são recortes de fontes públicas, sem atualização ao vivo. A cobertura de todos os clubes e os vínculos 2027 ainda é parcial.

## Harri Fut 4.3

- **Copa Paulista** usa as inscrições e o formato da referência FPF 2026: 16 inscritos, quatro grupos com ida e volta, líderes nas quartas, segundos e terceiros no play-in e mata-mata em dois jogos. A lista-base traz o Comercial-SP e os clubes da edição consultada. Quando uma equipe do modelo deixa de ser elegível no save, o jogo procura substituta na classificação estadual disponível.
- **Copa Rio** usa a referência FERJ 2026: 24 inscritos, 16 na primeira fase, oito entrando nas oitavas, ida e volta e disputa de terceiro lugar. Os três primeiros disputam as indicações a Copa do Brasil, Série D e Copa Sul-Sudeste.
- As datas, chaves e adaptações nas temporadas futuras são simuladas. Critérios administrativos, licenciamento, regulamento futuro, disciplina oficial e algumas regras de mando e repasse ainda não são reproduzidos integralmente. Edições com partidas já disputadas preservam o formato do save.

## Harri Fut 4.1 (histórico)

- **Venda imediata** gera até três ofertas de clubes na hora. Escolha o comprador para creditar o orçamento e transferir o atleta. Os anúncios antigos mostram propostas ao reabrir a caixa. Nesta edição, vendas rápidas podem ser concluídas fora da janela. Compras ainda seguem a janela.
- **Copa Paulista** seleciona até oito clubes de cada divisão A1–A4 por classificação, com repasse e exclusão dos rebaixados da A4. Na simulação, equipes das Séries A e B nacionais cedem a vaga. Uma edição já iniciada preserva os participantes do save. Antes do torneio, a lista é uma projeção baseada na tabela atual.
- **Ao vivo** distribui o campo e a narração lado a lado no computador. O campo exibe marcadores táticos e estado do lance. No celular, a leitura continua vertical.

## Harri Fut 4.0

- **Início e calendário** mostram os próximos cinco jogos, um calendário mensal com placares e confrontos previstos, e adversário a definir em copas. A escalação é editável no modo Treinador. O Diretor acompanha a escalação em leitura.
- **Classificação** abre na próxima liga relevante do clube ou na sua liga principal. Inclui posição da última rodada, últimos cinco jogos, destaques do clube e legenda compacta de acessos, quedas e vagas. O catálogo de competições tem favoritos, clubes do save e filtro pelos 27 estados.
- **Estatísticas por competição** incluem gols, assistências, amarelos, expulsões, defesas e jogos sem sofrer gol. Há craque por partida, seleção da rodada, melhor do mês, craque e seleção da edição. Recordes do save têm filtro de idade. Cristiano Ronaldo aparece como referência histórica fixa de 950 gols oficiais em 25/10/2025, com fonte na tela.
- **Central Ao Vivo** exibe a trajetória resumida dos ataques por setor, lances revisáveis, escalação e estatísticas. Mantém as três velocidades, a entrada no 2D e a volta à narração. No modo Diretor, o técnico escolhe o onze por posição, nota e condição física, além de efetuar trocas durante a narração.
- **Mercado Rápido** separa Comprar, Vender, Observados e Propostas. Busca por nome ou clube em todo o catálogo de atletas jogáveis a partir de três letras. Apresenta salário de novos reforços, cobertura de elenco e custo de transferência. Uma venda pode receber oferta, recusa ou contraproposta.
- **Mercado de Técnicos** permite pesquisar, contratar, renovar e demitir, com salários, multas e interino. As notas e condições contratuais no jogo são simuladas.
- **Vagas nacionais e continentais** incluem preferência e repasse simulado da Copa Paulista, com entrada na Série D ou Copa do Brasil na virada de ano, além de uma fase preliminar simulada para a Libertadores. O jogo preserva as trocas entre divisões em suas pirâmides.

### Cobertura e limites

O catálogo combina as bases fornecidas pelo usuário. A cobertura de clubes, divisões, competições e regulamentos oficiais do mundo continua parcial. Os estaduais A1–A4 partem do recorte parcial de 2027. As duas copas usam os regulamentos oficiais de 2026 como referência, com inscrições e regras simuladas conforme os limites acima. O regulamento nacional completo, o formato oficial completo da Série D e todos os repasses possíveis da Copa do Brasil e das competições continentais estão pendentes.

Há 215 arquivos de escudo local e 298 arquivos SVG de bandeiras, incluindo as 27 unidades federativas brasileiras. Os clubes sem escudo correspondente usam brasão tipográfico. Os arquivos e referências de escudos ficam em `data/crests40.js`. Os escudos coletados da ESPN e do Wikimedia Commons identificam os clubes e são separados da arte original do jogo. Consulte os créditos e a origem em `licenses/creditos-4.0.md`. Os símbolos oficiais de todos os clubes e torneios ainda estão pendentes.

Elencos e técnicos têm referências reais onde disponíveis e preenchimento simulado onde necessário. As estatísticas nominais das partidas sem súmula são reconstruídas de modo determinístico a partir dos placares do save. O jogo preserva os gols e as assistências registrados do jogador nas novas partidas. A base real global de carreiras, os cartões e as defesas de súmula oficial, os empréstimos, uniformes oficiais, editor de regulamentos e modo mundial completo continuam pendentes.

## Publicar no GitHub Pages

1. Extraia o ZIP. Envie **todo o conteúdo extraído**, incluindo `.nojekyll`, para a raiz da branch de publicação. O `index.html` deve ficar na raiz junto das pastas `assets`, `css`, `data`, `js` e `vendor`.
2. No repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch que recebeu os arquivos e a pasta **/(root)**.
3. Abra o endereço exibido pelo GitHub Pages. O jogo é estático e dispensa compilação. O arquivo `config.js` da sua instalação continua fornecendo a conexão opcional com o Supabase.

Para testar localmente, execute `python -m http.server 8000` na pasta do jogo e abra `http://localhost:8000/`. A instalação da PWA e a primeira preparação para jogar offline exigem acesso inicial pelo endereço servido. O modo offline começa após a instalação do *service worker* e do cache de dados.

## Jogar

| Papel | Fluxo de carreira |
| --- | --- |
| Jogador | Escolher posição e clube, treinar, descansar, jogar ou simular, negociar propostas na janela, evoluir e receber convocações simuladas. Inclui família, compras, redes sociais, imprensa e estatísticas. |
| Treinador | Definir formação e estilo, escalar e trocar titulares, treinar, contratar, negociar saídas, solicitar investimentos, dirigir a equipe em 2D ou simular. A diretoria avalia pedidos após avanço no calendário. |
| Diretor de Futebol | Assumir ou fundar clube, gerir o orçamento, aprovar projetos diretamente, contratar e vender atletas, acompanhar partidas em 2D ou simular. |

Na **Partida**, use as setas ou WASD para mover, Espaço para chutar, X para passar e Q para trocar o atleta no modo Treinador. No celular, use os botões exibidos na partida. O Diretor acompanha os dois times controlados pela IA.

O jogo tem nove espaços locais, três por papel. O **Modo Editor** cadastra clubes para novas carreiras no navegador. Em **Ajustes**, exporte o progresso em JSON. Para restaurar, abra um espaço do mesmo papel, escolha o arquivo e confirme a substituição do progresso daquele espaço. Os saves anteriores preservam o perfil, o progresso pessoal e os campeões registrados na antiga estrutura integrada. As rodadas da temporada em andamento são recalculadas pelo calendário novo. Em **Elencos**, use `modelo-elencos.json` para importar jogadores de sua fonte.

## Atualização 3.2

- Projetos mostram benefícios atuais e do próximo nível. O nível efetivo máximo é 5, também em carreiras salvas com níveis antigos acima do teto. O saldo já registrado é preservado.
- O extrato separa a bilheteria normal do bônus de estádio em partidas como mandante.
- Compare até três reforços da oferta do mês por posição, idade, overall, titular de referência e saldo estimado após cada compra.
- A base informa quando as duas promoções da temporada já foram usadas.

## Atualização 3.1

O pacote incremental é para instalações que já têm o Harri Fut 3.0. Envie os arquivos aos mesmos caminhos no repositório e mantenha seu `config.js`. Esta atualização usa as carreiras existentes.

- **Estatísticas** de gestão com campanha, saldo de transferências, orçamento e estrutura.
- **Mercado e Elencos** com busca e filtro por posição. A busca do mercado cobre os atletas disponíveis na oferta do mês.
- **Escalação** no Início, no pré-jogo e em Gestão, com titulares por posição e lista de reservas. Vale para Treinador e Diretor.
- **Campeonatos** mostra as competições do seu clube e atalhos. Busque diretamente pelo nome ou use filtros de tipo e estado. O catálogo continua sendo parcial e alguns participantes são simulados.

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
- Alguns estaduais e divisões incluem clubes fictícios. Os elencos são gerados pelo jogo ou vêm da importação do usuário. Clubes sem imagem de escudo usam iniciais. Bandeiras e os escudos cobertos são arquivos locais. Uniformes oficiais completos estão pendentes.
- O 2D permite 7 × 7 e 11 × 11. A narração usa escalação, mudanças táticas e substituições do Treinador. Arbitragem completa, replay e troca nominal no próprio campo 2D estão pendentes.
- O mercado e os investimentos usam valores virtuais. O progresso começa local. O login e o backup manual são opcionais e precisam de um Supabase próprio. A sincronização automática e a atualização automática das bases estão pendentes.

## Verificação

Os testes de navegador estão em `tests/navegador.py` e `tests/edicao30.py`. Eles cobrem o editor, os três papéis, escalação e preparação do Treinador, solicitações e investimentos, importação de elenco, negociação, Phaser, conclusão da partida, temporada e histórico, backup e restauração, PWA offline e largura da tela móvel.

Para reproduzir, instale Playwright para Python e seu Chromium e execute `python tests/navegador.py` e `python tests/edicao30.py`. A variável opcional `HARRI_CHROMIUM` aponta para um executável Chromium já instalado.

O script `tools/importar.py` regenera as bases a partir dos quatro repositórios extraídos e do JSON paulista. O ZIP inclui as bases já processadas.
