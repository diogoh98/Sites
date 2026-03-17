import React, { useState } from 'react';

const specialtiesData = {
  estetica: [
    {
      id: "01",
      title: "Lentes de Contato Dental",
      desc: "Lâminas ultrafinas de porcelana feitas sob medida com tecnologia CAD/CAM para corrigir formato, cor e alinhamento dos dentes, proporcionando um sorriso de capa de revista, mas com naturalidade."
    },
    {
      id: "02",
      title: "Clareamento Dental a Laser",
      desc: "Recupere o branco natural dos seus dentes em poucas sessões, com protocolos seguros que minimizam a sensibilidade."
    },
    {
      id: "03",
      title: "Invisalign (Ortodontia Invisível)",
      desc: "Alinhe seus dentes de forma discreta, rápida e confortável com os alinhadores transparentes mais avançados do mundo."
    }
  ],
  reabilitacao: [
    {
      id: "01",
      title: "Implantes Dentários de Carga Imediata",
      desc: "Recupere sua função mastigatória e confiança com implantes de titânio de alta tecnologia, permitindo a colocação da prótese em um tempo muito mais curto."
    },
    {
      id: "02",
      title: "Check-up Preventivo Digital",
      desc: "Um exame minucioso usando câmeras intraorais de alta definição que aumenta a imagem em até 60x, permitindo identificar problemas em estágio inicial antes que causem dor."
    },
    {
      id: "03",
      title: "Endodontia Mecanizada",
      desc: "Tratamento de canal realizado em sessão única na maioria dos casos, utilizando microscopia e limas rotatórias para máximo conforto e precisão."
    }
  ]
};

const Specialties = () => {
  const [activeTab, setActiveTab] = useState('estetica');

  const content = specialtiesData[activeTab];

  return (
    <section id="especialidades" className="bg-off-white py-24 md:py-32 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display italic font-bold text-4xl md:text-[52px] text-navy leading-tight mb-4">
            Nossas Especialidades
          </h2>
          <p className="font-sans font-light text-warm-gray text-base md:text-lg max-w-2xl mx-auto">
            Soluções completas e integradas para a sua saúde e estética bucal.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('estetica')}
            className={`px-8 py-3 rounded-full font-sans text-sm md:text-base font-medium transition-all duration-300 border ${
              activeTab === 'estetica'
                ? 'bg-navy text-white border-navy'
                : 'bg-transparent text-warm-gray border-navy/20 hover:border-navy hover:text-navy'
            }`}
          >
            Estética Dental & Harmonização
          </button>
          <button
            onClick={() => setActiveTab('reabilitacao')}
            className={`px-8 py-3 rounded-full font-sans text-sm md:text-base font-medium transition-all duration-300 border ${
              activeTab === 'reabilitacao'
                ? 'bg-navy text-white border-navy'
                : 'bg-transparent text-warm-gray border-navy/20 hover:border-navy hover:text-navy'
            }`}
          >
            Reabilitação Oral & Saúde
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-opacity duration-500 min-h-[300px]">
          {content.map((item) => (
            <div
              key={item.id + activeTab} // forces re-render for css anim if wanted, but fine without
              className="group bg-white rounded-[2rem] border border-navy/5 p-8 flex flex-col h-full transition-transform duration-400 hover:-translate-y-2 hover:border-navy/30"
            >
              <span className="font-mono text-[10px] text-gold mb-6 block">
                {item.id} ——
              </span>
              <h3 className="font-sans font-bold text-navy text-lg mb-4 flex-grow-0">
                {item.title}
              </h3>
              <p className="font-sans font-light text-sm text-warm-gray leading-relaxed flex-grow mb-8">
                {item.desc}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="bg-silver-light text-navy/70 text-xs px-3 py-1 rounded-full font-sans">
                  {activeTab === 'estetica' ? 'Estética' : 'Saúde'}
                </span>
                <span className="font-sans text-gold font-medium text-sm group-hover:translate-x-1 transition-transform">
                  Saiba mais →
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Specialties;
