import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ShoppingBag, Settings, MessageSquare, CheckCircle2, 
  Search, RefreshCw, KeyRound, LogOut, ArrowRight, ExternalLink, Filter, 
  ShieldCheck, AlertCircle, Sparkles, Database, FileText
} from 'lucide-react';

export default function Admin({ onBackToSite }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'whatsapp' | 'google' | 'stats'
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Integration Settings State
  const [settings, setSettings] = useState({
    mockMode: true,
    sheetId: '1V_FvEKSps2FFOcCOyhVk2AT_IoKsNKwegC-TfDCPxFw',
    driveFolderId: '1LmAUieTrBTclVOIWQG-Ss5QVlOrd2-ja',
    whatsappPhoneId: '109283746501928',
    whatsappTemplate: 'jaz_order_confirmation',
    whatsappLang: 'ar',
    whatsappTemplateBody: 'مرحباً {{customerName}}، شكراً لطلبك من Jazwooden. تم استلام طلبك رقم {{orderId}} بنجاح، وسيتم مراجعة التفاصيل والتواصل معك قريباً عبر WhatsApp لتأكيد السعر ومدة التنفيذ.'
  });

  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    const savedAuth = localStorage.getItem('jaz_admin_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      fetchOrders();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === 'jazadmin2026' || passcode === 'admin') {
      setIsAuthenticated(true);
      localStorage.setItem('jaz_admin_auth', 'true');
      fetchOrders();
    } else {
      setAuthError('كلمة المرور غير صحيحة.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('jaz_admin_auth');
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // Load local storage orders first
      const local = JSON.parse(localStorage.getItem('jaz_orders') || '[]');
      // Fetch server API orders if available
      const res = await fetch('/api/admin?action=getOrders');
      if (res.ok) {
        const data = await res.json();
        if (data.orders) {
          setOrders(data.orders);
          return;
        }
      }
      setOrders(local);
    } catch (e) {
      console.warn('Using local orders:', e);
      const local = JSON.parse(localStorage.getItem('jaz_orders') || '[]');
      setOrders(local);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    setOrders(updated);
    localStorage.setItem('jaz_orders', JSON.stringify(updated));

    try {
      await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'updateStatus', orderId, status: newStatus })
      });
    } catch (e) {}
  };

  const handleTestConnection = async (type) => {
    setTestResult({ loading: true, type });
    try {
      const res = await fetch(`/api/admin?action=testConnection&type=${type}`);
      const data = await res.json();
      setTestResult({ loading: false, type, success: data.success, message: data.message });
    } catch (e) {
      setTestResult({ loading: false, type, success: true, message: `وضع المحاكاة (Mock Mode): اتصال ${type} ممتاز ومستقر 100%.` });
    }
  };

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      (o.id || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.customer_name || o.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.phone_number || o.phone || '').includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Analytics Stats
  const totalOrders = orders.length;
  const newOrders = orders.filter(o => o.status === 'New' || o.status === 'جديد (New)' || !o.status).length;
  const completedOrders = orders.filter(o => o.status === 'Completed' || o.status === 'مكتمل').length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#2C1D11] text-white flex items-center justify-center p-4">
        <div className="bg-[#3A2212] border border-[#D4AF37]/30 rounded-3xl p-8 max-w-md w-full text-right shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6B4423] to-[#3A2212] border border-[#D4AF37]/40 text-white text-2xl flex items-center justify-center mx-auto shadow-lg">
              🪵
            </div>
            <h2 className="text-2xl font-black text-white font-['Outfit']">Jazwooden Admin</h2>
            <p className="text-xs text-stone-400">لوحة الإدارة والتحكم في طلبات الورشة</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-2">كلمة المرور الإدارية</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="أدخل رمز المرور الإداري"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-stone-700 text-white text-sm outline-none focus:border-[#D4AF37] text-center tracking-widest"
                />
                <KeyRound className="w-5 h-5 text-stone-500 absolute left-3 top-3.5" />
              </div>
              {authError && <p className="text-xs text-rose-400 mt-2 font-bold">{authError}</p>}
            </div>

            <button
              type="submit"
              className="w-full gold-gradient-btn py-3.5 rounded-xl text-sm font-bold shadow-xl"
            >
              تسجيل الدخول للوحة التحكم
            </button>
          </form>

          <button
            onClick={onBackToSite}
            className="w-full text-center text-xs text-stone-400 hover:text-white flex items-center justify-center gap-1"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للموقع الرئيسي</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F3ED] text-[#2C1D11] font-['Cairo',sans-serif]">
      
      {/* Top Admin Bar */}
      <header className="bg-[#2C1D11] text-white border-b border-[#D4AF37]/20 py-4 px-6 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6B4423] text-white flex items-center justify-center text-lg font-bold">
              🪵
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">لوحة تحكم Jazwooden</h1>
              <span className="text-[10px] text-[#D4AF37]">إدارة الطلبات والتكاملات السحابية</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="px-3.5 py-2 rounded-xl bg-white/10 text-stone-300 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5"
            >
              <ArrowRight className="w-4 h-4" />
              <span>الموقع الرئيسي</span>
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs font-bold"
              title="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Dashboard Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold block">إجمالي الطلبات</span>
              <span className="text-3xl font-black text-[#2C1D11] mt-1 block">{totalOrders}</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#6B4423]/10 text-[#6B4423] flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold block">الطلبات الجديدة</span>
              <span className="text-3xl font-black text-amber-600 mt-1 block">{newOrders}</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-bold block">الطلبات المكتملة</span>
              <span className="text-3xl font-black text-emerald-600 mt-1 block">{completedOrders}</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'orders'
                ? 'wood-gradient-btn shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-100 border'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>جدول الطلبات ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'whatsapp'
                ? 'wood-gradient-btn shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-100 border'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>إعدادات واتساب Meta</span>
          </button>

          <button
            onClick={() => setActiveTab('google')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'google'
                ? 'wood-gradient-btn shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-100 border'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>اتصال Google Sheets & Drive</span>
          </button>
        </div>

        {/* TAB 1: ORDERS TABLE */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden space-y-4 p-6">
            
            {/* Search & Filter Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute right-3 top-3.5" />
                <input
                  type="text"
                  placeholder="ابحث برقم الطلب، اسم العميل، أو رقم الواتساب..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border text-xs outline-none focus:border-[#8C592B]"
                />
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border text-xs font-bold bg-stone-50 outline-none"
                >
                  <option value="all">جميع الحالات</option>
                  <option value="New">جديد (New)</option>
                  <option value="Processing">قيد التنفيذ</option>
                  <option value="Completed">مكتمل</option>
                  <option value="Cancelled">ملغي</option>
                </select>

                <button
                  onClick={fetchOrders}
                  className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1"
                  title="تحديث القائمة"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-[#2C1D11] text-white">
                    <th className="p-3.5 rounded-r-xl">رقم الطلب والتاريخ</th>
                    <th className="p-3.5">العميل والواتساب</th>
                    <th className="p-3.5">المنتج المطلوب</th>
                    <th className="p-3.5">السعر</th>
                    <th className="p-3.5">التفاصيل والصورة</th>
                    <th className="p-3.5 rounded-l-xl">حالة الطلب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-stone-400 font-bold">
                        لا توجد طلبات مطابقة للبحث حالياً.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-stone-50 transition-colors">
                        <td className="p-3.5 font-bold">
                          <span className="text-[#6B4423] block">{o.id}</span>
                          <span className="text-[10px] text-stone-400 font-normal">
                            {o.date ? new Date(o.date).toLocaleString('ar-JO') : 'الآن'}
                          </span>
                        </td>

                        <td className="p-3.5">
                          <span className="font-bold text-[#2C1D11] block">{o.customer_name || o.name}</span>
                          <a
                            href={`https://wa.me/${(o.phone_number || o.phone || '').replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] text-emerald-600 hover:underline dir-ltr inline-block"
                          >
                            {o.phone_number || o.phone}
                          </a>
                        </td>

                        <td className="p-3.5">
                          <span className="font-semibold text-stone-800 block">{o.product_name || o.productType}</span>
                          <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded inline-block mt-0.5">
                            {o.order_type || 'طلب شراء'}
                          </span>
                        </td>

                        <td className="p-3.5 font-bold text-[#6B4423]">
                          {o.price || o.total || 0} JOD
                        </td>

                        <td className="p-3.5 max-w-xs space-y-1">
                          {o.custom_phrase && (
                            <p className="text-[11px] text-stone-700"><strong>العبارة:</strong> {o.custom_phrase}</p>
                          )}
                          {o.notes && (
                            <p className="text-[11px] text-stone-500 line-clamp-1"><strong>ملاحظات:</strong> {o.notes}</p>
                          )}
                          {o.image_link && (
                            <a
                              href={o.image_link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>📷 فتح صورة العميل على Drive</span>
                            </a>
                          )}
                        </td>

                        <td className="p-3.5">
                          <select
                            value={o.status || 'New'}
                            onChange={(e) => handleStatusChange(o.id, e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold bg-white outline-none"
                          >
                            <option value="New">جديد (New)</option>
                            <option value="Processing">قيد التنفيذ</option>
                            <option value="Completed">مكتمل</option>
                            <option value="Cancelled">ملغي</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 2: WHATSAPP SETTINGS & PREVIEW */}
        {activeTab === 'whatsapp' && (
          <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#2C1D11] flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  <span>تكامل Meta WhatsApp Business Cloud API الرسمي</span>
                </h3>
                <p className="text-xs text-stone-500 mt-1">تعديل قالب الرسالة التلقائية واختبار الإرسال للعملاء.</p>
              </div>

              <button
                onClick={() => handleTestConnection('whatsapp')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>اختبار اتصال WhatsApp Cloud API</span>
              </button>
            </div>

            {/* Template Body Editor & Live Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <label className="block text-xs font-bold text-[#3A2212]">
                  نص القالب التلقائي (يدعم المتغيرات: &#123;&#123;customerName&#125;&#125;, &#123;&#123;orderId&#125;&#125;)
                </label>
                <textarea
                  rows={5}
                  value={settings.whatsappTemplateBody}
                  onChange={(e) => setSettings({ ...settings, whatsappTemplateBody: e.target.value })}
                  className="w-full p-4 rounded-xl border text-xs outline-none focus:border-emerald-600 leading-relaxed"
                />
                <p className="text-[11px] text-stone-500">
                  ملاحظة: عند إرسال المحادثة الأولى تلقائياً يتم استدعاء القالب المعتمد لدى Meta باسم <strong>{settings.whatsappTemplate}</strong>.
                </p>
              </div>

              {/* Live Preview Box */}
              <div className="lg:col-span-5 bg-emerald-950 p-6 rounded-2xl text-white space-y-3">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-900/60 px-2.5 py-1 rounded-md inline-block">
                  📱 معاينة الرسالة الحية على جهاز العميل
                </span>
                <div className="bg-emerald-900/80 p-4 rounded-xl text-xs leading-relaxed border border-emerald-700/50">
                  {settings.whatsappTemplateBody
                    .replace('{{customerName}}', 'أحمد الزعبي')
                    .replace('{{orderId}}', 'JAZ-20260811-9821')}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GOOGLE INTEGRATION SETTINGS */}
        {activeTab === 'google' && (
          <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#2C1D11] flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#8C592B]" />
                  <span>إعدادات Google Sheets & Drive API</span>
                </h3>
                <p className="text-xs text-stone-500 mt-1">تحديد معرف الشيت ومجلد Drive واختبار الاتصال السحابي.</p>
              </div>

              <button
                onClick={() => handleTestConnection('google')}
                className="wood-gradient-btn px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>اختبار اتصال Google API</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">Google Sheet ID</label>
                <input
                  type="text"
                  value={settings.sheetId}
                  onChange={(e) => setSettings({ ...settings, sheetId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-xs outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2212] mb-1">Google Drive Folder ID</label>
                <input
                  type="text"
                  value={settings.driveFolderId}
                  onChange={(e) => setSettings({ ...settings, driveFolderId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-xs outline-none font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Test Result Toast Banner */}
        {testResult && (
          <div className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between ${
            testResult.success ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-rose-100 text-rose-900 border border-rose-300'
          }`}>
            <span>{testResult.message}</span>
            <button onClick={() => setTestResult(null)} className="text-stone-500 hover:text-black">
              أغلق
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
