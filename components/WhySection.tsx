
import React from 'react';
import { WHY_REASONS } from '../constants';

const WhySection: React.FC = () => {
  return (
    <section className="py-32 relative" id="why-matter">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-8 sticky top-32 h-fit">
            <h2 className="text-5xl lg:text-7xl font-bold leading-tight">
              Why Healthcare <br />
              Compliance <br />
              <span className="text-clay italic font-body">Solutions Matter?</span>
            </h2>
            <p className="text-lg text-earth-green/70 max-w-md">
              Compliance ensures that organizations can efficiently meet regulatory demands while preserving the most important asset: patient trust.
            </p>
            <div className="p-8 bg-petal/40 rounded-[2rem] border border-petal/60 shadow-sm">
              <p className="italic text-earth-green/80 font-body text-lg">
                "Identifying and bridging the gaps in the process ensures long-term operational performance."
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {WHY_REASONS.map((reason, idx) => {
              const bgColors = ['bg-clay/10', 'bg-moss/10', 'bg-earth-green/10'];
              const iconColors = ['text-clay', 'text-moss', 'text-earth-green'];
              return (
                <div key={idx} className="p-10 bg-white rounded-[3rem] shadow-sm border border-petal/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group cursor-pointer">
                  <div className={`size-16 rounded-2xl ${bgColors[idx]} flex items-center justify-center ${iconColors[idx]} mb-6 group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-4xl">{reason.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{reason.title}</h3>
                  <p className="leading-relaxed text-earth-green/70">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
