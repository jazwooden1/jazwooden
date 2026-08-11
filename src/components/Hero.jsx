import React from 'react';
import { Sparkles, ArrowLeft, ShieldCheck, TreePine, Zap, Award } from 'lucide-react';

export default function Hero({ onOpenCustomStudio, onExploreProducts }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Ambient Warm Lighting Effects */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#D4AF37]/20 rounded-full glow-warm pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#8C592B]/15 rounded-full glow-warm pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-8 text-right">
            
            {/* Top Announcement Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#8C592B]/20 text-[#6B4423] text-xs font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>ورشة منزلية متخصصة في التحف والديكورات المضيئة</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2C1D11] leading-[1.25] tracking-tight">
              ديكورات خشبية مضيئة <br className="hidden sm:inline" />
              <span className="bg-gradient-to-l from-[#6B4423] via-[#8C592B] to-[#D4AF37] bg-clip-text text-transparent">
                مصممة خصيصاً لك
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#5A402A] leading-relaxed max-w-2xl">
              في ورشة <strong className="text-[#3A2212] font-bold">Jazwooden</strong> المنزلية، نحول خيالك وذكرياتك إلى قطع خشبية فاخرة محفورة بدقة ومزودة بإضاءة دافئة تجعل منزلك ينبض بالفخامة والجمال.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenCustomStudio}
                className="gold-gradient-btn px-8 py-4 rounded-2xl text-base flex items-center justify-center gap-3 shadow-xl"
              >
                <Sparkles className="w-5 h-5" />
                <span>اطلب تصميمك الخاص الآن</span>
              </button>

              <button
                onClick={onExploreProducts}
                className="px-8 py-4 rounded-2xl bg-white border border-[#8C592B]/25 text-[#3A2212] font-bold text-base hover:bg-[#F8F3ED] transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>شاهد الأعمال</span>
                <ArrowLeft className="w-5 h-5 text-[#8C592B]" />
              </button>
            </div>

            {/* Value Proposition Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#8C592B]/15">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#6B4423]/10 flex items-center justify-center text-[#6B4423]">
                  <TreePine className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-bold text-[#3A2212]">خشب طبيعي</h4>
                  <p className="text-[10px] text-[#7C5C40]">سويدي وزان فاخر</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#997C1E]">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-bold text-[#3A2212]">إضاءة دافئة</h4>
                  <p className="text-[10px] text-[#7C5C40]">آمنة وموفرة 12V</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#6B4423]/10 flex items-center justify-center text-[#6B4423]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-bold text-[#3A2212]">صنع يدوي</h4>
                  <p className="text-[10px] text-[#7C5C40]">دقة وعناية 100%</p>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Visual Card Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 group">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
                alt="ديكور خشبي مضيء Jazwooden"
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Glass Badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1D11]/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="glass-wood-dark p-4 rounded-2xl text-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> عمل يدوي متقن
                    </span>
                    <span className="text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded-md font-semibold">
                      الأردن
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">لوحة اسم جدارية مضيئة بالليزر</h3>
                  <p className="text-xs text-stone-300">مخصصة بالكامل بحفر دقيق وخشب طبيعي معالج ضد الرطوبة.</p>
                </div>
              </div>
            </div>

            {/* Secondary Floating Card */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-3 p-4 rounded-2xl glass-wood shadow-xl border border-[#8C592B]/20">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6B4423] to-[#3A2212] text-white flex items-center justify-center text-xl shadow-md">
                🪵
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#3A2212] block">تقييم ممتاز 5.0 ⭐</span>
                <span className="text-[11px] text-[#7C5C40] block">أكثر من 150+ قطعة منفذة بحب</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
