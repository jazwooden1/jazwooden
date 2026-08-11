import React, { useState } from 'react';
import { initialProducts, productCategories } from '../data/initialData';
import { ShoppingBag, Sparkles, Star, Tag, CheckCircle2 } from 'lucide-react';

export default function Products({ onSelectProductForDirectOrder, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? initialProducts
    : initialProducts.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-20 bg-white/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6B4423]/10 text-[#6B4423] text-xs font-bold">
            <Tag className="w-3.5 h-3.5" />
            <span>كتالوج المنتجات والأعمال</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2C1D11]">
            تشكيلة تحف وديكورات خشبية مضيئة
          </h2>
          <p className="text-sm sm:text-base text-[#6C4F37]">
            اختر قطعتك المفضلة من تصاميم ورشتنا المجهزة، أو قم بتخصيص الاسم والعبارة عليها مباشرة.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {productCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? 'wood-gradient-btn shadow-md'
                  : 'bg-white text-[#5A402A] hover:bg-[#F8F3ED] border border-[#8C592B]/15'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#8C592B]/15 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Product Image Box */}
              <div className="relative overflow-hidden h-64 bg-stone-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Badge Overlay */}
                {product.badge && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-[#3A2212]/80 backdrop-blur-md text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30 shadow-sm">
                    {product.badge}
                  </span>
                )}

                {/* Rating Badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[#2C1D11] text-xs font-bold flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  <span>{product.rating}</span>
                  <span className="text-stone-400 font-normal text-[10px]">({product.reviewsCount})</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] font-bold text-[#8C592B] bg-[#8C592B]/10 px-2.5 py-1 rounded-md inline-block mb-2">
                    {product.categoryName}
                  </span>
                  <h3 className="text-lg font-bold text-[#2C1D11] mb-2 group-hover:text-[#6B4423] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#6C4F37] leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Product Features List */}
                <ul className="space-y-1.5 pt-2 border-t border-stone-100">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="text-[11px] text-stone-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6B4423]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & Action Footer */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-400 block font-normal">السعر الإجمالي</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-[#2C1D11]">{product.price} JOD</span>
                      {product.oldPrice && (
                        <span className="text-xs text-stone-400 line-through">{product.oldPrice} JOD</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Add to Cart */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="p-2.5 rounded-xl bg-[#8C592B]/10 text-[#6B4423] hover:bg-[#6B4423] hover:text-white transition-all"
                      title="إضافة للسلة"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>

                    {/* Direct Purchase Button */}
                    <button
                      onClick={() => onSelectProductForDirectOrder(product)}
                      className="wood-gradient-btn px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>اطلب الآن</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
