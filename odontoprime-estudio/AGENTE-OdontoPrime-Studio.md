# AGENTE — CONSTRUTOR DE SITE: ODONTOPRIME STUDIO

## MISSÃO

Construa o site completo da **OdontoPrime Studio**. Este é um site de odontologia digital de alto padrão — azul navy, prata, dourado e branco cirúrgico. Cada pixel deve comunicar precisão técnica, confiança e resultado. Não construa nada sem ler este documento inteiro.

---

## ⚠️ REGRA ABSOLUTA DE IMAGENS — LEIA ANTES DE QUALQUER COISA

As imagens do projeto **já foram adicionadas manualmente** pelo desenvolvedor na pasta `public/images/`. Use **exclusivamente** os caminhos abaixo no código. Não busque imagens no Unsplash. Não gere imagens. Não use placeholders genéricos. Se um arquivo não existir no ambiente, escreva o `src` correto mesmo assim e adicione o comentário `{/* SUBSTITUIR: aguardando foto real */}` — o caminho deve estar certo para quando a foto for adicionada.

```
public/images/logo.png         → Logo geométrico dente diamante navy + prata
public/images/dr-carlos.jpg    → Dr. Carlos sorrindo no consultório, scrub navy
public/images/recepcao.jpg     → Recepção premium madeira + mármore + dourado
public/images/procedimento.jpg → Procedimento dental com loupe cirúrgico
```

Referência correta no JSX:
```jsx
<img src="/images/dr-carlos.jpg" alt="Dr. Carlos Eduardo Ferraz no consultório da OdontoPrime Studio" />
```

---

## IDENTIDADE DA MARCA

- **Nome:** OdontoPrime Studio
- **Slogan:** A arte e a ciência do seu sorriso perfeito.
- **Profissional:** Dr. Carlos Eduardo Ferraz — Especialista em Implantodontia e Estética Dental
- **Endereço:** Av. Paulista, 1000, Conj. 502, Bela Vista — São Paulo, SP, CEP 01310-100
- **WhatsApp:** (11) 98888-7777
- **E-mail:** contato@odontoprimestudioficticio.com.br
- **Instagram / Facebook:** @odontoprime.studio.ficticio
- **CNPJ:** 11.222.333/0001-44

---

## DESIGN SYSTEM — SIGA RIGOROSAMENTE

### Paleta de Cores
```css
--navy:         #0B1F3A   /* cor principal — extraída do logo */
--navy-mid:     #16355E   /* cards, superfícies escuras */
--navy-light:   #1E4A80   /* hover states */
--silver:       #C0C8D4   /* acento prata — extraído do logo */
--silver-light: #E8ECF0   /* fundos alternativos */
--gold:         #B8960C   /* acento dourado — extraído da recepção */
--gold-light:   #E8D48A   /* hover dourado, borders */
--off-white:    #F8F9FA   /* background principal */
--charcoal:     #111827   /* texto principal */
--warm-gray:    #6B7280   /* texto secundário */
--white:        #FFFFFF
```

### Tipografia
```
Display / Hero: "Playfair Display" Italic Bold — autoridade, editorial médico
Headings:       "Inter" weight 600–800 — precisão, tecnologia
Body:           "Inter" weight 300–400 — leitura limpa
Dados / Labels: "JetBrains Mono" — badges técnicos, CRO, números
```

Carregue via Google Fonts no `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,600;1,700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400&display=swap" rel="stylesheet">
```

### Linguagem Visual
- Cantos: `rounded-[1.5rem]` a `rounded-[2.5rem]` — elegante, não clínico demais
- Sombras: `box-shadow: 0 8px 48px rgba(11,31,58,0.12)` — navy sutil
- Noise overlay global: `<feTurbulence>` SVG inline, opacidade `0.025` — textura papel premium
- Divisores de seção: `clip-path: polygon(0 0, 100% 4%, 100% 100%, 0 96%)` — cortes diagonais remetendo a instrumentos cirúrgicos
- Botão primário: fundo navy, texto white, borda `1px solid rgba(184,150,12,0.5)`, hover: fill gold, texto navy
- Botão secundário: outline white, hover: fill `white/10`, texto white
- Micro-interações: `scale(1.02)` no hover com `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

---

## ARQUITETURA DE COMPONENTES

### A. NAVBAR — "Barra de Precisão"

Container pílula `fixed`, centralizado horizontalmente, `z-50`.

- **Topo da página:** fundo transparente, logo `/images/logo.png` branco, links `#F8F9FA`
- **Ao rolar:** `bg-[#0B1F3A]/90 backdrop-blur-xl`, borda `1px solid rgba(184,150,12,0.3)`
- **Conteúdo:** logo (28px altura) + "OdontoPrime" Inter 600 white | Links: Início · Especialidades · Sobre · Contato | Botão "Agendar" fundo gold, texto navy
- **Badge de credencial** ao lado do logo: `CRO-SP 00000` em JetBrains Mono 10px, silver, opacity 0.7
- **Mobile:** hamburger → menu lateral direito, fundo navy sólido
- **Transição:** `IntersectionObserver` no hero, `transition: all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)`

---

### B. HERO — "A Sala de Controle"

Altura `100dvh`. Background: `/images/dr-carlos.jpg` full-screen, `object-fit: cover`, `object-position: center top`.

Overlays em camadas:
1. `bg-gradient-to-r from-[#0B1F3A]/90 via-[#0B1F3A]/55 to-transparent`
2. `bg-gradient-to-t from-[#0B1F3A]/40 to-transparent`

**Conteúdo — terço inferior esquerdo, `pb-24 pl-16`:**
```
linha 1: "ODONTOPRIME STUDIO"     → JetBrains Mono 11px, gold, letter-spacing 0.4em, uppercase
linha 2: "Transformamos Sorrisos." → Playfair Display Italic Bold, 78px, white
linha 3: "Mudamos Vidas."          → Playfair Display Italic Bold, 78px, gold
subtítulo: "Odontologia digital de precisão, conforto absoluto e resultados que elevam sua autoestima. Experimente o padrão Prime de cuidado."
           → Inter 300, 17px, silver-light, max-width 500px, line-height 1.8
```

**Botões lado a lado (gap 16px):**
- "Agendar minha avaliação" → fundo gold, texto navy, Inter 600
- "Conhecer a Clínica" → outline white, texto white, hover fill `white/10`

**Micro-confiança** abaixo dos botões (delay 0.7s):
```
✦ Scanner Intraoral 3D   ✦ Sedação Consciente   ✦ Av. Paulista, SP
```
JetBrains Mono 11px, silver, letter-spacing 0.15em

**Animação GSAP entry:**
```javascript
gsap.from([linha1, linha2, linha3, subtitulo, botoes, micro], {
  y: 40, opacity: 0, duration: 1.0,
  stagger: 0.13, ease: "power2.out", delay: 0.2
})
```

**Mobile:** fontes hero reduzidas para 46px, conteúdo `pb-16 px-6`, subtítulo `max-width: 100%`.

---

### C. TRUST BAR — "Credenciais em Números"

Fundo navy, `border-y: 1px solid rgba(184,150,12,0.25)`, padding `py-5`.

5 itens em linha (flex, `overflow-x: auto` mobile), separados por `|` em gold/30:
```
★ 1.200+ Pacientes Atendidos
★ 14 Anos de Experiência
★ 4.9 ★ Google — 280 Avaliações
★ Tecnologia CAD/CAM & Scanner 3D
★ Seg–Sex 8h–20h | Sáb 8h–14h
```

Cada item: ícone Lucide (gold, 16px) + número Inter 700 white + label Inter 300 silver 12px.
**CountUp animado** ao entrar na viewport via ScrollTrigger.

---

### D. DIFERENCIAIS — "Tecnologia e Empatia"

Fundo `off-white`. Clip-path diagonal no topo.

Heading centralizado:
- "Tecnologia e Empatia" → Playfair Italic Bold 50px, navy
- "a serviço da sua saúde." → mesma fonte, gold

4 cards grade 2×2 (mobile 1 coluna). Cada card: fundo white, `rounded-[2rem]`, borda `1px solid rgba(11,31,58,0.08)`, sombra navy sutil. Hover: `translateY(-6px)`, borda gold, sombra gold.

```
Card 1 → ícone Scan (Lucide) — "Odontologia Digital"
Escaneamento intraoral 3D para planejamentos mais rápidos e previsíveis (sem aquelas massas desconfortáveis).

Card 2 → ícone ShieldCheck (Lucide) — "Conforto em 1º Lugar"
Ambiente projetado para reduzir a ansiedade, com opções de sedação consciente.

Card 3 → ícone Layers (Lucide) — "Atendimento Integrado"
Todas as especialidades em um só lugar, da prevenção à reabilitação oral complexa.

Card 4 → ícone Award (Lucide) — "Materiais Premium"
Trabalhamos apenas com as melhores marcas mundiais de implantes e porcelanas.
```

Ícone em círculo `bg-silver-light` (44px container, ícone navy 22px). Stagger `0.15s` ScrollTrigger.

---

### E. SOBRE O DR. CARLOS — "O Especialista"

Layout 2 colunas (45% | 55%), fundo navy. Clip-path diagonal topo e base.

**Coluna esquerda (imagem):**
`/images/dr-carlos.jpg`, `rounded-[2rem]`, sombra gold `0 16px 64px rgba(184,150,12,0.2)`.
Badge flutuante canto inferior direito: `bg-[#16355E]/80 backdrop-blur rounded-[1rem] p-3`:
```
"Dr. Carlos E. Ferraz"       → Inter 600, white, 14px
"CRO-SP 00000"               → JetBrains Mono 10px, silver, letter-spacing 0.15em
"Implantodontia & Estética"  → Inter 300, silver, 12px
```

**Coluna direita (texto):**
- Tag: `// SOBRE O ESPECIALISTA` → JetBrains Mono 11px, gold, letter-spacing 0.2em
- Heading: "Especialista em transformar sorrisos e devolver confiança." → Playfair Italic Bold 40px, white
- Body: "Sob a direção do Dr. Carlos Eduardo Ferraz, a OdontoPrime Studio combina tecnologia de ponta com um atendimento humanizado e preciso. Com mais de 14 anos dedicados à implantodontia e à estética dental, cada tratamento é planejado digitalmente para resultados previsíveis, naturais e duradouros." → Inter 300, 16px, silver-light, line-height 1.9
- Linha de credenciais: `Implantodontia · Estética Dental · Invisalign Certificado` em JetBrains Mono 12px, gold
- CTA: botão outline gold "Agendar com Dr. Carlos"

**Animação ScrollTrigger:** imagem `x: -50 → 0, opacity: 0 → 1`, texto `x: 50 → 0, opacity: 0 → 1`, simultâneos.

---

### F. ESPECIALIDADES — "Nossas Especialidades"

Fundo `off-white`. Heading: "Nossas Especialidades" Playfair Italic Bold 52px navy + subtítulo "Soluções completas e integradas para a sua saúde e estética bucal." Inter 300.

**Tabs de categoria** em pílulas horizontais centralizados:
- `Estética Dental & Harmonização` | `Reabilitação Oral & Saúde`
- Ativa: fundo navy, texto white. Inativa: borda `navy/20`, texto warm-gray. Hover: borda navy.
- Troca de conteúdo com fade + slide leve.

**3 cards por aba** (grade responsiva 3 colunas → 1 mobile):
- Fundo white, `rounded-[2rem]`, borda `1px solid rgba(11,31,58,0.07)`
- Número em JetBrains Mono 10px gold: `01 ——`
- Título Inter 700 18px navy
- Descrição completa (texto abaixo) Inter 300 14px warm-gray
- Rodapé: badge categoria silver-light + "Saiba mais →" gold
- Hover: `translateY(-4px)`, borda navy/30

**Estética Dental & Harmonização:**
1. **Lentes de Contato Dental** — Lâminas ultrafinas de porcelana feitas sob medida com tecnologia CAD/CAM para corrigir formato, cor e alinhamento dos dentes, proporcionando um sorriso de capa de revista, mas com naturalidade.
2. **Clareamento Dental a Laser** — Recupere o branco natural dos seus dentes em poucas sessões, com protocolos seguros que minimizam a sensibilidade.
3. **Invisalign (Ortodontia Invisível)** — Alinhe seus dentes de forma discreta, rápida e confortável com os alinhadores transparentes mais avançados do mundo.

**Reabilitação Oral & Saúde:**
1. **Implantes Dentários de Carga Imediata** — Recupere sua função mastigatória e confiança com implantes de titânio de alta tecnologia, permitindo a colocação da prótese em um tempo muito mais curto.
2. **Check-up Preventivo Digital** — Um exame minucioso usando câmeras intraorais de alta definição que aumenta a imagem em até 60x, permitindo identificar problemas em estágio inicial antes que causem dor.
3. **Endodontia Mecanizada** — Tratamento de canal realizado em sessão única na maioria dos casos, utilizando microscopia e limas rotatórias para máximo conforto e precisão.

---

### G. DIVISOR VISUAL — Recepção em Parallax

Seção `55vh` full-width. Background: `/images/recepcao.jpg`, `object-fit: cover`.
Parallax GSAP: `y: -70px` ao rolar via ScrollTrigger.
Overlay: `bg-gradient-to-t from-[#0B1F3A]/70 via-transparent to-[#0B1F3A]/30`.

Texto centralizado sobre o overlay:
```
"PRECISÃO CIRÚRGICA."   → JetBrains Mono 13px, gold, letter-spacing 0.4em, uppercase
"Conforto absoluto."    → Playfair Italic Bold 58px, white
```

---

### H. TECNOLOGIA NA PRÁTICA

Layout 2 colunas (55% texto | 45% imagem), fundo navy. Clip-path diagonal.

**Coluna esquerda:**
- Tag: `// DIAGNÓSTICO DIGITAL` → JetBrains Mono 11px, gold
- Heading: "Tecnologia que você vê — e sente a diferença." → Playfair Italic Bold 40px, white
- Body: "Na OdontoPrime Studio, diagnóstico e planejamento são feitos digitalmente. Usamos scanners intraorais 3D, câmeras de alta definição com zoom de até 60x e microscopia operatória para identificar problemas antes que causem dor — e para mostrar o seu resultado antes mesmo de começar." → Inter 300, 16px, silver-light, line-height 1.9
- 3 bullets JetBrains Mono 13px gold:
  - `→ Scanner Intraoral 3D`
  - `→ Câmera Intraoral HD 60x`
  - `→ Microscópio Operatório`

**Coluna direita:** `/images/procedimento.jpg`, `rounded-[2rem]`, sombra gold sutil. Hover: `scale(1.02)`, `transition: transform 0.4s ease`, `overflow-hidden`.

**Animação ScrollTrigger:** texto `x: -40 → 0`, imagem `x: 40 → 0`, ambos com `opacity: 0 → 1`.

---

### I. DEPOIMENTOS — "Histórias Reais, Sorrisos Reais"

Fundo `off-white`. Heading: **"Histórias Reais,"** Playfair Italic navy + **"Sorrisos Reais."** gold.

Carrossel horizontal, autoplay 4.5s, pausado no hover, swipe mobile habilitado.

**Card 1 — Juliana C.:** Avatar círculo "JC" (bg navy, Inter 600 white), nome + cidade, ⭐⭐⭐⭐⭐, texto: "Sempre tive pavor de dentista, mas a equipe do Dr. Carlos me passou tanta segurança que fiz meu tratamento com zero dor. O resultado das minhas facetas ficou incrivelmente natural!"

**Card 2 — Roberto M.:** Avatar "RM", texto: "Estrutura fantástica. Fiz meu implante dentário e a recuperação foi muito mais rápida do que eu imaginava. Recomendo de olhos fechados."

**Card 3 — Camila F.:** Avatar "CF", texto: "Finalmente encontrei uma clínica onde me sinto ouvida. O escaneamento 3D é sensacional, pude ver como meu sorriso ficaria antes mesmo de começar."

Cada card: fundo white, `rounded-[2rem]`, borda `1px solid rgba(11,31,58,0.08)`. Aspas Playfair 90px navy/10 no canto superior esquerdo.
Dots indicadores: gold. Setas: navy com hover gold.

---

### J. CTA FINAL — "O Primeiro Passo"

Fundo: `linear-gradient(135deg, #0B1F3A 0%, #16355E 50%, #0B1F3A 100%)`.
Borda superior: `1px solid rgba(184,150,12,0.3)`.

Conteúdo centralizado:
```
/images/logo.png (44px, branco)
"ODONTOPRIME STUDIO"                    → JetBrains Mono 11px, gold, letter-spacing 0.4em
"Dê o primeiro passo para o sorriso    → Playfair Italic Bold 62px, white (mobile 40px)
que você sempre sonhou."
"Nossa equipe de especialistas está     → Inter 300, 16px, silver-light
pronta para criar um planejamento
digital exclusivo para você."
[botão gold: "Falar com um Especialista no WhatsApp" + ícone MessageCircle]
[micro-confiança]: "✦ Sem compromisso  ✦ Resposta imediata  ✦ Av. Paulista, SP"
                   JetBrains Mono 11px, silver, letter-spacing 0.15em
```

---

### K. FOOTER

Fundo `charcoal`, `rounded-t-[3rem]`, padding `pt-16 pb-8`.

Grid 3 colunas (mobile: 1 coluna):
- **Col 1:** `/images/logo.png` (32px) + "OdontoPrime Studio" Inter 600 white + slogan Inter 300 silver + `CRO-SP 00000 | CNPJ 11.222.333/0001-44` JetBrains Mono 10px warm-gray
- **Col 2:** Navegação Inter 300 white/70 com hover white
- **Col 3:** WhatsApp, Instagram, e-mail, horários Inter 300 silver

**Indicador de status dinâmico** (JavaScript, hora local do visitante):
- Seg–Sex 8h–20h, Sáb 8h–14h → ponto gold pulsante + "Clínica Aberta" JetBrains Mono gold
- Fora do horário → ponto cinza + "Clínica Fechada" JetBrains Mono warm-gray

Aviso legal bottom: `"Cirurgião-Dentista — CRO-SP 00000 | OdontoPrime Studio | São Paulo – SP"` JetBrains Mono 10px warm-gray, `text-align: center`, `border-top: 1px solid rgba(255,255,255,0.06)`, `padding-top: 24px`.

---

## COMPONENTES FIXOS — SEMPRE INCLUIR

### WhatsApp Flutuante
```jsx
// Canto inferior direito, z-index máximo, sempre visível
// Cor: #25D366 | Ícone: MessageCircle (Lucide, white, 24px)
// Pulso: ring animado verde a cada 3s (CSS keyframes)
// Tooltip ao hover: "Falar com especialista"
// Link: wa.me/5511988887777?text=Olá! Vim pelo site e gostaria de agendar uma avaliação na OdontoPrime Studio.
// Comportamento scroll: opacity 0.35 ao rolar para cima, 1 ao rolar para baixo (ScrollTrigger)
```

### Banner LGPD
```jsx
// Fixo no rodapé da tela (position: fixed, bottom: 0), NÃO é modal
// Fundo: #0B1F3A/95 com backdrop-blur
// Texto: "Usamos cookies para melhorar sua experiência." Inter 300 white/80
// Botão "Aceitar": fundo gold, texto navy, Inter 600
// Link "Política de Privacidade": underline gold
// Após aceite: slide-down com transição, salvar em localStorage
```

---

## REQUISITOS TÉCNICOS — NUNCA ALTERE

- **Stack:** React 19, Tailwind CSS v3.4.17, GSAP 3 + ScrollTrigger, Lucide React
- **Imagens:** exclusivamente `public/images/` com os 4 nomes exatos definidos acima — zero Unsplash, zero geração de imagem
- **Estrutura:** `App.jsx` único se < 600 linhas, ou dividir em `components/` se maior. `index.css` único.
- **Animações:** todas dentro de `gsap.context()` + `ctx.revert()` no cleanup do `useEffect`
- **Easing padrão:** `power2.out` para entradas, `power2.inOut` para transformações
- **Stagger:** `0.13` para texto, `0.18` para cards
- **Responsividade:** mobile-first. Hero 46px mobile. Navbar hamburger. Cards empilham. WhatsApp sempre visível.
- **Performance:** `loading="lazy"` em todas as imagens exceto hero. Fontes `display=swap`. GSAP com `defer`.
- **SEO:** `<title>OdontoPrime Studio · Implantes & Estética Dental · São Paulo</title>` + `<meta name="description" content="Odontologia digital de precisão na Av. Paulista. Implantes, lentes de contato dental, Invisalign e muito mais com o Dr. Carlos Eduardo Ferraz. Agende sua avaliação.">`
- **Acessibilidade:** contraste WCAG AA em todos os textos, `focus-visible` estilizado, `alt` real em todas as imagens
- **Sem placeholders:** todos os textos, cards, animações e formulários implementados desde o primeiro build

---

## SEQUÊNCIA DE CONSTRUÇÃO

1. Configurar variáveis CSS no `index.css` (paleta completa + noise overlay)
2. Importar fontes no `index.html`
3. Navbar → Hero → TrustBar → Diferenciais → Sobre Dr. Carlos → Especialidades → Divisor Recepção → Tecnologia → Depoimentos → CTA Final → Footer
4. Adicionar WhatsApp flutuante + banner LGPD
5. Conectar todas animações GSAP com context + cleanup
6. Testar: 375px (iPhone SE) · 768px (iPad) · 1440px (desktop)
7. Verificar: 4 imagens locais referenciadas corretamente, todos textos do briefing presentes, CRO no footer, indicador de horário funcionando

---

**Diretriz final:** "Não construa um site odontológico. Construa a sala de espera digital do Dr. Carlos — onde o paciente já sai convencido antes mesmo de sentar na cadeira."
