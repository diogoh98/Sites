import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Consulta = () => {
  const sectionRef = useRef(null);
  const imgRef     = useRef(null);
  const textRef    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imgRef.current, {
        x: -40, opacity: 0, duration: 1.0, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from(textRef.current, {
        x: 40, opacity: 0, duration: 1.0, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: '#14213D' }}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div ref={imgRef}>
          <img
            src="/images/consulta.jpg"
            alt="Médico em consulta com paciente, utilizando tablet digital"
            loading="lazy"
            className="w-full h-[480px] object-cover transition-transform duration-700 hover:scale-[1.02]"
            style={{
              borderRadius: '2.5rem',
              boxShadow: '0 8px 40px rgba(50,224,196,0.12)',
            }}
          />
        </div>

        {/* Text */}
        <div ref={textRef} className="flex flex-col gap-6">
          <p className="font-mono-dm text-[11px] uppercase" style={{ color: '#32E0C4', letterSpacing: '0.2em' }}>
            // NA CONSULTA
          </p>
          <h2 className="font-lora text-white leading-tight" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.4rem)', fontStyle: 'italic', fontWeight: 700 }}>
            Uma consulta diferente. Porque você é diferente.
          </h2>
          <p className="font-nunito font-light text-[16px] leading-[1.9]" style={{ color: '#E0F4F4' }}>
            No Instituto Vitae, cada consulta começa com uma escuta verdadeira. O Dr. Roberto usa câmeras de retinografia, avaliação funcional e protocolos de medicina integrativa para entender não apenas seus sintomas — mas a sua história, seus hábitos e seus objetivos de saúde.
          </p>
          <div className="flex flex-col gap-3 mt-2">
            {[
              'Avaliação Laboratorial Aprofundada',
              'Medicina Integrativa & Funcional',
              'Plano de Saúde Personalizado',
            ].map((b, i) => (
              <p key={i} className="font-mono-dm text-[13px]" style={{ color: '#32E0C4' }}>
                → {b}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consulta;
