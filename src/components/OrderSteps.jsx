import React from 'react';
import { orderSteps } from '../data/initialData';
import { Route } from 'lucide-react';

export default function OrderSteps() {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B4423]/10 text-[#6B4423] text-xs font-bold">
            <Route className="w-4 h-4 text-[#D4AF37]" />
            <span>رحلة تنفيذ طلبك</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            خطوات بسيطة ليصلك ديكورك الخشبي
          </h2>
          <p className="text-sm sm:text-base text-[#6C4F37]">
            من الفكرة الأولى وحتى استلام القطعة المضيئة في منزلك.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {orderSteps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-[#F8F3ED] rounded-3xl p-8 border border-[#8C592B]/15 relative overflow-hidden flex flex-col justify-between"
            >
              <span className="text-5xl font-black text-[#8C592B]/20 font-['Outfit'] absolute top-4 left-4">
                {step.step}
              </span>
              <div className="relative z-10 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#6B4423] text-white font-bold flex items-center justify-center text-sm shadow-md">
                  {idx + 1}
                </div>
                <h3 className="text-base font-bold text-[#2C1D11] pt-2">{step.title}</h3>
                <p className="text-xs text-[#6C4F37] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
