import React, { useState } from 'react';
import { Shield, Sparkles, Heart, X } from 'lucide-react';

export default function Footer({ onNavigateAdmin }) {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <footer className="bg-[#2C1D11] text-white pt-16 pb-12 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4 text-right">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B4423] to-[#3A2212] flex items-center justify-center text-xl shadow-md border border-[#C5A059]/30">
                🪵
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-['Outfit']">
                Jazwooden
              </span>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              ورشة منزلية أردنية متخصصة في حفر وصناعة التحف والديكورات الخشبية المضيئة المخصصة بحب واهتمام بأدق التفاصيل.
            </p>

            <div className="flex items-center gap-3 text-xs text-[#D4AF37] font-semibold pt-2">
              <Sparkles className="w-4 h-4" />
              <span>صنع يدوي 100% | شحن آمن للأردن والخليج</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-right">
            <h4 className="text-sm font-bold text-[#D4AF37] mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors">
                  الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  كتالوج المنتجات
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('custom-studio')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  طلب تصميم خاص
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  معرض الأعمال
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Trust & Privacy */}
          <div className="md:col-span-4 space-y-3 text-right">
            <h4 className="text-sm font-bold text-[#D4AF37] mb-4">الخصوصية والأمان</h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              نلتزم بالحفاظ على سرية صور ومعلومات عملائنا الكرام وعدم مشاركتها إطلاقاً إلا بغرض تنفيذ ومتابعة الطلب.
            </p>
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="text-xs text-[#D4AF37] hover:underline inline-flex items-center gap-1 font-semibold pt-2"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>قراءة سياسة الخصوصية المختصرة</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p className="flex items-center gap-1">
            <span>جميع الحقوق محفوظة © {new Date().getFullYear()} لـ</span>
            <strong className="text-white">Jazwooden</strong>
            <span className="text-red-500 font-bold">❤️</span>
          </p>

          <div className="flex items-center gap-4">
            <button onClick={onNavigateAdmin} className="text-stone-400 hover:text-[#D4AF37] transition-colors">
              لوحة الإدارة الإدارية
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2C1D11] border border-[#D4AF37]/30 rounded-3xl max-w-lg w-full p-6 text-white relative space-y-4">
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-[#D4AF37] flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>سياسة الخصوصية لـ Jazwooden</span>
            </h3>

            <div className="space-y-3 text-xs text-stone-300 leading-relaxed max-h-60 overflow-y-auto pr-2">
              <p>1. **البيانات المجمعة**: نجمع اسمك، رقم الواتساب، العنوان، والصور المرشحة للحفر بغرض معالجة وتوصيل طلبك فقط.</p>
              <p>2. **الصور الشخصية**: تُحفظ الصور برمز آمن في Google Drive التابع للورشة وتُستخدم حصرياً لإتمام عملية النحت والليزر.</p>
              <p>3. **الاتصال**: يتم التنسيق وتأكيد التكلفة وإرسال الصور عبر تطبيق WhatsApp الرسمي.</p>
              <p>4. **الأمان**: لا نقوم ببيع أو مشاركة بياناتك مع أي طرف ثالث تجاري إطلاقاً.</p>
            </div>

            <button
              onClick={() => setShowPrivacyModal(false)}
              className="w-full gold-gradient-btn py-2.5 rounded-xl text-xs font-bold mt-4"
            >
              فهمت وموافق
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
