// ADMIN CONTROL MODULE

// Constant list of the 15 customizable control panel tabs
const ALL_15_TABS = [
  { id: 'products-tab', name: 'المنتجات', icon: 'fa-box' },
  { id: 'categories-tab', name: 'الفئات والأقسام', icon: 'fa-list' },
  { id: 'orders-tab', name: 'الطلبات الواردة', icon: 'fa-receipt' },
  { id: 'google-tab', name: 'إعدادات رفع الصور وربط Google', icon: 'fa-brands fa-google' },
  { id: 'subscriptions-tab', name: 'الاشتراكات', icon: 'fa-users' },
  { id: 'content-tab', name: 'نصوص الصفحات', icon: 'fa-file-pen' },
  { id: 'theme-tab', name: 'مظهر الموقع والألوان', icon: 'fa-palette' },
  { id: 'coupons-tab', name: 'الكوبونات والخصومات', icon: 'fa-tag' },
  { id: 'before-after-tab', name: 'قبل وبعد', icon: 'fa-images' },
  { id: 'social-tab', name: 'التواصل الاجتماعي', icon: 'fa-share-nodes' },
  { id: 'sections-tab', name: 'ترتيب الأقسام', icon: 'fa-layer-group' },
  { id: 'contact-info-tab', name: 'معلومات التواصل', icon: 'fa-address-card' },
  { id: 'stats-tab', name: 'إحصائيات وتقارير', icon: 'fa-chart-bar' },
  { id: 'popup-tab', name: 'النوافذ المنبثقة', icon: 'fa-bullhorn' },
  { id: 'logo-tab', name: 'الشعار والهوية', icon: 'fa-star' }
];

// Login verification
async function handleAdminLogin(event) {
  event.preventDefault();
  
  // Fetch latest cloud state (assistants & settings) before validating passcode
  if (window.db && typeof window.db.syncWithCloud === 'function') {
    try { await window.db.syncWithCloud(); } catch (e) {}
  }

  const password = document.getElementById('admin-pass').value.trim();
  
  // Passcode for main admin
  const SAVED_ADMIN_PASS = localStorage.getItem('jaz_admin_password') || 'jazadmin2026';

  if (password === SAVED_ADMIN_PASS) {
    sessionStorage.setItem('jaz_admin_logged', 'true');
    sessionStorage.setItem('jaz_admin_role', 'admin');
    sessionStorage.removeItem('jaz_assistant_id');
    showToast('تم تسجيل دخول المدير بنجاح / Admin Login Success', 'success');
    document.getElementById('admin-login-form').reset();
    window.location.hash = '#admin';
    applyRolePermissions();
    return;
  }

  // Look up assistant account by passcode
  const assistant = db.getAssistantByPasscode(password);
  if (assistant) {
    if (assistant.status === 'suspended' || assistant.status === 'disabled') {
      showToast('عذراً، هذا الحساب موقوف حالياً. يرجى التواصل مع المدير الرئيسي / Account suspended', 'error');
      return;
    }

    sessionStorage.setItem('jaz_admin_logged', 'true');
    sessionStorage.setItem('jaz_admin_role', 'assistant');
    sessionStorage.setItem('jaz_assistant_id', assistant.id);
    showToast(`تم تسجيل دخول المساعد (${assistant.name}) بنجاح`, 'success');
    document.getElementById('admin-login-form').reset();
    window.location.hash = '#admin';
    applyRolePermissions();
    return;
  }

  showToast('رمز المرور خاطئ! الرجاء المحاولة مرة أخرى / Wrong password token!', 'error');
}

function handleAdminLogout() {
  sessionStorage.removeItem('jaz_admin_logged');
  sessionStorage.removeItem('jaz_admin_role');
  sessionStorage.removeItem('jaz_assistant_id');
  showToast('تم تسجيل الخروج / Logged out', 'success');
  window.location.hash = '#home';
}

// Apply role-based UI restrictions & sidebar tab visibility
function applyRolePermissions() {
  const role = sessionStorage.getItem('jaz_admin_role');
  const isAdmin = role === 'admin';
  
  // Show / Hide Assistants tab button (Admin only)
  const asstBtn = document.getElementById('assistants-tab-btn');
  if (asstBtn) {
    asstBtn.style.display = isAdmin ? 'flex' : 'none';
  }

  if (isAdmin) {
    ALL_15_TABS.forEach(t => {
      const btn = document.getElementById(t.id + '-btn');
      if (btn) btn.style.display = 'flex';
    });
    return;
  }

  // Assistant permissions logic
  const assistantId = sessionStorage.getItem('jaz_assistant_id');
  const assistant = assistantId ? db.getAssistantById(assistantId) : null;
  const allowedTabs = assistant ? (assistant.allowed_tabs || []) : ['orders-tab', 'products-tab'];

  ALL_15_TABS.forEach(t => {
    const btn = document.getElementById(t.id + '-btn');
    if (btn) {
      btn.style.display = allowedTabs.includes(t.id) ? 'flex' : 'none';
    }
  });

  // If assistant is currently on a tab they do NOT have permission for, move to first allowed tab
  const currentTabContent = document.querySelector('.admin-tab-content.active');
  const currentTabId = currentTabContent ? currentTabContent.id : null;

  if (currentTabId && (!allowedTabs.includes(currentTabId) || currentTabId === 'assistants-tab')) {
    const fallbackTab = allowedTabs.length > 0 ? allowedTabs[0] : 'orders-tab';
    switchAdminTab(fallbackTab);
  }
}

// Sidebar panel tabs switching
function switchAdminTab(tabId) {
  const role = sessionStorage.getItem('jaz_admin_role');
  const isAdmin = role === 'admin';

  if (!isAdmin) {
    if (tabId === 'assistants-tab') {
      showToast('عذراً، هذا القسم يقتصر على المدير الرئيسي فقط / Admin Only', 'error');
      return;
    }
    const assistantId = sessionStorage.getItem('jaz_assistant_id');
    const assistant = assistantId ? db.getAssistantById(assistantId) : null;
    const allowedTabs = assistant ? (assistant.allowed_tabs || []) : ['orders-tab', 'products-tab'];
    if (!allowedTabs.includes(tabId)) {
      showToast('عذراً، لا تملك صلاحية الوصول لهذا القسم / Restricted Access', 'error');
      return;
    }
  }

  // Toggle tab buttons active
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.id === tabId + '-btn' || (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(tabId))) {
      btn.classList.add('active');
    }
  });

  // Toggle content displays active
  document.querySelectorAll('.admin-tab-content').forEach(content => {
    content.classList.remove('active');
  });
  const targetContent = document.getElementById(tabId);
  if (targetContent) targetContent.classList.add('active');

  // Trigger tab rendering hooks
  if (tabId === 'products-tab') renderAdminProductsTable();
  if (tabId === 'categories-tab') renderAdminCategoriesTable();
  if (tabId === 'orders-tab') renderAdminOrdersTable();
  if (tabId === 'google-tab') loadGoogleSettingsFields();
  if (tabId === 'subscriptions-tab') renderAdminSubscriptionsTable();
  if (tabId === 'content-tab') loadAdminContentFields();
  if (tabId === 'theme-tab') loadAdminThemeSettings();
  if (tabId === 'coupons-tab') renderAdminCouponsTable();
  if (tabId === 'before-after-tab') renderAdminBeforeAfterTable();
  if (tabId === 'social-tab') loadSocialLinksSettings();
  if (tabId === 'sections-tab') renderSectionsOrderList();
  if (tabId === 'contact-info-tab') loadContactInfoSettings();
  if (tabId === 'stats-tab') renderStatsTab();
  if (tabId === 'popup-tab') loadPopupSettings();
  if (tabId === 'logo-tab') loadLogoSettings();
  if (tabId === 'assistants-tab') renderAdminAssistantsTable();
}

// Make sure dashboard renders properly when route changes
window.renderAdminDashboard = function() {
  applyRolePermissions();
  const role = sessionStorage.getItem('jaz_admin_role');
  if (role === 'assistant') {
    const assistantId = sessionStorage.getItem('jaz_assistant_id');
    const assistant = assistantId ? db.getAssistantById(assistantId) : null;
    const allowedTabs = assistant ? (assistant.allowed_tabs || []) : ['orders-tab'];
    switchAdminTab(allowedTabs[0] || 'orders-tab');
  } else {
    const currentTab = document.querySelector('.admin-tab-content.active')?.id || 'products-tab';
    switchAdminTab(currentTab);
  }
};

// A. PRODUCTS CRUD
function renderAdminProductsTable() {
  const products = db.getProducts();
  const tbody = document.getElementById('admin-products-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  products.forEach(p => {
    const tr = document.createElement('tr');
    
    // Build options string
    let opts = [];
    if (p.customizable) opts.push('تخصيص عبارة');
    if (p.require_image) opts.push('تحميل صورة');
    if (p.best_seller) opts.push('الأكثر مبيعاً');
    const optsStr = opts.join(', ') || 'لا يوجد';

    tr.innerHTML = `
      <td><img src="${p.img_main}" alt="${p.name_en}"></td>
      <td>
        <strong>${p.name_ar}</strong><br>
        <span class="text-muted text-xs">${p.name_en}</span>
      </td>
      <td>${p.category.toUpperCase()}</td>
      <td>${p.price_jod} JOD / $${p.price_usd}</td>
      <td><span class="text-xs">${optsStr}</span></td>
      <td>${p.delivery_ar || p.delivery}</td>
      <td>
        <button class="btn btn-secondary btn-card-icon" onclick="openProductModal('${p.id}')" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="btn btn-outline btn-card-icon" style="color:var(--danger-color); border-color:var(--danger-color);" onclick="deleteAdminProduct('${p.id}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteAdminProduct(id) {
  if (confirm('هل أنت متأكد من حذف هذا المنتج؟ / Delete this product?')) {
    db.deleteProduct(id);
    renderAdminProductsTable();
    showToast('تم حذف المنتج بنجاح', 'success');
  }
}

// Modals CRUD handlers
let activeProductModalId = null;
function openProductModal(productId = null) {
  activeProductModalId = productId;
  const modal = document.getElementById('product-modal');
  const form = document.getElementById('admin-product-form');
  const title = document.getElementById('product-modal-title');
  
  // Set category selects options
  const catSelect = document.getElementById('prod-category');
  const cats = db.getCategories();
  catSelect.innerHTML = '';
  cats.forEach(c => {
    if (c.id === 'all') return;
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.innerText = c.name_ar;
    catSelect.appendChild(opt);
  });

  form.reset();

  if (productId) {
    title.innerText = 'تعديل بيانات المنتج / Edit Product';
    const p = db.getProductById(productId);
    if (p) {
      document.getElementById('edit-product-id').value = p.id;
      document.getElementById('prod-name-ar').value = p.name_ar;
      document.getElementById('prod-name-en').value = p.name_en;
      document.getElementById('prod-price-jod').value = p.price_jod;
      document.getElementById('prod-price-usd').value = p.price_usd;
      document.getElementById('prod-category').value = p.category;
      document.getElementById('prod-delivery').value = p.delivery_ar || p.delivery;
      document.getElementById('prod-img-main').value = p.img_main;
      document.getElementById('prod-img-gallery').value = (p.img_gallery || []).join(', ');
      document.getElementById('prod-desc-ar').value = p.desc_ar;
      document.getElementById('prod-desc-en').value = p.desc_en;
      
      document.getElementById('prod-customizable').checked = !!p.customizable;
      document.getElementById('prod-best-seller').checked = !!p.best_seller;

      // Image Upload Requirements
      const imgReq = p.image_requirement || (p.require_image ? 'required' : 'none');
      const radio = document.querySelector(`input[name="prod_img_req"][value="${imgReq}"]`);
      if (radio) radio.checked = true;
      toggleProductImageReqFields(imgReq);

      document.getElementById('prod-img-label').value = p.image_field_label || '';
      document.getElementById('prod-img-instructions').value = p.image_instructions || '';
      document.getElementById('prod-img-max-size').value = p.image_max_size_mb || '';
      document.getElementById('prod-img-max-files').value = p.image_max_files || 1;
      document.getElementById('prod-img-location').value = p.upload_location || 'product_page';
      document.getElementById('prod-img-example-url').value = p.image_example_url || '';
      document.getElementById('prod-img-allow-camera').checked = p.allow_camera_capture !== false;
      document.getElementById('prod-img-allow-gallery').checked = p.allow_gallery_selection !== false;
      document.getElementById('prod-img-per-qty').checked = !!p.image_per_quantity;
      document.getElementById('prod-img-allow-replace').checked = p.allow_image_replacement !== false;
    }
  } else {
    title.innerText = 'إضافة منتج جديد / Add Product';
    document.getElementById('edit-product-id').value = '';
    const defaultRadio = document.querySelector('input[name="prod_img_req"][value="none"]');
    if (defaultRadio) defaultRadio.checked = true;
    toggleProductImageReqFields('none');
  }

  modal.classList.add('open');
}

function toggleProductImageReqFields(val) {
  const container = document.getElementById('product-img-settings-details');
  if (!container) return;
  if (val === 'none') {
    container.classList.add('hidden');
  } else {
    container.classList.remove('hidden');
  }
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('open');
}

function handleProductFormSubmit(event) {
  event.preventDefault();
  
  const id = document.getElementById('edit-product-id').value;
  const galleryStr = document.getElementById('prod-img-gallery').value.trim();
  const galleryArr = galleryStr ? galleryStr.split(',').map(s => s.trim()) : [];
  const selectedReqRadio = document.querySelector('input[name="prod_img_req"]:checked');
  const imgReq = selectedReqRadio ? selectedReqRadio.value : 'none';

  const product = {
    id: id || undefined,
    name_ar: document.getElementById('prod-name-ar').value.trim(),
    name_en: document.getElementById('prod-name-en').value.trim(),
    price_jod: parseFloat(document.getElementById('prod-price-jod').value),
    price_usd: parseFloat(document.getElementById('prod-price-usd').value),
    category: document.getElementById('prod-category').value,
    delivery: document.getElementById('prod-delivery').value.trim(),
    delivery_ar: document.getElementById('prod-delivery').value.trim(),
    img_main: document.getElementById('prod-img-main').value.trim(),
    img_gallery: galleryArr,
    desc_ar: document.getElementById('prod-desc-ar').value.trim(),
    desc_en: document.getElementById('prod-desc-en').value.trim(),
    customizable: document.getElementById('prod-customizable').checked,
    best_seller: document.getElementById('prod-best-seller').checked,

    // Image Upload Requirements
    image_requirement: imgReq,
    require_image: imgReq === 'required',
    image_field_label: document.getElementById('prod-img-label').value.trim(),
    image_instructions: document.getElementById('prod-img-instructions').value.trim(),
    image_max_size_mb: parseInt(document.getElementById('prod-img-max-size').value) || undefined,
    image_max_files: parseInt(document.getElementById('prod-img-max-files').value) || 1,
    upload_location: document.getElementById('prod-img-location').value,
    image_example_url: document.getElementById('prod-img-example-url').value.trim(),
    allow_camera_capture: document.getElementById('prod-img-allow-camera').checked,
    allow_gallery_selection: document.getElementById('prod-img-allow-gallery').checked,
    image_per_quantity: document.getElementById('prod-img-per-qty').checked,
    allow_image_replacement: document.getElementById('prod-img-allow-replace').checked,
    required_before_add_to_cart: imgReq === 'required',
    required_before_checkout: imgReq === 'required'
  };

  db.saveProduct(product);
  closeProductModal();
  renderAdminProductsTable();
  showToast(id ? 'تم تعديل المنتج بنجاح' : 'تم إضافة المنتج الجديد بنجاح', 'success');
}

// B. CATEGORIES CRUD
function renderAdminCategoriesTable() {
  const cats = db.getCategories();
  const tbody = document.getElementById('admin-categories-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  cats.forEach(c => {
    if (c.id === 'all') return;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.name_ar}</td>
      <td>${c.name_en}</td>
      <td>
        <button class="btn btn-outline btn-card-icon" style="color:var(--danger-color); border-color:var(--danger-color);" onclick="deleteAdminCategory('${c.id}')"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleAddCategory(event) {
  event.preventDefault();
  const ar = document.getElementById('new-cat-ar').value.trim();
  const en = document.getElementById('new-cat-en').value.trim();
  const id = en.toLowerCase().replace(/[^a-z0-9]/g, '-');

  const newCat = { id, name_ar: ar, name_en: en };
  db.addCategory(newCat);
  document.getElementById('admin-category-form').reset();
  renderAdminCategoriesTable();
  showToast('تم إضافة الفئة بنجاح', 'success');
}

function deleteAdminCategory(id) {
  if (confirm('هل أنت متأكد من حذف هذه الفئة؟ / Delete this category?')) {
    db.deleteCategory(id);
    renderAdminCategoriesTable();
    showToast('تم حذف الفئة بنجاح', 'success');
  }
}

// C. ORDERS PANEL
function renderAdminOrdersTable() {
  const orders = db.getOrders();
  const tbody = document.getElementById('admin-orders-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  orders.forEach(o => {
    const tr = document.createElement('tr');
    
    // format date
    const d = new Date(o.date);
    const dateStr = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // formatted status
    let statusClass = 'badge-warning';
    if (o.status === 'Completed') statusClass = 'badge-success';
    if (o.status === 'Cancelled') statusClass = 'badge-danger';
    
    // image upload link
    let imgLinkHtml = '<span class="text-xs text-muted">بدون صورة</span>';
    const orderUploads = db.getOrderUploads(o.id);
    if (o.image_link || orderUploads.length > 0) {
      imgLinkHtml = `<button onclick="openOrderModal('${o.id}')" class="btn btn-sm btn-secondary py-1 px-2 text-xs"><i class="fa-solid fa-camera"></i> صور العميل (${orderUploads.length || 1})</button>`;
    }

    tr.innerHTML = `
      <td>
        <span class="text-xs text-muted">${dateStr}</span><br>
        <span class="badge ${o.order_type.includes('Custom')?'badge-warning':'badge-success'}">${o.order_type}</span>
      </td>
      <td>
        <strong>${o.name}</strong><br>
        <span class="text-xs text-muted">${o.country_code} ${o.phone}</span>
      </td>
      <td>
        <strong>${o.product_name}</strong><br>
        <span class="text-xs text-muted">ID: ${o.product_id} | ${o.category}</span>
      </td>
      <td>
        <strong>${o.price} JOD</strong><br>
        <span class="text-xs text-muted">أصلي: ${o.original_price}</span>
      </td>
      <td>
        <span class="text-xs block">${o.custom_phrase || 'بدون عبارة'}</span>
        ${imgLinkHtml}
        ${o.notes ? `<br><small class="text-muted block max-w-xs" style="white-space:normal">${o.notes}</small>` : ''}
      </td>
      <td>
        <span class="badge ${statusClass}">${o.status}</span>
        ${o.synced ? '<i class="fa-solid fa-cloud-arrow-up text-success ml-1" title="Synced to Sheets"></i>' : ''}
      </td>
      <td>
        <select onchange="updateOrderStatus('${o.id}', this.value)">
          <option value="New" ${o.status==='New'?'selected':''}>جديد (New)</option>
          <option value="Contacting" ${o.status==='Contacting'?'selected':''}>جارِ التواصل (Contacting)</option>
          <option value="In Progress" ${o.status==='In Progress'?'selected':''}>قيد التنفيذ (In Progress)</option>
          <option value="Completed" ${o.status==='Completed'?'selected':''}>مكتمل (Completed)</option>
          <option value="Cancelled" ${o.status==='Cancelled'?'selected':''}>ملغى (Cancelled)</option>
        </select>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updateOrderStatus(orderId, newStatus) {
  db.updateOrderStatus(orderId, newStatus);
  renderAdminOrdersTable();
  showToast('تم تحديث حالة الطلب', 'success');
}

async function syncOrdersToGoogle() {
  const orders = db.getOrders();
  const gSettings = db.getGoogleSettings();
  const sheetsUrl = gSettings.apps_script_url || db.getSettings().sheets_url;
  
  if (!sheetsUrl || !sheetsUrl.includes('/exec')) {
    showToast('الرجاء إدخال رابط Webhook / Apps Script الصحيح الذي ينتهي بـ /exec أولاً!', 'error');
    switchAdminTab('google-tab');
    return;
  }

  showToast('جاري مزامنة الطلبات بالكامل مع Google Sheets...', 'warning');
  
  let successCount = 0;
  for (let o of orders) {
    try {
      await fetch(sheetsUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'createOrder',
          order: o,
          items: [o],
          secret: gSettings.integration_secret_encrypted || ''
        })
      });
      o.synced = true;
      o.google_sync_status = 'synced';
      successCount++;
    } catch (e) {
      console.error('Failed to sync order:', o.id, e);
    }
  }

  localStorage.setItem('jaz_orders', JSON.stringify(orders));
  renderAdminOrdersTable();
  showToast(`تمت المزامنة بنجاح لـ ${successCount} طلبات إلى Google Sheets!`, 'success');
}

// D. SUBSCRIPTIONS PANEL
function renderAdminSubscriptionsTable() {
  const subs = db.getSubscriptions();
  const tbody = document.getElementById('admin-subscriptions-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  subs.forEach((s, index) => {
    const tr = document.createElement('tr');
    const dateStr = new Date(s.date).toLocaleString();
    tr.innerHTML = `
      <td>${dateStr}</td>
      <td><strong>${s.contact}</strong></td>
      <td>${s.source}</td>
      <td>${s.lang.toUpperCase()}</td>
      <td>
        <button class="btn btn-outline btn-card-icon" style="color:var(--danger-color); border-color:var(--danger-color);" onclick="deleteAdminSubscription(${index})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteAdminSubscription(index) {
  if (confirm('حذف هذا المشترك؟ / Remove subscriber?')) {
    db.deleteSubscription(index);
    renderAdminSubscriptionsTable();
    showToast('تم حذف المشترك بنجاح', 'success');
  }
}

// E. PAGE TEXT CONTENT & REVIEWS
function loadAdminContentFields() {
  const c = db.getContent();
  document.getElementById('admin-youtube-urls').value = c.youtube_urls || '';
  document.getElementById('admin-purpose-ar').value = c.purpose_ar;
  document.getElementById('admin-purpose-en').value = c.purpose_en;
  document.getElementById('admin-goal-ar').value = c.goal_ar;
  document.getElementById('admin-goal-en').value = c.goal_en;
  document.getElementById('admin-story-ar').value = c.story_ar;
  document.getElementById('admin-story-en').value = c.story_en;

  renderAdminReviewsTable();
}

function handleSavePageContent(event) {
  event.preventDefault();
  
  const content = {
    youtube_urls: document.getElementById('admin-youtube-urls').value.trim(),
    purpose_ar: document.getElementById('admin-purpose-ar').value.trim(),
    purpose_en: document.getElementById('admin-purpose-en').value.trim(),
    goal_ar: document.getElementById('admin-goal-ar').value.trim(),
    goal_en: document.getElementById('admin-goal-en').value.trim(),
    story_ar: document.getElementById('admin-story-ar').value.trim(),
    story_en: document.getElementById('admin-story-en').value.trim()
  };

  db.saveContent(content);
  showToast('تم حفظ نصوص وتكوينات الصفحات بنجاح', 'success');
  
  // Refresh YouTube video frame in background if player exists
  if (ytPlayer && typeof ytPlayer.loadPlaylist === 'function') {
    const urls = content.youtube_urls.split(',').map(s => s.trim()).filter(s => s.length > 0);
    if (urls.length > 0) {
      const rand = urls[Math.floor(Math.random() * urls.length)];
      ytPlayer.loadVideoById(rand);
    }
  }
}

// Customer Reviews List inside Admin Content
function renderAdminReviewsTable() {
  const reviews = db.getReviews();
  const tbody = document.getElementById('admin-reviews-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  reviews.forEach((r, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.name}</td>
      <td>${r.stars} ⭐</td>
      <td class="text-xs">${r.text_ar}</td>
      <td class="text-xs">${r.text_en}</td>
      <td>
        <button class="btn btn-outline btn-card-icon" style="color:var(--danger-color); border-color:var(--danger-color);" onclick="deleteAdminReview(${idx})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleAddReview(event) {
  event.preventDefault();
  const review = {
    name: document.getElementById('new-rev-name').value.trim(),
    name_en: document.getElementById('new-rev-name').value.trim(),
    stars: parseInt(document.getElementById('new-rev-stars').value),
    text_ar: document.getElementById('new-rev-text-ar').value.trim(),
    text_en: document.getElementById('new-rev-text-en').value.trim()
  };

  db.addReview(review);
  document.getElementById('admin-review-form').reset();
  renderAdminReviewsTable();
  showToast('تم إضافة التقييم بنجاح', 'success');
}

function deleteAdminReview(idx) {
  if (confirm('حذف هذا التقييم؟ / Delete review?')) {
    db.deleteReview(idx);
    renderAdminReviewsTable();
    showToast('تم حذف التقييم بنجاح', 'success');
  }
}

// F. THEME CUSTOMIZATION
function loadAdminThemeSettings() {
  const s = db.getSettings();
  document.getElementById('theme-primary').value = s.primary_color || '#8B5A2B';
  document.getElementById('theme-primary-hex').value = s.primary_color || '#8B5A2B';
  document.getElementById('theme-secondary').value = s.secondary_color || '#D4AF37';
  document.getElementById('theme-secondary-hex').value = s.secondary_color || '#D4AF37';
  document.getElementById('theme-bg').value = s.bg_color || '#FCFBF7';
  document.getElementById('theme-bg-hex').value = s.bg_color || '#FCFBF7';
  document.getElementById('theme-text').value = s.text_color || '#2B1B17';
  document.getElementById('theme-text-hex').value = s.text_color || '#2B1B17';

  document.getElementById('admin-sheets-url').value = s.sheets_url || '';
  document.getElementById('admin-imgbb-key').value = s.imgbb_key || '';
}

// Dynamic preview updating during slide/pick
function updateThemePreview() {
  const primary = document.getElementById('theme-primary').value;
  const secondary = document.getElementById('theme-secondary').value;
  const bg = document.getElementById('theme-bg').value;
  const text = document.getElementById('theme-text').value;

  document.getElementById('theme-primary-hex').value = primary;
  document.getElementById('theme-secondary-hex').value = secondary;
  document.getElementById('theme-bg-hex').value = bg;
  document.getElementById('theme-text-hex').value = text;

  // Apply preview to document styling variables temporarily
  const root = document.documentElement;
  root.style.setProperty('--primary-color', primary);
  root.style.setProperty('--secondary-color', secondary);
  root.style.setProperty('--bg-color', bg);
  root.style.setProperty('--text-main', text);
}

function updateThemePreviewHex(val, target) {
  if (val.length !== 7 || !val.startsWith('#')) return;
  document.getElementById(`theme-${target}`).value = val;
  updateThemePreview();
}

function saveThemeConfiguration() {
  const settings = {
    primary_color: document.getElementById('theme-primary').value,
    secondary_color: document.getElementById('theme-secondary').value,
    bg_color: document.getElementById('theme-bg').value,
    text_color: document.getElementById('theme-text').value,
    sheets_url: document.getElementById('admin-sheets-url').value.trim(),
    imgbb_key: document.getElementById('admin-imgbb-key').value.trim()
  };

  db.saveSettings(settings);
  showToast('تم حفظ إعدادات الهوية البصرية بنجاح', 'success');
}

function resetThemeConfiguration() {
  if (confirm('هل أنت متأكد من إعادة ضبط الألوان الافتراضية؟ / Reset to default colors?')) {
    const defaults = {
      primary_color: '#8B5A2B',
      secondary_color: '#D4AF37',
      bg_color: '#FCFBF7',
      text_color: '#2B1B17',
      sheets_url: document.getElementById('admin-sheets-url').value.trim(),
      imgbb_key: document.getElementById('admin-imgbb-key').value.trim()
    };
    db.saveSettings(defaults);
    loadAdminThemeSettings();
    showToast('تمت إعادة تعيين الألوان الافتراضية بنجاح', 'success');
  }
}
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.deleteAdminProduct = deleteAdminProduct;
window.deleteAdminCategory = deleteAdminCategory;
window.deleteAdminSubscription = deleteAdminSubscription;
window.deleteAdminReview = deleteAdminReview;
window.updateOrderStatus = updateOrderStatus;
window.switchAdminTab = switchAdminTab;
window.updateThemePreview = updateThemePreview;
window.updateThemePreviewHex = updateThemePreviewHex;
window.saveThemeConfiguration = saveThemeConfiguration;
window.resetThemeConfiguration = resetThemeConfiguration;


// ==========================================
// G. COUPONS & DISCOUNTS
// ==========================================
function getCoupons() {
  return JSON.parse(localStorage.getItem('jaz_coupons') || '[]');
}
function saveCoupons(arr) {
  localStorage.setItem('jaz_coupons', JSON.stringify(arr));
}

function openCouponModal() {
  const form = document.getElementById('admin-coupon-form');
  if (form) {
    form.reset();
    const activeCheck = document.getElementById('coupon-active');
    if (activeCheck) activeCheck.checked = true;
    form.scrollIntoView({ behavior: 'smooth' });
    const codeInput = document.getElementById('coupon-code');
    if (codeInput) codeInput.focus();
  }
}

function handleAddCoupon(event) {
  event.preventDefault();
  const code = document.getElementById('coupon-code').value.trim().toUpperCase();
  const type = document.getElementById('coupon-type').value;
  const value = parseFloat(document.getElementById('coupon-value').value);
  const minOrder = parseFloat(document.getElementById('coupon-min-order').value) || 0;
  const expiry = document.getElementById('coupon-expiry').value || null;
  const active = document.getElementById('coupon-active').checked;
  const coupons = getCoupons();
  if (coupons.find(c => c.code === code)) {
    showToast('هذا الكود موجود بالفعل!', 'error'); return;
  }
  coupons.push({ id: Date.now(), code, type, value, minOrder, expiry, active });
  saveCoupons(coupons);
  document.getElementById('admin-coupon-form').reset();
  document.getElementById('coupon-active').checked = true;
  renderAdminCouponsTable();
  showToast('تم حفظ الكوبون بنجاح ✅', 'success');
}

function renderAdminCouponsTable() {
  const tbody = document.getElementById('admin-coupons-table-body');
  const coupons = getCoupons();
  if (!tbody) return;
  if (!coupons.length) { tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">لا توجد كوبونات بعد.</td></tr>'; return; }
  tbody.innerHTML = coupons.map(c => `
    <tr>
      <td><strong style="font-family:monospace;font-size:1.1em">${c.code}</strong></td>
      <td>${c.type === 'percent' ? 'نسبة %' : 'مبلغ ثابت'}</td>
      <td>${c.value}${c.type === 'percent' ? '%' : ' JOD'}</td>
      <td>${c.minOrder > 0 ? c.minOrder + ' JOD' : 'بدون حد'}</td>
      <td>${c.expiry || 'غير محدد'}</td>
      <td><span class="badge ${c.active ? 'badge-success' : 'badge-error'}">${c.active ? 'نشط' : 'معطل'}</span></td>
      <td><button class="btn btn-sm btn-outline" style="color:var(--danger-color)" onclick="deleteCoupon(${c.id})"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join('');
}

function deleteCoupon(id) {
  if (!confirm('حذف هذا الكوبون؟')) return;
  saveCoupons(getCoupons().filter(c => c.id !== id));
  renderAdminCouponsTable();
  showToast('تم حذف الكوبون', 'success');
}

// Expose coupon validator globally (used by order form)
window.validateCoupon = function(code, totalPrice) {
  const coupons = getCoupons();
  const coupon = coupons.find(c => c.code === code.toUpperCase() && c.active);
  if (!coupon) return { valid: false, msg: 'كود الخصم غير صحيح أو منتهي' };
  if (coupon.expiry && new Date(coupon.expiry) < new Date()) return { valid: false, msg: 'انتهت صلاحية الكوبون' };
  if (coupon.minOrder > 0 && totalPrice < coupon.minOrder) return { valid: false, msg: `الحد الأدنى للطلب ${coupon.minOrder} JOD` };
  const discount = coupon.type === 'percent' ? (totalPrice * coupon.value / 100) : coupon.value;
  return { valid: true, discount: Math.min(discount, totalPrice), code: coupon.code };
};
window.deleteCoupon = deleteCoupon;


// ==========================================
// H. BEFORE & AFTER IMAGES
// ==========================================
function getBeforeAfterItems() {
  return JSON.parse(localStorage.getItem('jaz_before_after') || '[]');
}
function saveBeforeAfterItems(arr) {
  localStorage.setItem('jaz_before_after', JSON.stringify(arr));
}

function handleSaveBeforeAfter(event) {
  event.preventDefault();
  const items = getBeforeAfterItems();
  items.push({
    id: Date.now(),
    before: { url: document.getElementById('ba-before-url').value.trim(), label: { ar: document.getElementById('ba-before-label-ar').value.trim() } },
    after: { url: document.getElementById('ba-after-url').value.trim(), label: { ar: document.getElementById('ba-after-label-ar').value.trim() } },
    title: { ar: document.getElementById('ba-title-ar').value.trim(), en: document.getElementById('ba-title-en').value.trim() },
    desc: { ar: document.getElementById('ba-desc-ar').value.trim() }
  });
  saveBeforeAfterItems(items);
  document.getElementById('admin-ba-form').reset();
  renderAdminBeforeAfterTable();
  showToast('تم حفظ القصة بنجاح ✅', 'success');
}

function handleAddBeforeAfter() {
  document.getElementById('admin-ba-form').reset();
  document.getElementById('ba-before-url').focus();
}

function renderAdminBeforeAfterTable() {
  const tbody = document.getElementById('admin-ba-table-body');
  const items = getBeforeAfterItems();
  if (!tbody) return;
  if (!items.length) { tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">لا توجد صور بعد.</td></tr>'; return; }
  tbody.innerHTML = items.map(item => `
    <tr>
      <td><img src="${item.before.url}" style="width:60px;height:45px;object-fit:cover;border-radius:6px" onerror="this.style.display='none'"></td>
      <td><img src="${item.after.url}" style="width:60px;height:45px;object-fit:cover;border-radius:6px" onerror="this.style.display='none'"></td>
      <td>${item.title.ar}</td>
      <td><button class="btn btn-sm btn-outline" style="color:var(--danger-color)" onclick="deleteBeforeAfterItem(${item.id})"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join('');
}

function deleteBeforeAfterItem(id) {
  if (!confirm('حذف هذه المجموعة؟')) return;
  saveBeforeAfterItems(getBeforeAfterItems().filter(i => i.id !== id));
  renderAdminBeforeAfterTable();
  showToast('تم الحذف', 'success');
}
window.deleteBeforeAfterItem = deleteBeforeAfterItem;
window.handleAddBeforeAfter = handleAddBeforeAfter;
window.handleSaveBeforeAfter = handleSaveBeforeAfter;


// ==========================================
// I. SOCIAL MEDIA LINKS
// ==========================================
function loadSocialLinksSettings() {
  const s = JSON.parse(localStorage.getItem('jaz_social_links') || '{}');
  ['whatsapp','instagram','tiktok','youtube','facebook'].forEach(k => {
    const el = document.getElementById('social-' + k);
    if (el) el.value = s[k] || '';
  });
}

function handleSaveSocialLinks(event) {
  event.preventDefault();
  const social = {};
  ['whatsapp','instagram','tiktok','youtube','facebook'].forEach(k => {
    const el = document.getElementById('social-' + k);
    if (el) social[k] = el.value.trim();
  });
  localStorage.setItem('jaz_social_links', JSON.stringify(social));
  applySocialLinks(social);
  showToast('تم حفظ روابط التواصل ✅', 'success');
}

function applySocialLinks(social) {
  // Update all WhatsApp links on page
  if (social.whatsapp) {
    document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
      a.href = `https://wa.me/${social.whatsapp}`;
    });
  }
}
window.handleSaveSocialLinks = handleSaveSocialLinks;


// ==========================================
// J. SECTIONS ORDER
// ==========================================
const DEFAULT_SECTIONS = [
  { id: 'hero-section', label: 'القسم الرئيسي (Hero)' },
  { id: 'features-section', label: 'مميزاتنا' },
  { id: 'workshop-section', label: 'شاهد ورشتنا (فيديو)' },
  { id: 'products-preview-section', label: 'أحدث منتجاتنا' },
  { id: 'process-section', label: 'كيف نعمل؟' },
  { id: 'reviews-section', label: 'آراء العملاء' },
  { id: 'whatsapp-cta-section', label: 'تواصل عبر الواتساب' },
];

function getSectionsOrder() {
  return JSON.parse(localStorage.getItem('jaz_sections_order') || JSON.stringify(DEFAULT_SECTIONS));
}

function renderSectionsOrderList() {
  const container = document.getElementById('sections-order-list');
  if (!container) return;
  const sections = getSectionsOrder();
  container.innerHTML = sections.map((sec, idx) => `
    <div class="section-order-item" data-id="${sec.id}">
      <div class="section-order-handle"><i class="fa-solid fa-grip-lines"></i></div>
      <span>${sec.label}</span>
      <div class="section-order-actions">
        ${idx > 0 ? `<button onclick="moveSectionUp(${idx})" class="btn btn-sm btn-outline"><i class="fa-solid fa-arrow-up"></i></button>` : '<span style="width:32px"></span>'}
        ${idx < sections.length - 1 ? `<button onclick="moveSectionDown(${idx})" class="btn btn-sm btn-outline"><i class="fa-solid fa-arrow-down"></i></button>` : '<span style="width:32px"></span>'}
      </div>
    </div>`).join('');
}

function moveSectionUp(idx) {
  const sections = getSectionsOrder();
  if (idx === 0) return;
  [sections[idx], sections[idx-1]] = [sections[idx-1], sections[idx]];
  localStorage.setItem('jaz_sections_order', JSON.stringify(sections));
  renderSectionsOrderList();
}

function moveSectionDown(idx) {
  const sections = getSectionsOrder();
  if (idx === sections.length - 1) return;
  [sections[idx], sections[idx+1]] = [sections[idx+1], sections[idx]];
  localStorage.setItem('jaz_sections_order', JSON.stringify(sections));
  renderSectionsOrderList();
}

function saveSectionsOrder() {
  showToast('تم حفظ ترتيب الأقسام ✅', 'success');
}
window.moveSectionUp = moveSectionUp;
window.moveSectionDown = moveSectionDown;
window.saveSectionsOrder = saveSectionsOrder;


// ==========================================
// K. CONTACT INFO
// ==========================================
function loadContactInfoSettings() {
  const info = JSON.parse(localStorage.getItem('jaz_contact_info') || '{}');
  const fields = ['phone','email','address-ar','address-en','hours'];
  fields.forEach(f => {
    const el = document.getElementById('contact-' + f);
    if (el) el.value = info[f.replace('-','')] || info[f] || '';
  });
}

function handleSaveContactInfo(event) {
  event.preventDefault();
  const info = {
    phone: document.getElementById('contact-phone').value.trim(),
    email: document.getElementById('contact-email').value.trim(),
    addressar: document.getElementById('contact-address-ar').value.trim(),
    addressen: document.getElementById('contact-address-en').value.trim(),
    hours: document.getElementById('contact-hours').value.trim()
  };
  localStorage.setItem('jaz_contact_info', JSON.stringify(info));
  applyContactInfo(info);
  showToast('تم حفظ معلومات التواصل ✅', 'success');
}

function applyContactInfo(info) {
  const phoneEls = document.querySelectorAll('.contact-phone-display');
  const emailEls = document.querySelectorAll('.contact-email-display');
  const addrEls = document.querySelectorAll('.contact-address-display');
  phoneEls.forEach(el => el.textContent = info.phone || el.textContent);
  emailEls.forEach(el => el.textContent = info.email || el.textContent);
  addrEls.forEach(el => el.textContent = (document.documentElement.lang === 'en' ? info.addressen : info.addressar) || el.textContent);
}
window.handleSaveContactInfo = handleSaveContactInfo;


// ==========================================
// L. STATISTICS
// ==========================================
function renderStatsTab() {
  const orders = db.getOrders();
  const subs = db.getSubscriptions ? db.getSubscriptions() : JSON.parse(localStorage.getItem('jaz_subscriptions') || '[]');
  const products = db.getProducts();
  const completed = orders.filter(o => o.status === 'completed' || o.status === 'delivered');
  const pending = orders.filter(o => !['completed','delivered','cancelled'].includes(o.status));
  const revenue = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + (parseFloat(o.price) || 0), 0);

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('stat-total-orders', orders.length);
  set('stat-completed-orders', completed.length);
  set('stat-total-subs', subs.length);
  set('stat-total-products', products.length);
  set('stat-total-revenue', revenue.toFixed(2) + ' JOD');
  set('stat-pending-orders', pending.length);

  const tbody = document.getElementById('stats-recent-orders-body');
  if (tbody) {
    const recent = [...orders].reverse().slice(0, 5);
    tbody.innerHTML = recent.length ? recent.map(o => `
      <tr>
        <td>${o.date ? new Date(o.date).toLocaleDateString('ar-EG') : '-'}</td>
        <td>${o.name || o.customer || '-'}</td>
        <td>${o.product_name || o.productName || '-'}</td>
        <td>${o.price || 0} JOD</td>
        <td><span class="badge badge-${o.status === 'completed' ? 'success' : o.status === 'cancelled' ? 'error' : 'warning'}">${o.status || 'جديد'}</span></td>
      </tr>`).join('') : '<tr><td colspan="5" class="text-center text-muted">لا توجد طلبات بعد.</td></tr>';
  }
}


// ==========================================
// M. POPUPS
// ==========================================
function loadPopupSettings() {
  const p = JSON.parse(localStorage.getItem('jaz_popup_settings') || '{}');
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
  document.getElementById('popup-enabled').checked = !!p.enabled;
  set('popup-title-ar', p.titleAr);
  set('popup-title-en', p.titleEn);
  set('popup-body-ar', p.bodyAr);
  set('popup-body-en', p.bodyEn);
  set('popup-btn-ar', p.btnAr);
  set('popup-btn-link', p.btnLink);
  document.getElementById('popup-delay').value = p.delay !== undefined ? p.delay : 3;
}

function handleSavePopup(event) {
  event.preventDefault();
  const p = {
    enabled: document.getElementById('popup-enabled').checked,
    titleAr: document.getElementById('popup-title-ar').value.trim(),
    titleEn: document.getElementById('popup-title-en').value.trim(),
    bodyAr: document.getElementById('popup-body-ar').value.trim(),
    bodyEn: document.getElementById('popup-body-en').value.trim(),
    btnAr: document.getElementById('popup-btn-ar').value.trim(),
    btnLink: document.getElementById('popup-btn-link').value.trim(),
    delay: parseInt(document.getElementById('popup-delay').value) || 3
  };
  localStorage.setItem('jaz_popup_settings', JSON.stringify(p));
  showToast('تم حفظ إعدادات النافذة المنبثقة ✅', 'success');
}
window.handleSavePopup = handleSavePopup;

// Show popup on page load (if enabled)
function initPopup() {
  const p = JSON.parse(localStorage.getItem('jaz_popup_settings') || '{}');
  if (!p.enabled || !p.titleAr) return;
  const lang = document.documentElement.lang || 'ar';
  const title = lang === 'en' ? (p.titleEn || p.titleAr) : p.titleAr;
  const body = lang === 'en' ? (p.bodyEn || p.bodyAr) : p.bodyAr;
  const btn = p.btnAr || 'إغلاق';
  const delay = (p.delay || 3) * 1000;

  setTimeout(() => {
    // Don't show if already dismissed this session
    if (sessionStorage.getItem('jaz_popup_dismissed')) return;
    const overlay = document.createElement('div');
    overlay.id = 'jaz-popup-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:9999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)';
    overlay.innerHTML = `
      <div style="background:var(--card-bg);border-radius:16px;padding:2rem;max-width:420px;width:90%;text-align:center;box-shadow:var(--shadow-lg);animation:slideUp 0.4s ease">
        <div style="font-size:2.5rem;margin-bottom:1rem">🎉</div>
        <h2 style="margin-bottom:1rem;color:var(--primary-color)">${title}</h2>
        <p style="margin-bottom:1.5rem;color:var(--text-muted)">${body}</p>
        <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap">
          ${p.btnLink ? `<a href="${p.btnLink}" onclick="document.getElementById('jaz-popup-overlay').remove()" class="btn btn-primary">${btn}</a>` : ''}
          <button onclick="sessionStorage.setItem('jaz_popup_dismissed','1');this.closest('#jaz-popup-overlay').remove()" class="btn btn-outline">إغلاق</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) { sessionStorage.setItem('jaz_popup_dismissed','1'); overlay.remove(); } });
  }, delay);
}


// ==========================================
// N. LOGO & BRAND IDENTITY
// ==========================================
function loadLogoSettings() {
  const s = JSON.parse(localStorage.getItem('jaz_logo_settings') || '{}');
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
  set('logo-brand-name', s.brandName);
  set('logo-image-url', s.logoUrl);
  set('logo-meta-desc', s.metaDesc);
  set('logo-footer-ar', s.footerAr);
  // Also load current password field if set
}

function handleSaveLogoSettings(event) {
  event.preventDefault();
  const s = {
    brandName: document.getElementById('logo-brand-name').value.trim(),
    logoUrl: document.getElementById('logo-image-url').value.trim(),
    metaDesc: document.getElementById('logo-meta-desc').value.trim(),
    footerAr: document.getElementById('logo-footer-ar').value.trim()
  };
  localStorage.setItem('jaz_logo_settings', JSON.stringify(s));
  applyLogoSettings(s);
  showToast('تم حفظ إعدادات الشعار ✅', 'success');
}

function applyLogoSettings(s) {
  if (s.brandName) {
    document.querySelectorAll('.brand-name').forEach(el => el.textContent = s.brandName);
    document.title = s.brandName;
  }
  if (s.metaDesc) {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = s.metaDesc;
  }
  if (s.logoUrl) {
    document.querySelectorAll('.logo-img').forEach(img => { img.src = s.logoUrl; img.style.display = 'block'; });
    document.querySelectorAll('.logo-text').forEach(el => el.style.display = 'none');
  } else {
    document.querySelectorAll('.logo-text').forEach(el => el.style.display = '');
  }
}
window.handleSaveLogoSettings = handleSaveLogoSettings;


// ==========================================
// PASSWORD CHANGE
// ==========================================
function handleChangeAdminPassword(event) {
  event.preventDefault();
  const role = sessionStorage.getItem('jaz_admin_role');
  if (role !== 'admin') {
    showToast('عذراً، المدير فقط يمكنه تغيير كلمة المرور / Admin Only', 'error');
    return;
  }

  const storedPass = localStorage.getItem('jaz_admin_password') || 'jazadmin2026';
  const current = document.getElementById('current-password').value;
  const newPass = document.getElementById('new-password').value;
  const confirm = document.getElementById('confirm-password').value;
  const errEl = document.getElementById('err-confirm-password');

  if (current !== storedPass) {
    showToast('كلمة المرور الحالية غير صحيحة!', 'error'); return;
  }
  if (newPass.length < 6) {
    showToast('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل', 'error'); return;
  }
  if (newPass !== confirm) {
    if (errEl) errEl.textContent = 'كلمتا المرور غير متطابقتين';
    return;
  }
  if (errEl) errEl.textContent = '';
  localStorage.setItem('jaz_admin_password', newPass);
  document.getElementById('admin-password-form').reset();
  showToast('تم تغيير كلمة مرور المدير بنجاح ✅', 'success');
}
window.handleChangeAdminPassword = handleChangeAdminPassword;


// ==========================================
// INIT ALL NEW FEATURES ON LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved social links
  const social = JSON.parse(localStorage.getItem('jaz_social_links') || '{}');
  if (social.whatsapp) applySocialLinks(social);

  // Apply saved logo settings
  const logo = JSON.parse(localStorage.getItem('jaz_logo_settings') || '{}');
  if (logo.brandName || logo.logoUrl) applyLogoSettings(logo);

  // Apply saved contact info
  const contactInfo = JSON.parse(localStorage.getItem('jaz_contact_info') || '{}');
  if (contactInfo.phone || contactInfo.email) applyContactInfo(contactInfo);

  // Show popup if configured
  initPopup();

  // Use dynamic password if changed
  const savedPass = localStorage.getItem('jaz_admin_password');
  if (savedPass) {
    // Override the login check dynamically
    window.__adminPass = savedPass;
  }
});

// ==========================================
// GOOGLE INTEGRATION & IMAGE UPLOADS CONTROLLER
// ==========================================

function loadGoogleSettingsFields() {
  const g = db.getGoogleSettings();
  
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val !== undefined ? val : ''; };
  const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };

  setChk('gset-enabled', g.google_integration_enabled);
  setVal('gset-apps-script-url', g.apps_script_url);
  setVal('gset-sheet-id', g.google_sheet_id);
  setVal('gset-sheet-name', g.google_sheet_name || 'Orders');
  setVal('gset-drive-folder-id', g.google_drive_folder_id);

  setVal('gset-max-size', g.default_max_image_size_mb || 10);
  setVal('gset-max-count', g.default_max_image_count || 1);
  setVal('gset-warning-pct', g.storage_warning_percentage || 80);

  setVal('gset-retention-days', g.image_retention_days || 365);
  setVal('gset-abandoned-hours', g.abandoned_upload_retention_hours || 24);

  setChk('gset-delete-with-order', g.delete_image_with_order);
  setChk('gset-delete-abandoned', g.delete_abandoned_uploads);
  setChk('gset-create-thumb', g.create_thumbnail);

  // Connection Status UI
  updateGoogleConnectionStatusUI(g);

  // Storage Meter UI
  renderStorageMeterCard();

  // Error Logs Table
  renderGoogleErrorLogsTable();
}

function updateGoogleConnectionStatusUI(g) {
  const badge = document.getElementById('google-connection-badge');
  const statusText = document.getElementById('google-status-text');
  const lastTest = document.getElementById('google-last-test-time');
  const responseTime = document.getElementById('google-response-time');
  const lastError = document.getElementById('google-last-error');

  const status = g.last_connection_status || 'disconnected';
  const statusMap = {
    connected: { label: 'متصل', class: 'badge-success', color: 'text-success' },
    disconnected: { label: 'غير متصل', class: 'badge-error', color: 'text-danger' },
    incomplete: { label: 'إعدادات غير مكتملة', class: 'badge-warning', color: 'text-warning' },
    invalid_secret: { label: 'رمز التكامل غير صحيح', class: 'badge-error', color: 'text-danger' },
    folder_not_found: { label: 'المجلد غير موجود', class: 'badge-error', color: 'text-danger' },
    no_write_permission: { label: 'لا توجد صلاحية كتابة', class: 'badge-error', color: 'text-danger' },
    sheet_not_found: { label: 'الجدول غير موجود', class: 'badge-error', color: 'text-danger' },
    storage_full: { label: 'المساحة ممتلئة', class: 'badge-error', color: 'text-danger' }
  };

  const current = statusMap[status] || { label: status, class: 'badge-warning', color: 'text-warning' };

  if (badge) {
    badge.className = `badge ${current.class}`;
    badge.innerText = current.label;
  }
  if (statusText) {
    statusText.className = `${current.color} font-bold`;
    statusText.innerText = current.label;
  }
  if (lastTest) {
    lastTest.innerText = g.last_connection_test_at ? new Date(g.last_connection_test_at).toLocaleString() : 'لم يتم الاختيار بعد';
  }
  if (responseTime) {
    responseTime.innerText = (g.response_time || 0) + ' ms';
  }
  if (lastError) {
    lastError.innerText = g.last_connection_message || 'لا يوجد';
  }
}

function toggleReplaceSecretInput() {
  const box = document.getElementById('secret-replacement-box');
  if (box) box.classList.toggle('hidden');
}

function handleSaveGoogleSettings(event) {
  event.preventDefault();
  
  const appsScriptUrl = document.getElementById('gset-apps-script-url').value.trim();
  if (appsScriptUrl && (!appsScriptUrl.startsWith('https://') || !appsScriptUrl.includes('/exec'))) {
    showToast('خطأ: يجب أن يبدأ رابط Apps Script بـ https:// وينتهي بـ /exec', 'error');
    return;
  }

  let secret = undefined;
  const newSecret = document.getElementById('gset-secret-new').value.trim();
  if (newSecret) {
    secret = newSecret;
  }

  const typeCbs = document.querySelectorAll('.gset-type-cb:checked');
  const allowedTypes = Array.from(typeCbs).map(cb => cb.value);

  const updatedSettings = {
    google_integration_enabled: document.getElementById('gset-enabled').checked,
    apps_script_url: appsScriptUrl,
    google_sheet_id: document.getElementById('gset-sheet-id').value.trim(),
    google_sheet_name: document.getElementById('gset-sheet-name').value.trim() || 'Orders',
    google_drive_folder_id: document.getElementById('gset-drive-folder-id').value.trim(),
    default_max_image_size_mb: parseInt(document.getElementById('gset-max-size').value) || 10,
    default_max_image_count: parseInt(document.getElementById('gset-max-count').value) || 1,
    storage_warning_percentage: parseInt(document.getElementById('gset-warning-pct').value) || 80,
    allowed_image_types: allowedTypes,
    create_thumbnail: document.getElementById('gset-create-thumb').checked,
    image_retention_days: parseInt(document.getElementById('gset-retention-days').value) || 365,
    abandoned_upload_retention_hours: parseInt(document.getElementById('gset-abandoned-hours').value) || 24,
    delete_image_with_order: document.getElementById('gset-delete-with-order').checked,
    delete_abandoned_uploads: document.getElementById('gset-delete-abandoned').checked
  };

  if (secret !== undefined) {
    updatedSettings.integration_secret_encrypted = secret;
  }

  db.saveGoogleSettings(updatedSettings);

  const box = document.getElementById('secret-replacement-box');
  if (box) box.classList.add('hidden');
  document.getElementById('gset-secret-new').value = '';

  showToast('تم حفظ إعدادات رفع الصور وربط Google بنجاح ✅', 'success');
}

async function runGoogleConnectionTest() {
  const g = db.getGoogleSettings();
  const appsScriptUrl = document.getElementById('gset-apps-script-url').value.trim() || g.apps_script_url;
  
  if (!appsScriptUrl || !appsScriptUrl.includes('/exec')) {
    showToast('الرجاء إدخال رابط Apps Script Web App الصحيح الذي ينتهي بـ /exec أولاً!', 'error');
    return;
  }

  showToast('جاري اختبار الاتصال مع Google Drive وGoogle Sheets...', 'warning');

  try {
    const res = await fetch('/api/google-proxy?action=testConnection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appsScriptUrl: appsScriptUrl,
        folderId: document.getElementById('gset-drive-folder-id').value.trim() || g.google_drive_folder_id,
        sheetId: document.getElementById('gset-sheet-id').value.trim() || g.google_sheet_id,
        sheetName: document.getElementById('gset-sheet-name').value.trim() || g.google_sheet_name,
        secret: document.getElementById('gset-secret-new').value.trim() || g.integration_secret_encrypted
      })
    });

    const data = await res.json();
    const isSuccess = data.success !== false;

    const updated = db.saveGoogleSettings({
      last_connection_status: isSuccess ? 'connected' : (data.errorCode || 'disconnected'),
      last_connection_message: data.message || (isSuccess ? 'تم الاتصال بنجاح' : 'فشل الاتصال'),
      last_connection_test_at: new Date().toISOString(),
      response_time: data.responseTime || 0
    });

    updateGoogleConnectionStatusUI(updated);

    if (isSuccess) {
      showToast(`تم الاتصال بنجاح! ⚡ (${data.responseTime || 0} ms)`, 'success');
    } else {
      showToast(`فشل الاختبار: ${data.message || 'خطأ غير معروف'}`, 'error');
      db.logGoogleError({
        operation: 'connection-test',
        errorCode: data.errorCode || 'FAILED',
        message: data.message || 'Connection test failed'
      });
      renderGoogleErrorLogsTable();
    }
  } catch (err) {
    const updated = db.saveGoogleSettings({
      last_connection_status: 'disconnected',
      last_connection_message: err.toString(),
      last_connection_test_at: new Date().toISOString()
    });
    updateGoogleConnectionStatusUI(updated);
    showToast('تعذر الوصول إلى خادم التكامل. الموقع يعمل بالوضع المحلي.', 'error');
  }
}

function resetGoogleConnectionStatus() {
  if (confirm('هل أنت متأكد من إعادة ضبط حالة الاتصال الحالية؟ (لن يتم حذف بيانات الربط)')) {
    const updated = db.resetGoogleConnectionStatus();
    updateGoogleConnectionStatusUI(updated);
    showToast('تم إعادة ضبط حالة الاتصال', 'success');
  }
}

// Test WhatsApp Integration from Admin Panel
async function testWhatsAppIntegration() {
  const phoneEl = document.getElementById('social-whatsapp');
  if (!phoneEl) { showToast('حقل رقم الواتساب غير موجود في الواجهة', 'error'); return; }
  const to = phoneEl.value.trim();
  if (!to) { showToast('يرجى إدخال رقم واتساب صالح للاختبار', 'error'); return; }

  showToast('جارٍ إرسال رسالة اختبار واتساب...', 'warning');
  try {
    const res = await fetch('/api/test-whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: to, message: 'رسالة اختبار من لوحة تحكم Jazwooden — إذا وصلت، تكون إعدادات WhatsApp صحيحة.' })
    });
    const data = await res.json();
    if (data.success) {
      showToast('تم إرسال رسالة الاختبار بنجاح ✅', 'success');
    } else {
      showToast('فشل إرسال رسالة الاختبار: ' + (data.message || data.error || 'خطأ غير معروف'), 'error');
      db.logGoogleError({ operation: 'whatsapp-test', errorCode: data.error || 'WA_TEST_FAILED', error_message: JSON.stringify(data) });
      renderGoogleErrorLogsTable();
    }
  } catch (err) {
    showToast('خطأ أثناء إرسال الاختبار: ' + String(err), 'error');
    db.logGoogleError({ operation: 'whatsapp-test', errorCode: 'NETWORK_ERROR', error_message: String(err) });
    renderGoogleErrorLogsTable();
  }
}

function renderStorageMeterCard() {
  const metrics = db.getStorageMetrics();
  const g = db.getGoogleSettings();
  const warningThreshold = g.storage_warning_percentage || 80;

  const usedMB = (metrics.totalBytesUsed / (1024 * 1024)).toFixed(1);
  const avgMB = (metrics.averageSizeBytes / (1024 * 1024)).toFixed(2);
  const oldestStr = metrics.oldestImageDate ? new Date(metrics.oldestImageDate).toLocaleDateString() : 'لا يوجد';

  const estimatedQuotaMB = 15000;
  const pct = Math.min(100, Math.round(((metrics.totalBytesUsed / (1024 * 1024)) / estimatedQuotaMB) * 100));

  const uGb = document.getElementById('storage-used-gb');
  const uPct = document.getElementById('storage-percentage-text');
  const uCnt = document.getElementById('storage-count');
  const uAvg = document.getElementById('storage-avg-size');
  const uOld = document.getElementById('storage-oldest-date');

  if (uGb) uGb.innerText = `${usedMB} MB`;
  if (uPct) uPct.innerText = `${pct}%`;
  if (uCnt) uCnt.innerText = metrics.storedImagesCount;
  if (uAvg) uAvg.innerText = `${avgMB} MB`;
  if (uOld) uOld.innerText = oldestStr;

  const fill = document.getElementById('storage-progress-fill');
  if (fill) {
    fill.style.width = `${pct}%`;
    fill.className = 'storage-fill';
    if (pct >= warningThreshold) fill.classList.add('bg-warning');
    if (pct >= 90) fill.classList.add('bg-danger');
  }
}

function renderGoogleErrorLogsTable() {
  const tbody = document.getElementById('google-error-logs-body');
  if (!tbody) return;
  const logs = db.getGoogleErrorLogs();

  if (!logs.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">لا توجد أخطاء مسجلة.</td></tr>';
    return;
  }

  tbody.innerHTML = logs.slice(0, 20).map(l => `
    <tr>
      <td><span class="text-xs text-muted">${new Date(l.created_at).toLocaleString()}</span></td>
      <td><span class="badge badge-warning">${l.operation}</span></td>
      <td>${l.order_id || '-'}</td>
      <td><strong class="text-danger">${l.error_code}</strong></td>
      <td class="text-xs max-w-xs" style="white-space:normal">${l.error_message}</td>
      <td>${l.response_time || 0} ms</td>
    </tr>
  `).join('');
}

function openOrderModal(orderId) {
  const orders = db.getOrders();
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  const modal = document.getElementById('order-detail-modal');
  const body = document.getElementById('order-modal-body');
  const uploads = db.getOrderUploads(orderId);

  let uploadsHtml = '<p class="text-muted text-sm py-2">لا توجد صور مرفوعة بهذا الطلب.</p>';
  if (uploads.length > 0 || order.image_link) {
    const list = uploads.length > 0 ? uploads : [{
      stored_file_name: 'Customer Upload File',
      file_url: order.image_link,
      uploaded_at: order.date,
      upload_status: 'uploaded',
      google_sync_status: order.synced ? 'synced' : 'pending'
    }];

    uploadsHtml = list.map(u => `
      <div class="card p-3 my-2 border">
        <div class="flex items-center gap-3">
          <img src="${u.file_url || u.thumbnail_url}" style="width:70px; height:70px; object-fit:cover; border-radius:6px; border:1px solid #ccc;">
          <div class="flex-1">
            <strong>${u.stored_file_name || u.original_file_name || 'Customer Upload'}</strong>
            <div class="text-xs text-muted mt-1">
              حجم الملف: ${( (u.file_size || 0)/(1024*1024) ).toFixed(2)} MB | النوع: ${u.mime_type || 'image/jpeg'}
            </div>
            <div class="text-xs text-muted">تاريخ الرفع: ${new Date(u.uploaded_at || Date.now()).toLocaleString()}</div>
            <div class="mt-1">
              <span class="badge badge-success">${u.upload_status || 'uploaded'}</span>
              <span class="badge ${u.google_sync_status==='synced'?'badge-success':'badge-warning'}">Sheets: ${u.google_sync_status || 'pending'}</span>
            </div>
          </div>
        </div>
        <div class="flex gap-2 mt-3 pt-2 border-top">
          <a href="${u.file_url}" target="_blank" class="btn btn-sm btn-outline"><i class="fa-solid fa-arrow-up-right-from-square"></i> عرض/تنزيل الصورة</a>
          <button class="btn btn-sm btn-outline text-danger" onclick="deleteOrderCustomerUpload('${u.upload_uuid || u.id}', '${orderId}')"><i class="fa-solid fa-trash"></i> حذف الصورة</button>
        </div>
      </div>
    `).join('');
  }

  body.innerHTML = `
    <div class="order-inspector-header mb-3 pb-2 border-bottom">
      <strong>رقم الطلب: ${order.id}</strong><br>
      <span>العميل: ${order.name} (${order.country_code || ''} ${order.phone})</span><br>
      <span class="text-xs text-muted">التاريخ: ${new Date(order.date).toLocaleString()}</span>
    </div>
    <h4>الصور المرفوعة مع الطلب:</h4>
    ${uploadsHtml}
  `;

  modal.classList.add('open');
}

function closeOrderModal() {
  const modal = document.getElementById('order-detail-modal');
  if (modal) modal.classList.remove('open');
}

function deleteOrderCustomerUpload(uploadUuid, orderId) {
  const role = sessionStorage.getItem('jaz_admin_role');
  if (role !== 'admin') {
    showToast('عذراً، تقتصر صلاحية حذف الصور على المشرف الرئيسي فقط / Admin Only', 'error');
    return;
  }

  const reason = prompt('يرجى كتابة سبب حذف الصورة للتسجيل في سجل التدقيق:');
  if (reason === null) return;

  db.deleteOrderUpload(uploadUuid, reason || 'Deleted by admin', 'admin');
  closeOrderModal();
  renderAdminOrdersTable();
  showToast('تم حذف الصورة وتسجيل العملية في سجل التدقيق بنجاح', 'success');
}

// ==========================================
// ASSISTANTS MANAGEMENT UI HANDLERS
// ==========================================

function renderAdminAssistantsTable() {
  const assistants = db.getAssistants();
  const tbody = document.getElementById('admin-assistants-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  if (assistants.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">لا يوجد مساعدين مضافين حالياً. اضغط "إضافة مساعد جديد" لإضافة مساعد.</td></tr>`;
    return;
  }

  assistants.forEach(a => {
    const tr = document.createElement('tr');

    // Status badge
    const statusBadge = a.status === 'active'
      ? `<span class="badge" style="background-color:rgba(78, 138, 94, 0.15); color:var(--success-color); border:1px solid var(--success-color);"><i class="fa-solid fa-circle-check"></i> مفعل</span>`
      : `<span class="badge" style="background-color:rgba(192, 57, 43, 0.15); color:var(--danger-color); border:1px solid var(--danger-color);"><i class="fa-solid fa-circle-xmark"></i> موقوف</span>`;

    // Allowed tabs badges
    let allowedBadges = '';
    const allowedList = a.allowed_tabs || [];
    if (allowedList.length === ALL_15_TABS.length) {
      allowedBadges = `<span class="badge" style="background:rgba(212, 175, 55, 0.15); color:var(--text-main); border:1px solid var(--secondary-color); font-weight:bold;"><i class="fa-solid fa-check-double"></i> كافة التبويبات (15)</span>`;
    } else {
      allowedBadges = allowedList.map(tabId => {
        const tabInfo = ALL_15_TABS.find(t => t.id === tabId);
        const name = tabInfo ? tabInfo.name : tabId;
        const icon = tabInfo ? tabInfo.icon : 'fa-folder';
        return `<span class="badge" style="background:var(--input-bg); color:var(--text-main); border:1px solid var(--border-color); margin:2px; font-size:0.75rem; font-weight:normal;"><i class="fa-solid ${icon}"></i> ${name}</span>`;
      }).join(' ');
    }

    // Passcode display with toggle
    const maskedPasscode = `<span id="pass-mask-${a.id}">••••••••</span><span id="pass-text-${a.id}" class="hidden" style="font-family:monospace; font-size:0.95rem; font-weight:bold; color:var(--primary-color);">${a.passcode}</span>`;

    // Created date
    const createdDate = a.created_at ? new Date(a.created_at).toLocaleDateString('ar-JO', { year: 'numeric', month: 'short', day: 'numeric' }) : 'غير محدد';

    // Action buttons
    const toggleIcon = a.status === 'active' ? 'fa-user-slash' : 'fa-user-check';
    const toggleTitle = a.status === 'active' ? 'إيقاف الحساب' : 'تفعيل الحساب';
    const toggleColor = a.status === 'active' ? 'color:#d97706; border-color:#d97706;' : 'color:var(--success-color); border-color:var(--success-color);';

    tr.innerHTML = `
      <td><strong>${a.name}</strong></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          ${maskedPasscode}
          <button class="btn btn-sm btn-outline btn-card-icon" onclick="toggleAssistantPasscodeVis('${a.id}')" title="إظهار/إخفاء رمز المرور">
            <i class="fa-solid fa-eye" id="eye-icon-${a.id}"></i>
          </button>
        </div>
      </td>
      <td>${statusBadge}</td>
      <td><div style="max-width:350px; flex-wrap:wrap; display:flex; gap:4px;">${allowedBadges}</div></td>
      <td><span class="text-muted text-xs">${createdDate}</span></td>
      <td>
        <div style="display:flex; gap:6px;">
          <button class="btn btn-secondary btn-card-icon" onclick="openAssistantModal('${a.id}')" title="تعديل البيانات والصلاحيات"><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="btn btn-outline btn-card-icon" style="${toggleColor}" onclick="toggleAssistantStatus('${a.id}')" title="${toggleTitle}"><i class="fa-solid ${toggleIcon}"></i></button>
          <button class="btn btn-outline btn-card-icon" style="color:var(--danger-color); border-color:var(--danger-color);" onclick="deleteAdminAssistant('${a.id}')" title="حذف المساعد"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function toggleAssistantPasscodeVis(id) {
  const mask = document.getElementById(`pass-mask-${id}`);
  const text = document.getElementById(`pass-text-${id}`);
  const eye = document.getElementById(`eye-icon-${id}`);

  if (mask && text && eye) {
    if (text.classList.contains('hidden')) {
      text.classList.remove('hidden');
      mask.classList.add('hidden');
      eye.classList.remove('fa-eye');
      eye.classList.add('fa-eye-slash');
    } else {
      text.classList.add('hidden');
      mask.classList.remove('hidden');
      eye.classList.remove('fa-eye-slash');
      eye.classList.add('fa-eye');
    }
  }
}

function toggleModalPasscodeVis(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (input) {
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) {
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      }
    } else {
      input.type = 'password';
      if (icon) {
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    }
  }
}

function openAssistantModal(assistantId = null) {
  const modal = document.getElementById('assistant-modal');
  const form = document.getElementById('admin-assistant-form');
  const title = document.getElementById('assistant-modal-title');
  const checkboxesContainer = document.getElementById('assistant-tabs-checkboxes');

  if (!modal || !form || !checkboxesContainer) return;

  // Render checkboxes grid
  checkboxesContainer.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'tabs-grid';

  ALL_15_TABS.forEach(t => {
    const label = document.createElement('label');
    label.className = 'tab-checkbox-card';
    label.innerHTML = `
      <input type="checkbox" class="asst-tab-checkbox" value="${t.id}">
      <span><i class="fa-solid ${t.icon}"></i> ${t.name}</span>
    `;
    grid.appendChild(label);
  });
  checkboxesContainer.appendChild(grid);

  form.reset();
  const passInput = document.getElementById('assistant-passcode');
  if (passInput) passInput.type = 'password';

  if (assistantId) {
    title.innerText = 'تعديل بيانات وصلاحيات المساعد';
    const asst = db.getAssistantById(assistantId);
    if (asst) {
      document.getElementById('edit-assistant-id').value = asst.id;
      document.getElementById('assistant-name').value = asst.name;
      document.getElementById('assistant-passcode').value = asst.passcode;
      document.getElementById('assistant-status').value = asst.status || 'active';

      const allowed = asst.allowed_tabs || [];
      document.querySelectorAll('.asst-tab-checkbox').forEach(cb => {
        cb.checked = allowed.includes(cb.value);
      });
    }
  } else {
    title.innerText = 'إضافة مساعد جديد وتحديد الصلاحيات';
    document.getElementById('edit-assistant-id').value = '';
    document.querySelectorAll('.asst-tab-checkbox').forEach(cb => {
      cb.checked = true;
    });
  }

  modal.classList.add('open');
}

function closeAssistantModal() {
  const modal = document.getElementById('assistant-modal');
  if (modal) modal.classList.remove('open');
}

function selectAllAssistantTabs() {
  document.querySelectorAll('.asst-tab-checkbox').forEach(cb => {
    cb.checked = true;
  });
}

function deselectAllAssistantTabs() {
  document.querySelectorAll('.asst-tab-checkbox').forEach(cb => {
    cb.checked = false;
  });
}

function handleSaveAssistant(event) {
  event.preventDefault();

  const editId = document.getElementById('edit-assistant-id').value;
  const name = document.getElementById('assistant-name').value.trim();
  const passcode = document.getElementById('assistant-passcode').value.trim();
  const status = document.getElementById('assistant-status').value;

  if (!name || !passcode) {
    showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
    return;
  }

  // 1. Check main admin passcode prevention
  const mainAdminPass = localStorage.getItem('jaz_admin_password') || 'jazadmin2026';
  if (passcode === mainAdminPass) {
    showToast('لا يمكن استخدام رمز المدير الرئيسي كرمز مرور للمساعد!', 'error');
    return;
  }

  // 2. Check duplicate passcode prevention
  const assistants = db.getAssistants();
  const duplicate = assistants.find(a => a.passcode === passcode && a.id !== editId);
  if (duplicate) {
    showToast(`رمز المرور هذا مستخدم بالفعل لمساعد آخر (${duplicate.name})!`, 'error');
    return;
  }

  // 3. Allowed tabs selection check
  const allowed_tabs = Array.from(document.querySelectorAll('.asst-tab-checkbox:checked')).map(cb => cb.value);
  if (allowed_tabs.length === 0) {
    showToast('يرجى تحديد تبويب واحد على الأقل للمساعد!', 'error');
    return;
  }

  db.saveAssistant({
    id: editId || null,
    name: name,
    passcode: passcode,
    status: status,
    allowed_tabs: allowed_tabs
  });

  closeAssistantModal();
  renderAdminAssistantsTable();
  showToast(editId ? 'تم تعديل بيانات المساعد بنجاح' : 'تم إضافة المساعد الجديد بنجاح', 'success');
}

function toggleAssistantStatus(id) {
  const updated = db.toggleAssistantStatus(id);
  if (updated) {
    renderAdminAssistantsTable();
    showToast(updated.status === 'active' ? `تم تفعيل حساب المساعد (${updated.name})` : `تم إيقاف حساب المساعد (${updated.name})`, 'info');
  }
}

function deleteAdminAssistant(id) {
  const asst = db.getAssistantById(id);
  if (!asst) return;

  if (confirm(`هل أنت متأكد من حذف المساعد "${asst.name}"؟\nسيتم حذف الحساب وصلاحياته نهائياً.`)) {
    db.deleteAssistant(id);
    renderAdminAssistantsTable();
    showToast('تم حذف المساعد بنجاح', 'success');
  }
}

window.openCouponModal = openCouponModal;
window.handleAddCoupon = handleAddCoupon;
window.handleAddCategory = handleAddCategory;
window.handleAddReview = handleAddReview;
window.handleAdminLogin = handleAdminLogin;
window.handleAdminLogout = handleAdminLogout;
window.handleProductFormSubmit = handleProductFormSubmit;
window.handleSavePageContent = handleSavePageContent;
window.syncOrdersToGoogle = syncOrdersToGoogle;
window.loadGoogleSettingsFields = loadGoogleSettingsFields;
window.handleSaveGoogleSettings = handleSaveGoogleSettings;
window.runGoogleConnectionTest = runGoogleConnectionTest;
window.resetGoogleConnectionStatus = resetGoogleConnectionStatus;
window.toggleReplaceSecretInput = toggleReplaceSecretInput;
window.toggleProductImageReqFields = toggleProductImageReqFields;
window.openOrderModal = openOrderModal;
window.closeOrderModal = closeOrderModal;
window.deleteOrderCustomerUpload = deleteOrderCustomerUpload;
window.renderAdminAssistantsTable = renderAdminAssistantsTable;
window.toggleAssistantPasscodeVis = toggleAssistantPasscodeVis;
window.toggleModalPasscodeVis = toggleModalPasscodeVis;
window.openAssistantModal = openAssistantModal;
window.closeAssistantModal = closeAssistantModal;
window.selectAllAssistantTabs = selectAllAssistantTabs;
window.deselectAllAssistantTabs = deselectAllAssistantTabs;
window.handleSaveAssistant = handleSaveAssistant;
window.toggleAssistantStatus = toggleAssistantStatus;
window.deleteAdminAssistant = deleteAdminAssistant;


