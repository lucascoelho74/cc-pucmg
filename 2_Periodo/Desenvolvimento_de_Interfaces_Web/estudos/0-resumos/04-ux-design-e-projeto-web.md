# UX Design e Projeto Web

> Fonte: DIW 210.

## 1. User Experience (UX)

**UX** abrange as áreas que analisam e projetam produtos **a partir da perspectiva do usuário**:
- Arquitetura da Informação
- Design de Interação
- Interação Humano-Computador (IHC)
- Visual Design
- Usabilidade

### 7 fatores que influenciam a UX

| Fator | Significado |
|---|---|
| **Useful** | Útil |
| **Usable** | Usável |
| **Findable** | Encontrável |
| **Credible** | Confiável |
| **Desirable** | Desejável |
| **Accessible** | Acessível |
| **Valuable** | Gera valor |

### UX × UI

| UX (experiência) | UI (interface) |
|---|---|
| Interaction design | Visual design |
| Wireframes & prototypes | Colors (cores) |
| Information architecture | Graphic design |
| User research | Layouts |
| Scenarios (cenários) | Typography (tipografia) |

## 2. Processo de projeto: Design Thinking + Scrum

```
DESIGN THINKING (estratégia)                    SCRUM (implementação)
Imersão → Análise → Ideação → Prototipagem → Backlog do Produto → Backlog do Sprint → Sprint → Incremento funcionando
                                                         ↑______________________ ciclo _____________________|
```

### Design Thinking

| Entender | Explorar | Materializar |
|---|---|---|
| Relacionar dúvidas, certezas e suposições sobre o problema | Gerar ideias de solução | Montar protótipos das ideias priorizadas |
| Mapear o público-alvo | Descrever as ideias levantadas | Testar com usuários e ajustar |
| Entrevistar os principais *stakeholders* | Priorizar e identificar as mais interessantes | Implementar as ideias prototipadas e aprovadas pelo usuário |
| Identificar as **personas** | Detalhar as ideias principais | |
| Compreender as personas (processo de **empatia**) | | |

### Scrum

- **Papéis**: Product Owner, Scrum Master, Equipe de Desenvolvimento
- **Product Backlog**: itens ordenados por prioridade
- **Sprint Scope** (backlog do sprint): parte do backlog escolhida para o sprint
- **Sprint**: iteração de **1 a 4 semanas**, com **standup diário**
- Resultado: **software entregável** (*releasable*)

## 3. Usabilidade

Característica de produtos interativos que assegura **facilidade de adaptação e de uso**, sendo ao mesmo tempo **eficaz e agradável** para o usuário.

### Metas de usabilidade

| Meta | Descrição |
|---|---|
| Eficácia | Ser eficaz; atender aos objetivos especificados |
| Eficiência | Ser eficiente no uso |
| Segurança | Ser seguro; sem desconforto no uso |
| Utilidade | Ter boa utilidade |
| Capacidade de aprendizado | Ser fácil de aprender |
| Capacidade de memorizar | Ser fácil de lembrar como usar |

### 10 Heurísticas de Nielsen

- Visibilidade do status do sistema
- Correspondência entre o sistema e o mundo real
- Controle e liberdade do usuário
- Consistência e padrões
- Prevenção de erros
- Reconhecimento em vez de recordação
- Ajudar os usuários a reconhecerem e se recuperarem de erros
- Flexibilidade e eficiência de uso
- Estética e design minimalista
- Ajuda e documentação

**Heurística**: regra, simplificação ou aproximação que reduz/limita a busca por soluções em domínios difíceis e pouco compreendidos.

## 4. Acessibilidade

Característica ligada à noção de **acesso** a um produto ou serviço (de transporte público a TI).

**WCAG 2.1** (*Web Content Accessibility Guidelines*, do **W3C**): **4 princípios → 13 recomendações → 78 critérios de sucesso**.

| Princípios | Recomendações |
|---|---|
| **Perceptível** | Alternativas em texto · Multimídia baseada em tempo · Adaptável · Discernível |
| **Operável** | Acessível por teclado · Tempo suficiente · Ataques epilépticos · Navegável · Modalidade de entrada |
| **Compreensível** | Legível · Previsível · Assistência na entrada |
| **Robusto** | Compatível |

- **Níveis de conformidade A, AA e AAA**: indicam o nível de cada critério de sucesso, relacionado à complexidade de aplicação e ao benefício.
- Na prática: `alt` em imagens (`02-html.md`) e contraste de cores (abaixo).

## 5. Layout, tipografia e cores

### Layout

- **Proporção áurea**: dividir a página em grade de **1/3 e 2/3**; a mesma razão pode ser repetida dentro das seções, quantos níveis quiser.
- **O conteúdo deve ter prioridade** e a página precisa de **equilíbrio visual**: elementos distribuídos entre esquerda e direita parecem equilibrados; uma coluna pesada demais deixa o layout desproporcional.

### Cores

- **Círculo cromático**: cores primárias, secundárias e terciárias.
- **Harmonias**: complementares, análogas, tríade, semi-complementares, tetraédricas, em quadrado. Ferramenta: **Adobe Color**.
- **Contraste**: verificar a proporção entre texto e fundo (verificador da Adobe). Exemplo do slide: `#29548F` sobre `#8BB2D9` = **3,43 : 1** → reprovado para texto normal (≤ 17pt), aprovado para texto grande (≥ 18pt ou ≥ 14pt negrito) e para ícones/componentes gráficos. Referência WCAG AA: **4,5 : 1** para texto normal e **3 : 1** para texto grande e componentes.

## 6. Artefatos de projeto

| Artefato | O que é |
|---|---|
| **Personas** | Personagens fictícios criados a partir de pesquisa e observação de usuários reais. Representam motivações, desejos, expectativas e necessidades de um grupo |
| **Mapa da Jornada do Cliente** (*Journey Map*) | Ilustra visualmente o processo, as necessidades e as percepções do cliente durante seu relacionamento com a empresa |
| **Storyboard** | Usado no início para descrever cenários; esboços em papel de como o usuário progride na tarefa ao navegar no sistema ou usar o dispositivo |
| **Wireframe** | Telas rascunhadas com o layout de uma página ou funcionalidade; foca no que cada tela terá e onde fica cada coisa. Muito usado em websites |
| **User Flow** | Prototipagem do caminho que o usuário percorre no site para realizar uma tarefa (ou da experiência completa) |
| **Protótipo interativo** | Ferramenta dinâmica para validar uma ideia de interface com o usuário |
| **Mockup** | Protótipo de **alta fidelidade**, próximo do produto final; vende a ideia ou valida a proposta visual. Representa a estrutura da informação, mostra o conteúdo e demonstra funcionalidades de forma **estática** |
| **Site Map** | Mapa visual da organização e distribuição do conteúdo do site e dos caminhos de acesso (fluxo de navegação) |

Modelo de persona: nome, idade, hobby, trabalho, personalidade, sonhos · **objetos e lugares** (quais objetos físicos/digitais usa, quando, onde, como) · **objetivos-chave** (o que quer ao usar o serviço e por que precisa dele) · **como devemos tratá-la** (para que se sinta bem e feliz).

Exemplo de wireframe:
- Cabeçalho: logo do site, *ads box*, *slider*
- Conteúdo: *article box*, *side box* (pesquisa, redes sociais, categorias)
- Rodapé: *footer box* (dietas, depoimentos, eventos), *copyright box*

Tipos de User Flow: **task flow**, **flow chart**, **wire flow**, **screen flow**.

## 7. Ferramentas de projeto

Figma · Adobe XD · Mockplus · Miro · Marvel · NinjaMock · MockFlow · Moqups
