import React, { useState } from 'react';
import { Sparkles, Upload, FileCheck, Send, Info, CheckCircle, Ruler } from 'lucide-react';

export default function CustomDesignStudio({ onSubmitCustomOrder }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    productType: 'لوحة اسم مضيئة',
    description: '',
    customPhrase: '',
    woodType: 'خشب سويدي فاخر',
    approxSize: '40x20 سم',
    notes: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('حجم الملف كبير جداً. الحد الأقصى المسموح به هو 10 ميجابايت.');
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('يرجى تعبئة الاسم الكامل ورقم الواتساب.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitCustomOrder({
        ...formData,
        imageFile: selectedFile,
        imageData: filePreview,
        order_type: 'Custom Design Request'
      });
      // Reset
      setFormData({
        name: '',
        phone: '',
        city: '',
        productType: 'لوحة اسم مضيئة',
        description: '',
        customPhrase: '',
        woodType: 'خشب سويدي فاخر',
        approxSize: '40x20 سم',
        notes: ''
      });
      setSelectedFile(null);
      setFilePreview('');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="custom-studio" className="py-20 bg-gradient-to-b from-[#F8F3ED] to-[#EFE4D6] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#3A2212] text-xs font-bold border border-[#D4AF37]/30">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>استوديو التخصيص الخاص</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            أرسل فكرتك لتنفيذها خشبياً
          </h2>
          <p className="text-sm text-[#6C4F37]">
            هل لديك صورة أو رسمة أو عبارة خاصة تريد حفرها وإضاءتها؟ املأ النموذج وسيتواصل معك نجار الورشة لتأكيد التفاصيل.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#8C592B]/20 relative overflow-hidden">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Customer Basic Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  الاسم الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: أحمد الزعبي"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  رقم الواتساب <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="مثال: 0791234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all text-left dir-ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  المدينة / المنطقة
                </label>
                <input
                  type="text"
                  placeholder="مثال: عمان - خلدا"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Product Type & Custom Phrase */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  نوع المنتج المطلوبة
                </label>
                <select
                  value={formData.productType}
                  onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none bg-white transition-all"
                >
                  <option value="لوحة اسم مضيئة">لوحة اسم جدارية مضيئة (LED)</option>
                  <option value="هدية مخصصة">هدية خشبية مخصصة مع حفر</option>
                  <option value="ديكور منزلي">ديكور منزلي أو رف خشبي مضيء</option>
                  <option value="قطعة مكتبية">تحفة أو قطعة مكتبية إسلامية</option>
                  <option value="تصميم خاص">تصميم فكرة خاصة بالكامل</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  العبارة أو الاسم المراد حفره بالليزر
                </label>
                <input
                  type="text"
                  placeholder="مثال: بيت عامر بذكر الله / عائلة الأحمد"
                  value={formData.customPhrase}
                  onChange={(e) => setFormData({ ...formData, customPhrase: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Sizes & Wood Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  نوع الخشب المفضل
                </label>
                <select
                  value={formData.woodType}
                  onChange={(e) => setFormData({ ...formData, woodType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none bg-white transition-all"
                >
                  <option value="خشب سويدي فاخر">خشب سويدي فاتح (مظهر طبيعي)</option>
                  <option value="خشب جوز طبيعي">خشب جوز طبيعي داكن (فخامة عتيقة)</option>
                  <option value="خشب زان طبيعي">خشب زان ثقيل (متانة فائقة)</option>
                  <option value="حسب اقتراح النجار">حسب اقتراح ونصح نجار الورشة</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-2">
                  المقاس التقريبي المطلوب
                </label>
                <input
                  type="text"
                  placeholder="مثال: 40x20 سم أو مقاس متوسط"
                  value={formData.approxSize}
                  onChange={(e) => setFormData({ ...formData, approxSize: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Detailed Description */}
            <div>
              <label className="block text-xs font-bold text-[#3A2212] mb-2">
                وصف الفكرة أو الملاحظات الإضافية
              </label>
              <textarea
                rows={3}
                placeholder="اشرح أي تفاصيل تريدها في التصميم، مثل لون الإضاءة (دافئ/أبيض)، أماكن التثبيت، أو التغليف..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-[#8C592B] focus:ring-2 focus:ring-[#8C592B]/20 text-sm outline-none transition-all"
              />
            </div>

            {/* File Upload Box */}
            <div className="border-2 border-dashed border-[#8C592B]/30 rounded-2xl p-6 bg-[#F8F3ED]/50 text-center hover:border-[#8C592B] transition-colors">
              <input
                type="file"
                id="custom-file-input"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="custom-file-input" className="cursor-pointer block">
                {filePreview ? (
                  <div className="flex flex-col items-center space-y-3">
                    <img src={filePreview} alt="معاينة" className="w-24 h-24 object-cover rounded-xl border-2 border-[#8C592B] shadow-md" />
                    <span className="text-xs font-bold text-[#6B4423] flex items-center gap-1">
                      <FileCheck className="w-4 h-4 text-green-600" /> تم اختيار الصورة: {selectedFile?.name}
                    </span>
                    <span className="text-[11px] text-stone-500 underline">اضغط للتغيير</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full bg-[#6B4423]/10 text-[#6B4423] flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-[#3A2212]">اضغط لرفع صورة الفكرة أو الرسم المرجعي</h4>
                    <p className="text-[11px] text-stone-500">مسموح بصور PNG, JPG, WEBP حتى 10 ميجابايت (اختياري)</p>
                  </div>
                )}
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full gold-gradient-btn py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2 shadow-xl"
            >
              {submitting ? (
                <span>جاري إرسال الطلب...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>إرسال طلب التصميم الخاص</span>
                </>
              )}
            </button>

            <p className="text-center text-xs text-stone-500 flex items-center justify-center gap-1">
              <Info className="w-3.5 h-3.5 text-[#8C592B]" />
              <span>سيتم التواصل معك عبر الواتساب لتأكيد الرسم النهائي والمعاينة قبل الشحن.</span>
            </p>

          </form>

        </div>
      </div>
    </section>
  );
}
