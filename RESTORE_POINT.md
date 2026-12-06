# نقطة استعادة الحالة المستقرة الحالية (`baseline-v1.4.1-stable`)

- **التاريخ:** 2026-12-06
- **الوسم (Git Tag):** `baseline-v1.4.1-stable`
- **الفرع الاحتياطي (Backup Branch):** `backup/baseline-v1.4.1-stable`
- **المصدر البرمجي المعتمد:** Commit `06f0496` (`v1.4.1`)
- **المستودع:** https://github.com/m3sh2003/masrouf-el-beit
- **نسخة الويب (PWA):** https://m3sh2003.github.io/masrouf-el-beit/
- **إصدار الأندرويد (APK):** https://github.com/m3sh2003/masrouf-el-beit/releases/tag/v1.4.1-13

تمثل هذه النقطة **النسخة الكاملة والمحصّنة والمستقرة (`v1.4.1`)** من تطبيق **مصروف البيت** بعد إغلاق إصلاحات الاستقرار والخصوصية، وتشمل:
- التطبيق الكامل (`React 19 + TypeScript + Tailwind v4 + Dexie v3 + Vite PWA`) محمي بـ `AppErrorBoundary`.
- محرك الذكاء المحلي (`Safe-to-Spend`، توقع نهاية الشهر بمزج مرحلي، مصنّف 4 طبقات + قواعد مخصصة، محلل العامية المصرية + الإدخال الصوتي في Android APK، البحث الطبيعي بالأسئلة + تصفية العمليات المكوّنة للإجابة، وكشف التكرار والشذوذ).
- دعم **8 عملات** (بما فيها `EUR`) + الدفع الجزئي للالتزامات الشهرية + ربط الالتزام يدوياً + صندوق التحويش التراكمي + Goal ETA + محاكي «ماذا لو؟».
- إصلاح الكتابة الحية للفاصلة العشرية (`1,000` و`12,5`)، وتحصين استيراد JSON (حدود حجم، اشتقاق `monthKey` من التاريخ، تعقيم الفئات، ونقطة أمان تلقائية قبل الاستعادة).
- قراءة الفواتير الاختيارية عبر **`gemini-4-hydrogen`** بمفتاح BYOK محلي مع مهلة اتصال وزر اختبار، وتحديث سياسة الخصوصية الثنائية اللغة (`public/privacy.html`).
- التحقق الكامل: اجتياز **29/29 اختبار وحدة** + `tsc -b && vite build` + نشر PWA + بناء `masrouf-el-beit.apk` عبر GitHub Actions.
- التوثيق المرجعي الكامل: [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md) و[FULL_SOURCE_BUNDLE.md](FULL_SOURCE_BUNDLE.md).

---

## نقاط الاستعادة التاريخية المحفوظة في Git
- `baseline-v1.0-stable` / `backup/baseline-v1.0-stable` — النواة الأساسية الأولى.
- `baseline-v1.1-stable` / `backup/baseline-v1.1-stable` — نسخة ما قبل المحرك الذكي.
- `baseline-v1.4.1-stable` / `backup/baseline-v1.4.1-stable` — **الحالة المستقرة الحالية (v1.4.1)**.

---

## أوامر الاسترجاع السريع عند الحاجة

### 1. استعراض لقطة `v1.4.1` مؤقتاً للتجربة
```bash
git checkout baseline-v1.4.1-stable
```

### 2. الرجوع الكامل في `main` إلى هذه النقطة (إلغاء أي تعديلات لاحقة سببت أعطالاً)
```bash
git checkout main
git reset --hard baseline-v1.4.1-stable
```

### 3. البدء من جديد في فرع نظيف مبني على هذه اللقطة
```bash
git checkout -b main-clean backup/baseline-v1.4.1-stable
```
