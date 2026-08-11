import React from 'react';
import { whyUsFeatures } from '../data/initialData';
import { Hammer, TreePine, Zap, MessageSquare, ShieldCheck } from 'lucide-react';

const iconMap = {
  Hammer: Hammer,
  TreePine: TreePine,
  Zap: Zap,
  MessageSquare: MessageSquare
};

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-gradient-to-b from-[#EFE4D6] to-[#F8F3ED] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B4423]/10 text-[#6B4423] text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>ضمان الجودة والعناية بالنجارة اليدوية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            لماذا تختار ورشة Jazwooden؟
          </h2>
          <p className="text-sm sm:text-base text-[#6C4F37]">
            نحن لسنا مصنعاً تجارياً كبيراً، بل ورشة منزلية حقيقية نهتم بكل قطعة تخرج منا كأنها قطعتنا الخاصة.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUsFeatures.map((feat, index) => {
            const IconComponent = iconMap[feat.icon] || ShieldCheck;
            return (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 border border-[#8C592B]/15 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col text-right group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6B4423] to-[#3A2212] text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="text-lg font-bold text-[#2C1D11] mb-3 group-hover:text-[#6B4423] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6C4F37] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
