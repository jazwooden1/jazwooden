import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import CustomDesignStudio from './components/CustomDesignStudio';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import OrderSteps from './components/OrderSteps';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import Admin from './pages/Admin';

export default function App() {
  const [currentView, setCurrentView] = useState('site'); // 'site' | 'admin'
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForDirectOrder, setSelectedProductForDirectOrder] = useState(null);
  const [toast, setToast] = useState(null);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('jaz_cart');
      if (savedCart) setCartItems(JSON.parse(savedCart));
    } catch (e) {}

    // Check Route Navigation for Admin (/admin or #admin)
    if (window.location.pathname === '/admin' || window.location.pathname === '/admin/' || window.location.hash === '#admin') {
      setCurrentView('admin');
    }
  }, []);

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('jaz_cart', JSON.stringify(items));
  };

  const handleAddToCart = (product) => {
    const existing = cartItems.find(i => i.id === product.id);
    let updated = [];
    if (existing) {
      updated = cartItems.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
    } else {
      updated = [...cartItems, { ...product, quantity: 1 }];
    }
    saveCart(updated);
    setToast({
      type: 'success',
      title: 'تمت الإضافة للسلة',
      message: `تم إضافة "${product.title}" إلى سلة المشتريات بنجاح.`
    });
  };

  const handleUpdateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    const updated = cartItems.map(i => i.id === id ? { ...i, quantity } : i);
    saveCart(updated);
  };

  const handleRemoveCartItem = (id) => {
    const updated = cartItems.filter(i => i.id !== id);
    saveCart(updated);
  };

  // Submit Order Helper
  const handleOrderSubmission = async (orderData) => {
    try {
      const orderId = 'JAZ-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);
      const fullOrder = {
        id: orderId,
        date: new Date().toISOString(),
        status: 'New',
        ...orderData
      };

      // Save locally
      const existingOrders = JSON.parse(localStorage.getItem('jaz_orders') || '[]');
      existingOrders.unshift(fullOrder);
      localStorage.setItem('jaz_orders', JSON.stringify(existingOrders));

      // Post to Server API
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: fullOrder })
      }).catch(err => console.warn('Server sync background warning:', err));

      setToast({
        type: 'success',
        title: 'تم استلام طلبك بنجاح! 🎉',
        message: 'شكراً لطلبك من Jazwooden. سيتواصل معك نجار الورشة عبر الواتساب لتأكيد التفاصيل والتكلفة.',
        orderId: orderId
      });

      return fullOrder;
    } catch (e) {
      console.error('Order submission error:', e);
      throw e;
    }
  };

  if (currentView === 'admin') {
    return <Admin onBackToSite={() => { window.location.hash = ''; setCurrentView('site'); }} />;
  }

  return (
    <div className="min-h-screen bg-[#F8F3ED] text-[#2C1D11] relative selection:bg-[#C5A059] selection:text-white">
      
      {/* Top Navbar */}
      <Navbar 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomStudio={() => document.getElementById('custom-studio')?.scrollIntoView({ behavior: 'smooth' })}
        onNavigateAdmin={() => { window.location.hash = 'admin'; setCurrentView('admin'); }}
      />

      {/* Main Page Sections */}
      <main>
        <Hero 
          onOpenCustomStudio={() => document.getElementById('custom-studio')?.scrollIntoView({ behavior: 'smooth' })}
          onExploreProducts={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        />

        <Products 
          onSelectProductForDirectOrder={(prod) => setSelectedProductForDirectOrder(prod)}
          onAddToCart={handleAddToCart}
        />

        <CustomDesignStudio 
          onSubmitCustomOrder={handleOrderSubmission}
        />

        <Gallery />

        <WhyUs />

        <OrderSteps />

        <Reviews />

        <Contact />
      </main>

      {/* Footer */}
      <Footer 
        onNavigateAdmin={() => { window.location.hash = 'admin'; setCurrentView('admin'); }}
      />

      {/* Modals & Drawers */}
      {selectedProductForDirectOrder && (
        <OrderModal 
          product={selectedProductForDirectOrder}
          onClose={() => setSelectedProductForDirectOrder(null)}
          onSubmitOrder={handleOrderSubmission}
        />
      )}

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onSubmitCartOrder={async (data) => {
          await handleOrderSubmission(data);
          saveCart([]);
        }}
      />

      {/* Global Toast Banner */}
      <Toast 
        toast={toast}
        onClose={() => setToast(null)}
      />

    </div>
  );
}
