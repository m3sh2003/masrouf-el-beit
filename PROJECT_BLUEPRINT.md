# مصروف البيت (Masrouf El-Beit) — Master Engineering & AI Handoff Blueprint

> **الغرض من هذا الملف:** وثيقة تقنية وهندسية شاملة (1:1 Specification) تصف البنية البرمجية الكاملة لتطبيق **«مصروف البيت»**، بما في ذلك اللغات والمكتبات، قاعدة البيانات، القواعد الحسابية، واجهة المستخدم، كل التعديلات والتحسينات المنفذة، والحلول التقنية للمشاكل التي تمت معالجتها، بحيث يتمكن أي وكيل ذكاء اصطناعي (AI Coding Agent) من إعادة بناء نفس التطبيق بدقة تامة دون أخطاء أو إعادة تجريب.
>
> **ملف الكود الكامل المرافق:** [FULL_SOURCE_BUNDLE.md](FULL_SOURCE_BUNDLE.md) يحتوي على النص الكامل لكل ملفات المشروع الفعلية + سكربت توليد الأيقونات الثنائية.

---

## 1. نظرة عامة على التطبيق والهدف الهندسي
- **الاسم:** مصروف البيت (`masrouf-el-beit`)
- **معرّف أندرويد:** `com.masroufelbeit.app`
- **النوع:** Single-Page Offline-First Progressive Web App (PWA) + Android App (Capacitor 7)
- **اللغة والاتجاه:** عربي كامل (`lang="ar"`, `dir="rtl"`) مع استخدام الأرقام الغربية (`0-9`) لسهولة قراءة الأسعار والحسابات، وخط `Cairo` من Google Fonts مخزّن محلياً عبر Service Worker.
- **فلسفة التصميم:** صفحة واحدة قابلة للتمرير بدون تسجيل دخول وبدون خادم خلفي (Zero Backend)، مع نوافذ سفلية (Bottom Sheets) سريعة للإضافة والتعديل والإعدادات والتصدير.

---

## 2. اللغات والمكتبات والإصدارات الدقيقة (`package.json`)

| الطبقة | التقنية / الحزمة | الإصدار | الغرض |
|---|---|---|---|
| اللغة | TypeScript | `^5.7.3` | كتابة صارمة (`strict: true`) لكل الواجهة والمنطق |
| إطار الواجهة | React + React DOM | `^19.0.0` | واجهة تفاعلية مكونة من صفحة واحدة |
| أداة البناء | Vite + `@vitejs/plugin-react` | `^6.2.0` / `^4.3.4` | حزم سريعة وتوافق Capacitor (`base: './'`) |
| التنسيق | Tailwind CSS + `@tailwindcss/vite` | `^4.0.9` | CSS v4 بدون `tailwind.config.js` مع دعم `safe-area-inset` |
| قاعدة البيانات | `dexie` + `dexie-react-hooks` | `^4.0.11` / `^1.1.7` | IndexedDB محلي وتحديث لحظي تلقائي (`useLiveQuery`) |
| الأيقونات | `lucide-react` | `^0.475.0` | أيقونات متجهية خفيفة |
| تصدير Excel | `xlsx` (SheetJS CDN) | `0.20.3` | إنشاء ملفات `.xlsx` متعددة الأوراق باتجاه RTL (تُحمّل بـ Dynamic Import وخالية من CVEs) |
| PWA | `vite-plugin-pwa` + `workbox-*` | `^0.21.1` / `^7.3.0` | `injectManifest` عبر `src/sw.ts` + تخزين خط Cairo أوفلاين |
| تغليف أندرويد | `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` | `^7.0.1` | تغليف `dist/` داخل Android WebView |
| الإشعارات المحلية | `@capacitor/local-notifications` | `^7.0.0` | تذكير يومي الساعة 9:00 مساءً في نسخة الـ APK |
| التصدير إلى PDF | Pure Canvas-2D + Pure-JS PDF 1.4 Writer | مدمج (`src/utils/exportReports.ts`) | رسم صفحات A4 بالمتصفح لتحقيق تشكيل عربي سليم 100% بدون `jspdf` أو `html2canvas` |
| الخط المحلي | `@fontsource/cairo` | `^5.2.0` | تضمين خط `Cairo` محلياً 100% بدون أي اتصال بـ Google Fonts |
| المشاركة الأصلية | `@capacitor/filesystem` + `@capacitor/share` | `^7.0.0` | مشاركة ملفات PDF/Excel/JSON عبر Android Share Sheet الأصلي |
| الاختبارات | `vitest` + `fake-indexeddb` | `^3.0.0` / `^6.0.0` | اختبارات وحدات للحسابات وحاسبة السوق والنسخ الاحتياطي |

---

## 3. هيكل الملفات الكامل (`File Tree`)

```text
├── .github/workflows/
│   ├── build-apk.yml          # بناء APK + Release AAB (موقّع بالـ Secrets) + نشر GitHub Release
│   └── deploy-pages.yml       # بناء ونشر dist/ تلقائياً إلى GitHub Pages
├── android/                   # مشروع Android Gradle المولّد بـ Capacitor 7 (compileSdk 35, minSdk 23)
│   ├── app/build.gradle       # versionCode/Name + signingConfigs.release عبر متغيرات البيئة
│   ├── variables.gradle
│   └── app/src/main/
│       ├── AndroidManifest.xml          # allowBackup="false" + dataExtractionRules + meta-data shortcuts
│       ├── java/com/masroufelbeit/app/MainActivity.java # استقبال اختصارات أندرويد السريعة وتمريرها لـ JS
│       └── res/
│           ├── values/strings.xml       # app_name = مصروف البيت + نصوص الاختصارات السريعة
│           ├── xml/shortcuts.xml        # اختصارات أندرويد (مصروف جديد / استلام مبلغ)
│           ├── xml/data_extraction_rules.xml # منع النسخ السحابي ونقل الجهاز (API 31+)
│           ├── values/ic_launcher_background.xml  # #0F766E
│           ├── mipmap-{mdpi..xxxhdpi}/  # ic_launcher, ic_launcher_round, ic_launcher_foreground
│           └── drawable*/splash.png     # شاشات البداية المخصصة
├── public/
│   ├── icon.svg               # أيقونة SVG الرئيسية
│   ├── pwa-192x192.png        # أيقونة PWA
│   ├── pwa-512x512.png        # أيقونة PWA + maskable
│   ├── apple-touch-icon.png   # أيقونة iOS (180x180)
│   └── privacy.html           # صفحة سياسة الخصوصية ثنائية اللغة (عربي + إنجليزي) لـ Google Play
├── src/
│   ├── App.tsx                # الصفحة الواحدة الموحدة + الشريط العلوي + التجميع الحسابي + التوست
│   ├── main.tsx               # تسجيل React + registerSW({ immediate: true })
│   ├── sw.ts                  # Workbox Service Worker (injectManifest + Google Fonts caching)
│   ├── index.css              # Tailwind v4 import + Cairo font + safe areas + sheet animations
│   ├── vite-env.d.ts          # أنواع Vite و vite-plugin-pwa
│   ├── constants/
│   │   ├── categories.ts      # 12 بنداً مصرياً افتراضياً (منها التحويش) + 5 طرق استلام + أيقونات/ألوان
│   │   └── currencies.ts      # 7 عملات عربية/عالمية مع فئات المبالغ السريعة لكل عملة
│   ├── db/
│   │   └── database.ts        # Dexie schema + CRUD + JSON export/import + Settings keys
│   ├── hooks/
│   │   ├── useModalBehavior.ts # قفل تمرير الخلفية وإغلاق المودال بزر Escape
│   │   └── usePwaInstall.ts    # التقاط beforeinstallprompt مبكراً واكتشاف وضع standalone/APK
│   ├── utils/
│   │   ├── format.ts          # تنسيق الأرقام والعملة والتواريخ والتطبيع العربي وملخص الواتساب
│   │   ├── shareFile.ts       # مشاركة الملفات والنصوص عبر Capacitor Share أو Web Share
│   │   ├── exportTypes.ts     # واجهة MonthlyExportData المشتركة
│   │   ├── exportPdf.ts       # تصدير PDF خفيف (Canvas-2D -> PDF 1.4) بدون تحميل xlsx
│   │   ├── exportXlsx.ts      # تصدير Excel (.xlsx) كـ chunk منفصل يُحمّل عند الطلب
│   │   ├── imageCompress.ts   # ضغط صور الفواتير محلياً (Canvas-2D JPEG max 1024px)
│   │   ├── summary.ts         # الحسابات الشهرية وفصل التحويش ورصيد التاريخ الفعلي
│   │   └── notifications.ts   # جدولة وإلغاء الإشعار اليومي الساعة 9 مساءً في Capacitor
│   └── components/
│       ├── HeroSummary.tsx        # بطاقة الرصيد الحية + عين الخصوصية + مصروف النهارده + المتوسط
│       ├── SavingsCard.tsx        # صندوق التحويش المتراكم + الهدف الاختياري + أزرار الحجز والسحب
│       ├── RecurringBillsCard.tsx # قائمة الالتزامات الشهرية الثابتة المطوية
│       ├── AnalyticsCard.tsx      # رسم دائري SVG تفاعلي + توزيع البنود والنسب
│       ├── LedgerList.tsx         # السجل المجمّع بالتاريخ + التبويبات + البحث
│       ├── TransactionModal.tsx   # نافذة تسجيل/تعديل مصروف أو استلام + ملاحظات ومبالغ سريعة
│       ├── ExportShareModal.tsx   # نافذة مشاركة واتساب + تصدير PDF + تصدير Excel
│       ├── SettingsModal.tsx      # العملة، الترحيل، التذكير اليومي، البنود، النسخ الاحتياطي، التصفير، الخصوصية
│       └── InstallGuideModal.tsx  # دليل التثبيت اليدوي لـ Chrome/Safari عند غياب beforeinstallprompt
├── capacitor.config.ts
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts
```

---

## 4. قاعدة البيانات والقواعد الحسابية (`src/db/database.ts` و `src/App.tsx`)

### أ. الجداول (IndexedDB: `MasroufElBeitDB` — الإصدار 3)
1. `transactions`:
   - الفهارس: `++id, type, categoryId, timestamp, monthKey`
   - الحقول: `id?`, `type: 'income' | 'expense'`, `amount: number`, `categoryId?: string`, `paymentMethod?: string`, `recurringBillId?: string`, `foreignAmount?: number`, `foreignCurrency?: string`, `exchangeRate?: number`, `note: string`, `timestamp: string (ISO)`, `monthKey: string (YYYY-MM)`.
2. `settings`:
   - الفهرس: `key`
   - المفاتيح (`SETTINGS_KEYS`):
     - `carryOverEnabled: boolean` — ترحيل الرصيد المتبقي من الشهور السابقة.
     - `categories: ExpenseCategory[]` — البنود المخصصة/المعدلة.
     - `privacyMode: boolean` — إخفاء الأرقام المالية (`••••`).
     - `savingsGoal: { title: string; targetAmount: number } | null` — هدف التحويش.
     - `lastBackupAt: string` — تاريخ آخر نسخة احتياطية (`JSON`).
     - `backupDismissedMonth: string` — شهر تأجيل تذكير النسخ الاحتياطية.
     - `recurringBills: RecurringBill[]` — قائمة الالتزامات الثابتة.
     - `dailyReminderEnabled: boolean` — تذكير الساعة 9 مساءً في الـ APK.
     - `currency: string` — كود العملة (`EGP` افتراضياً).
     - `categoryBudgets: Record<string, number>` — السقف الشهري المستهدف لكل بند مصروف.
     - `exchangeRates: Record<string, number>` — آخر أسعار صرف محفوظة لكل عملة أجنبية.
3. `receipts`:
   - الفهرس: `txId` (يربط كل صورة فاتورة مضغوطة `Blob` بـ `transaction.id`).

### ب. القواعد الحسابية (Business Logic)
1. **ميزانية الشهر والرصيد المتبقي:**
   - `monthIncome`: مجموع `income` في `monthKey`.
   - `totalSpent`: مجموع `expense` في `monthKey`.
   - `priorBalance` (عند تفعيل `carryOverEnabled` فقط): مجموع `(income - expense)` لجميع العمليات التي `tx.monthKey < monthKey`.
   - `remaining = monthIncome + (carryOverEnabled ? priorBalance : 0) - totalSpent`.
   - `todaySpent`: مجموع `expense` التي `toLocalDateKey(tx.timestamp) === todayKey`.
   - `dailyAverage`: `totalSpent / daysForAverage` (عدد أيام الشهر المنقضية إذا كان الشهر الحالي، أو عدد أيام الشهر الكاملة للأشهر الماضية).
2. **منطق صندوق التحويش والادخار (`savings`) المعزول:**
   - البند المدمج `savings` (`تحويش وادخار`) يُسجّل كـ `expense`، وطريقة الاستلام `سحب من التحويش` تُسجّل كـ `income`.
   - **لماذا هذا التصميم؟** لأن حجز التحويش يُنقص السيولة المتبقية في يد الزوجة فوراً (`remaining`) ولا يدخل في `priorBalance` للشهر الجديد حتى عند تفعيل الترحيل؛ بينما يتراكم رصيد التحويش عبر الشهور بشكل مستقل:
     $$\text{savingsBalance}(M) = \max\Big(0, \sum_{t \le M} \text{deposits}(t) - \sum_{t \le M} \text{withdrawals}(t)\Big)$$
   - عند اختيار `سحب من التحويش`، يتحقق `TransactionModal` من أن المبلغ لا يتجاوز `availableSavings` (مع إضافة `editingTransaction.amount` عند تعديل عملية سحب قائمة).
   - تضمن `App.tsx` وجود `SAVINGS_CATEGORY` دائماً في قائمة البنود حتى لو عدّلت المستخدمة البنود وحفظتها مسبقاً.

---

## 5. كل الميزات والتعديلات المنفذة (Changelog المدمج)
1. **النواة الأساسية (v1.0.0):** صفحة واحدة RTL بخط Cairo، بطاقة رصيد حية بشريط حالة (أخضر `<70%`، كهرماني `70-90%`، أحمر `>90%`/عجز)، 11 بنداً مصرياً + طرق استلام، رسم دائري SVG تفاعلي يصفّي السجل، سجل مجمّع بالتاريخ (`اليوم`/`أمس`) مع التوقيت، نسخ/مشاركة ملخص واتساب، إعدادات وتعديل البنود، تصدير/استيراد JSON، تصفير الشهر، وتغليف PWA كامل أوفلاين.
2. **التصدير المتقدم وتثبيت التطبيق (v1.0.1):** نافذة [ExportShareModal.tsx](src/components/ExportShareModal.tsx) لملخص الواتساب + ملف **PDF** عربي متعدد الصفحات + ملف **Excel (.xlsx)** بصفحتين RTL، وزر **«تثبيت»** في الشريط العلوي وداخل الإعدادات عبر [usePwaInstall.ts](src/hooks/usePwaInstall.ts) و[InstallGuideModal.tsx](src/components/InstallGuideModal.tsx).
3. **نظام التحويش التراكمي (v1.0.2):** بند `تحويش وادخار` + طريقة `سحب من التحويش` + بطاقة [SavingsCard.tsx](src/components/SavingsCard.tsx) + التحقق من الرصيد المتاح.
4. **حزمة التحسينات الستة + Capacitor Android (v1.0.3):**
   - ملاحظات سريعة ذكية (`quickNotes`) من آخر 150 عملية (مع مقترحات مصرية مبدئية).
   - عين الخصوصية (`privacyMode`) لإخفاء جميع الأرقام المالية.
   - هدف التحويش الاختياري وشريط التقدم داخل `SavingsCard`.
   - تذكير شهري بالنسخ الاحتياطي (بعد 25 يوماً مع 3+ عمليات).
   - قائمة الالتزامات الشهرية الثابتة ([RecurringBillsCard.tsx](src/components/RecurringBillsCard.tsx)) بمطابقة تلقائية لمصروفات الشهر.
   - توليد مشروع [android/](android/) مع أيقونات `mipmap-*` مخصصة وشاشات `splash.png` وإشعار تذكير يومي الساعة 9 مساءً، ونشر تلقائي لـ GitHub Pages.
5. **تجهيزات Google Play وتوسيع العملات والتوقيع (v1.0.4–v1.0.5):**
   - صفحة سياسة الخصوصية العربية/الإنجليزية [public/privacy.html](public/privacy.html).
   - دعم 7 عملات عربية/دولية ([currencies.ts](src/constants/currencies.ts)) + مصروف النهارده + أزرار مبالغ سريعة.
   - إعداد `signingConfigs.release` في `android/app/build.gradle` + بناء `masrouf-el-beit.apk` و`masrouf-el-beit.aab` عبر GitHub Actions عند وجود Secrets.
6. **ترقية الاستقرار والأوفلاين الكامل (v1.1.0):**
   - استبدال Google Fonts بـ `@fontsource/cairo` المحلي تماماً + `navigator.storage.persist()`.
   - فصل التحويش تماماً عن الإنفاق الاستهلاكي في `HeroSummary` والتحليلات (`src/utils/summary.ts`) + تصنيف الفئات المحذوفة إلى `MISC_CATEGORY`.
   - مشاركة ملفات PDF/Excel/JSON أصلية في الأندرويد عبر `@capacitor/filesystem` و`@capacitor/share`.
   - ترقية Dexie إلى `version(2)` مع `recurringBillId` ودعم تعدد الدفعات للالتزام الواحد، وقصر `markBackupCompleted()` على النسخ الاحتياطية JSON مع تشديد التحقق عند الاستيراد.
   - طيّ `SavingsCard` افتراضياً + حاسبة السوق (`35+40+25`) + زر «حفظ وإضافة مصروف آخر» + مقارنة صرف الشهر السابق + إزالة `SCHEDULE_EXACT_ALARM` + اختبارات `Vitest`.
7. **حزمة ميزات v1.2.0 (الميزانيات، تعدد العملات، اختصارات أندرويد، صور الفواتير):**
   - **ميزانية مستهدفة لكل بند (`categoryBudgets`):** تحديد سقف شهري لكل بند في `SettingsModal`، مع شريط تقدم ونسبة استهلاك السقف الصريحة وحالة ملونة («اقترب من السقف» / «تجاوز السقف») داخل `AnalyticsCard`.
   - **تحويل العملات الأجنبية (`SAR`, `USD`, `AED`, `KWD`, `JOD`, `QAR`):** محوّل عملات مدمج في `TransactionModal` يحفظ آخر سعر صرف (`exchangeRates`)، ويدعم إلحاق المبالغ السريعة في حاسبة السوق (`+`)، ويوثق القيمة الأجنبية وسعر الصرف في `LedgerList` وتقارير PDF وExcel.
   - **اختصارات أندرويد السريعة (`shortcuts.xml` + `MainActivity.java`):** اختصاران عند الضغط المطوّل على أيقونة التطبيق («مصروف جديد» و«استلام مبلغ») عبر `WebViewListener.onPageLoaded` لدعم التشغيل البارد والدافئ، مع تعطيل Service Worker داخل حزمة APK.
   - **إرفاق صور الفواتير أوفلاين (`db.receipts` + `imageCompress.ts`):** ضغط صور الفواتير محلياً (`JPEG <= 1024px`)، معاينة بالحجم الكامل، شارة كاميرا في السجل، استعادة مع Undo الحذف، وخيار تضمين أو استبعاد الصور عند تصدير `JSON v3`.
8. **إصلاحات الموثوقية والخصوصية قبل الإطلاق (`v1.3.0`):**
   - تمييز فواصل الآلاف (`1,000` -> `1000`) عن الفواصل العشرية (`12,5` -> `12.5`) في `normalizeNumericInput`.
   - توحيد حل معرّف البند (`resolveExpenseCategoryId`) بين التحليل والسجل لإظهار عمليات البنود المحذوفة تحت «طوارئ ونثريات».
   - إظهار عجز التحويش بالسالب مع بانر تحذير أحمر في `SavingsCard` بدل إخفائه خلف `Math.max(0)`.
   - تأكيد حذف من خطوتين للبنود المخصصة والالتزامات الثابتة + تنظيف `categoryBudgets` تلقائياً + حصر التركيز (Focus Trap) في النوافذ (`useModalBehavior`).
   - إغلاق النسخ السحابي في أندرويد (`allowBackup="false"` + `data_extraction_rules.xml`) + `allowWhileIdle: true` للإشعار اليومي + الترقية إلى SheetJS `0.20.3` + تثبيت `package-lock.json` وتشغيل `npm ci && npm test` في مساري CI وتسمية `masrouf-el-beit-unsigned.aab` للـ AAB غير الموقّع.

---

## 6. حلول تقنية حرجة (Gotchas) يجب أن يلتزم بها أي وكيل برمجة
1. **Workbox `injectManifest` بدلاً من `generateSW`:**
   - `generateSW` في `vite-plugin-pwa` يستدعي `@rollup/plugin-terser` الذي قد ينهار في Node الحديث/أندرويد بخطأ `(terser) renderChunk`؛ لذا نستخدم `strategies: 'injectManifest'` مع `src/sw.ts`.
   - **مهم جداً:** داخل `src/sw.ts` يجب تمرير `(self as unknown as SwGlobalScope).__WB_MANIFEST` مباشرة داخل `precacheAndRoute(...)` دون اختصار `self` إلى متغير محلي، حتى يجد Workbox السلسلة الحرفية `self.__WB_MANIFEST` بعد التحويل.
2. **فصل `shareOrDownloadFile` عن `exportReports.ts`:**
   - إبقاء `shareOrDownloadFile` في `src/utils/shareFile.ts` يضمن بقاء مكتبة `xlsx` (~292 KB) داخل chunk مستقل يُحمّل عند الطلب (`dynamic import`) في `ExportShareModal.tsx`، فيبقى الـ bundle الرئيسي `< 500 kB` بدون أي تحذيرات Vite.
3. **توليد PDF باللغة العربية بدون تشوّه الحروف:**
   - عدم استخدام `jspdf` المباشر للنصوص العربية (يفصل الحروف) ولا `html2canvas` (يتعطل مع ألوان `oklch()` في Tailwind v4). الحل المعتمد في `src/utils/exportReports.ts` يرسم التقرير على HTML5 `<canvas>` بـ `ctx.direction = 'rtl'` وخط `Cairo` ثم يجمّع صفحات JPEG في ملف PDF 1.4 قياسي بـ JavaScript خالص.
4. **مسارات نسبية كاملة (`base: './'`):**
   - ضرورية في `vite.config.ts` و`index.html` و`SettingsModal.tsx` (`./privacy.html`) ليعمل التطبيق سواء على جذر Capacitor (`https://localhost/`), أو مسار فرعي مثل GitHub Pages (`/masrouf-el-beit/`), أو localhost.
5. **أرقام عربية داخل حقول الإدخال:**
   - دالة `normalizeNumericInput` في `TransactionModal.tsx` تحول أرقام لوحة المفاتيح العربية/الفارسية (`٠-٩`, `۰-۹`) والفاصلة العشرية (`٫`, `,`) إلى أرقام إنجليزية صالحة للحساب.
6. **توقيع Android APK للتحديث فوق النسخة المثبتة:**
   - بناء `assembleDebug` في GitHub Actions يولّد `debug.keystore` عشوائي كل مرة مما يمنع التحديث فوق نسخة قديمة (`package conflicts with an existing package`). لتحديث سلس، يجب إضافة GitHub Secrets الأربعة (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) ليتم التوقيع بمفتاح ثابت في `assembleRelease` و`bundleRelease`.
7. **قيود البناء على تخزين أندرويد (`/storage/emulated/0`):**
   - نظام ملفات FUSE في أندرويد يعمل بـ `noexec` ولا يسمح بالروابط الرمزية؛ لذا عند البناء من داخل الهاتف نفسه يجب نسخ المصدر لمساحة لينكس الداخلية (مثل `$HOME/masrouf-build`) لتشغيل `npm install && npm run build && npx cap sync android` ثم نسخ `dist/` مرة أخرى، واستخدام `GIT_EXEC_PATH` و`GIT_CONFIG_NOSYSTEM=1` مع `git`.

---

## 7. أوامر إعادة الإنشاء السريعة لوكيل الذكاء الاصطناعي
1. إنشاء جميع الملفات من [FULL_SOURCE_BUNDLE.md](FULL_SOURCE_BUNDLE.md).
2. تشغيل سكربت توليد الأيقونات المرفق في نهاية الحزمة لإنشاء `public/*.png` و`android/app/src/main/res/mipmap-*` و`drawable*/splash.png`.
3. تشغيل:
   ```bash
   npm install
   npm run build
   npx cap sync android
   ```
4. للتحقق: يجب أن يمر `tsc -b && vite build` بـ 0 أخطاء TypeScript و0 تحذيرات Vite/PWA.
