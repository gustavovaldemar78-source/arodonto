# Spec de Design Pixel-a-Pixel — AR Odontologia (Base: Layout BrightSmile)

> **Resumo do Objetivo**
> Reproduzir com fidelidade exata a estrutura, proporções, cores, espaçamentos, tipografia, bordas, sombras e hierarquia visual do layout de inspiração [`45b06ed7e250249bfd365987c1067ed0.jpg`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/inspiração/45b06ed7e250249bfd365987c1067ed0.jpg) (**BrightSmile Dental Care**, `962 × 1635 px`, fator de escala para desktop `1440 px` = `× 1,4969`), preenchendo **100% dos textos, números, serviços, profissionais, estrutura, planos credenciados, endereço, horários, contatos e imagens reais** extraídos de [`analise para colocar na spac.png`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/inspiração/analise%20para%20colocar%20na%20spac.png) (**AR Odontologia**, `1920 × 6053 px`, Curitiba/PR).

> **Convenção de Origem de Cada Conteúdo**
> - **[LITERAL AR]**: palavra, número ou dado copiado literalmente de `analise para colocar na spac.png`.
> - **[ADAPTADO AR]**: microcopy criada para encaixar informações reais da AR Odontologia nos slots visuais do layout `BrightSmile` sem inventar dados falsos.
> - **[DADO A CONFIRMAR]**: informação ausente no site antigo (ex.: notas de avaliação, porcentagens de satisfação, CNPJ, CRO dos dentistas, link real do Facebook) — **não publicar números fictícios** em produção.

---

## 1. Visão Geral do Sistema Visual & Tokens CSS

As cores e medidas abaixo foram amostradas diretamente dos pixels da imagem de inspiração (`962 × 1635 px`) e convertidas proporcionalmente para o viewport desktop padrão **`1440 px`** (com `container-max-width: 1200px`, margens laterais de `120px`).

### 1.1 Paleta de Cores — Layout Principal (Fidelidade `BrightSmile`)

| Token CSS | HEX | RGB | Uso Exato |
|---|---|---|---|
| `--color-primary` | `#186CF0` | `rgb(24, 108, 240)` | Botões CTA (`Agendar Consulta`, `Agendar Agora`, `Conhecer Equipe`, `Ligar`, `Enviar`), 2ª linha dos títulos H1/H2, item ativo da nav (texto + underline), ícones de check circular, preenchimento das barras de progresso |
| `--color-primary-alt` | `#1468F0` | `rgb(20, 104, 240)` | Variação de estado sólido / traço de ícones outline em destaque |
| `--color-primary-hover` | `#1059D1` | `rgb(16, 89, 209)` | Hover dos botões primários |
| `--color-primary-active` | `#0C4AB3` | `rgb(12, 74, 179)` | Estado pressed / active dos botões primários |
| `--color-navy` | `#071333` | `rgb(7, 19, 51)` | 1ª linha dos títulos H1/H2, wordmark, títulos de cards/serviços, números das estatísticas, rótulos de horário |
| `--color-navy-soft` | `#1C2947` | `rgb(28, 41, 71)` | Links do menu em repouso, labels de inputs |
| `--color-text-body` | `#5F6B7A` | `rgb(95, 107, 122)` | Parágrafos, descrições de serviços, textos de apoio da top bar |
| `--color-text-muted` | `#8E98A8` | `rgb(142, 152, 168)` | Placeholders de formulário, horários secundários, notas de rodapé |
| `--color-bg-white` | `#FFFFFF` | `rgb(255, 255, 255)` | Header principal, seção de Serviços, seção Quem Somos, seção Por Que Escolher, fundo de cards flutuantes e seção Planos Credenciados |
| `--color-bg-ice` | `#F4F8FF` | `rgb(244, 248, 255)` | Top Utility Bar, faixa de Estatísticas / Métricas, fundo do Rodapé |
| `--color-bg-ice-soft` | `#F8FBFF` | `rgb(248, 251, 255)` | Fundo sutil para seções alternadas adicionadas (`Nossos Dentistas`, `Fale Conosco`) |
| `--color-tint-blue` | `#EEF6FF` | `rgb(238, 246, 255)` | Fundo de pill badges (`Tratamento • Estética • Emergência`, `Quem Somos`, `Por Que Nos Escolher`), fundo dos quadrados arredondados de ícone de serviço |
| `--color-blob-blue` | `#E8F4FC` | `rgb(232, 244, 252)` | Formas orgânicas (blobs) atrás dos retratos recortados em `Quem Somos` e `Por Que Nos Escolher` |
| `--color-track` | `#EAF2FC` | `rgb(234, 242, 252)` | Trilha de fundo das barras de progresso |
| `--color-border` | `#E3EBF5` | `rgb(227, 235, 245)` | Borda de inputs, botão outline secundário (`Nossos Serviços`), cards de convênios |
| `--color-divider` | `#DCE8F7` | `rgb(220, 232, 247)` | Hairlines verticais de `1px` separando as 4 colunas da barra de Estatísticas e borda superior do footer |
| `--color-star` | `#F8C440` | `rgb(248, 196, 64)` | Estrelas de avaliação (somente se a clínica informar nota real verificada) |
| `--color-emergency` | `#E11D48` | `rgb(225, 29, 72)` | Uso pontual opcional para badge/cruz de `Emergência` (referência à cruz vermelha original da AR Odontologia — manter discreto para não quebrar a estética azul) |

### 1.2 Paleta Histórica da Marca AR Odontologia (Referência / Acentos Opcionais)

Cores extraídas de `analise para colocar na spac.png`. **Não substituem** a paleta `BrightSmile` acima, mas podem ser usadas como **acentos cirúrgicos opcionais** (ex.: faixa finíssima de `3px` no topo absoluto do site e barrinha de `4px` abaixo das fotos dos 3 dentistas):

| Origem na AR Odontologia | HEX | Uso Opcional Recomendado |
|---|---|---|
| Ciano da marca / barra superior / `Quem Somos` | `#02B8BF` | Barra de `4px` no card **Dr. André Romanelli** + 1/3 da hairline superior de `3px` |
| Azul da marca / barra superior / `Planos` | `#1990CE` | Barra de `4px` no card **Dr. Leonardo Youssef** + 1/3 da hairline superior de `3px` |
| Verde da marca / barra superior / stats antigas | `#07BC83` | Barra de `4px` no card **Dr. Jefferson Abe** + 1/3 da hairline superior de `3px` + ícone WhatsApp |
| Azul-escuro wordmark antigo | `#116089` | Apenas preservado dentro do arquivo do logotipo oficial AR (se mantido original) |
| Navy seções antigas (`Serviços` / `Contato`) | `#0F5978` / `#045184` | **Descontinuados** nas seções para manter fidelidade total ao fundo branco/gelo do `BrightSmile` |

### 1.3 Tokens CSS Prontos para Copiar

```css
:root {
  /* Cores principais — fidelidade exata BrightSmile */
  --color-primary: #186CF0;
  --color-primary-alt: #1468F0;
  --color-primary-hover: #1059D1;
  --color-primary-active: #0C4AB3;
  --color-navy: #071333;
  --color-navy-soft: #1C2947;
  --color-text-body: #5F6B7A;
  --color-text-muted: #8E98A8;

  /* Superfícies */
  --color-bg-white: #FFFFFF;
  --color-bg-ice: #F4F8FF;
  --color-bg-ice-soft: #F8FBFF;
  --color-tint-blue: #EEF6FF;
  --color-blob-blue: #E8F4FC;
  --color-track: #EAF2FC;

  /* Bordas e divisórias */
  --color-border: #E3EBF5;
  --color-divider: #DCE8F7;

  /* Acentos opcionais da marca AR Odontologia */
  --ar-cyan: #02B8BF;
  --ar-blue: #1990CE;
  --ar-green: #07BC83;
  --ar-wordmark: #116089;
  --color-star: #F8C440;

  /* Tipografia */
  --font-display: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
  --font-body: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;

  /* Layout */
  --container-max: 1200px;
  --container-px-desktop: 120px;
  --container-px-tablet: 40px;
  --container-px-mobile: 20px;
  --gutter: 24px;

  /* Raios de borda */
  --radius-sm: 8px;     /* Inputs e botões secundários */
  --radius-md: 10px;    /* Botões CTA principais */
  --radius-lg: 14px;    /* Card de prova social, caixas de ícone */
  --radius-xl: 18px;    /* Hero Booking Card, Appointment Card, cards de foto */
  --radius-2xl: 20px;   /* Cards de estrutura, mapa e container de formulário */
  --radius-pill: 9999px;/* Badges pill, barras de progresso, fotos circulares */

  /* Sombras (baseadas na sombra azulada suave do BrightSmile) */
  --shadow-card: 0 20px 50px -12px rgba(7, 19, 51, 0.08), 0 4px 16px -4px rgba(24, 108, 240, 0.06);
  --shadow-float: 0 12px 32px -8px rgba(7, 19, 51, 0.10), 0 2px 8px rgba(24, 108, 240, 0.06);
  --shadow-btn: 0 8px 20px -4px rgba(24, 108, 240, 0.35);
  --shadow-soft: 0 10px 30px -10px rgba(7, 19, 51, 0.06);
}
```

---

## 2. Tipografia Exata

A fonte na referência `BrightSmile` é uma **sans-serif geométrica humanista** de alta legibilidade, com `o` quase circular, `a` de dois andares, `S` aberto e peso bold limpo sem ser excessivamente largo. A correspondência mais fiel no Google Fonts é **`Plus Jakarta Sans`** (pesos `400`, `500`, `600`, `700`, `800`).

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

| Estilo | Ref `962px` | Desktop `1440px` | Mobile `390px` | Peso | Line-height | Letter-spacing | Cor Padrão |
|---|---|---|---|---|---|---|---|
| **H1 (Hero — 2 linhas)** | `42px` (cap `31px`) | `60px`–`62px` | `36px` | `800` | `1.12` | `-0.03em` | Linha 1: `#071333` / Linha 2: `#186CF0` |
| **H2 (Seções — 2 linhas)** | `32px` (cap `25px`) | `46px` | `30px` | `800` | `1.15` | `-0.025em` | Linha 1: `#071333` / Linha 2: `#186CF0` |
| **H3 (Card Agendamento)** | `18px` | `26px` | `22px` | `700` | `1.22` | `-0.02em` | `#071333` |
| **H4 (Card Serviço / Dentista)** | `13px` | `19px` | `18px` | `700` | `1.30` | `-0.01em` | `#071333` |
| **Número Estatística** | `18px` | `28px` | `26px` | `800` | `1.15` | `-0.02em` | `#071333` (`tabular-nums`) |
| **Número Proof Card Hero** | `15px` | `22px` | `18px` | `800` | `1.10` | `-0.02em` | `#071333` (`tabular-nums`) |
| **Corpo Principal (Hero/About)** | `12px` | `17px` | `15px` | `400` | `1.62` | `0` | `#5F6B7A` |
| **Corpo Card / Descrição** | `10.5px` | `14.5px` | `14px` | `400` | `1.55` | `0` | `#5F6B7A` |
| **Nav Link** | `10.5px` | `15px` | `16px` | `500` / `600` (ativo) | `1.0` | `0` | `#1C2947` / ativo `#186CF0` |
| **Pill Badge** | `9.5px` | `13px` | `12px` | `600` | `1.0` | `0.01em` | `#186CF0` (ou `#0F52BA`) |
| **Label Input / Horário** | `9.5px` | `13.5px` | `13px` | `600` | `1.30` | `0` | `#071333` |
| **Input Texto / Placeholder** | `9.5px` | `14px` | `15px` | `400` | `1.40` | `0` | Texto `#071333` / Placeholder `#8E98A8` |
| **Botão CTA** | `10.5px` | `15px` | `15px` | `600` | `1.0` | `0.005em` | `#FFFFFF` (ou `#186CF0` no outline) |
| **Top Utility Bar** | `9.5px` | `13px` | `12px` | `500` | `1.0` | `0.005em` | `#4E5D70` |
| **Wordmark Marca** | `18px` | `24px` | `20px` | `700` | `1.05` | `-0.02em` | `#071333` |
| **Wordmark Subtítulo** | `7.5px` | `10px` | `9px` | `600` | `1.0` | `0.26em` | `#4E5D70` (`UPPERCASE`) |

> **Regra de ouro**: em todos os números (`7`, `967`, `18`, `5`, telefones, horários), aplicar `font-variant-numeric: tabular-nums;`.

---

## 3. Grid, Dimensões e Mapa Geral de Seções

### 3.1 Tabela Comparativa de Alturas e Larguras (`962px` ref vs. `1440px` desktop)

| # | Seção | Origem do Design | Conteúdo AR Odontologia | Altura Ref (`962px`) | Altura Desktop (`1440px`) | Fundo |
|---|---|---|---|---|---|---|
| 0 | **Hairline Tricolor (Opcional)** | Marca AR | Ciano `#02B8BF` · Azul `#1990CE` · Verde `#07BC83` | — | `3px` (opcional) | Gradiente / 3 blocos |
| 1 | **Top Utility Bar** | `BrightSmile` | Tel/WhatsApp `(41) 4111-2228`, Endereço Curitiba/PR, Horários | `31px` | `46px` | `#F4F8FF` |
| 2 | **Header / Navbar** | `BrightSmile` | Logo AR Odontologia + 6 links + CTA `Agendar Consulta` | `63px` | `94px` | `#FFFFFF` |
| 3 | **Hero + Card Agendamento** | `BrightSmile` | Pilares + H1 + Texto literal + Dentista + Proof Card (`967`) + Barra agendamento | `447px` | `669px` (`min-height`) | `#FFFFFF` → foto à direita |
| 4 | **Faixa de 4 Pilares** | `BrightSmile` | 3 pilares do hero antigo AR + 1 pilar real (`18 Convênios`) | `204px` | `305px` | `#FFFFFF` |
| 5 | **Nossos Serviços (6 cards)** | Extensão fiel `BrightSmile` | Todos os **6 serviços reais** da AR Odontologia (`3 × 2`) | *(nova)* | `~560px` | `#F8FBFF` |
| 6 | **Quem Somos + Estrutura** | `BrightSmile` (`About`) | Texto literal + blobs + 2 fotos circulares + checks reais + **3 fotos Estrutura** | `400px` (+galeria) | `~600px` (+`280px` galeria) | `#FFFFFF` |
| 7 | **Nossos Dentistas (Equipe)** | Extensão fiel `BrightSmile` | **Dr. André Romanelli**, **Dr. Leonardo Youssef**, **Dr. Jefferson Abe** | *(nova)* | `~560px` | `#F8FBFF` |
| 8 | **Por Que Nos Escolher + Card Horários** | `BrightSmile` (`Why`) | Copy + indicadores reais + dentista c/ arcada + Card Agendamento/Horários | `379px` | `567px` | `#FFFFFF` |
| 9 | **Barra de Estatísticas (4 métricas)** | `BrightSmile` (`Stats`) | **`7`** · **`967`** · **`18`** · **`5`** | `111px` | `166px` | `#F4F8FF` |
| 10 | **Banner Macro de Sorriso** | Site AR original | Close macro de sorriso saudável com espelho odontológico | *(nova)* | `360px`–`400px` | Foto full-bleed |
| 11 | **Planos Credenciados (18 logos)** | Extensão fiel `BrightSmile` | Todos os **18 convênios reais** (`6 × 3`) | *(nova)* | `~520px` | `#FFFFFF` |
| 12 | **Fale Conosco (Endereço + Mapa + Form)** | Extensão fiel `BrightSmile` | Endereço, horários, tel/WhatsApp, Google Maps Curitiba + Form `Nome/Email/Assunto` | *(nova)* | `~560px` | `#F8FBFF` |
| 13 | **Footer Minimalista + Voltar ao Topo** | Extensão fiel `BrightSmile` | Logo, links, Facebook, copyright corrigido, botão `^` | *(nova)* | `~260px` | `#F4F8FF` |

> **Container Desktop**: `max-width: 1200px` (na ref `962px`, o conteúdo ocupa de `x=80` a `x=882`, ou seja `802px`, que multiplicado por `1,4969` dá exatamente **`1200,5px`** com margem lateral exata de **`120px`**!).

### 3.2 Fluxo de Seções (Arquitetura da Página)

```mermaid
flowchart TD
    A["1. Top Utility Bar (Tel · Endereço · Horários)"] --> B["2. Navbar Sticky (Logo AR · 6 Links · Agendar Consulta)"]
    B --> C["3. Hero (Pill 3 Pilares · H1 · Texto AR · Dentista + Proof Card 967 · Barra Agendamento)"]
    C --> D["4. Faixa 4 Pilares (Tratamento · Estética · Emergência · 18 Convênios)"]
    D --> E["5. Nossos Serviços (6 cards reais: 3x2)"]
    E --> F["6. Quem Somos (Layout About + Blobs + 2 Fotos Circulares + 4 Checks) + Galeria 3 Fotos Estrutura"]
    F --> G["7. Nossos Dentistas (3 cards: Dr. André · Dr. Leonardo · Dr. Jefferson)"]
    G --> H["8. Por Que Nos Escolher + Dentista c/ Arcada + Card Horários & Ligar"]
    H --> I["9. Barra de Estatísticas (7 Anos · 967 Clientes · 18 Convênios · 5 Membros)"]
    I --> J["10. Banner Full-Width (Macro Sorriso c/ Espelho)"]
    J --> K["11. Planos Credenciados (Grid 6x3 com os 18 Logos)"]
    K --> L["12. Fale Conosco (Endereço · Horários · Form Nome/Email/Assunto · Mapa Parolin)"]
    L --> M["13. Footer (Logo · Links · Facebook · Copyright AR · Botão Topo)"]
```

---

## 4. Especificação Detalhada Seção por Seção

---

### Seção 0 — Hairline Tricolor Opcional da Marca AR (`height: 3px`)
- **Decisão**: O `BrightSmile` **não** possui faixa superior colorida. Para fidelidade **100%** ao mockup, deixar omitida. Caso o cliente queira manter a assinatura visual histórica da AR Odontologia, aplicar uma linha sutil de `3px` no topo absoluto (`position: relative; width: 100%; height: 3px;`), dividida em 3 partes iguais (`33.33%`): `#02B8BF` · `#1990CE` · `#07BC83`.

---

### Seção 1 — Top Utility Bar
- **Medidas**: altura `31px` (ref) → **`46px`** (desktop `1440px`), largura `100%`, fundo `#F4F8FF`, sem borda inferior.
- **Alinhamento**: `display: flex; justify-content: space-between; align-items: center;` dentro do container de `1200px`.
- **Itens (esquerda — `gap: 28px`)**:
  1. Ícone telefone outline (`15px`, `#186CF0`, stroke `1.75px`) + **`(41) 4111-2228`** *(Tel / WhatsApp — **[LITERAL AR]**)*
  2. Ícone pin de mapa outline (`15px`, `#186CF0`, stroke `1.75px`) + **`Av. Da República, Nº 4180, Sala 32 - Parolin, Curitiba, PR`** *(**[LITERAL AR]** — no mobile ou telas `<1200px`, abreviar para `Av. Da República, 4180 - Parolin, Curitiba/PR`)*
- **Item (direita)**:
  3. Ícone relógio outline (`15px`, `#186CF0`, stroke `1.75px`) + **`Seg - Sex: 09:00 - 19:00 | Sáb: 09:00 - 14:00`** *(**[LITERAL AR]**)*
- **Interações**: telefone abre `tel:+554141112228` (com opção de tooltip WhatsApp `https://wa.me/554141112228`); endereço rola até `#contato`.

---

### Seção 2 — Header / Navbar Principal
- **Medidas**: altura `63px` (ref) → **`94px`** (desktop `1440px`), fundo `#FFFFFF`, `position: sticky; top: 0; z-index: 50;`, ao rolar recebe `border-bottom: 1px solid #E3EBF5;` e leve `backdrop-filter: blur(8px); background: rgba(255,255,255,0.96);`.
- **Coluna Esquerda — Logo AR Odontologia (`w: ~228px` em `1440px`)**:
  - **Símbolo**: ícone de dente em traço azul (`42px × 42px` em `1440px`) contendo o monograma oficial **A / R** da AR Odontologia (preservar a identidade da marca, porém em versão limpa/vetorial SVG, sem fundo branco quadrado!). *Alternativa*: manter o logo original AR Odontologia (`#116089`) com altura de `52px` sem distorcer.
  - **Wordmark** (seguindo exatamente o empilhamento de 2 linhas de `BrightSmile DENTAL CARE`):
    - Linha 1: **`AR Odontologia`** (`24px`, `700`, `#071333`, tracking `-0.02em`)
    - Linha 2: **`CONSULTÓRIO ODONTOLÓGICO`** ou **`ODONTOLOGIA`** (`9.5px`, `600`, `#4E5D70`, `letter-spacing: 0.24em`, uppercase) *(**[LITERAL AR]**: "AR Odontologia é um consultório odontológico")*
- **Coluna Centro — Navegação (`gap: 32px` em `1440px`)**:
  - Todos os **6 itens reais** do menu da AR Odontologia **[LITERAL AR]**:
    1. `Home` *(ativo: `#186CF0`, `font-weight: 600`, underline de `2px` azul `#186CF0` com `padding-bottom: 8px` e largura exata da palavra, exatamente como no `BrightSmile`)*
    2. `Quem Somos` → `#quem-somos`
    3. `Serviços` → `#servicos`
    4. `Equipe` → `#equipe`
    5. `Planos Credenciados` → `#planos` *(se apertar em telas `1024px–1180px`, usar `Planos` no breakpoint intermediário e `Planos Credenciados` em `≥1200px`)*
    6. `Contato` → `#contato`
- **Coluna Direita — Botão CTA Primário**:
  - Ref `962px`: `145px × 37px` → Desktop `1440px`: **`217px × 55px`** (`padding: 0 24px`, `border-radius: 10px`, fundo `#186CF0`, texto `#FFFFFF`, `font-size: 15px`, `font-weight: 600`, ícone de calendário `18px` à esquerda com `gap: 10px`, sombra `--shadow-btn`).
  - Rótulo: **`Agendar Consulta`** *(**[ADAPTADO AR]** — ação para rolar até o agendamento do Hero ou abrir WhatsApp `41 4111-2228`)*.

---

### Seção 3 — Hero Section (Com Barra Flutuante de Agendamento)
- **Medidas**:
  - Ref `962px`: `y=94..541` (`447px` de altura) → Desktop `1440px`: **`min-height: 670px`**, largura `100%`, `position: relative; overflow: hidden;` (atenção: não cortar a sombra inferior do card de agendamento!).
- **Fundo & Composição da Foto (Idêntico ao `BrightSmile`)**:
  - Lado esquerdo (`0%` a `~48%`): superfície branca limpa `#FFFFFF`.
  - Lado direito (`~42%` a `100%`): foto editorial de alta resolução da **dentista sorridente de jaleco branco** (com máscara azul clara abaixada no queixo, estetoscópio opcional, ou segurando espelho bucal com luva azul — mantendo o espírito da foto original da AR Odontologia!).
  - **Transição curva suave** (`radial` / `linear-gradient` + máscara curva orgânica): fade branco suave da esquerda (`#FFFFFF` 100% até `42%` → `#FFFFFF` 0% em `62%`), preservando a mesma sensação aérea e limpa do mockup `BrightSmile`.
- **Conteúdo Coluna Esquerda (`max-width: 560px`, alinhado a `120px` da esquerda em `1440px`, `padding-top: 78px`)**:
  1. **Pill Badge**:
     - Ref: `h=26px` → Desktop `1440px`: `height: 38px`, `padding: 0 18px`, `border-radius: 9999px`, `background: #EEF6FF`, borda `1px solid #D9EAFF`, ícone de dente outline `16px` `#186CF0`, texto `13px`, `600`, `#186CF0`.
     - Texto **[ADAPTADO dos 3 pilares LITERAIS AR]**: **`Tratamento • Estética • Emergência`**
  2. **Headline H1 (2 linhas, `margin-top: 24px`)**:
     - `font-size: 62px` (`1440px`), `font-weight: 800`, `line-height: 1.12`, `letter-spacing: -0.03em`.
     - Linha 1 (`#071333`): **`Seu Sorriso Em`**
     - Linha 2 (`#186CF0`): **`Primeiro Lugar`**
     - *(Alternativa mais direta com os serviços: Linha 1 `Cuidado Completo` / Linha 2 `Para o Seu Sorriso`.)*
  3. **Subtítulo (`margin-top: 22px`, `max-width: 510px`)**:
     - `font-size: 17px`, `400`, `line-height: 1.62`, `#5F6B7A`.
     - Texto **[LITERAL AR]**:
       > `AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.`
- **Card Flutuante de Prova Social (sobre o ombro/fundo à esquerda da dentista)**:
  - Posição ref `962px`: `x=496..677`, `y=179..256` (`182 × 78px`) → Desktop `1440px`: **`272px × 116px`**, posicionado em `top: 126px; left: 51.5%; z-index: 4;`.
  - Estilo: `background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(10px); border-radius: 14px; padding: 18px 20px; box-shadow: var(--shadow-float); border: 1px solid rgba(255,255,255,0.8);`.
  - Linha 1:
    - Grupo de 3 avatares circulares sobrepostos (`34px × 34px`, `border: 2px solid #FFFFFF`, `margin-left: -10px` do 2º em diante) usando os **3 dentistas reais da AR Odontologia** (Dr. André, Dr. Leonardo, Dr. Jefferson).
    - Ao lado: **`967`** (`22px`, `800`, `#071333`) em cima de **`Clientes sorrindo`** (`12px`, `500`, `#5F6B7A`) — **[LITERAL AR]**.
  - Linha 2 (`border-top: 1px solid #EEF3FA; margin-top: 12px; padding-top: 10px;`):
    - **`7 anos de experiência • 18 convênios`** (`12px`, `600`, `#186CF0`) — **[LITERAL AR]**.
    - *(Obs.: **Não** colocar `4.9/5` nem `2500+` do mockup inglês! Se a clínica fornecer a nota real do Google Reviews posteriormente, ativar as 5 estrelas em `#F8C440` nesta linha — **[DADO A CONFIRMAR]**.)*
- **Barra Flutuante de Agendamento Rápido (sobrepõe a base esquerda/centro e invade a foto à direita!)**:
  - Ref `962px`: `x=80..750`, `w≈697px` (incluindo sombra `64..760`), `h≈100px` → Desktop `1440px`: **`width: 1043px`**, `max-width: calc(100% - 240px)`, **`height: 150px`** (ou `min-height: 132px` com `padding: 26px 30px`), posicionada na base (`bottom: 42px; left: 120px; z-index: 6;`).
  - Estilo: `background: #FFFFFF; border-radius: 18px; border: 1px solid #EDF2FA; box-shadow: var(--shadow-card);`.
  - Grid interno: **`grid-template-columns: 1fr 1fr 1.05fr 185px; gap: 20px; align-items: end;`**
    1. **Campo 1 — E-mail**: Label com ícone envelope `#186CF0` (`16px`) + `Seu E-mail` (`13.5px`, `700`, `#071333`); Input `height: 52px`, `border: 1px solid #E3EBF5`, `border-radius: 8px`, `padding: 0 16px`, placeholder `Digite seu e-mail`.
    2. **Campo 2 — Telefone / WhatsApp**: Label com ícone telefone `#186CF0` + `Telefone / WhatsApp`; Input `height: 52px`, placeholder `(41) 99999-9999`.
    3. **Campo 3 — Serviço**: Label com ícone dente/lista `#186CF0` + `Selecionar Serviço`; Select `height: 52px`, seta chevron `#5F6B7A`, opções **[LITERAIS AR]**:
       - `Escolha o serviço`
       - `Clínico Geral`
       - `Endodontia`
       - `Cirurgia Oral`
       - `Próteses Odontológicas`
       - `Emergência`
       - `Estética Odontológica`
    4. **Botão CTA**: `width: 100%; height: 70px;` *(ref `47px` × `1.5` = `70px`!)* ou `height: 52px` alinhado à base dos inputs (no mockup `BrightSmile`, o botão **`Book Now`** é levemente mais alto, centralizado verticalmente no card, `175px × 70px`, `border-radius: 10px`, `#186CF0`, ícone calendário branco `18px` + **`Agendar Agora`**).
  - Ação sugerida: validar campos e abrir WhatsApp pré-preenchido (`https://wa.me/554141112228?text=...`) ou enviar via formulário backend.

---

### Seção 4 — Faixa de 4 Pilares (Imediatamente Abaixo do Hero)
- **Propósito**: Replicar **exatamente** a faixa de 4 ícones limpos logo abaixo do Hero do `BrightSmile`, aproveitando os **3 blocos do hero antigo da AR Odontologia** **[LITERAIS AR]** + 1 card simétrico com fato real (`18 Convênios Credenciados`).
- **Medidas**:
  - Ref `962px`: `h=204px` → Desktop `1440px`: `padding: 72px 0 64px; background: #FFFFFF;`.
  - Grid: `4 colunas iguais` (`grid-template-columns: repeat(4, 1fr); gap: 36px;`).
- **Anatomia de Cada Card (centralizado, sem borda externa em repouso)**:
  - Caixa do ícone: ref `60 × 62px` → Desktop `1440px`: **`90px × 90px`**, `background: #EEF6FF`, `border-radius: 18px`, centralizada, ícone **outline azul `#186CF0`** (`stroke-width: 1.75px`, `40px × 40px`).
  - Título (`margin-top: 22px`): `19px`, `700`, `#071333`.
  - Descrição (`margin-top: 10px`, `max-width: 240px`): `14.5px`, `400`, `line-height: 1.55`, `#5F6B7A`.
  - Hover: leve elevação (`transform: translateY(-4px)`) e fundo da caixa do ícone vai para `#186CF0` com ícone `#FFFFFF` (`transition: 220ms ease`).
- **Conteúdo dos 4 Cards**:
  1. **Tratamento Odontológico** **[LITERAL AR]** — Ícone: dente outline. Descrição **[ADAPTADO AR]**: `Clínico geral, endodontia, cirurgia oral e próteses com atendimento humanizado.`
  2. **Estética Dental** **[LITERAL AR]** — Ícone: dente/sorriso com brilho. Descrição **[ADAPTADO AR]**: `Cuidados estéticos odontológicos para valorizar a harmonia e a naturalidade do sorriso.`
  3. **Cuidados Emergenciais** **[LITERAL AR]** — Ícone: dente com sinal `+`. Descrição **[ADAPTADO AR]**: `Atendimento rápido e seguro para situações de emergência odontológica em Curitiba.`
  4. **18 Planos Credenciados** **[LITERAL AR]** — Ícone: escudo com check. Descrição **[ADAPTADO AR]**: `Atendimento por diversos convênios odontológicos. Confira a lista completa abaixo.`

---

### Seção 5 — Nossos Serviços (Todos os 6 Serviços Reais da AR Odontologia)
- **Propósito**: Acomodar com destaque limpo e moderno **todos os 6 serviços reais** de `analise para colocar na spac.png` (que originalmente ficavam sobre fundo azul escuro `#0F5978`), agora **100% traduzidos para a estética clara `BrightSmile`**.
- **Medidas**: `id="servicos"`, `background: #F8FBFF; padding: 92px 0; border-top: 1px solid #EDF3FB; border-bottom: 1px solid #EDF3FB;`.
- **Cabeçalho centralizado**:
  - Pill badge `#EEF6FF`: `Especialidades`
  - H2 (`margin-top: 16px`, `46px`, `800`): **`Nossos`** **`Serviços`** (`Nossos` `#071333`, `Serviços` `#186CF0` — **[LITERAL AR]**)
  - Subtítulo (`max-width: 600px`, `margin-top: 14px`): `Soluções completas em odontologia preventiva, restauradora, cirúrgica, estética e de urgência.`
- **Grid**: `grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 52px;` (em tablet: `2 colunas`; em mobile: `1 coluna`).
- **Estilo do Card (fiel ao `BrightSmile`)**:
  - `background: #FFFFFF; border: 1px solid #E6EEF8; border-radius: 18px; padding: 28px; box-shadow: var(--shadow-soft);`
  - Topo do card: **imagem circular** (`76px × 76px`, `border-radius: 9999px`, `border: 3px solid #EEF6FF`, `object-fit: cover`) — **preservando a ideia circular do site antigo da AR Odontologia, mas recriada com fotos editoriais limpas e consistentes** *(ver [`guia-imagens-e-prompts-gpt.md`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/guia-imagens-e-prompts-gpt.md))*, OU caixa `68px × 68px` `#EEF6FF` com ícone outline `#186CF0`.
  - Hover: `border-color: #BBD4FA; box-shadow: var(--shadow-float); transform: translateY(-4px);`.
- **Os 6 Cards (nomes 100% [LITERAIS AR])**:
  1. **Clínico Geral** — Foto: dentista examinando paciente adulta em consultório luminoso. Texto **[ADAPTADO AR]**: `Consultas de rotina, prevenção, limpezas e diagnóstico completo para manter sua saúde bucal.`
  2. **Endodontia** — Foto: atendimento odontológico delicado e moderno em consultório claro (substituindo a foto antiga de criança de boca aberta). Texto **[ADAPTADO AR]**: `Tratamento de canal com precisão e conforto para preservar a estrutura natural do dente.`
  3. **Cirurgia Oral** — Foto: instrumentais estéreis / procedimento odontológico limpo e acolhedor. Texto **[ADAPTADO AR]**: `Procedimentos cirúrgicos realizados com planejamento, biossegurança e acompanhamento.`
  4. **Próteses Odontológicas** — Foto: dentista avaliando prótese / modelo dentário realista com paciente sorrindo. Texto **[ADAPTADO AR]**: `Reabilitação oral com próteses planejadas para devolver função mastigatória e estética.`
  5. **Emergência** — Ícone limpo em caixa `#FFF1F2` com cruz `#E11D48` (único acento vermelho fiel à cruz original da AR) *ou* foto + badge `Urgência`. Texto **[ADAPTADO AR]**: `Suporte ágil em casos de dor aguda, fraturas ou imprevistos odontológicos.`
  6. **Estética Odontológica** — Foto: close macro de sorriso branco e natural com espelho clínico. Texto **[ADAPTADO AR]**: `Tratamentos estéticos personalizados para deixar seu sorriso mais harmônico e confiante.`
  - Link discreto no rodapé de cada card: `Agendar avaliação →` (`13.5px`, `600`, `#186CF0`, leva ao agendamento já com o serviço selecionado no `<select>`!).

---

### Seção 6 — Quem Somos + Estrutura (Fidelidade Total ao `About Our Clinic` do `BrightSmile`)
- **Medidas**: `id="quem-somos"`, ref `962px`: `h=400px` → Desktop `1440px`: `padding: 96px 0; background: #FFFFFF;`.
- **Bloco Superior — Split 2 Colunas (`grid-template-columns: 1fr 1.05fr; gap: 64px; align-items: center;`)**:
  - **Coluna Esquerda (Composição visual `BrightSmile`)**:
    - Fundo com **2 blobs orgânicos `#E8F4FC`** atrás do retrato central (com 2 pequenos traços diagonais `#186CF0` flutuando à direita, exatamente como no mockup!).
    - Retrato central recortado (PNG transparente): dentista sorridente de jaleco branco com braços cruzados *(pode ser foto editorial nova OU foto real bem recortada do Dr. André Romanelli — ver nota no guia de imagens!)*.
    - **2 Fotos Circulares Flutuantes** (`border: 6px solid #FFFFFF; border-radius: 9999px; box-shadow: var(--shadow-float); object-fit: cover;`):
      - **Círculo superior esquerdo** (`156px × 156px` em `1440px`, ref `98px`): **Foto real da sala de atendimento / consultório da AR Odontologia** (cadeira odontológica bege, refletor, armários brancos/cinza).
      - **Círculo inferior direito** (`146px × 146px` em `1440px`): **Foto real da recepção / sala de espera da AR Odontologia** (balcão com notebook e poltronas pretas).
  - **Coluna Direita**:
    - **Pill Badge** (ref `108 × 26px` → desktop `height: 38px; padding: 0 20px; background: #EEF6FF; color: #186CF0;`): **`Quem Somos`** **[LITERAL AR]**
    - **H2 (`margin-top: 22px`, `46px`, `800`)**:
      - Linha 1 (`#071333`): **`Estrutura Moderna`**
      - Linha 2 (`#186CF0`): **`E Atendimento Humanizado`** *(**[ADAPTADO AR]** — mantém as exatas 2 palavras-chave literais do parágrafo da AR: "estrutura moderna"!)*
    - **Parágrafo principal (`margin-top: 20px`, `17px`, `line-height: 1.62`, `#5F6B7A`)** — **[LITERAL AR]**:
      > `AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.`
    - **Grid `2 × 2` de Diferenciais com Check Circular (`margin-top: 28px`, `gap: 16px 28px`)**:
      - Ícone: círculo preenchido `#186CF0` (`22px × 22px`) com check branco stroke `2.5px`.
      - Texto: `15px`, `700`, `#071333`.
      - Os 4 itens (**todos baseados em fatos REAIS da AR**):
        1. `7 Anos de Experiência` **[LITERAL AR]**
        2. `Profissionais Capacitados` **[LITERAL AR]**
        3. `18 Convênios Credenciados` **[LITERAL AR]**
        4. `Estrutura Moderna` **[LITERAL AR]**
    - **2 Botões (`margin-top: 34px`, `gap: 16px`)**:
      - Primário (ref `125 × 36px` → desktop **`187px × 54px`**, `border-radius: 10px`, `#186CF0`, sombra `--shadow-btn`): **`Conhecer Equipe →`** (rola para `#equipe`)
      - Secundário outline (ref `95 × 36px` → desktop **`160px × 54px`**, `border-radius: 10px`, `background: #FFFFFF`, `border: 1.5px solid #DCE8F7`, texto `#186CF0` ou `#071333`, `font-weight: 600`): **`Nossos Serviços`** (rola para `#servicos`)
- **Bloco Inferior — Mini-Galeria `ESTRUTURA` (As 3 Fotos Reais da AR Odontologia!)**:
  - `margin-top: 64px; padding-top: 48px; border-top: 1px solid #EEF3FA;`
  - Título centralizado: Pill badge **`Estrutura`** **[LITERAL AR]** + subtítulo curto `Conheça os ambientes do nosso consultório em Curitiba.`
  - Grid: `grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 28px;`
  - Cards com `aspect-ratio: 4 / 3`, `border-radius: 16px`, `overflow: hidden`, `border: 1px solid #E3EBF5`, `box-shadow: var(--shadow-soft)`:
    1. **Recepção e Sala de Espera** *(foto real 1 da AR: balcão branco, notebook, poltronas pretas — recorte limpo com leve correção de iluminação/balanço de branco)*
    2. **Consultório Odontológico** *(foto real 2 da AR: cadeira odontológica bege, refletor, armário técnico, janela com persiana vertical)*
    3. **Sala de Esterilização** *(foto real 3 da AR: bancada preta com autoclave e armário branco)*
       > **⚠️ Correção obrigatória**: na imagem original `analise para colocar na spac.png`, existe um banner retangular branco **`PREVIDENT — Mais que um plano, um conceito de saúde.`** sobreposto por cima dessa 3ª foto (erro de montagem do site Wix antigo). **Remover completamente** esse logo da foto de estrutura; ele aparece exclusivamente na seção **Planos Credenciados**.
  - Clicar em qualquer foto abre lightbox limpo em tela cheia.

---

### Seção 7 — Nossos Dentistas (Equipe Real da AR Odontologia)
- **Propósito**: Inserir os **3 profissionais reais** da AR Odontologia no visual claro e elegante `BrightSmile` (mantendo toda a informação literal de nomes e especialidades!).
- **Medidas**: `id="equipe"`, `background: #F8FBFF; padding: 92px 0; border-top: 1px solid #EDF3FB; border-bottom: 1px solid #EDF3FB;`.
- **Cabeçalho centralizado**:
  - Pill badge `#EEF6FF`: `Equipe`
  - H2 (`margin-top: 16px`, `46px`, `800`): **`Nossos`** **`Dentistas`** (`Nossos` `#071333`, `Dentistas` `#186CF0` — **[LITERAL AR]**)
  - Subtítulo (`max-width: 560px`, `margin-top: 14px`): `Nossa equipe conta com 5 membros dedicados ao seu cuidado. Conheça os dentistas responsáveis pelos atendimentos:` *(**[ADAPTADO AR]** — concilia de forma transparente os 3 dentistas listados com a métrica real **`5 Membros da equipe`**)*
- **Grid**: `grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 52px;`.
- **Anatomia do Card de Dentista**:
  - `background: #FFFFFF; border-radius: 20px; border: 1px solid #E6EEF8; padding: 36px 28px 32px; text-align: center; box-shadow: var(--shadow-soft);`
  - Foto circular: **`172px × 172px`**, `border-radius: 9999px`, `border: 4px solid #FFFFFF`, anel externo `1px solid #DCE8F7`, sombra sutil, `object-fit: cover; object-position: center top;`.
  - **Barra de acento horizontal** (homenagem elegante às 3 barras coloridas originais da AR!): `width: 72px; height: 4px; border-radius: 9999px; margin: 22px auto 18px;`.
  - Nome: `20px`, `700`, `#071333`.
  - Especialidades: `14.5px`, `500`, `#5F6B7A`, `line-height: 1.55`.
- **Os 3 Profissionais ([LITERAIS AR])**:
  1. **Dr. André Romanelli**
     - Barra: `#02B8BF` *(ciano AR — ou `#186CF0` para 100% monocromático `BrightSmile`)*
     - Especialidade linha 1: `Clínico Geral`
     - Especialidade linha 2: `Odontologia Hospitalar`
     - CRO: **`[DADO A CONFIRMAR — inserir CRO-PR]`**
  2. **Dr. Leonardo Youssef**
     - Barra: `#1990CE` *(azul AR — ou `#186CF0`)*
     - Especialidade: `Endodontia`
     - CRO: **`[DADO A CONFIRMAR — inserir CRO-PR]`**
  3. **Dr. Jefferson Abe**
     - Barra: `#07BC83` *(verde AR — ou `#186CF0`)*
     - Especialidade: `Implantodontia`
     - CRO: **`[DADO A CONFIRMAR — inserir CRO-PR]`**

> **⚠️ Importante**: usar as **fotos reais** dos 3 dentistas (com recorte circular limpo, correção de luz/fundo neutro `#F4F8FF` uniforme e upscale nítido). **Não substituir** os rostos reais por pessoas inventadas por IA!

---

### Seção 8 — Por Que Nos Escolher + Card de Agendamento & Horários (Fidelidade Total ao `Why Choose Us` do `BrightSmile`)
- **Medidas**: ref `962px`: `h=379px` → Desktop `1440px`: **`min-height: 567px; padding: 80px 0 0; background: #FFFFFF; overflow: hidden;`**.
- **Grid de 3 Áreas** (`display: grid; grid-template-columns: 1.05fr 0.9fr 376px; gap: 28px; align-items: end;`):
  1. **Coluna Esquerda (`padding-bottom: 72px`)**:
     - **Pill Badge**: `Por Que Nos Escolher`
     - **H2 (`46px`, `800`, 2 linhas)**:
       - Linha 1 (`#071333`): **`Seu Parceiro De`**
       - Linha 2 (`#186CF0`): **`Confiança Na Saúde Bucal`**
     - **Parágrafo (`margin-top: 18px`, `16.5px`, `line-height: 1.6`, `#5F6B7A`)** — **[ADAPTADO AR]**:
       > `Atendimento no bairro Parolin, em Curitiba, unindo estrutura moderna, equipe capacitada e amplo credenciamento em planos odontológicos para facilitar o seu cuidado.`
     - **Indicadores / Barras estilo `BrightSmile` (`margin-top: 30px`, `width: 100%`, `max-width: 455px`)**:
       - Visual idêntico à referência: label à esquerda (`14.5px`, `700`, `#186CF0`), valor à direita (`14.5px`, `800`, `#071333`), trilha **`height: 12px`** (ref `8px × 1.5`), `border-radius: 9999px`, trilha `#EAF2FC`, preenchimento `#186CF0`.
       - **Regra de Integridade de Dados**: o site antigo `analise para colocar na spac.png` **não** publica porcentagens como `98%` ou `95%`. Por isso, recomendamos **duas opções**:
         - **Opção A (Recomendada — 100% dados reais, sem barras enganosas)**: exibir 2 linhas de indicadores reais limpos:
           - `Atendimento em Especialidades` — **`6 áreas`** (Clínico Geral, Endodontia, Cirurgia, Próteses, Emergência, Estética)
           - `Cobertura de Convênios` — **`18 planos`** credenciados
         - **Opção B (Se a clínica validar os percentuais reais)**: manter as 2 barras percentuais idênticas ao `BrightSmile` (`Satisfação dos Pacientes` — `[__%]` e `Taxa de Sucesso / Retorno` — `[__%]`) — **[DADO A CONFIRMAR]**.
  2. **Coluna Central (Foto Recortada — `align-self: end`)**:
     - Blob orgânico azul-gelo `#E8F4FC` atrás da profissional.
     - Foto editorial PNG recortada da **dentista sorridente de jaleco branco segurando um modelo de arcada dentária rosa/branco** com escova/demonstração, exatamente no mesmo enquadramento e energia visual do `BrightSmile`, encostada na borda inferior (diretamente acima da barra de Estatísticas `#F4F8FF`!).
  3. **Coluna Direita — Card Flutuante `Agende Sua Consulta` (`width: 376px; min-height: 451px; margin-bottom: 56px;`)**:
     - Ref `962px`: `251 × 301px` → Desktop `1440px`: **`376px × 451px`**.
     - Estilo: `background: #FFFFFF; border-radius: 18px; padding: 34px 32px; border: 1px solid #EDF2FA; box-shadow: var(--shadow-card);`.
     - **Título**: **`Agende Sua Consulta`** (`26px`, `700`, `#071333`, `line-height: 1.22`).
     - **Subtítulo (`margin-top: 12px`)**: `Dê o primeiro passo para um sorriso mais saudável. Atendemos no Parolin, em Curitiba.`
     - **Tabela de Horários (`margin-top: 26px`, `display: flex; flex-direction: column; gap: 18px;`)** — **[LITERAIS AR]**:
       - Linha 1: ícone calendário `#186CF0` (`18px`) + **`Segunda – Sexta`** (`14px`, `700`, `#071333`) | **`09:00 – 19:00`** (`14px`, `500`, `#5F6B7A`)
       - Linha 2: ícone calendário `#186CF0` (`18px`) + **`Sábado`** (`14px`, `700`, `#071333`) | **`09:00 – 14:00`** (`14px`, `500`, `#5F6B7A`)
       - Linha 3: ícone calendário `#186CF0` (`18px`) + **`Domingo`** (`14px`, `700`, `#071333`) | **`Fechado`** *(**[DADO A CONFIRMAR]** — não constava no site antigo)*
     - **Botão CTA Full-Width (`margin-top: 30px`, `width: 100%`, `height: 58px`)**:
       - Ref `962px`: `208 × 39px` → Desktop `1440px`: **`312px × 58px`**, `border-radius: 10px`, `#186CF0`, ícone telefone branco + **`Ligar (41) 4111-2228`** (`15px`, `600`, `#FFFFFF`, sombra `--shadow-btn`).
     - Link discreto abaixo do botão (`margin-top: 12px; text-align: center;`): `Ou chamar no WhatsApp: (41) 4111-2228` (`13px`, `600`, `#186CF0`).

---

### Seção 9 — Barra de Estatísticas / Métricas (Fidelidade Total ao `Stats Bar` do `BrightSmile`)
- **Medidas**: ref `962px`: `h=111px` → Desktop `1440px`: **`height: 166px; background: #F4F8FF; width: 100%;`**.
- **Grid**: `4 colunas iguais` (`grid-template-columns: repeat(4, 1fr); align-items: center;`), separadas por **3 divisórias verticais** de `1px solid #DCE8F7` (`height: 68px` centralizadas verticalmente — exatamente nas posições proporcionais `25%`, `50%`, `75%`, correspondentes a `x=263, 480, 697` na ref `962px`!).
- **Anatomia de cada métrica (centralizada)**:
  - Ícone outline **`#186CF0`** (`34px × 34px`, `stroke-width: 1.75px`).
  - Número bold **`28px`**, `800`, `#071333`, `margin-top: 10px`, `tabular-nums`.
  - Rótulo **`14px`**, `500`, `#5F6B7A`, `margin-top: 4px`.
- **As 4 Métricas 100% [LITERAIS AR]** *(substituindo `2,500+`, `15+`, `100%`, `4.9/5` do mockup em inglês)*:
  1. Ícone relógio/calendário-badge → **`7`** — `Anos de experiência`
  2. Ícone grupo de pessoas → **`967`** — `Clientes sorrindo`
  3. Ícone escudo com check → **`18`** — `Convênios`
  4. Ícone dente / equipe → **`5`** — `Membros da equipe`

---

### Seção 10 — Banner Macro de Sorriso (Divisor Visual do Site AR Original)
- **Propósito**: Preservar o icônico banner horizontal macro de sorriso com espelho odontológico presente em `analise para colocar na spac.png` entre `Nossos Dentistas` e `Planos Credenciados`, elevando a qualidade visual para combinar com a direção editorial do `BrightSmile`.
- **Medidas**: `width: 100%; height: 360px;` (mobile `220px`), `object-fit: cover; object-position: center;`.
- **Tratamento visual**: sobreposição sutilíssima de gradiente azul translúcido (`rgba(7, 19, 51, 0.14)` a `rgba(24, 108, 240, 0.12)`) para integrar perfeitamente à paleta fria/limpa do `BrightSmile` sem escurecer a foto.
- **Conteúdo sobreposto (opcional)**: pode ficar **limpo sem texto** (exatamente como no site original AR) ou conter apenas uma linha minimalista centralizada à esquerda (`"Cuidando do seu sorriso em Curitiba há 7 anos"` + botão branco pill `Agendar Avaliação`).

---

### Seção 11 — Planos Credenciados (Todos os 18 Convênios Reais)
- **Propósito**: Organizar todos os **18 convênios** da AR Odontologia (que no site antigo estavam em 4 linhas irregulares `4+6+6+2` com fundos misturados) em um **grid perfeitamente simétrico `6 × 3`** com o visual limpo do `BrightSmile`.
- **Medidas**: `id="planos"`, `padding: 92px 0; background: #FFFFFF;`.
- **Cabeçalho centralizado**:
  - Pill badge `#EEF6FF`: `Convênios`
  - H2 (`margin-top: 16px`, `46px`, `800`): **`Planos`** **`Credenciados`** (`Planos` `#071333`, `Credenciados` `#186CF0` — **[LITERAL AR]**)
  - Subtítulo (`margin-top: 12px`, `16.5px`, `#5F6B7A`): `Atendemos 18 planos odontológicos credenciados. Consulte a cobertura do seu plano ao agendar.`
- **Grid**: `grid-template-columns: repeat(6, 1fr); gap: 18px; margin-top: 48px;` (tablet `3 colunas`; mobile `2 colunas`).
- **Estilo de cada tile de logo**:
  - `height: 88px; background: #FFFFFF; border: 1px solid #E6EEF8; border-radius: 14px; padding: 14px 18px; display: flex; align-items: center; justify-content: center; transition: all 220ms ease;`
  - Hover: `border-color: #BBD4FA; box-shadow: var(--shadow-soft); transform: translateY(-2px);` e transição opcional de `filter: grayscale(100%) opacity(0.8)` → `grayscale(0%) opacity(1)`.
  - **Normalização**: todos os 18 logos devem estar em **SVG ou PNG transparente**, sem caixas cinzas ou bordas brancas recortadas (especialmente `Prevident`, que na captura antiga tinha fundo levemente acinzentado!).
- **Lista Completa dos 18 Convênios ([LITERAIS AR] — conferidos 1 a 1 na imagem em zoom)**:
  1. `DentalUni` (*Cooperativa Odontológica*)
  2. `OdontoPrev`
  3. `Bradesco Dental`
  4. `Unimed Odonto`
  5. `OdontoServ` (*Grupo OdontoPrev*)
  6. `Odontopam`
  7. `Prontodente` (*Grupo OdontoPrev*)
  8. `Privian Odonto`
  9. `Prevident` (*Mais que um plano, um conceito de saúde.*)
  10. `ibiOdonto`
  11. `BB Dental`
  12. `INPAO Dental` (*A Odontologia Inteligente*)
  13. `Rede Dental`
  14. `DM Odonto`
  15. `UNNA` (*Rede Única*)
  16. `CarePlus Dental`
  17. `RCHLO Riachuelo`
  18. `Sepao Assist` (*Grupo OdontoPrev*)

---

### Seção 12 — Fale Conosco (Endereço, Horários, Formulário & Mapa)
- **Propósito**: Migrar **100% da seção `FALE CONOSCO` + formulário do rodapé** do site antigo para o design system claro `BrightSmile` (substituindo o bloco navy `#045184` antigo e unificando o formulário espalhado no rodapé!).
- **Medidas**: `id="contato"`, `padding: 92px 0; background: #F8FBFF; border-top: 1px solid #EDF3FB;`.
- **Cabeçalho centralizado**:
  - Pill badge `#EEF6FF`: `Contato e Localização`
  - H2 (`margin-top: 16px`, `46px`, `800`): **`Fale`** **`Conosco`** (`Fale` `#071333`, `Conosco` `#186CF0` — **[LITERAL AR]**)
- **Grid 2 Colunas (`grid-template-columns: 1fr 1.08fr; gap: 36px; margin-top: 48px; align-items: stretch;`)**:
  - **Coluna Esquerda — Card de Informações + Formulário** (`background: #FFFFFF; border: 1px solid #E6EEF8; border-radius: 20px; padding: 36px; box-shadow: var(--shadow-soft);`):
    - **Bloco 1 — Nosso Endereço** **[LITERAL AR]**:
      - Ícone pin `#186CF0` em círculo `#EEF6FF` (`40px × 40px`).
      - **`Av. Da República, Nº 4180, Sala 32 - Parolin`**
      - **`Curitiba, PR CEP: 80220-430`**
      - **`Tel: (41) 4111-2228 | WhatsApp: (41) 4111-2228`**
    - **Bloco 2 — Horários** (`margin-top: 22px`, `padding-bottom: 24px`, `border-bottom: 1px solid #EDF2FA`) **[LITERAL AR]**:
      - Ícone relógio `#186CF0` em círculo `#EEF6FF` (`40px × 40px`).
      - **`Segunda – Sexta`** `09:00 – 19:00`
      - **`Sábado`** `09:00 – 14:00`
    - **Formulário de Mensagem (`margin-top: 24px`)** — **[LITERAIS AR]** (campos exatos do formulário do site antigo!):
      - `Nome *` (`input text`, `required`, `height: 48px`, `border-radius: 8px`, `border: 1px solid #E3EBF5`)
      - `Email *` (`input email`, `required`, `height: 48px`)
      - `Assunto` (`input text` ou `textarea` de 2 linhas se desejar, `height: 48px`)
      - Botão **`Enviar`** (`height: 50px`, `padding: 0 32px`, `border-radius: 10px`, `background: #186CF0`, texto `#FFFFFF`, `font-weight: 600`, sombra `--shadow-btn`).
  - **Coluna Direita — Google Maps Interativo**:
    - Container `border-radius: 20px; overflow: hidden; border: 1px solid #E6EEF8; box-shadow: var(--shadow-card); min-height: 460px; height: 100%;`.
    - Iframe Google Maps apontando especificamente para **`Av. da República, 4180 - Parolin, Curitiba - PR, 80220-430`**, **`zoom=16`** *(na captura antiga do Wix o zoom estava afastado demais, exibindo São José dos Pinhais e Colombo; em `zoom=16` o paciente vê claramente a avenida e o bairro Parolin!)*.
    - Botão pill flutuante no canto inferior esquerdo sobre o mapa: `Abrir no Google Maps →`.

---

### Seção 13 — Footer Minimalista & Botão Voltar ao Topo
- **Medidas**: `background: #F4F8FF; border-top: 1px solid #DCE8F7; padding: 64px 0 32px;`. *(Alternativa dark navy `#071333` se o cliente preferir alto contraste no fechamento; recomendamos `#F4F8FF` para 100% de harmonia com o `BrightSmile`.)*
- **Grid Superior (`grid-template-columns: 1.4fr 1fr 1.2fr 0.6fr; gap: 36px;`)**:
  1. **Marca**: Logo AR Odontologia + resumo curto (`AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.` **[LITERAL AR]**).
  2. **Menu Rápido**: `Home`, `Quem Somos`, `Serviços`, `Equipe`, `Planos Credenciados`, `Contato` **[LITERAIS AR]**.
  3. **Contato**: `Av. Da República, Nº 4180, Sala 32 - Parolin`, `Curitiba, PR CEP: 80220-430`, `Tel: (41) 4111-2228`, `WhatsApp: (41) 4111-2228`, `Seg – Sex: 09:00 – 19:00 | Sáb: 09:00 – 14:00`.
  4. **Social**: Ícone circular do **Facebook (`f`)** (`40px × 40px`, fundo `#FFFFFF`, borda `1px solid #DCE8F7`, hover `#186CF0` / texto `#FFFFFF`) — **[DADO A CONFIRMAR: URL real da página no Facebook]**.
- **Barra Inferior (`margin-top: 48px; padding-top: 24px; border-top: 1px solid #DCE8F7; display: flex; justify-content: space-between; align-items: center;`)**:
  - **Copyright corrigido**: **`© 2026 AR Odontologia. Todos os direitos reservados.`**
    > **⚠️ Correção obrigatória**: o rodapé original em `analise para colocar na spac.png` exibia **`© 2023 por Nós Sorrimos. Criado orgulhosamente com Wix.com`** — texto residual de template Wix com nome de outra marca ("Nós Sorrimos") e plataforma antiga. **Substituir obrigatoriamente!**
  - **Botão Voltar ao Topo (`^`)**: círculo `42px × 42px`, `background: #FFFFFF`, `border: 1px solid #DCE8F7`, ícone chevron up `#186CF0`, hover `#186CF0` com ícone `#FFFFFF`.

---

## 5. Artefatos da Captura Antiga (Wix) Explicitamente Descartados

| Elemento em `analise para colocar na spac.png` | Ação no Novo Site |
|---|---|
| Faixa superior `WIX \| Este site foi criado no Wix. Crie o seu hoje. [Começar]` | **Remover** completamente |
| Indicador lateral de pontos `Home • ○ ○ ○ ○ ○` | **Remover** (substituído pelo underline ativo na navbar sticky) |
| Sobreposição do banner `PREVIDENT` sobre a 3ª foto de `ESTRUTURA` | **Remover** da foto (logo exibido apenas na seção Planos Credenciados) |
| Texto `© 2023 por Nós Sorrimos. Criado orgulhosamente com Wix.com` | **Substituir** por `© 2026 AR Odontologia. Todos os direitos reservados.` |
| Zoom distante do mapa (mostrando toda a RMC) | **Ajustar** para `zoom=16` centrado na Av. da República, 4180 - Parolin |
| Botão flutuante opcional de WhatsApp | Pode ser adicionado como pill discreto no canto inferior direito (`#07BC83`, `56px × 56px`, sombra suave), sem obstruir o botão `^` de topo |

---

## 6. Regras de Responsividade

| Breakpoint | Largura | Ajustes Principais |
|---|---|---|
| **Desktop Grande** | `≥ 1280px` | Container `1200px`, layout completo exatamente conforme descrito acima |
| **Laptop / Desktop Pequeno** | `1024px – 1279px` | Padding lateral `40px`; nav compacta (`gap: 20px`, `Planos Credenciados` → `Planos`); barra de agendamento do hero com `width: calc(100% - 80px)`; grid Planos `6 × 3` ou `5 × 4` |
| **Tablet** | `768px – 1023px` | Top bar compacta (esconde endereço longo ou quebra em 2 itens); Navbar com menu hambúrguer; Hero empilha texto em cima e foto embaixo, barra de agendamento em grid `2 × 2`; Serviços `2 colunas`; Estrutura `3 colunas` ou carrossel; Dentistas `3 colunas` menores ou `2 + 1`; Why Choose Us vira `1 coluna` (texto → foto → card horários); Stats `2 × 2`; Planos `3 colunas`; Fale Conosco `1 coluna` |
| **Mobile** | `≤ 767px` | Container padding `20px`; H1 `36px`; H2 `30px`; Top bar mostra apenas `(41) 4111-2228` + `Seg-Sex 09h-19h`; Hero com barra de agendamento `1 coluna` (inputs `50px`, botão `52px`); 4 pilares `1` ou `2 colunas`; Serviços `1 coluna`; Estrutura `1 coluna` (ou scroll horizontal com `scroll-snap`); Dentistas `1 coluna`; Stats `2 × 2` com divisor hairline sutil; Planos `2 colunas` (`gap: 12px`); Mapa `height: 300px` |

---

## 7. Micro-interações e Estados de UI

- **Transições padrão**: `200ms cubic-bezier(0.22, 1, 0.36, 1)` (sem animações lentas ou exageradas).
- **Botões primários**: hover escurece para `#1059D1` + `translateY(-1px)` + sombra mais intensa; active `scale(0.985)`.
- **Inputs / Select**: foco `border-color: #186CF0; box-shadow: 0 0 0 3px rgba(24, 108, 240, 0.14); outline: none;`.
- **Navbar scroll**: ao passar de `scrollY > 40`, aplica sombra mínima `0 4px 20px rgba(7, 19, 51, 0.05)` e borda `#E3EBF5`.
- **Cards de Serviços / Pilares / Dentistas / Planos**: hover sutil de `translateY(-4px)` (respeitar `@media (prefers-reduced-motion: reduce)`).
- **Acessibilidade**: contraste WCAG AA mínimo em todos os textos (`#071333` sobre `#FFFFFF` = `17.6:1`; `#5F6B7A` sobre `#FFFFFF` = `5.4:1`; `#FFFFFF` sobre `#186CF0` = `4.6:1` — para texto pequeno `13px` em `#186CF0` sobre `#EEF6FF`, considerar `#0F52BA` se desejar folga extra > `6:1`).

---

## 8. Checklist de Rastreabilidade (100% do Conteúdo Migrado)

- [x] Nome da marca: `AR Odontologia` + logotipo dente com monograma A/R
- [x] Telefone e WhatsApp: `(41) 4111-2228`
- [x] Menu (6 itens): `Home`, `Quem Somos`, `Serviços`, `Equipe`, `Planos Credenciados`, `Contato`
- [x] 3 Pilares do Hero: `Tratamento Odontológico`, `Estética Dental`, `Cuidados Emergenciais`
- [x] Texto institucional literal de `Quem Somos`
- [x] Subseção `Estrutura` com as 3 fotos reais limpas (sem sobreposição Prevident)
- [x] 6 Serviços reais: `Clínico Geral`, `Endodontia`, `Cirurgia Oral`, `Próteses Odontológicas`, `Emergência`, `Estética Odontológica`
- [x] 4 Estatísticas reais: `7 Anos de experiência`, `967 Clientes sorrindo`, `18 Convênios`, `5 Membros da equipe`
- [x] 3 Dentistas reais: `Dr. André Romanelli` (Clínico Geral / Odontologia Hospitalar), `Dr. Leonardo Youssef` (Endodontia), `Dr. Jefferson Abe` (Implantodontia)
- [x] Banner macro de sorriso com espelho odontológico
- [x] Todos os 18 Planos Credenciados listados nominalmente
- [x] Endereço completo: `Av. Da República, Nº 4180, Sala 32 - Parolin, Curitiba, PR CEP: 80220-430`
- [x] Horários: `Segunda – Sexta 09:00 – 19:00`, `Sábado 09:00 – 14:00`
- [x] Mapa Google Maps centrado no endereço correto (`zoom=16`)
- [x] Formulário de contato com `Nome *`, `Email *`, `Assunto`, botão `Enviar`
- [x] Rede social: Facebook (`f`) + aviso de link real a confirmar
- [x] Botão voltar ao topo (`^`)
- [x] Remoção de marcas residuais Wix / `"Nós Sorrimos"` / `2023`
- [x] Transparência em `[DADO A CONFIRMAR]`: CRO dos 3 dentistas, link Facebook, status Domingo, nota real Google Reviews (se aplicável), percentuais de satisfação (se aplicável), nomes dos outros 2 membros da equipe
