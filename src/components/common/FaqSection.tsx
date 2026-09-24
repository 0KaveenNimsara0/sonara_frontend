import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND_FAQS } from '../../data/products';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-[#101112] border-t border-[#2E3236]">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3">
            Inquiries & Engineering Details
          </p>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#2E3236] border-y border-[#2E3236]">
          {BRAND_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-6 transition-colors">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between text-left group focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className={`text-base md:text-lg font-medium tracking-wide transition-colors ${
                    isOpen ? 'text-[#D9F279]' : 'text-[#F1F0EA] group-hover:text-[#D9F279]'
                  }`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#ADB2B6] transition-transform duration-300 ml-4 shrink-0 ${
                    isOpen ? 'rotate-180 text-[#D9F279]' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="mt-4 text-sm md:text-base text-[#ADB2B6] leading-relaxed pr-6 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
