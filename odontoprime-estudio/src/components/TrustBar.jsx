import React, { useEffect, useRef, useState } from 'react';
import { Users, Clock, Star, Scan, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TrustBar = () => {
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 85%',
        onEnter: () => {
          if (!hasAnimated) {
            animateCounts();
            setHasAnimated(true);
          }
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, [hasAnimated]);

  const animateCounts = () => {
    const targets = gsap.utils.toArray('.count-anim');
    targets.forEach((target) => {
      const endValue = parseFloat(target.dataset.target);
      gsap.to(target, {
        innerHTML: endValue,
        duration: 2,
        ease: 'power2.out',
        snap: { innerHTML: 1 },
        onUpdate: function () {
          // If original text had a plus or point, handle it outside or simply animate raw numbers
          // For simplicity in this build, we just use static React text and GSAP to count the innerHTML up.
        }
      });
    });
  };

  return (
    <section ref={containerRef} className="bg-navy border-y border-gold/25 py-5 w-full">
      <div className="max-w-[1440px] mx-auto px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center min-w-max md:justify-around gap-8">
          
          <div className="flex items-center gap-3">
            <Users className="text-gold w-4 h-4 shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-white leading-tight">
                <span className="count-anim" data-target="1200">1200</span>+
              </span>
              <span className="font-sans font-light text-[12px] text-silver leading-tight">Pacientes Atendidos</span>
            </div>
          </div>

          <div className="w-[1px] h-8 bg-gold/30 shrink-0"></div>

          <div className="flex items-center gap-3">
            <Clock className="text-gold w-4 h-4 shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-white leading-tight">
                <span className="count-anim" data-target="14">14</span> Anos
              </span>
              <span className="font-sans font-light text-[12px] text-silver leading-tight">de Experiência</span>
            </div>
          </div>

          <div className="w-[1px] h-8 bg-gold/30 shrink-0"></div>

          <div className="flex items-center gap-3">
            <Star className="text-gold w-4 h-4 shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-white leading-tight">
                4.9 <Star className="inline w-3 h-3 fill-gold text-gold" /> Google
              </span>
              <span className="font-sans font-light text-[12px] text-silver leading-tight">280 Avaliações</span>
            </div>
          </div>

          <div className="w-[1px] h-8 bg-gold/30 shrink-0"></div>

          <div className="flex items-center gap-3">
            <Scan className="text-gold w-4 h-4 shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-white leading-tight">CAD/CAM & 3D</span>
              <span className="font-sans font-light text-[12px] text-silver leading-tight">Tecnologia Digital</span>
            </div>
          </div>

          <div className="w-[1px] h-8 bg-gold/30 shrink-0"></div>

          <div className="flex items-center gap-3">
            <Calendar className="text-gold w-4 h-4 shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-white leading-tight">Seg–Sex 8h–20h</span>
              <span className="font-sans font-light text-[12px] text-silver leading-tight">Sáb 8h–14h</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustBar;
