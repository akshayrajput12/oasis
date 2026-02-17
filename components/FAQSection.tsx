
import React from 'react';
import { FAQS } from '../constants';

const FAQSection: React.FC = () => {
  return (
    <section className="py-32 bg-sand/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-bold">Frequently Asked Questions</h2>
          <p className="text-lg text-earth-green/50">Understanding Health Regulatory Compliance</p>
        </div>
        
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <details key={idx} className="group bg-white rounded-[2rem] border border-petal/50 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <summary className="flex items-center justify-between p-8 cursor-pointer list-none focus:outline-none">
                <h4 className="text-xl font-bold pr-6 group-open:text-clay transition-colors">{faq.question}</h4>
                <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-earth-green/30">expand_more</span>
              </summary>
              <div className="px-8 pb-8 text-earth-green/70 leading-relaxed font-body">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
