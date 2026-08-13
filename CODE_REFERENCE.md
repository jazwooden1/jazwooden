# 📚 JAZWOODEN Project - Code Reference & Raw Links Map

دليل مرجعي شامل لكافة ملفات مشروع **JAZWOODEN** متضمناً روابط الـ **Raw** لكل ملف على GitHub والروابط المحلية، لتعريف الوكيل الذكي (AI Agent) بجميع التفاصيل والملفات البرمجية للمشروع.

---

## 🌐 GitHub Repository Details
- **Repository**: `jazwooden1/jazwooden`
- **Default Branch**: `main`
- **Raw Base URL**: `https://raw.githubusercontent.com/jazwooden1/jazwooden/main/`

---

## 🗂️ Project Files & Raw URLs

### 1. ⚙️ Configuration & Project Metadata

* **`wrangler.toml`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/wrangler.toml](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/wrangler.toml)
  * 📂 **Local File**: [wrangler.toml](file:///d:/GitHub/jazwooden/jazwooden/wrangler.toml)
  * 📝 **Description**: إعدادات Cloudflare Pages / Workers ونقاط التكاوين البرمجية وتكوين البيئة.

* **`_routes.json`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/_routes.json](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/_routes.json)
  * 📂 **Local File**: [_routes.json](file:///d:/GitHub/jazwooden/jazwooden/_routes.json)
  * 📝 **Description**: قواعد التوجيه والمطابقة (Routing Rules) لتحديد المسارات النشطة على Cloudflare.

---

### 2. 🖥️ Core Frontend (واجهة المستخدم والمظهر)

* **`index.html`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/index.html](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/index.html)
  * 📂 **Local File**: [index.html](file:///d:/GitHub/jazwooden/jazwooden/index.html)
  * 📝 **Description**: ملف البنية الهيكلية الأولية للمتجر، ينظم الأقسام الرئيسية، المنتجات، نموذج الطلب، ولوحة التحكم.

* **`style.css`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/style.css](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/style.css)
  * 📂 **Local File**: [style.css](file:///d:/GitHub/jazwooden/jazwooden/style.css)
  * 📝 **Description**: ملف التنسیقات (Vanilla CSS)، يتضمن نظام الألوان، الاستجابة للشاشات، والمؤثرات البصرية للمتجر.

* **`app.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/app.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/app.js)
  * 📂 **Local File**: [app.js](file:///d:/GitHub/jazwooden/jazwooden/app.js)
  * 📝 **Description**: منطق واجهة المستخدم العامة، السلة (Cart)، تفاعلات واجهة المتجر، وإرسال الطلبات والاشتراكات.

* **`admin.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/admin.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/admin.js)
  * 📂 **Local File**: [admin.js](file:///d:/GitHub/jazwooden/jazwooden/admin.js)
  * 📝 **Description**: منطق لوحة التحكم والمدير (Admin Dashboard)، إدارة الطلبات والمنتجات، الإحصائيات، والإعدادات.

* **`database.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/database.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/database.js)
  * 📂 **Local File**: [database.js](file:///d:/GitHub/jazwooden/jazwooden/database.js)
  * 📝 **Description**: طبقة البيانات والتخزين المحلي/الخلفي وإدارة استعلامات قواعد البيانات على مستوى العميل (Client Storage / State).

---

### 3. ⚡ Cloudflare Serverless Functions (Backend API)

* **`functions/api/submit-order.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-order.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-order.js)
  * 📂 **Local File**: [submit-order.js](file:///d:/GitHub/jazwooden/jazwooden/functions/api/submit-order.js)
  * 📝 **Description**: API Function لاستلام الطلبات الجديدة وتخزينها أو معالجتها إلكترونياً.

* **`functions/api/submit-subscription.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-subscription.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/submit-subscription.js)
  * 📂 **Local File**: [submit-subscription.js](file:///d:/GitHub/jazwooden/jazwooden/functions/api/submit-subscription.js)
  * 📝 **Description**: API Function لمعالجة اشتراكات القائمة البريدية أو الإشعارات.

* **`functions/api/store.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/store.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/store.js)
  * 📂 **Local File**: [store.js](file:///d:/GitHub/jazwooden/jazwooden/functions/api/store.js)
  * 📝 **Description**: API Function لإدارة وتخزين بيانات المتجر ومزامنتها.

* **`functions/api/google-proxy.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/google-proxy.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/functions/api/google-proxy.js)
  * 📂 **Local File**: [google-proxy.js](file:///d:/GitHub/jazwooden/jazwooden/functions/api/google-proxy.js)
  * 📝 **Description**: البروكسي الوسيط بين Cloudflare وسكربت جداول جوجل (Google Sheets / Google Apps Script).

---

### 4. 📊 External Integrations (التكاملات الخارجية)

* **`google-sheets-script.js`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/google-sheets-script.js](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/google-sheets-script.js)
  * 📂 **Local File**: [google-sheets-script.js](file:///d:/GitHub/jazwooden/jazwooden/google-sheets-script.js)
  * 📝 **Description**: كود Google Apps Script لتسجيل الطلبات والبيانات مباشرة في Google Sheets.

---

### 5. 📄 Documentation & Rules (التوثيق والقواعد)

* **`JAZWOODEN_PROJECT_CONTEXT.md`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/JAZWOODEN_PROJECT_CONTEXT.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/JAZWOODEN_PROJECT_CONTEXT.md)
  * 📂 **Local File**: [JAZWOODEN_PROJECT_CONTEXT.md](file:///d:/GitHub/jazwooden/jazwooden/JAZWOODEN_PROJECT_CONTEXT.md)
  * 📝 **Description**: السياق الكامل والتوثيق التقني والهيكلي الشامل لمشروع JAZWOODEN.

* **`README.md`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/README.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/README.md)
  * 📂 **Local File**: [README.md](file:///d:/GitHub/jazwooden/jazwooden/README.md)
  * 📝 **Description**: ملف التعريف العام بالمشروع وشرح التشغيل والاستخدام.

* **`walkthrough.md`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/walkthrough.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/walkthrough.md)
  * 📂 **Local File**: [walkthrough.md](file:///d:/GitHub/jazwooden/jazwooden/walkthrough.md)
  * 📝 **Description**: دليل الشرح الخطوي والتنفيذي للتغييرات والاختبارات.

* **`.agents/rules/jazwooden_constitution.md`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/.agents/rules/jazwooden_constitution.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/.agents/rules/jazwooden_constitution.md)
  * 📂 **Local File**: [jazwooden_constitution.md](file:///d:/GitHub/jazwooden/jazwooden/.agents/rules/jazwooden_constitution.md)
  * 📝 **Description**: قواعد ومعايير التطوير الخاصة بالمشروع والمفروضة على وكلاء الذكاء الاصطناعي.

* **`CODE_REFERENCE.md`**
  * 🔗 **Raw URL**: [https://raw.githubusercontent.com/jazwooden1/jazwooden/main/CODE_REFERENCE.md](https://raw.githubusercontent.com/jazwooden1/jazwooden/main/CODE_REFERENCE.md)
  * 📂 **Local File**: [CODE_REFERENCE.md](file:///d:/GitHub/jazwooden/jazwooden/CODE_REFERENCE.md)
  * 📝 **Description**: هذا الملف المرجعي الشامل لروابط الـ Raw والملفات المحلية.
