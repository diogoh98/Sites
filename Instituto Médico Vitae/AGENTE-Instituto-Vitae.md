# AGENTE — CONSTRUTOR DE SITE: INSTITUTO MÉDICO VITAE

## MISSÃO

Construa o site completo do **Instituto Médico Vitae**. Este é um instituto de medicina integrativa e preventiva — o design deve transmitir calma, confiança científica e acolhimento humano. Paleta: teal profundo, navy e branco com toques verdes. Cada seção deve fazer o paciente sentir que está em boas mãos antes mesmo de marcar uma consulta. Leia este documento inteiro antes de escrever uma linha de código.

---

## ⚠️ REGRA DE IMAGENS — LEIA ANTES DE QUALQUER COISA

Este projeto **não possui fotos prontas**. Você deve gerar todas as imagens usando a ferramenta de geração de imagens do Antigravity com os prompts exatos abaixo. Gere cada imagem, salve em `public/images/` com os nomes definidos, e referencie esses caminhos no código. **Não use Unsplash. Não invente imagens.**

### Prompts de geração — execute um por um:

**`public/images/dr-roberto.jpg`**
> A professional portrait of Dr. Roberto Salgado, a mature, trustworthy 50-year-old male doctor with silvering hair, wearing a crisp white medical coat over a light blue dress shirt and a stethoscope around his neck. He is smiling warmly in a bright, modern medical office. The background is softly blurred, showing a neat desk, a subtle anatomy model, and bright natural light. Compassionate and authoritative atmosphere. Photorealistic, 4K quality.

**`public/images/consulta.jpg`**
> A medium shot of a modern medical consultation. An attentive doctor in a white coat is sitting across a desk from a relaxed female patient, discussing a digital tablet screen together. The office is bright, clean, with warm wood accents and green plants. Emphasizes patient-doctor communication and modern care. Photorealistic, warm lighting.

**`public/images/recepcao.jpg`**
> A bright, sophisticated medical clinic reception area. A sleek, curved reception desk, comfortable waiting chairs in soft gray and teal tones. Large windows letting in natural light, a minimalist water feature, and clean white walls. Atmosphere is calming, clean, and high-end. Photorealistic, architectural photography style.

---

## ⚠️ LOGO — SVG INLINE OBRIGATÓRIO

**Não use arquivo de imagem para a logo.** Implemente o logo diretamente como componente SVG no React para garantir qualidade perfeita em qualquer tamanho e resolução. Crie um componente `<VitaeLogo />` com o seguinte SVG — folha estilizada com cruz médica sutil, em teal e navy:

```jsx
const VitaeLogo = ({ size = 40, variant = "color" }) => {
  const teal  = variant === "white" ? "#FFFFFF" : "#0D7377";
  const navy  = variant === "white" ? "#FFFFFF" : "#14213D";
  const light = variant === "white" ? "rgba(255,255,255,0.5)" : "#32E0C4";

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none"
         xmlns="http://www.w3.org/2000/svg">
      {/* Folha principal esquerda */}
      <path d="M24 42 C14 34 8 24 10 14 C14 6 22 4 24 8 C24 8 24 8 24 8Z"
            fill={teal} opacity="0.9"/>
      {/* Folha principal direita */}
      <path d="M24 42 C34 34 40 24 38 14 C34 6 26 4 24 8 C24 8 24 8 24 8Z"
            fill={navy} opacity="0.85"/>
      {/* Cruz médica sutil no centro */}
      <rect x="21.5" y="16" width="5" height="14" rx="2" fill="white" opacity="0.9"/>
      <rect x="17" y="20.5" width="14" height="5" rx="2" fill="white" opacity="0.9"/>
      {/* Brilho no topo */}
      <circle cx="24" cy="9" r="2.5" fill={light} opacity="0.7"/>
    </svg>
  );
};
```

Use `<VitaeLogo size={36} />` na navbar, `<VitaeLogo size={48} />` no footer, `<VitaeLogo size={64} variant="white" />` no CTA final.

---

## IDENTIDADE DA MARCA

- **Nome:** Instituto Médico Vitae
- **Slogan:** Sua saúde no centro do nosso cuidado.
- **Profissional:** Dr. Roberto Salgado — Clínico Geral e Especialista em Medicina Preventiva
- **Endereço:** Av. João Paulino Vieira Filho, 500, Salas 801/802, Novo Centro — Maringá, PR, CEP 87020-015
- **WhatsApp:** (44) 99111-2222
- **E-mail:** atendimento@institutovitaeficticio.com.br
- **Instagram / Facebook:** @institutovitae.ficticio
- **CNPJ:** 44.555.666/0001-88

---

## DESIGN SYSTEM — SIGA RIGOROSAMENTE

### Paleta de Cores
```css
--teal:         #0D7377   /* cor principal — saúde, confiança, natureza */
--teal-mid:     #14919B   /* hover, bordas */
--teal-light:   #E0F4F4   /* backgrounds suaves, badges */
--teal-glow:    #32E0C4   /* acento vibrante — detalhe premium */
--navy:         #14213D   /* texto principal, contraste */
--navy-mid:     #1D3461   /* cards escuros, seções */
--off-white:    #F7FAFA   /* background principal */
--linen:        #EEF6F6   /* seções alternadas */
--white:        #FFFFFF
--warm-gray:    #6B7280   /* texto secundário */
--charcoal:     #111827   /* texto escuro máximo */
--green-soft:   #D1FAE5   /* badges sucesso, check-up */
--green-text:   #065F46   /* texto sobre green-soft */
```

### Tipografia
```
Display / Hero:  "Lora" Italic — humanizado, literário, transmite cuidado
Headings:        "Nunito" weight 600–800 — acolhedor, moderno, não frio
Body:            "Nunito" weight 300–400 — leve, legível
Dados / Labels:  "DM Mono" weight 400 — CRM, CNPJ, badges técnicos
```

Google Fonts no `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,500;1,600;1,700&family=Nunito:wght@300;400;500;600;700;800&family=DM+Mono:wght@400&display=swap" rel="stylesheet">
```

### Linguagem Visual
- Cantos: `rounded-[2rem]` a `rounded-[3rem]` — acolhedor, orgânico, sem frieza clínica
- Sombras: `box-shadow: 0 8px 40px rgba(13,115,119,0.10)` — teal sutil
- Noise overlay global: `<feTurbulence>` SVG inline, opacidade `0.03`
- Divisores: `clip-path: ellipse(60% 100% at 50% 0%)` — curvas orgânicas entre seções, remetem à natureza
- Botão primário: fundo teal, texto white, hover: teal-mid + `scale(1.02)`
- Botão secundário: outline teal, texto teal, hover: fundo teal-light
- Linha decorativa: `border-left: 3px solid teal-glow` em citações e destaques

---

## ARQUITETURA DE COMPONENTES

### A. NAVBAR — "Barra Acolhedora"

Container pílula `fixed`, centralizado, `z-50`.

- **Topo:** fundo transparente, logo `<VitaeLogo variant="white" size={36}/>` + "Instituto Vitae" Nunito 600 white, links white/90
- **Ao rolar:** `bg-white/85 backdrop-blur-xl`, borda `1px solid rgba(13,115,119,0.15)`, logo colorido, links navy
- **Conteúdo:** Logo + nome | Links: Início · Especialidades · Sobre · Contato | Botão "Agendar" fundo teal, texto white
- **Badge CRM** ao lado do nome: `CRM-PR 00000` em DM Mono 10px, teal-mid, opacity 0.8
- **Mobile:** hamburger → menu lateral, fundo white
- **Transição:** `IntersectionObserver` no hero, `transition: all 0.4s ease`

---

### B. HERO — "A Abertura Humana"

Altura `100dvh`. Background: `/images/dr-roberto.jpg` full-screen, `object-fit: cover`, `object-position: center top`.

Overlays:
1. `bg-gradient-to-r from-[#14213D]/88 via-[#14213D]/50 to-transparent`
2. `bg-gradient-to-t from-[#14213D]/35 to-transparent`

**Conteúdo — terço inferior esquerdo, `pb-24 pl-16`:**
```
linha 1: "INSTITUTO MÉDICO VITAE"     → DM Mono 11px, teal-glow, letter-spacing 0.35em, uppercase
linha 2: "Medicina Integrativa"       → Lora Italic 700, 80px, white
linha 3: "e Cuidado Humanizado"       → Lora Italic 700, 80px, teal-glow
linha 4: "para Toda a Vida."          → Lora Italic 700, 80px, white
subtítulo: "No Instituto Vitae, não tratamos apenas doenças; cuidamos de você
            de forma integral. Prevenção, diagnóstico preciso e acompanhamento contínuo."
           → Nunito 300, 17px, white/80, max-width 520px, line-height 1.85
```

**Botões lado a lado:**
- "Agendar minha consulta" → fundo teal, texto white, Nunito 600
- "Conhecer o Instituto" → outline white, texto white, hover fill white/10

**Micro-confiança** (delay 0.8s):
```
✦ Medicina Preventiva   ✦ Consultas Sem Pressa   ✦ Maringá, PR
```
DM Mono 11px, teal-glow/80, letter-spacing 0.15em

**Animação GSAP:**
```javascript
gsap.from([linha1, linha2, linha3, linha4, subtitulo, botoes, micro], {
  y: 36, opacity: 0, duration: 1.1,
  stagger: 0.11, ease: "power2.out", delay: 0.25
})
```

**Mobile:** hero fontes 44px, `pb-16 px-6`, subtítulo max-width 100%.

---

### C. TRUST BAR — "Confiança em Números"

Fundo navy, `border-y: 1px solid rgba(50,224,196,0.2)`, `py-5`.

5 itens em linha (overflow-x auto mobile), separados por `·` em teal-glow/30:
```
✦ 2.400+ Pacientes Acompanhados
✦ 18 Anos de Experiência Clínica
✦ 4.9 ★ Google — 195 Avaliações
✦ Medicina Preventiva & Integrativa
✦ Seg–Sex 8h–19h | Sáb 8h–13h
```

Ícone Lucide (teal-glow, 16px) + número Nunito 700 white + label Nunito 300 teal-light 12px.
**CountUp animado** via ScrollTrigger.

---

### D. NOSSA ABORDAGEM — "Por que Confiar ao Vitae?"

Fundo `off-white`. Clip-path elíptico no topo.

Heading centralizado:
- "Por que confiar sua saúde" → Lora Italic 700, 48px, navy
- "ao Instituto Vitae?" → Lora Italic 700, 48px, teal

4 cards grade 2×2 (mobile 1 coluna). Cada card: fundo white, `rounded-[2rem]`, borda `1px solid rgba(13,115,119,0.10)`. Hover: `translateY(-6px)`, borda teal, sombra teal.

```
Card 1 → ícone ShieldPlus (Lucide) — "Medicina Preventiva"
Foco em evitar doenças antes que elas apareçam, através de check-ups detalhados e mudança de estilo de vida.

Card 2 → ícone Clock (Lucide) — "Tempo de Consulta"
Acreditamos em consultas sem pressa. Tempo para ouvir sua história, entender seus sintomas e tirar todas as suas dúvidas.

Card 3 → ícone Activity (Lucide) — "Visão Integral"
O corpo humano funciona como um todo. Nossos diagnósticos conectam sintomas físicos, emocionais e hábitos de vida.

Card 4 → ícone HeartPulse (Lucide) — "Acompanhamento Contínuo"
Estamos com você em todas as etapas, desde o diagnóstico até o tratamento e a manutenção da saúde.
```

Ícone em círculo `bg-teal-light` (44px, ícone teal 22px). Título Nunito 700 navy. Body Nunito 300 warm-gray. Stagger ScrollTrigger `0.15s`.

---

### E. SOBRE O DR. ROBERTO — "O Médico"

Layout 2 colunas (45% imagem | 55% texto), fundo `linen`. Clip-path elíptico topo e base.

**Coluna esquerda:**
`/images/dr-roberto.jpg`, `rounded-[2.5rem]`, sombra teal `0 16px 56px rgba(13,115,119,0.18)`.

Badge flutuante canto inferior direito: `bg-white/90 backdrop-blur rounded-[1.5rem] p-4 border border-teal/20`:
```
<VitaeLogo size={28} />
"Dr. Roberto Salgado"         → Nunito 700, navy, 15px
"CRM-PR 00000"                → DM Mono 10px, teal, letter-spacing 0.15em
"Clínica Geral · Preventiva"  → Nunito 300, warm-gray, 12px
```

**Coluna direita:**
- Tag: `// SOBRE O ESPECIALISTA` → DM Mono 11px, teal, letter-spacing 0.2em
- Heading: "Um médico que acredita que prevenir é o maior ato de cuidar." → Lora Italic 700, 38px, navy
- Body: "Com 18 anos de experiência clínica, o Dr. Roberto Salgado construiu o Instituto Vitae sobre um princípio simples: o paciente deve ser ouvido em sua totalidade. Formado em Medicina pela UEM e especialista em Medicina Preventiva, combina raciocínio clínico rigoroso com uma abordagem genuinamente humanizada para criar planos de cuidado únicos para cada pessoa." → Nunito 300, 16px, warm-gray, line-height 1.95
- Linha citação: `border-left: 3px solid teal-glow`, padding-left 16px, texto Lora Italic 17px teal-mid: *"Não trato doenças. Cuido de pessoas."*
- Credenciais em linha: `Medicina UEM · Especialização Preventiva · Membro SBMFC` → DM Mono 12px, teal
- CTA: botão outline teal "Agendar com Dr. Roberto"

**Animação ScrollTrigger:** imagem `x: -50 → 0`, texto `x: 50 → 0`, `opacity: 0 → 1`.

---

### F. ESPECIALIDADES — "Nossas Áreas de Atuação"

Fundo `off-white`. Heading: "Nossas Áreas" Lora Italic navy + "de Atuação." teal. Subtítulo Nunito 300.

**Tabs de categoria:**
- `Check-up & Medicina Preventiva` | `Clínica Geral & Acompanhamento`
- Ativa: fundo teal, texto white. Inativa: borda teal/20, texto warm-gray.
- Troca com fade + `translateY(8px → 0)`.

**3 cards por aba** (grade 3 colunas → 1 mobile):
- Fundo white, `rounded-[2rem]`, borda `1px solid rgba(13,115,119,0.08)`
- Número DM Mono 10px teal: `01 ——`
- Título Nunito 700, 18px, navy
- Descrição completa Nunito 300, 14px, warm-gray
- Rodapé: badge (green-soft/green-text para preventiva, teal-light/teal para clínica geral) + "Saiba mais →" teal
- Hover: `translateY(-5px)`, borda teal/30

**Check-up & Medicina Preventiva:**
1. **Check-up Executivo Integral** — Avaliação médica completa, incluindo exames laboratoriais aprofundados, risco cardiovascular e avaliação metabólica, ideal para quem tem rotinas intensas e precisa otimizar o tempo.
2. **Gestão de Envelhecimento Saudável (Longevidade)** — Protocolos personalizados para manter a vitalidade, a massa muscular e a clareza mental ao longo dos anos, focando na qualidade de vida.
3. **Manejo de Doenças Crônicas** — Acompanhamento contínuo e humanizado para pacientes com hipertensão, diabetes, colesterol alto e distúrbios da tireoide, buscando o equilíbrio e a prevenção de complicações.

**Clínica Geral & Acompanhamento:**
1. **Consulta de Rotina e Diagnóstico** — Avaliação detalhada para queixas inespecíficas (dores, fadiga, alterações no sono). Nosso objetivo é investigar a raiz do problema, não apenas mascarar os sintomas.
2. **Avaliação Pré-Operatória (Risco Cirúrgico)** — Consultas rápidas e eficientes para liberação cirúrgica, com toda a segurança e os exames necessários para garantir o sucesso do seu procedimento.
3. **Medicina do Estilo de Vida** — Orientação médica para reeducação alimentar, prescrição de exercícios físicos (em conjunto com educadores físicos) e estratégias para manejo do estresse crônico.

---

### G. DIVISOR VISUAL — Recepção em Parallax

Seção `55vh` full-width. Background: `/images/recepcao.jpg`, parallax GSAP `y: -60px` via ScrollTrigger.
Overlay: `bg-gradient-to-t from-[#14213D]/65 via-transparent to-[#14213D]/25`.

Texto centralizado:
```
"CUIDADO INTEGRAL."   → DM Mono 13px, teal-glow, letter-spacing 0.4em, uppercase
"Sem pressa.          → Lora Italic 700, 56px, white
Sem atalhos."
```

---

### H. CONSULTA NA PRÁTICA

Layout 2 colunas espelhadas (imagem | texto), fundo navy. Clip-path elíptico.

**Coluna esquerda:** `/images/consulta.jpg`, `rounded-[2.5rem]`, sombra teal-glow sutil. Hover `scale(1.02)` suave.

**Coluna direita:**
- Tag: `// NA CONSULTA` → DM Mono 11px, teal-glow
- Heading: "Uma consulta diferente. Porque você é diferente." → Lora Italic 700, 38px, white
- Body: "No Instituto Vitae, cada consulta começa com uma escuta verdadeira. O Dr. Roberto usa câmeras de retinografia, avaliação funcional e protocolos de medicina integrativa para entender não apenas seus sintomas — mas a sua história, seus hábitos e seus objetivos de saúde." → Nunito 300, 16px, teal-light, line-height 1.9
- 3 bullets DM Mono 13px teal-glow:
  - `→ Avaliação Laboratorial Aprofundada`
  - `→ Medicina Integrativa & Funcional`
  - `→ Plano de Saúde Personalizado`

**Animação ScrollTrigger:** imagem `x: -40 → 0`, texto `x: 40 → 0`, `opacity: 0 → 1`.

---

### I. DEPOIMENTOS — "A Voz dos Nossos Pacientes"

Fundo `off-white`. Heading: **"A voz dos"** Lora Italic navy + **"nossos pacientes."** teal.

Carrossel autoplay 5s, pausado no hover, swipe mobile.

**Card 1 — Ricardo A.:** Avatar "RA" (circle bg teal, Nunito 700 white), ⭐⭐⭐⭐⭐, texto: "O Dr. Roberto é um médico excepcional. Fez uma investigação profunda sobre o meu cansaço constante e finalmente encontrou a causa. O atendimento da clínica é impecável."

**Card 2 — Silvia T.:** Avatar "ST", texto: "Fiquei impressionada com o tempo de consulta. É raro encontrar um médico que realmente te escuta sem ficar olhando para o relógio. Me senti muito acolhida."

**Card 3 — João M.:** Avatar "JM", texto: "Fiz meu check-up anual no Instituto Vitae e a experiência foi ótima. Instalações modernas e uma equipe super atenciosa do início ao fim."

Cards: fundo white, `rounded-[2rem]`, borda `1px solid rgba(13,115,119,0.08)`. Aspas decorativas Lora 90px teal/10 canto superior esquerdo.
Dots: teal. Setas: navy hover teal.

---

### J. CTA FINAL — "O Primeiro Passo"

Fundo: `linear-gradient(135deg, #14213D 0%, #0D7377 60%, #14213D 100%)`.
Borda superior: `1px solid rgba(50,224,196,0.25)`.

Centralizado:
```
<VitaeLogo size={64} variant="white" />
"INSTITUTO MÉDICO VITAE"               → DM Mono 11px, teal-glow, letter-spacing 0.4em
"Sua saúde é o seu maior              → Lora Italic 700, 60px, white (mobile 38px)
patrimônio. Não deixe
para depois."
"Agende sua consulta hoje mesmo e dê o primeiro passo para uma vida com mais energia, equilíbrio e bem-estar."
                                       → Nunito 300, 16px, teal-light
[botão teal-glow: "Agendar Consulta pelo WhatsApp" + ícone MessageCircle]
[micro-confiança]: "✦ Sem compromisso  ✦ Resposta em até 2h  ✦ Maringá, PR"
                   DM Mono 11px, teal-light/70, letter-spacing 0.15em
```

---

### K. FOOTER

Fundo `charcoal`, `rounded-t-[3.5rem]`, `pt-16 pb-8`.

Grid 3 colunas (mobile 1 coluna):
- **Col 1:** `<VitaeLogo size={36}/>` + "Instituto Médico Vitae" Nunito 600 white + slogan Nunito 300 teal-light + `CRM-PR 00000 | CNPJ 44.555.666/0001-88` DM Mono 10px warm-gray
- **Col 2:** Links Nunito 300 white/70 com hover white
- **Col 3:** WhatsApp, Instagram, e-mail, horários Nunito 300 teal-light

**Indicador de status dinâmico** (JavaScript, hora local):
- Seg–Sex 8h–19h, Sáb 8h–13h → ponto teal-glow pulsante + "Instituto Aberto" DM Mono teal-glow
- Fora do horário → ponto cinza + "Instituto Fechado" DM Mono warm-gray

Aviso legal: `"Médico — CRM-PR 00000 | Instituto Médico Vitae | Maringá – PR | Consulte sempre um médico."` DM Mono 10px warm-gray, centralizado, border-top sutil.

---

## COMPONENTES FIXOS

### WhatsApp Flutuante
```jsx
// Canto inferior direito, z-index máximo
// Cor: #25D366 | Ícone: MessageCircle Lucide white 24px
// Pulso: ring verde animado a cada 3s
// Tooltip: "Falar com o Instituto Vitae"
// Link: wa.me/5544991112222?text=Olá! Vim pelo site e gostaria de agendar uma consulta no Instituto Vitae.
// Scroll: opacity 0.35 ao rolar para cima, 1 ao rolar para baixo
```

### Banner LGPD
```jsx
// Fixo base da tela, NÃO modal
// Fundo: #14213D/95 backdrop-blur
// Texto Inter 300 white/80: "Usamos cookies para melhorar sua experiência."
// Botão "Aceitar": fundo teal, texto white
// Link "Política de Privacidade": underline teal-glow
// Após aceite: slide-down, salva localStorage
```

---

## REQUISITOS TÉCNICOS

- **Stack:** React 19, Tailwind CSS v3.4.17, GSAP 3 + ScrollTrigger, Lucide React
- **Logo:** componente SVG inline `<VitaeLogo />` — nunca arquivo de imagem
- **Imagens:** gerar com os 3 prompts acima → salvar em `public/images/` → referenciar no código
- **Estrutura:** `App.jsx` único se < 600 linhas, senão `components/`. `index.css` único.
- **Animações GSAP:** todas em `gsap.context()` + `ctx.revert()` no cleanup
- **Easing:** `power2.out` entradas, `power2.inOut` transformações. Stagger texto `0.11`, cards `0.15`
- **Responsivo:** mobile-first. Hero 44px mobile. Hamburger navbar. Cards empilhados.
- **Performance:** `loading="lazy"` exceto hero. Fontes `display=swap`.
- **SEO:** `<title>Instituto Médico Vitae · Medicina Preventiva · Maringá, PR</title>` + `<meta name="description" content="Instituto de medicina integrativa e preventiva em Maringá. Check-up completo, longevidade e cuidado humanizado com o Dr. Roberto Salgado. Agende sua consulta.">`
- **Acessibilidade:** WCAG AA, `focus-visible`, alt text real em todas as imagens
- **Zero placeholders:** todos os textos, serviços, depoimentos e animações implementados desde o primeiro build

---

## SEQUÊNCIA DE CONSTRUÇÃO

1. Gerar as 3 imagens com os prompts acima e salvar em `public/images/`
2. Configurar tokens CSS no `index.css` + noise overlay
3. Criar componente `<VitaeLogo />` em arquivo separado `src/components/VitaeLogo.jsx`
4. Importar fontes no `index.html`
5. Construir: Navbar → Hero → TrustBar → Nossa Abordagem → Sobre Dr. Roberto → Especialidades → Divisor Recepção → Consulta na Prática → Depoimentos → CTA Final → Footer
6. Adicionar WhatsApp flutuante + banner LGPD
7. Conectar todas animações GSAP
8. Testar: 375px · 768px · 1440px
9. Verificar: logo SVG renderizando corretamente em todos os tamanhos e variantes, imagens carregando, aviso CRM no footer, indicador de horário funcional

---

**Diretriz final:** "Não construa um site médico. Construa o primeiro momento de alívio do paciente — quando ele para de se preocupar e começa a confiar que está no lugar certo."
