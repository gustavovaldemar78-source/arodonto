# Leitura Completa das Imagens & Prompts para Recriação no GPT — AR Odontologia

> **Objetivo deste documento**
> Fazer a leitura técnica e visual de **todas** as imagens encontradas nos dois arquivos da pasta `inspiração` — o layout de referência [`45b06ed7e250249bfd365987c1067ed0.jpg`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/inspiração/45b06ed7e250249bfd365987c1067ed0.jpg) (**BrightSmile Dental Care**, `962 × 1635 px`) e a captura real da clínica [`analise para colocar na spac.png`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/inspiração/analise%20para%20colocar%20na%20spac.png) (**AR Odontologia**, `1920 × 6053 px`) — e entregar o **Prompt-Base Mestre** + os **prompts individuais** prontos para copiar e colar no GPT (Image Generation / GPT Image) mantendo a estética exata da [`spec-design-ar-odontologia.md`](file:///c:/Users/gusta/OneDrive/Documents/odontologia/spec-design-ar-odontologia.md).

---

## 1. Matriz de Decisão: O Que Gerar no GPT vs. O Que Preservar Real

> **⚠️ Regra de ouro para site de clínica real**
> - **NÃO gere por IA** rostos fictícios no lugar de dentistas reais nomeados (**Dr. André Romanelli**, **Dr. Leonardo Youssef**, **Dr. Jefferson Abe**). Use as **fotos reais** com prompt de *tratamento/padronização de luz e fundo* (preservando 100% da identidade facial).
> - **NÃO gere por IA** logos registrados dos **18 convênios** (Bradesco Dental, Unimed Odonto, OdontoPrev, BB Dental etc.) — IA deforma tipografia e viola fidelidade de marca. Baixe os SVGs/PNGs transparentes oficiais.
> - **GERE por IA no GPT** todas as fotos editoriais genéricas (Hero, serviços, macro de sorriso, cena "Por que nos escolher", círculos de apoio e ícones) para alcançar **qualidade de estúdio uniforme** idêntica à do mockup `BrightSmile`.

---

## 2. Leitura Completa de Todas as Imagens

### 2.1 Imagens do Layout de Inspiração (`45b06ed7e250249bfd365987c1067ed0.jpg` — `BrightSmile`)

| ID Ref | Seção no Mockup | Leitura Visual Detalhada (Composição, Luz, Cores, Enquadramento) | Proporção | Destino no Novo Site AR |
|---|---|---|---|---|
| `INSP-LOGO` | Header esquerda | Ícone minimalista de dente estilizado em traço contínuo azul royal `#186CF0`, linhas arredondadas, sem preenchimento pesado, combinado com wordmark sans-serif bold `#071333` e subtítulo uppercase espaçado. | `1:1` (ícone) | Refinar logo oficial AR Odontologia (`IMG-15`) |
| `INSP-HERO` | Hero direita | Retrato de meio corpo de **dentista mulher sorridente** (cabelo castanho preso em rabo de cavalo baixo, maquiagem natural), jaleco branco impecável sobre scrub azul-royal médio, **máscara descartável azul clara abaixada no queixo**, luvas de procedimento azul claro, segurando um **espelho bucal metálico** na mão esquerda. Posicionada no terço direito; fundo de consultório moderno muito claro e desfocado (cadeira odontológica azul e refletor no topo direito). **Fade branco puro `#FFFFFF` amplo à esquerda** para acomodar título e formulário. Luz suave frontal tipo softbox, temperatura fria/limpa (`~5600K`). | `16:9` | **Gerar no GPT (`IMG-01`)** |
| `INSP-AVATARS` | Hero — Proof Card | 3 avatares circulares sobrepostos (homem e mulheres sorrindo, fundo claro neutro, close de rosto e ombros, borda branca de `2px`). | `1:1` cada | Usar fotos reais dos **3 dentistas** (recomendado) ou gerar (`IMG-17`) |
| `INSP-ICONS-4` | Faixa 4 serviços | 4 ícones **line-art monoline** em azul `#186CF0` (stroke `~1.75px`, pontas arredondadas) dentro de quadrados `#EEF6FF` com cantos `18px`: dente simples, implante/coroa, aparelho ortodôntico, dente com símbolo `+`. | `1:1` | **SVG limpo** (ou gerar guia `IMG-16`) |
| `INSP-ABOUT-DOC` | `About Our Clinic` esquerda | Retrato de meio corpo (até a cintura/cotovelo) de **dentista homem sorridente** de óculos de armação escura fina, barba aparada, cabelo castanho penteado, **braços cruzados**, jaleco branco aberto sobre scrub azul, duas canetas no bolso superior esquerdo. **Recortado sobre fundo branco**, posicionado em cima de **blobs orgânicos azul-gelo `#E8F4FC`** e 2 pequenos traços diagonais azuis flutuantes. | `4:5` | **Gerar no GPT (`IMG-02`)** *(ou recortar foto real do Dr. André)* |
| `INSP-ABOUT-C1` | `About` círculo sup. esq. | Close circular de **atendimento odontológico**: paciente mulher com boca aberta sorrindo/relaxada enquanto mãos com luvas azuis usam espelho clínico. Borda branca grossa + sombra azulada suave. | `1:1` | **Gerar (`IMG-03`)** ou usar **foto real do consultório AR** |
| `INSP-ABOUT-C2` | `About` círculo inf. dir. | Miniatura circular de **consultório odontológico moderno** em branco e azul (cadeira azul em destaque, refletor e armários brancos ao fundo), iluminação clínica brilhante. | `1:1` | Usar **foto real da recepção/consultório AR** (recomendado) ou **gerar (`IMG-04`)** |
| `INSP-WHY-DOC` | `Why Choose Us` centro | Retrato da cintura para cima de **dentista mulher sorridente** (jaleco branco aberto, scrub azul, estetoscópio leve/gola limpa) **segurando um modelo anatômico de arcada dentária** (gengiva rosa clara + dentes brancos) com a mão esquerda e escova/ponteira demonstrativa na mão direita. Fundo recortado sobre blob `#E8F4FC`, encostada na base da seção. | `4:5` | **Gerar no GPT (`IMG-05`)** |
| `INSP-STATS-4` | Faixa de métricas | 4 ícones **line-art monoline** em `#186CF0`: grupo de pessoas, dente, escudo com check, estrela. | `1:1` | **SVG limpo** (Lucide / custom) (`IMG-16`) |

---

### 2.2 Imagens do Site Atual Real (`analise para colocar na spac.png` — `AR Odontologia`)

| ID Ref | Seção no Site Antigo | Leitura Visual Detalhada | Qualidade Atual / Problema Detectado | Destino no Novo Site AR |
|---|---|---|---|---|
| `AR-LOGO` | Header esquerda | Quadrantes em azul-marinho/médio formando um **dente estilizado** com letras serifadas **A** e **R** + texto `"Odontologia"` abaixo e símbolo `®`. | Fundo branco sólido, pequeno contraste em tamanhos menores. | Vetorizar/refinar (`IMG-15`) |
| `AR-HERO` | Hero full-width | Dentista mulher sorridente (cabelo preso em coque, máscara branca abaixada no queixo, jaleco branco abotoado sem scrub azul aparente), consultório real amarelado/creme com janela de persiana horizontal escura ao fundo e cuspideira/cadeira azul à direita. | Temperatura quente/amarelada, fundo poluído por persiana e sem espaço negativo limpo para texto/card. | **Substituir por `IMG-01`** (mesma energia e profissão, estética clara `#F4F8FF`/`#FFFFFF`) |
| `AR-EST-01` | Estrutura (esq.) | **Recepção / sala de espera real**: piso claro, paredes creme, mesa/balcão branco com notebook aberto, 2 poltronas pretas de espera, duas portas brancas ao fundo. | Lente grande-angular com leve distorção e iluminação amarelada/sombra dura; cantos com borda preta fina. | **Preservar real com retoque (`IMG-13A`)** |
| `AR-EST-02` | Estrutura (centro) | **Consultório odontológico real**: cadeira odontológica bege/creme com braço articulado e refletor, bandeja clínica, armário de gavetas branco/cinza escuro, janela grande com persiana vertical clara. | Luz interna amarelada e leve aberração de lente; foto real autêntica da clínica! | **Preservar real com retoque (`IMG-13B`)** |
| `AR-EST-03` | Estrutura (dir.) | **Sala de esterilização / bancada técnica real**: bancada preta de granito com autoclave branca/azul, armário branco inferior, equipamento/compressor à mostra abaixo. | **⚠️ ERRO DE SOBREPOSIÇÃO**: logo retangular `PREVIDENT` está colado por cima de metade da foto no Wix antigo! | **Recuperar foto original limpa e retocar (`IMG-13C`)** |
| `AR-SRV-BG` | Fundo `NOSSOS SERVIÇOS` | Consultório odontológico em baixa opacidade coberto por overlay azul-petróleo `#0F5978`. | Escuro demais para o estilo claro `BrightSmile`. | **Descartar** (fundo agora `#F8FBFF`) |
| `AR-SRV-01` | `Clínico Geral` | Circular: dentista homem de touca/máscara/luvas atendendo mulher reclinada. | Baixa resolução, recorte apertado. | **Recriar no GPT (`IMG-06`)** |
| `AR-SRV-02` | `Endodontia` | Circular: paciente criança com boca aberta durante atendimento. | Foto escura/com desconforto visual (não transmite acolhimento). | **Recriar no GPT (`IMG-07`)** |
| `AR-SRV-03` | `Cirurgia Oral` | Circular: paciente criança de boca aberta com instrumento. | Iluminação dura e pouco profissional. | **Recriar no GPT (`IMG-08`)** |
| `AR-SRV-04` | `Próteses Odontológicas` | Circular: paciente mulher sorrindo durante avaliação/prova odontológica. | Recorte muito pequeno, nitidez baixa. | **Recriar no GPT (`IMG-09`)** |
| `AR-SRV-05` | `Emergência` | Ícone plano de **cruz vermelha** `+`. | Visual básico sem acabamento de ícone de UI. | **Ícone UI SVG limpo (`IMG-11`)** |
| `AR-SRV-06` | `Estética Odontológica` | Circular: close de sorriso branco com espelho odontológico e brilhos gráficos adicionados. | Estrelinhas artificiais estilo clipart. | **Recriar no GPT (`IMG-10`)** |
| `AR-DOC-01` | `Dr. André Romanelli` | Homem sorrindo, jaleco branco com logo bordado no bolso, braços juntos, cabelo castanho escuro curto. Fundo neutro claro, recorte circular com borda preta e barra ciano `#02B8BF`. | **Identidade real** — manter pessoa real! Melhorar nitidez e trocar fundo para cinza-gelo `#F4F8FF`. | **Tratar foto real (`IMG-14A`)** |
| `AR-DOC-02` | `Dr. Leonardo Youssef` | Homem sorrindo, barba curta, jaleco branco com nome bordado no bolso esquerdo. Fundo bege claro, recorte circular com borda preta e barra azul `#1990CE`. | **Identidade real** — manter pessoa real! Corrigir temperatura bege → neutro claro. | **Tratar foto real (`IMG-14B`)** |
| `AR-DOC-03` | `Dr. Jefferson Abe` | Homem nipo-brasileiro sorrindo, blazer/paletó azul-marinho sobre camisa branca sem gravata. Fundo branco puro, recorte circular com borda preta e barra verde `#07BC83`. | **Identidade real** — manter pessoa real! Padronizar escala de cabeça/enquadramento com os outros 2. | **Tratar foto real (`IMG-14C`)** |
| `AR-SMILE` | Banner horizontal | Close macro horizontal de **sorriso feminino natural**, lábios rosados suaves, dentes brancos e alinhados, **espelho bucal metálico odontológico** no canto inferior direito refletindo o interior dos dentes. | Ótima ideia compositiva; precisa de mais nitidez/textura de pele natural e tom levemente mais fresco/clean. | **Recriar no GPT (`IMG-12`)** |
| `AR-PLANOS` | `Planos Credenciados` | **18 logos oficiais**: DentalUni, OdontoPrev, Bradesco Dental, Unimed Odonto, OdontoServ, Odontopam, Prontodente, Privian Odonto, Prevident, ibiOdonto, BB Dental, INPAO Dental, Rede Dental, DM Odonto, UNNA, CarePlus Dental, RCHLO Riachuelo, Sepao Assist. | Alguns logos têm fundo branco/cinza (especialmente `Prevident`) e tamanhos despadronizados. | **Obter SVGs/PNGs transparentes oficiais** (não gerar com IA) |
| `AR-MAP` | `Fale Conosco` | Print/embed Google Maps centrado em Curitiba com pino vermelho. | Zoom muito distante (mostra toda a região metropolitana). | **Embed ao vivo Google Maps** (`zoom=16`, Av. da República, 4180 - Parolin) |

---

## 3. Prompt-Base Mestre (Style Lock Global para o GPT)

> **Como usar**: cole este prompt **uma vez no início do chat do GPT** antes de gerar cada imagem individual abaixo. Ele trava a mesma estética clínica premium, paleta, câmera, temperatura de cor e sensação visual do layout `BrightSmile` em **todas** as fotos do site!

### Versão em Inglês *(recomendada — maior precisão em modelos de imagem)*

```text
MASTER STYLE GUIDE — AR ODONTOLOGIA WEBSITE PHOTOGRAPHY

I am going to ask you to generate a series of cohesive editorial photographs for a modern Brazilian dental clinic website ("AR Odontologia"). Follow this exact visual system across EVERY image in this conversation so they look like they were shot in the same studio session:

- Aesthetic: Ultra-clean, modern, trustworthy, airy, minimalist corporate dental clinic (premium bright aesthetic).
- Color Palette: Dominant pure white (#FFFFFF), ultra-soft ice blue (#F4F8FF / #E8F4FC), crisp cobalt/royal blue accents (#186CF0) in scrubs, medical gloves, dental chairs, or subtle background elements. Natural warm human skin tones (not orange, not gray). Avoid yellow/tungsten casts, dark teal, neon colors, or heavy red accents.
- Lighting: Bright diffused natural daylight mixed with soft studio fill, high-key clean exposure, gentle soft shadows, cool-neutral white balance (~5600K).
- Camera & Optics: Shot on full-frame mirrorless camera (Sony A7R V style), 50mm or 85mm f/2.0–f/2.8 lens, crisp eye/subject focus, natural creamy bokeh in clinical backgrounds, realistic subtle skin texture (no plastic/airbrushed AI look), high editorial photorealism.
- Casting / People: Friendly, natural-looking Brazilian adults with authentic genuine smiles and realistic teeth (not overly artificial glowing veneers). Doctors wear crisp tailored white lab coats over medium royal-blue medical scrubs (#2E7DE9 / #186CF0).
- Composition Rules: Respect exact aspect ratio and requested negative space (e.g., white fade on the left for text overlay, or pure solid #FFFFFF background when requested for clean cutouts).
- Strictly Avoid: Any text, logos, watermarks, badges, overlaid UI, clipart sparkles, yellow lighting, messy rooms, harsh flash shadows, scary medical blood/needles, distorted hands or extra fingers, creepy exaggerated smiles, or dark moody hospital vibes.

Reply "Style guide locked." and wait for my first image prompt.
```

### Versão em Português *(caso prefira conduzir o chat em PT-BR)*

```text
GUIA MESTRE DE ESTILO — FOTOGRAFIA DO SITE AR ODONTOLOGIA

Vou pedir para você gerar uma série de fotografias editoriais coesas para o site moderno de um consultório odontológico brasileiro ("AR Odontologia"). Siga exatamente este sistema visual em TODAS as imagens desta conversa para parecerem feitas na mesma sessão de fotos:

- Estética: Clínica odontológica moderna, ultra limpa, confiável, iluminada, arejada e minimalista (estética premium bright).
- Paleta de cores: Dominância de branco puro (#FFFFFF), azul-gelo muito suave (#F4F8FF / #E8F4FC) e detalhes pontuais em azul royal (#186CF0) em scrubs, luvas, cadeira odontológica ou elementos sutis ao fundo. Tons de pele naturais (sem puxar para laranja nem cinza). Evitar luz amarelada, verde-petróleo escuro, neon ou excesso de vermelho.
- Iluminação: Luz do dia difusa e abundante com preenchimento suave de estúdio, exposição high-key limpa, sombras delicadas, balanço de branco neutro-frio (~5600K).
- Câmera e Óptica: Estilo câmera full-frame mirrorless, lente 50mm ou 85mm f/2.0–f/2.8, foco nítido no sujeito, bokeh suave no consultório ao fundo, textura natural de pele (sem aparência plástica de IA), fotorrealismo editorial.
- Elenco / Pessoas: Adultos brasileiros naturais e acolhedores, sorrisos autênticos e dentes realistas. Dentistas vestem jaleco branco impecável sobre scrub médico azul royal médio (#2E7DE9 / #186CF0).
- Composição: Respeitar exatamente a proporção e o espaço negativo pedidos (ex.: fade branco amplo à esquerda para texto, ou fundo branco puro sólido #FFFFFF para recorte).
- Evitar rigorosamente: Qualquer texto, logotipo, marca d'água, selo, UI sobreposta, brilhos de clipart, luz amarela, ambientes bagunçados, sombras duras de flash, sangue ou agulhas, mãos deformadas, dedos extras, sorrisos artificiais exagerados ou clima escuro de hospital.

Responda "Guia de estilo travado." e aguarde o próximo prompt.
```

---

## 4. Prompts Individuais — Todas as Imagens do Site

---

### `IMG-01` — Hero Principal (Dentista Sorridente com Fade Branco à Esquerda)
- **Onde entra na spec**: Seção 3 — Hero (lado direito, atrás do Proof Card e parcialmente sob a Barra de Agendamento).
- **Proporção**: `16:9` (desktop — exportar em `1920 × 1080` ou `1600 × 900`, recortado para `min-height: 670px`).
- **Base visual**: Combina a profissão/energia de `AR-HERO` com a composição exata e iluminação azul-gelo de `INSP-HERO`.

**Prompt (EN):**
```text
Editorial wide hero banner photograph following the master style guide. Aspect ratio 16:9. On the right third of the frame, a warm, confident Brazilian female dentist in her early 30s with dark brown hair tied back in a neat low ponytail, natural light makeup, and a genuine radiant smile. She wears a crisp tailored white lab coat over a royal-blue medical scrub (#2E7DE9), a light blue disposable surgical mask pulled neatly down under her chin, and light-blue nitrile gloves. With her left hand she gently holds a clean stainless-steel dental mouth mirror at chest height. Behind her on the right side is a softly blurred (shallow depth of field) bright white-and-blue modern dental office featuring a royal-blue dental chair and an overhead LED dental lamp. The left 50% of the entire frame transitions smoothly into a clean, pure solid white (#FFFFFF) gradient background with abundant negative space for website headline typography and a booking bar. Shot waist-up, eye level, bright diffused 5600K daylight, ultra-crisp focus on her eyes and smile. No text, no logos, no UI overlays, no watermarks.
```

**Prompt (PT-BR):**
```text
Fotografia editorial panorâmica para banner hero seguindo o guia mestre de estilo. Proporção 16:9. No terço direito do quadro, uma dentista brasileira acolhedora e confiante de cerca de 30 anos, cabelo castanho escuro preso em rabo de cavalo baixo, maquiagem natural leve e sorriso radiante autêntico. Ela veste jaleco branco impecável sobre scrub médico azul royal (#2E7DE9), máscara cirúrgica azul clara abaixada organizadamente sob o queixo e luvas nitrílicas azul claras. Com a mão esquerda, segura delicadamente um espelho bucal metálico na altura do peito. Atrás dela, à direita, um consultório odontológico moderno branco e azul suavemente desfocado (pouca profundidade de campo), com cadeira odontológica azul e refletor LED. Os 50% da esquerda inteiros fazem uma transição gradual e suave para fundo branco puro sólido (#FFFFFF), com bastante espaço negativo para título e barra de agendamento do site. Enquadramento da cintura para cima, altura dos olhos, luz natural difusa 5600K, foco nítido nos olhos e no sorriso. Sem textos, sem logos, sem UI e sem marcas d'água.
```

---

### `IMG-02` — Seção Quem Somos (Retrato Dentista de Braços Cruzados para Recorte)
- **Onde entra na spec**: Seção 6 — Quem Somos (coluna esquerda, sobreposto aos blobs orgânicos `#E8F4FC`).
- **Proporção**: `4:5` (exportar PNG com fundo transparente após remover o branco `#FFFFFF`).
- **Observação**: Caso prefira usar uma foto real de corpo inteiro/meio corpo do **Dr. André Romanelli** com os braços cruzados, pule a geração e aplique apenas o tratamento de `IMG-14A`.

**Prompt (EN):**
```text
Studio cutout-ready portrait following the master style guide. Aspect ratio 4:5. Friendly Brazilian male dentist in his early 30s with neat short dark brown hair, well-groomed light beard, stylish thin dark rectangular eyeglasses, and a warm confident smile. He is standing facing forward with arms comfortably crossed over his chest, wearing a crisp tailored white lab coat over a medium royal-blue medical scrub (#2E7DE9), with two clean silver/blue pens clipped in his left chest pocket. Waist-up framing with generous margin around his head and shoulders. Placed on a COMPLETELY PURE SOLID FLAT WHITE (#FFFFFF) seamless studio background with clean crisp hair edges for easy transparent cutout. Even bright softbox lighting, natural skin tones, sharp focus. No background props, no shapes, no blobs, no text, no logos, no name embroidery.
```

**Prompt (PT-BR):**
```text
Retrato de estúdio pronto para recorte seguindo o guia mestre de estilo. Proporção 4:5. Dentista brasileiro simpático de cerca de 30 anos, cabelo castanho escuro curto e alinhado, barba curta bem aparada, óculos retangulares finos de armação escura e sorriso confiante acolhedor. De frente para a câmera com os braços cruzados confortavelmente na altura do peito, vestindo jaleco branco impecável sobre scrub médico azul royal médio (#2E7DE9), com duas canetas limpas presas no bolso superior esquerdo. Enquadramento da cintura para cima com margem folgada acima da cabeça e laterais. Fundo branco puro sólido e chapado (#FFFFFF) sem sombras fortes, bordas nítidas para facilitar recorte transparente. Iluminação softbox uniforme e clara, tom de pele natural, foco nítido. Sem objetos, sem formas, sem blobs, sem texto, sem logos e sem bordado de nome.
```

---

### `IMG-03` — Quem Somos / Círculo Flutuante 1 (Atendimento Odontológico Close)
- **Onde entra na spec**: Seção 6 — Foto circular superior esquerda sobreposta aos blobs (`156 × 156px`).
- **Proporção**: `1:1` (exportar em `800 × 800`).

**Prompt (EN):**
```text
Close-up editorial dental photography following the master style guide. Aspect ratio 1:1, centered composition ideal for circular cropping. A relaxed young Brazilian woman patient reclining gently in a bright dental chair, smiling with mouth comfortably open during a gentle routine dental checkup. A dentist's hands in clean light-blue nitrile gloves hold a shiny stainless-steel dental mouth mirror carefully near her healthy white teeth. Bright white and sky-blue clinical environment, calm reassuring mood, crisp focus on the smile and mirror, shallow depth of field. Zero discomfort, zero blood, no sharp scary instruments, no text, no watermarks.
```

**Prompt (PT-BR):**
```text
Fotografia editorial odontológica em close seguindo o guia mestre de estilo. Proporção 1:1, composição centralizada ideal para recorte circular. Paciente jovem brasileira relaxada e reclinada em cadeira odontológica clara durante uma avaliação de rotina tranquila, com boca aberta confortavelmente. As mãos do dentista com luvas nitrílicas azul claras seguram com delicadeza um espelho bucal metálico perto dos dentes brancos saudáveis. Ambiente clínico branco e azul claro brilhante, sensação calma e segura, foco nítido no sorriso e no espelho, pouca profundidade de campo. Sem desconforto, sem sangue, sem instrumentos assustadores, sem textos ou marcas d'água.
```

---

### `IMG-04` — Quem Somos / Círculo Flutuante 2 (Consultório Moderno Branco e Azul)
- **Onde entra na spec**: Seção 6 — Foto circular inferior direita (`146 × 146px`) — *opcional se optar por não usar a foto real `AR-EST-01` nesse círculo.*
- **Proporção**: `1:1` (exportar em `800 × 800`).

**Prompt (EN):**
```text
Architectural interior dental clinic photograph following the master style guide. Aspect ratio 1:1, balanced centered framing suitable for a circular crop. A spotless, ultra-modern dental treatment room featuring a sleek cobalt-blue ergonomic dental chair (#186CF0) positioned in the foreground right, clean white cabinetry, modern overhead LED dental lamp, minimalist countertop with spotless stainless tray, large frosted bright window flooding the room with soft cool daylight. Crisp architectural lines, sparkling clean surfaces, inviting luxury medical feel. No people, no text, no logos, no clutter, no yellow light.
```

**Prompt (PT-BR):**
```text
Fotografia de arquitetura de interiores de clínica odontológica seguindo o guia mestre de estilo. Proporção 1:1, enquadramento centralizado equilibrado ideal para recorte circular. Sala de atendimento odontológico impecável e ultra moderna com cadeira ergonômica azul royal (#186CF0) em destaque no primeiro plano à direita, armários brancos minimalistas, refletor LED moderno no teto, bancada limpa com bandeja inox organizada e janela ampla com luz natural fria e suave. Linhas arquitetônicas limpas, superfícies impecáveis, clima acolhedor e moderno. Sem pessoas, sem textos, sem logos, sem bagunça e sem luz amarela.
```

---

### `IMG-05` — Seção Por Que Nos Escolher (Dentista com Modelo de Arcada Dentária)
- **Onde entra na spec**: Seção 8 — Coluna central (encostada na base logo acima da barra de Estatísticas `#F4F8FF`).
- **Proporção**: `4:5` (exportar PNG transparente removendo o branco `#FFFFFF`).

**Prompt (EN):**
```text
Studio cutout-ready portrait following the master style guide. Aspect ratio 4:5. Warm, approachable Brazilian female dentist in her late 20s to early 30s with dark brown hair neatly pulled back, bright natural smile looking straight at the camera. Wearing a crisp white lab coat open over a royal-blue medical scrub (#2E7DE9). In her left hand she holds up a clean anatomical dental teeth model (realistic pale pink gums and straight white teeth) angled clearly toward the camera, and with her right hand she holds a clean minimalist toothbrush pointing gently at the teeth model as if explaining oral hygiene care. Waist-up framing cropped cleanly near the lower torso, ample space around head and shoulders. Placed on a COMPLETELY PURE SOLID FLAT WHITE (#FFFFFF) seamless studio background for effortless transparent cutout. Soft even daylight studio lighting, realistic hands and teeth model, ultra-sharp focus. No text, no logos, no background shapes, no watermarks.
```

**Prompt (PT-BR):**
```text
Retrato de estúdio pronto para recorte seguindo o guia mestre de estilo. Proporção 4:5. Dentista brasileira acolhedora e simpática entre 28 e 33 anos, cabelo castanho escuro preso alinhado, sorriso natural luminoso olhando direto para a câmera. Veste jaleco branco aberto impecável sobre scrub médico azul royal (#2E7DE9). Na mão esquerda, segura um modelo anatômico de arcada dentária (gengiva rosa clara realista e dentes brancos alinhados) voltado para a câmera; na mão direita, segura uma escova dental minimalista apontando delicadamente para os dentes como quem explica cuidados de higiene bucal. Enquadramento da cintura para cima, margem ampla acima da cabeça e laterais. Fundo branco puro sólido e chapado (#FFFFFF) para recorte transparente fácil. Iluminação softbox suave e uniforme, mãos e modelo realistas, foco ultra nítido. Sem texto, sem logos, sem formas ao fundo e sem marcas d'água.
```

---

### `IMG-06` — Serviço: Clínico Geral
- **Onde entra na spec**: Seção 5 — Card 1 (`76 × 76px` circular ou maior em modal).
- **Proporção**: `1:1` (`800 × 800`).

**Prompt (EN):**
```text
Editorial dental photography following the master style guide. Aspect ratio 1:1, centered for circular crop. A friendly Brazilian dentist wearing a crisp white lab coat, light blue medical mask, and light-blue nitrile gloves calmly consulting with a smiling adult woman patient seated comfortably in a bright modern dental chair. Natural bright white-and-blue office background with soft bokeh. Warm trust-inspiring preventive checkup atmosphere, crisp natural lighting, realistic details. No text, no logos, no scary tools, no watermarks.
```

**Prompt (PT-BR):**
```text
Fotografia editorial odontológica seguindo o guia mestre de estilo. Proporção 1:1, centralizada para recorte circular. Dentista brasileiro acolhedor vestindo jaleco branco, máscara azul clara e luvas nitrílicas azul claras conversando e examinando calmamente uma paciente adulta sorridente sentada em cadeira odontológica clara e moderna. Fundo de consultório branco e azul com bokeh suave. Atmosfera confiável e preventiva, iluminação natural limpa. Sem textos, sem logos, sem instrumentos assustadores e sem marcas d'água.
```

---

### `IMG-07` — Serviço: Endodontia
- **Onde entra na spec**: Seção 5 — Card 2 (`76 × 76px` circular).
- **Proporção**: `1:1` (`800 × 800`).

**Prompt (EN):**
```text
Editorial dental photography following the master style guide. Aspect ratio 1:1, centered for circular crop. Close minimalist shot of a dentist in light-blue nitrile gloves carefully examining a clean translucent digital dental X-ray/3D tooth scan on a sleek white glowing tablet screen or light clinical monitor in a spotless white-and-blue dental office, with a sleek dental microscope softly blurred in the background. Modern precision endodontic care aesthetic, reassuring, high-tech, zero patient distress, zero gore. No readable text or logos.
```

**Prompt (PT-BR):**
```text
Fotografia editorial odontológica seguindo o guia mestre de estilo. Proporção 1:1, centralizada para recorte circular. Close minimalista das mãos de um dentista com luvas nitrílicas azul claras analisando cuidadosamente uma radiografia/imagem 3D odontológica limpa em um tablet branco iluminado em consultório branco e azul impecável, com microscópio clínico desfocado ao fundo. Estética moderna de precisão em endodontia, acolhedora e tecnológica, sem desconforto visual ou sangue. Sem textos legíveis ou logos.
```

---

### `IMG-08` — Serviço: Cirurgia Oral
- **Onde entra na spec**: Seção 5 — Card 3 (`76 × 76px` circular).
- **Proporção**: `1:1` (`800 × 800`).

**Prompt (EN):**
```text
Editorial dental photography following the master style guide. Aspect ratio 1:1, centered for circular crop. Spotless sterile brushed stainless-steel dental surgical tray neatly arranged with gleaming mirrors and precision oral care instruments resting on a crisp pale ice-blue surgical drape (#EEF6FF), softly illuminated by a bright cool LED clinical overhead lamp in a pristine white-and-blue dental suite. Conveys absolute biosafety, hygiene, calm professionalism and modern care. Zero blood, zero graphic surgery, zero needles pointing at camera, no text, no logos.
```

**Prompt (PT-BR):**
```text
Fotografia editorial odontológica seguindo o guia mestre de estilo. Proporção 1:1, centralizada para recorte circular. Bandeja cirúrgica odontológica em aço inox escovado estéril perfeitamente organizada com espelhos e instrumentos de precisão sobre campo cirúrgico azul-gelo muito claro (#EEF6FF), iluminada por refletor clínico LED branco-frio em consultório impecável. Transmite biossegurança total, higiene, calma e profissionalismo. Sem sangue, sem cirurgia gráfica, sem agulhas apontadas, sem textos ou logos.
```

---

### `IMG-09` — Serviço: Próteses Odontológicas
- **Onde entra na spec**: Seção 5 — Card 4 (`76 × 76px` circular).
- **Proporção**: `1:1` (`800 × 800`).

**Prompt (EN):**
```text
Editorial dental photography following the master style guide. Aspect ratio 1:1, centered for circular crop. Close-up of a dentist's hands wearing crisp light-blue nitrile gloves carefully holding a realistic, impeccably crafted ceramic dental arch/crown prosthesis model in front of a soft bright white-and-blue modern clinic background. Bright cool studio lighting showing natural glossy porcelain translucency and fine dental craftsmanship. Clean, refined, trustworthy restorative dentistry feel. No text, no watermarks, no yellow tones.
```

**Prompt (PT-BR):**
```text
Fotografia editorial odontológica seguindo o guia mestre de estilo. Proporção 1:1, centralizada para recorte circular. Close das mãos de um dentista com luvas nitrílicas azul claras segurando cuidadosamente um modelo realista de prótese/coroa odontológica em porcelana sobre fundo suave branco e azul de consultório moderno. Iluminação fria limpa destacando a translucidez natural da cerâmica e acabamento impecável. Estética refinada de reabilitação oral. Sem textos, sem marcas d'água e sem tons amarelados.
```

---

### `IMG-10` — Serviço: Estética Odontológica
- **Onde entra na spec**: Seção 5 — Card 6 (`76 × 76px` circular).
- **Proporção**: `1:1` (`800 × 800`).

**Prompt (EN):**
```text
Macro beauty-dental photography following the master style guide. Aspect ratio 1:1, centered for circular crop. Close-up of a radiant, healthy natural Brazilian woman's smile showing balanced pearly white (natural, not neon) aligned teeth and soft healthy rose-pink lips, gently accented by a clean metallic dental mouth mirror entering from the lower right corner reflecting the crisp back light. Authentic realistic skin texture, soft luminous high-key lighting with subtle cool freshness. NO cartoon sparkles, NO artificial star flares, no text, no logos.
```

**Prompt (PT-BR):**
```text
Fotografia macro editorial odontológica seguindo o guia mestre de estilo. Proporção 1:1, centralizada para recorte circular. Close de um sorriso feminino brasileiro natural e radiante, dentes brancos e alinhados com aparência realista (não neon) e lábios rosados saudáveis, acompanhado por um espelho bucal metálico entrando sutilmente pelo canto inferior direito. Textura real de pele, iluminação luminosa suave e fresca. SEM brilhos de cartoon, SEM estrelinhas artificiais, sem texto e sem logos.
```

---

### `IMG-11` — Serviço: Emergência (Ícone / Cena Limpa)
- **Onde entra na spec**: Seção 5 — Card 5.
- **Recomendação principal**: usar um **ícone vetorial SVG** limpo (dente com `+` ou cruz médica arredondada em `#E11D48` sobre quadrado `#FFF1F2`, `68 × 68px`, `border-radius: 16px`).
- **Prompt opcional (caso prefira ícone 3D/glass suave em PNG)**:
```text
Minimalist modern UI icon illustration on pure solid white (#FFFFFF) background. Aspect ratio 1:1. A sleek soft-rounded glossy glassmorphic medical tooth icon in ultra-clean white and pale ice blue (#EEF6FF) with a subtle crisp coral-red emergency cross badge (#E11D48) nestled neatly on the lower right curve. Soft studio diffused lighting, ultra-clean subtle contact shadow, premium Apple/SaaS healthcare aesthetic. Zero text, zero background clutter.
```

---

### `IMG-12` — Banner Full-Width Macro de Sorriso com Espelho Odontológico
- **Onde entra na spec**: Seção 10 — Banner divisor horizontal entre a Barra de Estatísticas e `Planos Credenciados` (espelhando exatamente `AR-SMILE`!).
- **Proporção**: `21:9` (ou `16:9` e crop centralizado em `1920 × 480px` / `height: 360px`).

**Prompt (EN):**
```text
Ultra-wide panoramic macro dental photograph following the master style guide. Aspect ratio 21:9. Extreme close-up centered symmetrically on a joyful, natural healthy woman's smile: evenly aligned natural ivory-white teeth with authentic subtle enamel translucency, healthy pale pink gums, soft matte natural rosy lips, authentic subtle skin pores around mouth and cheeks. Entering gracefully from the bottom-right corner is a gleaming stainless-steel dental mouth mirror catching a crisp reflection of the teeth. High-key bright clean diffused daylight, slightly cool-neutral color grade matching #F4F8FF and #FFFFFF web sections above and below. Editorial luxury dental campaign feel. NO fake cartoon sparkle bursts, NO over-whitened glowing fake teeth, no text, no logos, no watermarks.
```

**Prompt (PT-BR):**
```text
Fotografia macro odontológica panorâmica ultra-wide seguindo o guia mestre de estilo. Proporção 21:9. Close extremo centralizado simetricamente em um sorriso feminino natural e saudável: dentes alinhados em branco natural realista (com leve translucidez do esmalte), gengivas rosa-claras saudáveis, lábios rosados naturais e textura sutil e real da pele ao redor. Entrando suavemente pelo canto inferior direito, um espelho bucal metálico brilhante refletindo os dentes. Luz natural difusa high-key, balanço neutro-frio combinando com as seções #F4F8FF e #FFFFFF acima e abaixo. Visual de campanha editorial odontológica premium. SEM brilhos de desenho, SEM dentes artificiais neon, sem texto, sem logos e sem marcas d'água.
```

---

### `IMG-13` — Fotos Reais da Estrutura (Retoque no GPT — Anexar Fotos Reais!)

> **Melhor caminho**: **anexe as fotos originais limpas** da clínica no GPT e peça **edição/tratamento fotográfico real** (sem inventar uma clínica diferente!).

**Prompt de Edição Fotográfica Real (EN — anexar `AR-EST-01`, `AR-EST-02` ou `AR-EST-03`):**
```text
Professional architectural photo retouching of the ATTACHED real dental clinic photograph. Keep the EXACT real room layout, furniture, dental chair, cabinetry, doors, equipment, and architecture unchanged—do NOT invent a different room. Fix only photographic quality:
1. Correct white balance from warm yellow to bright clean neutral-cool daylight (~5600K).
2. Brighten exposure gently with airy high-key crisp contrast and lifted soft shadows.
3. Correct wide-angle lens barrel distortion so all vertical walls, door frames, and cabinets are perfectly straight.
4. Increase resolution, crispness, and clean noise reduction on walls and surfaces.
5. Remove any visual clutter like loose cables, black border frames, or overlaid logos/stickers (especially remove any floating white logo banner if present and reconstruct the real cabinetry behind it naturally).
Output in 4:3 aspect ratio matching a modern bright white-and-blue dental clinic website. No added text, no logos, no watermarks.
```

- `IMG-13A` → **Recepção / Sala de Espera** (`balcão branco + notebook + poltronas pretas`)
- `IMG-13B` → **Consultório Odontológico** (`cadeira bege + refletor + armários + persiana vertical`)
- `IMG-13C` → **Sala de Esterilização / Bancada Técnica** (`bancada preta + autoclave branca/azul — enviar o arquivo ORIGINAL limpo, sem o banner PREVIDENT!`)

---

### `IMG-14` — Fotos Reais dos 3 Dentistas (Padronização no GPT — Anexar Fotos Reais!)

> **⚠️ Obrigatório**: **sempre anexe a foto real** de cada dentista ao GPT. Nunca peça para gerar um retrato do zero com o nome do profissional!

**Prompt de Padronização para os 3 Dentistas (EN — rodar individualmente para cada foto real):**
```text
Professional headshot enhancement and studio background standardization of the ATTACHED real photograph of this doctor. CRITICAL: Preserve 100% of the person's exact real face, identity, expression, hairstyle, eyeglasses (if any), clothing, and age — do NOT change facial features or invent another person.
1. Replace ONLY the background with a clean, flat, ultra-light cool ice-gray/blue studio backdrop (#F4F8FF) with a very subtle soft vignette.
2. Harmonize lighting and white balance to clean neutral-cool 5600K studio daylight so all three doctors on the team grid look photographed together in the same session.
3. Gently upscale sharpness, remove compression artifacts, and keep authentic natural skin texture (no plastic smoothing).
4. Center the subject's head and shoulders cleanly with ~18% breathing room above the head, formatted 1:1 square suitable for a circular website avatar crop.
No added text, no borders, no bottom bars, no watermarks.
```

- `IMG-14A` → **Dr. André Romanelli** (`Clínico Geral / Odontologia Hospitalar` — barra `#02B8BF`)
- `IMG-14B` → **Dr. Leonardo Youssef** (`Endodontia` — barra `#1990CE`)
- `IMG-14C` → **Dr. Jefferson Abe** (`Implantodontia` — barra `#07BC83`)

---

### `IMG-15` — Refinamento / Vetorização do Logotipo AR Odontologia
- **Onde entra na spec**: Seção 2 (Navbar esquerda) e Seção 13 (Footer).
- **Recomendação**: pedir para um designer redesenhar em **SVG vetorial** (ou anexar o logo real `AR-LOGO` ao GPT para gerar uma versão limpa e moderna em fundo branco, depois vetorizar!).

**Prompt (EN — anexar `AR-LOGO`):**
```text
Modernize and clean up the ATTACHED "AR Odontologia" tooth-and-monogram logo into a flat crisp vector-style brand mark inspired by contemporary minimalist dental clinics. Preserve the recognizable tooth outline + "A" and "R" monogram concept from the original logo, but redraw it with smooth balanced uniform strokes in royal blue (#186CF0) and deep navy (#071333), flat modern geometry, zero boxy white sticker rectangle, zero dated gradients, zero clutter. Place on a pure solid white (#FFFFFF) background. Crisp sharp edges ready for SVG vectorization. Aspect ratio 1:1 (icon symbol only, without tiny unreadable subtext).
```

---

### `IMG-16` — Pacote de Ícones Outline (Opcional — Recomendado SVG `Lucide`!)
Os ícones de UI da spec (`4 pilares`, `4 estatísticas`, `top bar`, `calendário`, `telefone`, `check`, `seta`) devem preferencialmente ser **SVG** (`stroke-width: 1.75px`, `stroke-linecap: round`, `stroke-linejoin: round`, cor `#186CF0`) usando **Lucide Icons** ou ícones customizados. Caso queira gerar ícones odontológicos exclusivos no GPT para vetorizar depois:

```text
Minimalist flat monoline UI icon set on pure solid white (#FFFFFF) background, arranged cleanly in a 4x2 grid with generous equal spacing. Stroke weight uniform, rounded caps and joins, single cobalt-blue color (#186CF0), zero fills except tiny pale ice-blue (#EEF6FF) accent shapes, crisp Apple/SaaS healthcare line-art style. Icons required: (1) simple clean tooth, (2) sparkling tooth with tiny minimal star, (3) tooth with small plus emergency sign, (4) shield with checkmark, (5) group of three friendly people outline, (6) calendar badge with clock/check, (7) dental mirror/clinical care, (8) red-free emergency medical cross. Zero text labels, zero shadows, zero 3D bevels. Aspect ratio 16:9.
```

---

### `IMG-17` — Avatares de Pacientes para o Proof Card do Hero (Opcional)
> **Nota**: Na spec principal, recomendamos usar as **3 fotos reais dos dentistas** no card `967 Clientes sorrindo`. Se preferir mostrar rostos de pacientes sorrindo (como no mockup `BrightSmile`), use este prompt:

```text
Three separate editorial square headshots (or generate one by one) following the master style guide. Aspect ratio 1:1. Natural, diverse smiling Brazilian adults (one man in his 30s, one woman in her late 20s, one woman in her 40s) with authentic warm smiles showing healthy teeth, casual clean neutral-colored tops (light blue, white, beige), clean bright soft gray-blue studio backdrop (#F4F8FF), head and shoulders centered for tiny circular avatar crop (34px diameter). Natural daylight, no text, no logos, no exaggerated teeth.
```

---

## 5. Checklist de Exportação e Organização de Arquivos

Salve os assets finais em `/public/images/` (ou equivalente no projeto web) com otimização **WebP** (qualidade `82–88`) e `alt` descritivo em português:

| Arquivo Sugerido | Origem | Dimensão Final | Formato | `alt` Recomendado |
|---|---|---|---|---|
| `logo-ar-odontologia.svg` | `IMG-15` (vetorizado) | Vetor (`42px` alt.) | SVG | `AR Odontologia` |
| `hero-dentista.webp` | `IMG-01` | `1920 × 1080` | WebP | `Dentista sorrindo em consultório moderno da AR Odontologia` |
| `quem-somos-medico.png` | `IMG-02` (ou real recortado) | `900 × 1125` | PNG/WebP alpha | `Profissional da AR Odontologia` |
| `quem-somos-atendimento.webp` | `IMG-03` | `600 × 600` | WebP | `Atendimento odontológico humanizado` |
| `quem-somos-consultorio-mini.webp` | `IMG-04` (ou `AR-EST-02`) | `600 × 600` | WebP | `Consultório odontológico moderno` |
| `estrutura-recepcao.webp` | `IMG-13A` (real retocado) | `1200 × 900` | WebP | `Recepção e sala de espera da AR Odontologia` |
| `estrutura-consultorio.webp` | `IMG-13B` (real retocado) | `1200 × 900` | WebP | `Sala de atendimento odontológico da AR Odontologia` |
| `estrutura-esterilizacao.webp` | `IMG-13C` (real sem Prevident) | `1200 × 900` | WebP | `Sala de esterilização da AR Odontologia` |
| `servico-clinico-geral.webp` | `IMG-06` | `600 × 600` | WebP | `Serviço de Clínico Geral` |
| `servico-endodontia.webp` | `IMG-07` | `600 × 600` | WebP | `Serviço de Endodontia` |
| `servico-cirurgia-oral.webp` | `IMG-08` | `600 × 600` | WebP | `Serviço de Cirurgia Oral` |
| `servico-proteses.webp` | `IMG-09` | `600 × 600` | WebP | `Serviço de Próteses Odontológicas` |
| `servico-estetica.webp` | `IMG-10` | `600 × 600` | WebP | `Serviço de Estética Odontológica` |
| `equipe-andre-romanelli.webp` | `IMG-14A` (real) | `600 × 600` | WebP | `Dr. André Romanelli — Clínico Geral e Odontologia Hospitalar` |
| `equipe-leonardo-youssef.webp` | `IMG-14B` (real) | `600 × 600` | WebP | `Dr. Leonardo Youssef — Endodontia` |
| `equipe-jefferson-abe.webp` | `IMG-14C` (real) | `600 × 600` | WebP | `Dr. Jefferson Abe — Implantodontia` |
| `why-dentista-arcada.png` | `IMG-05` | `900 × 1125` | PNG/WebP alpha | `Dentista demonstrando cuidado bucal com modelo de arcada` |
| `banner-sorriso-macro.webp` | `IMG-12` | `1920 × 820` | WebP | `Sorriso saudável com espelho odontológico` |
| `planos/*.svg` (18 arquivos) | Oficiais (não IA) | Vetor / `240 × 80` | SVG / PNG alpha | Nome exato de cada um dos 18 convênios |

### Dica de Recorte Transparente (`IMG-02` e `IMG-05`)
Como modelos de imagem do GPT às vezes entregam fundo branco opaco em vez de canal alpha nativo, após gerar `IMG-02` e `IMG-05` sobre fundo `#FFFFFF` puro, basta passar em uma ferramenta de remoção de fundo (ex.: Photoshop `Select Subject`, Figma plugin, `rembg` ou Remove.bg) e exportar em **PNG ou WebP com transparência**, mantendo a margem de sombra suave feita via CSS (`filter: drop-shadow(...)` se necessário) atrás dos blobs orgânicos `#E8F4FC`.
