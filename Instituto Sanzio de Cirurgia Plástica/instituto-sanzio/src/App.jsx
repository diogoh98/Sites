import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Menu, X, ShieldCheck, Scan, Activity, Star,
  MessageCircle, ArrowRight, ChevronLeft, ChevronRight,
  Phone, Mail, MapPin, Instagram, Clock, Sparkles, Heart, User
} from 'lucide-react';
import SanzioLogo from './components/SanzioLogo';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════ */
const WHATSAPP_LINK = "https://wa.me/5544988885555?text=Olá! Vim pelo site e gostaria de agendar uma consulta no Instituto Sanzio.";

const EXPERIENCE_CARDS = [
  { icon: ShieldCheck, title: "Segurança em 1º Lugar", text: "Cirurgias realizadas exclusivamente em hospitais de ponta, com retaguarda de UTI e equipe multidisciplinar." },
  { icon: Scan, title: "Tecnologia Avançada", text: "Uso de simuladores 3D, tecnologias de retração de pele (Renuvion/Argoplasma) e ultrassom para maior precisão." },
  { icon: Activity, title: "Recuperação Acelerada", text: "Protocolos modernos de recuperação (Fast Track Recovery), equipe de enfermagem e fisioterapia especializada no pós-operatório." },
  { icon: Star, title: "Atendimento Boutique", text: "Discrição absoluta, conforto e um cuidado individualizado desde a primeira consulta até a alta médica." },
];

const PROCEDURES = {
  corporal: {
    label: "✨ Contorno Corporal", icon: Sparkles,
    items: [
      { num: "01", title: "Lipoaspiração HD e MD (Alta Definição)", desc: "Escultura do contorno corporal com foco na definição muscular. Utilizamos tecnologias guiadas por ultrassom e aparelhos de retração de pele para resultados atléticos e precisos, respeitando a anatomia de cada paciente." },
      { num: "02", title: "Abdominoplastia (Mila)", desc: "Remoção do excesso de pele e flacidez do abdômen, com amarração dos músculos retos abdominais (plicatura) para uma barriga lisa e um umbigo com aspecto natural." },
      { num: "03", title: "Gluteoplastia (Lipoenxertia ou Prótese)", desc: "Remodelamento dos glúteos para projeção, volume e harmonia, utilizando a gordura da própria paciente (lipoenxertia) ou implantes de silicone de última geração." },
    ]
  },
  mamarias: {
    label: "🌸 Cirurgias Mamárias", icon: Heart,
    items: [
      { num: "01", title: "Mastopexia (Lifting de Mamas)", desc: "Correção da flacidez e queda das mamas, devolvendo firmeza e contorno. Pode ser realizada com ou sem o uso de implantes de silicone (próteses), dependendo do volume desejado." },
      { num: "02", title: "Mamoplastia de Aumento (Prótese de Silicone)", desc: "Aumento do volume mamário utilizando a técnica de Recuperação Rápida (R24R), que permite o retorno às atividades cotidianas em tempo recorde, com incisões mínimas e sutiã interno." },
      { num: "03", title: "Mamoplastia Redutora", desc: "Redução do volume e peso das mamas para alívio de dores nas costas e melhora da proporção corporal, garantindo um formato bonito e simétrico." },
    ]
  },
  faciais: {
    label: "👤 Cirurgias Faciais", icon: User,
    items: [
      { num: "01", title: "Rinoplastia Estruturada e Preservadora", desc: "Remodelamento estético e funcional do nariz. Foco em resultados super naturais que harmonizem com os traços do seu rosto, preservando a função respiratória." },
      { num: "02", title: "Blefaroplastia (Cirurgia das Pálpebras)", desc: "Rejuvenescimento do olhar através da remoção do excesso de pele e bolsas de gordura ao redor dos olhos, eliminando o aspecto de cansaço." },
      { num: "03", title: "Deep Plane Facelift", desc: "A técnica mais moderna de rejuvenescimento facial. Reposicionamento dos tecidos profundos da face e pescoço, garantindo resultados duradouros sem o aspecto \"esticado\" das técnicas antigas." },
    ]
  }
};

const TESTIMONIALS = [
  { initials: "LV", name: "Letícia V.", text: "Fiz minha mastopexia com prótese com o Dr. Rafael e o resultado superou minhas expectativas. A cicatriz está imperceptível e o suporte da equipe no pós-operatório foi fundamental. Recomendo de olhos fechados!" },
  { initials: "AK", name: "Amanda K.", text: "Profissionalismo ímpar. O Dr. me passou tanta segurança na consulta da Rinoplastia que não tive dúvidas. Meu nariz ficou super natural, exatamente como planejamos no simulador 3D." },
  { initials: "BS", name: "Bruna S.", text: "Realizei o sonho da Lipo HD. O Instituto Sanzio tem uma estrutura fantástica e o cuidado de toda a equipe fez minha recuperação ser super tranquila. Estou amando meu novo contorno corporal." },
];

const TRUST_ITEMS = [
  { value: 800, suffix: "+", label: "Cirurgias Realizadas" },
  { value: 15, suffix: "", label: "Anos de Experiência" },
  { value: 0, suffix: "", label: "Membro Titular SBCP", isText: true },
  { value: 0, suffix: "", label: "Tecnologia Renuvion & 3D", isText: true },
  { value: 0, suffix: "", label: "Seg–Sex 9h–18h", isText: true },
];

/* ═══════════════════════════════════════════════════
   NOISE OVERLAY SVG
   ═══════════════════════════════════════════════════ */
function NoiseOverlay() {
  return (
    <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
      <filter id="noiseFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: "Início", href: "#inicio" },
    { label: "Procedimentos", href: "#procedimentos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-[92%] max-w-[1200px]
        ${scrolled
          ? 'bg-cream/92 backdrop-blur-xl border border-gold/20 shadow-[0_4px_30px_rgba(26,26,26,0.08)]'
          : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <SanzioLogo size={34} variant={scrolled ? "gold" : "white"} />
          <div className="flex flex-col">
            <span className={`font-heading font-medium text-sm tracking-[0.08em] transition-colors duration-500 ${scrolled ? 'text-dark-text' : 'text-white'}`}>
              Instituto Sanzio
            </span>
            <span className="font-mono text-[9px] text-gold/70 tracking-[0.1em]">SBCP · CRM-PR 00000</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href}
               className={`font-heading font-light text-sm transition-colors duration-300 hover:text-gold ${scrolled ? 'text-dark-text/80' : 'text-white/85'}`}>
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
             className="btn-outline-gold !py-2 !px-5 !text-xs">
            Agendar Consulta
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden transition-colors ${scrolled ? 'text-dark-text' : 'text-white'}`}
                aria-label="Abrir menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-y-0 right-0 z-[60] w-72 bg-charcoal transform transition-transform duration-500 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-6">
          <button onClick={() => setMobileOpen(false)} className="text-white" aria-label="Fechar menu"><X size={24} /></button>
        </div>
        <div className="flex flex-col gap-6 px-8 mt-4">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
               className="font-heading text-white/80 text-lg hover:text-gold transition-colors">{l.label}</a>
          ))}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 justify-center">
            Agendar Consulta
          </a>
        </div>
      </div>
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-[55]" onClick={() => setMobileOpen(false)} />}
    </>
  );
}

/* ═══════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════ */
function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 44, opacity: 0, duration: 1.2,
        stagger: 0.14, ease: "power3.out", delay: 0.3
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio" ref={heroRef} className="relative h-dvh w-full overflow-hidden">
      <img src="/images/dr-rafael.jpg" alt="Dr. Rafael Sanzio — Cirurgião Plástico"
           className="absolute inset-0 w-full h-full object-cover object-[center_top]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/92 via-[#1A1A1A]/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/50 to-transparent" />

      <div className="relative h-full flex flex-col justify-center px-6 md:pl-16 lg:pl-24 max-w-[750px]">
        <p className="hero-anim font-mono text-[11px] text-gold tracking-[0.5em] uppercase mb-5">INSTITUTO SANZIO</p>
        <h1 className="hero-anim font-display font-bold text-[44px] md:text-[82px] text-white leading-[0.95] mb-1">
          Excelência, Segurança
        </h1>
        <h1 className="hero-anim font-display font-bold text-[44px] md:text-[82px] text-gold leading-[0.95] mb-6">
          e Resultados Naturais.
        </h1>
        <p className="hero-anim font-body font-light text-base text-white/75 max-w-[500px] leading-[1.9] mb-8">
          Mais do que uma cirurgia, uma jornada de transformação e resgate da sua autoestima, conduzida com o mais alto rigor técnico e atendimento exclusivo.
        </p>
        <div className="hero-anim flex flex-col sm:flex-row gap-4 mb-8">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar minha consulta
          </a>
          <a href="#sobre" className="btn-outline">
            Conhecer o Dr. Rafael Sanzio
          </a>
        </div>
        <div className="hero-anim flex flex-wrap gap-4 md:gap-6">
          {["Membro Titular SBCP", "Hospital de Ponta", "Maringá, PR"].map(item => (
            <span key={item} className="font-mono text-[11px] text-gold/70 tracking-[0.2em]">✦ {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   TRUST BAR
   ═══════════════════════════════════════════════════ */
function TrustBar() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = ref.current.querySelectorAll('.counter-val');
      counters.forEach(el => {
        const target = parseInt(el.dataset.target);
        if (!target) return;
        gsap.fromTo(el, { innerText: 0 }, {
          innerText: target,
          duration: 2,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: ref.current, start: "top 90%" }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-charcoal border-y border-gold/20 py-5 overflow-x-auto">
      <div className="flex items-center justify-center gap-4 md:gap-8 px-6 min-w-max mx-auto">
        {TRUST_ITEMS.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-gold/25 mx-2 hidden md:inline">·</span>}
            <span className="font-mono text-[11px] text-gold tracking-[0.15em]">✦</span>
            <div className="text-center">
              {item.isText ? (
                <span className="font-heading font-bold text-white text-sm">{item.label}</span>
              ) : (
                <>
                  <span className="counter-val font-heading font-bold text-white text-lg" data-target={item.value}>0</span>
                  <span className="font-heading font-bold text-white text-lg">{item.suffix}</span>
                  <span className="block font-body font-light text-warm-gray text-[12px]">{item.label}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   EXPERIENCE SECTION
   ═══════════════════════════════════════════════════ */
function ExperienceSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative bg-cream pt-24 md:pt-32 pb-36 md:pb-44">
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-charcoal" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 50% 100%, 0 0)' }} />
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 text-center">
        <h2 className="font-display font-bold text-4xl md:text-[52px] text-charcoal leading-tight">
          O mais alto padrão
        </h2>
        <h2 className="font-display font-bold text-4xl md:text-[52px] text-gold leading-tight mb-4">
          em Cirurgia Plástica.
        </h2>
        <div className="gold-line mx-auto mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCE_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i}
                className="bg-warm-white rounded-[1rem] p-8 md:p-10 border border-gold/[0.12] transition-all duration-700 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_12px_40px_rgba(184,150,12,0.12)] text-left"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(40px)',
                  transitionDelay: `${i * 160}ms`
                }}
              >
                <div className="w-11 h-11 rounded-[0.75rem] bg-gold-pale flex items-center justify-center mb-5">
                  <Icon size={20} className="text-gold" />
                </div>
                <h3 className="font-heading font-semibold text-charcoal text-lg md:text-xl mb-3">{card.title}</h3>
                <p className="font-body font-light text-warm-gray text-sm md:text-base leading-relaxed">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   ABOUT DR. RAFAEL
   ═══════════════════════════════════════════════════ */
function AboutSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-img', {
        x: -55, opacity: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" }
      });
      gsap.from('.about-text', {
        x: 55, opacity: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="sobre" ref={ref} className="bg-charcoal py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[42%_58%] gap-12 items-center">
        {/* Image */}
        <div className="about-img relative">
          <img src="/images/dr-rafael.jpg" alt="Dr. Rafael Sanzio — Cirurgião Plástico"
               className="w-full rounded-[1.5rem] shadow-[0_20px_80px_rgba(184,150,12,0.15)]" loading="lazy" />
          <div className="absolute bottom-4 right-4 bg-charcoal-mid/90 backdrop-blur rounded-[1rem] p-4 border border-gold/20 flex items-center gap-3">
            <SanzioLogo size={24} />
            <div>
              <p className="font-heading font-semibold text-white text-sm">Dr. Rafael Sanzio</p>
              <p className="font-mono text-[10px] text-gold tracking-[0.15em]">CRM-PR 00000 · SBCP</p>
              <p className="font-body font-light text-warm-gray text-[12px]">Cirurgião Plástico</p>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="about-text">
          <p className="font-mono text-[10px] text-gold tracking-[0.25em] uppercase mb-4">// SOBRE O CIRURGIÃO</p>
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-white leading-tight mb-4">
            Arte, técnica e comprometimento com o seu resultado.
          </h2>
          <div className="gold-line mb-6" style={{ width: 40 }} />
          <p className="font-body font-light text-[15.5px] text-white/70 leading-[1.95] mb-6">
            Com 15 anos dedicados à cirurgia plástica e reconstrutiva, o Dr. Rafael Sanzio construiu sua reputação sobre três pilares inegociáveis: segurança cirúrgica máxima, resultados genuinamente naturais e uma relação de confiança absoluta com cada paciente. Membro Titular da Sociedade Brasileira de Cirurgia Plástica (SBCP), opera exclusivamente em hospitais credenciados com estrutura de UTI e utiliza as mais avançadas tecnologias disponíveis no mundo.
          </p>
          <blockquote className="border-l-2 border-gold pl-4 mb-6">
            <p className="font-display text-lg text-white/90 leading-relaxed">
              "Cada procedimento é único. Cada resultado, uma responsabilidade que levo com profundidade."
            </p>
          </blockquote>
          <p className="font-mono text-[11px] text-gold/80 tracking-wide mb-6">
            Membro Titular SBCP · Cirurgia Reconstrutiva · Rinoplastia Estruturada · Lipo HD
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
            Agendar consulta com Dr. Rafael
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   PROCEDURES
   ═══════════════════════════════════════════════════ */
function ProceduresSection() {
  const [activeTab, setActiveTab] = useState('corporal');
  const ref = useRef(null);
  const cardsRef = useRef(null);

  const animateCards = useCallback(() => {
    if (!cardsRef.current) return;
    gsap.from(cardsRef.current.querySelectorAll('.proc-card'), {
      y: 20, opacity: 0, duration: 0.5,
      stagger: 0.12, ease: "power3.out"
    });
  }, []);

  useEffect(() => {
    animateCards();
  }, [activeTab, animateCards]);

  const tabs = Object.entries(PROCEDURES);

  return (
    <section id="procedimentos" ref={ref} className="bg-cream py-28 md:py-40">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-[11px] text-gold tracking-[0.3em] uppercase mb-5">// ESPECIALIDADES</p>
          <h2 className="font-display font-bold text-4xl md:text-[56px] leading-tight">
            <span className="text-charcoal">Nossos </span>
            <span className="text-gold">Procedimentos</span>
          </h2>
          <div className="gold-line mx-auto mt-5 mb-5" />
          <p className="font-body text-charcoal/60 mt-4 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Excelência em cada detalhe, resultados que respeitam a sua identidade.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-5 mb-16">
          {tabs.map(([key, val]) => (
            <button key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-7 py-3.5 rounded-full font-heading text-sm md:text-base border-2 transition-all duration-300 cursor-pointer
                ${activeTab === key
                  ? 'tab-active'
                  : 'border-charcoal/15 text-charcoal/50 hover:border-gold/40 hover:text-charcoal'
                }`}
            >
              {val.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {PROCEDURES[activeTab].items.map((proc, i) => (
            <div key={`${activeTab}-${i}`} className="proc-card bg-white rounded-[1.5rem] p-9 md:p-11 border-2 border-charcoal/[0.08] shadow-[0_4px_24px_rgba(26,26,26,0.06)] transition-all duration-400 hover:-translate-y-2 hover:border-gold/30 hover:shadow-[0_16px_50px_rgba(184,150,12,0.14)]">
              <p className="font-mono text-[12px] text-gold tracking-wide mb-5">{proc.num} ——</p>
              <h3 className="font-heading font-bold text-xl md:text-2xl text-charcoal mb-5 leading-snug">{proc.title}</h3>
              <p className="font-body text-[15px] md:text-base text-charcoal/65 leading-[1.9] mb-8">{proc.desc}</p>
              <div className="pt-5 border-t border-charcoal/[0.06] flex items-center justify-between">
                <span className="font-mono text-[10px] bg-gold/10 text-gold px-4 py-1.5 rounded-full font-medium">{PROCEDURES[activeTab].label.replace(/^[^\s]+\s/, '')}</span>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-gold font-heading text-sm font-semibold hover:underline flex items-center gap-1.5">
                  Saiba mais <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   PARALLAX DIVIDER
   ═══════════════════════════════════════════════════ */
function ParallaxDivider() {
  const ref = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        y: -65,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
      gsap.from('.divider-text', {
        y: 30, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative h-[58vh] w-full overflow-hidden">
      <img ref={imgRef} src="/images/recepcao.jpg" alt="Recepção do Instituto Sanzio"
           className="absolute inset-0 w-full h-[120%] object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/72 via-[#1A1A1A]/20 to-transparent" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <p className="divider-text font-mono text-[12px] text-gold tracking-[0.5em] uppercase mb-4">INSTITUTO SANZIO</p>
        <h2 className="divider-text font-display font-bold text-4xl md:text-[62px] text-white leading-tight">Luxo que se sente.</h2>
        <h2 className="divider-text font-display font-bold text-4xl md:text-[62px] text-gold leading-tight">Resultado que se vê.</h2>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   SURGICAL PLANNING
   ═══════════════════════════════════════════════════ */
function PlanningSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.plan-img', {
        x: -45, opacity: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" }
      });
      gsap.from('.plan-text', {
        x: 45, opacity: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-charcoal py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="plan-img overflow-hidden rounded-[1.5rem]">
          <img src="/images/consulta.jpg" alt="Consulta de planejamento cirúrgico 3D"
               className="w-full rounded-[1.5rem] shadow-[0_20px_60px_rgba(184,150,12,0.12)] transition-transform duration-700 hover:scale-[1.02]" loading="lazy" />
        </div>
        <div className="plan-text">
          <p className="font-mono text-[10px] text-gold tracking-[0.2em] uppercase mb-4">// PLANEJAMENTO DIGITAL</p>
          <h2 className="font-display font-bold text-3xl md:text-[38px] text-white leading-tight mb-4">
            Você vê o resultado antes mesmo de entrar na sala de cirurgia.
          </h2>
          <div className="gold-line mb-6" style={{ width: 40 }} />
          <p className="font-body font-light text-[15.5px] text-white/70 leading-[1.95] mb-8">
            No Instituto Sanzio, nenhum procedimento começa sem um planejamento cirúrgico detalhado. Utilizamos simuladores 3D de última geração para que você visualize o resultado esperado com precisão antes de tomar qualquer decisão. Essa transparência é o alicerce da nossa relação de confiança com cada paciente.
          </p>
          <div className="flex flex-col gap-3">
            {["Simulação 3D pré-operatória", "Planejamento cirúrgico individualizado", "Suporte completo no pós-operatório"].map(item => (
              <p key={item} className="font-mono text-[12px] text-gold">→ {item}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════════ */
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);
  const ref = useRef(null);

  const startAutoplay = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(p => (p + 1) % TESTIMONIALS.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoplay]);

  const handlePause = () => clearInterval(intervalRef.current);
  const handleResume = () => { clearInterval(intervalRef.current); startAutoplay(); };

  const goTo = (i) => {
    setCurrent(i);
    handlePause();
    handleResume();
  };

  return (
    <section ref={ref} className="bg-linen py-24 md:py-32">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-4xl md:text-[52px] leading-tight">
            <span className="text-charcoal">Histórias de </span>
            <span className="text-gold">Transformação.</span>
          </h2>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="relative" onMouseEnter={handlePause} onMouseLeave={handleResume}>
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-2">
                  <div className="bg-warm-white rounded-[1.5rem] p-8 md:p-12 border border-charcoal/[0.07] relative">
                    <span className="absolute top-4 left-6 font-display text-[90px] text-gold/10 leading-none">"</span>
                    <div className="flex items-center gap-4 mb-6 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center">
                        <span className="font-heading font-semibold text-cream text-sm">{t.initials}</span>
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-charcoal">{t.name}</p>
                        <p className="text-gold text-sm">⭐⭐⭐⭐⭐</p>
                      </div>
                    </div>
                    <p className="font-body font-light text-warm-gray leading-[1.85] relative z-10">"{t.text}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                    className="w-10 h-10 rounded-full border border-charcoal/20 flex items-center justify-center text-charcoal hover:text-gold hover:border-gold transition-colors cursor-pointer"
                    aria-label="Depoimento anterior">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => goTo(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${i === current ? 'bg-gold scale-130' : 'bg-charcoal/20'}`}
                        aria-label={`Ir para depoimento ${i + 1}`} />
              ))}
            </div>
            <button onClick={() => goTo((current + 1) % TESTIMONIALS.length)}
                    className="w-10 h-10 rounded-full border border-charcoal/20 flex items-center justify-center text-charcoal hover:text-gold hover:border-gold transition-colors cursor-pointer"
                    aria-label="Próximo depoimento">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   CTA FINAL
   ═══════════════════════════════════════════════════ */
function CTASection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-anim', {
        y: 30, opacity: 0, duration: 0.9,
        stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contato" ref={ref} className="py-28 md:py-36 border-t border-gold/25"
             style={{ background: "linear-gradient(160deg, #1A1A1A 0%, #2C2C2C 45%, #1A1A1A 100%)" }}>
      <div className="max-w-[700px] mx-auto px-6 text-center flex flex-col items-center">
        <div className="cta-anim mb-6"><SanzioLogo size={52} variant="white" /></div>
        <p className="cta-anim font-mono text-[10px] text-gold tracking-[0.5em] uppercase mb-6">INSTITUTO SANZIO</p>
        <h2 className="cta-anim font-display font-bold text-3xl md:text-[62px] text-white leading-tight mb-2">
          O seu grande momento
        </h2>
        <h2 className="cta-anim font-display font-bold text-3xl md:text-[62px] text-white leading-tight mb-6">
          merece o melhor cuidado.
        </h2>
        <p className="cta-anim font-body font-light text-base text-white/65 max-w-md mx-auto mb-10 leading-relaxed">
          Entre em contato com a nossa concierge e dê o primeiro passo rumo à realização do seu sonho.
        </p>
        <div className="cta-anim mb-8">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
             className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
            <MessageCircle size={18} />
            Falar com a Concierge pelo WhatsApp
          </a>
        </div>
        <div className="cta-anim flex flex-wrap justify-center gap-4 md:gap-6">
          {["Discrição absoluta", "Resposta em até 2h", "Maringá, PR"].map(item => (
            <span key={item} className="font-mono text-[10px] text-gold/60 tracking-[0.2em]">✦ {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
function Footer() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      setIsOpen(day >= 1 && day <= 5 && hour >= 9 && hour < 18);
    };
    checkOpen();
    const interval = setInterval(checkOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#111111] rounded-t-[2.5rem] pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SanzioLogo size={34} />
              <span className="font-heading font-medium text-white tracking-[0.06em]">Instituto Sanzio</span>
            </div>
            <p className="font-body font-light text-warm-gray text-sm mb-4 leading-relaxed">
              A arte de esculpir a sua melhor versão com segurança e naturalidade.
            </p>
            <p className="font-mono text-[9px] text-warm-gray/60 leading-loose">
              CRM-PR 00000 · SBCP · CNPJ 55.666.777/0001-99
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Navegação</h4>
            {[
              { label: "Início", href: "#inicio" },
              { label: "Procedimentos", href: "#procedimentos" },
              { label: "Sobre o Dr. Rafael", href: "#sobre" },
              { label: "Contato", href: "#contato" },
            ].map(l => (
              <a key={l.href} href={l.href} className="block font-body font-light text-white/60 text-sm hover:text-white transition-colors mb-2">
                {l.label}
              </a>
            ))}
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Contato</h4>
            <div className="flex flex-col gap-3">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-body font-light text-warm-gray text-sm hover:text-white transition-colors">
                <Phone size={14} className="text-gold" /> (44) 98888-5555
              </a>
              <a href="https://www.instagram.com/dr.rafaelsanzio.ficticio" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-body font-light text-warm-gray text-sm hover:text-white transition-colors">
                <Instagram size={14} className="text-gold" /> @dr.rafaelsanzio.ficticio
              </a>
              <a href="mailto:atendimento@institutosanzioficticio.com.br" className="flex items-center gap-2 font-body font-light text-warm-gray text-sm hover:text-white transition-colors">
                <Mail size={14} className="text-gold" /> atendimento@institutosanzioficticio.com.br
              </a>
              <div className="flex items-center gap-2 font-body font-light text-warm-gray text-sm">
                <MapPin size={14} className="text-gold" /> Av. Tiradentes, 1200 — Maringá, PR
              </div>
              <div className="flex items-center gap-2 font-body font-light text-warm-gray text-sm">
                <Clock size={14} className="text-gold" /> Seg–Sex 9h–18h
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2 mt-4">
              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-gold status-pulse' : 'bg-warm-gray'}`} />
              <span className={`font-mono text-xs ${isOpen ? 'text-gold' : 'text-warm-gray'}`}>
                {isOpen ? 'Instituto Aberto' : 'Instituto Fechado'}
              </span>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="border-t border-white/5 pt-6 text-center">
          <p className="font-mono text-[9px] text-warm-gray/50">
            Cirurgião Plástico — CRM-PR 00000 | Membro Titular SBCP | Instituto Sanzio de Cirurgia Plástica | Maringá – PR
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════
   WHATSAPP FLOAT
   ═══════════════════════════════════════════════════ */
function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y > 300);
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
       className={`fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 whatsapp-pulse group ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'}`}
       onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
       aria-label="Falar com a Concierge pelo WhatsApp">
      <MessageCircle size={24} className="text-white" />
      <span className={`absolute right-full mr-3 bg-white text-charcoal font-heading text-xs font-medium px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'}`}>
        Falar com a Concierge
      </span>
    </a>
  );
}

/* ═══════════════════════════════════════════════════
   LGPD BANNER
   ═══════════════════════════════════════════════════ */
function LGPDBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('lgpd-accepted');
    if (!accepted) setTimeout(() => setShow(true), 1500);
  }, []);

  const accept = () => {
    localStorage.setItem('lgpd-accepted', 'true');
    setShow(false);
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-[90] bg-charcoal/96 backdrop-blur-lg border-t border-gold/15 px-6 py-4 transition-all duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body font-light text-white/70 text-sm">
          Usamos cookies para melhorar sua experiência.{' '}
          <a href="#" className="text-gold underline">Política de Privacidade</a>
        </p>
        <button onClick={accept} className="btn-primary !py-2 !px-6 cursor-pointer">Aceitar</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <NoiseOverlay />
      <Navbar />
      <Hero />
      <TrustBar />
      <ExperienceSection />
      <AboutSection />
      <ProceduresSection />
      <ParallaxDivider />
      <PlanningSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
      <LGPDBanner />
    </>
  );
}
