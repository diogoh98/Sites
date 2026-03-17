import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImagemAmbiente() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
      
      gsap.from('.ambient-text', {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[60vh] min-h-[400px] overflow-hidden flex items-center justify-center bg-charcoal"
    >
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
      >
        <img 
          src="/images/ambiente.jpg" 
          alt="Ambiente da Clínica" 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent z-10 w-full"></div>

      <div className="ambient-text relative z-20 text-center px-6 flex flex-col gap-2 mt-auto mb-16">
        <span className="font-cormorant italic font-bold text-lg md:text-xl text-rose-gold-light uppercase tracking-[0.2em] mb-2 drop-shadow-md">
          Ciência e cuidado,
        </span>
        <h2 className="font-cormorant italic font-bold text-4xl md:text-[56px] text-white leading-tight drop-shadow-xl text-glow">
          em cada sessão.
        </h2>
      </div>
    </section>
  );
}
