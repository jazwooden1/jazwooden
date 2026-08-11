import React, { useState } from 'react';
import { Eye, X, Sparkles, Award } from 'lucide-react';

export default function Gallery() {
  const galleryItems = [
    {
      id: 1,
      title: 'لوحة اسم مضيئة عائلية "آل الأحمد"',
      category: 'لوحات مضيئة',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
      description: 'لوحة حفر ليزر سويدي مع إضاءة دافئة تحيط بالأحرف.'
    },
    {
      id: 2,
      title: 'ستاند آية الكرسي مكتبية',
      category: 'قطع مكتبية',
      image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1000&q=80',
      description: 'حفر إسلامي على خشب جوز طبيعي مع قاعدة LED USB.'
    },
    {
      id: 3,
      title: 'رف خشبي مضيء للصالون',
      category: 'ديكورات منزلية',
      image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1000&q=80',
      description: 'رف معلق بحواف طبيعية غير مجهزة مع إضاءة خلفية دافئة.'
    },
    {
      id: 4,
      title: 'صندوق خشبي محفور لإهداء الساعات',
      category: 'هدايا مخصصة',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80',
      description: 'صندوق سويدي محفور عليه إهداء بالليزر مع بطانة مخملية.'
    },
    {
      id: 5,
      title: 'لوحة بيت عامر بذكر الله',
      category: 'لوحات مضيئة',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
      description: 'حفر ديواني كبير مقاس 80x40 سم للإضاءات الدافئة.'
    },
    {
      id: 6,
      title: 'ستاند صور الذكريات العائلية',
      category: 'هدايا مخصصة',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
      description: 'قطعة خشبية مضيئة لحفظ وتأطير الصور التذكارية.'
    }
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B4423]/10 text-[#6B4423] text-xs font-bold">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>معرض أعمال الورشة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            معرض الأعمال والتنفيذ اليدوي
          </h2>
          <p className="text-sm sm:text-base text-[#6C4F37]">
            استعرض عينات واقعية من القطع والديكورات الخشبية المضيئة التي تم تنفيذها بحب في ورشتنا لعملائنا في الأردن والخليج.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="relative h-72 rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-stone-200"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1D11]/90 via-[#2C1D11]/30 to-transparent opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold text-[#D4AF37] bg-[#D4AF37]/20 px-2.5 py-0.5 rounded-md inline-block w-max mb-1">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-stone-300 line-clamp-2">{item.description}</p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#D4AF37] font-bold">
                  <Eye className="w-4 h-4" />
                  <span>تكبير الصورة</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#2C1D11] rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 bg-black flex items-center justify-center min-h-[350px]">
                <img src={selectedImage.image} alt={selectedImage.title} className="max-h-[80vh] w-full object-contain" />
              </div>
              <div className="lg:col-span-4 p-6 text-white space-y-4 flex flex-col justify-center">
                <span className="text-xs font-bold text-[#D4AF37] bg-[#D4AF37]/20 px-3 py-1 rounded-md inline-block">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl font-bold">{selectedImage.title}</h3>
                <p className="text-xs text-stone-300 leading-relaxed">{selectedImage.description}</p>
                <div className="pt-4 border-t border-stone-800">
                  <span className="text-[11px] text-stone-400 block">هل تريد قطعة مشابهة بهذا المستوى؟</span>
                  <button 
                    onClick={() => { setSelectedImage(null); document.getElementById('custom-studio')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="mt-2 w-full gold-gradient-btn py-2.5 rounded-xl text-xs font-bold"
                  >
                    اطلب مثل هذه القطعة الآن
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
