# 🪵 منصة Jazwooden | دليل التشغيل والربط والنشر الإنتاجي (Production Guide)

مرحباً بك في وثيقة التشغيل الشاملة لمنصة **Jazwooden** المصممة بالكامل وفق أعلى المعايير الهندسية والإنتاجية للورشة المنزلية المتخصصة في التحف والديكورات الخشبية المضيئة والهدايا الشخصية المخصصة.

---

## 📌 1. وصف المشروع والمعمارية البرمجية

* **الواجهة الأمامية (Frontend)**: React 18 + Vite 5 + Tailwind CSS v4 مع نظام ألوان خشبي دافئ وتصميم عربي RTL تفاعلي بالكامل (Mobile First).
* **الخلفية والخوادم (Backend)**: Cloudflare Pages Serverless Functions (`/functions/api/...`) تضمن تشغيل كل الأسرار والتكاملات من جانب السيرفر حصرياً ومنع كشف أي مفاتيح API في متصفح الزائر.
* **التكاملات الرسمية (Integrations)**:
  1. **Google Sheets API v4**: لحفظ أسطر الطلبات بـ 14 عموداً مع التحديث التلقائي لحالة الواتساب وتخزين المعرف الفريد.
  2. **Google Drive API v3**: لإنشاء مجلدات فرعية ورسائل الرفع وتخزين صور عملاء الورشة وحفظ الروابط العامة.
  3. **Meta WhatsApp Business Cloud API v18.0**: لتوجيه قوالب التوثيق والتأكيد الرسمية للعملاء برقم الطلب وتحديث الحالات.
  4. **نظام المحاكاة الآمن (Mock Mode)**: تشغيل تلقائي آمن يضمن عمل المنصة وتجربة كافة الميزات بدون أخطاء حتى في غياب المفاتيح الحقيقية.

---

## 🚀 2. التثبيت والتشغيل المحلي (Local Setup)

### الخطوة 1: تثبيت الحزم والمكتبات
```bash
npm install
```

### الخطوة 2: تشغيل الخادم المحلي للتطوير
```bash
npm run dev
```
افتح المتصفح على العنوان المحلّي: `http://localhost:5173`

### الخطوة 3: تجربة بناء النسخة الإنتاجية
```bash
npm run build
```
سيتم إنشاء مجلد الإخراج الإنتاجي `dist`.

---

## 🛡️ 3. تفعيل وتشغيل وضع المحاكاة الآمن (Mock Mode)

عند التطوير المحلي أو التجربة بدون مفاتيح حقيقية، يكون وضع المحاكاة مفاعلاً تلقائياً عبر:
```env
MOCK_MODE=true
```
* تظهر جميع الرسائل في الكونسول وتتم تجربة السلة والطلب المباشر واستوديو التصميم ولوحة التحكم `/admin` بدقة 100%.

---

## 📊 4. خطة ربط Google Sheets API

1. افتح منصة [Google Cloud Console](https://console.cloud.google.com/).
2. أنشئ مشروعاً جديداً باسم `Jazwooden-Prod`.
3. ادخل إلى **APIs & Services ➡️ Library** وقم بتفعيل **Google Sheets API**.
4. ادخل إلى **Credentials ➡️ Create Credentials ➡️ Service Account**.
5. انسخ بريد الحساب الخدمي المقترن `GOOGLE_CLIENT_EMAIL`.
6. افتح ملف شيت جوجل الموحد:
   `https://docs.google.com/spreadsheets/d/1V_FvEKSps2FFOcCOyhVk2AT_IoKsNKwegC-TfDCPxFw/edit`
7. اضغط **مشاركة (Share)** وأضف بريد الـ Service Account بصلاحية **محرر (Editor)**.

---

## 📁 5. خطة ربط Google Drive API

1. في نفس مشروع Google Cloud Console، ادخل لـ **Library** وقم بتفعيل **Google Drive API**.
2. افتح مجلد Google Drive الرئيسي للصور:
   `https://drive.google.com/drive/u/0/folders/1LmAUieTrBTclVOIWQG-Ss5QVlOrd2-ja`
3. اضغط **مشاركة (Share)** وأضف بريد الـ Service Account بصلاحية **محرر (Editor)**.

---

## 💬 6. خطة ربط Meta WhatsApp Business Cloud API

1. ادخل لمنصة [Meta for Developers](https://developers.facebook.com/).
2. أنشئ تطبيقاً من نوع **Business** وأضف منتج **WhatsApp**.
3. قم بإنشاء قالب رسالة معتمد باسم `jaz_order_confirmation` باللغة العربية (`ar`) يحتوي على المتغيرات:
   * `{{1}}`: اسم العميل
   * `{{2}}`: رقم الطلب
4. احصل على `WHATSAPP_PHONE_NUMBER_ID` و `WHATSAPP_ACCESS_TOKEN` المعتمدين.

---

## ☁️ 7. خطوات الرفع والتكامل مع Cloudflare Pages & GitHub

1. **الرفع إلى GitHub**:
   ```bash
   git add .
   git commit -m "Deploy Jazwooden Complete Production Platform"
   git push origin main
   ```

2. **الربط مع Cloudflare Pages**:
   * ادخل إلى لوحة Cloudflare ➡️ **Workers & Pages ➡️ Create application ➡️ Pages ➡️ Connect to Git**.
   * اختر مستودع `jazwooden`.
   * **Framework preset**: `Vite`.
   * **Build command**: `npm run build`.
   * **Build output directory**: `dist`.

3. **إضافة المتغيرات البيئية (Environment Variables)**:
   في لوحة Cloudflare Pages ➡️ **Settings ➡️ Environment variables** أضف المفاتيح التالية:
   * `MOCK_MODE` = `false`
   * `GOOGLE_CLIENT_EMAIL` = `بريد الـ Service Account`
   * `GOOGLE_PRIVATE_KEY` = `مفتاح RSA الخاص`
   * `GOOGLE_SHEET_ID` = `1V_FvEKSps2FFOcCOyhVk2AT_IoKsNKwegC-TfDCPxFw`
   * `GOOGLE_DRIVE_FOLDER_ID` = `1LmAUieTrBTclVOIWQG-Ss5QVlOrd2-ja`
   * `WHATSAPP_ACCESS_TOKEN` = `رمز وصول Meta`
   * `WHATSAPP_PHONE_NUMBER_ID` = `معرف الهاتف`
   * `WHATSAPP_TEMPLATE_NAME` = `jaz_order_confirmation`
   * `WHATSAPP_LANGUAGE_CODE` = `ar`
   * `ADMIN_PASSWORD_HASH` = `jazadmin2026`

---

## 🧪 8. دليل الاختبارات الفعالة ورسائل الأخطاء الشائعة

* **تسجيل دخول لوحة التحكم**: ادخل المسار `/admin` أو اضغط زر لوحة التحكم في الهيدر/الفوتر، واستخدم كلمة السر الإدارية `jazadmin2026`.
* **اختبار الاتصالات في اللوحة**: ادخل لتبويب "إعدادات واتساب" أو "Google" واضغط **اختبار الاتصال** للتأكد من المخرجات المباشرة.
* **حل مشكلة 403 Permission Denied في جوجل**: تأكد من مشاركة ملف الشيت ومجلد درايف مع بريد الـ Service Account بصلاحية Editor.
