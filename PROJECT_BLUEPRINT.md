# مصروف البيت (Masrouf El-Beit) — Master Engineering & AI Handoff Blueprint (v1.4.1)

> **الغرض من هذا الملف:** وثيقة تقنية وهندسية شاملة (1:1 Specification) تصف البنية البرمجية الكاملة لتطبيق **«مصروف البيت»** في إصداره **`v1.4.1`**، بما في ذلك اللغات والمكتبات، قاعدة البيانات، محرك الذكاء المحلي، التحصينات الأمنية ومعالجة الأخطاء، القواعد الحسابية، واجهة المستخدم، كل التعديلات المنفذة، والحلول التقنية للمشاكل التي تمت معالجتها، بحيث يتمكن أي وكيل ذكاء اصطناعي من مراجعة التطبيق أو إعادة بنائه بدقة 1:1.
>
> **ملف الكود الكامل المرافق:** [FULL_SOURCE_BUNDLE.md](FULL_SOURCE_BUNDLE.md) (ونسخته النصية `FULL_SOURCE_BUNDLE.txt`) يحتويان على النص الكامل والحرفي لـ **62 ملفاً** من ملفات المشروع الفعلية + سكربت توليد الأيقونات الثنائية.

---

## 1. نظرة عامة على التطبيق والهدف الهندسي
- **الاسم:** مصروف البيت (`masrouf-el-beit`)
- **الإصدار البرمجي:** `1.4.1` (`package.json`, `package-lock.json`, `src/constants/appInfo.ts`, `android/app/build.gradle` `versionCode: 10401` / `versionName: "1.4.1"`)، ويُحقن تلقائياً عبر `__APP_VERSION__` في `vite.config.ts`.
- **الحقوق والملكية:** `Copyright Askalany Tech 2026` (ظاهر في تذييل الصفحة الرئيسية `src/App.tsx` وداخل نافذة الإعدادات `src/components/SettingsModal.tsx`).
- **معرّف أندرويد:** `com.masroufelbeit.app` (`minSdkVersion = 23`, `compileSdkVersion = 35`, `targetSdkVersion = 35` في `android/variables.gradle`).
- **النوع:** Single-Page Local-First Progressive Web App (PWA) + Android App (Capacitor 7).
- **اللغة والاتجاه:** عربي كامل (`lang="ar"`, `dir="rtl"`) مع استخدام الأرقام الغربية (`0-9`) لسهولة قراءة الأسعار والحسابات، وخط `Cairo` المضمّن محلياً عبر `@fontsource/cairo` والـ Service Worker.
- **نموذج الخصوصية والشبكة:** بيانات التطبيق الأساسية محفوظة محلياً داخل الجهاز (`IndexedDB`) وتعمل وظائف التسجيل والحساب والتحليل محلياً دون خادم للتطبيق. لا تُجرى اتصالات خارجية إلا عند طلب المستخدمة صراحةً إحدى ميزتين اختياريتين: استخراج الفاتورة عبر Google Gemini API بمفتاحها الشخصي (BYOK)، أو التعرف الصوتي عبر خدمة الجهاز/المتصفح.

---

## 2. اللغات والمكتبات والإصدارات الدقيقة (`package.json`)

| الطبقة | التقنية / الحزمة | الإصدار | الغرض |
|---|---|---|---|
| اللغة | TypeScript | `^5.7.3` | كتابة صارمة (`strict: true`) لكل الواجهة والمنطق |
| إطار الواجهة | React + React DOM | `^19.0.0` | واجهة تفاعلية مكونة من صفحة واحدة محمية بـ `AppErrorBoundary` |
| أداة البناء | Vite + `@vitejs/plugin-react` | `^6.2.0` / `^4.3.4` | حزم سريعة وتوافق Capacitor (`base: './'`) وحقن `__APP_VERSION__` |
| التنسيق | Tailwind CSS + `@tailwindcss/vite` | `^4.0.9` | CSS v4 بدون `tailwind.config.js` مع دعم `safe-area-inset` |
| قاعدة البيانات | `dexie` + `dexie-react-hooks` | `^4.0.11` / `^1.1.7` | IndexedDB محلي (`MasroufElBeitDB` v3) وتحديث لحظي (`useLiveQuery`) |
| الأيقونات | `lucide-react` | `^0.475.0` | أيقونات متجهية خفيفة |
| تصدير Excel | `xlsx` (SheetJS CDN) | `0.20.3` | إنشاء ملفات `.xlsx` متعددة الأوراق باتجاه RTL (تُحمّل بـ Dynamic Import وخالية من CVEs) |
| التصدير إلى PDF | Pure Canvas-2D + Pure-JS PDF 1.4 Writer | مدمج (`src/utils/exportPdf.ts`) | رسم صفحات A4 بالمتصفح لتحقيق تشكيل عربي سليم 100% بدون `jspdf` أو `html2canvas` |
| PWA | `vite-plugin-pwa` + `workbox-precaching` | `^0.21.1` / `^7.3.0` | `injectManifest` عبر `src/sw.ts` لتخزين الأصول أوفلاين |
| الخط المحلي | `@fontsource/cairo` | `^5.2.0` | تضمين خط `Cairo` محلياً 100% |
| تغليف أندرويد | `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` | `^7.0.1` | تغليف `dist/` داخل Android WebView |
| الإشعارات المحلية | `@capacitor/local-notifications` | `^7.0.0` | تذكير يومي مرن (`reminderHour` افتراضياً 21:00) مع `allowWhileIdle: true` |
| التعرف الصوتي | `@capacitor-community/speech-recognition` | `^7.0.1` | إدخال صوتي بالعامية المصرية (`ar-EG`) عبر نافذة التعرف في أندرويد |
| المشاركة الأصلية | `@capacitor/filesystem` + `@capacitor/share` | `^7.0.0` | مشاركة ملفات PDF/Excel/JSON عبر Android Share Sheet الأصلي |
| الاختبارات | `vitest` + `fake-indexeddb` | `^3.0.0` / `^6.0.0` | **29 اختبار وحدة** موزعة على 3 ملفات |

---

## 3. هيكل الملفات الكامل (`File Tree`)

```text
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── build-apk.yml          # CI (Debug/Signed APK على push) + Release (Signed APK/AAB فقط على tag/manual)
│       └── deploy-pages.yml       # اختبارات + بناء ونشر dist/ تلقائياً إلى GitHub Pages
├── android/                       # مشروع Android Gradle المولّد بـ Capacitor 7
│   ├── app/build.gradle           # versionCode/Name (10401 / 1.4.1) + signingConfigs.release
│   ├── variables.gradle           # compileSdkVersion=35, targetSdkVersion=35, minSdkVersion=23
│   └── app/src/main/
│       ├── AndroidManifest.xml              # INTERNET + POST_NOTIFICATIONS + RECORD_AUDIO + queries Speech + allowBackup="false"
│       ├── java/com/masroufelbeit/app/MainActivity.java # اختصارات أندرويد السريعة للـ WebView
│       └── res/
│           ├── values/strings.xml           # app_name = مصروف البيت + نصوص الاختصارات السريعة
│           ├── values/ic_launcher_background.xml # #0F766E
│           ├── xml/shortcuts.xml            # اختصارات أندرويد (تسجيل مصروف / استلام مصروف)
│           ├── xml/data_extraction_rules.xml # منع النسخ السحابي ونقل الجهاز (API 31+)
│           ├── xml/file_paths.xml           # مسارات FileProvider للمشاركة الأصلية
│           ├── mipmap-{mdpi..xxxhdpi}/      # ic_launcher, ic_launcher_round, ic_launcher_foreground
│           └── drawable*/splash.png         # شاشات البداية المخصصة
├── public/
│   ├── icon.svg / pwa-*.png / apple-touch-icon.png
│   ├── guide.html                 # دليل المميزات الذكية المصوّر بالعامية المصرية (متاح أوفلاين من الإعدادات)
│   └── privacy.html               # سياسة الخصوصية ثنائية اللغة (توضح الوضع المحلي + الميزات السحابية الاختيارية)
├── src/
│   ├── App.tsx                    # الصفحة الرئيسية + التجميع الحسابي والذكي + التذييل (v1.4.1 + Copyright)
│   ├── main.tsx                   # React root مغلّف بـ AppErrorBoundary + registerSW (للويب فقط)
│   ├── sw.ts                      # Workbox Service Worker (injectManifest)
│   ├── index.css                  # Tailwind v4 + @fontsource/cairo + safe areas + animations
│   ├── vite-env.d.ts              # أنواع Vite و vite-plugin-pwa + __APP_VERSION__
│   ├── constants/
│   │   ├── appInfo.ts             # APP_VERSION ('1.4.1') و APP_COPYRIGHT ('Copyright Askalany Tech 2026')
│   │   ├── categories.ts          # 12 بنداً مصرياً افتراضياً (منها التحويش) + 5 طرق استلام + أيقونات/ألوان
│   │   └── currencies.ts          # 8 عملات (EGP, SAR, USD, AED, KWD, JOD, QAR, EUR) + isSupportedCurrencyCode
│   ├── db/
│   │   ├── database.ts            # Dexie v3 + حدود الاستيراد + نقطة استعادة ما قبل الاستيراد + تعقيم الفئات + اشتقاق monthKey
│   │   └── __tests__/backup.test.ts # 4 اختبارات للاستيراد والتصدير والقيود الأمنية والتعقيم
│   ├── hooks/
│   │   ├── useModalBehavior.ts    # قفل التمرير، Escape، وحصر التركيز Focus Trap للـ [role="dialog"]
│   │   └── usePwaInstall.ts       # التقاط beforeinstallprompt واكتشاف وضع standalone/APK
│   ├── utils/
│   │   ├── format.ts              # تنسيق الأرقام، sanitizeLiveNumericInput للكتابة الحية، parseNumericInput، تطبيع العربية، ملخص واتساب
│   │   ├── summary.ts             # الحسابات الشهرية، عزل التحويش، الدفع الجزئي للالتزامات، Safe-to-Spend، وتوقع نهاية الشهر
│   │   ├── insights.ts            # 6-month trend، توقع الفواتير، كاش Hijri، p75 شامل الشهور الصفرية، Goal ETA، حتى 10 ملاحظات مرتبة
│   │   ├── classifier.ts          # مصنف 4 طبقات (قواعد مخصصة -> سجل تاريخي -> قاموس مصري -> Naive Bayes)
│   │   ├── guards.ts              # كشف التكرار مع مراعاة الملاحظة (10 دقائق)، شذوذ المبلغ (3x/4 عينات و>=100)، انحراف FX
│   │   ├── egyptianParser.ts      # محلل العامية المصرية متعدد البنود + الأرقام المكتوبة + تواريخ ("إمبارح") + العملات (بما فيها EUR)
│   │   ├── naturalSearch.ts       # محرك الأسئلة الطبيعية العربية مع إرجاع matchedTransactionIds للتصفية المباشرة
│   │   ├── speech.ts              # غلاف التعرف الصوتي العربي (Capacitor popup: true في Android + Web Speech في المتصفح)
│   │   ├── geminiReceipt.ts       # قراءة الفاتورة عبر gemini-4-hydrogen (مع اختيار النموذج واختبار المفتاح ومهلة 25 ثانية)
│   │   ├── shareFile.ts           # مشاركة الملفات والنصوص عبر Capacitor Share أو Web Share
│   │   ├── exportTypes.ts         # واجهة MonthlyExportData
│   │   ├── exportPdf.ts           # تصدير PDF عربي خفيف (Canvas-2D -> PDF 1.4)
│   │   ├── exportXlsx.ts          # تصدير Excel (.xlsx) كـ chunk منفصل يُحمّل عند الطلب
│   │   ├── imageCompress.ts       # ضغط صور الفواتير محلياً (Canvas-2D JPEG max 1024px)
│   │   ├── notifications.ts       # جدولة وإلغاء الإشعار اليومي المرن في Capacitor
│   │   └── __tests__/
│   │       ├── appLogic.test.ts   # 10 اختبارات تشمل محاكاة الكتابة الحية للفاصلة 1,000 و 12,5
│   │       └── smartFeatures.test.ts # 15 اختباراً للمحرك الذكي والدفع الجزئي وEUR والبحث الطبيعي
│   └── components/
│       ├── AppErrorBoundary.tsx   # شاشة أمان في حال خطأ Render مع تصدير نسخة طوارئ وإعادة تحميل
│       ├── HeroSummary.tsx        # بطاقة الرصيد + المتاح الآمن يومياً + توقع نهاية الشهر + عين الخصوصية
│       ├── SmartInsightsStrip.tsx # شريط عرض الملاحظات الذكية + إخفاء بمدة صلاحية 14 يوماً + عرض الكل
│       ├── SavingsCard.tsx        # صندوق التحويش + الهدف + المدة المتوقعة ETA
│       ├── RecurringBillsCard.tsx # قائمة الالتزامات مع الدفع الجزئي («دفع جزئي» / «استكمال») والتواريخ المتوقعة
│       ├── AnalyticsCard.tsx      # رسم دائري SVG + اتجاه آخر 6 شهور + استهلاك الميزانيات + محاكي التوفير «ماذا لو؟»
│       ├── LedgerList.tsx         # السجل + التصفية بـ matchedTransactionIds عند الأسئلة الطبيعية + حل البنود المحذوفة في العرض
│       ├── TransactionModal.tsx   # إضافة/تعديل + ربط بالتزام شهري + حاسبة السوق + العملات + صورة فاتورة + OCR + الحمايات
│       ├── QuickVoiceModal.tsx    # الإدخال السريع بالعامية المصرية + تأكيد قبل الإغلاق ببيانات + حفظ أسعار الصرف
│       ├── ExportShareModal.tsx   # ملخص واتساب (شهري/أسبوعي) + PDF + Excel
│       ├── SettingsModal.tsx      # الإعدادات + دليل المميزات الذكية + اختبار مفتاح Gemini واختيار النموذج + نقطة استعادة الاستيراد + أزرار a11y
│       └── InstallGuideModal.tsx  # دليل التثبيت اليدوي لـ Chrome/Safari عند غياب beforeinstallprompt
├── capacitor.config.ts
├── index.html
├── package.json / package-lock.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts
```

---

## 4. قاعدة البيانات والقواعد الحسابية والمنطق الذكي

### أ. الجداول والتخزين المحلي
1. `transactions` (`++id, type, categoryId, timestamp, monthKey, recurringBillId`):
   - `monthKey` يُشتق دائماً من `timestamp` عبر `toMonthKeyFromIso(timestamp)` عند الإضافة والتعديل والاستيراد لضمان عدم قبول شهور غير صالحة أو غير متطابقة.
   - `foreignCurrency` يخضع للتحقق عبر `isSupportedCurrencyCode` (8 عملات).
   - `note` محدود بطول أقصى 500 حرف عند الحفظ والاستيراد.
2. `settings` (`key`):
   - `carryOverEnabled`, `categories` (مُعقم عبر allowlist لأسماء الأيقونات `ICON_PICKER_OPTIONS` والألوان `CATEGORY_COLOR_PRESETS` وحد أقصى 100 فئة مع ضمان بقاء `savings`), `categoryBudgets`, `privacyMode`, `savingsGoal`, `lastBackupAt`, `backupDismissedMonth`, `recurringBills` (حد أقصى 200), `dailyReminderEnabled`, `reminderHour` (`0–23`, الافتراضي `21`), `currency`, `exchangeRates`, `exchangeRateUpdatedAt`, `classificationRules` (حد أقصى 500).
3. `receipts` (`txId`): صور مضغوطة بحد أقصى 2 ميجابايت للصورة بعد فك التشفير عند الاستيراد.
4. `localStorage`:
   - `masrouf_gemini_api_key`, `masrouf_gemini_model` (الافتراضي `gemini-4-hydrogen`).
   - `masrouf_pre_import_recovery_v1`: نقطة استعادة تلقائية تُحفظ قبل تنفيذ أي `importBackupJson` (عند توفّر مساحة) لإتاحة التراجع من الإعدادات.
   - `masrouf_dismissed_insights_v2`: سجل إخفاء الملاحظات الذكية بصلاحية 14 يوماً.
   - `masrouf_offline_voice_hint_dismissed`.

### ب. القواعد الحسابية والذكية
1. **تجميع الشهر والرصيد (`src/App.tsx` و `src/utils/summary.ts`):**
   - `priorBalance` يُحسب في `App.tsx` بجمع `(income - expense)` للعمليات قبل الشهر المختار باستثناء إيداع `savings` وسحب `سحب من التحويش`، مع حساب `totalAvailable = monthIncome + (carryOverEnabled ? carriedOver : 0) + monthSavingsWithdrawn` و`spendableBudget = Math.max(0, totalAvailable - monthSavingsAdded)`.
   - عجز التحويش يظهر بالسالب في `SavingsCard` مع تحذير واضح.
2. **المطابقة الصارمة والدفع الجزئي للالتزامات (`computeBillPaymentStatuses` و `estimateRemainingBills`):**
   - عند وجود `tx.recurringBillId`، تتم المطابقة على أساسه فقط دون اللجوء إلى مطابقة الاسم/الفئة لمنع احتساب المعاملة في التزام آخر.
   - تحسب الحالة `unpaid | partial | paid | overpaid` بناءً على `bill.defaultAmount` أو المتوسط التاريخي لأحدث 3 دفعات، ويُخصم `remainingAmount` المتبقي فقط في حساب **Safe-to-Spend** وتوقع نهاية الشهر.
3. **توقع نهاية الشهر (`computeEndOfMonthForecast`):**
   - مزج مرحلي للمعدل اليومي للمصروفات المتغيرة عند توفر `historicalVariableDailyRate`:
     - الأيام 1–3: `25%` حالي + `75%` تاريخي
     - الأيام 4–7: `50%` حالي + `50%` تاريخي
     - الأيام 8–14: `70%` حالي + `30%` تاريخي
     - من اليوم 15+: `85%` حالي + `15%` تاريخي
   - مستوى الثقة: `preliminary` (< 5 أيام أو < 8 معاملات)، `medium` (5–14 يوماً)، `high` (15+ يوماً مع سجل تاريخي).
4. **حاسبة السوق والأرقام الحية (`src/utils/format.ts`):**
   - `sanitizeLiveNumericInput`: تحفظ الفاصلة العشرية العالقة أثناء الكتابة الحية (`1,` ← `1,0` ← `1,00` ← `1,000` = `1000` أو `12,5` = `12.5`) بدون كسر إدخال الآلاف باللوحة الإنجليزية.
   - `parseNumericInput` و `evaluateAmountExpression`: توحّد تحليل الأرقام والحسابات الجمعية في كل النوافذ.
5. **محرك الملاحظات والحماية والبحث (`insights.ts`, `guards.ts`, `naturalSearch.ts`):**
   - `computeSmartInsights`: يُرجع حتى **10 ملاحظات مرتبة** قبل التصفية، وتشمل قدم سعر الصرف (`ageDays >= 30`)، والميزانية المقترحة `p75` شاملة الشهور النشطة الصفرية، وكاش محلي لتقويم أم القرى الهجري.
   - `checkAmountAnomaly`: ينبّه عند تجاوز المبلغ **`3×`** الوسيط التاريخي (بحد أدنى **4 عينات** ومبلغ `>= 100` وبعيداً عن `savings` و`misc`)؛ و`checkDuplicateExpense` يراعي اختلاف الملاحظات خارج نافذة الدقيقتين.
   - `evaluateNaturalLanguageQuery`: يعيد `matchedTransactionIds` ليقوم `LedgerList.tsx` بعرض العمليات المكوّنة للإجابة مباشرة.

---

## 5. سجل التعديلات حتى `v1.4.1` (Changelog المدمج)
- **v1.0.0 – v1.3.0:** النواة RTL + `@fontsource/cairo`، نظام التحويش، التصدير (`WhatsApp` / `PDF` Canvas-2D / `Excel` 0.20.3)، العملات المتعددة، ميزانية كل بند، صور الفواتير في IndexedDB، وCapacitor Android مع الاختصارات ومنع النسخ السحابي.
- **v1.4.0:** محرك الذكاء المحلي (`summary.ts`, `insights.ts`, `classifier.ts`, `guards.ts`, `egyptianParser.ts`, `naturalSearch.ts`)، الإدخال الصوتي المصري (`popup: true`)، وقراءة الفواتير الاختيارية عبر Gemini BYOK مع إظهار `Copyright Askalany Tech 2026`.
- **v1.4.1 (التثبيت والاستقرار الحالي):**
  - إصلاح باج الفاصلة العشرية أثناء الكتابة الحية (`sanitizeLiveNumericInput`) وتوحيد تحليل الأرقام (`parseNumericInput`).
  - تحديث نموذج Gemini الافتراضي إلى **`gemini-4-hydrogen`** مع اختيار النموذج، اختبار المفتاح، ومهلة 25 ثانية.
  - إضافة **`EUR` (اليورو)** للعملات المدعومة وتشديد التحقق من العملات.
  - تحديث `privacy.html` و`SettingsModal` لتوضيح الطبيعة المحلية مع الميزات السحابية/الصوتية الاختيارية.
  - تحصين الاستيراد: حدود حجم/عدد، اشتقاق `monthKey` من `timestamp` دائماً، تعقيم الفئات بالـ allowlist، ونقطة استعادة تلقائية لما قبل الاستيراد، إضافةً إلى `AppErrorBoundary`.
  - دعم الدفع الجزئي للالتزامات (`partial` / `remainingAmount`)، صارمية `recurringBillId`، ربط الالتزام يدوياً في `TransactionModal`، تفعيل الحمايات عند التعديل، إكمال `isDirty`، حماية إغلاق `QuickVoiceModal`، تصفية السجل بالـ `matchedTransactionIds`، وعرض البند المحذوف صحيحاً في صفوف `LedgerList`.
  - فصل مسار CI (`push`) عن Release الموقّع (`tag` / `workflow_dispatch`) في `build-apk.yml`.

---

## 6. حلول تقنية حرجة (Gotchas)
1. **Workbox `injectManifest` في `src/sw.ts`:** تمرير `self.__WB_MANIFEST` مباشرة داخل `precacheAndRoute(...)`، مع تسجيل الـ SW على الويب فقط.
2. **فصل chunk التصدير:** إبقاء `xlsx` (~334 KB minified) معزولاً في `exportXlsx.ts` عبر dynamic import في `ExportShareModal.tsx`.
3. **التعرف الصوتي (`speech.ts`):** `popup: true` لنظام Android `RecognizerIntent` مع `<queries>` في `AndroidManifest.xml`؛ والويب يحتفظ بالزر وبخيار ميكروفون لوحة المفاتيح والكتابة.
4. **عدم استخدام `SCHEDULE_EXACT_ALARM`:** الإشعار اليومي يستخدم إشعاراً غير دقيق مع `allowWhileIdle: true` لتفادي قيود سياسة Google Play.
5. **قيود FUSE على Android (`/storage/emulated/0`):** تشغيل `npm ci / npm test / npm run build` من مساحة لينكس الداخلية.

---

## 7. أوامر إعادة الإنشاء والتحقق السريع
```bash
npm ci
npm test        # 29/29 اختباراً عبر 3 ملفات
npm run build   # tsc -b && vite build (0 أخطاء TypeScript)
npx cap sync android
```
