/**
 * ملف الإعدادات المركزي لمنصة شواهد التقويم 1448 هـ
 * -------------------------------------------------
 * قم بلصق مفاتيح مشروعك من Firebase و Cloudinary أدناه ثم احفظ الملف وارفعه إلى GitHub.
 * ملاحظة: مفاتيح Firebase Web API آمنة للوضع في الواجهة الأمامية،
 * وتتم حماية البيانات فعلياً عبر قواعد الأمان في ملف firestore.rules.
 */

export const SITE_DEFAULTS = {
  schoolName: "منصة سجل شواهد التقويم لمدرسة الثانوية الثانية بعفيف",
  academicYear: "1448 هـ",
  subtitle: "الأرشيف الرقمي الموحد لشواهد الأداء والتميّز المدرسي، مصنفاً في أربعة مجالات رئيسية قابلة للبحث والمعاينة السريعة.",
  supervisorName: "أ. حورية بنت العتيبي",
  contributorsCount: 43,
  sourcePadletUrl: "https://padlet.com/t181750/1448-s024uu8nyky9q4lrs9fq"
};

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC5OvoixrQmLp8jRsiycwfuT9uGnIApoZA",
  authDomain: "shawahid-afif-1448.firebaseapp.com",
  projectId: "shawahid-afif-1448",
  storageBucket: "shawahid-afif-1448.firebasestorage.app",
  messagingSenderId: "1080238557168",
  appId: "1:1080238557168:web:c895bd215a5a3ae92c7f35"
};

export const CLOUDINARY_CONFIG = {
  // تجده في أعلى لوحة تحكم Cloudinary: https://console.cloudinary.com/
  cloudName: "aqmwkt9b",
  // أنشئ Upload Preset بنوع Unsigned من Settings > Upload > Upload presets
  uploadPreset: "Evidence for Assessment",
  // اسم المجلد داخل Cloudinary لتنظيم الملفات المرفوعة
  folder: "shawahid-1448"
};

/**
 * دالة مساعدة للتحقق مما إذا كانت الإعدادات قد تم تحديثها بمفاتيح حقيقية
 */
export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.startsWith("YOUR_") &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.startsWith("YOUR_")
  );
}

export function isCloudinaryConfigured() {
  return Boolean(
    CLOUDINARY_CONFIG.cloudName &&
    !CLOUDINARY_CONFIG.cloudName.startsWith("YOUR_") &&
    CLOUDINARY_CONFIG.uploadPreset &&
    !CLOUDINARY_CONFIG.uploadPreset.startsWith("YOUR_")
  );
}

/**
 * نطاق البريد الافتراضي لتحويل «اسم المستخدم» إلى بريد عند تسجيل الدخول عبر Firebase Auth.
 * مثال: إذا أنشأت حساب الإدارة في Firebase باسم admin@school.local،
 * يكفي أن يكتب المدير في حقل اسم المستخدم: admin
 */
export const ADMIN_LOGIN_DOMAIN = "school.local";
