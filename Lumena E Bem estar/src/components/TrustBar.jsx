import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TrustBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Basic entry animation
      gsap.from('.trust-item', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: barRef.current,
          start: 'top 90%',
        }
      });
      
      // Simple number counter for demonstration
      const counters = document.querySelectorAll('.counter');
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        ScrollTrigger.create({
          trigger: barRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            let startCount = 0;
            const updateCounter = () => {
              const increment = target / 50;
              if (startCount < target) {
                startCount += increment;
                counter.innerText = Math.ceil(startCount);
                setTimeout(updateCounter, 30);
              } else {
                counter.innerText = target;
              }
            };
            updateCounter();
          }
        });
      });
    }, barRef);

    return () => ctx.revert();
  }, []);

  const items = [
    { num: 800, suffix: '+', label: 'Pacientes atendidas', icon: null },
    { num: 6, suffix: ' anos', label: 'De experiência', icon: null },
    { num: 4.9, suffix: '', label: 'No Google (120 avaliações)', icon: <Star size={16} className="text-rose-gold fill-rose-gold" /> },
    { num: 100, suffix: '%', label: 'Equipamentos ANVISA', icon: null },
    { num: null, suffix: 'Seg–Sáb', label: '8h às 20h', icon: null },
  ];

  return (
    <section 
      ref={barRef}
      className="w-full bg-linen border-y border-rose-gold/20 py-8 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto flex overflow-x-auto gap-8 justify-between items-center hide-scrollbar">
        {items.map((item, i) => (
          <div key={i} className="trust-item flex items-center gap-3 shrink-0">
            {item.icon && <span>{item.icon}</span>}
            {!item.icon && <span className="text-rose-gold mr-1">✦</span>}
            <div className="flex flex-col">
              <span className="font-jost font-semibold text-lg text-charcoal">
                {item.num !== null ? (
                  <><span className="counter" data-target={item.num}>0</span>{item.suffix}</>
                ) : (
                  item.suffix
                )}
              </span>
              <span className="font-jost font-light text-[13px] text-warm-gray">{item.label}</span>
            </div>
            {i < items.length - 1 && (
              <span className="hidden md:inline-block ml-8 text-rose-gold-light font-bold">·</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
