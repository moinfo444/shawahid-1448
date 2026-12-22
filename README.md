# منصة سجل شواهد التقويم لمدرسة الثانوية الثانية بعفيف

مشروع ويب عربي جاهز للرفع مباشرة على **GitHub Pages** دون الحاجة لأي أوامر بناء (`npm install` أو غيرها)، مع **لوحة تحكم إدارة** مربوطة بـ **Firebase (Authentication + Firestore)** ورفع مباشر لملفات **PDF والصور ومستندات Word** عبر **Cloudinary**.

---

## مكونات المشروع

| الملف | الوظيفة |
|---|---|
| `index.html` | الواجهة العامة الفاتحة (المجالات الأربعة، البحث الفوري، الفلاتر، ونافذة معاينة الملفات). |
| `admin.html` | لوحة تحكم الإدارة (تسجيل الدخول، إضافة/تعديل/حذف الشواهد، رفع الملفات، استيراد العينة، تصدير CSV، وإعدادات الموقع). |
| `config.js` | ملف الإعدادات الوحيد لوضع مفاتيح **Firebase** و **Cloudinary**. |
| `css/style.css` | التصميم العربي المتجاوب بدرجات فاتحة (`#F6F8F7` و`#1B5E6B` و`#4A7C59`). |
| `js/data.js` | هيكلة المجالات الأربعة والأقسام الـ 13 (بعد تصحيح التسميات) مع 21 شاهداً مستخرجاً من Padlet + 6 مراجع وطنية رسمية (ETEC، وزارة التعليم، نافس، التطوع الوطني). |
| `js/app.js` | منطق عرض الشواهد والبحث والفلترة والربط مع Firestore. |
| `js/admin.js` | منطق تسجيل الدخول والإدارة ورفع الملفات عبر Cloudinary. |
| `firestore.rules` | قواعد أمان جاهزة للنسخ واللصق في Firebase Firestore. |
| `.github/workflows/deploy.yml` | نشر تلقائي للموقع عبر GitHub Pages عند كل `git push`. |

---

## أولاً: إعداد Firebase (قاعدة البيانات + تسجيل دخول الإدارة)

1. افتح [Firebase Console](https://console.firebase.google.com/) وأنشئ مشروعاً جديداً.
2. من القائمة الجانبية افتح **Build → Authentication** ← اضغط **Get Started** ← فعّل **Email/Password**.
3. من تبويب **Users** اضغط **Add user** وأنشئ حساب الإدارة (البريد الإلكتروني وكلمة المرور التي ستدخل بها إلى `admin.html`).
4. من القائمة الجانبية افتح **Build → Firestore Database** ← اضغط **Create database** ← اختر **Production mode** ← اختر أقرب منطقة جغرافية.
5. بعد إنشاء قاعدة البيانات، افتح تبويب **Rules** والصق محتوى الملف `firestore.rules` الموجود في هذا المشروع، ثم اضغط **Publish**.
6. من **Project settings** (أيقونة الترس) ← **General** ← **Your apps** ← أضف تطبيق ويب (`</>`) وانسخ قيم `firebaseConfig`.

---

## ثانياً: إعداد Cloudinary (رفع ملفات PDF والصور وWord)

1. افتح [Cloudinary Console](https://console.cloudinary.com/).
2. من الصفحة الرئيسية انسخ قيمة **Cloud Name**.
3. اذهب إلى **Settings (أيقونة الترس) → Upload → Upload presets** ثم اضغط **Add upload preset**.
4. عدّل الإعدادات التالية:
   - **Signing Mode:** اختر **Unsigned**.
   - **Upload preset name:** اكتب اسماً واضحاً مثل `shawahid_1448`.
   - **Folder:** اختياري، مثل `shawahid-1448`.
   - **Allowed formats (اختياري):** `pdf, jpg, jpeg, png, webp, doc, docx, mp4`.
5. اضغط **Save**.
6. تأكد من **Settings → Security** أن خيار **Allow delivery of PDF and ZIP files** مفعّل حتى تُعرض وتحمّل ملفات PDF بسلاسة دون حظر من Cloudinary.

---

## ثالثاً: ربط المفاتيح في `config.js`

افتح ملف `config.js` واستبدل القيم التالية بمفاتيحك الحقيقية:

```js
export const FIREBASE_CONFIG = {
  apiKey: "ضع_المفتاح_هنا",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const CLOUDINARY_CONFIG = {
  cloudName: "ضع_CLOUD_NAME_هنا",
  uploadPreset: "shawahid_1448",
  folder: "shawahid-1448"
};
```

---

## رابعاً: رفع المشروع إلى GitHub وتفعيل GitHub Pages

1. أنشئ مستودعاً جديداً (Repository) على GitHub (مثلاً: `shawahid-1448`).
2. ارفع الملفات إما عبر السحب والإفلات في واجهة GitHub، أو عبر الأوامر:

```bash
git init
git add .
git commit -m "إطلاق منصة شواهد التقويم 1448"
git branch -M main
git remote add origin https://github.com/USERNAME/shawahid-1448.git
git push -u origin main
```

3. داخل المستودع على GitHub اذهب إلى **Settings → Pages**.
4. تحت **Source** اختر **GitHub Actions** (سيعمل ملف `.github/workflows/deploy.yml` تلقائياً).
5. بعد دقيقة واحدة سيظهر رابط الموقع مثل:
   - الواجهة العامة: `https://USERNAME.github.io/shawahid-1448/`
   - لوحة تحكم الإدارة: `https://USERNAME.github.io/shawahid-1448/admin.html`

> **خطوة أخيرة مهمة في Firebase:** أضف نطاق GitHub Pages (`USERNAME.github.io`) إلى **Firebase → Authentication → Settings → Authorized domains** حتى يعمل تسجيل الدخول من الرابط المنشور.

---

## استيراد الشواهد المبدئية

بعد فتح `admin.html` وتسجيل الدخول، اضغط على زر **«استيراد العينة (27)»** لإدخال الشواهد الـ 21 المستخرجة فعلياً من لوحة Padlet إلى قاعدة بيانات Firebase دفعة واحدة، ثم ابدأ بإضافة بقية الملفات ورفعها عبر Cloudinary.

---

## تسجيل الدخول باسم المستخدم وكلمة المرور والتحكم الكامل

- في لوحة الإدارة (`admin.html`) يمكنك الدخول إما بـ **البريد الإلكتروني الكامل** أو **باسم المستخدم فقط** (مثلاً `admin`)؛ ويتم تحويله تلقائياً باستخدام `ADMIN_LOGIN_DOMAIN` في `config.js` (الافتراضي: `school.local`).
- أنشئ حساب الإدارة في **Firebase → Authentication → Users** بصيغة `admin@school.local` مع كلمة مرور قوية (لا تُحفظ كلمة المرور أبداً داخل ملفات GitHub لحماية الموقع).
- تتيح لوحة الإدارة الآن **التحكم الكامل (إضافة / تعديل / حذف)** في:
  1. **ملفات القواعد** (PDF، صور، Word عبر Cloudinary أو رابط).
  2. **الأقسام الرئيسية** (الاسم، الوصف، اللون).
  3. **الأقسام الفرعية** (الاسم، القسم الرئيسي التابع له، رمز المؤشر الرسمي).
  4. **إعدادات التطبيق** (اسم المدرسة/المنصة، العام الدراسي، الوصف، اسم المشرفة، عدد المساهمين).

---

## تحديثات الأمان والمعالجة المطبّقة

- **الوصول العام للقراءة فقط:** ملف `firestore.rules` يبقي القراءة متاحة للعموم (`allow read: if true`) ويحصر الإضافة والتعديل والحذف على حساب المشرف الموثّق فقط (`isAdmin()`) مع التحقق من صحة الروابط والحقول الأساسية.
- **حماية الواجهة الأمامية:** تصفية الروابط الخارجية (`safeExternalUrl`) لمنع مخططات `javascript:`، إضافة `sandbox` لإطارات المعاينة (`iframe`)، وحماية ملفات CSV من حقن الصيغ (`csvSafeCell`).
- **تأمين لوحة الإدارة:** إخفاء معرّفات `Firebase` و`Cloudinary` قبل تسجيل الدخول، إزالة تلميح اسم المستخدم وكلمات المرور التجريبية المكشوفة، وإضافة تحقق من صيغة وحجم الملفات (حتى 15 ميجابايت) قبل الرفع إلى Cloudinary.
- **إصلاحات الواجهة:** توسيع شبكة الفلاتر لمنع اقتطاع النصوص، إظهار رمز الإغلاق `✕` في نافذة الباركود، ومنع وميض أيقونة الصورة المكسورة قبل تحميل الباركود.

> **تنبيه معماري مهم:** ملفا `index.html` و`admin.html` مضمّنان ذاتياً (Single-file) لسهولة الرفع على GitHub Pages بدون خطوات بناء. عند تحديث مفاتيح `config.js` مستقبلاً، تأكد من تحديثها أيضاً في الجزء المضمّن داخل `index.html` و`admin.html`.
> **تحقق من Cloudinary:** في لوحة تحكم Cloudinary → `Settings > Upload > Upload presets` تأكد من تقييد `Allowed formats` و`Max file size` و`Folder` على الـ preset المستخدم.
