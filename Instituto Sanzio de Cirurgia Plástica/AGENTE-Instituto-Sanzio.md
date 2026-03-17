# AGENTE — CONSTRUTOR DE SITE: INSTITUTO SANZIO DE CIRURGIA PLÁSTICA

## MISSÃO

Construa o site completo do **Instituto Sanzio de Cirurgia Plástica**. Este é o site de um cirurgião plástico de altíssimo padrão — posicionamento boutique de luxo, resultado natural, discrição absoluta. O design deve comunicar o que os pacientes mais precisam sentir antes de confiar o corpo a um cirurgião: **segurança, sofisticação e seriedade**. Paleta: carvão profundo, dourado escovado e creme. Leia este documento inteiro antes de escrever uma linha de código.

---

## ⚠️ REGRA DE IMAGENS — EXECUTE ANTES DE QUALQUER COISA

Este projeto não possui fotos prontas. Use a ferramenta de geração de imagens do Antigravity com os prompts abaixo. Gere cada imagem, salve em `public/images/` com os nomes exatos e referencie esses caminhos no código. **Nunca use Unsplash. Nunca invente caminhos.**

### Prompts de geração — execute um por um:

**`public/images/dr-rafael.jpg`**
> A professional portrait of Dr. Rafael Sanzio, a confident, refined 45-year-old male plastic surgeon with neat dark hair, wearing a premium tailored navy blue surgical scrub and a crisp white lab coat. He is standing in a luxurious, brightly lit medical office with floor-to-ceiling windows. Soft warm lighting, high-end minimalist decor with marble accents. Trustworthy and sophisticated atmosphere. Photorealistic, editorial photography quality.

**`public/images/recepcao.jpg`**
> Luxurious waiting room of a high-end plastic surgery clinic. Minimalist design, plush cream curved sofas, light beige marble walls, soft warm indirect lighting, a sleek reception desk, sophisticated floral arrangement. Calming, exclusive, and expensive atmosphere. Architectural photography, wide angle, 4K quality.

**`public/images/consulta.jpg`**
> A caring plastic surgeon in navy scrubs sitting at a sleek desk with a female patient in a modern, bright consultation room. They are looking at a 3D body simulation on a high-tech tablet. Bright natural light, professional, empathetic, and reassuring atmosphere. Photorealistic.

---

## ⚠️ LOGO — SVG INLINE OBRIGATÓRIO

**Não use arquivo de imagem para o logo.** Implemente diretamente como componente React SVG. Linha contínua delicada formando uma silhueta feminina abstrata em dourado sobre fundo transparente — minimalista e luxuoso.

```jsx
const SanzioLogo = ({ size = 44, variant = "gold" }) => {
  const gold    = variant === "white" ? "#FFFFFF" : "#B8960C";
  const goldMid = variant === "white" ? "rgba(255,255,255,0.6)" : "#D4AF37";
  const dark    = variant === "white" ? "#FFFFFF" : "#1A1A1A";

  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 44 48"
         fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Silhueta linha contínua — curva superior (ombro/pescoço) */}
      <path
        d="M8 38 C8 30 12 24 18 20 C20 18.5 21 16 22 13 C23 10 24 8 24 6 C24 4 23 2.5 22 2 C21 1.5 20 2 19.5 3 C19 4 19.5 5.5 20 6.5 C21 8.5 22 10 22 13"
        stroke={gold} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Curva do busto — linha descendente elegante */}
      <path
        d="M18 20 C15 22 12 26 11 30 C10 34 11 38 12 40 C13 42 14 43 16 43.5 C18 44 20 43.5 22 43 C24 42.5 26 44 28 43.5 C30 43 31 42 32 40 C33 38 34 34 33 30 C32 26 29 22 26 20 C24 18.5 23 16 22 13"
        stroke={gold} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Detalhe — ponto de luz no topo */}
      <circle cx="22" cy="5" r="1.8" fill={goldMid} opacity="0.8"/>
      {/* Linha base decorativa */}
      <line x1="6" y1="47" x2="38" y2="47"
            stroke={gold} strokeWidth="0.6" opacity="0.5"/>
    </svg>
  );
};
```

Use `<SanzioLogo size={38} />` na navbar, `<SanzioLogo size={52} variant="white" />` no CTA final e footer.

---

## IDENTIDADE DA MARCA

- **Nome:** Instituto Sanzio de Cirurgia Plástica
- **Slogan:** A arte de esculpir a sua melhor versão com segurança e naturalidade.
- **Profissional:** Dr. Rafael Sanzio — Cirurgião Plástico, Membro Titular da SBCP
- **Endereço:** Av. Tiradentes, 1200, Ed. Excellence, Cobertura 01, Zona 1 — Maringá, PR, CEP 87013-220
- **WhatsApp:** (44) 98888-5555
- **E-mail:** atendimento@institutosanzioficticio.com.br
- **Instagram / TikTok:** @dr.rafaelsanzio.ficticio
- **CNPJ:** 55.666.777/0001-99

---

## DESIGN SYSTEM — SIGA RIGOROSAMENTE

### Paleta de Cores
```css
--charcoal:      #1A1A1A   /* cor principal — sofisticação máxima */
--charcoal-mid:  #2C2C2C   /* cards escuros, superfícies */
--charcoal-soft: #3D3D3D   /* hover escuro */
--gold:          #B8960C   /* acento dourado — extraído do logo */
--gold-light:    #D4AF37   /* hover dourado, brilho */
--gold-pale:     #F5ECC8   /* badges, destaques muito suaves */
--cream:         #FAF7F2   /* background principal */
--linen:         #F2EDE4   /* seções alternadas */
--warm-white:    #FFFDF9   /* cards, superfícies claras */
--warm-gray:     #8A8480   /* texto secundário */
--dark-text:     #111111   /* texto principal escuro */
--white:         #FFFFFF
```

### Tipografia
```
Display / Hero:  "Cormorant Garamond" Italic — elegância, alta moda, luxo europeu
Headings:        "Montserrat" weight 500–700 — preciso, premium, moderno
Body:            "Montserrat" weight 300–400 — clean, respira
Dados / Labels:  "Courier Prime" — badges técnicos, CRM, SBCP, números
```

Google Fonts no `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600;1,700&family=Montserrat:wght@300;400;500;600;700&family=Courier+Prime:wght@400&display=swap" rel="stylesheet">
```

### Linguagem Visual
- Cantos: `rounded-[0.5rem]` a `rounded-[1.5rem]` — mais retos que os anteriores, remetem a arquitetura de luxo
- Sombras: `box-shadow: 0 12px 60px rgba(26,26,26,0.12)` — carvão sutil e elegante
- Noise overlay: `<feTurbulence>` SVG inline, opacidade `0.02` — sutilíssimo, como papel de algodão
- Divisores: `clip-path: polygon(0 0, 100% 0, 100% 92%, 50% 100%, 0 92%)` — "V" suave no fundo das seções
- Linha decorativa dourada: `border-bottom: 1px solid rgba(184,150,12,0.3)` em headings de destaque
- Botão primário: fundo charcoal, texto cream, borda `1px solid rgba(184,150,12,0.4)`, hover: fill gold, texto charcoal
- Botão secundário: outline cream, texto cream, hover: fill `cream/10`
- Micro-detalhe: ponto dourado `·` como separador entre credenciais e informações

---

## ARQUITETURA DE COMPONENTES

### A. NAVBAR — "A Entrada do Instituto"

Container pílula `fixed`, centralizado, `z-50`.

- **Topo:** fundo transparente, `<SanzioLogo variant="white" size={34}/>` + "Instituto Sanzio" Montserrat 500 white letter-spacing 0.08em, links white/85
- **Ao rolar:** `bg-[#FAF7F2]/92 backdrop-blur-xl`, borda `1px solid rgba(184,150,12,0.2)`, logo colorido, links dark-text
- **Conteúdo:** Logo + nome | Links: Início · Procedimentos · Sobre · Contato | Botão "Agendar Consulta" outline gold, hover fill gold texto charcoal
- **Badge SBCP** ao lado do nome: `SBCP · CRM-PR 00000` Courier Prime 9px gold/70, letter-spacing 0.1em
- **Mobile:** hamburger → menu lateral direito, fundo charcoal

---

### B. HERO — "A Primeira Impressão"

Altura `100dvh`. Background: `/images/dr-rafael.jpg` full-screen, `object-fit: cover`, `object-position: center top`.

Overlays em camadas:
1. `bg-gradient-to-r from-[#1A1A1A]/92 via-[#1A1A1A]/55 to-transparent`
2. `bg-gradient-to-t from-[#1A1A1A]/50 to-transparent`

**Conteúdo — terço inferior esquerdo, `pb-28 pl-16`:**
```
linha 1: "INSTITUTO SANZIO"             → Courier Prime 11px, gold, letter-spacing 0.5em, uppercase
linha 2: "Excelência, Segurança"        → Cormorant Garamond Italic 700, 82px, white
linha 3: "e Resultados Naturais."       → Cormorant Garamond Italic 700, 82px, gold
subtítulo: "Mais do que uma cirurgia, uma jornada de transformação e resgate da
            sua autoestima, conduzida com o mais alto rigor técnico e atendimento exclusivo."
           → Montserrat 300, 16px, white/75, max-width 500px, line-height 1.9
```

**Botões:**
- "Agendar minha consulta" → fundo gold, texto charcoal, Montserrat 600
- "Conhecer o Dr. Rafael Sanzio" → outline white/70, texto white, hover fill white/8

**Micro-confiança** (delay 0.75s):
```
✦ Membro Titular SBCP   ✦ Hospital de Ponta   ✦ Maringá, PR
```
Courier Prime 11px, gold/70, letter-spacing 0.2em

**Animação GSAP:**
```javascript
gsap.from([linha1, linha2, linha3, sub, botoes, micro], {
  y: 44, opacity: 0, duration: 1.2,
  stagger: 0.14, ease: "power3.out", delay: 0.3
})
```

**Mobile:** fontes hero 44px, `pb-16 px-6`.

---

### C. TRUST BAR — "O Padrão Sanzio"

Fundo charcoal, `border-y: 1px solid rgba(184,150,12,0.2)`, `py-5`.

5 itens em linha (overflow-x auto mobile), separados por `·` em gold/25:
```
✦ 800+ Cirurgias Realizadas
✦ 15 Anos de Experiência
✦ Membro Titular SBCP
✦ Tecnologia Renuvion & 3D
✦ Seg–Sex 9h–18h
```

Ícone Lucide (gold, 15px) + número Montserrat 700 white + label Montserrat 300 warm-gray 12px.
**CountUp** nos números via ScrollTrigger.

---

### D. A EXPERIÊNCIA SANZIO — "O Mais Alto Padrão"

Fundo `cream`. Clip-path "V" sutil no topo.

Heading centralizado:
- "O mais alto padrão" → Cormorant Garamond Italic 700, 52px, charcoal
- "em Cirurgia Plástica." → mesma fonte, gold
- Linha dourada decorativa `2px solid gold/30` centralizada, largura 60px, abaixo do heading

4 cards grade 2×2 (mobile 1 col). Fundo warm-white, `rounded-[1rem]`, borda `1px solid rgba(184,150,12,0.12)`. Hover: `translateY(-6px)`, borda gold/40, sombra gold.

```
Card 1 → ícone ShieldCheck — "Segurança em 1º Lugar"
Cirurgias realizadas exclusivamente em hospitais de ponta, com retaguarda de UTI e equipe multidisciplinar.

Card 2 → ícone Scan — "Tecnologia Avançada"
Uso de simuladores 3D, tecnologias de retração de pele (Renuvion/Argoplasma) e ultrassom para maior precisão.

Card 3 → ícone Activity — "Recuperação Acelerada"
Protocolos modernos de recuperação (Fast Track Recovery), equipe de enfermagem e fisioterapia especializada no pós-operatório.

Card 4 → ícone Star — "Atendimento Boutique"
Discrição absoluta, conforto e um cuidado individualizado desde a primeira consulta até a alta médica.
```

Ícone em quadrado `rounded-[0.75rem] bg-gold-pale` (44px, ícone gold 20px). Título Montserrat 600 charcoal. Body Montserrat 300 warm-gray. Stagger ScrollTrigger `0.15s`.

---

### E. SOBRE O DR. RAFAEL — "O Cirurgião"

Layout 2 colunas (42% imagem | 58% texto), fundo charcoal.

**Coluna esquerda:**
`/images/dr-rafael.jpg`, `rounded-[1.5rem]`, sombra gold `0 20px 80px rgba(184,150,12,0.15)`.

Badge flutuante canto inferior direito, `bg-[#2C2C2C]/90 backdrop-blur rounded-[1rem] p-4 border border-gold/20`:
```
<SanzioLogo size={24} />
"Dr. Rafael Sanzio"           → Montserrat 600, white, 14px
"CRM-PR 00000 · SBCP"         → Courier Prime 10px, gold, letter-spacing 0.15em
"Cirurgião Plástico"          → Montserrat 300, warm-gray, 12px
```

**Coluna direita:**
- Tag: `// SOBRE O CIRURGIÃO` → Courier Prime 10px, gold, letter-spacing 0.25em, uppercase
- Heading: "Arte, técnica e comprometimento com o seu resultado." → Cormorant Garamond Italic 700, 40px, white
- Linha dourada decorativa 40px abaixo do heading
- Body: "Com 15 anos dedicados à cirurgia plástica e reconstrutiva, o Dr. Rafael Sanzio construiu sua reputação sobre três pilares inegociáveis: segurança cirúrgica máxima, resultados genuinamente naturais e uma relação de confiança absoluta com cada paciente. Membro Titular da Sociedade Brasileira de Cirurgia Plástica (SBCP), opera exclusivamente em hospitais credenciados com estrutura de UTI e utiliza as mais avançadas tecnologias disponíveis no mundo." → Montserrat 300, 15.5px, white/70, line-height 1.95
- Citação com borda: `border-left: 2px solid gold`, padding-left 16px, Cormorant Garamond Italic 18px white/90: *"Cada procedimento é único. Cada resultado, uma responsabilidade que levo com profundidade."*
- Credenciais: `Membro Titular SBCP · Cirurgia Reconstrutiva · Rinoplastia Estruturada · Lipo HD` → Courier Prime 11px gold/80
- CTA: botão outline gold "Agendar consulta com Dr. Rafael"

**Animação ScrollTrigger:** imagem `x: -55 → 0`, texto `x: 55 → 0`, `opacity: 0 → 1`.

---

### F. PROCEDIMENTOS — "Nossos Procedimentos"

Fundo `cream`. Heading: "Nossos" Cormorant Italic charcoal + "Procedimentos" gold. Subtítulo Montserrat 300.

**Tabs de categoria** — pílulas com ícone + label:
- `✨ Contorno Corporal` | `🌸 Cirurgias Mamárias` | `👤 Cirurgias Faciais`
- Ativa: fundo charcoal, texto cream, borda gold/30. Inativa: borda charcoal/15, texto warm-gray.
- Troca: fade + `translateY(6px → 0)` suave.

**3 cards por aba** (grade 3 col → 1 mobile):
- Fundo warm-white, `rounded-[1.2rem]`, borda `1px solid rgba(26,26,26,0.07)`
- Número Courier Prime 10px gold: `01 ——`
- Título Montserrat 600, 17px, charcoal
- Descrição completa (texto abaixo) Montserrat 300, 13.5px, warm-gray, line-height 1.8
- Rodapé: badge categoria (gold-pale/gold) + "Saiba mais →" gold sem fundo
- Hover: `translateY(-5px)`, borda gold/25, sombra charcoal sutil

**✨ Contorno Corporal:**
1. **Lipoaspiração HD e MD (Alta Definição)** — Escultura do contorno corporal com foco na definição muscular. Utilizamos tecnologias guiadas por ultrassom e aparelhos de retração de pele para resultados atléticos e precisos, respeitando a anatomia de cada paciente.
2. **Abdominoplastia (Mila)** — Remoção do excesso de pele e flacidez do abdômen, com amarração dos músculos retos abdominais (plicatura) para uma barriga lisa e um umbigo com aspecto natural.
3. **Gluteoplastia (Lipoenxertia ou Prótese)** — Remodelamento dos glúteos para projeção, volume e harmonia, utilizando a gordura da própria paciente (lipoenxertia) ou implantes de silicone de última geração.

**🌸 Cirurgias Mamárias:**
1. **Mastopexia (Lifting de Mamas)** — Correção da flacidez e queda das mamas, devolvendo firmeza e contorno. Pode ser realizada com ou sem o uso de implantes de silicone (próteses), dependendo do volume desejado.
2. **Mamoplastia de Aumento (Prótese de Silicone)** — Aumento do volume mamário utilizando a técnica de Recuperação Rápida (R24R), que permite o retorno às atividades cotidianas em tempo recorde, com incisões mínimas e sutiã interno.
3. **Mamoplastia Redutora** — Redução do volume e peso das mamas para alívio de dores nas costas e melhora da proporção corporal, garantindo um formato bonito e simétrico.

**👤 Cirurgias Faciais:**
1. **Rinoplastia Estruturada e Preservadora** — Remodelamento estético e funcional do nariz. Foco em resultados super naturais que harmonizem com os traços do seu rosto, preservando a função respiratória.
2. **Blefaroplastia (Cirurgia das Pálpebras)** — Rejuvenescimento do olhar através da remoção do excesso de pele e bolsas de gordura ao redor dos olhos, eliminando o aspecto de cansaço.
3. **Deep Plane Facelift** — A técnica mais moderna de rejuvenescimento facial. Reposicionamento dos tecidos profundos da face e pescoço, garantindo resultados duradouros sem o aspecto "esticado" das técnicas antigas.

---

### G. DIVISOR VISUAL — Recepção em Parallax

Seção `58vh` full-width. Background: `/images/recepcao.jpg`, parallax GSAP `y: -65px` via ScrollTrigger.
Overlay: `bg-gradient-to-t from-[#1A1A1A]/72 via-[#1A1A1A]/20 to-transparent`.

Texto centralizado:
```
"INSTITUTO SANZIO"        → Courier Prime 12px, gold, letter-spacing 0.5em, uppercase
"Luxo que se sente."      → Cormorant Garamond Italic 700, 62px, white
"Resultado que se vê."    → Cormorant Garamond Italic 700, 62px, gold
```

---

### H. PLANEJAMENTO CIRÚRGICO — "A Jornada Começa Aqui"

Layout 2 colunas (imagem | texto), fundo charcoal.

**Coluna esquerda:** `/images/consulta.jpg`, `rounded-[1.5rem]`, sombra gold `0 20px 60px rgba(184,150,12,0.12)`. Hover `scale(1.02)` suave `overflow-hidden`.

**Coluna direita:**
- Tag: `// PLANEJAMENTO DIGITAL` → Courier Prime 10px, gold, letter-spacing 0.2em
- Heading: "Você vê o resultado antes mesmo de entrar na sala de cirurgia." → Cormorant Garamond Italic 700, 38px, white
- Linha dourada 40px
- Body: "No Instituto Sanzio, nenhum procedimento começa sem um planejamento cirúrgico detalhado. Utilizamos simuladores 3D de última geração para que você visualize o resultado esperado com precisão antes de tomar qualquer decisão. Essa transparência é o alicerce da nossa relação de confiança com cada paciente." → Montserrat 300, 15.5px, white/70, line-height 1.95
- 3 bullets Courier Prime 12px gold:
  - `→ Simulação 3D pré-operatória`
  - `→ Planejamento cirúrgico individualizado`
  - `→ Suporte completo no pós-operatório`

**Animação ScrollTrigger:** imagem `x: -45 → 0`, texto `x: 45 → 0`, `opacity: 0 → 1`.

---

### I. DEPOIMENTOS — "Histórias de Transformação"

Fundo `linen`. Heading: **"Histórias de"** Cormorant Italic charcoal + **"Transformação."** gold.

Carrossel autoplay 5s, pausado no hover, swipe mobile.

**Card 1 — Letícia V.:** Avatar "LV" (circle bg charcoal, Montserrat 600 cream), ⭐⭐⭐⭐⭐, texto: "Fiz minha mastopexia com prótese com o Dr. Rafael e o resultado superou minhas expectativas. A cicatriz está imperceptível e o suporte da equipe no pós-operatório foi fundamental. Recomendo de olhos fechados!"

**Card 2 — Amanda K.:** Avatar "AK", texto: "Profissionalismo ímpar. O Dr. me passou tanta segurança na consulta da Rinoplastia que não tive dúvidas. Meu nariz ficou super natural, exatamente como planejamos no simulador 3D."

**Card 3 — Bruna S.:** Avatar "BS", texto: "Realizei o sonho da Lipo HD. O Instituto Sanzio tem uma estrutura fantástica e o cuidado de toda a equipe fez minha recuperação ser super tranquila. Estou amando meu novo contorno corporal."

Cards: fundo warm-white, `rounded-[1.5rem]`, borda `1px solid rgba(26,26,26,0.07)`. Aspas Cormorant 90px gold/10 canto superior. Nome Montserrat 600 charcoal. Texto Montserrat 300 warm-gray.
Dots: gold. Setas: charcoal hover gold.

---

### J. CTA FINAL — "O Seu Grande Momento"

Fundo: `linear-gradient(160deg, #1A1A1A 0%, #2C2C2C 45%, #1A1A1A 100%)`.
Borda superior: `1px solid rgba(184,150,12,0.25)`.

Centralizado:
```
<SanzioLogo size={52} variant="white" />
"INSTITUTO SANZIO"                      → Courier Prime 10px, gold, letter-spacing 0.5em
"O seu grande momento                   → Cormorant Garamond Italic 700, 62px, white (mobile 38px)
merece o melhor cuidado."
"Entre em contato com a nossa concierge e dê
o primeiro passo rumo à realização do seu sonho."
                                        → Montserrat 300, 16px, white/65
[botão gold: "Falar com a Concierge pelo WhatsApp" + ícone MessageCircle]
[micro-confiança]: "✦ Discrição absoluta  ✦ Resposta em até 2h  ✦ Maringá, PR"
                   Courier Prime 10px, gold/60, letter-spacing 0.2em
```

---

### K. FOOTER

Fundo `#111111`, `rounded-t-[2.5rem]`, `pt-16 pb-8`.

Grid 3 colunas (mobile 1 col):
- **Col 1:** `<SanzioLogo size={34}/>` + "Instituto Sanzio" Montserrat 500 white letter-spacing 0.06em + slogan Montserrat 300 warm-gray + `CRM-PR 00000 · SBCP · CNPJ 55.666.777/0001-99` Courier Prime 9px warm-gray/60
- **Col 2:** Links Montserrat 300 white/60 hover white
- **Col 3:** Contato (WhatsApp, Instagram, e-mail), horários Montserrat 300 warm-gray

**Indicador dinâmico** (JavaScript, hora local, Seg–Sex 9h–18h):
- Aberto: ponto gold pulsante + "Instituto Aberto" Courier Prime gold
- Fechado: ponto cinza + "Instituto Fechado" Courier Prime warm-gray

Aviso legal: `"Cirurgião Plástico — CRM-PR 00000 | Membro Titular SBCP | Instituto Sanzio de Cirurgia Plástica | Maringá – PR"` Courier Prime 9px warm-gray/50, centralizado, border-top `1px solid rgba(255,255,255,0.05)`.

---

## COMPONENTES FIXOS

### WhatsApp Flutuante
```jsx
// Canto inferior direito, z-index máximo
// Cor: #25D366 | Ícone: MessageCircle Lucide white 24px
// Pulso: ring verde a cada 3.5s — mais espaçado, discreto (luxo não grita)
// Tooltip ao hover: "Falar com a Concierge"
// Link: wa.me/5544988885555?text=Olá! Vim pelo site e gostaria de agendar uma consulta no Instituto Sanzio.
// Scroll: opacity 0.25 ao rolar para cima (mais discreto), 1 ao rolar para baixo
```

### Banner LGPD
```jsx
// Fixo base da tela, NÃO modal
// Fundo: #1A1A1A/96 backdrop-blur
// Texto Montserrat 300 white/70: "Usamos cookies para melhorar sua experiência."
// Botão "Aceitar": fundo gold, texto charcoal, Montserrat 600
// Link "Política de Privacidade": underline gold
// Após aceite: slide-down suave, salva localStorage
```

---

## REQUISITOS TÉCNICOS

- **Stack:** React 19, Tailwind CSS v3.4.17, GSAP 3 + ScrollTrigger, Lucide React
- **Logo:** componente `<SanzioLogo />` SVG inline — nunca arquivo de imagem
- **Imagens:** gerar com os 3 prompts acima → `public/images/` com nomes exatos → referenciar no código
- **Estrutura:** `App.jsx` único se < 600 linhas, `components/` se maior. `index.css` único.
- **Animações:** `gsap.context()` + `ctx.revert()` em todo `useEffect`
- **Easing:** `power3.out` entradas (mais dramático — combina com luxo), `power2.inOut` morphs. Stagger texto `0.14`, cards `0.16`
- **Responsivo:** mobile-first. Hero 44px mobile. Hamburger navbar. Cards empilhados.
- **Performance:** `loading="lazy"` exceto hero. Fontes `display=swap`.
- **SEO:** `<title>Instituto Sanzio · Cirurgia Plástica · Maringá, PR</title>` + `<meta name="description" content="Instituto de cirurgia plástica de alto padrão em Maringá. Rinoplastia, Lipo HD, mamoplastia e facelift com o Dr. Rafael Sanzio, Membro Titular da SBCP. Agende sua consulta.">`
- **Acessibilidade:** WCAG AA, `focus-visible` estilizado, alt text real em todas as imagens
- **Zero placeholders:** todos os textos, cards, depoimentos e animações implementados desde o primeiro build

---

## SEQUÊNCIA DE CONSTRUÇÃO

1. Gerar as 3 imagens com os prompts e salvar em `public/images/`
2. Criar componente `src/components/SanzioLogo.jsx` com o SVG inline
3. Configurar tokens CSS no `index.css` + noise overlay
4. Importar fontes no `index.html`
5. Construir: Navbar → Hero → TrustBar → A Experiência Sanzio → Sobre Dr. Rafael → Procedimentos → Divisor Recepção → Planejamento Cirúrgico → Depoimentos → CTA Final → Footer
6. Adicionar WhatsApp flutuante + banner LGPD
7. Conectar todas animações GSAP
8. Testar: 375px · 768px · 1440px
9. Verificar: logo SVG em todas as variantes e tamanhos, 3 imagens carregando, CRM + SBCP no footer, indicador de horário funcional, tabs de procedimentos trocando corretamente

---

**Diretriz final:** "Não construa um site de cirurgia plástica. Construa o momento em que a paciente para de hesitar e começa a sonhar — porque finalmente encontrou alguém em quem pode confiar o resultado que sempre imaginou."
