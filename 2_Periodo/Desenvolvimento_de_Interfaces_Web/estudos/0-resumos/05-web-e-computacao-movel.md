# Web e Computação Móvel

> Fonte: DIW 220. Implementação de grid responsivo: ver `06-bootstrap.md`.

## 1. Tipos de dispositivos

Classificados em dois eixos: **Pessoal ↔ Compartilhado** e **Portátil ↔ Estático** (Naismith et al., 2004).

| | Portátil | Estático |
|---|---|---|
| **Pessoal** | Telefones móveis, consoles de jogo, PDAs, tablets, laptops | Sistemas de resposta de sala de aula |
| **Compartilhado** | Quiosques | Videoconferência, quadros eletrônicos |

## 2. Tecnologias de desenvolvimento

| | **Nativas** | **Web** | **Híbridas** |
|---|---|---|---|
| Onde executa | SO específico (Android, iOS, Windows Phone) | Qualquer dispositivo com **navegador** | SOs suportados pelo framework usado |
| Desenvolvimento | Objective-C, Swift, linguagens .NET, Java | Cliente: HTML, JavaScript, CSS · Servidor: Java, .NET, PHP, Python, Ruby | Frameworks multiplataforma; parte nativa + parte Web (ou convertida para nativo) |
| Acesso a recursos do aparelho | **Total** (câmera, contatos, sensores…) | **Só o que o navegador expõe**; às vezes pede confirmação do usuário | **Parcial**, via framework |
| Distribuição | Download na loja de apps; instalada no aparelho | **Sem download/instalação** | Parte nativa pela loja; parte Web vem de um servidor e roda num navegador embutido |
| Dependência de Internet | — | **Essencial** | Para a parte Web |
| Exemplos | Apps de fábrica (Câmera, Telefone, Mensagens), Angry Birds | Sites com layout responsivo, Financial Times | LinkedIn, Facebook, Salesforce (mesmos recursos em várias plataformas) |

## 3. Responsividade

**Responsive Web Design (RWD)**: layout que **se adapta automaticamente** ao tamanho da tela do dispositivo, **priorizando o essencial** e ocultando ou rearranjando o resto. Exemplo: cnn.com.

Recursos envolvidos:
- **Viewport** e resolução de tela
- **Media queries**
- **Layouts flexíveis** (flexbox | grid)
- **Frameworks**: Bootstrap, Materialize, Zurb Foundation, TailwindCSS

Esboço mínimo de viewport + media query (ponto de ajuste em 768px):

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

```css
.linha  { display: flex; flex-wrap: wrap; }
.coluna { width: 100%; }                    /* telas pequenas: empilha */
@media (min-width: 768px) {
    .coluna { width: 50%; }                 /* a partir de 768px: 2 colunas */
}
```

### Tipos de layout

| Layout | Como funciona | Consequência |
|---|---|---|
| **Fixo** | Largura fixa em **pixels** (ex.: 960px) | Exige barra de rolagem em telas menores |
| **Fluido** | Larguras em **percentual** | Elementos são comprimidos em telas menores |
| **Adaptativo** | **Várias versões** do site, uma por dispositivo | Variações de layouts fixos |
| **Responsivo** | Mescla fluido + adaptativo em **um único site** | Usa **breakpoints** (pontos de ajuste); estrutura de visualização e navegação muda conforme a tela |

### Padrões de layout responsivo (Luke Wroblewski; implementados por Pete LePage)

| Padrão | Descrição |
|---|---|
| **Mostly Fluid** | Grade fluida com margens largas em telas grandes; reajustada quando a largura diminui |
| **Column Drop** | Várias colunas que vão sendo **empilhadas** até sobrar uma em telas estreitas; no desktop ocupa toda a área |
| **Layout Shifter** | Ajuste diferente para telas grandes, médias e pequenas; mais complexo (um projeto por tamanho) |
| **Off Canvas** | Oculta colunas conforme a largura diminui e deixa o usuário alternar entre elas |
| **Tiny Tweaks** | O mais simples: pequenos ajustes em poucos elementos numa única coluna |

## 4. Mobile First

Termo de **Luke Wroblewski**: priorizar os **dispositivos móveis** no projeto **antes** dos desktops.

| Aspecto dos dispositivos móveis | Resulta em |
|---|---|
| Crescimento da base de usuários | **Oportunidade** |
| Restrições dos dispositivos | **Foco** |
| Capacidades adicionais | **Inovação** |

Sequência: pensar a experiência do usuário no mobile → priorizar o conteúdo sobre a navegação → levar em conta as restrições do mobile → otimizar a aplicação para o mobile.

### Restrições

- Dificuldade de entrada e saída de informação
- Tamanho e resolução das telas
- Opções, custo e velocidade das conexões de rede
- Pouco armazenamento
- Baixa autonomia de bateria
- Baixo poder de processamento

### Capacidades dos dispositivos

| Recurso | Uso |
|---|---|
| Acelerômetro | Posicionamento e movimento |
| Giroscópio | Movimento em 360º |
| Bússola digital | Orientação de direção |
| Câmera (frontal e traseira) | Captura de vídeo e imagem |
| Microfone e alto-falante | Captura e emissão de áudio |
| Sensores multi-touch | Múltiplas interações |
| Sensor de proximidade | Detecção de objetos físicos |
| Sensor de luz ambiente | Percepção de claridade/escuridão |
| Localização | GPS, Wi-Fi, IP, triangulação de antena |
| Bluetooth | Conexão de dispositivos |
| NFC e leitores RFID | Comunicação com outros equipamentos |

### Tipos de experiência

| Tipo | Necessidade | Exemplos |
|---|---|---|
| **Lookup/Find** | Preciso de uma resposta, geralmente ligada à minha localização | Google Maps |
| **Explore/Play** | Tenho tempo para distrações | Spotify, games |
| **Check In/Status** | Preciso me atualizar sobre algo | Redes sociais, apps de bolsa, apps de saúde |
| **Edit/Create** | Preciso fazer algo agora que não pode esperar | Google Drive, Evernote |

### Vantagens

- Acesso preferencial e simplificado para usuários no mundo todo
- Mais possibilidades de UX graças às capacidades adicionais
- Melhor posição no ranking do Google (**SEO**)
- Dá mais **foco** ao projeto e ao usuário
