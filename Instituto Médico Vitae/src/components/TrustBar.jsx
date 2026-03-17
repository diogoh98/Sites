import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Clock, Stethoscope, Star, CalendarClock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { icon: <Users size={16} />, value: '2.400+', label: 'Pacientes Acompanhados', target: 2400 },
  { icon: <Clock size={16} />, value: '18',     label: 'Anos de Experiência Clínica', target: 18 },
  { icon: <Star size={16} />,  value: '4.9 ★',  label: 'Google — 195 Avaliações',  target: null },
  { icon: <Stethoscope size={16} />, value: '',  label: 'Medicina Preventiva & Integrativa', target: null },
  { icon: <CalendarClock size={16} />, value: '', label: 'Seg–Sex 8h–19h | Sáb 8h–13h', target: null },
];

const TrustBar = () => {
  const barRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-item', {
        opacity: 0, y: 20, duration: 0.8,
        stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: barRef.current, start: 'top 90%' },
      });
    }, barRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={barRef}
      style={{
        background: '#14213D',
        borderTop: '1px solid rgba(50,224,196,0.2)',
        borderBottom: '1px solid rgba(50,224,196,0.2)',
      }}
      className="py-5 overflow-x-auto"
    >
      <div className="flex items-center justify-start md:justify-center gap-6 px-6 min-w-max md:min-w-0">
        {ITEMS.map((it, i) => (
          <div key={i} className="trust-item flex items-center gap-2.5">
            <span style={{ color: '#32E0C4' }}>{it.icon}</span>
            <div>
              {it.value && (
                <span className="font-nunito font-bold text-white text-[15px] block leading-none mb-0.5">
                  ✦ {it.value}
                </span>
              )}
              {!it.value && (
                <span className="font-nunito font-bold text-white text-[15px] block leading-none mb-0.5">
                  ✦
                </span>
              )}
              <span className="font-nunito font-light text-[12px] leading-none" style={{ color: '#E0F4F4' }}>
                {it.label}
              </span>
            </div>
            {i < ITEMS.length - 1 && (
              <span className="ml-3 text-[18px]" style={{ color: 'rgba(50,224,196,0.3)' }}>·</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustBar;
