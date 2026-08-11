import React from 'react';
import { MessageCircle, MapPin, Phone, Clock, Sparkles } from 'lucide-react';

export default function Contact() {
  const whatsappNumber = '962791234567'; // Jordan Workshop Number

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-[#3A2212] via-[#5C3818] to-[#2C1D11] rounded-3xl p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden border border-[#D4AF37]/30">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full glow-warm pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                <Sparkles className="w-4 h-4" />
                <span>تواصل مباشر مع الورشة</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                هل لديك استفسار أو قطعة خاصة تريد مناقشتها؟
              </h2>

              <p className="text-sm text-stone-300 leading-relaxed max-w-xl">
                فريق ورشة <strong className="text-white">Jazwooden</strong> جاهز للرد على استفساراتك وتزويدك بالأسعار والمدة الزمنية ومقترحات التصميم عبر الواتساب مباشرة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">الموقع العام</h4>
                    <p className="text-[11px] text-stone-400">المملكة الأردنية الهاشمية</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">أوقات العمل</h4>
                    <p className="text-[11px] text-stone-400">يومياً من 9:00 ص - 10:00 م</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">الدعم والخدمة</h4>
                    <p className="text-[11px] text-stone-400">واتساب مباشر 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-4 shadow-xl animate-bounce">
                <MessageCircle className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">تواصل عبر WhatsApp</h3>
              <p className="text-xs text-stone-300 mb-6">محادثة مباشرة فورية مع نجار الورشة المسؤول</p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('مرحباً ورشة Jazwooden، أود الاستفسار عن تفاصيل تصميم خشبي مخصص.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>فتح المحادثة المباشرة الآن</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
