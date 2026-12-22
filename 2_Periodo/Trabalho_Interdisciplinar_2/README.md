# Hub de Estudos

## Informações gerais

* **Disciplina:** TI II — Trabalho Interdisciplinar II: Front-End
* **Ano/Semestre:** 2026/2

## Alunos integrantes da equipe

* Gustavo Martins de Ávila
* Gustavo Henrique Santos e Silva
* Arthur Victor Alves
* Lucas Coelho Diniz
* Henrique Temponi Maia
* Guilherme Lino de Castro Souza

## Professores responsáveis

* Marcos André Silveira Kutova
* Rommel Vieira Carneiro

## Resumo

O Hub de Estudos é uma plataforma web que centraliza estudos, dúvidas e monitoria do curso de Ciência da Computação da PUC Minas. Ela reúne em um único ambiente os materiais de estudo, a busca por palavra-chave, a triagem de dúvidas e os relatórios para a equipe de ensino.

A fase de estratégia (pesquisa com alunos, personas, histórias de usuário, User Story Map e protótipo navegável) está documentada em [`docs/files/07_Documentacao_do_Projeto.pdf`](docs/files/07_Documentacao_do_Projeto.pdf), com a apresentação em [`docs/files/08_Apresentacao_do_Projeto.pptx`](docs/files/08_Apresentacao_do_Projeto.pptx). Os artefatos de todas as entregas, da Matriz CSD ao planejamento da Sprint 3, estão em [`docs/files`](docs/files); a maioria é numerada na ordem das entregas.

## Problema

Estudantes de computação perdem tempo e se frustram ao procurar informação de estudo confiável e específica. As ferramentas existem (Canvas, biblioteca, IA), mas estão dispersas e mal indexadas: a busca fica presa a títulos e não ao conteúdo, e referências essenciais muitas vezes só aparecem por indicação de um professor. A equipe de ensino também não tem uma visão consolidada das dificuldades da turma.

O público-alvo são alunos de graduação em Ciência da Computação e cursos afins, monitores e professores.

## Solução proposta

Uma aplicação web que centraliza os recursos de estudo, reduz o tempo do aluno para achar informação confiável e dá à equipe de ensino uma visão das dúvidas da turma. As principais funcionalidades são (a marca diz o que foi entregue no site final):

* catálogo centralizado de estudos (RF-04) e busca por palavra-chave (RF-11) — **entregue**, com filtros de matéria, tipo e período (o filtro por tema do RF-04 não existe; o tema entra só na busca);
* triagem de dúvidas por IA com escalonamento para o monitor (RF-05, RF-10, RF-02) — **em parte**: o cadastro de dúvidas e uma triagem simples, sem IA, foram entregues; a IA e o encaminhamento ao monitor ficaram de fora;
* exercícios resolvidos no próprio site (RF-01) — **ficou de fora**: o site só mostra a correção de atividades que já vieram corrigidas no banco;
* dúvidas consolidadas e relatório para o professor (RF-07, RF-08) — **em parte**: "Minhas dúvidas" com a situação de cada uma e o relatório da turma, só para o professor; o monitor não vê o relatório nem as dúvidas da turma;
* calendário, mensagens e notificações (RF-17, RF-03, RF-06), mais os horários da monitoria (RF-13) — **em parte**: o calendário e os horários da monitoria foram entregues; mensagens e notificações ficaram de fora.

O site também entregou publicar estudos, enquetes de aulão e desempenho do aluno. A lista completa está em [Funcionalidades](docs/README.md#funcionalidades), e o que ficou de fora, em [O que ficou de fora](#o-que-ficou-de-fora).

## Arquitetura da solução

* **Front end:** páginas em HTML, CSS e JavaScript em [`codigo/public`](codigo/public), com as telas montadas via JavaScript (DOM). O protótipo navegável está publicado no GitHub Pages.
* **Back end:** [JSON Server](https://github.com/typicode/json-server) sobre Node.js, que serve os arquivos do site e uma API REST a partir de [`codigo/db/db.json`](codigo/db/db.json) (`npm start`, porta 3000). O [`servidor.js`](servidor.js) põe o login e as permissões por cargo na frente da API. Os detalhes de execução estão em [`codigo/README.md`](codigo/README.md).
* **Modelo de dados:** modelo conceitual (MER) em [`docs/images`](docs/images):
  [visão geral](docs/images/00_modelo_visao_geral.png) ·
  [usuários e preferências](docs/images/01_modelo_usuarios_e_preferencias.png) ·
  [matérias, turmas e cargos](docs/images/02_modelo_materias_turmas_e_cargos.png) ·
  [Canvas, notas e calendário](docs/images/03_modelo_canvas_notas_e_calendario.png) ·
  [temas e conteúdos](docs/images/04_modelo_temas_e_conteudos.png) ·
  [dúvidas e monitoria](docs/images/05_modelo_duvidas_e_monitoria.png) ·
  [enquetes e aulões](docs/images/06_modelo_enquetes_e_auloes.png) ·
  [mensagens e notificações](docs/images/07_modelo_mensagens_e_notificacoes.png) ·
  [avaliações do Hub](docs/images/08_modelo_avaliacoes_do_hub.png)
* **Fluxo das páginas por cargo:**
  [visitante](docs/images/11_fluxo_visitante.png) ·
  [aluno](docs/images/12_fluxo_aluno.png) ·
  [dúvida](docs/images/13_fluxo_duvida.png) ·
  [monitor](docs/images/14_fluxo_monitor.png) ·
  [professor e coordenação](docs/images/15_fluxo_professor.png)

## Tecnologias utilizadas

* **Linguagens:** HTML, CSS e JavaScript
* **Frameworks/Bibliotecas:** Bootstrap 5.3.3 (CSS e JS, pelo CDN jsDelivr) no front end; JSON Server 0.17.4 (Node.js) no back end
* **Banco de dados:** JSON Server (`codigo/db/db.json`), com cópia opcional em PostgreSQL (Neon)
* **Ferramentas:** Git e GitHub, GitHub Pages ([protótipo publicado](https://mavilaa.github.io/hub-estudos-prototipo/prototipo.html)), Miro ([quadro do projeto](https://miro.com/app/board/uXjVHyQRnCk=/?share_link_id=422860542337))

## Limitações conhecidas

O site está publicado no Render, no plano gratuito: <https://hub-de-estudos-d8m6.onrender.com>. Isso traz duas limitações.

* **Os dados do site dependem da variável `DATABASE_URL`.** O disco do plano gratuito do Render volta ao `db.json` do repositório a cada deploy e reinício, e o serviço dorme depois de um tempo sem visitas. Com a variável definida, o banco é copiado para um PostgreSQL (Neon) e sobrevive ao reinício; sem ela, contas, dúvidas, eventos e votos se perdem. [Detalhes](docs/README.md#persistência-dos-dados-no-plano-gratuito).
* **O limite de tentativas por endereço IP pode valer para todos juntos.** Os limites de senhas erradas e de cadastros contam por endereço IP, lido do cabeçalho do proxy do Render. Isso não foi testado no Render: com a configuração errada, ou na mesma rede da PUC, todos dividem a mesma contagem e uma turma inteira pode travar o login por 15 minutos. [Detalhes](docs/README.md#limite-de-tentativas-por-endereço-ip-compartilhado).

## O que ficou de fora

Itens prometidos nesta capa, na documentação da fase de Estratégia ([`07_Documentacao_do_Projeto.pdf`](docs/files/07_Documentacao_do_Projeto.pdf)) ou no protótipo que não foram cumpridos no site:

* [Triagem de dúvidas por IA com escalonamento para o monitor](docs/README.md#1-triagem-de-dúvidas-por-ia-com-escalonamento-para-o-monitor): não há IA, e a triagem não mostra materiais relacionados.
* [Tela do monitor para ver a fila e responder dúvidas](docs/README.md#2-tela-do-monitor-para-ver-a-fila-e-responder-dúvidas): só o professor responde, pelo relatório de dúvidas, que não abre para o monitor.
* [Mensagens e notificações](docs/README.md#3-mensagens-e-notificações): existem só no protótipo.
* [Exercícios resolvidos no próprio site](docs/README.md#4-exercícios-resolvidos-no-próprio-site): não há cadastro nem resolução de exercícios.
* [Da enquete ao aulão no calendário](docs/README.md#5-da-enquete-ao-aulão-no-calendário): encerrar a enquete não marca o aulão no calendário.
* [Professor lançar notas e faltas](docs/README.md#6-lançamento-de-notas-e-faltas-pelo-professor): não há tela para isso; as notas são as de exemplo.
* [Trocar ou recuperar a senha](docs/README.md#7-trocar-ou-recuperar-a-senha): não há tela nem rota para isso.
* [Comentários, favoritos e progresso nos materiais](docs/README.md#8-comentários-favoritos-e-progresso-nos-materiais): as listas existem no banco, mas nenhuma tela grava nelas.
* [Quadro de tarefas de estudo](docs/README.md#9-quadro-de-tarefas-de-estudo): o RF-12 não tem nada no código.
* [Calendário importado do Canvas](docs/README.md#10-calendário-importado-do-canvas): o calendário mostra só os eventos cadastrados no site.
* [Perfil, configurações e cargos](docs/README.md#11-perfil-configurações-e-cargos): não há essas páginas, e o professor não muda o cargo de ninguém.

## Histórico de versões

| Versão | Data    | Descrição                                                                                                  |
| ------ | ------- | ---------------------------------------------------------------------------------------------------------- |
| 1.0    | 2026-09 | Entrega da fase de Estratégia (Design Thinking): pesquisa, personas, requisitos, wireframes, protótipo, apresentação e documentação.     |
| 1.1    | 2026-09 | Protótipo organizado em `css/` e `js/`.                                                                     |
| 1.1.1  | 2026-10 | Modelo conceitual e fluxo das páginas por cargo.                                                            |
| 1.2    | 2026-10 | Repositório no padrão do template da disciplina (`codigo/`, `docs/`, `CITATION.cff` e capa deste README).   |
| 1.3    | 2026-10 | Sprint 1 da implementação (cadastros): cadastro de estudos e conteúdos, cadastro de eventos do calendário, enquetes de aulão e publicar estudos; documentação da Sprint 1 e planejamento da Sprint 2. |
| 1.4    | 2026-10 a 2026-11 | Sprint 2 (apresentações): calendário acadêmico com próximas entregas e filtros, catálogo de estudos com login por cargo e página inicial, relatório de dúvidas, enquetes gravadas no JSON Server, tema Bootstrap da equipe e planejamento da Sprint 3. |
| 1.5    | 2026-11 | Sprint 3 (integração): pull requests #6, #8, #9, #10 e #11 e o branch de Guilherme Lino na master; banco único da equipe; login comum em todos os módulos; horários da monitoria; desempenho do aluno; página inicial com um cartão por funcionalidade; `servidor.js` com login e permissões por cargo. |
