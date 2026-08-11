import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Menu, X, PhoneCall, ShieldCheck, LayoutDashboard } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onOpenCustomStudio, onNavigateAdmin }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'glass-wood shadow-md py-3 border-b border-[#8C592B]/10' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B4423] to-[#3A2212] flex items-center justify-center text-xl shadow-md border border-[#C5A059]/30">
              🪵
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-[#3A2212] font-['Outfit'] block leading-none">
                Jazwooden
              </span>
              <span className="text-[10px] font-semibold text-[#8C592B] block tracking-wider mt-0.5">
                ديكورات خشبية مضيئة
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-[#4A2E18]">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#8C592B] transition-colors">
              الرئيسية
            </button>
            <button onClick={() => scrollToSection('products')} className="hover:text-[#8C592B] transition-colors">
              منتجاتنا
            </button>
            <button onClick={() => scrollToSection('custom-studio')} className="hover:text-[#8C592B] transition-colors">
              تصميم خاص
            </button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-[#8C592B] transition-colors">
              المعرض
            </button>
            <button onClick={() => scrollToSection('why-us')} className="hover:text-[#8C592B] transition-colors">
              لماذا نحن
            </button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-[#8C592B] transition-colors">
              آراء العملاء
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#8C592B] transition-colors">
              تواصل معنا
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Custom Order Action */}
            <button 
              onClick={onOpenCustomStudio}
              className="hidden lg:flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl gold-gradient-btn"
            >
              <Sparkles className="w-4 h-4 text-[#3A2212]" />
              <span>اطلب تصميمك الآن</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-white/80 border border-[#8C592B]/20 text-[#3A2212] hover:bg-white transition-all shadow-sm group"
              aria-label="سلة التسوق"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6B4423] text-white text-[11px] font-bold flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Panel Button */}
            <button
              onClick={onNavigateAdmin}
              className="p-2.5 rounded-xl bg-[#3A2212]/5 text-[#4A2E18] hover:bg-[#3A2212]/10 transition-colors"
              title="لوحة التحكم"
            >
              <LayoutDashboard className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white/80 border border-[#8C592B]/20 text-[#3A2212]"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-wood border-b border-[#8C592B]/20 px-4 pt-4 pb-6 mt-3 space-y-3 animate-fadeIn">
          <button 
            onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212] border-b border-[#8C592B]/10"
          >
            الرئيسية
          </button>
          <button 
            onClick={() => scrollToSection('products')} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212] border-b border-[#8C592B]/10"
          >
            منتجاتنا
          </button>
          <button 
            onClick={() => scrollToSection('custom-studio')} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212] border-b border-[#8C592B]/10"
          >
            طلب تصميم خاص
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212] border-b border-[#8C592B]/10"
          >
            معرض الأعمال
          </button>
          <button 
            onClick={() => scrollToSection('reviews')} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212] border-b border-[#8C592B]/10"
          >
            آراء العملاء
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="block w-full text-right py-2 font-semibold text-[#3A2212]"
          >
            تواصل معنا
          </button>

          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenCustomStudio(); }}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl gold-gradient-btn text-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>اطلب تصميمك الخاص الآن</span>
          </button>
        </div>
      )}
    </header>
  );
}
