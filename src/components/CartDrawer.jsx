import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, ShieldCheck, Sparkles } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onSubmitCartOrder }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 3 : 0;
  const grandTotal = subtotal + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (!formData.name || !formData.phone) {
      alert('يرجى كتابة الاسم الكامل ورقم الواتساب.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitCartOrder({
        customer_name: formData.name,
        phone_number: formData.phone,
        city: formData.city,
        address: formData.address,
        notes: formData.notes,
        items: cartItems,
        total: grandTotal,
        price: grandTotal,
        product_name: cartItems.map(i => `${i.title} (${i.quantity})`).join(', '),
        order_type: 'Cart Purchase'
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-start animate-fadeIn">
      <div className="bg-white max-w-md w-full h-full shadow-2xl flex flex-col justify-between text-right relative overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-[#F8F3ED]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#6B4423]" />
            <h3 className="text-lg font-bold text-[#2C1D11]">سلة المشتريات ({cartItems.length})</h3>
          </div>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Cart Items List */}
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#6B4423]/10 text-[#6B4423] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-[#3A2212]">سلتك فارغة حالياً</h4>
              <p className="text-xs text-stone-500">اختر بعض القطع المضيئة أو الكتالوج لإضافتها هنا.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-xl border" />
                  
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-[#2C1D11]">{item.title}</h4>
                    <span className="text-xs font-black text-[#6B4423] block mt-1">{item.price} JOD</span>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-md bg-white border text-stone-600 flex items-center justify-center text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-md bg-white border text-stone-600 flex items-center justify-center text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="text-stone-400 hover:text-red-500 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Checkout Info Form */}
          {cartItems.length > 0 && (
            <form id="cart-checkout-form" onSubmit={handleSubmit} className="space-y-4 pt-6 border-t border-stone-200">
              <h4 className="text-sm font-bold text-[#2C1D11] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>بيانات الشحن والتوصيل</span>
              </h4>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسمك"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:border-[#8C592B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">رقم الواتساب *</label>
                <input
                  type="tel"
                  required
                  placeholder="0791234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:border-[#8C592B] text-left dir-ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">المدينة والمنطقة</label>
                <input
                  type="text"
                  placeholder="عمان - الجبيهة"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:border-[#8C592B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">ملاحظات العبارات والتخصيص</label>
                <textarea
                  rows={2}
                  placeholder="اكتب العبارة أو الاسم المراد حفره على المنتجات..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:border-[#8C592B]"
                />
              </div>
            </form>
          )}

        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-stone-200 bg-[#F8F3ED] space-y-4">
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-stone-600">
                <span>مجموع القطع</span>
                <span>{subtotal} JOD</span>
              </div>
              <div className="flex items-center justify-between text-stone-600">
                <span>التوصيل الشامل (الأردن)</span>
                <span>{shipping} JOD</span>
              </div>
              <div className="flex items-center justify-between text-sm font-black text-[#2C1D11] pt-2 border-t border-stone-300">
                <span>المبلغ الإجمالي</span>
                <span className="text-base text-[#6B4423]">{grandTotal} JOD</span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              disabled={submitting}
              className="w-full wood-gradient-btn py-3.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
            >
              {submitting ? (
                <span>جاري إتمام الطلب...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>تأكيد الطلب ({grandTotal} JOD)</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-stone-500 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>الدفع عند الاستلام بعد معاينة المنتجات.</span>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
