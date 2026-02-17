
import React from 'react';
import { SERVICES } from '../constants';

const ServicesSection: React.FC = () => {
  return (
    <section className="py-32 bg-earth-green text-cream rounded-[4rem] lg:rounded-[6rem] mx-4 overflow-hidden relative shadow-2xl" id="services">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-cream/20 h-full"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Gravita’s Healthcare Compliance Services</h2>
          <p className="text-petal/60 text-lg">Broad solutions with a sharp focus on HIPAA and Medical Regulatory Compliance.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2 group backdrop-blur-sm cursor-pointer">
              <div className={`size-14 rounded-full ${idx % 2 === 0 ? 'bg-clay' : 'bg-moss'} flex items-center justify-center text-white mb-6 shadow-xl group-hover:rotate-12 transition-transform`}>
                <span className="material-symbols-outlined">{service.icon}</span>
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">{service.title}</h4>
              <p className="text-petal/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-white/5 rounded-[4rem] border border-white/10 flex flex-col md:flex-row items-center gap-10 backdrop-blur-md">
          <div className="flex-1 space-y-4">
            <h3 className="text-3xl font-bold text-white">Why Choose Our Consultants?</h3>
            <p className="text-petal/70 leading-relaxed max-w-2xl">
              Founded in 2021, Gravita combines personalized support with unmatched industry experience. We optimize workflows, maintain HIPAA compliance, and improve clinical outcomes through dedication.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 shrink-0">
            <div className="text-center">
              <div className="text-5xl font-bold text-clay">2021</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-petal/40 mt-2">Established</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-clay">100%</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-petal/40 mt-2">HIPAA Secure</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
