class DatabaseService {
  constructor() {
    this.initDatabase();
  }

  // Initialize DB in LocalStorage if not exists
  initDatabase() {
    // 1. Categories Seed
    if (!localStorage.getItem('jaz_categories')) {
      const defaultCategories = [
        { id: 'all', name_ar: 'الكل', name_en: 'All' },
        { id: 'shelves', name_ar: 'رفوف معلقة', name_en: 'Shelves' },
        { id: 'table-lamps', name_ar: 'مصابيح طاولة مريحة', name_en: 'Table Lamps' },
        { id: 'gifts', name_ar: 'هدايا تذكارية', name_en: 'Gifts' },
        { id: 'personalized', name_ar: 'هدايا بالاسم وتفصيل خاص', name_en: 'Personalized Gifts' },
        { id: 'frames', name_ar: 'إطارات جدارية ومخططات', name_en: 'Frames' },
        { id: 'decor', name_ar: 'إكسسوارات وديكورات', name_en: 'Wooden Décor' },
        { id: 'illuminated', name_ar: 'منتجات مضيئة فاخرة', name_en: 'Illuminated Products' }
      ];
      localStorage.setItem('jaz_categories', JSON.stringify(defaultCategories));
    }

    // 2. Products Seed & Migration for image requirements
    if (!localStorage.getItem('jaz_products')) {
      const defaultProducts = [
        {
          id: 'prod-1',
          name_ar: 'رف معلق مضيء من خشب السويد',
          name_en: 'Illuminated Floating Pine Shelf',
          category: 'shelves',
          price_jod: 45.00,
          price_usd: 63.50,
          delivery: '3 - 5 days',
          delivery_ar: '3 - 5 أيام عمل',
          img_main: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop',
          img_gallery: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop'],
          desc_ar: 'رف خشبي أنيق مصنوع يدوياً من خشب السويد الطبيعي، مجهز بإضاءة ليد مخفية دافئة تمنح المكان جواً شاعرياً وهادئاً.',
          desc_en: 'Handcrafted floating shelf made of premium natural Swedish pine wood, equipped with hidden warm LED lighting.',
          customizable: true,
          image_requirement: 'optional',
          image_field_label: 'صورة المكان أو القياسات المطلوب تنفيذها',
          image_instructions: 'يمكنك رفع صورة لجدارك أو المكان الذي تريد تركيب الرف فيه.',
          image_max_files: 1,
          image_max_size_mb: 10,
          image_allowed_types: ['jpg', 'jpeg', 'png', 'webp'],
          allow_camera_capture: true,
          allow_gallery_selection: true,
          image_per_quantity: false,
          upload_location: 'product_page',
          allow_image_replacement: true,
          required_before_add_to_cart: false,
          required_before_checkout: false,
          best_seller: true
        },
        {
          id: 'prod-2',
          name_ar: 'مصباح طاولة خشبي محفور مخصص',
          name_en: 'Custom Engraved Wooden Table Lamp',
          category: 'table-lamps',
          price_jod: 30.00,
          price_usd: 42.30,
          delivery: '2 - 4 days',
          delivery_ar: '2 - 4 أيام عمل',
          img_main: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop',
          img_gallery: [],
          desc_ar: 'مصباح طاولة مصنع من كتلة خشبية واحدة، يمكنك حفر اسم عائلتك أو شعار شركتك عليه بدقة متناهية.',
          desc_en: 'Handcrafted from a single block of wood, featuring custom engraving.',
          customizable: true,
          image_requirement: 'optional',
          image_field_label: 'صورة الشعار أو المخطط المراد حفره',
          image_instructions: 'يرجى إرفاق صورة الشعار بوضوح لضمان دقة الحفر.',
          image_max_files: 1,
          image_max_size_mb: 10,
          image_allowed_types: ['jpg', 'jpeg', 'png', 'webp'],
          allow_camera_capture: true,
          allow_gallery_selection: true,
          image_per_quantity: false,
          upload_location: 'product_page',
          allow_image_replacement: true,
          required_before_add_to_cart: false,
          required_before_checkout: false,
          best_seller: true
        },
        {
          id: 'prod-3',
          name_ar: 'إطار ذكريات جداري مضيء',
          name_en: 'Illuminated Wall Photo Frame',
          category: 'frames',
          price_jod: 28.00,
          price_usd: 39.50,
          delivery: '4 - 6 days',
          delivery_ar: '4 - 6 أيام عمل',
          img_main: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=600&auto=format&fit=crop',
          img_gallery: [],
          desc_ar: 'إطار جداري خشبي مضيء مخصص لعرض صورك الشخصية. يتطلب رفع صورة نقوم بطباعتها بدقة وحرارة خلف الإضاءة.',
          desc_en: 'Illuminated wooden frame built to display your personal photos.',
          customizable: false,
          image_requirement: 'required',
          image_field_label: 'ارفع صورة التصميم أو الذكرى المطلوب طباعتها داخل الإطار *',
          image_instructions: 'يرجى رفع صورة عالية الجودة لضمان أفضل نتيجة طباعة مضيئة.',
          image_max_files: 1,
          image_max_size_mb: 15,
          image_allowed_types: ['jpg', 'jpeg', 'png', 'webp'],
          allow_camera_capture: true,
          allow_gallery_selection: true,
          image_per_quantity: true,
          upload_location: 'product_page',
          allow_image_replacement: true,
          required_before_add_to_cart: true,
          required_before_checkout: true,
          best_seller: false
        },
        {
          id: 'prod-4',
          name_ar: 'طقم كوستر عائلي محفور (6 قطع)',
          name_en: 'Family Monogram Coaster Set (6 Pcs)',
          category: 'gifts',
          price_jod: 15.00,
          price_usd: 21.15,
          delivery: '1 - 2 days',
          delivery_ar: '1 - 2 أيام عمل',
          img_main: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=600&auto=format&fit=crop',
          img_gallery: [],
          desc_ar: 'قواعد أكواب فاخرة دائرية أو مربعة مصنوعة من خشب الزان الطبيعي، محفورة بالاسم أو الحرف الأول للعائلة.',
          desc_en: 'Luxury cup coasters made of natural Beechwood, custom engraved with family monograms.',
          customizable: true,
          image_requirement: 'none',
          best_seller: false
        },
        {
          id: 'prod-5',
          name_ar: 'خلية نحل خشبية جدارية (طقم رفوف)',
          name_en: 'Hexagon Honeycomb Wall Shelves',
          category: 'decor',
          price_jod: 55.00,
          price_usd: 77.50,
          delivery: '5 - 7 days',
          delivery_ar: '5 - 7 أيام عمل',
          img_main: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=600&auto=format&fit=crop',
          img_gallery: ['https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?q=80&w=600&auto=format&fit=crop'],
          desc_ar: 'مجموعة من 3 رفوف سداسية متناسقة تمنح جدارك مظهراً طبيعياً هندسياً فائق الجمال.',
          desc_en: 'Set of 3 hexagonal shelves that give your wall a modern geometric natural look.',
          customizable: false,
          image_requirement: 'none',
          best_seller: true
        }
      ];
      localStorage.setItem('jaz_products', JSON.stringify(defaultProducts));
    } else {
      // Migrate existing products to contain complete image_requirement structure if missing
      this.migrateProductsSchema();
    }

    // 3. Reviews Seed
    if (!localStorage.getItem('jaz_reviews')) {
      const defaultReviews = [
        {
          name: 'ريما صالح',
          name_en: 'Rema Saleh',
          stars: 5,
          text_ar: 'طلبت الرف المضيء المعلق، القطعة مذهلة والإنارة دافئة جداً وتناسب غرفتي، التغليف كان ممتازاً والتوصيل سريع.',
          text_en: 'I ordered the illuminated floating shelf, it is absolutely stunning! The warm lighting fits my bedroom perfectly.'
        },
        {
          name: 'طارق العلي',
          name_en: 'Tareq Al-Ali',
          stars: 5,
          text_ar: 'عمل متقن وتفاصيل دقيقة، طلبت مصباح الطاولة كهدية لأخي وأعجبته جداً. الجودة تستحق كل قرش.',
          text_en: 'Excellent craftsmanship and precise details. The table lamp made an amazing gift for my brother.'
        }
      ];
      localStorage.setItem('jaz_reviews', JSON.stringify(defaultReviews));
    }

    // 4. Content Text Seed
    if (!localStorage.getItem('jaz_content')) {
      const defaultContent = {
        youtube_urls: 'F2hR-rO6GHY, dQw4w9WgXcQ, O3t6VzQ2vQY',
        purpose_ar: 'إعادة تعريف الديكور الداخلي من خلال تقديم قطع خشبية طبيعية فريدة تجمع بين دفء الطبيعة وإبداع اليد البشرية.',
        purpose_en: 'Redefining interior spaces by providing unique handmade wooden pieces that combine nature\'s warmth with human creativity.',
        goal_ar: 'أن نكون الخيار الأول في الأردن والوطن العربي للمنتجات الخشبية اليدوية المضيئة والمصممة خصيصاً لتناسب أذواق عملائنا.',
        goal_en: 'To be the premier choice in Jordan and the Middle East for handmade illuminated wooden items tailored to our clients\' exact spaces.',
        story_ar: 'بدأنا بشغف في ورشة عمل صغيرة لنحت الخشب وتشكيله. ندمج الإنارة الدافئة مع الخشب السويدي والزان الطبيعي لنصنع تحفاً فنية مميزة.',
        story_en: 'We started with passion in a tiny wood carving workshop. We merge ambient light with natural Swedish pine to form art.'
      };
      localStorage.setItem('jaz_content', JSON.stringify(defaultContent));
    }

    // 5. Orders & Subscriptions Storage
    if (!localStorage.getItem('jaz_orders')) localStorage.setItem('jaz_orders', JSON.stringify([]));
    if (!localStorage.getItem('jaz_subscriptions')) localStorage.setItem('jaz_subscriptions', JSON.stringify([]));

    // 6. Theme & Visual Settings
    if (!localStorage.getItem('jaz_settings')) {
      const defaultSettings = {
        primary_color: '#8B5A2B',
        secondary_color: '#D4AF37',
        bg_color: '#FCFBF7',
        text_color: '#2B1B17',
        sheets_url: '',
        imgbb_key: ''
      };
      localStorage.setItem('jaz_settings', JSON.stringify(defaultSettings));
    }

    // 7. NEW: General Google Integration Settings Schema
    if (!localStorage.getItem('jaz_google_settings')) {
      const defaultGoogleSettings = {
        google_integration_enabled: true,
        apps_script_url: 'https://script.google.com/macros/s/AKfycbzWg_v49gGKtGY6Yn2-aet90_EoZsQsJXSzVjXLyaYKebcPMofiZCx575udU21J2hFJfQ/exec',
        google_sheet_id: '1V_FvEKSps2FFOcCOyhVk2AT_IoKsNKwegC-TfDCPxFw',
        google_sheet_name: 'Orders',
        google_drive_folder_id: '1LmAUieTrBTclVOIWQG-Ss5QVlOrd2-ja',
        integration_secret_encrypted: 'jazwooden-secret-key-2026',
        default_max_image_size_mb: 10,
        default_max_image_count: 1,
        allowed_image_types: ['jpg', 'jpeg', 'png', 'webp'],
        keep_original_quality: true,
        create_thumbnail: true,
        image_retention_days: 365,
        delete_image_with_order: false,
        delete_abandoned_uploads: true,
        abandoned_upload_retention_hours: 24,
        storage_warning_percentage: 80,
        last_connection_status: 'disconnected', // 'connected' | 'disconnected' | 'incomplete' | 'error'
        last_connection_message: 'لم يتم إجراء اختبار اتصال بعد',
        last_connection_test_at: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        updated_by: 'system'
      };
      localStorage.setItem('jaz_google_settings', JSON.stringify(defaultGoogleSettings));
    }

    // 8. Order Uploads Tracking Table
    if (!localStorage.getItem('jaz_order_uploads')) {
      localStorage.setItem('jaz_order_uploads', JSON.stringify([]));
    }

    // 9. Integration Error Logs
    if (!localStorage.getItem('jaz_google_error_logs')) {
      localStorage.setItem('jaz_google_error_logs', JSON.stringify([]));
    }

    // 10. Admin Audit Logs
    if (!localStorage.getItem('jaz_admin_audit_logs')) {
      localStorage.setItem('jaz_admin_audit_logs', JSON.stringify([]));
    }

    // 11. Assistants Seed
    if (!localStorage.getItem('jaz_assistants')) {
      const defaultAssistants = [
        {
          id: 'asst-default',
          name: 'المساعد الرئيسي',
          passcode: 'jazassistant2026',
          status: 'active',
          allowed_tabs: ['products-tab', 'orders-tab', 'subscriptions-tab', 'before-after-tab', 'contact-info-tab', 'stats-tab', 'popup-tab'],
          created_at: new Date().toISOString()
        }
      ];
      localStorage.setItem('jaz_assistants', JSON.stringify(defaultAssistants));
    }

    // Attempt cloud sync on load
    this.syncWithCloud();
  }

  // --- ONLINE CLOUD SYNC ACROSS ALL DEVICES ---
  async syncWithCloud() {
    try {
      const res = await fetch('/api/store?t=' + Date.now());
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const d = json.data;
          if (d.products) localStorage.setItem('jaz_products', JSON.stringify(d.products));
          if (d.categories) localStorage.setItem('jaz_categories', JSON.stringify(d.categories));
          if (d.reviews) localStorage.setItem('jaz_reviews', JSON.stringify(d.reviews));
          if (d.content) localStorage.setItem('jaz_content', JSON.stringify(d.content));
          if (d.coupons) localStorage.setItem('jaz_coupons', JSON.stringify(d.coupons));
          if (d.before_after) localStorage.setItem('jaz_before_after', JSON.stringify(d.before_after));
          if (d.social) localStorage.setItem('jaz_social', JSON.stringify(d.social));
          if (d.sections) localStorage.setItem('jaz_sections', JSON.stringify(d.sections));
          if (d.contact) localStorage.setItem('jaz_contact', JSON.stringify(d.contact));
          if (d.settings) localStorage.setItem('jaz_settings', JSON.stringify(d.settings));
          if (d.google_settings) localStorage.setItem('jaz_google_settings', JSON.stringify(d.google_settings));
          if (d.assistants) localStorage.setItem('jaz_assistants', JSON.stringify(d.assistants));

          this.applyThemeColors();
          if (window.renderAdminProductsTable) window.renderAdminProductsTable();
          if (window.renderAdminAssistantsTable) window.renderAdminAssistantsTable();
          if (window.renderProductsCatalog) window.renderProductsCatalog();
          if (window.renderBestSellers) window.renderBestSellers();
        }
      }
    } catch (e) {
      console.log('Cloud sync offline or using local storage cache:', e);
    }
  }

  async pushToCloud() {
    try {
      const payload = {
        db: {
          products: this.getProducts(),
          categories: this.getCategories(),
          reviews: this.getReviews(),
          content: this.getContent(),
          coupons: JSON.parse(localStorage.getItem('jaz_coupons') || '[]'),
          before_after: JSON.parse(localStorage.getItem('jaz_before_after') || '[]'),
          social: JSON.parse(localStorage.getItem('jaz_social') || '{}'),
          sections: JSON.parse(localStorage.getItem('jaz_sections') || '[]'),
          contact: JSON.parse(localStorage.getItem('jaz_contact') || '{}'),
          settings: this.getSettings(),
          google_settings: this.getGoogleSettings(),
          assistants: this.getAssistants()
        }
      };

      await fetch('/api/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn('Could not push database to cloud endpoint:', e);
    }
  }

  // Auto migration helper for product image requirement schema
  migrateProductsSchema() {
    let products = JSON.parse(localStorage.getItem('jaz_products') || '[]');
    let modified = false;
    products = products.map(p => {
      if (!p.image_requirement) {
        modified = true;
        p.image_requirement = p.require_image ? 'required' : 'none';
        p.image_field_label = p.image_field_label || (p.require_image ? 'تحميل صورة التصميم المطلوبة *' : 'تحميل صورة توضيحية (اختياري)');
        p.image_instructions = p.image_instructions || 'يرجى اختيار صورة واضحة ومناسبة للتصميم الخشبي المطلوبة.';
        p.image_max_files = p.image_max_files || 1;
        p.image_max_size_mb = p.image_max_size_mb || 10;
        p.image_allowed_types = p.image_allowed_types || ['jpg', 'jpeg', 'png', 'webp'];
        p.allow_camera_capture = p.allow_camera_capture !== false;
        p.allow_gallery_selection = p.allow_gallery_selection !== false;
        p.image_per_quantity = !!p.image_per_quantity;
        p.upload_location = p.upload_location || 'product_page';
        p.allow_image_replacement = p.allow_image_replacement !== false;
        p.required_before_add_to_cart = p.image_requirement === 'required';
        p.required_before_checkout = p.image_requirement === 'required';
      }
      return p;
    });
    if (modified) {
      localStorage.setItem('jaz_products', JSON.stringify(products));
    }
  }

  // --- GOOGLE INTEGRATION SETTINGS ---
  getGoogleSettings() {
    return JSON.parse(localStorage.getItem('jaz_google_settings') || '{}');
  }

  saveGoogleSettings(settings, adminUser = 'admin') {
    const current = this.getGoogleSettings();
    const updated = {
      ...current,
      ...settings,
      updated_at: new Date().toISOString(),
      updated_by: adminUser
    };
    localStorage.setItem('jaz_google_settings', JSON.stringify(updated));
    this.addAuditLog({
      admin_user_id: adminUser,
      action: 'UPDATE_GOOGLE_SETTINGS',
      setting_name: 'google_integration_settings',
      new_value: 'Settings updated'
    });
    this.pushToCloud();
    return updated;
  }

  resetGoogleConnectionStatus() {
    const settings = this.getGoogleSettings();
    settings.last_connection_status = 'disconnected';
    settings.last_connection_message = 'تم إعادة ضبط حالة الاتصال بواسطة المشرف';
    settings.last_connection_test_at = new Date().toISOString();
    localStorage.setItem('jaz_google_settings', JSON.stringify(settings));
    return settings;
  }

  logGoogleError(errorObj) {
    const logs = JSON.parse(localStorage.getItem('jaz_google_error_logs') || '[]');
    const entry = {
      id: 'err-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      operation: errorObj.operation || 'unknown',
      request_id: errorObj.requestId || '',
      upload_id: errorObj.uploadId || '',
      order_id: errorObj.orderId || '',
      product_id: errorObj.productId || '',
      status: errorObj.status || 'failed',
      error_code: errorObj.errorCode || 'UNKNOWN_ERROR',
      error_message: errorObj.message || 'An error occurred',
      attempt_number: errorObj.attemptNumber || 1,
      response_time: errorObj.responseTime || 0,
      created_at: new Date().toISOString()
    };
    logs.unshift(entry);
    if (logs.length > 200) logs.pop(); // keep last 200 logs
    localStorage.setItem('jaz_google_error_logs', JSON.stringify(logs));
    return entry;
  }

  getGoogleErrorLogs() {
    return JSON.parse(localStorage.getItem('jaz_google_error_logs') || '[]');
  }

  addAuditLog(entry) {
    const logs = JSON.parse(localStorage.getItem('jaz_admin_audit_logs') || '[]');
    logs.unshift({
      id: 'aud-' + Date.now(),
      created_at: new Date().toISOString(),
      admin_user_id: entry.admin_user_id || 'admin',
      action: entry.action || '',
      setting_name: entry.setting_name || '',
      old_value: entry.old_value || '',
      new_value: entry.new_value || '',
      product_id: entry.product_id || '',
      order_id: entry.order_id || ''
    });
    if (logs.length > 200) logs.pop();
    localStorage.setItem('jaz_admin_audit_logs', JSON.stringify(logs));
  }

  getAuditLogs() {
    return JSON.parse(localStorage.getItem('jaz_admin_audit_logs') || '[]');
  }

  // --- ORDER UPLOADS PERSISTENCE ---
  getOrderUploads(orderId = null) {
    const uploads = JSON.parse(localStorage.getItem('jaz_order_uploads') || '[]');
    if (orderId) return uploads.filter(u => u.order_id === orderId);
    return uploads;
  }

  saveOrderUpload(uploadData) {
    const uploads = JSON.parse(localStorage.getItem('jaz_order_uploads') || '[]');
    const existingIdx = uploads.findIndex(u => u.upload_uuid === uploadData.upload_uuid || (u.id && u.id === uploadData.id));
    
    const entry = {
      id: uploadData.id || ('upl-' + Date.now()),
      upload_uuid: uploadData.upload_uuid || uploadData.uploadId || ('uuid-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5)),
      order_id: uploadData.order_id || uploadData.orderId || '',
      order_item_id: uploadData.order_item_id || uploadData.orderItemId || '',
      product_id: uploadData.product_id || uploadData.productId || '',
      customer_id: uploadData.customer_id || '',
      drive_file_id: uploadData.drive_file_id || uploadData.fileId || '',
      drive_folder_id: uploadData.drive_folder_id || '',
      original_file_name: uploadData.original_file_name || uploadData.fileName || '',
      stored_file_name: uploadData.stored_file_name || '',
      mime_type: uploadData.mime_type || uploadData.mimeType || 'image/jpeg',
      extension: uploadData.extension || 'jpg',
      file_size: uploadData.file_size || uploadData.fileSize || 0,
      image_width: uploadData.image_width || 0,
      image_height: uploadData.image_height || 0,
      file_url: uploadData.file_url || uploadData.fileUrl || '',
      thumbnail_url: uploadData.thumbnail_url || uploadData.fileUrl || '',
      upload_status: uploadData.upload_status || 'uploaded',
      google_sheet_row: uploadData.google_sheet_row || uploadData.sheetRow || 0,
      google_sync_status: uploadData.google_sync_status || 'synced',
      error_code: uploadData.error_code || '',
      error_message: uploadData.error_message || '',
      uploaded_at: uploadData.uploaded_at || new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (existingIdx !== -1) {
      uploads[existingIdx] = { ...uploads[existingIdx], ...entry };
    } else {
      uploads.unshift(entry);
    }

    try {
      localStorage.setItem('jaz_order_uploads', JSON.stringify(uploads));
    } catch (e) {
      console.warn('LocalStorage quota exceeded for upload tracking, continuing safely:', e);
    }
    return entry;
  }

  deleteOrderUpload(uploadUuid, reason = 'Deleted by admin', adminUser = 'admin') {
    let uploads = JSON.parse(localStorage.getItem('jaz_order_uploads') || '[]');
    const target = uploads.find(u => u.upload_uuid === uploadUuid || u.id === uploadUuid);
    if (target) {
      target.upload_status = 'deleted';
      target.deleted_at = new Date().toISOString();
      target.deleted_reason = reason;
      target.deleted_by = adminUser;
      localStorage.setItem('jaz_order_uploads', JSON.stringify(uploads));

      this.addAuditLog({
        admin_user_id: adminUser,
        action: 'DELETE_CUSTOMER_UPLOAD',
        order_id: target.order_id,
        new_value: `Deleted image file: ${target.stored_file_name || target.original_file_name}`
      });
    }
    return target;
  }

  // --- STORAGE METRICS FOR DASHBOARD ---
  getStorageMetrics() {
    const uploads = this.getOrderUploads();
    const activeUploads = uploads.filter(u => u.upload_status === 'uploaded');
    const totalCount = activeUploads.length;
    const totalBytes = activeUploads.reduce((sum, u) => sum + (u.file_size || 0), 0);
    const avgSize = totalCount > 0 ? Math.round(totalBytes / totalCount) : 0;
    
    const oldestUpload = activeUploads.length > 0 ? 
      activeUploads.reduce((oldest, u) => new Date(u.uploaded_at) < new Date(oldest.uploaded_at) ? u : oldest, activeUploads[0]).uploaded_at : null;

    const failedSyncCount = uploads.filter(u => u.google_sync_status === 'failed').length;
    const tempUploadsCount = uploads.filter(u => u.upload_status === 'waiting' || u.upload_status === 'uploading').length;

    return {
      storedImagesCount: totalCount,
      totalBytesUsed: totalBytes,
      averageSizeBytes: avgSize,
      oldestImageDate: oldestUpload,
      failedSyncCount: failedSyncCount,
      tempUploadsCount: tempUploadsCount
    };
  }

  // --- BASIC SETTINGS & THEME ---
  getSettings() {
    return JSON.parse(localStorage.getItem('jaz_settings'));
  }

  saveSettings(settings) {
    localStorage.setItem('jaz_settings', JSON.stringify(settings));
    this.applyThemeColors();
    this.pushToCloud();
  }

  applyThemeColors() {
    const settings = this.getSettings();
    const root = document.documentElement;
    if (settings.primary_color) {
      root.style.setProperty('--primary-color', settings.primary_color);
      root.style.setProperty('--primary-hover', this.adjustColorBrightness(settings.primary_color, -20));
    }
    if (settings.secondary_color) {
      root.style.setProperty('--secondary-color', settings.secondary_color);
      root.style.setProperty('--secondary-hover', this.adjustColorBrightness(settings.secondary_color, -20));
    }
    if (settings.bg_color) {
      root.style.setProperty('--bg-color', settings.bg_color);
    }
    if (settings.text_color) {
      root.style.setProperty('--text-main', settings.text_color);
    }
  }

  adjustColorBrightness(hex, percent) {
    let R = parseInt(hex.substring(1, 3), 16);
    let G = parseInt(hex.substring(3, 5), 16);
    let B = parseInt(hex.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    R = (R > 0) ? R : 0;
    G = (G > 0) ? G : 0;
    B = (B > 0) ? B : 0;

    const rHex = R.toString(16).padStart(2, '0');
    const gHex = G.toString(16).padStart(2, '0');
    const bHex = B.toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }

  // --- PRODUCTS ---
  getProducts() {
    this.migrateProductsSchema();
    return JSON.parse(localStorage.getItem('jaz_products'));
  }

  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id);
  }

  saveProduct(product) {
    let products = this.getProducts();
    
    // Ensure complete image upload requirement defaults
    product.image_requirement = product.image_requirement || (product.require_image ? 'required' : 'none');
    product.require_image = product.image_requirement === 'required';

    if (product.id) {
      const index = products.findIndex(p => p.id === product.id);
      if (index !== -1) {
        products[index] = product;
      }
    } else {
      product.id = 'prod-' + Date.now();
      products.push(product);
    }
    localStorage.setItem('jaz_products', JSON.stringify(products));
    
    this.addAuditLog({
      admin_user_id: 'admin',
      action: product.id ? 'UPDATE_PRODUCT' : 'ADD_PRODUCT',
      product_id: product.id,
      new_value: product.name_ar
    });

    this.pushToCloud();
    return product;
  }

  deleteProduct(id) {
    let products = this.getProducts();
    products = products.filter(p => p.id !== id);
    localStorage.setItem('jaz_products', JSON.stringify(products));

    this.addAuditLog({
      admin_user_id: 'admin',
      action: 'DELETE_PRODUCT',
      product_id: id
    });

    this.pushToCloud();
  }

  // --- CATEGORIES ---
  getCategories() {
    return JSON.parse(localStorage.getItem('jaz_categories'));
  }

  addCategory(category) {
    const categories = this.getCategories();
    categories.push(category);
    localStorage.setItem('jaz_categories', JSON.stringify(categories));
    this.pushToCloud();
  }

  deleteCategory(id) {
    let categories = this.getCategories();
    categories = categories.filter(c => c.id !== id);
    localStorage.setItem('jaz_categories', JSON.stringify(categories));
    this.pushToCloud();
  }

  // --- REVIEWS ---
  getReviews() {
    return JSON.parse(localStorage.getItem('jaz_reviews'));
  }

  addReview(review) {
    const reviews = this.getReviews();
    reviews.push(review);
    localStorage.setItem('jaz_reviews', JSON.stringify(reviews));
    this.pushToCloud();
  }

  deleteReview(index) {
    const reviews = this.getReviews();
    reviews.splice(index, 1);
    localStorage.setItem('jaz_reviews', JSON.stringify(reviews));
    this.pushToCloud();
  }

  // --- CONTENT ---
  getContent() {
    return JSON.parse(localStorage.getItem('jaz_content'));
  }

  saveContent(content) {
    localStorage.setItem('jaz_content', JSON.stringify(content));
    this.pushToCloud();
  }

  // --- ORDERS ---
  getOrders() {
    return JSON.parse(localStorage.getItem('jaz_orders'));
  }

  async addOrder(order) {
    const orders = this.getOrders();
    order.id = order.id || ('ord-' + Date.now());
    order.order_uuid = order.order_uuid || ('uuid-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6));
    // Formatted 7-column export enrichment directly from website code
    const now = new Date();
    const formattedDate = now.getFullYear() + '/' + 
      String(now.getMonth() + 1).padStart(2, '0') + '/' + 
      String(now.getDate()).padStart(2, '0') + ' ' + 
      String(now.getHours()).padStart(2, '0') + ':' + 
      String(now.getMinutes()).padStart(2, '0') + ':' + 
      String(now.getSeconds()).padStart(2, '0');

    const orderTypeTranslations = {
      'Cart Purchase': 'شراء من السلة',
      'Custom Design Request': 'طلب تصميم مخصص',
      'Custom Order': 'طلب مخصص',
      'Direct Purchase': 'شراء مباشر'
    };
    const translatedType = orderTypeTranslations[order.order_type] || order.order_type || 'شراء مباشر';

    order.date_and_type = formattedDate + '\n' + translatedType;
    order.customer_name = order.name || order.customer_name || 'عميل موقع';
    
    const country = order.country_code || '';
    const phone = order.phone || order.phone_number || '';
    order.phone_number = country ? (country + ' ' + phone) : phone;

    order.product_name = order.product_name || order.product || 'منتج خشبي';
    order.price = (order.price !== undefined ? order.price : 0) + ' JOD';

    const customParts = [];
    if (order.custom_phrase) customParts.push('العبارة: ' + order.custom_phrase);
    if (order.notes || order.address) customParts.push('التفاصيل: ' + (order.notes || order.address));
    order.customization = customParts.length > 0 ? customParts.join('\n') : 'بدون عبارة';

    order.date = order.date || new Date().toISOString();
    order.status = order.status || 'جديد (New)';
    order.google_sync_status = order.google_sync_status || 'pending';

    orders.unshift(order);
    localStorage.setItem('jaz_orders', JSON.stringify(orders));

    // Send order to API / Google Apps Script Web App
    try {
      const gSettings = this.getGoogleSettings();
      const sheetsUrl = gSettings.apps_script_url || this.getSettings().sheets_url || '';

      const response = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          order, 
          sheets_url: sheetsUrl,
          secret: gSettings.integration_secret_encrypted || ''
        })
      });
      
      let data = {};
      try { data = await response.json(); } catch(e) {}

      if (data.success !== false) {
        order.synced = true;
        order.google_sync_status = 'synced';
        localStorage.setItem('jaz_orders', JSON.stringify(orders));
      } else if (sheetsUrl && sheetsUrl.includes('/exec')) {
        await this.sendOrderDirectToGoogle(order, sheetsUrl, gSettings.integration_secret_encrypted);
      }
    } catch (e) {
      console.warn('API submit-order endpoint offline, attempting direct fetch:', e);
      const gSettings = this.getGoogleSettings();
      const sheetsUrl = gSettings.apps_script_url || this.getSettings().sheets_url;
      if (sheetsUrl && sheetsUrl.includes('/exec')) {
        await this.sendOrderDirectToGoogle(order, sheetsUrl, gSettings.integration_secret_encrypted);
      }
    }
    return order;
  }

  async sendOrderDirectToGoogle(order, sheetsUrl, secret) {
    try {
      await fetch(sheetsUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'createOrder',
          order: order,
          items: [order],
          secret: secret || ''
        })
      });
      order.synced = true;
      order.google_sync_status = 'synced';
      const orders = this.getOrders();
      const idx = orders.findIndex(o => o.id === order.id);
      if (idx !== -1) {
        orders[idx].synced = true;
        orders[idx].google_sync_status = 'synced';
        localStorage.setItem('jaz_orders', JSON.stringify(orders));
      }
    } catch(err) {
      console.warn('Direct Google Apps Script fetch failed:', err);
      this.logGoogleError({
        operation: 'submit-order-direct',
        orderId: order.id,
        message: err.toString()
      });
    }
  }

  updateOrderStatus(orderId, status) {
    const orders = this.getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      orders[index].status = status;
      localStorage.setItem('jaz_orders', JSON.stringify(orders));
    }
  }

  // --- SUBSCRIPTIONS ---
  getSubscriptions() {
    return JSON.parse(localStorage.getItem('jaz_subscriptions'));
  }

  async addSubscription(sub) {
    const subs = this.getSubscriptions();
    sub.date = new Date().toISOString();
    subs.unshift(sub);
    localStorage.setItem('jaz_subscriptions', JSON.stringify(subs));
    return sub;
  }

  deleteSubscription(index) {
    const subs = this.getSubscriptions();
    subs.splice(index, 1);
    localStorage.setItem('jaz_subscriptions', JSON.stringify(subs));
  }

  // --- SECURE BACKEND IMAGE UPLOADER WITH FALLBACK ---
  async uploadImage(file, metadata = {}) {
    const gSettings = this.getGoogleSettings();
    const endpoint = gSettings.apps_script_url || this.getSettings().sheets_url;

    // First try secure backend endpoint /api/google-proxy (Cloudflare function)
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('orderId', metadata.orderId || '');
      formData.append('orderItemId', metadata.orderItemId || '');
      formData.append('productId', metadata.productId || '');

      const res = await fetch('/api/google-proxy?action=uploadImage', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success && data.fileUrl) {
        this.saveOrderUpload({
          ...metadata,
          fileId: data.fileId,
          fileUrl: data.fileUrl,
          stored_file_name: data.storedFileName,
          original_file_name: file.name,
          file_size: file.size,
          mime_type: file.type
        });
        return data.fileUrl;
      }
    } catch (err) {
      console.warn('Backend proxy upload failed, attempting direct Base64 fallback:', err);
    }

    // Fallback: Convert to Base64 data URL for local storage persistence
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result;
        try {
          this.saveOrderUpload({
            ...metadata,
            fileUrl: (base64Url && base64Url.length < 100000) ? base64Url : (file.name || 'image.jpg'),
            original_file_name: file.name,
            file_size: file.size,
            mime_type: file.type,
            upload_status: 'uploaded',
            google_sync_status: 'pending'
          });
        } catch(e) {}
        resolve(base64Url);
      };
      reader.readAsDataURL(file);
    });
  }

  // --- ASSISTANTS MANAGEMENT ---
  getAssistants() {
    if (!localStorage.getItem('jaz_assistants')) {
      const defaultAssistants = [
        {
          id: 'asst-default',
          name: 'المساعد الرئيسي',
          passcode: 'jazassistant2026',
          status: 'active',
          allowed_tabs: ['products-tab', 'orders-tab', 'subscriptions-tab', 'before-after-tab', 'contact-info-tab', 'stats-tab', 'popup-tab'],
          created_at: new Date().toISOString()
        }
      ];
      localStorage.setItem('jaz_assistants', JSON.stringify(defaultAssistants));
    }
    return JSON.parse(localStorage.getItem('jaz_assistants') || '[]');
  }

  getAssistantById(id) {
    const list = this.getAssistants();
    return list.find(a => a.id === id);
  }

  getAssistantByPasscode(passcode) {
    const list = this.getAssistants();
    return list.find(a => a.passcode === passcode);
  }

  saveAssistant(assistantData) {
    let list = this.getAssistants();
    if (assistantData.id) {
      const index = list.findIndex(a => a.id === assistantData.id);
      if (index !== -1) {
        list[index] = {
          ...list[index],
          ...assistantData,
          updated_at: new Date().toISOString()
        };
        assistantData = list[index];
      }
    } else {
      assistantData.id = 'asst-' + Date.now();
      assistantData.created_at = new Date().toISOString();
      list.push(assistantData);
    }
    localStorage.setItem('jaz_assistants', JSON.stringify(list));

    this.addAuditLog({
      admin_user_id: 'admin',
      action: assistantData.id ? 'UPDATE_ASSISTANT' : 'ADD_ASSISTANT',
      new_value: `${assistantData.name} (${assistantData.passcode})`
    });

    this.pushToCloud();
    return assistantData;
  }

  toggleAssistantStatus(id) {
    let list = this.getAssistants();
    const index = list.findIndex(a => a.id === id);
    if (index !== -1) {
      list[index].status = list[index].status === 'active' ? 'suspended' : 'active';
      list[index].updated_at = new Date().toISOString();
      localStorage.setItem('jaz_assistants', JSON.stringify(list));

      this.addAuditLog({
        admin_user_id: 'admin',
        action: 'TOGGLE_ASSISTANT_STATUS',
        new_value: `${list[index].name} -> ${list[index].status}`
      });

      this.pushToCloud();
      return list[index];
    }
    return null;
  }

  deleteAssistant(id) {
    let list = this.getAssistants();
    const target = list.find(a => a.id === id);
    list = list.filter(a => a.id !== id);
    localStorage.setItem('jaz_assistants', JSON.stringify(list));

    if (target) {
      this.addAuditLog({
        admin_user_id: 'admin',
        action: 'DELETE_ASSISTANT',
        new_value: target.name
      });
    }

    this.pushToCloud();
  }
}

// Global DB instance
const db = new DatabaseService();
window.db = db;
document.addEventListener('DOMContentLoaded', () => db.applyThemeColors());
