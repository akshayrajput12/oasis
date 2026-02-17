
import React from 'react';
import { COMPLIANCE_BENEFITS } from '../constants';

const ComplianceBenefits: React.FC = () => {
  return (
    <section className="py-32 overflow-hidden bg-white/40" id="compliance">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-5xl font-bold mb-6 text-earth-green">Benefits of Regulatory Compliance</h2>
          <p className="text-xl text-earth-green/70 leading-relaxed font-body italic">
            Ensuring healthcare providers focus on quality patient care while we handle the regulatory demands.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPLIANCE_BENEFITS.map((benefit, idx) => (
            <div 
              key={idx} 
              className={`p-10 rounded-[3rem] border border-petal/30 transition-all duration-500 group cursor-default
                ${idx % 2 === 0 ? 'bg-sand' : 'bg-white'} 
                ${benefit.colorClass} hover:text-white hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className={`text-4xl font-body italic ${benefit.accentClass} group-hover:text-white mb-6 transition-colors duration-500`}>
                {benefit.id}
              </div>
              <h4 className="text-xl font-bold mb-4 font-display uppercase tracking-tight group-hover:tracking-wider transition-all duration-500">
                {benefit.title}
              </h4>
              <p className="text-sm opacity-80 leading-relaxed font-medium">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplianceBenefits;
