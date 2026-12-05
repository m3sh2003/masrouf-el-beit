# نقطة استعادة الحالة الأساسية المستقرة (`baseline-v1.0-stable`)

- **التاريخ:** 2026-12-05
- **الوسم (Git Tag):** `baseline-v1.0-stable`
- **الفرع الاحتياطي (Backup Branch):** `backup/baseline-v1.0-stable`
- **المستودع:** https://github.com/m3sh2003/masrouf-el-beit

هذه النقطة تمثل النسخة الكاملة البسيطة والمستقرة من تطبيق **مصروف البيت** قبل إضافة أي ميزات متقدمة أو تجريبية، وتحتوي على:
- التطبيق الكامل (`React + TypeScript + Tailwind v4 + Dexie + PWA`)
- تصدير الواتساب + PDF + Excel (.xlsx)
- صندوق التحويش التراكمي + هدف التحويش + الالتزامات الشهرية + عين الخصوصية + الملاحظات والمبالغ السريعة
- دعم العملات العربية + سياسة الخصوصية (`public/privacy.html`)
- مشروع Capacitor Android مع الأيقونات المخصصة وإعدادات توقيع APK/AAB وGitHub Pages
- التوثيق المعماري [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md) وحزمة الكود الكاملة [FULL_SOURCE_BUNDLE.md](FULL_SOURCE_BUNDLE.md)

---

## أوامر الاسترجاع السريع عند الحاجة

### 1. استعراض النسخة الأساسية مؤقتاً للتجربة
```bash
git checkout baseline-v1.0-stable
```

### 2. الرجوع الكامل في `main` إلى هذه النقطة (إلغاء أي تطويرات تسببت بأعطال)
```bash
git checkout main
git reset --hard baseline-v1.0-stable
```

### 3. البدء من جديد في فرع نظيف مبني على هذه النقطة
```bash
git checkout -b main-clean backup/baseline-v1.0-stable
```
