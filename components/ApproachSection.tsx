
import React from 'react';
import { APPROACH_BENEFITS, IMAGES } from '../constants';

const ApproachSection: React.FC = () => {
  return (
    <section className="py-32" id="approach">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[4rem] overflow-hidden aspect-square shadow-2xl relative group">
              <img
                alt="Expert discussion"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                src={IMAGES.APPROACH}
              />
              <div className="absolute inset-0 bg-clay/20 mix-blend-overlay opacity-40"></div>
            </div>
            <div className="absolute -top-12 -right-12 size-48 bg-moss rounded-full flex items-center justify-center text-cream p-8 text-center text-sm font-display font-bold leading-tight shadow-2xl animate-float border-4 border-cream">
              Proactive Tailored Approach
            </div>
          </div>

          <div className="space-y-10 order-1 lg:order-2">
            <div className="space-y-4">
              <h4 className="text-clay font-bold tracking-[0.3em] uppercase text-xs">Our Strategy</h4>
              <h2 className="text-5xl font-bold leading-tight">Approach to Compliance <br /><span className="italic font-body text-moss">Solutions</span></h2>
            </div>

            <p className="text-xl leading-relaxed text-earth-green/70">
              We believe in integration of technology, enforcement of policies, and competent staff training. Our focus is on monitoring, risk management, and audits for the maintenance of high quality standards.
            </p>

            <div className="space-y-6">
              {APPROACH_BENEFITS.map((benefit, idx) => (
                <div key={idx} className="flex gap-6 p-8 bg-sand rounded-3xl border border-petal/50 hover:bg-petal/30 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
                  <div className={`size-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${idx === 0 ? 'bg-clay text-white' : 'bg-moss text-white'}`}>
                    <span className="material-symbols-outlined">{benefit.icon}</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-xl mb-1">{benefit.title}</h5>
                    <p className="text-earth-green/60">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
