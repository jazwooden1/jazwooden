import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X, Sparkles } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md w-full animate-bounce">
      <div className={`p-4 rounded-2xl shadow-2xl border flex items-center justify-between gap-3 text-white ${
        isSuccess 
          ? 'bg-gradient-to-r from-emerald-950 to-stone-900 border-emerald-500/40' 
          : 'bg-gradient-to-r from-rose-950 to-stone-900 border-rose-500/40'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${
            isSuccess ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
          }`}>
            {isSuccess ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">{toast.title || (isSuccess ? 'تمت العملية بنجاح' : 'تنبيه')}</h4>
            <p className="text-xs text-stone-300">{toast.message}</p>
            {toast.orderId && (
              <span className="text-[11px] font-bold text-[#D4AF37] block mt-1">
                رقم الطلب: {toast.orderId}
              </span>
            )}
          </div>
        </div>

        <button onClick={onClose} className="text-stone-400 hover:text-white p-1">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
