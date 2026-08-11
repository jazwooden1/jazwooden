import React, { useState } from 'react';
import { X, Sparkles, Send, Upload, FileCheck, ShieldCheck } from 'lucide-react';

export default function OrderModal({ product, onClose, onSubmitOrder }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    customPhrase: '',
    notes: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!product) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('حجم الملف كبير جداً. الحد الأقصى 10 ميجابايت.');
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
      alert('يرجى كتابة الاسم ورقم الواتساب.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitOrder({
        product_name: product.title,
        price: product.price,
        product_id: product.id,
        category: product.categoryName,
        order_type: 'Direct Purchase',
        ...formData,
        imageFile: selectedFile,
        imageData: filePreview
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-[#8C592B]/20 text-right my-8">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-stone-400 hover:text-stone-700 p-1 rounded-full hover:bg-stone-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6B4423]/10 text-[#6B4423] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>طلب شراء مباشر</span>
          </div>
          <h3 className="text-xl font-bold text-[#2C1D11]">{product.title}</h3>
          <span className="text-sm font-black text-[#6B4423] block">{product.price} JOD</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-[#3A2212] mb-1">
              الاسم الكامل <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="أدخل اسمك الكريم"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#8C592B] text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3A2212] mb-1">
              رقم الواتساب والتواصل <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="مثال: 0791234567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#8C592B] text-sm outline-none text-left dir-ltr"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3A2212] mb-1">
              المدينة / عنوان التوصيل
            </label>
            <input
              type="text"
              placeholder="مثال: عمان - الشميساني"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#8C592B] text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3A2212] mb-1">
              العبارة المراد حفرها على هذه القطعة (إن وجدت)
            </label>
            <input
              type="text"
              placeholder="مثال: اسم الشخص أو عبارة إهداء خاصة"
              value={formData.customPhrase}
              onChange={(e) => setFormData({ ...formData, customPhrase: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#8C592B] text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3A2212] mb-1">
              ملاحظات وتفاصيل إضافية
            </label>
            <textarea
              rows={2}
              placeholder="أي ملاحظة بخصوص الإضاءة، التغليف، أو موعد التسليم..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#8C592B] text-sm outline-none"
            />
          </div>

          {/* Reference Photo Upload */}
          <div className="border border-dashed border-[#8C592B]/30 rounded-xl p-3 bg-[#F8F3ED]/40 text-center">
            <input
              type="file"
              id="direct-modal-file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="direct-modal-file" className="cursor-pointer block">
              {filePreview ? (
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
                  <FileCheck className="w-4 h-4" />
                  <span>تم رفع الصورة المرجعية</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-xs text-[#6B4423]">
                  <Upload className="w-4 h-4" />
                  <span>رفع صورة مخصصة للقطعة (اختياري)</span>
                </div>
              )}
            </label>
          </div>

          {/* Action */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full wood-gradient-btn py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 mt-4"
          >
            {submitting ? (
              <span>جاري إرسال الطلب...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>تأكيد وإرسال الطلب</span>
              </>
            )}
          </button>

          <p className="text-[11px] text-stone-500 text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>الدفع عند الاستلام بعد المعاينة والتأكيد عبر WhatsApp.</span>
          </p>

        </form>

      </div>
    </div>
  );
}
