import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    initials: "JC",
    name: "Juliana C.",
    city: "São Paulo, SP",
    text: "Sempre tive pavor de dentista, mas a equipe do Dr. Carlos me passou tanta segurança que fiz meu tratamento com zero dor. O resultado das minhas facetas ficou incrivelmente natural!"
  },
  {
    initials: "RM",
    name: "Roberto M.",
    city: "Campinas, SP",
    text: "Estrutura fantástica. Fiz meu implante dentário e a recuperação foi muito mais rápida do que eu imaginava. Recomendo de olhos fechados."
  },
  {
    initials: "CF",
    name: "Camila F.",
    city: "São Paulo, SP",
    text: "Finalmente encontrei uma clínica onde me sinto ouvida. O escaneamento 3D é sensacional, pude ver como meu sorriso ficaria antes mesmo de começar."
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section 
      className="bg-off-white py-24 md:py-32 w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display italic font-bold text-4xl md:text-[50px] leading-tight">
            <span className="text-navy">Histórias Reais, </span>
            <span className="text-gold">Sorrisos Reais.</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="w-full shrink-0 px-4">
                  <div className="relative bg-white rounded-[2rem] border border-navy/10 shadow-premium p-8 md:p-12 h-full">
                    {/* Quotes overlay */}
                    <div className="absolute top-4 left-6 font-display italic text-[90px] text-navy/10 leading-none pointer-events-none select-none">
                      &ldquo;
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <p className="font-sans font-light text-[16px] md:text-lg text-warm-gray leading-relaxed mb-10 flex-grow italic">
                        "{testimonial.text}"
                      </p>
                      
                      <div className="flex items-center gap-4 mt-auto">
                        <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center shrink-0">
                          <span className="font-sans font-semibold text-white text-sm">{testimonial.initials}</span>
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-navy text-base">{testimonial.name}</h4>
                          <span className="font-sans font-light text-warm-gray text-xs">{testimonial.city}</span>
                        </div>
                        
                        {/* Stars */}
                        <div className="ml-auto flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-gold fill-gold" viewBox="0 0 24 24">
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button 
              onClick={() => setActiveIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:border-gold hover:text-gold transition-colors"
            >
              ←
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-6 bg-gold' : 'bg-navy/20'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={() => setActiveIndex(prev => (prev + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:border-gold hover:text-gold transition-colors"
            >
              →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
