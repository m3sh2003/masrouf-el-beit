# مصروف البيت (Masrouf El-Beit)

تطبيق ويب تقدمي (PWA) أحادي الصفحة يعمل بدون إنترنت (Offline-First)، مصمم لمتابعة مصروفات البيت والمبالغ المستلمة بسهولة وسرعة على الموبايل، وجاهز للتحويل إلى تطبيق أندرويد (APK) عبر Capacitor.

## المميزات الأساسية
- **صفحة واحدة بسيطة وسريعة** باللغة العربية الكاملة (`RTL`) وخط `Cairo` المخزن محلياً للعمل بدون إنترنت.
- **تخزين محلي موثوق (`IndexedDB` عبر `Dexie.js`)** وتحديث لحظي فوري (`useLiveQuery`) بدون الحاجة لتسجيل دخول أو خادم خلفي.
- **بطاقة رصيد حية** تعرض المتبقي حالياً، نسبة الصرف من المتاح، إجمالي المستلم، متوسط الصرف اليومي، وخيار ترحيل الرصيد من الشهر السابق.
- **بنود مصرية جاهزة** (خضار وفاكهة، لحوم وفراخ وأسماك، بقالة وسوبر ماركت، عيش ومخبوزات، فواتير وإنترنت، دروس ومصاريف الأولاد، صحة وأدوية، مواصلات ومشاوير، مستلزمات البيت والمنظفات، ملابس، طوارئ ونثريات، وبند **تحويش وادخار**) مع إمكانية تعديلها أو إضافة بنود مخصصة.
- **صندوق التحويش والادخار المتراكم:** يحجز المبالغ عبر الشهور دون دمجها بمصروف الشهر الجديد، مع دعم **هدف للتحويش** وإمكانية السحب منه عند الحاجة.
- **ملاحظات سريعة ذكية وعين الخصوصية** لإخفاء/إظهار الأرقام، و**قائمة الالتزامات الشهرية الثابتة**.
- **رسم بياني دائري تفاعلي (Donut Chart)** لتوزيع المصروفات بالنسبة المئوية والضغط على أي بند لتصفية السجل.
- **تصدير ومشاركة شاملة:** ملخص واتساب، تقرير **PDF** عربي متعدد الصفحات، ملف **Excel (.xlsx)**، ونسخ احتياطي واستعادة بصيغة JSON مع تذكير شهري لطيف.

---

## التشغيل محلياً والاختبارات (Local Development & Tests)

```bash
npm install
npm test
npm run dev
```

> **ملاحظة لمستخدمي أندرويد (Termux / AGY):** مجلد `/storage/emulated/0` في أندرويد يعمل بصلاحية `noexec` ولا يدعم الروابط الرمزية، لذا يُفضّل تشغيل `npm install` و `npm run build` داخل مجلد في مساحة لينكس الداخلية (مثل `$HOME`) ثم نسخ مجلد `dist/` إذا كنتِ تبنين المشروع مباشرة من الهاتف.

---

## البناء والنشر كـ PWA (Build & Deploy)

```bash
npm run build
```

ينتج مجلد `dist/` جاهزاً للنشر على أي استضافة ثابتة (Static Host) مثل:
- **Vercel:** `npx vercel --prod` (أو ربط المستودع مع أمر البناء `npm run build` ومجلد الإخراج `dist`).
- **Netlify / Cloudflare Pages / GitHub Pages:** رفع محتويات مجلد `dist/` (يستخدم المشروع مسارات نسبية `base: './'` ليعمل في أي مسار).

---

## التحويل إلى تطبيق أندرويد (Android APK via Capacitor)

تم تجهيز مجلد `android/` وملف `capacitor.config.ts` ومزامنة ملفات البناء وإضافة إشعارات التذكير اليومي (`@capacitor/local-notifications`) بالفعل.
لإنتاج ملف `.apk` على جهاز يحتوي على Android Studio / JDK:

```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
```

ستجدي ملف الـ APK الناتج في:
`android/app/build/outputs/apk/debug/app-debug.apk`

### تجهيز ملف `.aab` الموقّع لمتجر Google Play
1. أنشئ مفتاح التوقيع (`release-keystore.jks`) لمرة واحدة:
   ```bash
   keytool -genkey -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias masrouf
   ```
2. أضف هذه القيم في **GitHub Repo → Settings → Secrets and variables → Actions**:
   - `ANDROID_KEYSTORE_BASE64` (ناتج `base64 -w 0 release-keystore.jks`)
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (`masrouf`)
   - `ANDROID_KEY_PASSWORD`
3. بعد ذلك سيخرج ملفا `masrouf-el-beit.apk` و `masrouf-el-beit.aab` موقّعين تلقائياً بنفس المفتاح الثابت مع كل إصدار (مما يسمح بالتحديث فوق النسخة المثبتة بدون حذفها)، ورابط سياسة الخصوصية جاهز على:
   `https://m3sh2003.github.io/masrouf-el-beit/privacy.html`
