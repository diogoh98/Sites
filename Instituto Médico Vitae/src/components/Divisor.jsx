import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Divisor = () => {
  const sectionRef = useRef(null);
  const bgRef      = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(bgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            scrub: true,
            start: 'top bottom',
            end: 'bottom top',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: '55vh', minHeight: '360px' }}
    >
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-[-10%]"
        style={{
          backgroundImage: 'url(/images/recepcao.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(20,33,61,0.65), transparent 60%, rgba(20,33,61,0.25))' }}
       />
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 gap-4">
        <p className="font-mono-dm uppercase" style={{ fontSize: '13px', color: '#32E0C4', letterSpacing: '0.4em' }}>
          CUIDADO INTEGRAL.
        </p>
        <h2 className="font-lora text-white" style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)', fontStyle: 'italic', fontWeight: 700, lineHeight: 1.25 }}>
          Sem pressa.<br />Sem atalhos.
        </h2>
      </div>
    </section>
  );
};

export default Divisor;
