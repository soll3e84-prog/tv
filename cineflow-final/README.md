# CineFlow

موقع PWA شخصي لمتابعة الأفلام والمسلسلات والأنمي. لا يوجد نظام حسابات؛ الموقع محمي برمز دخول واحد، وتُحفظ المكتبة في Supabase وتُزامن بين أجهزتك.

## المتطلبات

- Node.js 20 أو أحدث
- حساب TMDB ومفتاح API
- مشروع Supabase
- حساب Netlify

## متغيرات البيئة

انسخ `.env.example` إلى `.env.local` محليًا، أو أضف القيم التالية في Netlify:

```env
TMDB_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
APP_ACCESS_PIN=
APP_SESSION_SECRET=
```

- `APP_ACCESS_PIN`: رمز دخول من 4 أرقام أو أكثر.
- `APP_SESSION_SECRET`: نص عشوائي طويل لا يقل عن 32 حرفًا.
- لا ترفع ملف `.env.local` إلى GitHub.

## إعداد Supabase

1. افتح SQL Editor في Supabase.
2. انسخ محتوى `supabase/schema.sql`.
3. شغّل الاستعلام مرة واحدة.
4. انسخ Project URL وService Role Key إلى متغيرات Netlify.

## التشغيل المحلي

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

## النشر على Netlify

1. ارفع محتويات هذا المجلد إلى مستودع GitHub.
2. في Netlify اختر **Import an existing project** واربط المستودع.
3. أضف متغيرات البيئة الخمسة.
4. إعدادات البناء موجودة في `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. نفّذ Deploy.

## التثبيت على iPhone

افتح رابط Netlify في Safari، ثم المشاركة، ثم **إضافة إلى الشاشة الرئيسية**.

## الخصوصية

- `robots.ts` يمنع فهرسة الموقع في محركات البحث.
- كل مسارات الموقع وواجهات API محمية بجلسة HTTP-only بعد إدخال الرمز.
- مفتاح Supabase السري لا يصل إلى المتصفح.
