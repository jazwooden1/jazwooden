import React from 'react';
import { initialReviews } from '../data/initialData';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-[#F8F3ED] to-[#EFE4D6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#3A2212] text-xs font-bold border border-[#D4AF37]/30">
            <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span>آراء وتقييمات عملائنا</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            ماذا يقول عملاؤنا عن Jazwooden؟
          </h2>
          <p className="text-sm sm:text-base text-[#6C4F37]">
            نفخر بثقة عملائنا وسعادتهم بالقطع المضيئة والتحف الخشبية المخصصة لهم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialReviews.map((rev) => (
            <div 
              key={rev.id}
              className="bg-white rounded-3xl p-8 border border-[#8C592B]/15 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between"
            >
              <Quote className="w-10 h-10 text-[#6B4423]/10 absolute top-6 left-6" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#4A2E18] leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#2C1D11]">{rev.name}</h4>
                  <span className="text-[11px] text-[#8C592B] block">{rev.city}</span>
                </div>
                <span className="text-[10px] text-stone-400 font-semibold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
