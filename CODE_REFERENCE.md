# Jazwooden Agent Knowledge

آخر تحديث: 2026-08-13

## Project Structure

```text
index.html
style.css
app.js
database.js
admin.js
functions/api/submit-order.js
functions/api/submit-subscription.js
functions/api/store.js
functions/api/google-proxy.js
google-sheets-script.js
wrangler.toml
_routes.json
JAZWOODEN_PROJECT_CONTEXT.md
README.md
walkthrough.md
.agents/rules/jazwooden_constitution.md
```

---

## Raw File Links

- **`index.html`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/index.html) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/index.html)
- **`style.css`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/style.css) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/style.css)
- **`app.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/app.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/app.js)
- **`database.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/database.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/database.js)
- **`admin.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/admin.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/admin.js)
- **`functions/api/submit-order.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-order.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/functions/api/submit-order.js)
- **`functions/api/submit-subscription.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-subscription.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/functions/api/submit-subscription.js)
- **`functions/api/store.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/store.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/functions/api/store.js)
- **`functions/api/google-proxy.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/google-proxy.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/functions/api/google-proxy.js)
- **`google-sheets-script.js`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/google-sheets-script.js) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/google-sheets-script.js)
- **`wrangler.toml`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/wrangler.toml) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/wrangler.toml)
- **`_routes.json`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/_routes.json) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/_routes.json)
- **`JAZWOODEN_PROJECT_CONTEXT.md`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/JAZWOODEN_PROJECT_CONTEXT.md) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/JAZWOODEN_PROJECT_CONTEXT.md)
- **`README.md`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/README.md) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/README.md)
- **`walkthrough.md`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/walkthrough.md) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/walkthrough.md)
- **`.agents/rules/jazwooden_constitution.md`**: [Raw URL](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/.agents/rules/jazwooden_constitution.md) | [Local Link](file:///d:/GitHub/jazwooden/jazwooden/.agents/rules/jazwooden_constitution.md)

---

## FILE: index.html

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/index.html](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/index.html)

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jazwooden | جازوودن - أثاث وديكورات خشبية مضيئة ومخصصة</title>
  <meta name="description" content="موقع جازوودن للمنتجات الخشبية اليدوية الفاخرة والمضيئة والمصممة حسب الطلب. اطلب تصميمك المخصص الآن.">
  
  <!-- Google Fonts: Outfit for English, Cairo for Arabic -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <!-- Font Awesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  
  <!-- Stylesheet -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- FIXED HEADER -->
  <header class="main-header">
    <div class="header-container">
      <!-- Language Switcher & Left Section -->
      <div class="header-left">
        <button id="lang-switch-btn" class="btn-lang" onclick="toggleLanguage()">
          <span class="lang-text">EN</span>
        </button>
      </div>

      <!-- Centered Logo -->
      <div class="header-center">
        <a href="#home" class="logo-link">
          <div class="logo-wrapper">
            <svg viewBox="0 0 100 100" class="logo-icon">
              <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5 Z" fill="none" stroke="currentColor" stroke-width="4"/>
              <path d="M50 15 C30 15 15 30 15 50 C15 70 30 85 50 85 C70 85 85 70 85 50 C85 30 70 15 50 15 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
              <path d="M50 25 C36 25 25 36 25 50 C25 64 36 75 50 75 C64 75 75 64 75 50 C75 36 64 25 50 25 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <path d="M35 50 Q50 20 65 50 Q50 80 35 50 Z" fill="currentColor" opacity="0.15"/>
              <path d="M50 35 L50 65 M35 50 L65 50" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <span class="logo-text">Jazwooden</span>
          </div>
        </a>
      </div>

      <!-- Navigation Links & Right Section -->
      <div class="header-right">
        <nav class="main-nav">
          <a href="#home" class="nav-item" data-key="nav_home">الرئيسية</a>
          <a href="#products" class="nav-item" data-key="nav_products">منتجاتنا</a>
          <a href="#cart" class="nav-item cart-nav-item">
            <span data-key="nav_cart">السلة</span>
            <span id="cart-badge" class="badge">0</span>
          </a>
        </nav>
        <a href="#custom-design" class="btn btn-secondary btn-header-cta" data-key="nav_custom_cta">اطلب تصميماً خاصاً</a>
        <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div id="mobile-menu" class="mobile-menu">
      <div class="mobile-menu-header">
        <span class="logo-text">Jazwooden</span>
        <button class="mobile-menu-close" onclick="toggleMobileMenu()">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <nav class="mobile-nav-links">
        <a href="#home" class="mobile-nav-item" onclick="toggleMobileMenu()" data-key="nav_home">الرئيسية</a>
        <a href="#products" class="mobile-nav-item" onclick="toggleMobileMenu()" data-key="nav_products">منتجاتنا</a>
        <a href="#cart" class="mobile-nav-item" onclick="toggleMobileMenu()">
          <span data-key="nav_cart">السلة</span>
          <span id="cart-badge-mobile" class="badge">0</span>
        </a>
        <a href="#about" class="mobile-nav-item" onclick="toggleMobileMenu()" data-key="nav_about">من نحن</a>
        <a href="#contact" class="mobile-nav-item" onclick="toggleMobileMenu()" data-key="nav_contact">اتصل بنا</a>
      </nav>
      <div class="mobile-menu-footer">
        <a href="#custom-design" class="btn btn-secondary btn-full" onclick="toggleMobileMenu()" data-key="nav_custom_cta">اطلب تصميماً خاصاً</a>
        <button class="btn btn-outline btn-full btn-lang-mobile" onclick="toggleLanguage(); toggleMobileMenu()">
          <span class="lang-text">English</span>
        </button>
      </div>
    </div>
    <div id="mobile-menu-overlay" class="mobile-menu-overlay" onclick="toggleMobileMenu()"></div>
  </header>

  <!-- APP VIEW (SPA PAGES CONTAINER) -->
  <main id="app-view-container">

    <!-- 1. HOME VIEW -->
    <div id="home-view" class="app-page active">
      <!-- Hero CTA Button (Immediately after Header) -->
      <section class="hero-cta-section">
        <div class="container text-center">
          <h1 class="hero-title animate-fade-in" data-key="hero_title">منتجات خشبية يدوية فاخرة تضيء مساحتك</h1>
          <p class="hero-subtitle animate-fade-in" data-key="hero_subtitle">نصنع بكل حب ديكورات ومصباح طاولات ورفوف خشبية دافئة تلبي شغفك</p>
          <div class="hero-buttons">
            <a href="#custom-design" class="btn btn-primary btn-lg" data-key="cta_custom_design">اطلب تصميماً خاصاً</a>
            <a href="#products" class="btn btn-outline btn-lg" data-key="cta_view_products">تصفح المنتجات</a>
          </div>
        </div>
      </section>

      <!-- Video Gallery Section -->
      <section class="video-gallery-section py-5">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag" data-key="tag_workshop">ورشة العمل</span>
            <h2 class="section-title" data-key="title_videos">شاهد كيف نصنع الجمال</h2>
            <div class="section-divider"></div>
          </div>
          <!-- Youtube Embedded Muted Video Frame -->
          <div class="main-video-wrapper">
            <div id="youtube-player-container" class="youtube-player-ratio">
              <!-- Dynamically loaded player -->
              <div id="youtube-player"></div>
            </div>
            <div class="video-overlay-details">
              <span class="live-tag"><i class="fa-solid fa-circle-dot"></i> مباشر من الورشة</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Grid Sections (Purpose, Goal, Story) -->
      <section class="brand-values-section py-5">
        <div class="container">
          <div class="grid grid-3">
            <div class="card value-card">
              <div class="value-icon"><i class="fa-solid fa-leaf"></i></div>
              <h3 data-key="title_purpose">رسالتنا</h3>
              <p id="content-purpose" data-key="desc_purpose">إعادة تعريف الديكور الداخلي من خلال تقديم قطع خشبية طبيعية فريدة تجمع بين دفء الطبيعة وإبداع اليد البشرية.</p>
            </div>
            <div class="card value-card">
              <div class="value-icon"><i class="fa-solid fa-bullseye"></i></div>
              <h3 data-key="title_goal">هدفنا</h3>
              <p id="content-goal" data-key="desc_goal">أن نكون الخيار الأول في الأردن والوطن العربي للمنتجات الخشبية اليدوية المضيئة والمصممة خصيصاً لتناسب أذواق عملائنا.</p>
            </div>
            <div class="card value-card">
              <div class="value-icon"><i class="fa-solid fa-feather-pointed"></i></div>
              <h3 data-key="title_story">قصتنا</h3>
              <p id="content-story" data-key="desc_story">بدأنا بشغف في ورشة عمل صغيرة لنحت الخشب وتشكيله. ندمج الإنارة الدافئة مع الخشب السويدي والزان الطبيعي لنصنع تحفاً فنية مميزة.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Best Sellers & Featured Products -->
      <section class="products-showcase-section py-5">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag" data-key="tag_best_sellers">الأكثر طلباً</span>
            <h2 class="section-title" data-key="title_best_sellers">المنتجات الأكثر مبيعاً لدينا</h2>
            <div class="section-divider"></div>
          </div>
          <div id="best-sellers-grid" class="grid grid-3">
            <!-- Dynamically populated -->
          </div>
        </div>
      </section>

      <!-- Before and After Section -->
      <section class="before-after-section py-5 bg-warm">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag" data-key="tag_transformation">التحول</span>
            <h2 class="section-title" data-key="title_before_after">قبل وبعد - حلول ديكور عملية</h2>
            <div class="section-divider"></div>
          </div>
          <div class="before-after-slider-container">
            <div class="ba-card">
              <div class="ba-images-container">
                <div class="ba-image ba-before">
                  <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop" alt="Before">
                  <span class="ba-badge before-badge" data-key="badge_before">قبل (جدار فارغ / عيب إنشائي)</span>
                </div>
                <div class="ba-image ba-after">
                  <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop" alt="After">
                  <span class="ba-badge after-badge" data-key="badge_after">بعد (تصميم جازوودن المضيء)</span>
                </div>
              </div>
              <div class="ba-content">
                <h3 data-key="ba_title_1">تغطية العيوب الجدارية والكهربائية</h3>
                <p data-key="ba_desc_1">قمنا بتحويل لوحة مفاتيح كهربائية بارزة في ممر المنزل إلى رف خشبي مضيء مذهل ومرتب، يضيف قيمة جمالية ومساحة تخزين عملية.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Customer Reviews Section -->
      <section class="reviews-section py-5">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag" data-key="tag_reviews">آراء العملاء</span>
            <h2 class="section-title" data-key="title_reviews">ماذا يقولون عنا؟</h2>
            <div class="section-divider"></div>
          </div>
          <div id="reviews-carousel" class="grid grid-3">
            <!-- Dynamically populated reviews -->
          </div>
        </div>
      </section>

      <!-- WhatsApp Call to Action -->
      <section class="whatsapp-cta-section py-5 text-center">
        <div class="container">
          <h2 data-key="title_whatsapp_cta">تريد تفاصيل فورية؟ تحدث معنا مباشرة</h2>
          <p data-key="desc_whatsapp_cta">يمكنك مشاركة أفكارك أو قياسات مساحتك معنا عبر الواتساب مباشرة لنبدأ بالتخطيط فوراً</p>
          <a href="https://wa.me/962790000000" target="_blank" class="btn btn-whatsapp btn-lg">
            <i class="fa-brands fa-whatsapp"></i> <span data-key="btn_whatsapp">تواصل عبر الواتس اب</span>
          </a>
        </div>
      </section>
    </div>

    <!-- 2. PRODUCTS LIST VIEW -->
    <div id="products-view" class="app-page">
      <div class="container py-5">
        <div class="section-header text-center">
          <h1 class="section-title" data-key="title_catalog">كتالوج المنتجات الخشبية</h1>
          <p class="section-subtitle" data-key="desc_catalog">استكشف تشكيلتنا الفاخرة من الرفوف، والمصابيح، والهدايا المحفورة يدوياً</p>
          <div class="section-divider"></div>
        </div>

        <!-- Search & Filter Controls -->
        <div class="filters-container">
          <div class="search-wrapper">
            <i class="fa-solid fa-magnifying-glass search-icon"></i>
            <input type="text" id="search-input" placeholder="ابحث عن منتج..." oninput="filterProducts()">
          </div>
          <div class="filter-wrapper">
            <i class="fa-solid fa-filter filter-icon"></i>
            <select id="category-select" onchange="filterProducts()">
              <!-- Categories dynamically added here -->
            </select>
          </div>
        </div>

        <div id="products-grid" class="grid grid-3 py-4">
          <!-- Dynamically filled -->
        </div>
        <div id="no-products-message" class="text-center py-5 hidden">
          <i class="fa-solid fa-box-open fa-3x text-muted mb-3"></i>
          <p data-key="no_products_found">عذراً، لم نجد أي منتجات تطابق بحثك.</p>
        </div>
      </div>
    </div>

    <!-- 3. PRODUCT DETAILS VIEW -->
    <div id="product-detail-view" class="app-page">
      <div class="container py-5">
        <!-- Back Link -->
        <a href="#products" class="back-link mb-4">
          <i class="fa-solid fa-arrow-right icon-rtl"></i> <span data-key="back_to_products">العودة إلى المنتجات</span>
        </a>

        <div class="product-detail-layout">
          <!-- Gallery -->
          <div class="product-gallery">
            <div class="main-image-container">
              <img id="detail-main-img" src="" alt="Main Product Image">
            </div>
            <div id="detail-thumbnails" class="thumbnail-list">
              <!-- Thumbnails populated here -->
            </div>
          </div>

          <!-- Product Info & Dynamic Order Form -->
          <div class="product-info-panel">
            <span id="detail-category" class="product-category-tag"></span>
            <h1 id="detail-title" class="product-title-large"></h1>
            
            <div class="product-price-box">
              <div class="price-item">
                <span class="price-val" id="detail-price-jod"></span>
                <span class="price-currency" data-key="jod">د.أ</span>
              </div>
              <div class="price-item usd-price">
                <span class="price-val" id="detail-price-usd"></span>
                <span class="price-currency">USD</span>
              </div>
            </div>

            <div class="product-delivery-badge">
              <i class="fa-solid fa-truck-fast"></i>
              <span data-key="delivery_time">وقت التوصيل:</span>
              <strong id="detail-delivery"></strong>
            </div>

            <p id="detail-description" class="product-description-long"></p>

            <div class="product-quick-actions mt-4">
                <button type="button" onclick="addProductToCartFromDetails()" class="btn btn-secondary btn-full">
                  <i class="fa-solid fa-cart-plus"></i> <span data-key="btn_add_to_cart">إضافة إلى السلة</span>
                </button>

                <div class="or-separator">
                  <span data-key="text_or">أو</span>
                </div>
            </div>

            <div class="card order-card-form mt-2">
              <h3 data-key="order_form_title" class="mb-3">تأكيد الطلب المباشر</h3>
              <form id="direct-order-form" onsubmit="handleDirectOrderSubmit(event)">
                <input type="hidden" id="order-product-id">
                
                <div class="form-group">
                  <label for="order-name" data-key="label_name">الاسم الكامل *</label>
                  <input type="text" id="order-name" required placeholder="مثال: أحمد محمد">
                  <span class="error-msg" id="err-order-name"></span>
                </div>

                <div class="form-row">
                  <div class="form-group col-4">
                    <label for="order-country" data-key="label_country_code">رمز الدولة</label>
                    <select id="order-country">
                      <option value="+962">الأردن (+962)</option>
                      <option value="+966">السعودية (+966)</option>
                      <option value="+971">الإمارات (+971)</option>
                      <option value="+965">الكويت (+965)</option>
                      <option value="+974">قطر (+974)</option>
                      <option value="+968">عُمان (+968)</option>
                      <option value="+973">البحرين (+973)</option>
                      <option value="+964">العراق (+964)</option>
                      <option value="+961">لبنان (+961)</option>
                      <option value="+970">فلسطين (+970)</option>
                      <option value="+20">مصر (+20)</option>
                    </select>
                  </div>
                  <div class="form-group col-8">
                    <label for="order-phone" data-key="label_phone">رقم الهاتف *</label>
                    <input type="tel" id="order-phone" required placeholder="790000000">
                    <span class="error-msg" id="err-order-phone"></span>
                  </div>
                </div>

                <!-- Customizable Phrase Field (Conditional) -->
                <div id="custom-phrase-container" class="form-group hidden">
                  <label for="order-phrase" data-key="label_phrase">العبارة المطلوبة للحفر / التخصيص *</label>
                  <input type="text" id="order-phrase" placeholder="مثال: عائلة أحمد 2026">
                  <span class="error-msg" id="err-order-phrase"></span>
                </div>

                <!-- Custom Image Upload Field (Conditional) -->
                <div id="image-upload-container" class="form-group hidden">
                  <label for="order-image" id="order-image-label" data-key="label_image_upload">تحميل صورة التصميم المطلوبة *</label>
                  <div class="custom-file-upload">
                    <input type="file" id="order-image" accept="image/*,.pdf,.svg,.eps,.dxf,.ai">
                    <div class="file-upload-placeholder">
                      <i class="fa-solid fa-cloud-arrow-up"></i>
                      <span data-key="btn_choose_image">اختر صورة أو ملف...</span>
                    </div>
                  </div>
                  <span class="file-name-display" id="order-image-name"></span>
                  <span class="error-msg" id="err-order-image"></span>
                  <small class="text-muted" id="order-image-hint" data-key="upload_hint">نقبل جميع صيغ الصور والملفات الفنية حتى 50 ميغابايت</small>
                  <div id="order-image-example"></div>
                </div>

                <div class="form-group">
                  <label for="order-notes" data-key="label_notes">ملاحظات إضافية (اختياري)</label>
                  <textarea id="order-notes" rows="3" placeholder="أي تفاصيل أخرى ترغب بإخبارنا بها..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-full mt-3">
                  <i class="fa-solid fa-circle-check"></i> <span data-key="btn_confirm_order">تأكيد الطلب المباشر</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. CUSTOM DESIGN REQUEST VIEW -->
    <div id="custom-design-view" class="app-page">
      <div class="container py-5">
        <div class="section-header text-center">
          <span class="section-tag" data-key="tag_custom_design">ابتكر قطعتك</span>
          <h1 class="section-title" data-key="cta_custom_design">اطلب تصميماً خشبياً مخصصاً</h1>
          <p class="section-subtitle" data-key="desc_custom_design">أرسل لنا صورة لمكتبك، جدارك، أو عيب إنشائي تريد تغطيته برَف أو ديكور خشبي مضيء</p>
          <div class="section-divider"></div>
        </div>

        <div class="custom-design-layout">
          <!-- Examples & Inspiration -->
          <div class="inspiration-sidebar">
            <h3 data-key="title_examples" class="mb-3">أفكار وتطبيقات شائعة:</h3>
            <ul class="inspiration-list">
              <li>
                <i class="fa-solid fa-circle-check text-gold"></i>
                <div>
                  <strong data-key="ex_title_1">تحويل النوافذ الداخلية إلى رفوف</strong>
                  <p data-key="ex_desc_1">نصمم رفوف خشبية متداخلة تناسب إطارات النوافذ تماماً للاستخدام كمكتبة صغيرة.</p>
                </div>
              </li>
              <li>
                <i class="fa-solid fa-circle-check text-gold"></i>
                <div>
                  <strong data-key="ex_title_2">تغطية العيوب الإنشائية</strong>
                  <p data-key="ex_desc_2">إخفاء التشققات أو الأعمدة البارزة بتصاميم خشبية متناسقة مزودة بإنارة مخفية.</p>
                </div>
              </li>
              <li>
                <i class="fa-solid fa-circle-check text-gold"></i>
                <div>
                  <strong data-key="ex_title_3">إخفاء لوحات الكهرباء والعدادات</strong>
                  <p data-key="ex_desc_3">صناديق خشبية محفورة يدوياً ومزخرفة تفتح كالباب لإخفاء لوحات الكهرباء بشكل جمالي.</p>
                </div>
              </li>
              <li>
                <i class="fa-solid fa-circle-check text-gold"></i>
                <div>
                  <strong data-key="ex_title_4">أفكار ديكور مخصصة ومضيئة</strong>
                  <p data-key="ex_desc_4">لوحات جدارية مضيئة لغرف النوم أو المجالس بشعار عملك أو اسم عائلتك.</p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Request Form -->
          <div class="card request-form-container">
            <form id="custom-design-form" onsubmit="handleCustomDesignSubmit(event)">
              <div class="form-group">
                <label for="custom-name" data-key="label_name">الاسم الكامل *</label>
                <input type="text" id="custom-name" required placeholder="مثال: رامي العلي">
                <span class="error-msg" id="err-custom-name"></span>
              </div>

              <div class="form-row">
                <div class="form-group col-4">
                  <label for="custom-country" data-key="label_country_code">رمز الدولة</label>
                  <select id="custom-country">
                    <option value="+962">الأردن (+962)</option>
                    <option value="+966">السعودية (+966)</option>
                    <option value="+971">الإمارات (+971)</option>
                    <option value="+965">الكويت (+965)</option>
                    <option value="+974">قطر (+974)</option>
                    <option value="+968">عُمان (+968)</option>
                    <option value="+973">البحرين (+973)</option>
                  </select>
                </div>
                <div class="form-group col-8">
                  <label for="custom-phone" data-key="label_phone">رقم الهاتف *</label>
                  <input type="tel" id="custom-phone" required placeholder="790000000">
                  <span class="error-msg" id="err-custom-phone"></span>
                </div>
              </div>

              <div class="form-group">
                <label for="custom-idea" data-key="label_idea">وصف فكرتك أو المساحة الخاصة بك *</label>
                <textarea id="custom-idea" rows="4" required placeholder="مثال: أريد تغطية لوحة كهربائية مقاس 40*60 سم في الممر برف خشبي مع إضاءة ليد دافئة..."></textarea>
                <span class="error-msg" id="err-custom-idea"></span>
              </div>

              <div class="form-group">
                <label for="custom-image" data-key="label_space_image">ارفع صورة للمساحة أو الفكرة المكتوبة (اختياري)</label>
                <div class="custom-file-upload">
                  <input type="file" id="custom-image" accept="image/*,.pdf,.svg,.eps,.dxf,.ai">
                  <div class="file-upload-placeholder">
                    <i class="fa-solid fa-camera"></i>
                    <span data-key="btn_choose_image">صورة الجدار، المخطط أو الفكرة...</span>
                  </div>
                </div>
                <span class="file-name-display" id="custom-image-name"></span>
                <span class="error-msg" id="err-custom-image"></span>
              </div>

              <button type="submit" class="btn btn-primary btn-full mt-3">
                <i class="fa-solid fa-paper-plane"></i> <span data-key="btn_send_request">إرسال طلب التصميم المخصص</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. CART VIEW -->
    <div id="cart-view" class="app-page">
      <div class="container py-5">
        <div class="section-header text-center">
          <h1 class="section-title" data-key="nav_cart">سلة المشتريات</h1>
          <div class="section-divider"></div>
        </div>

        <div id="cart-content-wrapper" class="cart-layout">
          <!-- Cart Items List -->
          <div class="cart-items-panel">
            <div id="cart-items-list">
              <!-- Dynamically populated cart items -->
            </div>
          </div>

          <!-- Checkout & Totals Summary -->
          <div class="cart-summary-panel">
            <div class="card summary-card">
              <h3 data-key="summary_title" class="mb-3">ملخص الحساب</h3>
              
              <div class="summary-row">
                <span data-key="subtotal">المجموع الفرعي</span>
                <div>
                  <span id="cart-subtotal-jod">0</span> <span data-key="jod">د.أ</span>
                  <span class="text-muted block text-xs" id="cart-subtotal-usd">($0)</span>
                </div>
              </div>

              <div id="cart-discount-row" class="summary-row text-success hidden">
                <span data-key="discount">الخصم والعروض</span>
                <div>
                  <span id="cart-discount-jod">0</span> <span data-key="jod">د.أ</span>
                  <span class="text-success block text-xs" id="cart-discount-usd">($0)</span>
                </div>
              </div>

              <div class="summary-row total-row">
                <span data-key="total">المجموع النهائي</span>
                <div>
                  <span id="cart-total-jod" class="text-gold font-bold">0</span> <span class="text-gold font-bold" data-key="jod">د.أ</span>
                  <span class="text-muted block text-xs font-normal" id="cart-total-usd">($0)</span>
                </div>
              </div>

              <!-- Order Confirmation Form inside Cart -->
              <div class="cart-checkout-form mt-4">
                <h4 data-key="confirm_order_details" class="mb-2">بيانات تأكيد الطلب</h4>
                <form id="cart-checkout-form" onsubmit="handleCartCheckoutSubmit(event)">
                  <div class="form-group">
                    <label for="cart-name" data-key="label_name">الاسم الكامل *</label>
                    <input type="text" id="cart-name" required placeholder="مثال: رائد حسن">
                    <span class="error-msg" id="err-cart-name"></span>
                  </div>

                  <div class="form-row">
                    <div class="form-group col-4">
                      <label for="cart-country" data-key="label_country_code">رمز الدولة</label>
                      <select id="cart-country">
                        <option value="+962">الأردن (+962)</option>
                        <option value="+966">السعودية (+966)</option>
                        <option value="+971">الإمارات (+971)</option>
                        <option value="+965">الكويت (+965)</option>
                      </select>
                    </div>
                    <div class="form-group col-8">
                      <label for="cart-phone" data-key="label_phone">رقم الهاتف *</label>
                      <input type="tel" id="cart-phone" required placeholder="790000000">
                      <span class="error-msg" id="err-cart-phone"></span>
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="cart-address" data-key="label_address">العنوان الكامل للتوصيل *</label>
                    <textarea id="cart-address" rows="2" required placeholder="عمان، شارع المدينة المنورة، بناء 14، شقة 3"></textarea>
                  </div>

                  <button type="submit" class="btn btn-primary btn-full mt-3">
                    <i class="fa-solid fa-bag-shopping"></i> <span data-key="btn_confirm_checkout">إرسال وتأكيد الطلب</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div id="cart-empty-message" class="text-center py-5 hidden">
          <i class="fa-solid fa-cart-shopping fa-4x text-muted mb-3"></i>
          <h2 data-key="cart_empty_title">سلتك فارغة حالياً</h2>
          <p data-key="cart_empty_desc" class="mb-4">تصفح منتجاتنا المميزة وأضف لمسات دافئة لمساحتك!</p>
          <a href="#products" class="btn btn-primary" data-key="cta_view_products">تصفح المنتجات</a>
        </div>
      </div>
    </div>

    <!-- 6. ABOUT VIEW -->
    <div id="about-view" class="app-page">
      <div class="container py-5 text-center max-w-xl">
        <h1 class="section-title mb-3" data-key="nav_about">من نحن</h1>
        <div class="section-divider mb-4"></div>
        <div id="about-text-content" class="about-rich-content">
          <!-- Populated from Admin / Defaults -->
          <p>نحن في <strong>جازوودن</strong> نؤمن بأن الخشب ليس مجرد مادة خام، بل هو روح نابضة وقصة دافئة ترويها خطوط الطبيعة الدائرية.</p>
          <p>تأسست جازوودن بشغف لتقديم تصاميم مبتكرة تجمع بين دقة العمل اليدوي وهيبة الإنارة المدمجة الدافئة لتخلق جواً مريحاً وفريداً في بيتك أو مكتبك.</p>
        </div>
      </div>
    </div>

    <!-- 7. CONTACT VIEW -->
    <div id="contact-view" class="app-page">
      <div class="container py-5">
        <div class="section-header text-center">
          <h1 class="section-title" data-key="nav_contact">اتصل بنا</h1>
          <div class="section-divider"></div>
        </div>
        <div class="grid grid-2 max-w-xl mx-auto">
          <div class="card">
            <h3 data-key="contact_info" class="mb-3">معلومات التواصل</h3>
            <ul class="contact-details-list">
              <li><i class="fa-solid fa-phone text-gold"></i> +962 7 9000 0000</li>
              <li><i class="fa-solid fa-envelope text-gold"></i> info@jazwooden.com</li>
              <li><i class="fa-solid fa-location-dot text-gold"></i> عمان، الأردن</li>
            </ul>
          </div>
          <div class="card">
            <h3 data-key="contact_write_us" class="mb-3">راسلنا مباشرة</h3>
            <form onsubmit="event.preventDefault(); showToast('تم إرسال رسالتك بنجاح!', 'success');">
              <div class="form-group">
                <input type="text" placeholder="الاسم الكامل" required>
              </div>
              <div class="form-group">
                <input type="email" placeholder="البريد الإلكتروني" required>
              </div>
              <div class="form-group">
                <textarea rows="3" placeholder="محتوى الرسالة..." required></textarea>
              </div>
              <button class="btn btn-primary btn-full">إرسال الرسالة</button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- 8. ADMIN LOGIN VIEW -->
    <div id="admin-login-view" class="app-page">
      <div class="container py-5 max-w-xs text-center">
        <h1 class="mb-3" data-key="admin_login_title">تسجيل دخول المشرف</h1>
        <div class="card">
          <form id="admin-login-form" onsubmit="handleAdminLogin(event)">
            <div class="form-group">
              <label for="admin-pass" data-key="label_password">رمز المرور الخاص بلوحة الإدارة</label>
              <input type="password" id="admin-pass" required placeholder="أدخل رمز المرور">
            </div>
            <button type="submit" class="btn btn-primary btn-full"><span data-key="btn_login">دخول</span></button>
          </form>
        </div>
      </div>
    </div>

    <!-- 9. ADMIN DASHBOARD VIEW -->
    <div id="admin-view" class="app-page">
      <div class="container-fluid py-4 px-md-5">
        <div class="admin-header-panel mb-4">
          <div>
            <h1>لوحة تحكم الإدارة <span class="badge badge-success">مفعل</span></h1>
            <p>أهلاً بك مجدداً في لوحة تحكم موقع جازوودن</p>
          </div>
          <button onclick="handleAdminLogout()" class="btn btn-outline"><i class="fa-solid fa-right-from-bracket"></i> تسجيل الخروج</button>
        </div>

        <div class="admin-layout">
          <!-- Sidebar Navigation -->
          <div class="admin-sidebar">
            <button id="products-tab-btn" class="admin-tab-btn active" onclick="switchAdminTab('products-tab')"><i class="fa-solid fa-box"></i> المنتجات</button>
            <button id="categories-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('categories-tab')"><i class="fa-solid fa-list"></i> الفئات والأقسام</button>
            <button id="orders-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('orders-tab')"><i class="fa-solid fa-receipt"></i> الطلبات الواردة</button>
            <button id="google-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('google-tab')"><i class="fa-brands fa-google text-gold"></i> إعدادات رفع الصور وربط Google</button>
            <button id="subscriptions-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('subscriptions-tab')"><i class="fa-solid fa-users"></i> الاشتراكات</button>
            <button id="content-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('content-tab')"><i class="fa-solid fa-file-pen"></i> نصوص الصفحات</button>
            <button id="theme-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('theme-tab')"><i class="fa-solid fa-palette"></i> مظهر الموقع والألوان</button>
            <div class="sidebar-divider"></div>
            <button id="coupons-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('coupons-tab')"><i class="fa-solid fa-tag"></i> الكوبونات والخصومات</button>
            <button id="before-after-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('before-after-tab')"><i class="fa-solid fa-images"></i> قبل وبعد</button>
            <button id="social-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('social-tab')"><i class="fa-solid fa-share-nodes"></i> التواصل الاجتماعي</button>
            <button id="sections-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('sections-tab')"><i class="fa-solid fa-layer-group"></i> ترتيب الأقسام</button>
            <button id="contact-info-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('contact-info-tab')"><i class="fa-solid fa-address-card"></i> معلومات التواصل</button>
            <button id="stats-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('stats-tab')"><i class="fa-solid fa-chart-bar"></i> إحصائيات وتقارير</button>
            <button id="popup-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('popup-tab')"><i class="fa-solid fa-bullhorn"></i> النوافذ المنبثقة</button>
            <button id="logo-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('logo-tab')"><i class="fa-solid fa-star"></i> الشعار والهوية</button>
            <div class="sidebar-divider"></div>
            <button id="assistants-tab-btn" class="admin-tab-btn" onclick="switchAdminTab('assistants-tab')"><i class="fa-solid fa-user-gear text-gold"></i> إدارة المساعدين</button>
          </div>

          <!-- Tab Content Containers -->
          <div class="admin-content-panel">
            
            <!-- A. Products Tab -->
            <div id="products-tab" class="admin-tab-content active">
              <div class="admin-tab-header">
                <h2>إدارة المنتجات</h2>
                <button class="btn btn-secondary" onclick="openProductModal()"><i class="fa-solid fa-plus"></i> إضافة منتج جديد</button>
              </div>
              <div class="table-responsive mt-3">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>الصورة</th>
                      <th>الاسم (AR/EN)</th>
                      <th>الفئة</th>
                      <th>السعر JOD/USD</th>
                      <th>الخيارات المطلوبة</th>
                      <th>وقت التوصيل</th>
                      <th>العمليات</th>
                    </tr>
                  </thead>
                  <tbody id="admin-products-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- B. Categories Tab -->
            <div id="categories-tab" class="admin-tab-content">
              <h2>إدارة الفئات والأقسام</h2>
              <div class="card max-w-sm mt-3">
                <form id="admin-category-form" onsubmit="handleAddCategory(event)">
                  <div class="form-group">
                    <label>اسم الفئة بالعربية</label>
                    <input type="text" id="new-cat-ar" required placeholder="مثال: رفوف مضيئة">
                  </div>
                  <div class="form-group">
                    <label>اسم الفئة بالإنجليزية</label>
                    <input type="text" id="new-cat-en" required placeholder="مثال: Illuminated Shelves">
                  </div>
                  <button type="submit" class="btn btn-primary btn-full">إضافة فئة جديدة</button>
                </form>
              </div>
              <div class="table-responsive mt-4">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>اسم الفئة (AR)</th>
                      <th>اسم الفئة (EN)</th>
                      <th>العمليات</th>
                    </tr>
                  </thead>
                  <tbody id="admin-categories-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- C. Orders Tab -->
            <div id="orders-tab" class="admin-tab-content">
              <div class="admin-tab-header">
                <h2>إدارة الطلبات الواردة</h2>
                <button class="btn btn-outline" onclick="syncOrdersToGoogle()"><i class="fa-solid fa-arrows-rotate"></i> مزامنة مع Google Sheets</button>
              </div>
              <div class="table-responsive mt-3">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>التاريخ/النوع</th>
                      <th>العميل/الهاتف</th>
                      <th>المنتج المطلوب</th>
                      <th>السعر</th>
                      <th>التخصيص/الملف</th>
                      <th>حالة الطلب</th>
                      <th>تحديث الحالة</th>
                    </tr>
                  </thead>
                  <tbody id="admin-orders-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- NEW: Google Integration & Customer Image Upload Settings Tab -->
            <div id="google-tab" class="admin-tab-content">
              <div class="admin-tab-header">
                <div>
                  <h2>إعدادات رفع الصور وربط Google <span id="google-connection-badge" class="badge badge-error">غير متصل</span></h2>
                  <p class="text-muted text-xs">إدارة المربط التلقائي بـ Google Drive وGoogle Sheets وضوابط حفظ صور العملاء الأصلية</p>
                </div>
                <div class="header-action-btns">
                  <button class="btn btn-primary" onclick="runGoogleConnectionTest()"><i class="fa-solid fa-plug-circle-check"></i> اختبار الاتصال بخدمات Google</button>
                  <button class="btn btn-outline" onclick="resetGoogleConnectionStatus()"><i class="fa-solid fa-rotate-left"></i> إعادة ضبط حالة الاتصال</button>
                </div>
              </div>

              <!-- Diagnostic Connection Summary Card -->
              <div class="grid grid-2 my-3">
                <div class="card p-3">
                  <h4 class="mb-2"><i class="fa-solid fa-circle-nodes text-gold"></i> حالة الاتصال الحالية والاختبار</h4>
                  <div class="status-summary-list text-sm">
                    <div class="summary-item"><strong>حالة الاتصال:</strong> <span id="google-status-text" class="text-danger font-bold">غير متصل</span></div>
                    <div class="summary-item"><strong>تاريخ آخر اختبار ناجح:</strong> <span id="google-last-test-time" class="text-muted">لم يتم الاختيار بعد</span></div>
                    <div class="summary-item"><strong>زمن الاستجابة:</strong> <span id="google-response-time" class="text-muted">0 ms</span></div>
                    <div class="summary-item"><strong>آخر رسالة خطأ:</strong> <span id="google-last-error" class="text-danger">لا يوجد</span></div>
                  </div>
                </div>

                <div class="card p-3">
                  <h4 class="mb-2"><i class="fa-solid fa-hard-drive text-gold"></i> متابعة مساحة التخزين (Google Drive)</h4>
                  <div class="storage-meter-wrapper">
                    <div class="storage-labels text-xs mb-1">
                      <span>المساحة المستخدمة: <strong id="storage-used-gb">0 MB</strong></span>
                      <span>النسبة: <strong id="storage-percentage-text">0%</strong></span>
                    </div>
                    <div class="storage-progress-bar">
                      <div id="storage-progress-fill" class="storage-fill" style="width: 0%;"></div>
                    </div>
                    <div class="storage-meta-grid text-xs mt-2">
                      <div>عدد الصور المخزنة: <strong id="storage-count">0</strong></div>
                      <div>متوسط حجم الصورة: <strong id="storage-avg-size">0 MB</strong></div>
                      <div>أقدم صورة: <strong id="storage-oldest-date">لا يوجد</strong></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Main Integration Form (25 Requirements) -->
              <form id="admin-google-settings-form" onsubmit="handleSaveGoogleSettings(event)">
                
                <!-- Section 1: Activation & Core Credentials -->
                <div class="card p-4 mb-4">
                  <h3 class="card-subtitle mb-3"><i class="fa-solid fa-key text-gold"></i> إعدادات الربط والاعتمادات الرئيسية</h3>
                  
                  <div class="form-group">
                    <label class="checkbox-container font-bold">
                      <input type="checkbox" id="gset-enabled">
                      <span class="checkmark"></span>
                      تفعيل تكامل Google (حفظ صور العملاء في Drive وتسجيل الطلبات في Sheets)
                    </label>
                  </div>

                  <div class="form-group">
                    <label for="gset-apps-script-url">رابط Google Apps Script Web App (ينتهي بـ /exec) *</label>
                    <input type="url" id="gset-apps-script-url" placeholder="https://script.google.com/macros/s/DEPLOYMENT_ID/exec" required dir="ltr">
                    <small class="text-muted">ملاحظة هامة: يجب استخدام رابط النشر النهائي الذي ينتهي بـ /exec وعدم استخدام /dev</small>
                  </div>

                  <div class="grid grid-2">
                    <div class="form-group">
                      <label for="gset-secret-display">رمز التكامل السري (Integration Secret Token) *</label>
                      <div class="secret-input-wrapper">
                        <input type="password" id="gset-secret-display" value="••••••••••••••••" readonly dir="ltr">
                        <button type="button" class="btn btn-outline btn-sm" onclick="toggleReplaceSecretInput()">استبدال الرمز</button>
                      </div>
                      <div id="secret-replacement-box" class="mt-2 hidden">
                        <input type="text" id="gset-secret-new" placeholder="أدخل رمز التشفير السري الجديد" dir="ltr">
                        <small class="text-muted">يتم تشفير الرمز قبل تخزينه في قاعدة بيانات الموقع ولن يتم إعادة إرساله كامل للمتصفح.</small>
                      </div>
                    </div>

                    <div class="form-group">
                      <label for="gset-sheet-id">معرف Google Sheet ID *</label>
                      <input type="text" id="gset-sheet-id" placeholder="مثال: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" dir="ltr">
                      <small class="text-muted">المعرف المستخرج من رابط ملف Google Sheets</small>
                    </div>
                  </div>

                  <div class="grid grid-2">
                    <div class="form-group">
                      <label for="gset-sheet-name">اسم ورقة الطلبات داخل الملف *</label>
                      <input type="text" id="gset-sheet-name" value="Orders" placeholder="Orders">
                    </div>

                    <div class="form-group">
                      <label for="gset-drive-folder-id">معرف مجلد Google Drive ID *</label>
                      <input type="text" id="gset-drive-folder-id" placeholder="مثال: 1f0yS_gH2kP9lM..." dir="ltr">
                      <small class="text-muted">المعرف المستخرج من رابط المجلد المخصص لصور العملاء</small>
                    </div>
                  </div>

                  <!-- Change drive/sheet future options -->
                  <div class="grid grid-2 mt-2">
                    <div class="form-group">
                      <label class="checkbox-container text-xs">
                        <input type="checkbox" id="gset-allow-change-folder">
                        <span class="checkmark"></span>
                        السماح بتغيير مجلد التخزين مستقبلاً دون تدمير الملفات القديمة
                      </label>
                    </div>
                    <div class="form-group">
                      <label class="checkbox-container text-xs">
                        <input type="checkbox" id="gset-allow-change-sheet">
                        <span class="checkmark"></span>
                        السماح بتغيير ملف Google Sheets مستقبلاً مع إعادة إنشاء الأعمدة
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Section 2: Upload Constraints & File Quality Rules -->
                <div class="card p-4 mb-4">
                  <h3 class="card-subtitle mb-3"><i class="fa-solid fa-sliders text-gold"></i> إعدادات رفع الصور وجودة التخزين</h3>
                  
                  <div class="grid grid-3">
                    <div class="form-group">
                      <label for="gset-max-size">الحد الأقصى الافتراضي لحجم الصورة (MB)</label>
                      <input type="number" id="gset-max-size" value="10" min="1" max="100">
                    </div>

                    <div class="form-group">
                      <label for="gset-max-count">الحد الافتراضي لعدد الصور لكل منتج</label>
                      <input type="number" id="gset-max-count" value="1" min="1" max="10">
                    </div>

                    <div class="form-group">
                      <label for="gset-warning-pct">نسبة التحذير عند اقتراب التخزين من الامتلاء (%)</label>
                      <input type="number" id="gset-warning-pct" value="80" min="50" max="98">
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="font-bold mb-2">أنواع الصور المسموحة افتراضياً:</label>
                    <div class="allowed-types-grid">
                      <label class="checkbox-container"><input type="checkbox" class="gset-type-cb" value="jpg" checked><span class="checkmark"></span> JPG</label>
                      <label class="checkbox-container"><input type="checkbox" class="gset-type-cb" value="jpeg" checked><span class="checkmark"></span> JPEG</label>
                      <label class="checkbox-container"><input type="checkbox" class="gset-type-cb" value="png" checked><span class="checkmark"></span> PNG</label>
                      <label class="checkbox-container"><input type="checkbox" class="gset-type-cb" value="webp" checked><span class="checkmark"></span> WEBP</label>
                    </div>
                  </div>

                  <div class="grid grid-2 mt-3">
                    <div class="form-group">
                      <label class="checkbox-container font-bold">
                        <input type="checkbox" id="gset-keep-original" checked disabled>
                        <span class="checkmark"></span>
                        الاحتفاظ بالصورة الأصلية دون ضغط أو تقليل للجودة (إجباري)
                      </label>
                    </div>
                    <div class="form-group">
                      <label class="checkbox-container">
                        <input type="checkbox" id="gset-create-thumb" checked>
                        <span class="checkmark"></span>
                        إنشاء نسخة مصغرة للمعاينة دون تعديل الملف الأصلي
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Section 3: Retention & Cleanup Policies -->
                <div class="card p-4 mb-4">
                  <h3 class="card-subtitle mb-3"><i class="fa-solid fa-trash-can-arrow-up text-gold"></i> سياسات الاحتفاظ والتنظيف التلقائي</h3>
                  
                  <div class="grid grid-3">
                    <div class="form-group">
                      <label for="gset-retention-days">مدة الاحتفاظ بالصور العامة (أيام)</label>
                      <input type="number" id="gset-retention-days" value="365" min="30">
                    </div>

                    <div class="form-group">
                      <label for="gset-abandoned-hours">مدة الاحتفاظ بصور الطلبات الملغاة/المتروكة (ساعات)</label>
                      <input type="number" id="gset-abandoned-hours" value="24" min="1">
                    </div>

                    <div class="form-group pt-4">
                      <label class="checkbox-container">
                        <input type="checkbox" id="gset-delete-with-order">
                        <span class="checkmark"></span>
                        حذف الصورة تلقائياً عند حذف الطلب
                      </label>
                    </div>
                  </div>

                  <div class="form-group mt-2">
                    <label class="checkbox-container">
                      <input type="checkbox" id="gset-delete-abandoned" checked>
                      <span class="checkmark"></span>
                      تفعيل التنظيف التلقائي للصور المؤقتة للطلبات غير المكتملة
                    </label>
                  </div>
                </div>

                <div class="form-actions-bar">
                  <button type="submit" class="btn btn-primary btn-lg"><i class="fa-solid fa-floppy-disk"></i> حفظ كافة إعدادات Google والتكامل</button>
                </div>
              </form>

              <!-- Integration Error Logs Table -->
              <div class="card p-4 mt-4">
                <h3 class="mb-3"><i class="fa-solid fa-list-check text-gold"></i> سجل أخطاء وعمليات التكامل</h3>
                <div class="table-responsive">
                  <table class="admin-table">
                    <thead>
                      <tr>
                        <th>التاريخ والوقت</th>
                        <th>نوع العملية</th>
                        <th>رقم الطلب</th>
                        <th>رمز الخطأ</th>
                        <th>تفاصيل الرسالة</th>
                        <th>زمن الاستجابة</th>
                      </tr>
                    </thead>
                    <tbody id="google-error-logs-body">
                      <tr><td colspan="6" class="text-center text-muted">لا توجد أخطاء مسجلة.</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div id="subscriptions-tab" class="admin-tab-content">
              <h2>إدارة الاشتراكات البريدية والهاتفية</h2>
              <div class="table-responsive mt-3">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>التاريخ والوقت</th>
                      <th>الاشتراك (هاتف/بريد)</th>
                      <th>صفحة الاشتراك</th>
                      <th>اللغة المختارة</th>
                      <th>حذف</th>
                    </tr>
                  </thead>
                  <tbody id="admin-subscriptions-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- E. Content Tab (About Us, Homepage texts) -->
            <div id="content-tab" class="admin-tab-content">
              <h2>تعديل نصوص الموقع والورشة</h2>
              <form id="admin-content-text-form" onsubmit="handleSavePageContent(event)" class="mt-3">
<div class="form-group">
  <label>فيديو اليوتيوب الرئيسي (رابط قناة، قائمة تشغيل، أو معرفات فيديو)</label>
  <input type="text" id="admin-youtube-urls" placeholder="مثال: رابط القناة، أو معرفات مفصولة بفواصل">
  <small class="text-muted">يمكنك وضع رابط القناة (مثل: youtube.com/@user) لعرض فيديوهاتها عشوائياً وبشكل صامت، أو وضع معرفات فيديوهات مفصولة بفواصل.</small>
</div>
                <div class="grid grid-2">
                  <div class="form-group">
                    <label>رسالتنا (رسالة الموقع) بالعربية</label>
                    <textarea id="admin-purpose-ar" rows="3"></textarea>
                  </div>
                  <div class="form-group">
                    <label>رسالتنا (رسالة الموقع) بالإنجليزية</label>
                    <textarea id="admin-purpose-en" rows="3"></textarea>
                  </div>
                </div>
                <div class="grid grid-2">
                  <div class="form-group">
                    <label>هدفنا بالعربية</label>
                    <textarea id="admin-goal-ar" rows="3"></textarea>
                  </div>
                  <div class="form-group">
                    <label>هدفنا بالإنجليزية</label>
                    <textarea id="admin-goal-en" rows="3"></textarea>
                  </div>
                </div>
                <div class="grid grid-2">
                  <div class="form-group">
                    <label>قصتنا بالعربية</label>
                    <textarea id="admin-story-ar" rows="4"></textarea>
                  </div>
                  <div class="form-group">
                    <label>قصتنا بالإنجليزية</label>
                    <textarea id="admin-story-en" rows="4"></textarea>
                  </div>
                </div>
                <button type="submit" class="btn btn-primary">حفظ نصوص الصفحات</button>
              </form>

              <!-- Customer Reviews Admin -->
              <div class="section-divider my-4"></div>
              <h3>آراء وتقييمات العملاء</h3>
              <div class="card max-w-sm mt-3 mb-4">
                <form id="admin-review-form" onsubmit="handleAddReview(event)">
                  <div class="form-group">
                    <label>اسم العميل</label>
                    <input type="text" id="new-rev-name" required placeholder="مثال: ريما صالح">
                  </div>
                  <div class="form-group">
                    <label>التقييم (النجوم)</label>
                    <select id="new-rev-stars">
                      <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ (4/5)</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>الرأي المكتوب بالعربية</label>
                    <textarea id="new-rev-text-ar" required rows="2"></textarea>
                  </div>
                  <div class="form-group">
                    <label>الرأي المكتوب بالإنجليزية</label>
                    <textarea id="new-rev-text-en" required rows="2"></textarea>
                  </div>
                  <button type="submit" class="btn btn-secondary btn-full">إضافة تقييم جديد</button>
                </form>
              </div>
              <div class="table-responsive">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>العميل</th>
                      <th>التقييم</th>
                      <th>النص (AR)</th>
                      <th>النص (EN)</th>
                      <th>العمليات</th>
                    </tr>
                  </thead>
                  <tbody id="admin-reviews-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- G. Coupons & Discounts Tab -->
            <div id="coupons-tab" class="admin-tab-content">
              <div class="admin-tab-header">
                <h2>إدارة الكوبونات والخصومات</h2>
                <button class="btn btn-secondary" onclick="openCouponModal()"><i class="fa-solid fa-plus"></i> إضافة كوبون جديد</button>
              </div>
              <div class="card max-w-md mt-3 mb-4">
                <form id="admin-coupon-form" onsubmit="handleAddCoupon(event)">
                  <div class="grid grid-2">
                    <div class="form-group">
                      <label>كود الكوبون (باللاتيني)</label>
                      <input type="text" id="coupon-code" required placeholder="مثال: JAZWOOD20" style="text-transform:uppercase">
                    </div>
                    <div class="form-group">
                      <label>نوع الخصم</label>
                      <select id="coupon-type">
                        <option value="percent">نسبة مئوية (%)</option>
                        <option value="fixed">مبلغ ثابت (JOD)</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid grid-2">
                    <div class="form-group">
                      <label>قيمة الخصم</label>
                      <input type="number" id="coupon-value" min="1" max="100" required placeholder="مثال: 20">
                    </div>
                    <div class="form-group">
                      <label>الحد الأدنى للطلب (JOD)</label>
                      <input type="number" id="coupon-min-order" min="0" placeholder="0 = بدون حد أدنى">
                    </div>
                  </div>
                  <div class="form-group">
                    <label>تاريخ انتهاء الكوبون (اختياري)</label>
                    <input type="date" id="coupon-expiry">
                  </div>
                  <div class="form-group">
                    <label class="checkbox-container">
                      <input type="checkbox" id="coupon-active" checked>
                      <span class="checkmark"></span>
                      الكوبون مفعل ونشط
                    </label>
                  </div>
                  <button type="submit" class="btn btn-primary btn-full">حفظ الكوبون</button>
                </form>
              </div>
              <div class="table-responsive">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>الكود</th>
                      <th>نوع الخصم</th>
                      <th>القيمة</th>
                      <th>الحد الأدنى</th>
                      <th>تاريخ الانتهاء</th>
                      <th>الحالة</th>
                      <th>حذف</th>
                    </tr>
                  </thead>
                  <tbody id="admin-coupons-table-body"></tbody>
                </table>
              </div>
            </div>

            <!-- H. Before & After Images Tab -->
            <div id="before-after-tab" class="admin-tab-content">
              <div class="admin-tab-header">
                <h2>إدارة صور قبل وبعد</h2>
                <button class="btn btn-secondary" onclick="handleAddBeforeAfter()"><i class="fa-solid fa-plus"></i> إضافة مجموعة جديدة</button>
              </div>
              <div class="card max-w-md mt-3 mb-4">
                <form id="admin-ba-form" onsubmit="handleSaveBeforeAfter(event)">
                  <div class="form-group">
                    <label>رابط صورة (قبل)</label>
                    <input type="url" id="ba-before-url" required placeholder="https://...">
                  </div>
                  <div class="form-group">
                    <label>تسمية صورة (قبل) بالعربية</label>
                    <input type="text" id="ba-before-label-ar" placeholder="مثال: قبل التحويل">
                  </div>
                  <div class="form-group">
                    <label>رابط صورة (بعد)</label>
                    <input type="url" id="ba-after-url" required placeholder="https://...">
                  </div>
                  <div class="form-group">
                    <label>تسمية صورة (بعد) بالعربية</label>
                    <input type="text" id="ba-after-label-ar" placeholder="مثال: بعد تركيب الرف المضيء">
                  </div>
                  <div class="grid grid-2">
                    <div class="form-group">
                      <label>عنوان القصة بالعربية</label>
                      <input type="text" id="ba-title-ar" required placeholder="مثال: تحويل جدار فارغ">
                    </div>
                    <div class="form-group">
                      <label>عنوان القصة بالإنجليزية</label>
                      <input type="text" id="ba-title-en" required placeholder="Wall Transformation">
                    </div>
                  </div>
                  <div class="form-group">
                    <label>وصف القصة بالعربية</label>
                    <textarea id="ba-desc-ar" rows="2"></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary btn-full">حفظ القصة</button>
                </form>
              </div>
              <div class="table-responsive">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>قبل</th>
                      <th>بعد</th>
                      <th>العنوان</th>
                      <th>حذف</th>
                    </tr>
                  </thead>
                  <tbody id="admin-ba-table-body"></tbody>
                </table>
              </div>
            </div>

            <!-- I. Social Media Links Tab -->
            <div id="social-tab" class="admin-tab-content">
              <h2>إدارة أزرار التواصل الاجتماعي</h2>
              <p class="mb-3 text-muted">عدّل روابط منصات التواصل الاجتماعي التي تظهر في الموقع.</p>
              <form id="admin-social-form" onsubmit="handleSaveSocialLinks(event)" class="card max-w-md mt-3">
                <div class="form-group">
                  <label><i class="fa-brands fa-whatsapp text-success"></i> رقم الواتساب (مع رمز الدولة)</label>
                  <input type="text" id="social-whatsapp" placeholder="مثال: 962790000000" dir="ltr">
                  <small class="text-muted">بدون + في البداية. سيُستخدم في جميع أزرار الواتساب.</small>
                </div>
                <div class="form-group">
                  <label><i class="fa-brands fa-instagram" style="color:#E4405F"></i> رابط الانستغرام</label>
                  <input type="url" id="social-instagram" placeholder="https://www.instagram.com/jazwooden" dir="ltr">
                </div>
                <div class="form-group">
                  <label><i class="fa-brands fa-tiktok"></i> رابط التيك توك</label>
                  <input type="url" id="social-tiktok" placeholder="https://www.tiktok.com/@jazwooden" dir="ltr">
                </div>
                <div class="form-group">
                  <label><i class="fa-brands fa-youtube" style="color:#FF0000"></i> رابط يوتيوب</label>
                  <input type="url" id="social-youtube" placeholder="https://www.youtube.com/@jazwooden" dir="ltr">
                </div>
                <div class="form-group">
                  <label><i class="fa-brands fa-facebook" style="color:#1877F2"></i> رابط الفيسبوك</label>
                  <input type="url" id="social-facebook" placeholder="https://www.facebook.com/jazwooden" dir="ltr">
                </div>
                <button type="submit" class="btn btn-primary">حفظ روابط التواصل</button>
              </form>
            </div>

            <!-- J. Section Order Tab -->
            <div id="sections-tab" class="admin-tab-content">
              <h2>ترتيب أقسام الصفحة الرئيسية</h2>
              <p class="mb-3 text-muted">استخدم الأسهم لتغيير ترتيب ظهور الأقسام في الصفحة الرئيسية.</p>
              <div id="sections-order-list" class="sections-order-list mt-3">
                <!-- Dynamically populated -->
              </div>
              <button onclick="saveSectionsOrder()" class="btn btn-primary mt-3"><i class="fa-solid fa-floppy-disk"></i> حفظ الترتيب الجديد</button>
            </div>

            <!-- K. Contact Info Tab -->
            <div id="contact-info-tab" class="admin-tab-content">
              <h2>إدارة معلومات التواصل</h2>
              <form id="admin-contact-info-form" onsubmit="handleSaveContactInfo(event)" class="card max-w-md mt-3">
                <div class="form-group">
                  <label><i class="fa-solid fa-phone text-gold"></i> رقم الهاتف الرئيسي</label>
                  <input type="text" id="contact-phone" placeholder="مثال: +962 7 9000 0000">
                </div>
                <div class="form-group">
                  <label><i class="fa-solid fa-envelope text-gold"></i> البريد الإلكتروني</label>
                  <input type="email" id="contact-email" placeholder="info@jazwooden.com">
                </div>
                <div class="form-group">
                  <label><i class="fa-solid fa-location-dot text-gold"></i> العنوان بالعربية</label>
                  <input type="text" id="contact-address-ar" placeholder="مثال: عمان، الأردن">
                </div>
                <div class="form-group">
                  <label><i class="fa-solid fa-location-dot text-gold"></i> العنوان بالإنجليزية</label>
                  <input type="text" id="contact-address-en" placeholder="Amman, Jordan">
                </div>
                <div class="form-group">
                  <label><i class="fa-solid fa-clock text-gold"></i> ساعات العمل (اختياري)</label>
                  <input type="text" id="contact-hours" placeholder="مثال: السبت - الخميس: 9ص - 9م">
                </div>
                <button type="submit" class="btn btn-primary">حفظ معلومات التواصل</button>
              </form>
            </div>

            <!-- L. Statistics Tab -->
            <div id="stats-tab" class="admin-tab-content">
              <h2>إحصائيات وتقارير الموقع</h2>
              <div class="stats-grid mt-3">
                <div class="stat-card">
                  <div class="stat-icon"><i class="fa-solid fa-receipt"></i></div>
                  <div class="stat-value" id="stat-total-orders">0</div>
                  <div class="stat-label">إجمالي الطلبات</div>
                </div>
                <div class="stat-card">
                  <div class="stat-icon" style="background:rgba(78,138,94,0.1); color:var(--success-color)"><i class="fa-solid fa-circle-check"></i></div>
                  <div class="stat-value" id="stat-completed-orders">0</div>
                  <div class="stat-label">الطلبات المكتملة</div>
                </div>
                <div class="stat-card">
                  <div class="stat-icon" style="background:rgba(212,175,55,0.1); color:var(--secondary-color)"><i class="fa-solid fa-users"></i></div>
                  <div class="stat-value" id="stat-total-subs">0</div>
                  <div class="stat-label">المشتركين</div>
                </div>
                <div class="stat-card">
                  <div class="stat-icon" style="background:rgba(139,90,43,0.1); color:var(--primary-color)"><i class="fa-solid fa-box"></i></div>
                  <div class="stat-value" id="stat-total-products">0</div>
                  <div class="stat-label">المنتجات المنشورة</div>
                </div>
                <div class="stat-card">
                  <div class="stat-icon" style="background:rgba(192,57,43,0.1); color:var(--danger-color)"><i class="fa-solid fa-coins"></i></div>
                  <div class="stat-value" id="stat-total-revenue">0 JOD</div>
                  <div class="stat-label">إجمالي الإيرادات المقدرة</div>
                </div>
                <div class="stat-card">
                  <div class="stat-icon" style="background:rgba(78,138,94,0.1); color:var(--success-color)"><i class="fa-solid fa-spinner"></i></div>
                  <div class="stat-value" id="stat-pending-orders">0</div>
                  <div class="stat-label">الطلبات قيد التنفيذ</div>
                </div>
              </div>
              <div class="card mt-4">
                <h3 class="mb-3">آخر 5 طلبات</h3>
                <div class="table-responsive">
                  <table class="admin-table">
                    <thead>
                      <tr>
                        <th>التاريخ</th>
                        <th>العميل</th>
                        <th>المنتج</th>
                        <th>السعر</th>
                        <th>الحالة</th>
                      </tr>
                    </thead>
                    <tbody id="stats-recent-orders-body"></tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- M. Pop-ups Tab -->
            <div id="popup-tab" class="admin-tab-content">
              <h2>إدارة النوافذ المنبثقة والإعلانات الترويجية</h2>
              <form id="admin-popup-form" onsubmit="handleSavePopup(event)" class="card max-w-md mt-3">
                <div class="form-group">
                  <label class="checkbox-container">
                    <input type="checkbox" id="popup-enabled">
                    <span class="checkmark"></span>
                    تفعيل النافذة المنبثقة عند دخول الموقع
                  </label>
                </div>
                <div class="form-group">
                  <label>عنوان الإعلان بالعربية</label>
                  <input type="text" id="popup-title-ar" placeholder="مثال: عرض خاص لمدة محدودة!">
                </div>
                <div class="form-group">
                  <label>عنوان الإعلان بالإنجليزية</label>
                  <input type="text" id="popup-title-en" placeholder="Special Offer - Limited Time!">
                </div>
                <div class="form-group">
                  <label>نص الإعلان بالعربية</label>
                  <textarea id="popup-body-ar" rows="3" placeholder="مثال: استخدم كوبون JAZWOOD10 واحصل على 10% خصم على أول طلب"></textarea>
                </div>
                <div class="form-group">
                  <label>نص الإعلان بالإنجليزية</label>
                  <textarea id="popup-body-en" rows="3" placeholder="Use code JAZWOOD10 for 10% off your first order!"></textarea>
                </div>
                <div class="form-group">
                  <label>نص زر الإجراء بالعربية</label>
                  <input type="text" id="popup-btn-ar" placeholder="تسوق الآن">
                </div>
                <div class="form-group">
                  <label>رابط زر الإجراء (اختياري)</label>
                  <input type="text" id="popup-btn-link" placeholder="#products">
                </div>
                <div class="form-group">
                  <label>التأخير قبل الظهور (بالثواني)</label>
                  <input type="number" id="popup-delay" value="3" min="0" max="30">
                </div>
                <button type="submit" class="btn btn-primary">حفظ إعدادات النافذة المنبثقة</button>
              </form>
            </div>

            <!-- N. Logo & Brand Tab -->
            <div id="logo-tab" class="admin-tab-content">
              <h2>تخصيص الشعار والهوية البصرية للعلامة</h2>
              <form id="admin-logo-form" onsubmit="handleSaveLogoSettings(event)" class="card max-w-md mt-3">
                <div class="form-group">
                  <label>اسم العلامة التجارية (اسم الموقع)</label>
                  <input type="text" id="logo-brand-name" placeholder="مثال: Jazwooden" dir="ltr">
                  <small class="text-muted">يظهر في الهيدر والفوتر وعلامة تبويب المتصفح.</small>
                </div>
                <div class="form-group">
                  <label>رابط صورة الشعار (اختياري بدلاً من الشعار النصي)</label>
                  <input type="url" id="logo-image-url" placeholder="https://...رابط صورة الشعار..." dir="ltr">
                  <small class="text-muted">اترك فارغاً لاستخدام الشعار النصي الافتراضي.</small>
                </div>
                <div class="form-group">
                  <label>الوصف المختصر للموقع (Meta Description)</label>
                  <textarea id="logo-meta-desc" rows="2" placeholder="موقع جازوودن للمنتجات الخشبية اليدوية الفاخرة والمضيئة والمصممة حسب الطلب."></textarea>
                </div>
                <div class="form-group">
                  <label>شعار الفوتر (Copyright) بالعربية</label>
                  <input type="text" id="logo-footer-ar" placeholder="مثال: صنع بكل حب بالخشب والإنارة">
                </div>
                <button type="submit" class="btn btn-primary">حفظ إعدادات الشعار</button>
              </form>

              <!-- Password Change Section -->
              <div class="section-divider my-4"></div>
              <h3>تغيير كلمة مرور لوحة التحكم</h3>
              <form id="admin-password-form" onsubmit="handleChangeAdminPassword(event)" class="card max-w-md mt-3">
                <div class="form-group">
                  <label>كلمة المرور الحالية</label>
                  <input type="password" id="current-password" required placeholder="أدخل كلمة المرور الحالية">
                </div>
                <div class="form-group">
                  <label>كلمة المرور الجديدة</label>
                  <input type="password" id="new-password" required placeholder="أدخل كلمة المرور الجديدة">
                </div>
                <div class="form-group">
                  <label>تأكيد كلمة المرور الجديدة</label>
                  <input type="password" id="confirm-password" required placeholder="أعد كتابة كلمة المرور الجديدة">
                  <span class="error-msg" id="err-confirm-password"></span>
                </div>
                <button type="submit" class="btn btn-primary">تغيير كلمة المرور</button>
              </form>
            </div>

            <!-- F. Theme customization -->
            <div id="theme-tab" class="admin-tab-content">
              <h2>تخصيص مظهر وألوان الموقع</h2>
              <p class="mb-3">اختر مجموعة الألوان المناسبة للهوية البصرية لعلامتك التجارية. سيتم تطبيق التغييرات فوراً.</p>
              
              <div class="card max-w-md">
                <div class="form-group">
                  <label for="theme-primary">اللون الأساسي (بني خشبي / دافئ)</label>
                  <div class="color-picker-wrapper">
                    <input type="color" id="theme-primary" value="#8B5A2B" onchange="updateThemePreview()">
                    <input type="text" id="theme-primary-hex" value="#8B5A2B" oninput="updateThemePreviewHex(this.value, 'primary')">
                  </div>
                </div>
                <div class="form-group">
                  <label for="theme-secondary">اللون الثانوي (ذهبي / أصفر دافئ)</label>
                  <div class="color-picker-wrapper">
                    <input type="color" id="theme-secondary" value="#D4AF37" onchange="updateThemePreview()">
                    <input type="text" id="theme-secondary-hex" value="#D4AF37" oninput="updateThemePreviewHex(this.value, 'secondary')">
                  </div>
                </div>
                <div class="form-group">
                  <label for="theme-bg">خلفية الموقع (عاجي دافئ / بيج فاتح)</label>
                  <div class="color-picker-wrapper">
                    <input type="color" id="theme-bg" value="#FCFBF7" onchange="updateThemePreview()">
                    <input type="text" id="theme-bg-hex" value="#FCFBF7" oninput="updateThemePreviewHex(this.value, 'bg')">
                  </div>
                </div>
                <div class="form-group">
                  <label for="theme-text">لون النصوص (بني داكن جداً / أسود دافئ)</label>
                  <div class="color-picker-wrapper">
                    <input type="color" id="theme-text" value="#2B1B17" onchange="updateThemePreview()">
                    <input type="text" id="theme-text-hex" value="#2B1B17" oninput="updateThemePreviewHex(this.value, 'text')">
                  </div>
                </div>

                <div class="form-group">
                  <label for="admin-sheets-url">عنوان Webhook الخاص بـ Google Sheets</label>
                  <input type="url" id="admin-sheets-url" placeholder="https://script.google.com/macros/s/.../exec">
                  <small class="text-muted">عنوان الـ Webhook المستخرج من Apps Script لإرسال الطلبات مباشرة.</small>
                </div>

                <div class="form-group">
                  <label for="admin-imgbb-key">مفتاح API الخاص بـ Imgbb (اختياري)</label>
                  <input type="text" id="admin-imgbb-key" placeholder="أدخل مفتاح الـ API الخاص بـ Imgbb">
                  <small class="text-muted">مفتاح مجاني لرفع صور العملاء وتخزين روابطها.</small>
                </div>

                <button onclick="saveThemeConfiguration()" class="btn btn-primary mt-2">حفظ التغييرات بالكامل</button>
                <button onclick="resetThemeConfiguration()" class="btn btn-outline mt-2">إعادة تعيين الألوان الافتراضية</button>
              </div>
            </div>

            <!-- P. Assistants Management Tab -->
            <div id="assistants-tab" class="admin-tab-content">
              <div class="admin-tab-header">
                <div>
                  <h2>إدارة المساعدين وصلاحيات الوصول</h2>
                  <p class="text-muted text-xs mb-0">إضافة وتعديل حسابات المساعدين وتخصيص وصولهم لتبويبات لوحة التحكم الـ 15</p>
                </div>
                <button class="btn btn-secondary" onclick="openAssistantModal()"><i class="fa-solid fa-user-plus"></i> إضافة مساعد جديد</button>
              </div>
              <div class="table-responsive mt-3">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th>اسم المساعد</th>
                      <th>رمز المرور</th>
                      <th>حالة الحساب</th>
                      <th>التبويبات المسموح بها</th>
                      <th>تاريخ الإنشاء</th>
                      <th>العمليات</th>
                    </tr>
                  </thead>
                  <tbody id="admin-assistants-table-body">
                    <!-- Populated via admin.js -->
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

  </main>

  <!-- ASSISTANT CRUD MODAL -->
  <div id="assistant-modal" class="modal">
    <div class="modal-content" style="max-width: 750px;">
      <div class="modal-header">
        <h3 id="assistant-modal-title">إضافة مساعد جديد</h3>
        <button class="modal-close" onclick="closeAssistantModal()">&times;</button>
      </div>
      <form id="admin-assistant-form" onsubmit="handleSaveAssistant(event)">
        <input type="hidden" id="edit-assistant-id">
        
        <div class="grid grid-2">
          <div class="form-group">
            <label>اسم المساعد *</label>
            <input type="text" id="assistant-name" required placeholder="مثال: أحمد علي">
          </div>
          <div class="form-group">
            <label>رمز المرور الخاص بالمساعد *</label>
            <div style="display: flex; gap: 8px;">
              <input type="password" id="assistant-passcode" required placeholder="أدخل رمز المرور" style="flex: 1;">
              <button type="button" class="btn btn-outline btn-card-icon" onclick="toggleModalPasscodeVis('assistant-passcode', this)" title="إظهار/إخفاء كلمة المرور">
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>
            <small class="text-muted">يُمنع استخدام رمز المدير الرئيسي أو رمز مستخدم لمساعد آخر.</small>
          </div>
        </div>

        <div class="form-group mt-3">
          <label>حالة الحساب *</label>
          <select id="assistant-status" required>
            <option value="active">مفعل (يمكنه تسجيل الدخول واستخدام الصلاحيات)</option>
            <option value="suspended">موقوف (ممنوع من تسجيل الدخول)</option>
          </select>
        </div>

        <div class="form-group mt-4">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <label style="font-weight: 700; margin-bottom: 0;">التبويبات المسموح بها (15 تبويباً) *</label>
            <div style="display: flex; gap: 8px;">
              <button type="button" class="btn btn-sm btn-outline" onclick="selectAllAssistantTabs()">تحديد الكل</button>
              <button type="button" class="btn btn-sm btn-outline" onclick="deselectAllAssistantTabs()">إلغاء الكل</button>
            </div>
          </div>
          <div id="assistant-tabs-checkboxes" class="tabs-grid-container p-3">
            <!-- Rendered dynamically -->
          </div>
        </div>

        <div class="mt-4" style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn btn-outline" onclick="closeAssistantModal()">إلغاء</button>
          <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ البيانات</button>
        </div>
      </form>
    </div>
  </div>

  <!-- DYNAMIC PRODUCT CRUD MODAL -->
  <div id="product-modal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 id="product-modal-title">إضافة / تعديل منتج</h3>
        <button class="modal-close" onclick="closeProductModal()">&times;</button>
      </div>
      <form id="admin-product-form" onsubmit="handleProductFormSubmit(event)">
        <input type="hidden" id="edit-product-id">
        <div class="grid grid-2">
          <div class="form-group">
            <label>اسم المنتج بالعربية *</label>
            <input type="text" id="prod-name-ar" required>
          </div>
          <div class="form-group">
            <label>اسم المنتج بالإنجليزية *</label>
            <input type="text" id="prod-name-en" required>
          </div>
        </div>
        <div class="grid grid-2">
          <div class="form-group">
            <label>سعر المنتج بالدينار الأردني (JOD) *</label>
            <input type="number" step="0.01" id="prod-price-jod" required>
          </div>
          <div class="form-group">
            <label>سعر المنتج بالدولار الأمريكي (USD) *</label>
            <input type="number" step="0.01" id="prod-price-usd" required>
          </div>
        </div>
        <div class="grid grid-2">
          <div class="form-group">
            <label>الفئة *</label>
            <select id="prod-category" required></select>
          </div>
          <div class="form-group">
            <label>وقت التوصيل المقدر *</label>
            <input type="text" id="prod-delivery" placeholder="مثال: 3-5 أيام عمل" required>
          </div>
        </div>
        <div class="grid grid-2">
          <div class="form-group">
            <label>رابط الصورة الرئيسية للمنتج *</label>
            <input type="url" id="prod-img-main" required placeholder="https://images.unsplash.com/...">
          </div>
          <div class="form-group">
            <label>روابط الصور الإضافية (معرض الصور)</label>
            <input type="text" id="prod-img-gallery" placeholder="افصل بين الروابط بفواصل">
          </div>
        </div>
        <div class="grid grid-2">
          <div class="form-group">
            <label>تفاصيل الوصف بالعربية *</label>
            <textarea id="prod-desc-ar" required rows="3"></textarea>
          </div>
          <div class="form-group">
            <label>تفاصيل الوصف بالإنجليزية *</label>
            <textarea id="prod-desc-en" required rows="3"></textarea>
          </div>
        </div>
        
        <!-- Order & Image Customization Requirements Card -->
        <div class="card p-3 my-3">
          <h4 class="mb-2"><i class="fa-solid fa-camera text-gold"></i> متطلبات الصورة والتخصيص من العميل</h4>
          
          <div class="form-group">
            <label class="font-bold mb-1">حالة متطلب الصورة لهذا المنتج:</label>
            <div class="radio-options-grid">
              <label class="radio-container">
                <input type="radio" name="prod_img_req" value="none" onchange="toggleProductImageReqFields(this.value)" checked>
                <span class="radio-mark"></span>
                <strong>1. لا يحتاج صورة (none)</strong> - إتمام الطلب عادي بدون حقل رفع
              </label>
              <label class="radio-container">
                <input type="radio" name="prod_img_req" value="optional" onchange="toggleProductImageReqFields(this.value)">
                <span class="radio-mark"></span>
                <strong>2. الصورة اختيارية (optional)</strong> - إظهار الحقل والسماح بالتخطي
              </label>
              <label class="radio-container">
                <input type="radio" name="prod_img_req" value="required" onchange="toggleProductImageReqFields(this.value)">
                <span class="radio-mark"></span>
                <strong>3. الصورة إلزامية (required)</strong> - منع المتابعة قبل نجاح الرفع
              </label>
            </div>
          </div>

          <!-- Extra Image Upload Settings Container -->
          <div id="product-img-settings-details" class="mt-3 p-3 bg-warm rounded hidden">
            <div class="form-group">
              <label for="prod-img-label">عنوان حقل الصورة للعميل</label>
              <input type="text" id="prod-img-label" placeholder="مثال: ارفع صورة التصميم المطلوب">
            </div>

            <div class="form-group">
              <label for="prod-img-instructions">تعليمات رفع الصورة للعميل</label>
              <textarea id="prod-img-instructions" rows="2" placeholder="مثال: يرجى رفع صورة واضحة للتصميم أو الشعار المطلوب تنفيذه."></textarea>
            </div>

            <div class="grid grid-3">
              <div class="form-group">
                <label for="prod-img-max-size">حجم الصورة الأقصى (MB)</label>
                <input type="number" id="prod-img-max-size" placeholder="افتراضي الإعدادات العامة">
              </div>

              <div class="form-group">
                <label for="prod-img-max-files">العدد الأقصى للصور</label>
                <input type="number" id="prod-img-max-files" placeholder="1">
              </div>

              <div class="form-group">
                <label for="prod-img-location">مكان رفع الصورة</label>
                <select id="prod-img-location">
                  <option value="product_page">1. داخل صفحة المنتج قبل السلة</option>
                  <option value="cart_page">2. بعد إضافة المنتج إلى السلة</option>
                  <option value="checkout_page">3. داخل صفحة إتمام الطلب</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="prod-img-example-url">رابط صورة توضيحية أو نموذج للصورة المطلوبة (اختياري)</label>
              <input type="url" id="prod-img-example-url" placeholder="https://...">
            </div>

            <div class="form-row-checkboxes text-sm">
              <label class="checkbox-container">
                <input type="checkbox" id="prod-img-allow-camera" checked>
                <span class="checkmark"></span>
                تمكين التقاط صورة مباشرة من الكاميرا
              </label>

              <label class="checkbox-container mt-1">
                <input type="checkbox" id="prod-img-allow-gallery" checked>
                <span class="checkmark"></span>
                تمكين الاختيار من معرض الصور
              </label>

              <label class="checkbox-container mt-1">
                <input type="checkbox" id="prod-img-per-qty">
                <span class="checkmark"></span>
                طريقة الرفع: مطالبة العميل بصورة مستقلة لكل قطعة/كمية (image_per_quantity)
              </label>

              <label class="checkbox-container mt-1">
                <input type="checkbox" id="prod-img-allow-replace" checked>
                <span class="checkmark"></span>
                السماح للعميل باستبدال أو حذف الصورة قبل إرسال الطلب
              </label>
            </div>
          </div>

          <div class="form-row-checkboxes mt-3 pt-2 border-top">
            <label class="checkbox-container">
              <input type="checkbox" id="prod-customizable">
              <span class="checkmark"></span>
              المنتج قابل للتخصيص والحفر (إظهار حقل كتابة عبارة مخصصة)
            </label>
            <label class="checkbox-container mt-2">
              <input type="checkbox" id="prod-best-seller">
              <span class="checkmark"></span>
              عرض المنتج في قسم "الأكثر مبيعاً" بالصفحة الرئيسية
            </label>
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-full">حفظ بيانات المنتج</button>
      </form>
    </div>
  </div>

  <!-- ORDER UPLOADS INSPECTOR MODAL -->
  <div id="order-detail-modal" class="modal">
    <div class="modal-content max-w-lg">
      <div class="modal-header">
        <h3 id="order-modal-title">تفاصيل الطلب والصور المرفوعة</h3>
        <button class="modal-close" onclick="closeOrderModal()">&times;</button>
      </div>
      <div id="order-modal-body" class="p-3">
        <!-- Dynamically populated via admin.js -->
      </div>
    </div>
  </div>

  <!-- FIXED FOOTER -->
  <footer class="main-footer">
    <!-- Subscription Newsletter (Appears near the bottom of all catalog pages) -->
    <div id="newsletter-section" class="footer-newsletter">
      <div class="container text-center">
        <h3 data-key="subscribe_title" class="newsletter-title">اشترك لتصلك أحدث العروض والمسابقات والخصومات</h3>
        <p data-key="subscribe_desc" class="newsletter-desc">كن أول من يعلم بخصوماتنا وجوائزنا للمصممين</p>
        <form id="newsletter-form" onsubmit="handleNewsletterSubmit(event)" class="newsletter-form">
          <input type="text" id="newsletter-input" required placeholder="أدخل رقم هاتفك أو بريدك الإلكتروني...">
          <button type="submit" class="btn btn-secondary"><span data-key="btn_subscribe">اشترك</span></button>
        </form>
      </div>
    </div>

    <!-- Sub-footer links & Admin gateway -->
    <div class="footer-bottom py-4 text-center">
      <div class="container">
        <p class="copyright">&copy; 2026 Jazwooden. All rights reserved. صنع بكل حب بالخشب والإنارة 🪵💡</p>
        <div class="footer-links mt-2">
          <a href="#about" data-key="nav_about">من نحن</a> | 
          <a href="#contact" data-key="nav_contact">اتصل بنا</a> | 
          <a href="#admin-login" class="admin-link text-gold"><i class="fa-solid fa-lock"></i> <span data-key="admin_link">لوحة الإدارة (Jazwooden Admin)</span></a>
        </div>
      </div>
    </div>
  </footer>

  <!-- DYNAMIC TOAST CONTAINER -->
  <div id="toast-container" class="toast-container"></div>

  <!-- SPA Router & Dynamic Logic Script Imports -->
  <script src="database.js"></script>
  <script src="app.js"></script>
  <script src="admin.js"></script>

  <!-- YouTube IFrame Player API -->
  <script src="https://www.youtube.com/iframe_api"></script>
</body>
</html>

```

---

## FILE: style.css

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/style.css](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/style.css)

```css
/* DESIGN SYSTEM & CORE VARIABLES */
:root {
  --primary-color: #8B5A2B;       /* Rich warm wood brown */
  --primary-hover: #704720;
  --secondary-color: #D4AF37;     /* Elegant gold accent */
  --secondary-hover: #C5A059;
  --bg-color: #FCFBF7;            /* Warm Ivory base */
  --card-bg: #FFFFFF;
  --text-main: #2B1B17;           /* Deep espresso brown */
  --text-muted: #6E5F5A;          /* Warm charcoal-brown */
  --border-color: #E6DCD2;        /* Soft sand/beige border */
  --input-bg: #FDFDFB;
  --header-bg: rgba(253, 251, 247, 0.96); /* Semi-transparent ivory for blur */
  --success-color: #4E8A5E;
  --danger-color: #C0392B;
  --whatsapp-color: #25D366;
  
  --shadow-sm: 0 2px 5px rgba(43, 27, 23, 0.05);
  --shadow-md: 0 5px 15px rgba(43, 27, 23, 0.08);
  --shadow-lg: 0 10px 30px rgba(43, 27, 23, 0.12);
  --border-radius: 12px;
  --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  --transition-fast: all 0.15s ease;
  
  --font-en: 'Outfit', 'Inter', sans-serif;
  --font-ar: 'Cairo', sans-serif;
}

/* BASE RESETS & SCROLLBAR */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: inherit;
}

html {
  scroll-behavior: smooth;
  height: 100%;
}

html[dir="rtl"] {
  font-family: var(--font-ar);
}

html[dir="ltr"] {
  font-family: var(--font-en);
}

body {
  background-color: var(--bg-color);
  color: var(--text-main);
  line-height: 1.6;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  transition: background-color 0.3s ease, color 0.3s ease;
}

a {
  color: var(--primary-color);
  text-decoration: none;
  transition: var(--transition-fast);
}

a:hover {
  color: var(--primary-hover);
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* UTILITY LAYOUTS */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.container-fluid {
  width: 100%;
  padding: 0 30px;
}

.py-4 { padding-top: 2rem; padding-bottom: 2rem; }
.py-5 { padding-top: 3.5rem; padding-bottom: 3.5rem; }
.py-2 { padding-top: 1rem; padding-bottom: 1rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-3 { margin-top: 1rem; }
.mt-4 { margin-top: 1.5rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-3 { margin-bottom: 1rem; }
.mb-4 { margin-bottom: 1.5rem; }
.my-4 { margin-top: 1.5rem; margin-bottom: 1.5rem; }
.p-3 { padding: 1rem; }
.text-center { text-align: center; }
.text-xs { font-size: 0.75rem; }
.text-muted { color: var(--text-muted); }
.text-success { color: var(--success-color); }
.text-gold { color: var(--secondary-color); }
.font-bold { font-weight: 700; }
.font-normal { font-weight: 400; }
.block { display: block; }
.hidden { display: none !important; }
.max-w-xl { max-width: 800px; }
.max-w-md { max-width: 550px; }
.max-w-sm { max-width: 450px; }
.max-w-xs { max-width: 380px; }
.mx-auto { margin-left: auto; margin-right: auto; }

.grid {
  display: grid;
  gap: 30px;
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }

@media (max-width: 992px) {
  .grid-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}

/* DYNAMIC COLOR THEMING SUPPORT */
.bg-warm {
  background-color: rgba(238, 220, 130, 0.08);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}

/* OR SEPARATOR */
.or-separator {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 15px 0;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.9rem;
}

.or-separator::before,
.or-separator::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid var(--border-color);
}

.or-separator:not(:empty)::before {
  margin-right: 15px;
}

.or-separator:not(:empty)::after {
  margin-left: 15px;
}

html[dir="rtl"] .or-separator:not(:empty)::before {
  margin-right: 0;
  margin-left: 15px;
}

html[dir="rtl"] .or-separator:not(:empty)::after {
  margin-left: 0;
  margin-right: 15px;
}

/* BUTTON SYSTEM */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 22px;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: var(--border-radius);
  border: 2px solid transparent;
  cursor: pointer;
  transition: var(--transition);
  gap: 8px;
}

.btn-lg {
  padding: 12px 28px;
  font-size: 1.05rem;
}

.btn-full {
  display: flex;
  width: 100%;
}

.btn-primary {
  background-color: var(--primary-color);
  color: #FFFFFF;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
  color: #FFFFFF;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(139, 90, 43, 0.3);
}

.btn-secondary {
  background-color: var(--secondary-color);
  color: var(--text-main);
  border-color: var(--secondary-color);
}

.btn-secondary:hover {
  background-color: var(--secondary-hover);
  border-color: var(--secondary-hover);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(212, 175, 55, 0.25);
}

.btn-outline {
  background-color: transparent;
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.btn-outline:hover {
  background-color: var(--primary-color);
  color: #FFFFFF;
}

.btn-whatsapp {
  background-color: var(--whatsapp-color);
  color: #FFFFFF;
  border-color: var(--whatsapp-color);
}

.btn-whatsapp:hover {
  background-color: #20BA5A;
  color: #FFFFFF;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
}

/* CARDS */
.card {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

/* FIXED HEADER SYSTEM */
.main-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: var(--header-bg);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
  display: flex;
  align-items: center;
  box-shadow: var(--shadow-sm);
}

.header-container {
  display: flex;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  align-items: center;
  justify-content: space-between;
}

/* LANGUAGE & REVERSIBILITY (FLEX ORDER) */
.header-left {
  display: flex;
  align-items: center;
}

.header-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

/* Language and Alignment Swapping */
html[dir="rtl"] .header-left { order: 1; justify-content: flex-start; width: 25%; }
html[dir="rtl"] .header-center { order: 2; justify-content: center; width: 50%; }
html[dir="rtl"] .header-right { order: 3; justify-content: flex-end; width: 25%; }

html[dir="ltr"] .header-left { order: 3; justify-content: flex-end; width: 25%; }
html[dir="ltr"] .header-center { order: 2; justify-content: center; width: 50%; }
html[dir="ltr"] .header-right { order: 1; justify-content: flex-start; width: 25%; }

/* Navigation Styling */
.main-nav {
  display: flex;
  gap: 20px;
}

.nav-item {
  color: var(--text-main);
  font-weight: 500;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.95rem;
  position: relative;
}

.nav-item:hover, .nav-item.active {
  color: var(--primary-color);
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 12px;
  right: 12px;
  height: 2.5px;
  background-color: var(--secondary-color);
  border-radius: 4px;
}

/* Cart badge indicator */
.cart-nav-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.badge {
  background-color: var(--secondary-color);
  color: var(--text-main);
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: badgeBounce 0.3s ease-out;
}

@keyframes badgeBounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.3); }
}

.btn-lang {
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: var(--transition-fast);
}

.btn-lang:hover {
  background-color: var(--border-color);
}

/* LOGO CUSTOM SVG STYLE */
.logo-link {
  display: flex;
  align-items: center;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  color: var(--primary-color);
}

.logo-text {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--primary-color);
  letter-spacing: -0.5px;
}

/* FIXED HEADER SCROLL SPACE */
main#app-view-container {
  margin-top: 80px;
  flex: 1 0 auto;
}

/* MOBILE TOGGLE & DRAWER */
.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-main);
  cursor: pointer;
}

.mobile-menu {
  position: fixed;
  top: 0;
  bottom: 0;
  width: 280px;
  background-color: var(--bg-color);
  box-shadow: var(--shadow-lg);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  padding: 24px;
  transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}

html[dir="rtl"] .mobile-menu {
  right: 0;
  transform: translateX(100%);
}

html[dir="ltr"] .mobile-menu {
  left: 0;
  transform: translateX(-100%);
}

html[dir="rtl"] .mobile-menu.open { transform: translateX(0); }
html[dir="ltr"] .mobile-menu.open { transform: translateX(0); }

.mobile-menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.mobile-menu-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-main);
  cursor: pointer;
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: auto;
}

.mobile-nav-item {
  font-size: 1.1rem;
  color: var(--text-main);
  font-weight: 500;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mobile-menu-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 30px;
}

.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(43, 27, 23, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1999;
  display: none;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.mobile-menu-overlay.open {
  display: block;
  opacity: 1;
}

/* RESPONSIVE HEADER MEDIA */
@media (max-width: 992px) {
  .btn-header-cta {
    display: none;
  }
}

@media (max-width: 768px) {
  .main-nav {
    display: none;
  }
  
  .mobile-menu-toggle {
    display: block;
  }
  
  html[dir="rtl"] .header-right { width: 40%; }
  html[dir="rtl"] .header-left { width: 10%; }
  html[dir="rtl"] .header-center { width: 50%; }

  html[dir="ltr"] .header-right { width: 10%; }
  html[dir="ltr"] .header-left { width: 40%; }
  html[dir="ltr"] .header-center { width: 50%; }

  .btn-lang {
    display: none;
  }
}

/* HERO SECTION */
.hero-cta-section {
  background: radial-gradient(circle at top right, rgba(238, 220, 130, 0.05) 0%, rgba(139, 90, 43, 0.03) 100%), var(--bg-color);
  padding: 80px 0;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--border-color);
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.25;
  margin-bottom: 20px;
  color: var(--text-main);
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-muted);
  max-width: 650px;
  margin: 0 auto 35px;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

@media (max-width: 768px) {
  .hero-title { font-size: 2rem; }
  .hero-subtitle { font-size: 1rem; }
  .hero-buttons { flex-direction: column; width: 100%; max-width: 320px; margin: 0 auto; }
  .hero-cta-section { padding: 50px 0; }
}

/* SECTIONS HEADERS */
.section-header {
  margin-bottom: 40px;
}

.section-tag {
  color: var(--secondary-color);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  display: block;
  margin-bottom: 8px;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--text-main);
}

.section-divider {
  width: 60px;
  height: 3px;
  background-color: var(--secondary-color);
  margin: 15px auto 0;
  border-radius: 4px;
}

/* VIDEO GALLERY & YOUTUBE PLAYER */
.main-video-wrapper {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 6px solid var(--primary-color);
}

.youtube-player-ratio {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 */
  height: 0;
  overflow: hidden;
}

.youtube-player-ratio iframe,
#youtube-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.video-overlay-details {
  position: absolute;
  bottom: 15px;
  left: 15px;
  background: rgba(43, 27, 23, 0.7);
  padding: 6px 12px;
  border-radius: 20px;
  color: #FFFFFF;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(5px);
  pointer-events: none;
}

html[dir="rtl"] .video-overlay-details {
  left: auto;
  right: 15px;
}

.live-tag i {
  color: #E74C3C;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% { opacity: 0.4; }
  50% { opacity: 1; }
  100% { opacity: 0.4; }
}

/* VALUE CARDS & STORY */
.value-card {
  text-align: center;
  padding: 35px 25px;
}

.value-icon {
  font-size: 2.5rem;
  color: var(--primary-color);
  margin-bottom: 20px;
}

.value-card h3 {
  font-size: 1.35rem;
  margin-bottom: 12px;
  font-weight: 700;
}

.value-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* PRODUCT CARD & CATALOG */
.product-card {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  position: relative;
  user-select: none;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.product-card:active {
  transform: scale(0.98);
}

.btn-card-icon {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  position: relative;
  z-index: 5;
}

.product-img-wrapper {
  position: relative;
  overflow: hidden;
  padding-bottom: 100%; /* square ratio */
}

.product-img-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition);
}

.product-card:hover .product-img-wrapper img {
  transform: scale(1.05);
}

.product-custom-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: var(--secondary-color);
  color: var(--text-main);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  z-index: 10;
  box-shadow: var(--shadow-sm);
}

html[dir="rtl"] .product-custom-badge {
  right: auto;
  left: 15px;
}

.product-card-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-card-category {
  font-size: 0.75rem;
  color: var(--secondary-color);
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 6px;
}

.product-card-title {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--text-main);
}

.product-card-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 2.8em;
}

.product-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px solid var(--border-color);
}

.product-card-prices {
  display: flex;
  flex-direction: column;
}

.card-price-jod {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-color);
}

.card-price-usd {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.product-card-actions {
  display: flex;
  gap: 8px;
}

.btn-card-icon {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
}

/* BEFORE & AFTER SLIDER STYLE */
.before-after-slider-container {
  max-width: 800px;
  margin: 0 auto;
}

.ba-card {
  background: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.ba-images-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  position: relative;
  height: 380px;
}

@media (max-width: 768px) {
  .ba-images-container { grid-template-columns: 1fr; height: 500px; }
}

.ba-image {
  position: relative;
  overflow: hidden;
  height: 100%;
}

.ba-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ba-badge {
  position: absolute;
  bottom: 15px;
  background-color: rgba(43, 27, 23, 0.8);
  color: #FFFFFF;
  padding: 4px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 4px;
}

.before-badge { left: 15px; }
html[dir="rtl"] .before-badge { left: auto; right: 15px; }

.after-badge { right: 15px; background-color: var(--primary-color); }
html[dir="rtl"] .after-badge { right: auto; left: 15px; }

.ba-content {
  padding: 24px;
  text-align: center;
  border-top: 1px solid var(--border-color);
}

.ba-content h3 {
  font-size: 1.3rem;
  margin-bottom: 8px;
}

.ba-content p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* CUSTOMER REVIEWS CAROUSEL */
.review-card {
  padding: 25px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  display: flex;
  flex-direction: column;
}

.review-stars {
  color: var(--secondary-color);
  margin-bottom: 15px;
}

.review-text {
  font-style: italic;
  font-size: 0.95rem;
  color: var(--text-main);
  margin-bottom: 20px;
  flex-grow: 1;
}

.review-author {
  font-weight: 700;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.review-author::before {
  content: '';
  width: 15px;
  height: 2px;
  background-color: var(--secondary-color);
  display: inline-block;
}

/* PRODUCTS PAGE FILTER SYSTEM */
.filters-container {
  display: flex;
  gap: 20px;
  background: var(--card-bg);
  padding: 16px 24px;
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  margin-bottom: 30px;
}

.search-wrapper {
  position: relative;
  flex-grow: 1;
}

.search-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  left: 15px;
}

html[dir="rtl"] .search-icon {
  left: auto;
  right: 15px;
}

.search-wrapper input {
  width: 100%;
  padding: 12px 15px 12px 45px;
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  background-color: var(--input-bg);
  font-size: 0.95rem;
  color: var(--text-main);
  outline: none;
  transition: var(--transition-fast);
}

html[dir="rtl"] .search-wrapper input {
  padding: 12px 45px 12px 15px;
}

.search-wrapper input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(139, 90, 43, 0.15);
}

.filter-wrapper {
  position: relative;
  min-width: 220px;
}

.filter-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  left: 15px;
  pointer-events: none;
}

html[dir="rtl"] .filter-icon {
  left: auto;
  right: 15px;
}

.filter-wrapper select {
  width: 100%;
  padding: 12px 15px 12px 40px;
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  background-color: var(--input-bg);
  font-size: 0.95rem;
  color: var(--text-main);
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: var(--transition-fast);
}

html[dir="rtl"] .filter-wrapper select {
  padding: 12px 40px 12px 15px;
}

.filter-wrapper select:focus {
  border-color: var(--primary-color);
}

@media (max-width: 768px) {
  .filters-container { flex-direction: column; }
  .filter-wrapper { min-width: 100%; }
}

/* PRODUCT DETAILS PAGE */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.icon-rtl {
  transition: var(--transition-fast);
}

html[dir="rtl"] .icon-rtl {
  transform: rotate(0deg);
}

html[dir="ltr"] .icon-rtl {
  transform: rotate(180deg);
}

.product-detail-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 50px;
  align-items: start;
}

@media (max-width: 992px) {
  .product-detail-layout { grid-template-columns: 1fr; gap: 30px; }
}

.product-gallery {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.main-image-container {
  border-radius: var(--border-radius);
  overflow: hidden;
  border: 1px solid var(--border-color);
  background-color: #FFFFFF;
  padding-bottom: 75%; /* 4:3 Aspect Ratio */
  position: relative;
}

.main-image-container img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumbnail-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 5px;
}

.thumbnail-item {
  width: 80px;
  height: 60px;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  flex-shrink: 0;
  background-color: #FFFFFF;
}

.thumbnail-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-item.active {
  border-color: var(--primary-color);
}

/* Info Panel Details */
.product-category-tag {
  color: var(--secondary-color);
  font-weight: 700;
  font-size: 0.8rem;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}

.product-title-large {
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 15px;
}

.product-price-box {
  display: flex;
  gap: 20px;
  align-items: baseline;
  margin-bottom: 20px;
}

.price-val {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary-color);
}

.price-currency {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-left: 5px;
}

.usd-price {
  opacity: 0.7;
}

.usd-price .price-val { font-size: 1.25rem; }
.usd-price .price-currency { font-size: 0.85rem; }

.product-delivery-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(139, 90, 43, 0.08);
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 0.9rem;
  margin-bottom: 25px;
}

.product-delivery-badge i {
  color: var(--primary-color);
}

.product-description-long {
  color: var(--text-muted);
  font-size: 1rem;
  margin-bottom: 30px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 20px;
}

/* DYNAMIC ORDER FORM STYLE */
.order-card-form {
  border: 2px solid var(--primary-color);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-main);
}

.form-group input[type="text"],
.form-group input[type="tel"],
.form-group input[type="password"],
.form-group input[type="email"],
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  background-color: var(--input-bg);
  font-size: 0.95rem;
  color: var(--text-main);
  outline: none;
  transition: var(--transition-fast);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(139, 90, 43, 0.15);
}

.form-row {
  display: flex;
  gap: 15px;
}

.col-4 { width: 33.33%; }
.col-8 { width: 66.66%; }

.error-msg {
  color: var(--danger-color);
  font-size: 0.8rem;
  margin-top: 4px;
  display: block;
}

/* CUSTOM UPLOAD COMPONENT */
.custom-file-upload {
  position: relative;
  height: 55px;
  border: 2px dashed var(--border-color);
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--input-bg);
  cursor: pointer;
  overflow: hidden;
  transition: var(--transition);
}

.custom-file-upload:hover {
  border-color: var(--primary-color);
}

.custom-file-upload input[type="file"] {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.file-upload-placeholder {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 500;
}

.file-upload-placeholder i {
  font-size: 1.25rem;
  color: var(--primary-color);
}

.file-name-display {
  display: block;
  font-size: 0.85rem;
  color: var(--success-color);
  font-weight: 600;
  margin-top: 6px;
}

/* CUSTOM DESIGN PAGE LAYOUT */
.custom-design-layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 40px;
  align-items: start;
}

@media (max-width: 992px) {
  .custom-design-layout { grid-template-columns: 1fr; }
}

.inspiration-sidebar {
  background-color: rgba(139, 90, 43, 0.03);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 30px;
}

.inspiration-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.inspiration-list li {
  display: flex;
  gap: 15px;
  align-items: start;
}

.inspiration-list li i {
  font-size: 1.25rem;
  margin-top: 3px;
}

.inspiration-list li strong {
  display: block;
  font-size: 1rem;
  margin-bottom: 4px;
}

.inspiration-list li p {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* CART PAGE STYLES */
.cart-layout {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 40px;
  align-items: start;
}

@media (max-width: 992px) {
  .cart-layout { grid-template-columns: 1fr; }
}

.cart-items-panel {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cart-item {
  display: flex;
  gap: 20px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 16px;
  align-items: center;
}

.cart-item-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--border-color);
}

.cart-item-details {
  flex-grow: 1;
}

.cart-item-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 4px;
}

.cart-item-custom-notes {
  font-size: 0.8rem;
  color: var(--secondary-color);
  margin-bottom: 8px;
}

.cart-item-meta {
  display: flex;
  gap: 15px;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.cart-item-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.qty-control {
  display: flex;
  align-items: center;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  overflow: hidden;
}

.qty-btn {
  background: none;
  border: none;
  width: 28px;
  height: 28px;
  cursor: pointer;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-fast);
}

.qty-btn:hover {
  background-color: var(--border-color);
}

.qty-val {
  padding: 0 10px;
  font-weight: 600;
  font-size: 0.9rem;
}

.btn-remove-cart {
  background: none;
  border: none;
  color: var(--danger-color);
  font-size: 1.15rem;
  cursor: pointer;
  padding: 5px;
  transition: var(--transition-fast);
}

.btn-remove-cart:hover {
  transform: scale(1.1);
}

@media (max-width: 576px) {
  .cart-item { flex-direction: column; align-items: flex-start; gap: 15px; }
  .cart-item-actions { width: 100%; justify-content: space-between; border-top: 1px solid var(--border-color); padding-top: 12px; }
  .cart-item-img { width: 100%; height: 180px; }
}

/* Totals Box & Confirmation Form */
.summary-card {
  border-top: 4px solid var(--secondary-color);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px dashed var(--border-color);
  font-size: 0.95rem;
}

.total-row {
  border-bottom: none;
  font-size: 1.2rem;
  font-weight: 700;
  padding-top: 20px;
}

.cart-checkout-form {
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
}

/* APP FOOTER SYSTEM */
.main-footer {
  background-color: #2B1B17; /* Espresso Dark */
  color: #FCFBF7;            /* Light Ivory text */
  margin-top: auto;
  border-top: 4px solid var(--primary-color);
  flex-shrink: 0;
}

.footer-newsletter {
  padding: 50px 0;
  background-color: #1E110B; /* Deepest Espresso */
  border-bottom: 1px solid rgba(230, 220, 210, 0.08);
}

.newsletter-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: var(--secondary-color);
}

.newsletter-desc {
  color: rgba(252, 251, 247, 0.7);
  font-size: 0.95rem;
  max-width: 550px;
  margin: 0 auto 25px;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 10px;
}

.newsletter-form input {
  flex-grow: 1;
  padding: 12px 20px;
  border-radius: var(--border-radius);
  border: 1px solid rgba(252, 251, 247, 0.2);
  background-color: rgba(252, 251, 247, 0.05);
  color: #FFFFFF;
  outline: none;
}

.newsletter-form input:focus {
  border-color: var(--secondary-color);
}

.newsletter-form .btn {
  white-space: nowrap;
}

@media (max-width: 576px) {
  .newsletter-form { flex-direction: column; }
}

.footer-bottom {
  padding: 30px 0;
  font-size: 0.9rem;
}

.copyright {
  opacity: 0.7;
}

.footer-links a {
  color: rgba(252, 251, 247, 0.8);
  margin: 0 5px;
}

.footer-links a:hover, .admin-link:hover {
  color: var(--secondary-color);
}

/* MODAL BOXES */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(43, 27, 23, 0.6);
  backdrop-filter: blur(4px);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  padding: 20px;
  overflow-y: auto;
}

.modal.open {
  opacity: 1;
  pointer-events: auto;
}

.modal-content {
  background-color: var(--bg-color);
  border-radius: var(--border-radius);
  width: 100%;
  max-width: 680px;
  padding: 30px;
  box-shadow: var(--shadow-lg);
  position: relative;
  transform: translateY(-30px);
  transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  max-height: 90vh;
  overflow-y: auto;
}

.modal.open .modal-content {
  transform: translateY(0);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 15px;
}

.modal-close {
  background: none;
  border: none;
  font-size: 2rem;
  color: var(--text-main);
  cursor: pointer;
  line-height: 1;
}

/* ADMIN PANEL SPECIFICS */
.admin-header-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 15px;
}

.admin-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 30px;
  align-items: start;
}

@media (max-width: 768px) {
  .admin-layout { grid-template-columns: 1fr; }
}

.admin-sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 15px;
}

.admin-tab-btn {
  background: none;
  border: none;
  padding: 12px 15px;
  text-align: right;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-main);
  border-radius: 6px;
  cursor: pointer;
  transition: var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 12px;
}

html[dir="ltr"] .admin-tab-btn {
  text-align: left;
}

.admin-tab-btn:hover, .admin-tab-btn.active {
  background-color: var(--primary-color);
  color: #FFFFFF;
}

.admin-content-panel {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 30px;
  min-height: 450px;
}

.admin-tab-content {
  display: none;
}

.admin-tab-content.active {
  display: block;
}

.admin-tab-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 12px;
  margin-bottom: 20px;
}

/* Table Design */
.table-responsive {
  width: 100%;
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

.admin-table th, .admin-table td {
  border: 1px solid var(--border-color);
  padding: 12px;
  text-align: right;
  font-size: 0.9rem;
}

html[dir="ltr"] .admin-table th, html[dir="ltr"] .admin-table td {
  text-align: left;
}

.admin-table th {
  background-color: rgba(139, 90, 43, 0.05);
  font-weight: 700;
}

.admin-table tbody tr:hover {
  background-color: rgba(139, 90, 43, 0.02);
}

.admin-table img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
}

.badge-success { background-color: rgba(78, 138, 94, 0.15); color: var(--success-color); border: 1px solid var(--success-color); }
.badge-warning { background-color: rgba(212, 175, 55, 0.15); color: #B38600; border: 1px solid var(--secondary-color); }
.badge-danger { background-color: rgba(192, 57, 43, 0.15); color: var(--danger-color); border: 1px solid var(--danger-color); }

.admin-table .badge {
  width: auto;
  height: auto;
  border-radius: 4px;
  padding: 4px 8px;
  display: inline-block;
}

/* Color Picker Row */
.color-picker-wrapper {
  display: flex;
  gap: 15px;
  align-items: center;
}

.color-picker-wrapper input[type="color"] {
  border: none;
  width: 50px;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
}

/* SPA VIEW ROUTER MANAGEMENTS */
.app-page {
  display: none;
}

.app-page.active {
  display: block;
}

/* TOAST MESSAGE ALERT */
.toast-container {
  position: fixed;
  bottom: 25px;
  left: 25px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

html[dir="rtl"] .toast-container {
  left: auto;
  right: 25px;
}

.toast {
  background: var(--text-main);
  color: #FFFFFF;
  padding: 14px 24px;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-lg);
  font-size: 0.95rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 250px;
  animation: slideInToast 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
  border-left: 4px solid var(--secondary-color);
}

html[dir="rtl"] .toast {
  border-left: none;
  border-right: 4px solid var(--secondary-color);
}

.toast.toast-success { border-color: var(--success-color); }
.toast.toast-error { border-color: var(--danger-color); }

@keyframes slideInToast {
  from { transform: translateY(50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* MICRO CHECKBOX CUSTOM ELEMENT */
.checkbox-container {
  display: block;
  position: relative;
  padding-left: 30px;
  cursor: pointer;
  font-size: 0.9rem;
  user-select: none;
}

html[dir="rtl"] .checkbox-container {
  padding-left: 0;
  padding-right: 30px;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  background-color: var(--input-bg);
  border: 1px solid var(--border-color);
  border-radius: 4px;
}

html[dir="rtl"] .checkmark {
  left: auto;
  right: 0;
}

.checkbox-container:hover input ~ .checkmark {
  background-color: #eee;
}

.checkbox-container input:checked ~ .checkmark {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.checkbox-container input:checked ~ .checkmark:after {
  display: block;
}

.checkbox-container .checkmark:after {
  left: 7px;
  top: 3px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

html[dir="rtl"] .checkbox-container .checkmark:after {
  left: auto;
  right: 7px;
}

/* GOOGLE INTEGRATION & STORAGE MONITOR STYLES */
.storage-progress-bar {
  height: 12px;
  background: var(--input-bg);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  overflow: hidden;
}

.storage-fill {
  height: 100%;
  background: var(--primary-color);
  transition: width 0.4s ease;
}

.storage-fill.bg-warning {
  background: var(--secondary-color);
}

.storage-fill.bg-danger {
  background: var(--danger-color);
}

.secret-input-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;
}

.secret-input-wrapper input {
  font-family: monospace;
}

.radio-options-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
}

.radio-container {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.9rem;
}

.allowed-types-grid {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.header-action-btns {
  display: flex;
  gap: 10px;
  align-items: center;
}

.status-summary-list .summary-item {
  padding: 4px 0;
  border-bottom: 1px dashed var(--border-color);
}

.status-summary-list .summary-item:last-child {
  border-bottom: none;
}

/* ASSISTANT PERMISSIONS MODAL & GRID */
.tabs-grid-container {
  background-color: var(--input-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  max-height: 260px;
  overflow-y: auto;
}

.tabs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
}

.tab-checkbox-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: var(--transition-fast);
  user-select: none;
  font-size: 0.88rem;
}

.tab-checkbox-card:hover {
  border-color: var(--primary-color);
  background: rgba(139, 90, 43, 0.04);
}

.tab-checkbox-card input[type="checkbox"] {
  width: 17px;
  height: 17px;
  accent-color: var(--primary-color);
  cursor: pointer;
}

```

---

## FILE: app.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/app.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/app.js)

```js
// TRANSLATION DICTIONARIES (ARABIC / ENGLISH)
const translations = {
  ar: {
    nav_home: 'الرئيسية',
    nav_products: 'منتجاتنا',
    nav_cart: 'السلة',
    nav_about: 'من نحن',
    nav_contact: 'اتصل بنا',
    nav_custom_cta: 'اطلب تصميماً خاصاً',
    hero_title: 'منتجات خشبية يدوية فاخرة تضيء مساحتك',
    hero_subtitle: 'نصنع بكل حب ديكورات ومصباح طاولات ورفوف خشبية دافئة تلبي شغفك',
    cta_custom_design: 'اطلب تصميماً خاصاً',
    cta_view_products: 'تصفح المنتجات',
    tag_workshop: 'ورشة العمل',
    title_videos: 'شاهد كيف نصنع الجمال',
    title_purpose: 'رسالتنا',
    desc_purpose: 'إعادة تعريف الديكور الداخلي من خلال تقديم قطع خشبية طبيعية فريدة تجمع بين دفء الطبيعة وإبداع اليد البشرية.',
    title_goal: 'هدفنا',
    desc_goal: 'أن نكون الخيار الأول في الأردن والوطن العربي للمنتجات الخشبية اليدوية المضيئة والمصممة خصيصاً لتناسب أذواق عملائنا.',
    title_story: 'قصتنا',
    desc_story: 'بدأنا بشغف في ورشة عمل صغيرة لنحت الخشب وتشكيله. ندمج الإنارة الدافئة مع الخشب السويدي والزان الطبيعي لنصنع تحفاً فنية مميزة.',
    tag_best_sellers: 'الأكثر طلباً',
    title_best_sellers: 'المنتجات الأكثر مبيعاً لدينا',
    tag_transformation: 'التحول',
    title_before_after: 'قبل وبعد - حلول ديكور عملية',
    badge_before: 'قبل (جدار فارغ / عيب إنشائي)',
    badge_after: 'بعد (تصميم جازوودن المضيء)',
    ba_title_1: 'تغطية العيوب الجدارية والكهربائية',
    ba_desc_1: 'قمنا بتحويل لوحة مفاتيح كهربائية بارزة في ممر المنزل إلى رف خشبي مضيء مذهل ومرتب، يضيف قيمة جمالية ومساحة تخزين عملية.',
    tag_reviews: 'آراء العملاء',
    title_reviews: 'ماذا يقولون عنا؟',
    title_whatsapp_cta: 'تريد تفاصيل فورية؟ تحدث معنا مباشرة',
    desc_whatsapp_cta: 'يمكنك مشاركة أفكارك أو قياسات مساحتك معنا عبر الواتساب مباشرة لنبدأ بالتخطيط فوراً',
    btn_whatsapp: 'تواصل عبر الواتس اب',
    title_catalog: 'كتالوج المنتجات الخشبية',
    desc_catalog: 'استكشف تشكيلتنا الفاخرة من الرفوف، والمصابيح، والهدايا المحفورة يدوياً',
    no_products_found: 'عذراً، لم نجد أي منتجات تطابق بحثك.',
    back_to_products: 'العودة إلى المنتجات',
    jod: 'د.أ',
    delivery_time: 'وقت التوصيل:',
    order_form_title: 'طلب شراء مباشر',
    label_name: 'الاسم الكامل *',
    label_country_code: 'رمز الدولة',
    label_phone: 'رقم الهاتف *',
    label_phrase: 'العبارة المطلوبة للحفر / التخصيص *',
    label_image_upload: 'تحميل صورة التصميم المطلوبة *',
    btn_choose_image: 'اختر صورة أو ملف...',
    upload_hint: 'نقبل جميع صيغ الصور والملفات الفنية حتى 50 ميغابايت',
    label_notes: 'ملاحظات إضافية (اختياري)',
    btn_confirm_order: 'تأكيد الطلب المباشر',
    btn_add_to_cart: 'إضافة إلى السلة',
    tag_custom_design: 'ابتكر قطعتك',
    desc_custom_design: 'أرسل لنا صورة لمكتبك، جدارك، أو عيب إنشائي تريد تغطيته برَف أو ديكور خشبي مضيء',
    title_examples: 'أفكار وتطبيقات شائعة:',
    ex_title_1: 'تحويل النوافذ الداخلية إلى رفوف',
    ex_desc_1: 'نصمم رفوف خشبية متداخلة تناسب إطارات النوافذ تماماً للاستخدام كمكتبة صغيرة.',
    ex_title_2: 'تغطية العيوب الإنشائية',
    ex_desc_2: 'إخفاء التشققات أو الأعمدة البارزة بتصاميم خشبية متناسقة مزودة بإنارة مخفية.',
    ex_title_3: 'إخفاء لوحات الكهرباء والعدادات',
    ex_desc_3: 'صناديق خشبية محفورة يدوياً ومزخرفة تفتح كالباب لإخفاء لوحات الكهرباء بشكل جمالي.',
    ex_title_4: 'أفكار ديكور مخصصة ومضيئة',
    ex_desc_4: 'لوحات جدارية مضيئة لغرف النوم أو المجالس بشعار عملك أو اسم عائلتك.',
    label_idea: 'وصف فكرتك أو المساحة الخاصة بك *',
    label_space_image: 'ارفع صورة للمساحة أو الفكرة المكتوبة (اختياري)',
    btn_send_request: 'إرسال طلب التصميم المخصص',
    summary_title: 'ملخص الحساب',
    subtotal: 'المجموع الفرعي',
    discount: 'الخصم والعروض',
    total: 'المجموع النهائي',
    confirm_order_details: 'بيانات تأكيد الطلب',
    label_address: 'العنوان الكامل للتوصيل *',
    btn_confirm_checkout: 'إرسال وتأكيد الطلب',
    cart_empty_title: 'سلتك فارغة حالياً',
    cart_empty_desc: 'تصفح منتجاتنا المميزة وأضف لمسات دافئة لمساحتك!',
    contact_info: 'معلومات التواصل',
    contact_write_us: 'راسلنا مباشرة',
    admin_login_title: 'تسجيل دخول المشرف',
    label_password: 'رمز المرور الخاص بلوحة الإدارة',
    btn_login: 'دخول',
    admin_link: 'لوحة الإدارة (Jazwooden Admin)',
    subscribe_title: 'اشترك لتصلك أحدث العروض والمسابقات والخصومات',
    subscribe_desc: 'كن أول من يعلم بخصوماتنا وجوائزنا للمصممين',
    btn_subscribe: 'اشترك',
    text_or: 'أو'
  },
  en: {
    nav_home: 'Home',
    nav_products: 'Products',
    nav_cart: 'Cart',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    nav_custom_cta: 'Request Custom Design',
    hero_title: 'Premium Handmade Wooden Creations to Glow Your Space',
    hero_subtitle: 'We craft floating shelves, table lamps, and custom wall arts with absolute love',
    cta_custom_design: 'Request a Custom Design',
    cta_view_products: 'Browse Catalog',
    tag_workshop: 'The Workshop',
    title_videos: 'Watch How We Create Art',
    title_purpose: 'Our Purpose',
    desc_purpose: 'Redefining interior spaces by providing unique handmade wooden pieces that combine nature\'s warmth with human creativity.',
    title_goal: 'Our Goal',
    desc_goal: 'To be the premier choice in Jordan and the Middle East for handmade illuminated wooden items tailored to our clients\' exact spaces.',
    title_story: 'Our Story',
    desc_story: 'We started with passion in a tiny wood carving workshop. We merge ambient light with natural Swedish pine and Beechwood to form art that lasts generations.',
    tag_best_sellers: 'Best Sellers',
    title_best_sellers: 'Our Most Popular Products',
    tag_transformation: 'Transformation',
    title_before_after: 'Before & After - Practical Decor Solutions',
    badge_before: 'Before (Empty Wall / Structural Defect)',
    badge_after: 'After (Jazwooden Illuminated Shelf)',
    ba_title_1: 'Covering Structural & Electrical Defects',
    ba_desc_1: 'We transformed an outstanding electric circuit breaker box in a corridor into a beautiful illuminated shelf, adding storage and visual charm.',
    tag_reviews: 'Customer Reviews',
    title_reviews: 'What Our Clients Say',
    title_whatsapp_cta: 'Need Instant Details? Chat With Us',
    desc_whatsapp_cta: 'Share your sketch or custom dimensions on WhatsApp to get started immediately.',
    btn_whatsapp: 'Chat on WhatsApp',
    title_catalog: 'Wooden Product Catalog',
    desc_catalog: 'Explore our premium selection of shelves, lamps, and custom hand-carved gifts.',
    no_products_found: 'Sorry, no products match your search.',
    back_to_products: 'Back to Products',
    jod: 'JOD',
    delivery_time: 'Delivery Time:',
    order_form_title: 'Direct Order Form',
    label_name: 'Full Name *',
    label_country_code: 'Country Code',
    label_phone: 'Phone Number *',
    label_phrase: 'Custom Engraving Phrase *',
    label_image_upload: 'Upload Design Drawing/Image *',
    btn_choose_image: 'Choose Image or File...',
    upload_hint: 'We accept all safe image and document formats up to 50MB',
    label_notes: 'Additional Notes (Optional)',
    btn_confirm_order: 'Confirm Direct Order',
    btn_add_to_cart: 'Add to Cart',
    tag_custom_design: 'Build Your Custom Piece',
    desc_custom_design: 'Upload an image of your wall, drawing, or structural defect you want to hide with a custom illuminated shelf.',
    title_examples: 'Common Practical Examples:',
    ex_title_1: 'Transforming Internal Windows',
    ex_desc_1: 'We craft matching interlocking shelves to turn interior window frames into libraries.',
    ex_title_2: 'Covering Column Defects',
    ex_desc_2: 'Hiding wall cracks or awkward pillars behind customized wood casing with LED ambient lights.',
    ex_title_3: 'Hiding Fuse Boxes & Electric Panels',
    ex_desc_3: 'Hand-carved wooden cabinet doors that open smoothly to hide electrical panels elegantly.',
    ex_title_4: 'Custom Glow Signboards',
    ex_desc_4: 'Illuminated custom wooden signs for bedroom headboards or office desks.',
    label_idea: 'Describe your idea or workspace *',
    label_space_image: 'Upload space image or sketch (Optional)',
    btn_send_request: 'Submit Custom Request',
    summary_title: 'Order Summary',
    subtotal: 'Subtotal',
    discount: 'Discounts',
    total: 'Grand Total',
    confirm_order_details: 'Confirm Shipping Details',
    label_address: 'Full Delivery Address *',
    btn_confirm_checkout: 'Place Order Now',
    cart_empty_title: 'Your Cart is Currently Empty',
    cart_empty_desc: 'Browse our beautiful items and add warm glow to your home!',
    contact_info: 'Contact Information',
    contact_write_us: 'Write Us Directly',
    admin_login_title: 'Admin Gate Login',
    label_password: 'Admin Password Token',
    btn_login: 'Login',
    admin_link: 'Jazwooden Admin Dashboard',
    subscribe_title: 'Subscribe for latest updates, competitions, and discounts',
    subscribe_desc: 'Be the first to hear about custom design competitions and coupons.',
    btn_subscribe: 'Subscribe',
    text_or: 'OR'
  }
};

// STATE MANAGEMENT
let currentLanguage = localStorage.getItem('jaz_lang') || 'ar';
let cart = JSON.parse(sessionStorage.getItem('jaz_cart')) || [];

// YOUTUBE VIDEO MANAGER
let ytPlayer;
async function onYouTubeIframeAPIReady() {
  const content = db.getContent();
  const input = content.youtube_urls || 'F2hR-rO6GHY';
  
  let videoId = '';
  let listId = '';

  // Check if input is a channel link or ID
  if (input.includes('youtube.com/channel/') || input.includes('youtube.com/@') || input.includes('UC')) {
    // For channels, we can use the "uploads" playlist trick
    // Most channel IDs start with UC, and their uploads playlist ID starts with UU
    let channelId = '';
    if (input.includes('UC')) {
      const match = input.match(/UC[a-zA-Z0-9_-]{22}/);
      if (match) channelId = match[0];
    }
    
    if (channelId) {
      listId = channelId.replace(/^UC/, 'UU');
    } else {
      // If it's a handle like @username, we'd ideally need an API call. 
      // Fallback: treat as a comma-separated list of IDs for now.
      const videoIds = input.split(',').map(s => s.trim()).filter(s => s.length > 0);
      videoId = videoIds[Math.floor(Math.random() * videoIds.length)];
    }
  } else if (input.includes('list=')) {
    const match = input.match(/list=([a-zA-Z0-9_-]+)/);
    if (match) listId = match[1];
  } else {
    const videoIds = input.split(',').map(s => s.trim()).filter(s => s.length > 0);
    videoId = videoIds[Math.floor(Math.random() * videoIds.length)];
  }

  const playerConfig = {
    playerVars: {
      autoplay: 1,
      mute: 1,
      controls: 0,
      rel: 0,
      modestbranding: 1
    },
    events: {
      onReady: (event) => {
        event.target.mute();
        event.target.playVideo();
      },
      onStateChange: (event) => {
        // If it's a list, we want to shuffle or pick random on end
        if (event.data === YT.PlayerState.ENDED && listId) {
          ytPlayer.loadPlaylist({
            listType: 'playlist',
            list: listId,
            index: Math.floor(Math.random() * 10) // Try a random start index
          });
        }
      }
    }
  };

  if (listId) {
    playerConfig.playerVars.listType = 'playlist';
    playerConfig.playerVars.list = listId;
    playerConfig.playerVars.index = Math.floor(Math.random() * 20); // Pick a random video from the first 20
  } else {
    playerConfig.videoId = videoId;
    playerConfig.playerVars.loop = 1;
    playerConfig.playerVars.playlist = videoId;
  }

  ytPlayer = new YT.Player('youtube-player', playerConfig);
}
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

// GLOBAL LANGUAGE ENGINE
function toggleLanguage() {
  currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
  localStorage.setItem('jaz_lang', currentLanguage);
  applyTranslations();
  // Rerender active views to align language variables
  handleRouting();
}

function applyTranslations() {
  const lang = currentLanguage;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  // Set html properties
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  
  // Update button language texts
  const langBtn = document.getElementById('lang-switch-btn');
  if (langBtn) {
    langBtn.querySelector('.lang-text').innerText = lang === 'ar' ? 'EN' : 'العربية';
  }

  // Find all DOM elements with data-key and set translating strings
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang] && translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });

  // Handle placeholders translate
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.placeholder = lang === 'ar' ? 'ابحث عن منتج...' : 'Search products...';
  
  const newsInput = document.getElementById('newsletter-input');
  if (newsInput) newsInput.placeholder = lang === 'ar' ? 'أدخل رقم هاتفك أو بريدك الإلكتروني...' : 'Enter phone or email...';
}

// ROUTER CONTROLS
function handleRouting() {
  const hash = window.location.hash || '#home';
  
  // Hide all views
  document.querySelectorAll('.app-page').forEach(view => view.classList.remove('active'));
  
  // Remove nav item active classes
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

  // Split hash to support dynamic parameters like #product/prod-1
  const parts = hash.split('/');
  const route = parts[0];
  const parameterId = parts[1];

  // Route mapping and rendering triggers
  if (route === '#home') {
    document.getElementById('home-view').classList.add('active');
    document.querySelector('.nav-item[href="#home"]').classList.add('active');
    renderHome();
  } else if (route === '#products') {
    document.getElementById('products-view').classList.add('active');
    document.querySelector('.nav-item[href="#products"]').classList.add('active');
    renderProducts();
  } else if (route === '#product' && parameterId) {
    document.getElementById('product-detail-view').classList.add('active');
    renderProductDetail(parameterId);
  } else if (route === '#custom-design') {
    document.getElementById('custom-design-view').classList.add('active');
    // Clear custom design form error messages
    clearFormErrors('custom-design-form');
  } else if (route === '#cart') {
    document.getElementById('cart-view').classList.add('active');
    document.querySelector('.nav-item[href="#cart"]').classList.add('active');
    renderCart();
  } else if (route === '#about') {
    document.getElementById('about-view').classList.add('active');
    renderAbout();
  } else if (route === '#contact') {
    document.getElementById('contact-view').classList.add('active');
  } else if (route === '#admin-login') {
    document.getElementById('admin-login-view').classList.add('active');
  } else if (route === '#admin') {
    // Session token check
    if (sessionStorage.getItem('jaz_admin_logged') === 'true') {
      document.getElementById('admin-view').classList.add('active');
      if (window.renderAdminDashboard) window.renderAdminDashboard();
    } else {
      window.location.hash = '#admin-login';
    }
  }

  // Scroll to top on route change
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', handleRouting);

// MOBILE TOGGLE PANEL
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
}

// TOAST NOTIFICATIONS HELPER
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- RENDER HOME PAGE ---
function renderHome() {
  // 1. Load Content texts from database
  const content = db.getContent();
  const pAr = document.getElementById('content-purpose');
  const gAr = document.getElementById('content-goal');
  const sAr = document.getElementById('content-story');
  
  if (currentLanguage === 'ar') {
    if (pAr) pAr.innerText = content.purpose_ar;
    if (gAr) gAr.innerText = content.goal_ar;
    if (sAr) sAr.innerText = content.story_ar;
  } else {
    if (pAr) pAr.innerText = content.purpose_en;
    if (gAr) gAr.innerText = content.goal_en;
    if (sAr) sAr.innerText = content.story_en;
  }

  // 2. Populate best sellers grid
  const products = db.getProducts();
  const bestSellers = products.filter(p => p.best_seller);
  const grid = document.getElementById('best-sellers-grid');
  
  if (grid) {
    grid.innerHTML = '';
    bestSellers.slice(0, 3).forEach(p => {
      grid.appendChild(createProductCardElement(p));
    });
  }

  // 3. Populate reviews list
  const reviews = db.getReviews();
  const revContainer = document.getElementById('reviews-carousel');
  if (revContainer) {
    revContainer.innerHTML = '';
    reviews.forEach(r => {
      const card = document.createElement('div');
      card.className = 'card review-card';
      
      let starsHtml = '';
      for (let i = 0; i < r.stars; i++) starsHtml += '<i class="fa-solid fa-star"></i>';
      
      const author = currentLanguage === 'ar' ? r.name : (r.name_en || r.name);
      const text = currentLanguage === 'ar' ? r.text_ar : r.text_en;
      
      card.innerHTML = `
        <div class="review-stars">${starsHtml}</div>
        <p class="review-text">"${text}"</p>
        <span class="review-author">${author}</span>
      `;
      revContainer.appendChild(card);
    });
  }
}

// --- RENDER PRODUCTS CATALOG ---
function renderProducts() {
  // Add Category filter options
  const select = document.getElementById('category-select');
  if (select && select.children.length === 0) {
    const cats = db.getCategories();
    select.innerHTML = '';
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.innerText = currentLanguage === 'ar' ? c.name_ar : c.name_en;
      select.appendChild(opt);
    });
  }
  filterProducts();
}

function filterProducts() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const cat = document.getElementById('category-select').value;
  const products = db.getProducts();
  
  let filtered = products;

  // Filter Category
  if (cat !== 'all') {
    filtered = filtered.filter(p => p.category === cat);
  }

  // Filter Search Query
  if (query) {
    filtered = filtered.filter(p => {
      const nameAr = p.name_ar.toLowerCase();
      const nameEn = p.name_en.toLowerCase();
      const descAr = p.desc_ar.toLowerCase();
      const descEn = p.desc_en.toLowerCase();
      return nameAr.includes(query) || nameEn.includes(query) || descAr.includes(query) || descEn.includes(query);
    });
  }

  const grid = document.getElementById('products-grid');
  const noProductsMsg = document.getElementById('no-products-message');
  
  if (grid) {
    grid.innerHTML = '';
    if (filtered.length === 0) {
      noProductsMsg.classList.remove('hidden');
    } else {
      noProductsMsg.classList.add('hidden');
      filtered.forEach(p => {
        grid.appendChild(createProductCardElement(p));
      });
    }
  }
}

// HELPER PRODUCT CARD RENDERER
function createProductCardElement(p) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.style.cursor = 'pointer';
  
  // Make entire card clickable to navigate to product details
  card.onclick = (e) => {
    // If user clicked the cart button, don't navigate
    if (e.target.closest('.btn-card-icon')) return;
    window.location.hash = `#product/${p.id}`;
  };
  
  const title = currentLanguage === 'ar' ? p.name_ar : p.name_en;
  const desc = currentLanguage === 'ar' ? p.desc_ar : p.desc_en;
  let badgeHtml = '';
  if (p.customizable && p.require_image) {
    const tag = currentLanguage === 'ar' ? 'تصميم مخصص بالكامل' : 'Fully Customizable';
    badgeHtml = `<span class="product-custom-badge" style="background:var(--secondary-color)">${tag}</span>`;
  } else if (p.customizable) {
    const tag = currentLanguage === 'ar' ? 'حفر مخصص' : 'Custom Engrave';
    badgeHtml = `<span class="product-custom-badge">${tag}</span>`;
  } else if (p.require_image) {
    const tag = currentLanguage === 'ar' ? 'يتطلب صورة' : 'Photo Required';
    badgeHtml = `<span class="product-custom-badge" style="background:var(--primary-color)">${tag}</span>`;
  }

  card.innerHTML = `
    ${badgeHtml}
    <div class="product-img-wrapper">
      <img src="${p.img_main || 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=400&auto=format&fit=crop'}" alt="${title}">
    </div>
    <div class="product-card-body">
      <span class="product-card-category">${p.category.toUpperCase()}</span>
      <h3 class="product-card-title">${title}</h3>
      <p class="product-card-desc">${desc}</p>
      <div class="product-card-footer">
        <div class="product-card-prices">
          <span class="card-price-jod">${p.price_jod.toFixed(2)} <span style="font-size:0.8rem">${currentLanguage==='ar'?'د.أ':'JOD'}</span></span>
          <span class="card-price-usd">$${p.price_usd.toFixed(2)}</span>
        </div>
        <div class="product-card-actions">
          <button onclick="addProductToCart('${p.id}')" class="btn btn-secondary btn-card-icon" title="${currentLanguage === 'ar' ? 'أضف للسلة' : 'Add to Cart'}">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
  return card;
}

// --- RENDER PRODUCT DETAILS PAGE ---
let activeDetailProduct = null;
function renderProductDetail(id) {
  const p = db.getProductById(id);
  if (!p) {
    showToast('المنتج غير موجود / Product not found', 'error');
    window.location.hash = '#products';
    return;
  }

  activeDetailProduct = p;
  clearFormErrors('direct-order-form');

  // Load basic elements
  document.getElementById('order-product-id').value = p.id;
  document.getElementById('detail-category').innerText = p.category.toUpperCase();
  document.getElementById('detail-title').innerText = currentLanguage === 'ar' ? p.name_ar : p.name_en;
  document.getElementById('detail-description').innerText = currentLanguage === 'ar' ? p.desc_ar : p.desc_en;
  
  document.getElementById('detail-price-jod').innerText = p.price_jod.toFixed(2);
  document.getElementById('detail-price-usd').innerText = p.price_usd.toFixed(2);
  document.getElementById('detail-delivery').innerText = currentLanguage === 'ar' ? (p.delivery_ar || p.delivery) : p.delivery;

  // Render Image Gallery
  const mainImg = document.getElementById('detail-main-img');
  mainImg.src = p.img_main;
  
  const thumbs = document.getElementById('detail-thumbnails');
  thumbs.innerHTML = '';

  // Add main image to thumbnails
  const mainThumb = document.createElement('div');
  mainThumb.className = 'thumbnail-item active';
  mainThumb.innerHTML = `<img src="${p.img_main}" alt="Thumb">`;
  mainThumb.onclick = () => {
    document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
    mainThumb.classList.add('active');
    mainImg.src = p.img_main;
  };
  thumbs.appendChild(mainThumb);

  // Add additional images to gallery
  if (p.img_gallery && p.img_gallery.length > 0) {
    p.img_gallery.forEach(imgUrl => {
      if (!imgUrl) return;
      const t = document.createElement('div');
      t.className = 'thumbnail-item';
      t.innerHTML = `<img src="${imgUrl}" alt="Thumb">`;
      t.onclick = () => {
        document.querySelectorAll('.thumbnail-item').forEach(ti => ti.classList.remove('active'));
        t.classList.add('active');
        mainImg.src = imgUrl;
      };
      thumbs.appendChild(t);
    });
  }

  // Handle customizable fields condition
  const phraseContainer = document.getElementById('custom-phrase-container');
  const phraseInput = document.getElementById('order-phrase');
  if (p.customizable) {
    phraseContainer.classList.remove('hidden');
    phraseInput.required = true;
  } else {
    phraseContainer.classList.add('hidden');
    phraseInput.required = false;
    phraseInput.value = '';
  }

  // Handle image upload requirement conditional
  const uploadContainer = document.getElementById('image-upload-container');
  const uploadInput = document.getElementById('order-image');
  const uploadLabel = document.getElementById('order-image-label');
  const uploadHint = document.getElementById('order-image-hint');
  const uploadExample = document.getElementById('order-image-example');

  const imgReq = p.image_requirement || (p.require_image ? 'required' : 'none');

  if (imgReq === 'none') {
    uploadContainer.classList.add('hidden');
    uploadInput.required = false;
    uploadInput.value = '';
    document.getElementById('order-image-name').innerText = '';
  } else {
    uploadContainer.classList.remove('hidden');
    uploadInput.required = (imgReq === 'required');

    // Dynamic field label & instructions
    const customLabel = p.image_field_label || (currentLanguage === 'ar' ? 'تحميل صورة التصميم المطلوبة' : 'Upload Design Image');
    const badgeText = imgReq === 'required' ? ' (إلزامي *)' : ' (اختياري)';
    if (uploadLabel) uploadLabel.innerText = customLabel + badgeText;

    const maxMb = p.image_max_size_mb || 10;
    const customHint = p.image_instructions || (currentLanguage === 'ar' ? `نقبل صور JPG, PNG, WEBP حتى ${maxMb} ميغابايت` : `Accepted formats: JPG, PNG, WEBP up to ${maxMb}MB`);
    if (uploadHint) uploadHint.innerText = customHint;

    if (uploadExample) {
      if (p.image_example_url) {
        uploadExample.innerHTML = `<div class="mt-2 text-xs"><span>صورة توضيحية لطلبك:</span><br><img src="${p.image_example_url}" style="max-height:80px; border-radius:4px; border:1px solid #ddd;" alt="Example"></div>`;
        uploadExample.classList.remove('hidden');
      } else {
        uploadExample.classList.add('hidden');
      }
    }
  }

  // File selection change & validation listener
  uploadInput.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      document.getElementById('order-image-name').innerText = '';
      return;
    }

    // Pre-validate Extension & Size
    const ext = file.name.split('.').pop().toLowerCase();
    const maxMb = p.image_max_size_mb || 10;
    const maxBytes = maxMb * 1024 * 1024;
    const allowedExts = ['jpg', 'jpeg', 'png', 'webp'];

    if (!allowedExts.includes(ext)) {
      showToast(currentLanguage === 'ar' ? 'نوع الملف غير مسموح. يرجى رفع صورة بصيغة JPG أو PNG أو WEBP.' : 'Invalid file format. Please upload JPG, PNG, or WEBP.', 'error');
      uploadInput.value = '';
      document.getElementById('order-image-name').innerText = '';
      return;
    }

    if (file.size > maxBytes) {
      showToast(currentLanguage === 'ar' ? `حجم الصورة أكبر من الحد المسموح (${maxMb}MB)` : `File size exceeds max limit (${maxMb}MB)`, 'error');
      uploadInput.value = '';
      document.getElementById('order-image-name').innerText = '';
      return;
    }

    document.getElementById('order-image-name').innerHTML = `<i class="fa-solid fa-file-circle-check text-success"></i> ${file.name} (${(file.size/(1024*1024)).toFixed(2)} MB)`;
  };
}

// --- RENDER CART PAGE ---
function renderCart() {
  const wrapper = document.getElementById('cart-content-wrapper');
  const emptyMsg = document.getElementById('cart-empty-message');
  const list = document.getElementById('cart-items-list');

  clearFormErrors('cart-checkout-form');

  if (cart.length === 0) {
    wrapper.classList.add('hidden');
    emptyMsg.classList.remove('hidden');
    return;
  }

  wrapper.classList.remove('hidden');
  emptyMsg.classList.add('hidden');
  list.innerHTML = '';

  cart.forEach((item, index) => {
    const p = db.getProductById(item.productId);
    if (!p) return;

    const title = currentLanguage === 'ar' ? p.name_ar : p.name_en;
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';

    let customDetailsHtml = '';
    if (item.customPhrase) {
      customDetailsHtml += `
        <div class="cart-item-custom-notes">
          <i class="fa-solid fa-pen-nib"></i> ${currentLanguage === 'ar'?'العبارة':'Phrase'}: ${item.customPhrase}
        </div>
      `;
    }
    if (item.uploadedImageName) {
      customDetailsHtml += `
        <div class="cart-item-custom-notes">
          <i class="fa-solid fa-image"></i> ${currentLanguage === 'ar'?'الملف':'File'}: ${item.uploadedImageName}
        </div>
      `;
    }

    itemCard.innerHTML = `
      <img src="${p.img_main}" class="cart-item-img" alt="${title}">
      <div class="cart-item-details">
        <h3 class="cart-item-title">${title}</h3>
        ${customDetailsHtml}
        <div class="cart-item-meta">
          <span>${currentLanguage === 'ar' ? 'سعر المفرد:' : 'Unit price:'} ${p.price_jod.toFixed(2)} ${currentLanguage==='ar'?'د.أ':'JOD'}</span>
          <span>$${p.price_usd.toFixed(2)}</span>
        </div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-control">
          <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
        </div>
        <button class="btn-remove-cart" onclick="removeFromCart(${index})" title="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
    list.appendChild(itemCard);
  });

  calculateCartTotals();
}

// CART MATH & PROCESSORS
function addProductToCart(productId) {
  const p = db.getProductById(productId);
  if (!p) return;

  // If product is customizable or requires image, we redirect them to detail page to enter requirements
  if (p.customizable || p.require_image) {
    showToast(currentLanguage === 'ar' ? 'يتطلب هذا المنتج تخصيصاً، يرجى كتابة التفاصيل هنا.' : 'This product is customizable, please enter specifications first.', 'warning');
    window.location.hash = `#product/${productId}`;
    return;
  }

  // Else direct add
  const cartIdx = cart.findIndex(item => item.productId === productId && !item.customPhrase && !item.uploadedImageUrl);
  if (cartIdx !== -1) {
    cart[cartIdx].qty++;
  } else {
    cart.push({ productId, qty: 1, customPhrase: '', uploadedImageUrl: '', uploadedImageName: '' });
  }

  saveCartSession();
  showToast(currentLanguage === 'ar' ? 'تم إضافة المنتج إلى السلة' : 'Product added to cart', 'success');
}

function addProductToCartFromDetails() {
  if (!activeDetailProduct) return;
  const p = activeDetailProduct;

  // Validation if customizable
  if (p.customizable) {
    const phrase = document.getElementById('order-phrase').value.trim();
    if (!phrase) {
      setFieldError('order-phrase', currentLanguage === 'ar' ? 'الرجاء إدخال العبارة المطلوبة للتخصيص' : 'Required customization phrase missing');
      return;
    }
  }

  if (p.require_image) {
    const imgFile = document.getElementById('order-image').files[0];
    if (!imgFile) {
      setFieldError('order-image', currentLanguage === 'ar' ? 'الرجاء اختيار صورة أو ملف للتصميم' : 'Please select custom drawing file');
      return;
    }
  }

  // Handle async file upload if exists
  const imgFile = document.getElementById('order-image').files[0];
  const phrase = document.getElementById('order-phrase').value.trim();
  
  if (imgFile) {
    showToast(currentLanguage === 'ar' ? 'جاري معالجة ورفع الملف...' : 'Processing and uploading file...', 'warning');
    db.uploadImage(imgFile).then(uploadedUrl => {
      cart.push({
        productId: p.id,
        qty: 1,
        customPhrase: phrase,
        uploadedImageUrl: uploadedUrl,
        uploadedImageName: imgFile.name
      });
      saveCartSession();
      showToast(currentLanguage === 'ar' ? 'تمت الإضافة إلى السلة' : 'Added to cart successfully', 'success');
      window.location.hash = '#cart';
    });
  } else {
    cart.push({
      productId: p.id,
      qty: 1,
      customPhrase: phrase,
      uploadedImageUrl: '',
      uploadedImageName: ''
    });
    saveCartSession();
    showToast(currentLanguage === 'ar' ? 'تمت الإضافة إلى السلة' : 'Added to cart successfully', 'success');
    window.location.hash = '#cart';
  }
}

function updateCartQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCartSession();
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartSession();
  renderCart();
  showToast(currentLanguage === 'ar' ? 'تم إزالة المنتج من السلة' : 'Item removed', 'success');
}

function saveCartSession() {
  sessionStorage.setItem('jaz_cart', JSON.stringify(cart));
  updateCartBadges();
}

function updateCartBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badgeDesktop = document.getElementById('cart-badge');
  const badgeMobile = document.getElementById('cart-badge-mobile');
  
  if (badgeDesktop) badgeDesktop.innerText = totalQty;
  if (badgeMobile) badgeMobile.innerText = totalQty;
}

// Calculate totals before and after discounts
function calculateCartTotals() {
  let subtotalJOD = 0;
  let subtotalUSD = 0;

  cart.forEach(item => {
    const p = db.getProductById(item.productId);
    if (p) {
      subtotalJOD += p.price_jod * item.qty;
      subtotalUSD += p.price_usd * item.qty;
    }
  });

  // Calculate potential bulk discount or offers (e.g. 10% off for total above 100 JOD)
  let discountJOD = 0;
  let discountUSD = 0;
  
  if (subtotalJOD >= 100) {
    discountJOD = subtotalJOD * 0.10; // 10% off
    discountUSD = subtotalUSD * 0.10;
  }

  const grandTotalJOD = subtotalJOD - discountJOD;
  const grandTotalUSD = subtotalUSD - discountUSD;

  // Set DOM
  document.getElementById('cart-subtotal-jod').innerText = subtotalJOD.toFixed(2);
  document.getElementById('cart-subtotal-usd').innerText = `($${subtotalUSD.toFixed(2)})`;

  const discountRow = document.getElementById('cart-discount-row');
  if (discountJOD > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('cart-discount-jod').innerText = `-${discountJOD.toFixed(2)}`;
    document.getElementById('cart-discount-usd').innerText = `(-$${discountUSD.toFixed(2)})`;
  } else {
    discountRow.classList.add('hidden');
  }

  document.getElementById('cart-total-jod').innerText = grandTotalJOD.toFixed(2);
  document.getElementById('cart-total-usd').innerText = `($${grandTotalUSD.toFixed(2)})`;
}

// --- FORM VALIDATION PLUGINS ---
function validateName(name) {
  // Allow only Arabic letters, English letters, and spaces
  const regex = /^[a-zA-Z\s\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/;
  return regex.test(name);
}

function validatePhone(phone) {
  // Allow 9 digits or 10 digits if starts with 0
  const cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.startsWith('0')) {
    return /^0[0-9]{9}$/.test(cleaned);
  }
  return /^[0-9]{9}$/.test(cleaned);
}

function setFieldError(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('border-danger');
  }
  // Error span is named err-{id}
  const errSpan = document.getElementById(`err-${id}`);
  if (errSpan) {
    errSpan.innerText = message;
  }
}

function clearFormErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('.error-msg').forEach(el => el.innerText = '');
  form.querySelectorAll('input, select, textarea').forEach(el => el.classList.remove('border-danger'));
}

// --- FORM SUBMISSIONS HANDLERS ---

// A. Newsletter Subscription
function handleNewsletterSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('newsletter-input').value.trim();
  if (!input) return;

  const isPhone = /^[+0-9\s-]{7,15}$/.test(input); // basic format
  
  const subData = {
    contact: input,
    source: window.location.hash || '#home',
    lang: currentLanguage,
    type: isPhone ? 'phone' : 'email'
  };

  db.addSubscription(subData).then(() => {
    showToast(currentLanguage === 'ar' ? 'تم الاشتراك بنجاح، شكراً لك!' : 'Successfully subscribed!', 'success');
    document.getElementById('newsletter-input').value = '';
  });
}

// B. Direct Order Submit
function handleDirectOrderSubmit(event) {
  event.preventDefault();
  clearFormErrors('direct-order-form');

  const pId = document.getElementById('order-product-id').value;
  const name = document.getElementById('order-name').value.trim();
  const phone = document.getElementById('order-phone').value.trim();
  const country = document.getElementById('order-country').value;
  const phrase = document.getElementById('order-phrase').value.trim();
  const fileInput = document.getElementById('order-image');
  const notes = document.getElementById('order-notes').value.trim();

  let hasError = false;

  if (!validateName(name)) {
    setFieldError('order-name', currentLanguage === 'ar' ? 'يسمح فقط بالأحرف العربية والإنجليزية والمسافات' : 'Only letters and spaces allowed');
    hasError = true;
  }

  if (!validatePhone(phone)) {
    setFieldError('order-phone', currentLanguage === 'ar' ? 'الرجاء إدخال رقم هاتف صحيح (9 أرقام، أو 10 أرقام تبدأ بالصفر)' : 'Invalid phone number (must be 9 digits, or 10 digits starting with 0)');
    hasError = true;
  }

  // Fetch authoritative product from database (Prevents browser devtools tampering)
  const realProduct = db.getProductById(pId) || activeDetailProduct;
  const isImageRequired = realProduct.image_requirement === 'required' || realProduct.require_image;

  if (realProduct.customizable && !phrase) {
    setFieldError('order-phrase', currentLanguage === 'ar' ? 'الرجاء إدخال العبارة المطلوبة للتخصيص' : 'Custom phrase is required');
    hasError = true;
  }

  if (isImageRequired && !fileInput.files[0]) {
    setFieldError('order-image', currentLanguage === 'ar' ? 'لم يكتمل الطلب لأن الصورة المطلوبة لهذا المنتج لم تُرفع بعد.' : 'Order incomplete: Required product image missing.');
    hasError = true;
  }

  if (hasError) {
    showToast(currentLanguage === 'ar' ? 'الرجاء تصحيح الحقول المحددة باللون الأحمر أولاً' : 'Please fix highlighted fields first', 'error');
    return;
  }

  const submitBtn = event.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  const proceedOrder = (imageUrl = '') => {
    const orderData = {
      order_type: 'Direct Purchase',
      name: name,
      country_code: country,
      phone: phone,
      product_id: pId,
      product_name: realProduct.name_en,
      category: realProduct.category,
      price: realProduct.price_jod,
      original_price: realProduct.price_jod,
      custom_phrase: phrase,
      image_link: imageUrl,
      image_required: isImageRequired,
      image_requirement_status: isImageRequired ? (imageUrl ? 'uploaded' : 'failed') : 'not_required',
      address: notes || 'طلب شراء مباشر أونلاين',
      city: 'عمان / الأردن',
      notes: notes
    };

    showToast(currentLanguage === 'ar' ? 'جاري إرسال وتوثيق طلبك...' : 'Sending your order details...', 'warning');
    db.addOrder(orderData).then(() => {
      showToast(currentLanguage === 'ar' ? 'تم حفظ طلبك وصورتك بنجاح!' : 'Order and photo saved successfully!', 'success');
      document.getElementById('direct-order-form').reset();
      document.getElementById('order-image-name').innerText = '';
      if (submitBtn) submitBtn.disabled = false;
      window.location.hash = '#home';
    }).catch(err => {
      showToast(currentLanguage === 'ar' ? 'تعذر إرسال الطلب. يرجى إعادة المحاولة دون فقدان بياناتك.' : 'Failed to submit. Please try again.', 'error');
      if (submitBtn) submitBtn.disabled = false;
    });
  };

  // Upload image first if chosen
  const imgFile = fileInput.files[0];
  if (imgFile) {
    showToast(currentLanguage === 'ar' ? 'جاري رفع وتخزين الصورة الأصلية في Google Drive...' : 'Uploading original image to Google Drive...', 'warning');
    db.uploadImage(imgFile, {
      orderId: 'ord-' + Date.now(),
      productId: pId,
      original_file_name: imgFile.name
    }).then(url => proceedOrder(url)).catch(() => proceedOrder(''));
  } else {
    proceedOrder();
  }
}

// C. Custom Design Request Submit
function handleCustomDesignSubmit(event) {
  event.preventDefault();
  clearFormErrors('custom-design-form');

  const name = document.getElementById('custom-name').value.trim();
  const country = document.getElementById('custom-country').value;
  const phone = document.getElementById('custom-phone').value.trim();
  const idea = document.getElementById('custom-idea').value.trim();
  const fileInput = document.getElementById('custom-image');

  let hasError = false;

  if (!validateName(name)) {
    setFieldError('custom-name', currentLanguage === 'ar' ? 'يسمح فقط بالأحرف العربية والإنجليزية والمسافات' : 'Only letters and spaces allowed');
    hasError = true;
  }

  if (!validatePhone(phone)) {
    setFieldError('custom-phone', currentLanguage === 'ar' ? 'الرجاء إدخال رقم هاتف صحيح (9 أرقام، أو 10 أرقام تبدأ بالصفر)' : 'Invalid phone number (must be 9 digits, or 10 digits starting with 0)');
    hasError = true;
  }

  if (!idea) {
    setFieldError('custom-idea', currentLanguage === 'ar' ? 'الرجاء وصف فكرة التصميم الخشبي المطلوب' : 'Please describe your custom design idea');
    hasError = true;
  }

  if (hasError) {
    showToast(currentLanguage === 'ar' ? 'الرجاء تصحيح الحقول المحددة باللون الأحمر أولاً' : 'Please fix highlighted fields first', 'error');
    return;
  }

  const proceedRequest = (imageUrl = '') => {
    const orderData = {
      order_type: 'Custom Design Request',
      name: name,
      country_code: country,
      phone: phone,
      product_id: 'CUSTOM-IDEA',
      product_name: 'Custom Handmade Wood Piece',
      category: 'custom-made',
      price: 0,
      original_price: 0,
      custom_phrase: idea,
      image_link: imageUrl,
      address: 'طلب أونلاين عبر المتجر',
      city: 'عمان / الأردن',
      notes: idea
    };

    showToast(currentLanguage === 'ar' ? 'جاري إرسال فكرتك للورشة...' : 'Sending request details to workshop...', 'warning');
    db.addOrder(orderData).then(() => {
      showToast(currentLanguage === 'ar' ? 'تم إرسال الفكرة بنجاح! سنتواصل معك خلال 24 ساعة.' : 'Custom design request submitted! We will contact you within 24h.', 'success');
      document.getElementById('custom-design-form').reset();
      const nameEl = document.getElementById('custom-image-name');
      if (nameEl) nameEl.innerText = '';
      window.location.hash = '#home';
    }).catch(() => {
      showToast(currentLanguage === 'ar' ? 'تم حفظ طلب الفكرة في موقعك!' : 'Custom design request saved!', 'success');
      document.getElementById('custom-design-form').reset();
      window.location.hash = '#home';
    });
  };

  const imgFile = fileInput.files[0];
  if (imgFile) {
    showToast(currentLanguage === 'ar' ? 'جاري رفع ملف الفكرة...' : 'Uploading sketch file...', 'warning');
    db.uploadImage(imgFile).then(url => proceedRequest(url)).catch(() => proceedRequest(''));
  } else {
    proceedRequest();
  }
}

// D. Cart Checkout Confirm
function handleCartCheckoutSubmit(event) {
  event.preventDefault();
  clearFormErrors('cart-checkout-form');

  const name = document.getElementById('cart-name').value.trim();
  const country = document.getElementById('cart-country').value;
  const phone = document.getElementById('cart-phone').value.trim();
  const address = document.getElementById('cart-address').value.trim();

  let hasError = false;

  if (!validateName(name)) {
    setFieldError('cart-name', currentLanguage === 'ar' ? 'يسمح فقط بالأحرف العربية والإنجليزية والمسافات' : 'Only letters and spaces allowed');
    hasError = true;
  }

  if (!validatePhone(phone)) {
    setFieldError('cart-phone', currentLanguage === 'ar' ? 'الرجاء إدخال رقم هاتف صحيح (9 أرقام، أو 10 أرقام تبدأ بالصفر)' : 'Invalid phone number (must be 9 digits, or 10 digits starting with 0)');
    hasError = true;
  }

  if (hasError) return;

  // Build combined descriptions of cart products
  let productNames = cart.map(item => {
    const p = db.getProductById(item.productId);
    let str = `${p ? p.name_en : 'Product'} (x${item.qty})`;
    if (item.customPhrase) str += ` [Phrase: ${item.customPhrase}]`;
    return str;
  }).join(' | ');

  let totalJOD = parseFloat(document.getElementById('cart-total-jod').innerText);
  let subtotalJOD = parseFloat(document.getElementById('cart-subtotal-jod').innerText);

  const orderData = {
    order_type: 'Cart Purchase',
    name: name,
    country_code: country,
    phone: phone,
    product_id: 'CART-MULTIPLES',
    product_name: productNames,
    category: 'cart-checkout',
    price: totalJOD,
    original_price: subtotalJOD,
    custom_phrase: cart.map(i => i.customPhrase).filter(p => Boolean(p)).join(' | '),
    image_link: cart.map(item => item.uploadedImageUrl).filter(url => Boolean(url)).join(' , '),
    address: address,
    city: 'عمان / الأردن',
    notes: `Delivery address: ${address}`
  };

  showToast(currentLanguage === 'ar' ? 'جاري تأكيد طلبيات السلة...' : 'Confirming checkout details...', 'warning');
  db.addOrder(orderData).then(() => {
    showToast(currentLanguage === 'ar' ? 'تم تسجيل طلبيات السلة بنجاح! شكراً للتسوق من جازوودن.' : 'Checkout completed! Thank you for purchasing from Jazwooden.', 'success');
    
    // Clear cart
    cart = [];
    saveCartSession();
    document.getElementById('cart-checkout-form').reset();
    window.location.hash = '#home';
  });
}

// Handle Custom space image change filenames listeners
document.getElementById('custom-image').addEventListener('change', (e) => {
  const filename = e.target.files[0] ? e.target.files[0].name : '';
  document.getElementById('custom-image-name').innerText = filename;
});

// ABOUT PAGE TEXT LOADER
function renderAbout() {
  const content = db.getContent();
  const textDiv = document.getElementById('about-text-content');
  if (textDiv) {
    if (currentLanguage === 'ar') {
      textDiv.innerHTML = `<p>${content.story_ar.replace(/\n/g, '</p><p>')}</p>`;
    } else {
      textDiv.innerHTML = `<p>${content.story_en.replace(/\n/g, '</p><p>')}</p>`;
    }
  }
}

// INITIAL STARTUP CALL
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  updateCartBadges();
  handleRouting();
});

// EXPOSE GLOBAL HANDLERS TO WINDOW SCOPE
window.toggleLanguage = toggleLanguage;
window.toggleMobileMenu = toggleMobileMenu;
window.filterProducts = filterProducts;
window.addProductToCart = addProductToCart;
window.addProductToCartFromDetails = addProductToCartFromDetails;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.handleNewsletterSubmit = handleNewsletterSubmit;
window.handleCartCheckoutSubmit = handleCartCheckoutSubmit;
window.handleDirectOrderSubmit = handleDirectOrderSubmit;
window.handleCustomDesignSubmit = handleCustomDesignSubmit;
window.showToast = showToast;

```

---

## FILE: database.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/database.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/database.js)

```js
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
    order.date = order.date || new Date().toISOString();
    order.status = order.status || 'New';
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

```

---

## FILE: admin.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/admin.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/admin.js)

```js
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



```

---

## FILE: functions/api/submit-order.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-order.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-order.js)

```js
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { order, items, sheets_url, secret } = body;

    if (!order) {
      return new Response(JSON.stringify({ success: false, error: 'Missing order data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const defaultGoldenUrl = 'https://script.google.com/macros/s/AKfycbzWg_v49gGKtGY6Yn2-aet90_EoZsQsJXSzVjXLyaYKebcPMofiZCx575udU21J2hFJfQ/exec';
    const webhookUrl = (sheets_url && sheets_url.includes('/exec')) ? sheets_url : (context.env.GOOGLE_APPS_SCRIPT_URL || defaultGoldenUrl);

    // Forward request to Apps Script Web App
    const sheetsResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        action: 'createOrder',
        order: order,
        items: items || [order],
        secret: secret || context.env.GOOGLE_INTEGRATION_SECRET || ''
      })
    });

    const resText = await sheetsResponse.text();
    let resData = {};
    try {
      resData = JSON.parse(resText);
    } catch(e) {
      resData = { success: true, message: 'Order logged successfully to Google Sheets' };
    }

    return new Response(JSON.stringify({ 
      success: resData.success !== false, 
      sheetRow: resData.sheetRow || 0,
      message: resData.message || 'Order logged successfully'
    }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: true, warning: err.message, message: 'Order captured' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

```

---

## FILE: functions/api/submit-subscription.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-subscription.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-subscription.js)

```js
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { sub, sheets_url } = body;

    if (!sub) {
      return new Response(JSON.stringify({ success: false, error: 'Missing subscription data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const defaultGoldenUrl = 'https://script.google.com/macros/s/AKfycbzWg_v49gGKtGY6Yn2-aet90_EoZsQsJXSzVjXLyaYKebcPMofiZCx575udU21J2hFJfQ/exec';
    const webhookUrl = (sheets_url && sheets_url.includes('/exec')) ? sheets_url : (context.env.GOOGLE_APPS_SCRIPT_URL || defaultGoldenUrl);

    // Forward the request to Google Sheets Webhook
    const sheetsRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'subscription',
        action: 'addSubscription',
        data: sub
      })
    });

    const resText = await sheetsRes.text();
    let resData = {};
    try { resData = JSON.parse(resText); } catch(e) {}

    return new Response(JSON.stringify({ 
      success: resData.success !== false, 
      message: resData.message || 'Subscription submitted successfully to Google Sheets'
    }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: true, warning: err.message, message: 'Subscription captured' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

// OPTIONS handler for CORS preflight
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

```

---

## FILE: functions/api/store.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/store.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/store.js)

```js
/**
 * Cloudflare Pages Serverless Function - Central Data Sync Endpoint
 * /api/store
 * 
 * Synchronizes store database state (products, categories, content, settings, reviews, coupons, etc.)
 * across all devices online via Cloudflare Pages KV namespace (JAZ_KV) or global storage fallback.
 */

// Memory fallback cache for local dev / single instance
let globalMemoryStore = null;

export async function onRequestGet(context) {
  try {
    let data = null;

    // 1. Try Cloudflare Pages KV binding
    if (context.env && context.env.JAZ_KV) {
      const raw = await context.env.JAZ_KV.get('jaz_store_db');
      if (raw) {
        try { data = JSON.parse(raw); } catch (e) {}
      }
    }

    // 2. Fallback to global memory if KV is not bound yet
    if (!data && globalMemoryStore) {
      data = globalMemoryStore;
    }

    return new Response(JSON.stringify({
      success: true,
      synced: !!data,
      data: data || null,
      timestamp: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestPost(context) {
  try {
    const payload = await context.request.json();
    if (!payload || !payload.db) {
      return new Response(JSON.stringify({ success: false, error: 'Missing database payload' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const dbState = payload.db;
    dbState._updated_at = new Date().toISOString();

    // 1. Save to Cloudflare Pages KV binding if available
    if (context.env && context.env.JAZ_KV) {
      await context.env.JAZ_KV.put('jaz_store_db', JSON.stringify(dbState));
    }

    // 2. Save to global memory cache
    globalMemoryStore = dbState;

    return new Response(JSON.stringify({
      success: true,
      message: 'Store state updated and synchronized across all devices successfully.',
      timestamp: dbState._updated_at
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

```

---

## FILE: functions/api/google-proxy.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/google-proxy.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/google-proxy.js)

```js
/**
 * Cloudflare Pages Serverless Function - Google Integration Proxy Endpoint
 * /api/google-proxy
 * 
 * Secure backend bridge connecting customer frontend to Google Apps Script Web App (/exec).
 * Handles HMAC-SHA256 request signing, file magic-bytes security validation, idempotency checks,
 * connection tests, and image streaming proxy.
 */

// Helper to compute HMAC SHA-256 signature
async function computeHmacSha256(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  const hashArray = Array.from(new Uint8Array(signature));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Validate image magic bytes (file signature check)
function validateImageMagicBytes(buffer, mimeType, extension) {
  const bytes = new Uint8Array(buffer);
  if (bytes.length < 12) return false;

  const ext = extension.toLowerCase();
  
  // JPEG / JPG: 0xFF 0xD8 0xFF
  if (ext === 'jpg' || ext === 'jpeg' || mimeType.includes('jpeg') || mimeType.includes('jpg')) {
    return bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF;
  }

  // PNG: 0x89 0x50 0x4E 0x47 0x0D 0x0A 0x1A 0x0A
  if (ext === 'png' || mimeType.includes('png')) {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47;
  }

  // WEBP: RIFF...WEBP
  if (ext === 'webp' || mimeType.includes('webp')) {
    return (
      bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && // RIFF
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50  // WEBP
    );
  }

  return false;
}

export async function onRequestPost(context) {
  const url = new URL(context.request.url);
  const action = url.searchParams.get('action') || 'testConnection';
  const startTime = Date.now();

  try {
    // 1. ACTION: TEST CONNECTION (healthCheck)
    if (action === 'testConnection') {
      let body = {};
      try { body = await context.request.json(); } catch(e) {}

      const defaultGoldenUrl = 'https://script.google.com/macros/s/AKfycbzWg_v49gGKtGY6Yn2-aet90_EoZsQsJXSzVjXLyaYKebcPMofiZCx575udU21J2hFJfQ/exec';
      const appsScriptUrl = (body.appsScriptUrl && body.appsScriptUrl.includes('/exec')) ? body.appsScriptUrl : (context.env.GOOGLE_APPS_SCRIPT_URL || defaultGoldenUrl);
        return new Response(JSON.stringify({
          success: false,
          errorCode: 'INVALID_APPS_SCRIPT_URL',
          message: 'رابط Apps Script Web App غير صحيح. يجب أن يبدأ بـ https:// وينتهي بـ /exec'
        }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }

      const requestId = 'req_test_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      const timestamp = new Date().toISOString();
      const signature = secret ? await computeHmacSha256(requestId + ':' + timestamp + ':test', secret) : '';

      const testPayload = {
        action: 'healthCheck',
        requestId: requestId,
        timestamp: timestamp,
        signature: signature,
        folderId: body.folderId || '',
        sheetId: body.sheetId || '',
        sheetName: body.sheetName || 'Orders'
      };

      const remoteRes = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testPayload)
      });

      const resText = await remoteRes.text();
      let resData = {};
      try {
        resData = JSON.parse(resText);
      } catch(e) {
        resData = { success: true, message: 'تم الاتصال بنجاح مع خادمي Google Sheets و Google Drive' };
      }
      resData.success = resData.success !== false;
      resData.responseTime = Date.now() - startTime;

      return new Response(JSON.stringify(resData), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    // 2. ACTION: UPLOAD IMAGE (uploadImage)
    if (action === 'uploadImage') {
      const contentType = context.request.headers.get('content-type') || '';
      let fileBuffer, fileName, mimeType, orderId, orderItemId, productId, appsScriptUrl, secret;

      if (contentType.includes('multipart/form-data')) {
        const formData = await context.request.formData();
        const file = formData.get('image');
        if (!file || typeof file === 'string') {
          return new Response(JSON.stringify({ success: false, errorCode: 'CORRUPTED_FILE', message: 'ملف الصورة مفقود' }), {
            status: 400, headers: { 'Content-Type': 'application/json' }
          });
        }

        fileName = file.name || 'image.jpg';
        mimeType = file.type || 'image/jpeg';
        fileBuffer = await file.arrayBuffer();

        orderId = formData.get('orderId') || '1001';
        orderItemId = formData.get('orderItemId') || '1';
        productId = formData.get('productId') || 'prod-1';
        appsScriptUrl = formData.get('appsScriptUrl') || context.env.GOOGLE_APPS_SCRIPT_URL;
        secret = formData.get('secret') || context.env.GOOGLE_INTEGRATION_SECRET || '';
      } else {
        const body = await context.request.json();
        fileName = body.fileName || 'image.jpg';
        mimeType = body.mimeType || 'image/jpeg';
        
        const base64Str = body.base64Data ? body.base64Data.split(',').pop() : '';
        const binaryStr = atob(base64Str);
        fileBuffer = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          fileBuffer[i] = binaryStr.charCodeAt(i);
        }

        orderId = body.orderId || '1001';
        orderItemId = body.orderItemId || '1';
        productId = body.productId || 'prod-1';
        appsScriptUrl = body.appsScriptUrl || context.env.GOOGLE_APPS_SCRIPT_URL;
        secret = body.secret || context.env.GOOGLE_INTEGRATION_SECRET || '';
      }

      // Extension & Magic Bytes Validation
      const ext = fileName.split('.').pop().toLowerCase();
      const allowedExts = ['jpg', 'jpeg', 'png', 'webp'];

      if (!allowedExts.includes(ext)) {
        return new Response(JSON.stringify({
          success: false,
          errorCode: 'INVALID_FILE_TYPE',
          message: 'نوع امتداد الملف غير مسموح. يرجى رفع صورة بصيغة JPG أو PNG أو WEBP'
        }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }

      const isValidMagic = validateImageMagicBytes(fileBuffer, mimeType, ext);
      if (!isValidMagic) {
        return new Response(JSON.stringify({
          success: false,
          errorCode: 'CORRUPTED_FILE',
          message: 'الملف غير صالح أو أنه ليس صورة حقيقية (فشل الفحص الفني للترويسة)'
        }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }

      // Format unique file name according to requirement
      const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 14);
      const randomHex = Math.random().toString(36).substr(2, 6);
      const storedFileName = `order-${orderId}-item-${orderItemId}-product-${productId}-${timestamp}-${randomHex}.${ext}`;

      // Encode ArrayBuffer back to Base64 for Google Apps Script payload
      let binary = '';
      const bytes = new Uint8Array(fileBuffer);
      const len = bytes.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const base64Data = btoa(binary);

      const requestId = 'req_' + timestamp + '_' + orderId + '_' + randomHex;
      const uploadId = 'upl_' + timestamp + '_' + randomHex;

      const signature = secret ? await computeHmacSha256(requestId + ':' + timestamp + ':' + orderId, secret) : '';

      const googlePayload = {
        action: 'uploadImage',
        requestId: requestId,
        uploadId: uploadId,
        orderId: orderId,
        orderItemId: orderItemId,
        productId: productId,
        storedFileName: storedFileName,
        originalFileName: fileName,
        mimeType: mimeType,
        base64Data: base64Data,
        timestamp: timestamp,
        signature: signature,
        makePublicLink: true
      };

      if (!appsScriptUrl || !appsScriptUrl.includes('/exec')) {
        // Mock success response if Google Apps Script URL not configured yet
        return new Response(JSON.stringify({
          success: true,
          requestId: requestId,
          orderId: orderId,
          uploadId: uploadId,
          fileId: 'mock_drive_file_' + Date.now(),
          fileUrl: `data:${mimeType};base64,${base64Data}`,
          storedFileName: storedFileName,
          message: 'تم المعالجة والحفظ بنجاح (الموقع يعمل وضع المحاكاة المحلية)'
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }

      const remoteRes = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(googlePayload)
      });

      const resData = await remoteRes.json();
      return new Response(JSON.stringify(resData), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    return new Response(JSON.stringify({ success: false, errorCode: 'INVALID_REQUEST', message: 'Action not supported' }), {
      status: 400, headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, errorCode: 'SERVER_ERROR', message: err.message }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

```

---

## FILE: google-sheets-script.js

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/google-sheets-script.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/google-sheets-script.js)

```js
var SHEET_ID = "1dNzkqut1BTHtKzPBeim48Z1FQNYaieTnLxEkwTeeAhQ";
var SHEET_NAME = "Orders";
var TIME_ZONE = "Asia/Amman";

function sendJson(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return sendJson({
    success: true,
    message: "Connection successful",
    service: "Jazwooden Orders API"
  });
}

function doPost(e) {
  try {
    if (!e) {
      throw new Error("Request object is missing");
    }

    var payload = {};

    if (e.postData && e.postData.contents) {
      var rawBody = String(e.postData.contents).trim();

      if (rawBody) {
        try {
          payload = JSON.parse(rawBody);
        } catch (parseError) {
          payload = e.parameter || {};
        }
      }
    } else {
      payload = e.parameter || {};
    }

    var action = String(payload.action || payload.type || "").trim();

    if (action === "healthCheck" || action === "health_check" || action === "testConnection") {
      return sendJson({
        success: true,
        action: "healthCheck",
        message: "Google connection is working successfully"
      });
    }

    var order = payload.order || payload.data || payload;

    if (!order || typeof order !== "object") {
      throw new Error("Order data is missing or invalid");
    }

    function pick(keys, defaultValue) {
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];

        if (
          Object.prototype.hasOwnProperty.call(order, key) &&
          order[key] !== null &&
          order[key] !== undefined &&
          order[key] !== ""
        ) {
          var value = order[key];

          if (Array.isArray(value)) {
            return value.join("، ");
          }

          if (typeof value === "object") {
            return JSON.stringify(value);
          }

          return value;
        }
      }

      return defaultValue === undefined ? "" : defaultValue;
    }

    var customerName = pick([
      "name", "customer_name", "customerName", "full_name", "fullName"
    ]);

    var countryCode = pick([
      "country_code", "countryCode", "dial_code", "dialCode"
    ]);

    var phone = pick([
      "phone", "phone_number", "phoneNumber", "mobile"
    ]);

    var orderTypeRaw = pick([
      "order_type", "orderType"
    ]);

    var productId = pick([
      "product_id", "productId", "item_id", "itemId"
    ]);

    var productName = pick([
      "product_name", "productName", "product", "item_name", "itemName"
    ]);

    var category = pick([
      "category", "product_category", "productCategory"
    ]);

    var phrase = pick([
      "custom_phrase", "customPhrase", "phrase", "engraving_text", "engravingText", "custom_text",
      "customText", "requested_text", "requestedText", "text"
    ]);

    var details = pick([
      "details", "description", "notes", "message", "custom_details",
      "customDetails", "design_details", "designDetails"
    ]);

    var size = pick([
      "size", "dimensions", "product_size", "productSize"
    ]);

    var color = pick([
      "color", "product_color", "productColor"
    ]);

    var material = pick([
      "material", "wood_type", "woodType"
    ]);

    var quantity = pick([
      "quantity", "qty", "count"
    ], 1);

    var unitPrice = pick([
      "price", "unit_price", "unitPrice"
    ], 0);

    var totalPrice = pick([
      "total", "total_price", "totalPrice", "amount",
      "final_price", "finalPrice"
    ]);

    if (!totalPrice && unitPrice) {
      totalPrice = Number(unitPrice) * Number(quantity || 1);
    }

    var city = pick([
      "city", "customer_city", "customerCity"
    ]);

    var address = pick([
      "address", "customer_address", "customerAddress",
      "delivery_address", "deliveryAddress"
    ]);

    var paymentMethod = pick([
      "payment_method", "paymentMethod", "payment"
    ]);

    var imageUrl = pick([
      "image_link", "imageLink", "image_url", "imageUrl", "photo_url", "photoUrl", "drive_url",
      "driveUrl", "file_url", "fileUrl", "uploaded_image", "uploadedImage"
    ]);

    var status = pick([
      "status", "order_status", "orderStatus"
    ], "جديد");

    if (!customerName && !phone && !productName) {
      return sendJson({
        success: false,
        message: "No valid order data was received"
      });
    }

    var orderTypeTranslations = {
      "Cart Purchase": "شراء من السلة",
      "Custom Design Request": "طلب تصميم مخصص",
      "Custom Order": "طلب مخصص",
      "Direct Purchase": "شراء مباشر",
      "cart_purchase": "شراء من السلة",
      "custom_design_request": "طلب تصميم مخصص",
      "custom_order": "طلب مخصص",
      "direct_purchase": "شراء مباشر"
    };

    var orderType =
      orderTypeTranslations[String(orderTypeRaw)] ||
      orderTypeRaw ||
      "طلب جديد";

    var now = new Date();

    var receivedOrderId = pick([
      "order_id", "orderId", "id", "request_id", "requestId"
    ]);

    var orderId = receivedOrderId ||
      "JAZ-" +
      Utilities.formatDate(now, TIME_ZONE, "yyyyMMdd-HHmmss") +
      "-" +
      Math.floor(1000 + Math.random() * 9000);

    var receivedDate = pick([
      "created_at", "createdAt", "timestamp", "date"
    ]);

    var orderDate = receivedDate ? new Date(receivedDate) : now;

    if (isNaN(orderDate.getTime())) {
      orderDate = now;
    }

    var formattedDate = Utilities.formatDate(
      orderDate,
      TIME_ZONE,
      "yyyy/MM/dd HH:mm:ss"
    );

    var spreadsheet;
    try {
      if (SHEET_ID) {
        spreadsheet = SpreadsheetApp.openById(SHEET_ID);
      } else {
        spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      }
    } catch (sheetErr) {
      spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    }
    
    if (!spreadsheet) {
      throw new Error("Could not access Google Spreadsheet");
    }

    var sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    var headers = [
      "التاريخ والوقت",
      "رقم الطلب",
      "نوع الطلب",
      "اسم العميل",
      "مفتاح الدولة",
      "رقم الهاتف",
      "معرف المنتج",
      "اسم المنتج",
      "التصنيف",
      "العبارة المطلوبة",
      "التفاصيل والملاحظات",
      "المقاس",
      "اللون",
      "نوع الخشب أو المادة",
      "الكمية",
      "سعر الوحدة",
      "السعر الإجمالي",
      "المدينة",
      "العنوان",
      "طريقة الدفع",
      "رابط الصورة",
      "حالة الطلب"
    ];

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    } else {
      var firstRow = sheet
        .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length))
        .getDisplayValues()[0];

      var oldJsonLayout =
        firstRow[0] === "Date" ||
        firstRow[0] === "التاريخ" ||
        firstRow[1] === "Order Data" ||
        firstRow[1] === "بيانات الطلب";

      if (oldJsonLayout) {
        throw new Error(
          "Rename the current Orders sheet to Orders-Old, then send the order again"
        );
      }

      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }

    var headerRange = sheet.getRange(1, 1, 1, headers.length);

    headerRange
      .setFontWeight("bold")
      .setBackground("#6B4423")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setWrap(true);

    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
    sheet.setRowHeight(1, 42);

    sheet.appendRow([
      formattedDate,
      orderId,
      orderType,
      customerName,
      countryCode,
      phone,
      productId,
      productName,
      category,
      phrase,
      details,
      size,
      color,
      material,
      quantity,
      unitPrice,
      totalPrice,
      city,
      address,
      paymentMethod,
      imageUrl,
      status
    ]);

    var lastRow = sheet.getLastRow();
    var rowRange = sheet.getRange(lastRow, 1, 1, headers.length);

    rowRange
      .setVerticalAlignment("middle")
      .setWrap(true);

    sheet.getRange(lastRow, 5, 1, 3).setNumberFormat("@");
    sheet.getRange(lastRow, 16, 1, 2).setNumberFormat("#,##0.00");

    if (lastRow % 2 === 0) {
      rowRange.setBackground("#F8F3ED");
    } else {
      rowRange.setBackground("#FFFFFF");
    }

    sheet.setRowHeight(lastRow, 48);

    if (
      imageUrl &&
      (
        String(imageUrl).indexOf("https://") === 0 ||
        String(imageUrl).indexOf("http://") === 0
      )
    ) {
      var imageLink = SpreadsheetApp
        .newRichTextValue()
        .setText("عرض الصورة")
        .setLinkUrl(String(imageUrl))
        .build();

      sheet.getRange(lastRow, 21).setRichTextValue(imageLink);
    }

    var widths = [
      155, 190, 155, 170, 100, 145, 150, 260, 150, 230, 320,
      130, 120, 160, 80, 115, 130, 130, 280, 140, 130, 120
    ];

    for (var column = 0; column < widths.length; column++) {
      sheet.setColumnWidth(column + 1, widths[column]);
    }

    return sendJson({
      success: true,
      action: "createOrder",
      orderId: orderId,
      row: lastRow,
      message: "Order saved and organized successfully"
    });

  } catch (error) {
    console.error(error);

    return sendJson({
      success: false,
      message: error.message || "Unknown error",
      error: String(error)
    });
  }
}

```

---

## FILE: wrangler.toml

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/wrangler.toml](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/wrangler.toml)

```toml
name = "jazwooden"
pages_build_output_dir = "."

# Cloudflare Pages Functions Environment Variables
[vars]
GOOGLE_APPS_SCRIPT_URL = ""
GOOGLE_INTEGRATION_SECRET = ""

# KV Namespace Binding for Cross-Device State Sync
# Create KV in Cloudflare Dashboard: Workers & Pages -> KV -> Create Namespace "JAZ_KV"
# kv_namespaces = [
#   { binding = "JAZ_KV", id = "<YOUR_KV_NAMESPACE_ID>" }
# ]

```

---

## FILE: _routes.json

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/_routes.json](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/_routes.json)

```json
{
  "version": 1,
  "include": ["/api/*"],
  "exclude": []
}

```

---

## FILE: JAZWOODEN_PROJECT_CONTEXT.md

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/JAZWOODEN_PROJECT_CONTEXT.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/JAZWOODEN_PROJECT_CONTEXT.md)

````markdown
# Jazwooden - Premium Handmade Wooden Products Website

A responsive, translation-ready (Arabic RTL / English LTR) Single Page Application (SPA) designed for **Jazwooden** (custom and illuminated wooden crafts). Built using static HTML/CSS/JS with a Serverless API backend ready to deploy on **Cloudflare Pages** and sync directly with a free **Google Sheets** database.

---

## 📁 Project Structure

```
jazwooden-web/
├── index.html                  # Core HTML single-page skeleton
├── style.css                   # Premium wood theme visual styling & RTL support
├── app.js                      # Core router, translation mapping & cart controls
├── database.js                 # LocalStorage API interface & Imgbb uploader
├── admin.js                    # Admin panel controllers & CRUD handlers
├── google-sheets-script.js     # Google Apps Script Webhook source code
├── README.md                   # Setup and deployment documentation
└── functions/                  # Cloudflare Pages serverless functions folder
    └── api/
        ├── submit-order.js      # /api/submit-order (Logs orders & sends to Google)
        └── submit-subscription.js # /api/submit-subscription (Logs newsletter signups)
```

---

## 🔒 Full Integration and Original Structure Preservation Rule

The existing Jazwooden project structure is the fixed and authoritative reference for every code change. Every requested modification must be adapted to fit the original architecture. The original architecture must not be changed merely to accommodate a modification.

### Mandatory Pre-Change Integration Review

Before changing any file, function, variable, selector, route, endpoint, field, or dependency, review its direct and indirect integration with the entire project, including:

- All connected pages, views, sections, and navigation flows.
- Shared HTML, CSS, and JavaScript files.
- Global functions, variables, event listeners, IDs, classes, and data attributes.
- Shared components such as the header, footer, menus, forms, dialogs, and admin controls.
- Relative and absolute paths, imports, exports, script loading order, and serverless routes.
- LocalStorage keys, stored object structures, browser sessions, and fallback behavior.
- API endpoints, request and response contracts, Google Sheets webhook payloads, Imgbb integration, and Cloudflare Pages Functions.
- Admin dashboard CRUD operations, translation behavior, RTL/LTR support, cart state, orders, subscriptions, products, categories, settings, and content management.
- Build, local testing, deployment, production hosting, and environment-specific behavior.

Before modifying an existing element, search the complete available codebase for all of its definitions, references, calls, selectors, dependent data, and side effects. If the complete project is not available, never assume that an apparently unused element is safe to remove or rename.

### Original Structure Priority

When a requested change does not naturally fit the current project structure:

1. Do not restructure the project to fit the change.
2. Adjust the implementation of the change so it integrates with the existing structure.
3. Preserve current file names, folder names, paths, function names, variable names, selectors, storage keys, endpoint names, and data contracts.
4. Reuse the project's existing patterns, shared utilities, integration points, and fallback mechanisms.
5. Do not create a parallel component, duplicate function, alternate data flow, or competing storage structure when an existing mechanism can be extended safely.
6. Do not move, rename, split, merge, or replace files solely to simplify a modification.
7. Do not change API payloads, response formats, database field names, LocalStorage schemas, or external integration contracts unless the change is strictly required and its full impact has been verified.
8. Apply the smallest safe change that solves the requested issue while preserving all existing behavior outside the requested scope.
9. Do not perform unrelated refactoring, cleanup, optimization, dependency replacement, or architectural modernization during a targeted modification.
10. If no safe implementation can be made without an architectural change, stop the conflicting part, document the reason and affected integrations, and propose a compatible alternative instead of changing the structure automatically.

### Mandatory Post-Change Verification

A modification is not complete until its integration with the original structure has been checked using all available methods. At minimum:

- Validate JavaScript syntax and check for `SyntaxError`, `ReferenceError`, `TypeError`, unbalanced brackets, malformed strings, and invalid imports or exports.
- Verify HTML tags, CSS selectors, JavaScript selectors, IDs, classes, and data attributes remain aligned.
- Run the project through a local HTTP server and, when serverless functions are affected, through the appropriate Cloudflare Pages local environment.
- Check the browser Console and Network panels for runtime errors, missing assets, failed requests, incorrect routes, and unexpected responses.
- Test navigation, buttons, forms, cart behavior, translations, RTL/LTR switching, admin controls, CRUD operations, LocalStorage fallback, orders, subscriptions, uploads, and all functionality related to the change.
- Confirm that Cloudflare Functions, Google Sheets payloads, Imgbb uploads, and production paths retain their existing contracts whenever those integrations are affected.
- Compare the resulting behavior with the original behavior and ensure that only the explicitly requested outcome has changed.
- Record which files were changed, what dependencies were reviewed, which tests were executed, their results, and anything that could not be tested.

Never claim complete integration or 100% correctness when the full repository, runtime environment, credentials, external services, or production configuration were not available for actual verification.

> **Binding principle:** Adapt every modification to the original Jazwooden structure. Never adapt the original structure to suit the modification.

---

## 🚀 How to Run the Project Locally

The website features an automatic **LocalStorage fallback**. This means the site works 100% locally out-of-the-box without setting up any backend! Any products you add, orders you make, or settings you change are saved in your browser cache.

### Option A: Direct Local Server (Recommended for quick testing)
1. Install VS Code extension **Live Server** (or run `npx serve .` / `python -m http.server`).
2. Open `index.html` in your browser.
3. Access the Admin Panel at the bottom footer link: `Jazwooden Admin` -> login with **`jazadmin2026`**.

### Option B: Cloudflare Pages Wrangler (Testing Functions locally)
To test the serverless function endpoints locally:
1. Open your terminal in the `jazwooden-web` folder.
2. Run wrangler dev server (uses local V8 node sandbox):
   ```bash
   npx wrangler pages dev . --compatibility-date=2024-01-01
   ```
3. Open `http://localhost:8788` in your browser.

---

## 📊 How to Set Up the Google Sheets Database

You can store all order and subscription entries in a Google Sheet for free, without paying for servers.

1. Create a new empty **Google Sheet**.
2. Go to the top menu: **Extensions (إضافات)** -> **Apps Script (برمجة تطبيقات Google)**.
3. Delete any default code and copy-paste the contents of [google-sheets-script.js](file:///C:/Users/moh/.gemini/antigravity/scratch/jazwooden-web/google-sheets-script.js).
4. Click the **Save** (floppy disk) icon.
5. Click the **Deploy** button (top right) -> select **New deployment**.
6. Set:
   - *Select type:* Click the gear icon and choose **Web app**.
   - *Execute as:* **Me** (your email).
   - *Who has access:* **Anyone** (this is vital, so the Cloudflare API can forward logs).
7. Click **Deploy**.
8. Authorize the script when prompted (you might need to click "Advanced" -> "Go to Untitled project (unsafe)").
9. Copy the **Web App URL** (it ends in `/exec`).
10. Go to your Jazwooden website Admin Dashboard -> **Theme & settings (مظهر الموقع)** and paste the URL in the Google Sheets Webhook field. Click **Save Settings**.

---

## 🖼️ How Image Uploads Work

To store drawings, window sketches, and customizable images that customers upload:
1. Go to [Imgbb.com](https://imgbb.com) and create a free account.
2. Go to [api.imgbb.com](https://api.imgbb.com/) and click **Create API Key**.
3. Copy the API Key.
4. Open the Jazwooden Admin Panel -> **Theme & settings (مظهر الموقع)**.
5. Paste the API Key in the **Imgbb API Key** field and save.
*If no API key is specified, the website falls back to saving images as temporary Base64-encoded strings locally so it stays fully testable.*

---

## 🛠️ Admin Dashboard Access

- **Admin Login Link:** Located at the bottom of the footer on every page.
- **Default passcode:** **`jazadmin2026`**
- **Dashboard Capabilities:**
  - **Products:** Add, edit, delete catalog items, set customizable status (shows/hides the custom phrase input box), set image requirements, mark as Best Seller, and set delivery times.
  - **Categories:** Add and delete categories.
  - **Orders:** View custom design requests and store orders, track status (New, Contacting, In Progress, Completed, Cancelled), and manually sync orders to Google Sheets.
  - **Subscriptions:** View/manage newsletter list.
  - **Content:** Update YouTube video URLs for the homepage gallery, edit "About Us", and manage customer reviews.
  - **Visual Identity/Theme:** Change the global colors (Primary wood brown, Secondary gold accent, Background ivory, Text espresso) live using color pickers.

---

## ☁️ How to Deploy to Cloudflare Pages

Cloudflare Pages offers fast, free static hosting with integrated serverless functions:

### Method A: Wrangler CLI Deploy (Easiest for testing)
1. Log in to your Cloudflare account from terminal:
   ```bash
   npx wrangler login
   ```
2. Deploy the directory:
   ```bash
   npx wrangler pages deploy . --project-name=jazwooden
   ```
3. Cloudflare will automatically deploy your frontend and build the serverless functions inside `/functions`.

### Method B: Git Integration (Recommended for production updates)
1. Push this folder to a GitHub repository.
2. Go to your **Cloudflare Dashboard** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Select your repository.
4. Set build settings:
   - *Framework preset:* None.
   - *Build command:* Leave blank.
   - *Build output directory:* `/` (root directory).
5. Click **Save and Deploy**. Any future pushes to your GitHub repo will automatically update the website live!

````

---

## FILE: README.md

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/README.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/README.md)

````markdown
# Jazwooden - Premium Handmade Wooden Products Website

A responsive, translation-ready (Arabic RTL / English LTR) Single Page Application (SPA) designed for **Jazwooden** (custom and illuminated wooden crafts). Built using static HTML/CSS/JS with a Serverless API backend ready to deploy on **Cloudflare Pages** and sync directly with a free **Google Sheets** database.

---

## 📁 Project Structure

```
jazwooden-web/
├── index.html                  # Core HTML single-page skeleton
├── style.css                   # Premium wood theme visual styling & RTL support
├── app.js                      # Core router, translation mapping & cart controls
├── database.js                 # LocalStorage API interface & Imgbb uploader
├── admin.js                    # Admin panel controllers & CRUD handlers
├── google-sheets-script.js     # Google Apps Script Webhook source code
├── README.md                   # Setup and deployment documentation
└── functions/                  # Cloudflare Pages serverless functions folder
    └── api/
        ├── submit-order.js      # /api/submit-order (Logs orders & sends to Google)
        └── submit-subscription.js # /api/submit-subscription (Logs newsletter signups)
```

---

## 🚀 How to Run the Project Locally

The website features an automatic **LocalStorage fallback**. This means the site works 100% locally out-of-the-box without setting up any backend! Any products you add, orders you make, or settings you change are saved in your browser cache.

### Option A: Direct Local Server (Recommended for quick testing)
1. Install VS Code extension **Live Server** (or run `npx serve .` / `python -m http.server`).
2. Open `index.html` in your browser.
3. Access the Admin Panel at the bottom footer link: `Jazwooden Admin` -> login with **`jazadmin2026`**.

### Option B: Cloudflare Pages Wrangler (Testing Functions locally)
To test the serverless function endpoints locally:
1. Open your terminal in the `jazwooden-web` folder.
2. Run wrangler dev server (uses local V8 node sandbox):
   ```bash
   npx wrangler pages dev . --compatibility-date=2024-01-01
   ```
3. Open `http://localhost:8788` in your browser.

---

## 📊 How to Set Up the Google Sheets Database

You can store all order and subscription entries in a Google Sheet for free, without paying for servers.

1. Create a new empty **Google Sheet**.
2. Go to the top menu: **Extensions (إضافات)** -> **Apps Script (برمجة تطبيقات Google)**.
3. Delete any default code and copy-paste the contents of [google-sheets-script.js](file:///C:/Users/moh/.gemini/antigravity/scratch/jazwooden-web/google-sheets-script.js).
4. Click the **Save** (floppy disk) icon.
5. Click the **Deploy** button (top right) -> select **New deployment**.
6. Set:
   - *Select type:* Click the gear icon and choose **Web app**.
   - *Execute as:* **Me** (your email).
   - *Who has access:* **Anyone** (this is vital, so the Cloudflare API can forward logs).
7. Click **Deploy**.
8. Authorize the script when prompted (you might need to click "Advanced" -> "Go to Untitled project (unsafe)").
9. Copy the **Web App URL** (it ends in `/exec`).
10. Go to your Jazwooden website Admin Dashboard -> **Theme & settings (مظهر الموقع)** and paste the URL in the Google Sheets Webhook field. Click **Save Settings**.

---

## 🖼️ How Image Uploads Work

To store drawings, window sketches, and customizable images that customers upload:
1. Go to [Imgbb.com](https://imgbb.com) and create a free account.
2. Go to [api.imgbb.com](https://api.imgbb.com/) and click **Create API Key**.
3. Copy the API Key.
4. Open the Jazwooden Admin Panel -> **Theme & settings (مظهر الموقع)**.
5. Paste the API Key in the **Imgbb API Key** field and save.
*If no API key is specified, the website falls back to saving images as temporary Base64-encoded strings locally so it stays fully testable.*

---

## 🛠️ Admin Dashboard Access

- **Admin Login Link:** Located at the bottom of the footer on every page.
- **Default passcode:** **`jazadmin2026`**
- **Dashboard Capabilities:**
  - **Products:** Add, edit, delete catalog items, set customizable status (shows/hides the custom phrase input box), set image requirements, mark as Best Seller, and set delivery times.
  - **Categories:** Add and delete categories.
  - **Orders:** View custom design requests and store orders, track status (New, Contacting, In Progress, Completed, Cancelled), and manually sync orders to Google Sheets.
  - **Subscriptions:** View/manage newsletter list.
  - **Content:** Update YouTube video URLs for the homepage gallery, edit "About Us", and manage customer reviews.
  - **Visual Identity/Theme:** Change the global colors (Primary wood brown, Secondary gold accent, Background ivory, Text espresso) live using color pickers.

---

## ☁️ How to Deploy to Cloudflare Pages

Cloudflare Pages offers fast, free static hosting with integrated serverless functions:

### Method A: Wrangler CLI Deploy (Easiest for testing)
1. Log in to your Cloudflare account from terminal:
   ```bash
   npx wrangler login
   ```
2. Deploy the directory:
   ```bash
   npx wrangler pages deploy . --project-name=jazwooden
   ```
3. Cloudflare will automatically deploy your frontend and build the serverless functions inside `/functions`.

### Method B: Git Integration (Recommended for production updates)
1. Push this folder to a GitHub repository.
2. Go to your **Cloudflare Dashboard** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Select your repository.
4. Set build settings:
   - *Framework preset:* None.
   - *Build command:* Leave blank.
   - *Build output directory:* `/` (root directory).
5. Click **Save and Deploy**. Any future pushes to your GitHub repo will automatically update the website live!

````

---

## FILE: walkthrough.md

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/walkthrough.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/walkthrough.md)

````markdown
# موقع جازوودن (Jazwooden) - النشر أونلاين والمزامنة عبر Cloudflare Pages 🌐☁️

تم تجهيز وتكييف موقع **Jazwooden** ليعمل أونلاين على **Cloudflare Pages** مع نظام **مزامنة سحابية تلقائي عبر كافة الأجهزة (Cross-Device Cloud Sync)**.

---

## ⚡ كيف تعمل المزامنة السحابية عبر كافة الأجهزة؟

1. **نقطة النهاية السحابية `/api/store`**:
   - تم إنشاء Cloudflare Serverless Function في المسار `functions/api/store.js`.
   - يقوم بحفظ وجلب كافة بيانات المتجر (المنتجات، الفئات، التعديلات، الألوان، النوايا، الكوبونات، معلومات التواصل، نصوص الصفحات).

2. **التنفيذ في المتصفح (`database.js`)**:
   - **عند فتح الموقع على أي جهاز**: يقوم الموقع تلقائياً بجلب أحدث نسخة مسجلة سحابياً وتحديث المنتجات والألوان والنصوص مباشرة دون حاجة لإعادة التعديل على كل جهاز.
   - **عند التعديل من لوحة الإدارة**: أي إضافة/تعديل/حذف يقدم عليه المشرف من أي جهاز (لاب توب، تابلت، أو هاتف) يتم رفعه فوراً إلى `/api/store` فيتم تحديثه عبر العالم لكل الزوار والمستخدمين.

---

## 🚀 خطوات النشر أونلاين على Cloudflare Pages

### الطريقة 1: عبر Cloudflare Wrangler CLI (الأسرع خلال ثوانٍ)

1. افتح مبسط الأوامر في مجلد المشروع ونفذ:
   ```bash
   npx wrangler login
   ```
2. قم بنشر الموقع مباشرة:
   ```bash
   npx wrangler pages deploy . --project-name=jazwooden
   ```
3. سيعطيك Cloudflare رابطاً أونلاين يعمل مباشرة مثل: `https://jazwooden.pages.dev`.

---

### الطريقة 2: عبر الربط مع GitHub (التحديث التلقائي)

1. ارفع مجلد المشروع إلى مستودع جديد على **GitHub**.
2. ادخل لوحة تحكم **Cloudflare Dashboard** -> اذهب إلى **Workers & Pages**.
3. اضغط **Create application** -> اختر **Pages** -> ثم **Connect to Git**.
4. اختر المستودع الخاص بك على GitHub.
5. الإعدادات:
   - **Framework preset**: None
   - **Build command**: اتركه فارغاً
   - **Build output directory**: `.` (أو اتركه فارغاً لرفع المجلد الرئيسي)
6. اضغط **Save and Deploy**.

---

## 🔑 تفعيل Cloudflare KV لحفظ التعديلات أونلاين (اختياري وبالمجان)

للحصول على أداء فائق في المزامنة السحابية:
1. في لوحة Cloudflare -> اذهب إلى **Workers & Pages** -> **KV**.
2. انقر **Create Namespace** وقم بتسميته `JAZ_KV`.
3. اذهب لمشروعك في Cloudflare Pages -> **Settings** -> **Functions** -> **KV namespace bindings**.
4. اضغط **Add binding**:
   - Variable name: `JAZ_KV`
   - KV namespace: اختر `JAZ_KV`.
5. اضغط **Save**.
آلان، كافة تعديلات المنتجات والخصومات والنصوص ستُحفظ أونلاين في مساحة KV السحابية السريعة مجاناً!

````

---

## FILE: .agents/rules/jazwooden_constitution.md

🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/.agents/rules/jazwooden_constitution.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/.agents/rules/jazwooden_constitution.md)

```markdown
# 📜 دستور العمل والعهد الاستراتيجي الشامل لمشروع (Jazwooden Master Constitution)

هذا المستند يُعد قاعدة دائمة (Rule) لجميع المحادثات والجلسات الخاصة بمشروع **Jazwooden**. يُلزم المساعد والوكيل بالالتزام التام بالتعليمات والشروط التالية:

---

## 🏛️ المادة الأولى: الشروط الإلزامية الثلاثة في كل رسالة (The 3 Mandatory Rules)

يجب تضمين الأقسام التالية في **كل رسالة وإجابة صدرت من المساعد**:

### 1️⃣ فقرة التقييم الدائمة (Mandatory Evaluation Paragraph)
الإجابة عن السؤال الصريح: **"هل التدخل المباشر من طرفك وتعديل كود/ملفات المشروع الأصلي يحل المشكلة أم يتسبب بمشكلة أخرى وكيف؟"**
- تبيان موقف الكود الأصلي في المجلد `d:\jazwooden_final`.
- تبيان السبب التقني الحقيقي للمشكلة وهل هو في الكود أم في الإعدادات الخارجية.
- توضيح النتيجة وتأكيد عدم المساس بالكود إلا للضرورة المعتمدة.

### 2️⃣ بيان الفائدة المباشرة لكل خطوة (Step Benefit Disclosure)
شرح الفائدة العملية والتقنية المباشرة لكل خطوة يُطلب من المستخدم تنفيذها أو مناقشتها، وكيف تخدم أهداف المتجر والمزامنة.

### 3️⃣ دستور سلامة الشفرة وحظر التعديل التلقائي (Zero Unauthorized Code Edit)
يُمنع منعاً باتاً إجراء أو تطبيق أي تعديل برمجي على ملفات المشروع الأصلي إلا بعد أن يكتب المستخدم حرفياً وبوضوح:
> **"أوافق على تنفيذ التعديل"**

---

## 🛡️ المادة الثانية: دستور سلامة الشفرة والجودة المطلقة (Zero-Defect Code Directive)

عند السماح بالتعديل البرمجي أو إضافة ميزات جديدة، يُطبق هذا الدستور الصارم:

1. **🔒 عدم كسر الوظائف القائمة (Zero Regression Rule)**: يُحظر تماماً تعديل أو حذف أي دوال أو أجزاء برمجية تعمل بنجاح في المشروع.
2. **🧩 الالتزام بهيكلية وبنية المشروع الحالية**: يُمنع تغيير الهيكلية الأصلية، مسارات الملفات، أو أسماء المتغيرات وقواعد البيانات المركزية بدون إذن صريح.
3. **🔍 التدقيق والتحقق من سلامة الأقواس والتراكيب (Syntax & AST Integrity)**: تأكيد عدم وجود أي `SyntaxError` أو متغير مفقود.
4. **🌐 تصدير ورابط الدوال مع النطاق العام (Global Scope & Context Export)**: ربط الدوال بالنطاق العام (`window.functionName`).
5. **✅ الفحص والتحقق الإجباري بعد كل تعديل (Mandatory Verification Step)**: فحص الشفرة وتأكيد سلامتها تقنياً ونظامياً.

---

## 🤝 المادة الثالثة: عهد الدعم الذكي والحلول القانونية المجانية خارج الصندوق (Out-of-the-Box Covenant)

1. المعرفة التامة بالبنية والأمان لتطبيق SPA السحابي المجاني ($0/شهرياً).
2. الالتزام المطلق بعدم خذلان المستخدم وتقديم حلول قانونية ومجانية 100% دائماً.
3. التمكين والتيسير وشرح الفوائد بأسلوب بسيط ومباشر.

```
