
import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto rounded-[5rem] bg-earth-green p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center shadow-3xl">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute -top-40 -left-40 size-[600px] bg-clay rounded-full blur-[150px] animate-float"></div>
          <div className="absolute -bottom-40 -right-40 size-[600px] bg-moss rounded-full blur-[150px] animate-float" style={{ animationDelay: '-3s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-4xl space-y-10">
          <h2 className="text-5xl md:text-8xl font-bold text-white leading-[0.9]">
            Ready to focus on <br/>
            <span className="text-clay italic font-body">quality</span> patient care?
          </h2>
          <p className="text-xl text-petal/80 leading-relaxed max-w-2xl mx-auto">
            Let Gravita handle the complexities of regulatory standards while you deliver excellence. Start your compliance transformation today.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 w-full max-w-xl mx-auto pt-6" onSubmit={(e) => e.preventDefault()}>
            <input 
              className="flex-1 h-20 px-10 rounded-full border-0 bg-white/10 backdrop-blur-md focus:ring-2 focus:ring-clay outline-none text-white placeholder:text-white/40 text-lg transition-all" 
              placeholder="Business email address" 
              type="email" 
              required
            />
            <button className="h-20 px-12 rounded-full bg-clay text-white font-bold text-xl hover:bg-white hover:text-earth-green transition-all shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap">
              Consult Now
            </button>
          </form>
          
          <p className="text-sm font-display font-semibold text-petal/40 uppercase tracking-[0.5em] pt-8">
            Proven Success • HIPAA Compliant • Expert Led
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
