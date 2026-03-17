import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxDivider = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[55vh] overflow-hidden flex items-center justify-center text-center">
      {/* Background Image with GSAP Parallax */}
      <img
        ref={imageRef}
        src="/images/recepcao.jpg"
        alt="Recepção OdontoPrime Studio"
        className="absolute inset-0 w-full h-[120%] object-cover -top-[10%] z-0"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center px-6">
        <span className="font-mono text-[13px] text-gold tracking-[0.4em] uppercase mb-4 drop-shadow-md">
          PRECISÃO CIRÚRGICA.
        </span>
        <h2 className="font-display italic font-bold text-4xl md:text-[58px] text-white drop-shadow-lg leading-tight">
          Conforto absoluto.
        </h2>
      </div>
    </section>
  );
};

export default ParallaxDivider;
