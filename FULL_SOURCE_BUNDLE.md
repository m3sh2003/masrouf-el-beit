# مصروف البيت (Masrouf El-Beit) v1.4.1 — Full Verbatim Source Code Bundle

> يحتوي هذا الملف على الكود المصدري الكامل والحرفي لـ **62 ملفاً** من ملفات المشروع المحدّثة لإصدار **v1.4.1** (+ سكربت توليد الأيقونات في النهاية)، لتسليمه مباشرة إلى أي وكيل ذكاء اصطناعي لإعادة إنشاء التطبيق 1:1 بدون أخطاء أو للمراجعة النهائية. راجع [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md) للتوثيق المعماري والمنطقي الكامل.

## فهرس الملفات
1. `package.json`
2. `tsconfig.json`
3. `tsconfig.app.json`
4. `tsconfig.node.json`
5. `vite.config.ts`
6. `capacitor.config.ts`
7. `index.html`
8. `.gitignore`
9. `.github/workflows/build-apk.yml`
10. `.github/workflows/deploy-pages.yml`
11. `.github/dependabot.yml`
12. `public/icon.svg`
13. `public/guide.html`
14. `public/privacy.html`
15. `src/vite-env.d.ts`
16. `src/index.css`
17. `src/main.tsx`
18. `src/sw.ts`
19. `src/App.tsx`
20. `src/constants/appInfo.ts`
21. `src/constants/categories.ts`
22. `src/constants/currencies.ts`
23. `src/db/database.ts`
24. `src/db/__tests__/backup.test.ts`
25. `src/hooks/useModalBehavior.ts`
26. `src/hooks/usePwaInstall.ts`
27. `src/utils/format.ts`
28. `src/utils/summary.ts`
29. `src/utils/insights.ts`
30. `src/utils/classifier.ts`
31. `src/utils/guards.ts`
32. `src/utils/egyptianParser.ts`
33. `src/utils/naturalSearch.ts`
34. `src/utils/speech.ts`
35. `src/utils/geminiReceipt.ts`
36. `src/utils/shareFile.ts`
37. `src/utils/exportTypes.ts`
38. `src/utils/exportPdf.ts`
39. `src/utils/exportXlsx.ts`
40. `src/utils/imageCompress.ts`
41. `src/utils/notifications.ts`
42. `src/utils/__tests__/appLogic.test.ts`
43. `src/utils/__tests__/smartFeatures.test.ts`
44. `src/components/AppErrorBoundary.tsx`
45. `src/components/HeroSummary.tsx`
46. `src/components/SmartInsightsStrip.tsx`
47. `src/components/SavingsCard.tsx`
48. `src/components/RecurringBillsCard.tsx`
49. `src/components/AnalyticsCard.tsx`
50. `src/components/LedgerList.tsx`
51. `src/components/TransactionModal.tsx`
52. `src/components/QuickVoiceModal.tsx`
53. `src/components/ExportShareModal.tsx`
54. `src/components/SettingsModal.tsx`
55. `src/components/InstallGuideModal.tsx`
56. `android/app/build.gradle`
57. `android/app/src/main/AndroidManifest.xml`
58. `android/app/src/main/java/com/masroufelbeit/app/MainActivity.java`
59. `android/app/src/main/res/values/ic_launcher_background.xml`
60. `android/app/src/main/res/values/strings.xml`
61. `android/app/src/main/res/xml/shortcuts.xml`
62. `android/app/src/main/res/xml/data_extraction_rules.xml`
63. `scripts/generate-icons` (سكربت توليد أيقونات PWA و Android mipmap/splash)

---
## `package.json`

````json
{
  "name": "masrouf-el-beit",
  "private": true,
  "version": "1.4.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "@capacitor-community/speech-recognition": "^7.0.1",
    "@capacitor/android": "^7.0.1",
    "@capacitor/core": "^7.0.1",
    "@capacitor/filesystem": "^7.0.0",
    "@capacitor/local-notifications": "^7.0.0",
    "@capacitor/share": "^7.0.0",
    "@fontsource/cairo": "^5.2.0",
    "dexie": "^4.0.11",
    "dexie-react-hooks": "^1.1.7",
    "lucide-react": "^0.475.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "xlsx": "https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz"
  },
  "devDependencies": {
    "@capacitor/cli": "^7.0.1",
    "@tailwindcss/vite": "^4.0.9",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@vitejs/plugin-react": "^4.3.4",
    "fake-indexeddb": "^6.0.0",
    "tailwindcss": "^4.0.9",
    "typescript": "^5.7.3",
    "vite": "^6.2.0",
    "vite-plugin-pwa": "^0.21.1",
    "vitest": "^3.0.0",
    "workbox-precaching": "^7.3.0"
  }
}
````

## `tsconfig.json`

````json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
````

## `tsconfig.app.json`

````json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["src"]
}
````

## `tsconfig.node.json`

````json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
````

## `vite.config.ts`

````ts
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as { version: string };

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png'],
      manifest: {
        id: './',
        name: 'مصروف البيت',
        short_name: 'مصروف البيت',
        description: 'تطبيق بسيط وسريع لمتابعة مصروف البيت والمبالغ المستلمة بدون إنترنت',
        theme_color: '#0F766E',
        background_color: '#F8FAF9',
        display: 'standalone',
        orientation: 'portrait',
        dir: 'rtl',
        lang: 'ar',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
});
````

## `capacitor.config.ts`

````ts
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.masroufelbeit.app',
  appName: 'مصروف البيت',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    LocalNotifications: {
      iconColor: '#0F766E',
    },
  },
};

export default config;
````

## `index.html`

````html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />
    <meta name="theme-color" content="#0F766E" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="مصروف البيت" />
    <link rel="icon" type="image/svg+xml" href="./icon.svg" />
    <link rel="apple-touch-icon" href="./apple-touch-icon.png" />
    <title>مصروف البيت</title>
  </head>
  <body class="bg-[#F8FAF9] text-slate-900 antialiased selection:bg-teal-100 selection:text-teal-900">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

## `.gitignore`

````gitignore
node_modules/
dist/
.DS_Store
*.log
android/.gradle/
android/build/
android/app/build/
android/capacitor-cordova-android-plugins/
android/local.properties
*.jks
*.keystore
````

## `.github/workflows/build-apk.yml`

````yaml
name: Build Android APK & Google Play AAB

on:
  push:
    branches:
      - main
    tags:
      - 'v*'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build-apk:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '22'

      - name: Setup Java 21
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '21'

      - name: Accept Android SDK licenses
        run: |
          echo "ANDROID_HOME=$ANDROID_HOME"
          yes | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" --licenses >/dev/null 2>&1 || true

      - name: Install dependencies, run tests & build web bundle
        run: |
          npm ci
          npm test
          npm run build
          npx cap sync android

      - name: Prepare optional release keystore
        env:
          KEYSTORE_B64: ${{ secrets.ANDROID_KEYSTORE_BASE64 }}
        run: |
          if [ -n "$KEYSTORE_B64" ]; then
            echo "$KEYSTORE_B64" | base64 -d > /tmp/release-keystore.jks
            echo "ANDROID_KEYSTORE_PATH=/tmp/release-keystore.jks" >> "$GITHUB_ENV"
            echo "RELEASE_SIGNED=true" >> "$GITHUB_ENV"
          else
            echo "RELEASE_SIGNED=false" >> "$GITHUB_ENV"
          fi

      - name: Build Android APK (and Signed AAB when keystore is configured)
        env:
          ANDROID_KEYSTORE_PASSWORD: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          ANDROID_KEY_ALIAS: ${{ secrets.ANDROID_KEY_ALIAS }}
          ANDROID_KEY_PASSWORD: ${{ secrets.ANDROID_KEY_PASSWORD }}
          APP_VERSION_NAME: "1.4.1"
        run: |
          cd android
          chmod +x gradlew
          if [ "$RELEASE_SIGNED" = "true" ]; then
            ./gradlew assembleRelease bundleRelease --no-daemon
          else
            ./gradlew assembleDebug --no-daemon
          fi

      - name: Prepare APK and optional Signed AAB files
        run: |
          if [ "$RELEASE_SIGNED" = "true" ]; then
            cp android/app/build/outputs/apk/release/app-release.apk masrouf-el-beit.apk
            cp android/app/build/outputs/bundle/release/app-release.aab masrouf-el-beit.aab
          else
            cp android/app/build/outputs/apk/debug/app-debug.apk masrouf-el-beit.apk
          fi

      - name: Upload APK Artifact
        uses: actions/upload-artifact@v4
        with:
          name: masrouf-el-beit-apk
          path: masrouf-el-beit.apk

      - name: Upload Signed AAB Artifact (Google Play)
        if: env.RELEASE_SIGNED == 'true'
        uses: actions/upload-artifact@v4
        with:
          name: masrouf-el-beit-aab
          path: masrouf-el-beit.aab

      - name: Publish GitHub Release (Signed APK + AAB)
        if: env.RELEASE_SIGNED == 'true'
        uses: softprops/action-gh-release@v2
        with:
          tag_name: ${{ github.ref_type == 'tag' && github.ref_name || format('v1.4.1-{0}', github.run_number) }}
          name: مصروف البيت v1.4.1
          body: |
            تطبيق **مصروف البيت** للأندرويد (v1.4.1).
            - للتثبيت المباشر على الموبايل: نزّل ملف `masrouf-el-beit.apk`.
            - للرفع على متجر Google Play: ملف `masrouf-el-beit.aab` الموقّع رسمياً.
          files: |
            masrouf-el-beit.apk
            masrouf-el-beit.aab
          make_latest: true

      - name: Publish GitHub Release (Debug APK Preview — Unsigned Play AAB omitted)
        if: env.RELEASE_SIGNED != 'true'
        uses: softprops/action-gh-release@v2
        with:
          tag_name: ${{ github.ref_type == 'tag' && github.ref_name || format('v1.4.1-{0}', github.run_number) }}
          name: مصروف البيت v1.4.1 (APK)
          body: |
            تطبيق **مصروف البيت** للأندرويد (v1.4.1).
            - للتثبيت والاختبار على الموبايل: نزّل ملف `masrouf-el-beit.apk`.
            - ملاحظة: لم يتم إنتاج ملف `.aab` لمتجر Google Play لعدم إضافة مفاتيح التوقيع (`ANDROID_KEYSTORE_*`) في إعدادات المستودع بعد.
          files: |
            masrouf-el-beit.apk
          make_latest: true
````

## `.github/workflows/deploy-pages.yml`

````yaml
name: Deploy PWA to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '22'

      - name: Install dependencies, test & build PWA
        run: |
          npm ci
          npm test
          npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
````

## `.github/dependabot.yml`

````yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
````

## `public/icon.svg`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F766E" />
      <stop offset="100%" stop-color="#0D5C56" />
    </linearGradient>
    <linearGradient id="accent" x1="160" y1="140" x2="352" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#E6F4F1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="url(#bg)" />
  <!-- House roof / wallet motif -->
  <path d="M116 230L256 116L396 230" stroke="#A7F3D0" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
  <rect x="132" y="218" width="248" height="172" rx="36" fill="url(#accent)" />
  <rect x="278" y="276" width="114" height="56" rx="22" fill="#10B981" />
  <circle cx="310" cy="304" r="12" fill="#FFFFFF" />
  <rect x="168" y="268" width="76" height="18" rx="9" fill="#0F766E" opacity="0.22" />
  <rect x="168" y="302" width="52" height="18" rx="9" fill="#0F766E" opacity="0.16" />
</svg>
````

## `public/guide.html`

````html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>دليل المميزات الذكية — مصروف البيت</title>
  <style>
    :root {
      --teal: #0f766e;
      --teal-dark: #115e59;
      --teal-soft: #f0fdfa;
      --emerald: #059669;
      --emerald-soft: #ecfdf5;
      --amber: #b45309;
      --amber-soft: #fffbeb;
      --rose: #be123c;
      --rose-soft: #fff1f2;
      --bg: #f4f7f6;
      --card: #ffffff;
      --ink: #0f172a;
      --muted: #475569;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 18px 14px 36px;
      background: var(--bg);
      color: var(--ink);
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif;
      line-height: 1.7;
    }
    .wrap { max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
    .top-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--card);
      color: var(--teal-dark);
      border: 1px solid #99f6e4;
      border-radius: 12px;
      padding: 7px 13px;
      font-size: 13px;
      font-weight: 800;
      text-decoration: none;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 22px;
      padding: 20px;
      box-shadow: 0 6px 22px rgba(15, 118, 110, 0.06);
    }
    .hero {
      background: linear-gradient(135deg, #0f766e 0%, #0d5c56 100%);
      color: #ffffff;
      border: none;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
    }
    .hero-text { flex: 1 1 320px; }
    .badge {
      display: inline-block;
      background: rgba(255,255,255,0.18);
      border: 1px solid rgba(255,255,255,0.28);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 10px;
    }
    h1 { margin: 0 0 8px; font-size: 24px; line-height: 1.35; }
    h2 { margin: 0 0 12px; font-size: 18px; color: var(--teal-dark); }
    h3 { margin: 0 0 6px; font-size: 15px; color: var(--ink); }
    p { margin: 0; font-size: 13.5px; color: var(--muted); }
    .hero p { color: rgba(255,255,255,0.92); }
    .btn-print {
      margin-top: 14px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #ffffff;
      color: var(--teal-dark);
      border: none;
      border-radius: 12px;
      padding: 9px 16px;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 14px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 12px; }
    .box-old { background: var(--rose-soft); border: 1px solid #fecdd3; border-radius: 16px; padding: 14px; }
    .box-new { background: var(--emerald-soft); border: 1px solid #a7f3d0; border-radius: 16px; padding: 14px; }
    .title-old { color: var(--rose); font-weight: 800; font-size: 14px; margin-bottom: 6px; }
    .title-new { color: var(--emerald); font-weight: 800; font-size: 14px; margin-bottom: 6px; }
    ul { margin: 0; padding-right: 18px; font-size: 13px; }
    li { margin-bottom: 5px; }
    .feature-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
    .pill {
      display: inline-block;
      margin-top: 10px;
      background: var(--teal-soft);
      border: 1px solid #ccfbf1;
      color: var(--teal-dark);
      border-radius: 12px;
      padding: 8px 11px;
      font-size: 12.5px;
      font-weight: 700;
      width: 100%;
    }
    .demo-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .demo-btn {
      background: var(--teal-soft);
      color: var(--teal-dark);
      border: 1px solid #99f6e4;
      border-radius: 10px;
      padding: 6px 12px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .demo-btn.active { background: var(--teal); color: #ffffff; border-color: var(--teal); }
    .demo-input {
      background: #ffffff;
      border: 1px solid #99f6e4;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 14px;
      font-weight: 800;
      color: var(--teal-dark);
      margin-bottom: 10px;
    }
    .demo-item {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12.5px;
    }
    .demo-item-top { display: flex; justify-content: space-between; font-weight: 800; margin-bottom: 3px; }
    .step-card { background: #f8fafc; border: 1px solid var(--border); border-radius: 16px; padding: 14px; }
    .step-title { color: var(--teal); font-weight: 800; font-size: 13.5px; margin-bottom: 4px; }
    .footer { text-align: center; font-size: 12px; color: var(--muted); padding-top: 8px; }
    @media print {
      .no-print { display: none !important; }
      body { background: #ffffff; padding: 0; }
      .card { box-shadow: none; break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="top-nav no-print">
      <a class="back-link" href="./">← العودة إلى تطبيق مصروف البيت</a>
      <button class="back-link" style="cursor:pointer;" onclick="window.print()">🖨️ حفظ كـ PDF / طباعة</button>
    </div>

    <header class="card hero">
      <div class="hero-text">
        <div class="badge">✨ دليل المميزات الذكية • الإصدار v1.4.1</div>
        <h1>تطبيق «مصروف البيت» أذكى من مجرد دفتر حسابات!</h1>
        <p>
          صفحة سريعة وبالصور توريكي إزاي تستخدمي أدوات الذكاء اللي جوه التطبيق في ثواني — بالعامية المصرية، بدون إنترنت، وبخصوصية كاملة على موبايلك.
        </p>
        <button class="btn-print no-print" onclick="window.print()">🖨️ حفظ كـ PDF أو طباعة</button>
      </div>
      <svg width="196" height="172" viewBox="0 0 196 172" direction="ltr" aria-hidden="true">
        <rect x="28" y="6" width="140" height="160" rx="20" fill="#ffffff" opacity="0.16" stroke="#ffffff" stroke-width="2.5"/>
        <rect x="39" y="22" width="118" height="46" rx="10" fill="#ffffff"/>
        <text x="98" y="40" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">المسموح النهارده</text>
        <text x="98" y="59" text-anchor="middle" fill="#0f766e" font-size="13.5" font-weight="800">245 ج.م / يوم</text>
        <rect x="39" y="76" width="118" height="36" rx="10" fill="#ecfdf5"/>
        <circle cx="54" cy="94" r="9" fill="#0f766e"/>
        <path d="M54 89v6m-2.5-2.5a2.5 2.5 0 0 0 5 0m-2.5 2.5v2.5" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <text x="108" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">فرخة 220 وخيار 55</text>
        <rect x="48" y="134" width="14" height="18" rx="3.5" fill="#a7f3d0"/>
        <rect x="68" y="124" width="14" height="28" rx="3.5" fill="#ffffff"/>
        <rect x="88" y="129" width="14" height="23" rx="3.5" fill="#fde68a"/>
        <circle cx="132" cy="138" r="12" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-dasharray="52 24"/>
      </svg>
    </header>

    <section class="card">
      <h2>الفرق بين التسجيل التقليدي والتسجيل الذكي</h2>
      <div class="grid-2">
        <div class="box-old">
          <div class="title-old">❌ الطريقة التقليدية (تاخد وقت)</div>
          <ul>
            <li>إضافة كل غرض في خطوة لوحده واختيار البند يدوياً.</li>
            <li>استخدام آلة حاسبة بره التطبيق لجمع تمن طلبات السوق.</li>
            <li>الاعتماد على إجمالي الباقي بدون خصم الفواتير المنتظرة.</li>
            <li>التدوير في السجل كله لمعرفة صرفنا كام على حاجة معينة.</li>
          </ul>
        </div>
        <div class="box-new">
          <div class="title-new">✨ الطريقة الذكية في «مصروف البيت»</div>
          <ul>
            <li>قولي أو اكتبي جملة واحدة، والتطبيق يفصّل البنود والأرقام أوتوماتيك.</li>
            <li>اكتبي <strong>35+40+25</strong> جوه خانة المبلغ مباشرة ويجمعها فوراً.</li>
            <li>تقدير تلقائي لـ «المسموح النهارده» وتوقع رصيد آخر الشهر.</li>
            <li>اسألي السجل بالعربي: «صرفنا كام على الفراخ الشهر اللي فات؟».</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="card" style="background: var(--teal-soft); border-color: #99f6e4;">
      <h2>1. جملة واحدة تفصّل المشوار كله («إدخال سريع بالصوت أو جملة واحدة»)</h2>
      <p style="margin-bottom: 10px;">في تطبيق الأندرويد اضغطي الميكروفون وتكلمي بالعامية المصرية، أو اكتبي الجملة مباشرة في الموبايل أو الويب:</p>
      <div class="demo-btns no-print">
        <button class="demo-btn active" onclick="pickDemo(0, this)">🛒 مشوار السوق</button>
        <button class="demo-btn" onclick="pickDemo(1, this)">💊 إمبارح والصيدلية</button>
        <button class="demo-btn" onclick="pickDemo(2, this)">💰 استلام وتحويش</button>
      </div>
      <div id="d-in" class="demo-input"></div>
      <div id="d-out" class="grid-3"></div>
      <p style="margin-top: 10px; font-size: 12.5px;">💡 يقبل الأرقام بالكلام («ميتين»، «ونص»)، يكتشف التواريخ («إمبارح»)، ويقترحلك كمان <strong>قائمة تسوق متوقعة</strong> من عاداتك.</p>
    </section>

    <section class="grid-2">
      <article class="card">
        <div class="feature-head">
          <div>
            <h3>2. «المسموح النهارده» وتوقع آخر الشهر</h3>
            <p>في بطاقة الرصيد الرئيسية</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54"><circle cx="32" cy="27" r="21" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.5"/><path d="M32 27 L42 18" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="27" r="3.5" fill="#0f766e"/></svg>
        </div>
        <p>بيحسبلك تصرفي كام يومياً بأمان بعد حجز قيمة الفواتير والالتزامات الثابتة اللي لسه مدفعتش.</p>
        <div class="pill">🎯 يدعم الدفع الجزئي: لو دفعتي 600 من فاتورة 1000، يظهر «متبقي 400» مع زر «استكمال».</div>
      </article>

      <article class="card">
        <div class="feature-head">
          <div>
            <h3>3. حاسبة السوق والعملات الأجنبية</h3>
            <p>داخل نافذة «تسجيل مصروف»</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54" direction="ltr"><rect x="10" y="6" width="44" height="42" rx="10" fill="#f0fdfa" stroke="#059669" stroke-width="2"/><rect x="16" y="12" width="32" height="10" rx="4" fill="#ffffff"/><text x="32" y="20" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="800">35+40</text></svg>
        </div>
        <p>اكتبي <strong dir="ltr">35+40+25</strong> في خانة المبلغ للجمع الفوري، أو اختاري الريال/الدولار/اليورو للتحويل بسعر الصرف المحفوظ.</p>
        <div class="pill">🛡️ بينبّهك لو كتبتي صفر زيادة بالغلط أو سجّلتي نفس العملية مرتين في 10 دقايق.</div>
      </article>

      <article class="card">
        <div class="feature-head">
          <div>
            <h3>4. اسألي السجل بالعربي في البحث</h3>
            <p>في شريط البحث أعلى السجل</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54" direction="ltr"><circle cx="26" cy="24" r="14" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.5"/><line x1="36" y1="34" x2="49" y2="45" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/><text x="26" y="28" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">؟</text></svg>
        </div>
        <p>اكتبي سؤال عادي مثل: <strong>«صرفنا كام على اللحمة الشهر اللي فات؟»</strong> أو <strong>«مصاريف البقالة آخر 3 شهور»</strong> — بيطلعلك الإجمالي والعمليات المكونة ليه مباشرة.</p>
      </article>

      <article class="card">
        <div class="feature-head">
          <div>
            <h3>5. ملاحظات ذكية + بيتعلم منك</h3>
            <p>تنبيهات الميزانية والتصنيف التلقائي</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54"><path d="M32 8 C22 8 16 15 16 24 C16 30 20 34 23 38 L41 38 C44 34 48 30 48 24 C48 15 42 8 32 8 Z" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/><line x1="25" y1="44" x2="39" y2="44" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/></svg>
        </div>
        <p>ينبهك بالزيادات مع زر <strong>«ليه؟»</strong>، ومواسم رمضان والعيد، ويتعلم تصنيف ملاحظاتكِ مع زر <strong>«+ ثبّتي كقاعدة»</strong> لأي مكان دائم.</p>
      </article>

      <article class="card">
        <div class="feature-head">
          <div>
            <h3>6. صندوق التحويش ومحاكي «ماذا لو؟»</h3>
            <p>ادخار مستقل عن المصاريف</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54"><rect x="12" y="16" width="40" height="28" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><circle cx="32" cy="8" r="4.5" fill="#d97706"/></svg>
        </div>
        <p>التحويش يتراكم من شهر لتاني بدون ما يدخل في حسابات الأكل والشرب، ويعرض المدة المتوقعة لتحقيق هدفك، وشريط «ماذا لو قللت بند؟» يحسبلك التوفير السنوي.</p>
      </article>

      <article class="card">
        <div class="feature-head">
          <div>
            <h3>7. صور الفواتير، الخصوصية، والتقارير</h3>
            <p>أرشفة + مشاركة + أمان</p>
          </div>
          <svg width="54" height="46" viewBox="0 0 64 54"><path d="M18 8h20l10 10v28H18z" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/><line x1="24" y1="24" x2="42" y2="24" stroke="#64748b" stroke-width="2"/><line x1="24" y1="32" x2="38" y2="32" stroke="#64748b" stroke-width="2"/></svg>
        </div>
        <p>حفظ صورة الفاتورة مضغوطة (مع قراءة Gemini الاختيارية عند وضع مفتاحك)، عين الخصوصية 👁️ لإخفاء الأرقام، وتصدير واتساب أسبوعي/شهري وPDF وExcel.</p>
      </article>
    </section>

    <section class="card">
      <h2>8. خلاصة الاستخدام المثالي في البيت</h2>
      <div class="grid-3">
        <div class="step-card">
          <div class="step-title">1. كل يوم (10 ثواني)</div>
          <p>استعملي «إدخال سريع بالصوت أو جملة واحدة» بعد كل مشوار بدل إدخال كل صنف لوحده.</p>
        </div>
        <div class="step-card">
          <div class="step-title">2. كل أسبوع</div>
          <p>راجعي «المسموح النهارده» وشريط الملاحظات الذكية لمتابعة وتيرة الصرف.</p>
        </div>
        <div class="step-card">
          <div class="step-title">3. آخر الشهر</div>
          <p>استعملي قائمة إغلاق الشهر، وخدي نسخة احتياطية JSON من الإعدادات أو تقرير PDF.</p>
        </div>
      </div>
      <div class="footer">تطبيق مصروف البيت • الإصدار v1.4.1 • Copyright Askalany Tech 2026</div>
    </section>
  </div>

  <script>
    var data = [
      {
        t: '«جبت فرخة بـ 220 وطماطم وخيار بـ 55 وتوك توك بـ 20»',
        rows: [
          { n: 'فرخة', a: '220 ج.م', c: 'لحوم وفراخ وأسماك' },
          { n: 'طماطم وخيار', a: '55 ج.م', c: 'خضار وفاكهة' },
          { n: 'توك توك', a: '20 ج.م', c: 'مواصلات ومشاوير' }
        ]
      },
      {
        t: '«دفعت 350 صيدلية إمبارح و150 عيش ومخبوزات النهارده»',
        rows: [
          { n: 'صيدلية (تاريخ إمبارح)', a: '350 ج.م', c: 'صحة وأدوية' },
          { n: 'عيش ومخبوزات', a: '150 ج.م', c: 'عيش ومخبوزات' }
        ]
      },
      {
        t: '«استلمت 5000 إنستاباي وحجزت 1000 تحويش»',
        rows: [
          { n: 'استلام رصيد', a: '+ 5,000 ج.م', c: 'إنستاباي (InstaPay)' },
          { n: 'تحويش', a: '1,000 ج.م', c: 'صندوق التحويش والادخار' }
        ]
      }
    ];
    function pickDemo(i, btn) {
      var btns = document.querySelectorAll('.demo-btn');
      for (var k = 0; k < btns.length; k++) btns[k].classList.remove('active');
      if (btn) btn.classList.add('active');
      var item = data[i];
      document.getElementById('d-in').textContent = item.t;
      document.getElementById('d-out').innerHTML = item.rows.map(function (r) {
        return '<div class="demo-item"><div class="demo-item-top"><span>' + r.n + '</span><span style="color:#0f766e">' + r.a + '</span></div><div style="color:#64748b">' + r.c + '</div></div>';
      }).join('');
    }
    pickDemo(0);
  </script>
</body>
</html>
````

## `public/privacy.html`

````html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>سياسة الخصوصية — مصروف البيت</title>
    <style>
      body {
        font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif;
        background: #f8faf9;
        color: #0f172a;
        margin: 0;
        padding: 24px 16px;
        line-height: 1.75;
      }
      .card {
        max-width: 720px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 20px;
        padding: 28px 24px;
        box-shadow: 0 8px 28px rgba(15, 118, 110, 0.08);
        border: 1px solid rgba(15, 118, 110, 0.12);
      }
      h1 {
        color: #0f766e;
        margin-top: 0;
        font-size: 1.6rem;
      }
      h2 {
        color: #0f172a;
        font-size: 1.15rem;
        margin-top: 22px;
      }
      .badge {
        display: inline-block;
        background: #ecfdf5;
        color: #047857;
        padding: 4px 12px;
        border-radius: 999px;
        font-size: 0.85rem;
        font-weight: 700;
        margin-bottom: 12px;
      }
      hr {
        border: none;
        border-top: 1px solid #e2e8f0;
        margin: 28px 0;
      }
      .ltr {
        direction: ltr;
        text-align: left;
      }
      a {
        color: #0f766e;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="badge">أوفلاين افتراضياً — ميزات سحابية اختيارية بمفتاحك الشخصي</span>
      <h1>سياسة الخصوصية — تطبيق مصروف البيت</h1>
      <p><strong>تاريخ التحديث:</strong> ديسمبر 2026</p>

      <h2>1. جمع البيانات وتخزينها محلياً</h2>
      <p>
        يعمل تطبيق <strong>مصروف البيت</strong> على مبدأ الأولوية المحلية (Local-First) بدون إنشاء حسابات أو تسجيل دخول وبدون أي خادم تابع للتطبيق.
        جميع بياناتك المالية الأساسية (المبالغ المستلمة، المصروفات، الملاحظات، التحويش، الالتزامات، صور الفواتير، والإعدادات) تُحفظ محلياً فقط داخل قاعدة بيانات جهازك (<code>IndexedDB</code>).
      </p>

      <h2>2. الميزات الاختيارية عبر الإنترنت (بإذنك ومفتاحك فقط)</h2>
      <p>
        لا يرسل التطبيق أي بيانات مالية أو صور إلى أي جهة خارجية تلقائياً. قد يقتصر الاتصال بالإنترنت أو بخدمات خارجية على حالتين اختياريتين فقط:
      </p>
      <ul>
        <li>
          <strong>قراءة الفواتير بالذكاء الاصطناعي (BYOK Gemini API):</strong> معطّلة افتراضياً؛ وإذا قمتِ بإضافة مفتاحك الشخصي من Google AI Studio وضغطتِ صراحةً على زر «قراءة الفاتورة»، تُرسل صورة تلك الفاتورة فقط إلى خوادم Google Gemini API لاستخراج المبلغ والبند وتخضع تلك المعالجة لسياسة Google. يُحفظ المفتاح محلياً في جهازك ولا يُدرج في النسخ الاحتياطية.
        </li>
        <li>
          <strong>الإدخال الصوتي العربي:</strong> في تطبيق الأندرويد يُستخدم محرك التعرف الصوتي للنظام (Google Speech Services — وقد يعمل بدون نت عند تنزيل حزمة اللغة العربية)، بينما في المتصفح (PWA) قد يعتمد محرك المتصفح على خدمة صوتية متصلة بالإنترنت. يمكنك دائماً الكتابة يدوياً بدون استخدام الصوت.
        </li>
      </ul>

      <h2>3. مشاركة الملفات والأذونات (Permissions)</h2>
      <p>
        يُنشئ التطبيق ملفات التصدير (ملخص واتساب، PDF، Excel، والنسخة الاحتياطية JSON) محلياً على جهازك وتتم مشاركتها فقط باختيارك الصريح.
        في نسخة الأندرويد قد يطلب التطبيق إذن <strong>الإشعارات (Notifications)</strong> فقط عند تفعيل التذكير اليومي، وإذن <strong>الميكروفون (RECORD_AUDIO)</strong> فقط عند الضغط على زر الإدخال الصوتي.
      </p>

      <h2>4. حذف البيانات</h2>
      <p>
        لك التحكم الكامل في بياناتك؛ يمكنك مسح بيانات أي شهر أو حذف التطبيق في أي وقت ليتم مسح كافة البيانات المخزنة على جهازك نهائياً.
      </p>

      <hr />

      <section class="ltr" lang="en">
        <h1>Privacy Policy — Masrouf El-Beit</h1>
        <p><strong>Last Updated:</strong> December 2026</p>

        <h2>1. Local-First Data Storage</h2>
        <p>
          <strong>Masrouf El-Beit</strong> is a local-first household expense tracker with no user accounts, no sign-in, and no developer-operated backend server.
          Your core financial records (income, expenses, notes, savings, recurring bills, receipt photos, and preferences) are stored locally on your device inside <code>IndexedDB</code>.
        </p>

        <h2>2. Optional Third-Party / Online Features</h2>
        <p>
          No analytics, ads, or automatic cloud uploads exist in the app. External network requests happen only when you explicitly invoke optional user-initiated features:
        </p>
        <ul>
          <li>
            <strong>Optional Receipt Scanning (BYOK Gemini API):</strong> Disabled by default. Only if you add your own Google AI Studio API key and explicitly tap the receipt extraction button is that single receipt image sent to Google Gemini API using your key. Your API key is stored locally on-device and excluded from backups.
          </li>
          <li>
            <strong>Voice Expense Entry:</strong> Uses Android&apos;s system speech recognizer (which supports offline Arabic language packs when downloaded) or the browser Web Speech API (which may process audio via your browser&apos;s speech service). Typing manually works completely offline.
          </li>
        </ul>

        <h2>3. Exports &amp; Permissions</h2>
        <p>
          Reports (WhatsApp text, PDF, Excel, JSON backups) are generated locally on your device and shared only at your explicit action.
          The Android app requests <strong>Notifications</strong> only when daily reminders are enabled, and <strong>Microphone (RECORD_AUDIO)</strong> only when you initiate voice entry.
        </p>

        <h2>4. Data Deletion</h2>
        <p>
          You have full control over your data and can reset monthly records inside Settings or uninstall the app at any time to remove all local data.
        </p>
      </section>

      <p style="margin-top: 24px">
        <a href="./">← العودة إلى تطبيق مصروف البيت</a>
      </p>
    </main>
  </body>
</html>
````

## `src/vite-env.d.ts`

````ts
/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare const __APP_VERSION__: string;
````

## `src/index.css`

````css
@import "tailwindcss";

@theme {
  --font-sans: "Cairo", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
}

@layer base {
  html {
    font-family: var(--font-sans);
    -webkit-tap-highlight-color: transparent;
    scroll-behavior: smooth;
  }

  body {
    background-color: #F8FAF9;
    padding-bottom: env(safe-area-inset-bottom);
  }
}

.safe-top {
  padding-top: max(0.75rem, env(safe-area-inset-top));
}

.safe-bottom {
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
}

.tabular-nums-clean {
  font-variant-numeric: tabular-nums;
}

@keyframes slideUpSheet {
  from {
    transform: translateY(100%);
    opacity: 0.7;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-sheet-up {
  animation: slideUpSheet 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeInToast {
  from {
    transform: translateY(12px) scale(0.96);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.animate-toast-in {
  animation: fadeInToast 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Hide scrollbars cleanly on horizontal chip strips if needed */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@media print {
  body {
    background: #ffffff !important;
    padding: 0 !important;
  }

  .no-print {
    display: none !important;
  }

  header {
    position: static !important;
    border: none !important;
    background: #ffffff !important;
  }

  section {
    box-shadow: none !important;
    break-inside: avoid;
  }
}
````

## `src/main.tsx`

````tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import { registerSW } from 'virtual:pwa-register';
import './hooks/usePwaInstall';
import App from './App.tsx';
import { AppErrorBoundary } from './components/AppErrorBoundary.tsx';
import './index.css';

if (Capacitor.isNativePlatform()) {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          registration.unregister().catch(() => {});
        }
      })
      .catch(() => {});
  }
} else {
  // Reload safely only when an existing SW controller is replaced by a newer deployment
  if ('serviceWorker' in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }

  registerSW({ immediate: true });
}

navigator.storage?.persist?.().catch(() => {});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
````

## `src/sw.ts`

````ts
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';

type ManifestEntry = {
  url: string;
  revision: string | null;
};

interface SwGlobalScope {
  __WB_MANIFEST: Array<ManifestEntry | string>;
  skipWaiting: () => Promise<void>;
  clients: {
    claim: () => Promise<void>;
  };
  addEventListener: (
    type: string,
    listener: (event: Event & { waitUntil?: (promise: Promise<unknown>) => void }) => void,
  ) => void;
}

const sw = self as unknown as SwGlobalScope;

cleanupOutdatedCaches();
precacheAndRoute((self as unknown as SwGlobalScope).__WB_MANIFEST);

sw.addEventListener('install', () => {
  void sw.skipWaiting();
});

sw.addEventListener('activate', (event) => {
  event.waitUntil?.(sw.clients.claim());
});
````

## `src/App.tsx`

````tsx
import { Capacitor } from '@capacitor/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  Mic,
  Plus,
  Settings,
  Share2,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { AnalyticsCard } from './components/AnalyticsCard';
import { ExportShareModal } from './components/ExportShareModal';
import { HeroSummary } from './components/HeroSummary';
import { InstallGuideModal } from './components/InstallGuideModal';
import { LedgerList } from './components/LedgerList';
import { QuickVoiceModal } from './components/QuickVoiceModal';
import { RecurringBillsCard } from './components/RecurringBillsCard';
import { SavingsCard } from './components/SavingsCard';
import { SettingsModal } from './components/SettingsModal';
import { SmartInsightsStrip } from './components/SmartInsightsStrip';
import {
  TransactionModal,
  type QuickNoteSuggestion,
} from './components/TransactionModal';
import {
  APP_COPYRIGHT,
  APP_VERSION,
} from './constants/appInfo';
import {
  DEFAULT_CATEGORIES,
  SAVINGS_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from './constants/categories';
import {
  DEFAULT_CURRENCY_CODE,
  getCurrencyByCode,
} from './constants/currencies';
import {
  addTransaction,
  db,
  DEFAULT_RECURRING_BILLS,
  exportBackupJson,
  markBackupCompleted,
  saveReceipt,
  setSetting,
  SETTINGS_KEYS,
  type RecurringBill,
  type SavingsGoal,
  type Transaction,
  type TransactionType,
  type UserClassificationRule,
} from './db/database';
import { usePwaInstall } from './hooks/usePwaInstall';
import { syncDailyReminderNotification } from './utils/notifications';
import { shareOrDownloadFile } from './utils/shareFile';
import {
  formatMonthArabic,
  getCurrentMonthKey,
  shiftMonthKey,
} from './utils/format';
import {
  computeEndOfMonthForecast,
  computeMonthSummary,
  computePrevMonthSpentForPeriod,
  computeSafeToSpend,
  computeSavingsStats,
  estimateRemainingBills,
} from './utils/summary';
import { buildExpenseClassifier } from './utils/classifier';
import {
  computeBillDuePredictions,
  computeGoalEta,
  computeHistoricalVariableDailyRate,
  computeMonthCloseChecklist,
  computePredictedShoppingList,
  computeSixMonthTrend,
  computeSmartInsights,
  type InsightAction,
} from './utils/insights';

const STARTER_EXPENSE_NOTES: QuickNoteSuggestion[] = [
  { note: 'عيش', categoryId: 'bakery' },
  { note: 'لبن وزبادي', categoryId: 'groceries' },
  { note: 'توك توك', categoryId: 'transport' },
  { note: 'خضار من السوق', categoryId: 'veg_fruit' },
];

const STARTER_INCOME_NOTES: QuickNoteSuggestion[] = [
  { note: 'مصروف الأسبوع', paymentMethod: 'كاش (نقدي)' },
  { note: 'تحويل إنستاباي', paymentMethod: 'إنستاباي (InstaPay)' },
];

declare global {
  interface Window {
    __MASROUF_QUICK_ACTION__?: TransactionType;
  }
}

export default function App() {
  const [monthKey, setMonthKey] = useState<string>(() => getCurrentMonthKey());
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const [txModalOpen, setTxModalOpen] = useState(false);
  const [txModalMode, setTxModalMode] = useState<TransactionType>('expense');
  const [txInitialCategoryId, setTxInitialCategoryId] = useState<string | null>(null);
  const [txInitialPaymentMethod, setTxInitialPaymentMethod] = useState<string | null>(null);
  const [txInitialNote, setTxInitialNote] = useState<string | null>(null);
  const [txInitialAmount, setTxInitialAmount] = useState<number | null>(null);
  const [txInitialRecurringBillId, setTxInitialRecurringBillId] = useState<string | null>(null);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [showFloatingAdd, setShowFloatingAdd] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [undoDeletedData, setUndoDeletedData] = useState<{
    tx: Transaction;
    receiptBlob?: Blob;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const reminderSyncedRef = useRef(false);

  const { isInstalled, canPromptNatively, triggerInstall } = usePwaInstall();

  const showToast = useCallback(
    (msg: string, undoData: { tx: Transaction; receiptBlob?: Blob } | null = null) => {
      setToastMessage(msg);
      setUndoDeletedData(undoData);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastMessage(null);
        setUndoDeletedData(null);
      }, undoData ? 5000 : 2600);
    },
    [],
  );

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingAdd(window.scrollY > 280);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSelectedCategoryId(null);
  }, [monthKey]);

  const openNewModal = useCallback(
    (
      mode: TransactionType,
      opts?: {
        categoryId?: string;
        paymentMethod?: string;
        note?: string;
        amount?: number;
        recurringBillId?: string;
      },
    ) => {
      setEditingTx(null);
      setTxModalMode(mode);
      setTxInitialCategoryId(opts?.categoryId ?? null);
      setTxInitialPaymentMethod(opts?.paymentMethod ?? null);
      setTxInitialNote(opts?.note ?? null);
      setTxInitialAmount(opts?.amount ?? null);
      setTxInitialRecurringBillId(opts?.recurringBillId ?? null);
      setSettingsOpen(false);
      setExportModalOpen(false);
      setInstallGuideOpen(false);
      setVoiceModalOpen(false);
      setTxModalOpen(true);
    },
    [],
  );

  // Listen for Android App Shortcuts (cold launch + warm resume)
  useEffect(() => {
    const handleQuickAction = (type?: TransactionType) => {
      if (type === 'expense' || type === 'income') {
        window.__MASROUF_QUICK_ACTION__ = undefined;
        openNewModal(type);
      }
    };

    if (window.__MASROUF_QUICK_ACTION__) {
      handleQuickAction(window.__MASROUF_QUICK_ACTION__);
    }

    const onEvent = (e: Event) => {
      const detail = (e as CustomEvent<TransactionType>).detail;
      handleQuickAction(detail);
    };
    window.addEventListener('masroufQuickAction', onEvent);
    return () => window.removeEventListener('masroufQuickAction', onEvent);
  }, [openNewModal]);

  // Live database queries
  const allTransactions =
    useLiveQuery(() => db.transactions.toArray(), []) ?? [];

  const monthTransactions =
    useLiveQuery(
      () => db.transactions.where('monthKey').equals(monthKey).toArray(),
      [monthKey],
    ) ?? [];

  const receiptKeys =
    useLiveQuery(() => db.receipts.toCollection().primaryKeys(), []) ?? [];
  const receiptTxIds = useMemo(() => new Set(receiptKeys), [receiptKeys]);

  const currentRealMonth = getCurrentMonthKey();
  const prevMonthKey = useMemo(() => shiftMonthKey(monthKey, -1), [monthKey]);
  const prevMonthSpent =
    useLiveQuery(async () => {
      const prevTxs = await db.transactions
        .where('monthKey')
        .equals(prevMonthKey)
        .toArray();
      const maxDay =
        monthKey === currentRealMonth ? new Date().getDate() : undefined;
      return computePrevMonthSpentForPeriod(prevTxs, maxDay);
    }, [prevMonthKey, monthKey, currentRealMonth]) ?? 0;

  const rawSettingsQuery = useLiveQuery(() => db.settings.toArray(), []);
  const allSettings = rawSettingsQuery ?? [];
  const settingsMap = useMemo(() => {
    const m = new Map<string, unknown>();
    for (const s of allSettings) m.set(s.key, s.value);
    return m;
  }, [allSettings]);

  const carryOverEnabled = Boolean(settingsMap.get(SETTINGS_KEYS.CARRY_OVER_ENABLED));
  const privacyMode = Boolean(settingsMap.get(SETTINGS_KEYS.PRIVACY_MODE));
  const dailyReminderEnabled = Boolean(
    settingsMap.get(SETTINGS_KEYS.DAILY_REMINDER_ENABLED),
  );
  const reminderHour =
    typeof settingsMap.get(SETTINGS_KEYS.REMINDER_HOUR) === 'number'
      ? (settingsMap.get(SETTINGS_KEYS.REMINDER_HOUR) as number)
      : 21;

  useEffect(() => {
    if (rawSettingsQuery === undefined || reminderSyncedRef.current) return;
    reminderSyncedRef.current = true;
    if (Capacitor.isNativePlatform() && dailyReminderEnabled) {
      void syncDailyReminderNotification(true, reminderHour);
    }
  }, [rawSettingsQuery, dailyReminderEnabled, reminderHour]);

  const currencyCode =
    (settingsMap.get(SETTINGS_KEYS.CURRENCY) as string | undefined) ??
    DEFAULT_CURRENCY_CODE;
  const activeCurrency = useMemo(
    () => getCurrencyByCode(currencyCode),
    [currencyCode],
  );
  const categoryBudgets =
    (settingsMap.get(SETTINGS_KEYS.CATEGORY_BUDGETS) as
      | Record<string, number>
      | undefined) ?? {};
  const exchangeRates =
    (settingsMap.get(SETTINGS_KEYS.EXCHANGE_RATES) as
      | Record<string, number>
      | undefined) ?? {};
  const exchangeRateUpdatedAt =
    (settingsMap.get(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT) as
      | Record<string, string>
      | undefined) ?? {};
  const classificationRules: UserClassificationRule[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.CLASSIFICATION_RULES);
    return Array.isArray(raw) ? (raw as UserClassificationRule[]) : [];
  }, [settingsMap]);
  const savingsGoal =
    (settingsMap.get(SETTINGS_KEYS.SAVINGS_GOAL) as SavingsGoal | null | undefined) ??
    null;
  const lastBackupAt =
    (settingsMap.get(SETTINGS_KEYS.LAST_BACKUP_AT) as string | undefined) ?? null;
  const backupDismissedMonth =
    (settingsMap.get(SETTINGS_KEYS.BACKUP_DISMISSED_MONTH) as string | undefined) ??
    null;

  const recurringBills: RecurringBill[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.RECURRING_BILLS);
    if (Array.isArray(raw)) return raw as RecurringBill[];
    return DEFAULT_RECURRING_BILLS;
  }, [settingsMap]);

  const categories: ExpenseCategory[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.CATEGORIES);
    if (Array.isArray(raw) && raw.length > 0) {
      const list = raw as ExpenseCategory[];
      if (!list.some((c) => c.id === SAVINGS_CATEGORY_ID)) {
        return [...list, SAVINGS_CATEGORY];
      }
      return list;
    }
    return DEFAULT_CATEGORIES;
  }, [settingsMap]);

  const categoriesMap = useMemo(() => {
    const map = new Map<string, ExpenseCategory>();
    for (const c of categories) {
      map.set(c.id, c);
    }
    for (const c of DEFAULT_CATEGORIES) {
      if (!map.has(c.id)) {
        map.set(c.id, c);
      }
    }
    return map;
  }, [categories]);

  const recentMeta = useLiveQuery(async () => {
    const all = await db.transactions.orderBy('id').reverse().limit(150).toArray();
    const totalCount = await db.transactions.count();

    const buildSuggestions = (type: TransactionType): QuickNoteSuggestion[] => {
      const counts = new Map<
        string,
        { count: number; categoryId?: string; paymentMethod?: string }
      >();
      for (const tx of all) {
        if (tx.type !== type) continue;
        const note = tx.note.trim();
        if (!note) continue;
        const prev = counts.get(note);
        if (prev) {
          prev.count += 1;
        } else {
          counts.set(note, {
            count: 1,
            categoryId: tx.categoryId,
            paymentMethod: tx.paymentMethod,
          });
        }
      }
      return Array.from(counts.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 5)
        .map(([note, meta]) => ({
          note,
          categoryId: meta.categoryId,
          paymentMethod: meta.paymentMethod,
        }));
    };

    const expenseNotes = buildSuggestions('expense');
    const incomeNotes = buildSuggestions('income');

    return {
      totalCount,
      expenseNotes: expenseNotes.length > 0 ? expenseNotes : STARTER_EXPENSE_NOTES,
      incomeNotes: incomeNotes.length > 0 ? incomeNotes : STARTER_INCOME_NOTES,
    };
  }, []) ?? {
    totalCount: 0,
    expenseNotes: STARTER_EXPENSE_NOTES,
    incomeNotes: STARTER_INCOME_NOTES,
  };

  const priorBalance =
    useLiveQuery(async () => {
      if (!carryOverEnabled) return 0;
      const priorTxs = await db.transactions
        .where('monthKey')
        .below(monthKey)
        .toArray();
      let net = 0;
      for (const tx of priorTxs) {
        net += tx.type === 'income' ? tx.amount : -tx.amount;
      }
      return Math.round(net * 100) / 100;
    }, [monthKey, carryOverEnabled]) ?? 0;

  const savingsStats =
    useLiveQuery(async () => {
      const upToMonthTxs = await db.transactions
        .where('monthKey')
        .belowOrEqual(monthKey)
        .toArray();
      return computeSavingsStats(upToMonthTxs, monthKey);
    }, [monthKey]) ?? { balance: 0, monthAdded: 0, monthWithdrawn: 0 };

  const summary = useMemo(
    () =>
      computeMonthSummary({
        monthKey,
        monthTransactions,
        carryOverEnabled,
        priorBalance,
        categoriesMap,
      }),
    [monthKey, monthTransactions, carryOverEnabled, priorBalance, categoriesMap],
  );

  const isCurrentMonth = monthKey === currentRealMonth;

  const classifier = useMemo(
    () => buildExpenseClassifier(allTransactions, categories, classificationRules),
    [allTransactions, categories, classificationRules],
  );

  const allExpenseTransactions = useMemo(
    () => allTransactions.filter((tx) => tx.type === 'expense'),
    [allTransactions],
  );

  const remainingBillsEstimate = useMemo(
    () =>
      estimateRemainingBills({
        bills: recurringBills,
        monthTransactions,
        historicalTransactions: allTransactions,
      }),
    [recurringBills, monthTransactions, allTransactions],
  );

  const safeToSpend = useMemo(() => {
    if (!isCurrentMonth) return null;
    return computeSafeToSpend({
      monthKey,
      remaining: summary.remaining,
      unpaidBillsCount: remainingBillsEstimate.unpaidCount,
      estimatedRemainingBills: remainingBillsEstimate.estimatedTotal,
    });
  }, [isCurrentMonth, monthKey, summary.remaining, remainingBillsEstimate]);

  const eomForecast = useMemo(() => {
    if (!isCurrentMonth) return null;
    const histVarRate = computeHistoricalVariableDailyRate(
      allTransactions,
      recurringBills,
      monthKey,
    );
    return computeEndOfMonthForecast({
      monthKey,
      monthTransactions,
      bills: recurringBills,
      remaining: summary.remaining,
      estimatedRemainingBills: remainingBillsEstimate.estimatedTotal,
      historicalVariableDailyRate: histVarRate,
    });
  }, [
    isCurrentMonth,
    allTransactions,
    recurringBills,
    monthKey,
    monthTransactions,
    summary.remaining,
    remainingBillsEstimate.estimatedTotal,
  ]);

  const sixMonthTrend = useMemo(
    () => computeSixMonthTrend(allTransactions, monthKey),
    [allTransactions, monthKey],
  );

  const duePredictions = useMemo(() => {
    if (!isCurrentMonth) return undefined;
    return computeBillDuePredictions({
      bills: recurringBills,
      monthTransactions,
      historicalTransactions: allTransactions,
      currentMonthKey: monthKey,
      todayDayOfMonth: new Date().getDate(),
    });
  }, [isCurrentMonth, recurringBills, monthTransactions, allTransactions, monthKey]);

  const smartInsights = useMemo(
    () =>
      computeSmartInsights({
        currentMonthKey: monthKey,
        monthTransactions,
        allTransactions,
        categoriesMap,
        bills: recurringBills,
        categoryBudgets,
        carryOverEnabled,
        monthIncome: summary.monthIncome,
        monthSavingsWithdrawn: summary.monthSavingsWithdrawn,
        exchangeRates,
        exchangeRateUpdatedAt,
        currencySymbol: activeCurrency.symbol,
        privacyMode,
      }),
    [
      monthKey,
      monthTransactions,
      allTransactions,
      categoriesMap,
      recurringBills,
      categoryBudgets,
      carryOverEnabled,
      summary.monthIncome,
      summary.monthSavingsWithdrawn,
      exchangeRates,
      exchangeRateUpdatedAt,
      activeCurrency.symbol,
      privacyMode,
    ],
  );

  const goalEta = useMemo(
    () =>
      computeGoalEta({
        savingsGoal,
        savingsBalance: savingsStats.balance,
        allTransactions,
        currentMonthKey: monthKey,
      }),
    [savingsGoal, savingsStats.balance, allTransactions, monthKey],
  );

  const predictedShopping = useMemo(
    () =>
      computePredictedShoppingList({
        allTransactions,
        categories,
        bills: recurringBills,
      }),
    [allTransactions, categories, recurringBills],
  );

  const handleInsightAction = useCallback(
    (action: InsightAction) => {
      if (action.type === 'pay_bill') {
        const bill = recurringBills.find((b) => b.id === action.targetId);
        if (bill) {
          openNewModal('expense', {
            categoryId: bill.categoryId,
            note: bill.name,
            amount: bill.defaultAmount,
            recurringBillId: bill.id,
          });
        }
      } else if (action.type === 'filter_category') {
        setSelectedCategoryId(action.targetId);
      } else if (action.type === 'add_income') {
        openNewModal('income');
      } else if (action.type === 'add_recurring_bill' && action.payload) {
        const nextBill: RecurringBill = {
          id: `bill_${Date.now()}`,
          name: action.payload.name,
          categoryId: action.payload.categoryId,
          defaultAmount: action.payload.defaultAmount,
        };
        void setSetting(SETTINGS_KEYS.RECURRING_BILLS, [
          ...recurringBills,
          nextBill,
        ]).then(() => {
          showToast(`تمت إضافة «${nextBill.name}» إلى الالتزامات الشهرية ✓`);
        });
      }
    },
    [recurringBills, openNewModal, showToast],
  );

  const monthCloseChecklist = useMemo(
    () =>
      computeMonthCloseChecklist({
        currentMonthKey: monthKey,
        bills: recurringBills,
        monthTransactions,
        monthSavingsAdded: savingsStats.monthAdded,
        lastBackupAt,
      }),
    [monthKey, recurringBills, monthTransactions, savingsStats.monthAdded, lastBackupAt],
  );

  const contextualExpenseNotes = useMemo(() => {
    const base = [...recentMeta.expenseNotes];
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay();
    const dayOfMonth = now.getDate();

    const candidates: QuickNoteSuggestion[] = [];
    if (hour >= 5 && hour < 12) {
      candidates.push({ note: 'عيش', categoryId: 'bakery' });
      candidates.push({ note: 'لبن وزبادي', categoryId: 'groceries' });
    }
    if (dayOfWeek === 4 || dayOfWeek === 5) {
      candidates.push({ note: 'خضار من السوق', categoryId: 'veg_fruit' });
    }
    if (dayOfMonth <= 5 && recurringBills.length > 0) {
      candidates.push({
        note: recurringBills[0].name,
        categoryId: recurringBills[0].categoryId,
      });
    }

    for (const c of candidates) {
      if (base.length >= 6) break;
      if (!base.some((b) => b.note === c.note)) {
        base.push(c);
      }
    }
    return base;
  }, [recentMeta.expenseNotes, recurringBills]);

  const shouldShowBackupReminder = useMemo(() => {
    if (recentMeta.totalCount < 3) return false;
    if (backupDismissedMonth === currentRealMonth) return false;
    if (!lastBackupAt) return true;
    const ageMs = Date.now() - new Date(lastBackupAt).getTime();
    return ageMs > 25 * 24 * 60 * 60 * 1000;
  }, [recentMeta.totalCount, backupDismissedMonth, currentRealMonth, lastBackupAt]);

  const openEditModal = (tx: Transaction) => {
    setEditingTx(tx);
    setTxModalMode(tx.type);
    setTxInitialCategoryId(null);
    setTxInitialPaymentMethod(null);
    setTxInitialNote(null);
    setTxInitialAmount(null);
    setTxInitialRecurringBillId(null);
    setTxModalOpen(true);
  };

  const handleInstallApp = async () => {
    const result = await triggerInstall();
    if (result === 'accepted') {
      showToast('تم تثبيت التطبيق على جهازك بنجاح ✓');
      setSettingsOpen(false);
    } else if (result === 'manual') {
      setSettingsOpen(false);
      setInstallGuideOpen(true);
    }
  };

  const handleQuickBackupNow = async () => {
    try {
      const jsonStr = await exportBackupJson();
      const fileName = `masrouf-el-beit-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const res = await shareOrDownloadFile(
        blob,
        fileName,
        'نسخة احتياطية - مصروف البيت',
      );
      if (res !== 'cancelled') {
        await markBackupCompleted();
        showToast('تم حفظ النسخة الاحتياطية بنجاح ✓');
      }
    } catch {
      showToast('تعذر حفظ النسخة الاحتياطية');
    }
  };

  return (
    <div className="min-h-dvh bg-[#F8FAF9] pb-24">
      {/* Sticky Top Header */}
      <header className="safe-top sticky top-0 z-30 border-b border-teal-900/10 bg-[#F8FAF9]/92 px-4 pb-3 backdrop-blur-md">
        <div className="mx-auto max-w-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-sm shadow-teal-900/20">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold leading-tight text-slate-900">
                  مصروف البيت
                </h1>
              </div>
            </div>

            <div className="no-print flex items-center gap-1.5">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallApp}
                  aria-label="تحميل التطبيق للعمل محلياً"
                  title="تحميل التطبيق للعمل بدون إنترنت"
                  className="flex h-10 items-center gap-1.5 rounded-2xl bg-teal-50 px-3 text-xs font-extrabold text-teal-800 shadow-xs ring-1 ring-teal-200/80 hover:bg-teal-100 active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  <span>تثبيت</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setExportModalOpen(true)}
                aria-label="تصدير ومشاركة ملخص الشهر"
                title="مشاركة وتصدير (واتساب / PDF / Excel)"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal-800 shadow-xs ring-1 ring-slate-200/80 hover:bg-teal-50 active:scale-95"
              >
                <Share2 className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="الإعدادات والنسخ الاحتياطي"
                title="الإعدادات والنسخ الاحتياطي"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-xs ring-1 ring-slate-200/80 hover:bg-slate-100 active:scale-95"
              >
                <Settings className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Month Switcher */}
          <div className="no-print mt-3 flex items-center justify-between gap-1 rounded-2xl bg-white p-1.5 shadow-xs ring-1 ring-slate-200/75">
            <button
              type="button"
              onClick={() => setMonthKey((m) => shiftMonthKey(m, -1))}
              className="flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 active:scale-95"
            >
              <ChevronRight className="h-4 w-4 text-teal-700" />
              <span>الشهر السابق</span>
            </button>

            <button
              type="button"
              onClick={() => setMonthKey(getCurrentMonthKey())}
              title="العودة للشهر الحالي"
              className="rounded-xl px-3 py-1.5 text-sm font-extrabold text-teal-900 hover:bg-teal-50/70"
            >
              {formatMonthArabic(monthKey)}
            </button>

            <button
              type="button"
              onClick={() => setMonthKey((m) => shiftMonthKey(m, 1))}
              className="flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 active:scale-95"
            >
              <span>الشهر التالي</span>
              <ChevronLeft className="h-4 w-4 text-teal-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Page Scrollable Content */}
      <main className="mx-auto max-w-lg space-y-4 px-4 pt-4">
        <HeroSummary
          monthIncome={summary.monthIncome}
          carriedOver={summary.carriedOver}
          carryOverEnabled={carryOverEnabled}
          totalSpent={summary.totalSpent}
          todaySpent={summary.todaySpent}
          prevMonthSpent={prevMonthSpent}
          monthSavingsAdded={summary.monthSavingsAdded}
          monthSavingsWithdrawn={summary.monthSavingsWithdrawn}
          isCurrentMonth={isCurrentMonth}
          remaining={summary.remaining}
          dailyAverage={summary.dailyAverage}
          safeToSpend={safeToSpend}
          forecast={eomForecast}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onTogglePrivacy={() =>
            void setSetting(SETTINGS_KEYS.PRIVACY_MODE, !privacyMode)
          }
        />

        {/* Primary Action Buttons */}
        <section aria-label="إجراءات سريعة" className="no-print space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => openNewModal('expense')}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#0F766E] px-4 py-4 text-white shadow-md shadow-teal-900/15 transition-transform hover:bg-teal-800 active:scale-[0.97]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-sm font-extrabold sm:text-base">
                تسجيل مصروف
              </span>
            </button>

            <button
              type="button"
              onClick={() => openNewModal('income')}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#059669] px-4 py-4 text-white shadow-md shadow-emerald-900/15 transition-transform hover:bg-emerald-700 active:scale-[0.97]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Plus className="h-5 w-5" />
              </span>
              <div className="text-right leading-tight">
                <span className="block text-sm font-extrabold sm:text-base">
                  استلام مصروف
                </span>
                <span className="block text-[10px] font-semibold text-emerald-100">
                  إضافة رصيد
                </span>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setVoiceModalOpen(true)}
            className="flex w-full items-center justify-between gap-2 rounded-2xl border border-teal-200/90 bg-white px-3.5 py-2.5 text-right shadow-xs transition-colors hover:bg-teal-50/50 active:scale-[0.99]"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Mic className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-extrabold text-slate-800">
                  إدخال سريع بالصوت أو جملة واحدة
                </span>
                <span className="block text-[10px] font-medium text-slate-500">
                  مثال: «جبت فرخة بـ 220 وطماطم وخيار بـ 55»
                </span>
              </span>
            </span>
            <span className="shrink-0 rounded-xl bg-teal-50 px-2.5 py-1 text-[11px] font-extrabold text-teal-800">
              جرّبي الآن
            </span>
          </button>
        </section>

        {/* Collapsible Savings Box Card + Optional Goal */}
        <SavingsCard
          savingsBalance={savingsStats.balance}
          monthAdded={savingsStats.monthAdded}
          monthWithdrawn={savingsStats.monthWithdrawn}
          savingsGoal={savingsGoal}
          goalEta={goalEta}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onAddToSavings={() =>
            openNewModal('expense', { categoryId: SAVINGS_CATEGORY_ID })
          }
          onWithdrawFromSavings={() =>
            openNewModal('income', { paymentMethod: SAVINGS_WITHDRAW_METHOD })
          }
          onToast={showToast}
        />

        {/* Recurring Monthly Fixed Obligations */}
        <RecurringBillsCard
          bills={recurringBills}
          monthTransactions={monthTransactions}
          allTransactions={allTransactions}
          categories={categories}
          duePredictions={duePredictions}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onPayBill={(bill) =>
            openNewModal('expense', {
              categoryId: bill.categoryId,
              note: bill.name,
              amount: bill.defaultAmount,
              recurringBillId: bill.id,
            })
          }
          onToast={showToast}
        />

        {/* Deterministic Smart Insights Strip */}
        <SmartInsightsStrip
          insights={smartInsights}
          onAction={handleInsightAction}
        />

        {/* End-of-Month Closing Checklist (last 4 days of current month) */}
        {isCurrentMonth &&
          monthCloseChecklist.shouldShow &&
          !(
            monthCloseChecklist.allBillsPaid &&
            monthCloseChecklist.hasSavingsThisMonth &&
            monthCloseChecklist.hasBackupThisMonth
          ) && (
            <section
              aria-label="قائمة إغلاق الشهر"
              className="no-print rounded-2xl border border-teal-200/80 bg-white p-3.5 shadow-xs"
            >
              <p className="text-xs font-extrabold text-teal-900">
                قائمة إغلاق {formatMonthArabic(monthKey)}
              </p>
              <div className="mt-2 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.allBillsPaid ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500" />
                    )}
                    <span>
                      {monthCloseChecklist.allBillsPaid
                        ? 'كل الالتزامات الشهرية مدفوعة'
                        : `متبقي ${monthCloseChecklist.unpaidBillsCount} التزام شهري`}
                    </span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.hasSavingsThisMonth ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-400" />
                    )}
                    <span>حجز مبلغ في صندوق التحويش</span>
                  </span>
                  {!monthCloseChecklist.hasSavingsThisMonth && (
                    <button
                      type="button"
                      onClick={() =>
                        openNewModal('expense', { categoryId: SAVINGS_CATEGORY_ID })
                      }
                      className="rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-extrabold text-blue-700"
                    >
                      حجز الآن
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.hasBackupThisMonth ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500" />
                    )}
                    <span>حفظ نسخة احتياطية للشهر</span>
                  </span>
                  {!monthCloseChecklist.hasBackupThisMonth && (
                    <button
                      type="button"
                      onClick={handleQuickBackupNow}
                      className="rounded-lg bg-teal-50 px-2 py-1 text-[10px] font-extrabold text-teal-800"
                    >
                      نسخ الآن
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}

        {/* Gentle Monthly Backup Reminder */}
        {shouldShowBackupReminder && (
          <div className="no-print flex items-center justify-between gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-700" />
              <p className="text-xs font-bold text-amber-900">
                احفظي نسخة احتياطية لبياناتك هذا الشهر لحمايتها من الفقدان
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleQuickBackupNow}
                className="rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95"
              >
                حفظ الآن
              </button>
              <button
                type="button"
                aria-label="تأجيل التذكير"
                onClick={() =>
                  void setSetting(
                    SETTINGS_KEYS.BACKUP_DISMISSED_MONTH,
                    currentRealMonth,
                  )
                }
                className="rounded-lg p-1 text-amber-700 hover:bg-amber-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Live Spending Analytics Section */}
        <AnalyticsCard
          breakdown={summary.breakdown}
          totalSpent={summary.totalSpent}
          selectedCategoryId={selectedCategoryId}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          categoryBudgets={categoryBudgets}
          sixMonthTrend={sixMonthTrend}
          onSelectCategory={setSelectedCategoryId}
        />

        {/* Chronological Transaction Ledger */}
        <LedgerList
          transactions={monthTransactions}
          allTransactions={allTransactions}
          categories={categories}
          categoriesMap={categoriesMap}
          classifier={classifier}
          currentMonthKey={monthKey}
          selectedCategoryId={selectedCategoryId}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          receiptTxIds={receiptTxIds}
          onClearCategoryFilter={() => setSelectedCategoryId(null)}
          onEditTransaction={openEditModal}
        />

        {/* App Version & Copyright Footer */}
        <footer className="no-print pt-2 pb-4 text-center">
          <p className="text-xs font-extrabold text-slate-600">
            مصروف البيت • الإصدار{' '}
            <span dir="ltr" className="tabular-nums-clean text-teal-800">
              v{APP_VERSION}
            </span>
          </p>
          <p dir="ltr" className="mt-0.5 text-[11px] font-semibold text-slate-400">
            {APP_COPYRIGHT}
          </p>
        </footer>
      </main>

      {/* Subtle Floating '+' Button when scrolled */}
      {showFloatingAdd &&
        !txModalOpen &&
        !voiceModalOpen &&
        !settingsOpen &&
        !exportModalOpen &&
        !installGuideOpen && (
          <button
            type="button"
            onClick={() => openNewModal('expense')}
            aria-label="تسجيل مصروف سريع"
            className="no-print fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-xl shadow-teal-900/25 ring-4 ring-white transition-transform hover:bg-teal-800 active:scale-90"
          >
            <Plus className="h-7 w-7" />
          </button>
        )}

      {/* Quick Voice & Egyptian Smart Parser Modal */}
      <QuickVoiceModal
        isOpen={voiceModalOpen}
        categories={categories}
        recurringBills={recurringBills}
        classifier={classifier}
        predictedShopping={predictedShopping}
        currencyCode={currencyCode}
        currencySymbol={activeCurrency.symbol}
        exchangeRates={exchangeRates}
        exchangeRateUpdatedAt={exchangeRateUpdatedAt}
        onClose={() => setVoiceModalOpen(false)}
        onSuccess={showToast}
      />

      {/* Add / Edit Transaction Bottom Sheet */}
      <TransactionModal
        isOpen={txModalOpen}
        mode={txModalMode}
        categories={categories}
        editingTransaction={editingTx}
        initialCategoryId={txInitialCategoryId}
        initialPaymentMethod={txInitialPaymentMethod}
        initialNote={txInitialNote}
        initialAmount={txInitialAmount}
        initialRecurringBillId={txInitialRecurringBillId}
        recurringBills={recurringBills}
        quickNotes={
          (editingTx?.type ?? txModalMode) === 'expense'
            ? contextualExpenseNotes
            : recentMeta.incomeNotes
        }
        classifier={classifier}
        allExpenseTransactions={allExpenseTransactions}
        exchangeRateUpdatedAt={exchangeRateUpdatedAt}
        classificationRules={classificationRules}
        availableSavings={savingsStats.balance}
        currency={activeCurrency}
        exchangeRates={exchangeRates}
        onClose={() => {
          setTxModalOpen(false);
          setEditingTx(null);
          setTxInitialCategoryId(null);
          setTxInitialPaymentMethod(null);
          setTxInitialNote(null);
          setTxInitialAmount(null);
          setTxInitialRecurringBillId(null);
        }}
        onSuccess={showToast}
        onDeleted={(deletedTx, deletedReceiptBlob) =>
          showToast('تم حذف العملية', {
            tx: deletedTx,
            receiptBlob: deletedReceiptBlob,
          })
        }
      />

      {/* Export & Share Modal (WhatsApp / PDF / Excel) */}
      <ExportShareModal
        isOpen={exportModalOpen}
        data={{
          monthKey,
          monthIncome: summary.monthIncome,
          carriedOver: summary.carriedOver,
          carryOverEnabled,
          totalSpent: summary.totalSpent,
          remaining: summary.remaining,
          monthSavingsAdded: summary.monthSavingsAdded,
          monthSavingsWithdrawn: summary.monthSavingsWithdrawn,
          savingsBalance: savingsStats.balance,
          currencySymbol: activeCurrency.symbol,
          breakdown: summary.breakdown,
          transactions: monthTransactions,
          categoriesMap,
        }}
        allTransactions={allTransactions}
        onClose={() => setExportModalOpen(false)}
        onToast={showToast}
      />

      {/* Settings & Backup Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        monthKey={monthKey}
        carryOverEnabled={carryOverEnabled}
        dailyReminderEnabled={dailyReminderEnabled}
        reminderHour={reminderHour}
        currencyCode={currencyCode}
        currencySymbol={activeCurrency.symbol}
        categories={categories}
        categoryBudgets={categoryBudgets}
        classificationRules={classificationRules}
        allTransactions={allTransactions}
        isAppInstalled={isInstalled}
        canPromptInstall={canPromptNatively}
        onInstallApp={handleInstallApp}
        onClose={() => setSettingsOpen(false)}
        onToast={showToast}
      />

      {/* Install Guide Fallback Modal */}
      <InstallGuideModal
        isOpen={installGuideOpen}
        isInstalled={isInstalled}
        onClose={() => setInstallGuideOpen(false)}
      />

      {/* Non-intrusive Toast + Undo Snackbar */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-toast-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-slate-900/92 px-4 py-2.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm"
        >
          <span>{toastMessage}</span>
          {undoDeletedData && (
            <button
              type="button"
              onClick={() => {
                const { tx, receiptBlob: blob } = undoDeletedData;
                setUndoDeletedData(null);
                void addTransaction({
                  type: tx.type,
                  amount: tx.amount,
                  categoryId: tx.categoryId,
                  paymentMethod: tx.paymentMethod,
                  recurringBillId: tx.recurringBillId,
                  foreignAmount: tx.foreignAmount,
                  foreignCurrency: tx.foreignCurrency,
                  exchangeRate: tx.exchangeRate,
                  note: tx.note,
                  timestamp: tx.timestamp,
                  monthKey: tx.monthKey,
                }).then(async (newId) => {
                  if (blob) await saveReceipt(newId, blob);
                  showToast('تم استرجاع العملية ✓');
                });
              }}
              className="rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-extrabold text-white active:scale-95"
            >
              تراجع
            </button>
          )}
        </div>
      )}
    </div>
  );
}
````

## `src/constants/appInfo.ts`

````ts
export const APP_VERSION =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.4.1';

export const APP_COPYRIGHT = 'Copyright Askalany Tech 2026';
````

## `src/constants/categories.ts`

````ts
import type { LucideIcon } from 'lucide-react';
import {
  Apple,
  Beef,
  ShoppingBasket,
  Croissant,
  Receipt,
  GraduationCap,
  HeartPulse,
  Car,
  Sparkles,
  Shirt,
  CircleAlert,
  Coffee,
  Home,
  Gift,
  Utensils,
  Wallet,
  Baby,
  Wrench,
  Fuel,
  Smartphone,
  PiggyBank,
} from 'lucide-react';

export type CategoryIconName =
  | 'apple'
  | 'beef'
  | 'basket'
  | 'croissant'
  | 'receipt'
  | 'graduation'
  | 'health'
  | 'car'
  | 'sparkles'
  | 'shirt'
  | 'alert'
  | 'coffee'
  | 'home'
  | 'gift'
  | 'utensils'
  | 'wallet'
  | 'baby'
  | 'wrench'
  | 'fuel'
  | 'smartphone'
  | 'piggy';

export const CATEGORY_ICONS: Record<CategoryIconName, LucideIcon> = {
  apple: Apple,
  beef: Beef,
  basket: ShoppingBasket,
  croissant: Croissant,
  receipt: Receipt,
  graduation: GraduationCap,
  health: HeartPulse,
  car: Car,
  sparkles: Sparkles,
  shirt: Shirt,
  alert: CircleAlert,
  coffee: Coffee,
  home: Home,
  gift: Gift,
  utensils: Utensils,
  wallet: Wallet,
  baby: Baby,
  wrench: Wrench,
  fuel: Fuel,
  smartphone: Smartphone,
  piggy: PiggyBank,
};

export const ICON_PICKER_OPTIONS: { name: CategoryIconName; label: string }[] = [
  { name: 'apple', label: 'خضار' },
  { name: 'beef', label: 'لحوم' },
  { name: 'basket', label: 'بقالة' },
  { name: 'croissant', label: 'مخبوزات' },
  { name: 'receipt', label: 'فواتير' },
  { name: 'graduation', label: 'دروس' },
  { name: 'health', label: 'صحة' },
  { name: 'car', label: 'مواصلات' },
  { name: 'sparkles', label: 'منظفات' },
  { name: 'shirt', label: 'ملابس' },
  { name: 'alert', label: 'طوارئ' },
  { name: 'home', label: 'البيت' },
  { name: 'baby', label: 'أطفال' },
  { name: 'utensils', label: 'أكل' },
  { name: 'coffee', label: 'ضيافة' },
  { name: 'gift', label: 'مناسبات' },
  { name: 'wrench', label: 'صيانة' },
  { name: 'smartphone', label: 'اتصالات' },
  { name: 'fuel', label: 'بنزين/غاز' },
  { name: 'piggy', label: 'تحويش' },
  { name: 'wallet', label: 'أخرى' },
];

export interface CategoryColorPreset {
  id: string;
  color: string;
  softBg: string;
  textColor: string;
  ringColor: string;
}

export const CATEGORY_COLOR_PRESETS: CategoryColorPreset[] = [
  { id: 'emerald', color: '#10B981', softBg: '#ECFDF5', textColor: '#047857', ringColor: '#A7F3D0' },
  { id: 'rose', color: '#F43F5E', softBg: '#FFF1F2', textColor: '#BE123C', ringColor: '#FECDD3' },
  { id: 'amber', color: '#F59E0B', softBg: '#FFFBEB', textColor: '#B45309', ringColor: '#FDE68A' },
  { id: 'orange', color: '#F97316', softBg: '#FFF7ED', textColor: '#C2410C', ringColor: '#FED7AA' },
  { id: 'sky', color: '#0EA5E9', softBg: '#F0F9FF', textColor: '#0369A1', ringColor: '#BAE6FD' },
  { id: 'indigo', color: '#6366F1', softBg: '#EEF2FF', textColor: '#4338CA', ringColor: '#C7D2FE' },
  { id: 'teal', color: '#0F766E', softBg: '#F0FDFA', textColor: '#0F766E', ringColor: '#99F6E4' },
  { id: 'cyan', color: '#06B6D4', softBg: '#ECFEFF', textColor: '#0E7490', ringColor: '#A5F3FC' },
  { id: 'violet', color: '#8B5CF6', softBg: '#F5F3FF', textColor: '#6D28D9', ringColor: '#DDD6FE' },
  { id: 'pink', color: '#EC4899', softBg: '#FDF2F8', textColor: '#BE185D', ringColor: '#FBCFE8' },
  { id: 'slate', color: '#64748B', softBg: '#F1F5F9', textColor: '#334155', ringColor: '#CBD5E1' },
];

export interface ExpenseCategory {
  id: string;
  name: string;
  subtitle: string;
  icon: CategoryIconName;
  color: string;
  softBg: string;
  textColor: string;
  ringColor: string;
  isCustom?: boolean;
}

export const SAVINGS_CATEGORY_ID = 'savings';
export const SAVINGS_WITHDRAW_METHOD = 'سحب من التحويش';

export const MISC_CATEGORY: ExpenseCategory = {
  id: 'misc',
  name: 'طوارئ ونثريات',
  subtitle: 'مناسبات، مجاملات، أخرى',
  icon: 'alert',
  color: '#64748B',
  softBg: '#F1F5F9',
  textColor: '#334155',
  ringColor: '#CBD5E1',
};

export const SAVINGS_CATEGORY: ExpenseCategory = {
  id: SAVINGS_CATEGORY_ID,
  name: 'تحويش وادخار',
  subtitle: 'حجز مبلغ في صندوق التحويش',
  icon: 'piggy',
  color: '#2563EB',
  softBg: '#EFF6FF',
  textColor: '#1D4ED8',
  ringColor: '#BFDBFE',
};

export const DEFAULT_CATEGORIES: ExpenseCategory[] = [
  {
    id: 'veg_fruit',
    name: 'خضار وفاكهة',
    subtitle: 'السوق، خضار، فاكهة',
    icon: 'apple',
    color: '#10B981',
    softBg: '#ECFDF5',
    textColor: '#047857',
    ringColor: '#A7F3D0',
  },
  {
    id: 'meat_poultry',
    name: 'لحوم وفراخ وأسماك',
    subtitle: 'جزارة، فراخ، سمك، بيض',
    icon: 'beef',
    color: '#F43F5E',
    softBg: '#FFF1F2',
    textColor: '#BE123C',
    ringColor: '#FECDD3',
  },
  {
    id: 'groceries',
    name: 'بقالة وسوبر ماركت',
    subtitle: 'ألبان، جبن، زيت، سكر، مستلزمات مطبخ',
    icon: 'basket',
    color: '#F59E0B',
    softBg: '#FFFBEB',
    textColor: '#B45309',
    ringColor: '#FDE68A',
  },
  {
    id: 'bakery',
    name: 'عيش ومخبوزات',
    subtitle: 'فرن، فينو، مخبوزات',
    icon: 'croissant',
    color: '#F97316',
    softBg: '#FFF7ED',
    textColor: '#C2410C',
    ringColor: '#FED7AA',
  },
  {
    id: 'bills',
    name: 'فواتير وإنترنت',
    subtitle: 'نت أرضي، كهرباء، غاز، مياه، شحن موبايل',
    icon: 'receipt',
    color: '#0EA5E9',
    softBg: '#F0F9FF',
    textColor: '#0369A1',
    ringColor: '#BAE6FD',
  },
  {
    id: 'kids_edu',
    name: 'دروس ومصاريف الأولاد',
    subtitle: 'دروس خصوصية، حضانة/مدرسة، كتب وأدوات',
    icon: 'graduation',
    color: '#6366F1',
    softBg: '#EEF2FF',
    textColor: '#4338CA',
    ringColor: '#C7D2FE',
  },
  {
    id: 'health',
    name: 'صحة وأدوية',
    subtitle: 'صيدلية، كشف، تحاليل',
    icon: 'health',
    color: '#EF4444',
    softBg: '#FEF2F2',
    textColor: '#B91C1C',
    ringColor: '#FECACA',
  },
  {
    id: 'transport',
    name: 'مواصلات ومشاوير',
    subtitle: 'توك توك، تاكسي، مواصلات',
    icon: 'car',
    color: '#06B6D4',
    softBg: '#ECFEFF',
    textColor: '#0E7490',
    ringColor: '#A5F3FC',
  },
  {
    id: 'home_supplies',
    name: 'مستلزمات البيت والمنظفات',
    subtitle: 'مسحوق، صابون، أدوات منزلية، صيانة',
    icon: 'sparkles',
    color: '#0F766E',
    softBg: '#F0FDFA',
    textColor: '#0F766E',
    ringColor: '#99F6E4',
  },
  {
    id: 'clothes',
    name: 'ملابس ومستلزمات شخصية',
    subtitle: 'هدوم، أحذية، مستلزمات شخصية',
    icon: 'shirt',
    color: '#8B5CF6',
    softBg: '#F5F3FF',
    textColor: '#6D28D9',
    ringColor: '#DDD6FE',
  },
  MISC_CATEGORY,
  SAVINGS_CATEGORY,
];

export const PAYMENT_METHODS = [
  'كاش (نقدي)',
  'إنستاباي (InstaPay)',
  'فودافون كاش / محفظة',
  'تحويل بنكي',
  SAVINGS_WITHDRAW_METHOD,
] as const;

export function getCategoryIcon(iconName?: CategoryIconName): LucideIcon {
  if (!iconName) return Wallet;
  return CATEGORY_ICONS[iconName] ?? Wallet;
}
````

## `src/constants/currencies.ts`

````ts
export interface CurrencyOption {
  code: string;
  symbol: string;
  shortName: string;
  label: string;
  ratePlaceholder: string;
  expensePresets: number[];
  incomePresets: number[];
}

export const DEFAULT_CURRENCY_CODE = 'EGP';

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  {
    code: 'EGP',
    symbol: 'ج.م',
    shortName: 'جنيه',
    label: 'الجنيه المصري (ج.م)',
    ratePlaceholder: '1',
    expensePresets: [20, 50, 100, 200, 500],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'SAR',
    symbol: 'ر.س',
    shortName: 'ريال',
    label: 'الريال السعودي (ر.س)',
    ratePlaceholder: 'مثال: 13.5',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'USD',
    symbol: '$',
    shortName: 'دولار',
    label: 'الدولار الأمريكي ($)',
    ratePlaceholder: 'مثال: 50',
    expensePresets: [5, 10, 20, 50, 100],
    incomePresets: [100, 250, 500, 1000],
  },
  {
    code: 'AED',
    symbol: 'د.إ',
    shortName: 'درهم',
    label: 'الدرهم الإماراتي (د.إ)',
    ratePlaceholder: 'مثال: 13.6',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'KWD',
    symbol: 'د.ك',
    shortName: 'دينار كويتي',
    label: 'الدينار الكويتي (د.ك)',
    ratePlaceholder: 'مثال: 162',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'JOD',
    symbol: 'د.أ',
    shortName: 'دينار أردني',
    label: 'الدينار الأردني (د.أ)',
    ratePlaceholder: 'مثال: 70',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'QAR',
    symbol: 'ر.ق',
    shortName: 'ريال قطري',
    label: 'الريال القطري (ر.ق)',
    ratePlaceholder: 'مثال: 13.7',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'EUR',
    symbol: '€',
    shortName: 'يورو',
    label: 'اليورو (€)',
    ratePlaceholder: 'مثال: 54',
    expensePresets: [5, 10, 20, 50, 100],
    incomePresets: [100, 250, 500, 1000],
  },
];

export function isSupportedCurrencyCode(code?: string | null): code is string {
  return typeof code === 'string' && SUPPORTED_CURRENCIES.some((c) => c.code === code);
}

export function getCurrencyByCode(code?: string | null): CurrencyOption {
  return (
    SUPPORTED_CURRENCIES.find((c) => c.code === code) ?? SUPPORTED_CURRENCIES[0]
  );
}
````

## `src/db/database.ts`

````ts
import Dexie, { type Table } from 'dexie';
import {
  CATEGORY_COLOR_PRESETS,
  DEFAULT_CATEGORIES,
  ICON_PICKER_OPTIONS,
  SAVINGS_CATEGORY,
  SAVINGS_CATEGORY_ID,
  type CategoryIconName,
  type ExpenseCategory,
} from '../constants/categories';
import {
  isSupportedCurrencyCode,
  SUPPORTED_CURRENCIES,
} from '../constants/currencies';

export const MAX_BACKUP_FILE_BYTES = 50 * 1024 * 1024;
export const MAX_BACKUP_NO_RECEIPTS_BYTES = 10 * 1024 * 1024;
export const MAX_BACKUP_TRANSACTIONS = 50000;
export const MAX_BACKUP_RECEIPTS = 5000;
export const MAX_RECEIPT_DECODED_BYTES = 2 * 1024 * 1024;
export const MAX_NOTE_LENGTH = 500;
export const MAX_CATEGORIES_COUNT = 100;
export const MAX_RECURRING_BILLS_COUNT = 200;
export const MAX_CLASSIFICATION_RULES_COUNT = 500;

const RECOVERY_SNAPSHOT_KEY = 'masrouf_pre_import_recovery_v1';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  type: TransactionType;
  amount: number;
  categoryId?: string;
  paymentMethod?: string;
  recurringBillId?: string;
  foreignAmount?: number;
  foreignCurrency?: string;
  exchangeRate?: number;
  note: string;
  timestamp: string;
  monthKey: string;
}

export interface ReceiptRecord {
  txId: number;
  blob: Blob;
  mimeType: string;
  updatedAt: string;
}

export interface AppSetting {
  key: string;
  value: unknown;
}

export const SETTINGS_KEYS = {
  CARRY_OVER_ENABLED: 'carryOverEnabled',
  CATEGORIES: 'categories',
  CATEGORY_BUDGETS: 'categoryBudgets',
  PRIVACY_MODE: 'privacyMode',
  SAVINGS_GOAL: 'savingsGoal',
  LAST_BACKUP_AT: 'lastBackupAt',
  BACKUP_DISMISSED_MONTH: 'backupDismissedMonth',
  RECURRING_BILLS: 'recurringBills',
  DAILY_REMINDER_ENABLED: 'dailyReminderEnabled',
  REMINDER_HOUR: 'reminderHour',
  CURRENCY: 'currency',
  EXCHANGE_RATES: 'exchangeRates',
  EXCHANGE_RATE_UPDATED_AT: 'exchangeRateUpdatedAt',
  CLASSIFICATION_RULES: 'classificationRules',
} as const;

export interface UserClassificationRule {
  id: string;
  keyword: string;
  categoryId: string;
}

export interface SavingsGoal {
  title: string;
  targetAmount: number;
}

export interface RecurringBill {
  id: string;
  name: string;
  categoryId: string;
  defaultAmount?: number;
}

export const DEFAULT_RECURRING_BILLS: RecurringBill[] = [
  { id: 'bill_internet', name: 'نت أرضي', categoryId: 'bills' },
  { id: 'bill_electricity', name: 'فاتورة كهرباء', categoryId: 'bills' },
  { id: 'bill_gas_water', name: 'غاز ومياه', categoryId: 'bills' },
  { id: 'bill_lessons', name: 'دروس الأولاد', categoryId: 'kids_edu' },
];

class MasroufDatabase extends Dexie {
  transactions!: Table<Transaction, number>;
  settings!: Table<AppSetting, string>;
  receipts!: Table<ReceiptRecord, number>;

  constructor() {
    super('MasroufElBeitDB');
    this.version(1).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey',
      settings: 'key',
    });
    this.version(2).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey, recurringBillId',
      settings: 'key',
    });
    this.version(3).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey, recurringBillId',
      settings: 'key',
      receipts: 'txId',
    });
  }
}

export const db = new MasroufDatabase();

export function toMonthKeyFromIso(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function sanitizeOptionalPositive(val: unknown): number | undefined {
  if (val === undefined || val === null) return undefined;
  const num = Math.round(Number(val) * 10000) / 10000;
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

export async function addTransaction(
  input: Omit<Transaction, 'id' | 'monthKey'> & { monthKey?: string },
): Promise<number> {
  const cleanAmount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    throw new Error('المبلغ يجب أن يكون أكبر من صفر');
  }
  if (input.type === 'expense' && !input.categoryId) {
    throw new Error('يرجى اختيار بند المصروف');
  }

  const timestamp = input.timestamp || new Date().toISOString();
  const monthKey = input.monthKey || toMonthKeyFromIso(timestamp);
  const foreignAmount = sanitizeOptionalPositive(input.foreignAmount);
  const exchangeRate = sanitizeOptionalPositive(input.exchangeRate);
  const foreignCurrency =
    foreignAmount &&
    exchangeRate &&
    isSupportedCurrencyCode(input.foreignCurrency)
      ? input.foreignCurrency
      : undefined;

  return db.transactions.add({
    type: input.type,
    amount: cleanAmount,
    categoryId: input.type === 'expense' ? input.categoryId : undefined,
    paymentMethod: input.type === 'income' ? input.paymentMethod : undefined,
    recurringBillId:
      input.type === 'expense' && input.recurringBillId
        ? input.recurringBillId
        : undefined,
    foreignAmount: foreignCurrency ? Math.round(foreignAmount! * 100) / 100 : undefined,
    foreignCurrency,
    exchangeRate: foreignCurrency ? exchangeRate : undefined,
    note: input.note.trim().slice(0, MAX_NOTE_LENGTH),
    timestamp,
    monthKey,
  });
}

export async function updateTransaction(
  id: number,
  updates: Partial<Omit<Transaction, 'id'>>,
): Promise<void> {
  const existing = await db.transactions.get(id);
  if (!existing) {
    throw new Error('العنصر غير موجود');
  }

  const nextType = updates.type ?? existing.type;
  const nextAmount =
    updates.amount !== undefined ? Math.round(Number(updates.amount) * 100) / 100 : existing.amount;
  if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
    throw new Error('المبلغ يجب أن يكون أكبر من صفر');
  }

  const nextTimestamp = updates.timestamp ?? existing.timestamp;
  const nextMonthKey = toMonthKeyFromIso(nextTimestamp);

  const nextForeignAmount =
    'foreignAmount' in updates
      ? sanitizeOptionalPositive(updates.foreignAmount)
      : existing.foreignAmount;
  const nextExchangeRate =
    'exchangeRate' in updates
      ? sanitizeOptionalPositive(updates.exchangeRate)
      : existing.exchangeRate;
  const nextForeignCurrency =
    'foreignCurrency' in updates
      ? updates.foreignCurrency
      : existing.foreignCurrency;

  const hasValidFx =
    isSupportedCurrencyCode(nextForeignCurrency) &&
    nextForeignAmount !== undefined &&
    nextExchangeRate !== undefined;

  await db.transactions.update(id, {
    ...updates,
    type: nextType,
    amount: nextAmount,
    timestamp: nextTimestamp,
    monthKey: nextMonthKey,
    note: (updates.note ?? existing.note).trim().slice(0, MAX_NOTE_LENGTH),
    categoryId: nextType === 'expense' ? (updates.categoryId ?? existing.categoryId) : undefined,
    paymentMethod: nextType === 'income' ? (updates.paymentMethod ?? existing.paymentMethod) : undefined,
    recurringBillId:
      nextType === 'expense'
        ? (updates.recurringBillId ?? existing.recurringBillId)
        : undefined,
    foreignAmount: hasValidFx ? Math.round(nextForeignAmount! * 100) / 100 : undefined,
    foreignCurrency: hasValidFx ? nextForeignCurrency : undefined,
    exchangeRate: hasValidFx ? nextExchangeRate : undefined,
  });
}

export async function deleteTransaction(id: number): Promise<void> {
  await db.transaction('rw', db.transactions, db.receipts, async () => {
    await db.transactions.delete(id);
    await db.receipts.delete(id);
  });
}

export async function resetMonthTransactions(monthKey: string): Promise<number> {
  return db.transaction('rw', db.transactions, db.receipts, async () => {
    const txs = await db.transactions.where('monthKey').equals(monthKey).toArray();
    const ids = txs.map((t) => t.id).filter((id): id is number => id !== undefined);
    if (ids.length > 0) {
      await db.receipts.bulkDelete(ids);
    }
    return db.transactions.where('monthKey').equals(monthKey).delete();
  });
}

export async function saveReceipt(txId: number, blob: Blob): Promise<void> {
  await db.receipts.put({
    txId,
    blob,
    mimeType: blob.type || 'image/jpeg',
    updatedAt: new Date().toISOString(),
  });
}

export async function getReceipt(txId: number): Promise<ReceiptRecord | undefined> {
  return db.receipts.get(txId);
}

export async function deleteReceipt(txId: number): Promise<void> {
  await db.receipts.delete(txId);
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const record = await db.settings.get(key);
  return record ? (record.value as T) : fallback;
}

export async function setSetting<T>(key: string, value: T): Promise<void> {
  await db.settings.put({ key, value });
}

export async function getStoredCategories(): Promise<ExpenseCategory[]> {
  const stored = await getSetting<ExpenseCategory[] | null>(SETTINGS_KEYS.CATEGORIES, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return DEFAULT_CATEGORIES;
  }
  return stored;
}

export async function saveCategories(categories: ExpenseCategory[]): Promise<void> {
  await setSetting(SETTINGS_KEYS.CATEGORIES, categories);
}

export async function resetCategoriesToDefault(): Promise<void> {
  await setSetting(SETTINGS_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
}

export async function markBackupCompleted(): Promise<void> {
  await setSetting(SETTINGS_KEYS.LAST_BACKUP_AT, new Date().toISOString());
}

export interface BackupReceiptItem {
  txIndex: number;
  dataUrl: string;
  mimeType: string;
}

export interface BackupPayload {
  app: string;
  version: number;
  exportedAt: string;
  transactions: Transaction[];
  settings: AppSetting[];
  receipts?: BackupReceiptItem[];
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  if (typeof FileReader !== 'undefined') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to encode blob'));
      reader.onload = () => resolve(String(reader.result || ''));
      reader.readAsDataURL(blob);
    });
  }
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return `data:${blob.type || 'image/jpeg'};base64,${btoa(binary)}`;
}

function dataUrlToBlob(dataUrl: string, mimeType: string): Blob | null {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) return null;
  const base64 = dataUrl.slice(commaIdx + 1);
  if (base64.length > Math.ceil((MAX_RECEIPT_DECODED_BYTES * 4) / 3) + 16) {
    return null;
  }
  const safeMime =
    mimeType === 'image/png' || mimeType === 'image/webp' || mimeType === 'image/jpeg'
      ? mimeType
      : 'image/jpeg';
  try {
    const binary = atob(base64);
    if (binary.length > MAX_RECEIPT_DECODED_BYTES) return null;
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: safeMime });
  } catch {
    return null;
  }
}

export async function exportBackupJson(
  options: { includeReceipts?: boolean } = {},
): Promise<string> {
  const includeReceipts = options.includeReceipts !== false;
  const [transactions, settings, receipts] = await Promise.all([
    db.transactions.toArray(),
    db.settings.toArray(),
    includeReceipts ? db.receipts.toArray() : Promise.resolve<ReceiptRecord[]>([]),
  ]);

  const txIdToIndex = new Map<number, number>();
  if (receipts.length > 0) {
    transactions.forEach((tx, idx) => {
      if (tx.id !== undefined) txIdToIndex.set(tx.id, idx);
    });
  }

  const serializedReceipts: BackupReceiptItem[] = [];
  for (const r of receipts) {
    const txIndex = txIdToIndex.get(r.txId);
    if (txIndex === undefined) continue;
    const dataUrl = await blobToDataUrl(r.blob);
    if (dataUrl) {
      serializedReceipts.push({
        txIndex,
        dataUrl,
        mimeType: r.mimeType || 'image/jpeg',
      });
    }
  }

  const payload: BackupPayload = {
    app: 'مصروف البيت',
    version: 3,
    exportedAt: new Date().toISOString(),
    transactions,
    settings,
    ...(serializedReceipts.length > 0 ? { receipts: serializedReceipts } : {}),
  };

  return JSON.stringify(payload, null, 2);
}

function sanitizeNumberRecord(val: unknown): Record<string, number> | null {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return null;
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    const num = Math.round(Number(v) * 10000) / 10000;
    if (typeof k === 'string' && k.trim() && Number.isFinite(num) && num > 0) {
      out[k] = num;
    }
  }
  return out;
}

function sanitizeSetting(entry: Partial<AppSetting>): AppSetting | null {
  if (!entry || typeof entry.key !== 'string') return null;
  const { key, value } = entry;

  switch (key) {
    case SETTINGS_KEYS.CARRY_OVER_ENABLED:
    case SETTINGS_KEYS.PRIVACY_MODE:
    case SETTINGS_KEYS.DAILY_REMINDER_ENABLED:
      return typeof value === 'boolean' ? { key, value } : null;

    case SETTINGS_KEYS.CURRENCY:
      return typeof value === 'string' &&
        SUPPORTED_CURRENCIES.some((c) => c.code === value)
        ? { key, value }
        : null;

    case SETTINGS_KEYS.CATEGORY_BUDGETS:
    case SETTINGS_KEYS.EXCHANGE_RATES: {
      const clean = sanitizeNumberRecord(value);
      return clean ? { key, value: clean } : null;
    }

    case SETTINGS_KEYS.REMINDER_HOUR: {
      const h = Number(value);
      return Number.isInteger(h) && h >= 0 && h <= 23
        ? { key, value: h }
        : null;
    }

    case SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT: {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        if (
          typeof k === 'string' &&
          k.trim() &&
          typeof v === 'string' &&
          !Number.isNaN(new Date(v).getTime())
        ) {
          out[k] = v;
        }
      }
      return { key, value: out };
    }

    case SETTINGS_KEYS.CLASSIFICATION_RULES: {
      if (!Array.isArray(value)) return null;
      const valid = value
        .slice(0, MAX_CLASSIFICATION_RULES_COUNT)
        .filter(
          (r): r is UserClassificationRule =>
            Boolean(r) &&
            typeof r === 'object' &&
            typeof (r as UserClassificationRule).id === 'string' &&
            typeof (r as UserClassificationRule).keyword === 'string' &&
            typeof (r as UserClassificationRule).categoryId === 'string',
        )
        .map((r) => ({
          id: r.id.trim().slice(0, 60),
          keyword: r.keyword.trim().slice(0, 60),
          categoryId: r.categoryId.trim().slice(0, 60),
        }))
        .filter((r) => r.id.length > 0 && r.keyword.length > 0 && r.categoryId.length > 0);
      return { key, value: valid };
    }

    case SETTINGS_KEYS.LAST_BACKUP_AT:
      return typeof value === 'string' && !Number.isNaN(new Date(value).getTime())
        ? { key, value }
        : null;

    case SETTINGS_KEYS.BACKUP_DISMISSED_MONTH:
      return typeof value === 'string' && /^\d{4}-\d{2}$/.test(value)
        ? { key, value }
        : null;

    case SETTINGS_KEYS.SAVINGS_GOAL: {
      if (value === null) return { key, value: null };
      if (!value || typeof value !== 'object') return null;
      const g = value as Partial<SavingsGoal>;
      const amt = Math.round(Number(g.targetAmount) * 100) / 100;
      if (typeof g.title !== 'string' || !Number.isFinite(amt) || amt <= 0) {
        return null;
      }
      return { key, value: { title: g.title.trim() || 'هدف التحويش', targetAmount: amt } };
    }

    case SETTINGS_KEYS.CATEGORIES: {
      if (!Array.isArray(value)) return null;
      const allowedIcons = new Set<string>(
        ICON_PICKER_OPTIONS.map((opt) => opt.name),
      );
      const allowedPresetsMap = new Map(
        CATEGORY_COLOR_PRESETS.map((p) => [p.color, p]),
      );
      const defaultMap = new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c]));
      const seenIds = new Set<string>();
      const valid: ExpenseCategory[] = [];

      for (const raw of value) {
        if (valid.length >= MAX_CATEGORIES_COUNT) break;
        if (!raw || typeof raw !== 'object') continue;
        const c = raw as Partial<ExpenseCategory>;
        const rawId = typeof c.id === 'string' ? c.id.trim().slice(0, 60) : '';
        const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
        const rawName = typeof c.name === 'string' ? c.name.trim().slice(0, 60) : '';
        if (!safeId || !rawName || seenIds.has(safeId)) continue;
        seenIds.add(safeId);

        if (safeId === SAVINGS_CATEGORY_ID) {
          valid.push(SAVINGS_CATEGORY);
          continue;
        }

        const defCat = defaultMap.get(safeId);
        const icon: CategoryIconName =
          typeof c.icon === 'string' && allowedIcons.has(c.icon)
            ? (c.icon as CategoryIconName)
            : (defCat?.icon ?? 'wallet');
        const matchedPreset =
          (typeof c.color === 'string' ? allowedPresetsMap.get(c.color) : undefined) ??
          CATEGORY_COLOR_PRESETS[0];
        const useDefaultPalette =
          defCat && typeof c.color === 'string' && c.color === defCat.color;

        valid.push({
          id: safeId,
          name: rawName,
          subtitle:
            typeof c.subtitle === 'string' && c.subtitle.trim()
              ? c.subtitle.trim().slice(0, 120)
              : (defCat?.subtitle ?? 'بند مصروف'),
          icon,
          color: useDefaultPalette ? defCat.color : matchedPreset.color,
          softBg: useDefaultPalette ? defCat.softBg : matchedPreset.softBg,
          textColor: useDefaultPalette ? defCat.textColor : matchedPreset.textColor,
          ringColor: useDefaultPalette ? defCat.ringColor : matchedPreset.ringColor,
          isCustom: typeof c.isCustom === 'boolean' ? c.isCustom : !defCat,
        });
      }

      if (valid.length > 0 && !seenIds.has(SAVINGS_CATEGORY_ID)) {
        valid.push(SAVINGS_CATEGORY);
      }
      return valid.length > 0 ? { key, value: valid } : null;
    }

    case SETTINGS_KEYS.RECURRING_BILLS: {
      if (!Array.isArray(value)) return null;
      const valid = value
        .slice(0, MAX_RECURRING_BILLS_COUNT)
        .filter(
          (b): b is RecurringBill =>
            Boolean(b) &&
            typeof b === 'object' &&
            typeof (b as RecurringBill).id === 'string' &&
            typeof (b as RecurringBill).name === 'string' &&
            typeof (b as RecurringBill).categoryId === 'string',
        )
        .map((b) => ({
          id: b.id.trim().slice(0, 60),
          name: b.name.trim().slice(0, 80),
          categoryId: b.categoryId.trim().slice(0, 60),
          defaultAmount:
            b.defaultAmount !== undefined &&
            Number.isFinite(Number(b.defaultAmount)) &&
            Number(b.defaultAmount) > 0
              ? Math.round(Number(b.defaultAmount) * 100) / 100
              : undefined,
        }))
        .filter((b) => b.id.length > 0 && b.name.length > 0 && b.categoryId.length > 0);
      return { key, value: valid };
    }

    default:
      return null;
  }
}

export function hasPreImportRecoverySnapshot(): boolean {
  try {
    return typeof localStorage !== 'undefined' && Boolean(localStorage.getItem(RECOVERY_SNAPSHOT_KEY));
  } catch {
    return false;
  }
}

export async function restorePreImportSnapshot(): Promise<{
  transactionsCount: number;
  skippedCount: number;
}> {
  if (typeof localStorage === 'undefined') {
    throw new Error('نقطة الاستعادة غير متاحة في هذه البيئة');
  }
  const raw = localStorage.getItem(RECOVERY_SNAPSHOT_KEY);
  if (!raw) {
    throw new Error('لا توجد نقطة استعادة محفوظة');
  }
  const result = await importBackupJson(raw, { saveRecoverySnapshot: false });
  localStorage.removeItem(RECOVERY_SNAPSHOT_KEY);
  return result;
}

export async function importBackupJson(
  rawText: string,
  options: { saveRecoverySnapshot?: boolean } = {},
): Promise<{ transactionsCount: number; skippedCount: number }> {
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > MAX_BACKUP_FILE_BYTES) {
    throw new Error('حجم ملف النسخة الاحتياطية يتجاوز الحد المسموح (50 ميجابايت)');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('ملف النسخة الاحتياطية غير صالح (صيغة JSON غير صحيحة)');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('بنية الملف غير صالحة');
  }

  const candidate = parsed as Partial<BackupPayload>;
  if (!Array.isArray(candidate.transactions)) {
    throw new Error('الملف لا يحتوي على سجل عمليات صحيح');
  }

  if (
    (!Array.isArray(candidate.receipts) || candidate.receipts.length === 0) &&
    byteLength > MAX_BACKUP_NO_RECEIPTS_BYTES
  ) {
    throw new Error('حجم ملف النسخة بدون صور يتجاوز الحد المسموح (10 ميجابايت)');
  }

  if (candidate.transactions.length > MAX_BACKUP_TRANSACTIONS) {
    throw new Error(
      `عدد العمليات (${candidate.transactions.length}) يتجاوز الحد المسموح للاستيراد`,
    );
  }

  if (Array.isArray(candidate.receipts) && candidate.receipts.length > MAX_BACKUP_RECEIPTS) {
    throw new Error(
      `عدد صور الفواتير (${candidate.receipts.length}) يتجاوز الحد المسموح للاستيراد`,
    );
  }

  const sanitizedTransactions: Transaction[] = [];
  const origIndexToNewIndex = new Map<number, number>();
  let skippedCount = 0;

  for (let idx = 0; idx < candidate.transactions.length; idx++) {
    const item = candidate.transactions[idx];
    if (!item || typeof item !== 'object') {
      skippedCount += 1;
      continue;
    }
    const t = item as Partial<Transaction>;
    if (t.type !== 'income' && t.type !== 'expense') {
      skippedCount += 1;
      continue;
    }
    const amount = Math.round(Number(t.amount) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) {
      skippedCount += 1;
      continue;
    }

    if (
      typeof t.timestamp !== 'string' ||
      Number.isNaN(new Date(t.timestamp).getTime())
    ) {
      skippedCount += 1;
      continue;
    }

    const timestamp = new Date(t.timestamp).toISOString();
    // Always derive monthKey deterministically from timestamp to prevent mismatched or invalid months (e.g. 2026-19)
    const monthKey = toMonthKeyFromIso(timestamp);

    if (t.type === 'expense' && (typeof t.categoryId !== 'string' || !t.categoryId.trim())) {
      skippedCount += 1;
      continue;
    }

    const foreignAmount = sanitizeOptionalPositive(t.foreignAmount);
    const exchangeRate = sanitizeOptionalPositive(t.exchangeRate);
    const foreignCurrency =
      foreignAmount &&
      exchangeRate &&
      isSupportedCurrencyCode(t.foreignCurrency)
        ? t.foreignCurrency
        : undefined;

    const newIndex = sanitizedTransactions.length;
    origIndexToNewIndex.set(idx, newIndex);

    sanitizedTransactions.push({
      type: t.type,
      amount,
      categoryId: t.type === 'expense' ? t.categoryId!.trim().slice(0, 60) : undefined,
      paymentMethod:
        t.type === 'income' && typeof t.paymentMethod === 'string'
          ? t.paymentMethod.trim().slice(0, 80)
          : undefined,
      recurringBillId:
        t.type === 'expense' &&
        typeof t.recurringBillId === 'string' &&
        t.recurringBillId.trim()
          ? t.recurringBillId.trim().slice(0, 60)
          : undefined,
      foreignAmount: foreignCurrency ? Math.round(foreignAmount! * 100) / 100 : undefined,
      foreignCurrency,
      exchangeRate: foreignCurrency ? exchangeRate : undefined,
      note: typeof t.note === 'string' ? t.note.trim().slice(0, MAX_NOTE_LENGTH) : '',
      timestamp,
      monthKey,
    });
  }

  if (candidate.transactions.length > 0 && sanitizedTransactions.length === 0) {
    throw new Error(
      'لم يتم العثور على أي عمليات صالحة في الملف — تم الإلغاء حفاظاً على بياناتك الحالية',
    );
  }

  const sanitizedSettings: AppSetting[] = [];
  if (Array.isArray(candidate.settings)) {
    for (const s of candidate.settings) {
      if (!s || typeof s !== 'object') continue;
      const clean = sanitizeSetting(s as Partial<AppSetting>);
      if (clean) sanitizedSettings.push(clean);
    }
  }

  if (options.saveRecoverySnapshot !== false && typeof localStorage !== 'undefined') {
    try {
      const existingCount = await db.transactions.count();
      if (existingCount > 0) {
        const recoveryJson = await exportBackupJson({ includeReceipts: false });
        if (recoveryJson.length <= 2_500_000) {
          localStorage.setItem(RECOVERY_SNAPSHOT_KEY, recoveryJson);
        }
      }
    } catch {
      // Ignore storage quota errors for automatic safety snapshot
    }
  }

  await db.transaction('rw', db.transactions, db.settings, db.receipts, async () => {
    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();

    if (sanitizedTransactions.length > 0) {
      const insertedIds = (await db.transactions.bulkAdd(sanitizedTransactions, {
        allKeys: true,
      })) as number[];

      if (Array.isArray(candidate.receipts)) {
        const receiptsToInsert: ReceiptRecord[] = [];
        const nowIso = new Date().toISOString();
        for (const r of candidate.receipts) {
          if (!r || typeof r !== 'object' || typeof r.txIndex !== 'number') continue;
          const mappedIdx = origIndexToNewIndex.get(r.txIndex);
          if (mappedIdx === undefined) continue;
          const newTxId = insertedIds[mappedIdx];
          if (newTxId === undefined || typeof r.dataUrl !== 'string') continue;
          const blob = dataUrlToBlob(r.dataUrl, r.mimeType || 'image/jpeg');
          if (blob) {
            receiptsToInsert.push({
              txId: newTxId,
              blob,
              mimeType: blob.type,
              updatedAt: nowIso,
            });
          }
        }
        if (receiptsToInsert.length > 0) {
          await db.receipts.bulkPut(receiptsToInsert);
        }
      }
    }
    if (sanitizedSettings.length > 0) {
      await db.settings.bulkPut(sanitizedSettings);
    }
  });

  return { transactionsCount: sanitizedTransactions.length, skippedCount };
}
````

## `src/db/__tests__/backup.test.ts`

````ts
import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  addTransaction,
  db,
  deleteTransaction,
  exportBackupJson,
  getReceipt,
  importBackupJson,
  saveReceipt,
  SETTINGS_KEYS,
  setSetting,
} from '../database';

describe('Dexie backup export & strict import validation', () => {
  beforeEach(async () => {
    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();
  });

  it('exports and restores transactions with recurringBillId, FX conversion, receipts, and valid settings', async () => {
    await addTransaction({
      type: 'income',
      amount: 13500,
      foreignAmount: 1000,
      foreignCurrency: 'SAR',
      exchangeRate: 13.5,
      paymentMethod: 'تحويل بنكي',
      note: 'تحويل من السعودية',
      timestamp: '2026-12-01T09:00:00.000Z',
    });
    const expenseId = await addTransaction({
      type: 'expense',
      amount: 250,
      categoryId: 'bills',
      recurringBillId: 'bill_internet',
      note: 'نت أرضي',
      timestamp: '2026-12-02T14:00:00.000Z',
    });
    await saveReceipt(expenseId, new Blob(['fake-jpeg-bytes'], { type: 'image/jpeg' }));
    await setSetting(SETTINGS_KEYS.CURRENCY, 'EGP');
    await setSetting(SETTINGS_KEYS.CARRY_OVER_ENABLED, true);
    await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, { veg_fruit: 1500 });
    await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, { 'SAR->EGP': 13.5 });
    await setSetting(SETTINGS_KEYS.REMINDER_HOUR, 20);
    await setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
      { id: 'rule_1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);

    const exportedLight = await exportBackupJson({ includeReceipts: false });
    const parsedLight = JSON.parse(exportedLight) as { receipts?: unknown[] };
    expect(parsedLight.receipts).toBeUndefined();

    const exported = await exportBackupJson();

    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();

    const result = await importBackupJson(exported);
    expect(result).toEqual({ transactionsCount: 2, skippedCount: 0 });

    const txs = await db.transactions.toArray();
    expect(txs).toHaveLength(2);
    const restoredIncome = txs.find((t) => t.type === 'income');
    expect(restoredIncome?.foreignAmount).toBe(1000);
    expect(restoredIncome?.foreignCurrency).toBe('SAR');
    expect(restoredIncome?.exchangeRate).toBe(13.5);

    const restoredExpense = txs.find((t) => t.type === 'expense');
    expect(restoredExpense?.recurringBillId).toBe('bill_internet');
    expect(restoredExpense?.id).toBeDefined();
    const restoredReceipt = await getReceipt(restoredExpense!.id!);
    expect(restoredReceipt).toBeDefined();

    const budgets = await db.settings.get(SETTINGS_KEYS.CATEGORY_BUDGETS);
    expect(budgets?.value).toEqual({ veg_fruit: 1500 });
    const reminderHour = await db.settings.get(SETTINGS_KEYS.REMINDER_HOUR);
    expect(reminderHour?.value).toBe(20);
    const rules = await db.settings.get(SETTINGS_KEYS.CLASSIFICATION_RULES);
    expect(rules?.value).toEqual([
      { id: 'rule_1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);

    await deleteTransaction(restoredExpense!.id!);
    expect(await getReceipt(restoredExpense!.id!)).toBeUndefined();
  });

  it('rejects completely corrupt backups without wiping existing data', async () => {
    await addTransaction({
      type: 'expense',
      amount: 100,
      categoryId: 'bakery',
      note: 'عيش',
      timestamp: '2026-12-05T08:00:00.000Z',
    });

    const corruptBackup = JSON.stringify({
      transactions: [
        { type: 'expense', amount: -50, categoryId: 'bakery', timestamp: '2026-12-05T08:00:00.000Z' },
        { type: 'unknown', amount: 100, timestamp: 'bad-date' },
      ],
    });

    await expect(importBackupJson(corruptBackup)).rejects.toThrow();

    const remainingTxs = await db.transactions.toArray();
    expect(remainingTxs).toHaveLength(1);
    expect(remainingTxs[0].note).toBe('عيش');
  });

  it('skips invalid rows and invalid settings while importing valid ones', async () => {
    const mixedBackup = JSON.stringify({
      transactions: [
        {
          type: 'expense',
          amount: 120,
          categoryId: 'veg_fruit',
          note: 'طماطم',
          timestamp: '2026-12-05T10:00:00.000Z',
        },
        {
          type: 'expense',
          amount: 0,
          categoryId: 'veg_fruit',
          timestamp: '2026-12-05T10:00:00.000Z',
        },
      ],
      settings: [
        { key: SETTINGS_KEYS.CURRENCY, value: 'INVALID_CODE' },
        { key: SETTINGS_KEYS.PRIVACY_MODE, value: true },
      ],
    });

    const res = await importBackupJson(mixedBackup);
    expect(res).toEqual({ transactionsCount: 1, skippedCount: 1 });

    const privacy = await db.settings.get(SETTINGS_KEYS.PRIVACY_MODE);
    const currency = await db.settings.get(SETTINGS_KEYS.CURRENCY);
    expect(privacy?.value).toBe(true);
    expect(currency).toBeUndefined();
  });

  it('derives monthKey strictly from timestamp and strips invalid foreignCurrency or corrupt category palettes', async () => {
    const tamperedBackup = JSON.stringify({
      transactions: [
        {
          type: 'expense',
          amount: 200,
          categoryId: 'groceries',
          foreignAmount: 10,
          foreignCurrency: 'XYZ_FAKE',
          exchangeRate: 50,
          note: 'تجربة',
          timestamp: '2026-11-15T12:00:00.000Z',
          monthKey: '2026-19',
        },
      ],
      settings: [
        {
          key: SETTINGS_KEYS.CATEGORIES,
          value: [
            {
              id: 'groceries',
              name: 'بقالة',
              color: 'javascript:alert(1)',
              icon: 'not_a_real_icon',
            },
          ],
        },
      ],
    });

    await importBackupJson(tamperedBackup);
    const txs = await db.transactions.toArray();
    expect(txs).toHaveLength(1);
    expect(txs[0].monthKey).toBe('2026-11');
    expect(txs[0].foreignCurrency).toBeUndefined();

    const cats = await db.settings.get(SETTINGS_KEYS.CATEGORIES);
    const val = cats?.value as Array<{ id: string; color: string; icon: string }>;
    expect(val.some((c) => c.id === 'savings')).toBe(true);
    const groc = val.find((c) => c.id === 'groceries');
    expect(groc?.color.startsWith('#')).toBe(true);
  });
});
````

## `src/hooks/useModalBehavior.ts`

````ts
import { useEffect, useRef } from 'react';

let activeModalCount = 0;
let previousOverflow = '';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getActiveDialog(): HTMLElement | null {
  const dialogs = document.querySelectorAll<HTMLElement>('[role="dialog"]');
  return dialogs.length > 0 ? dialogs[dialogs.length - 1] : null;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
}

export function useModalBehavior(isOpen: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (activeModalCount === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeModalCount += 1;

    // Ensure keyboard focus enters the dialog if not already moved inside (e.g. amount input)
    const rafId = window.requestAnimationFrame(() => {
      const dialog = getActiveDialog();
      if (dialog && !dialog.contains(document.activeElement)) {
        const focusables = getFocusableElements(dialog);
        if (focusables.length > 0) {
          focusables[0].focus();
        }
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const dialog = getActiveDialog();
        if (!dialog) return;
        const focusables = getFocusableElements(dialog);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!current || current === first || !dialog.contains(current)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!current || current === last || !dialog.contains(current)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      activeModalCount = Math.max(0, activeModalCount - 1);
      if (activeModalCount === 0) {
        document.body.style.overflow = previousOverflow;
      }
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);
}
````

## `src/hooks/usePwaInstall.ts`

````ts
import { useCallback, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Capture beforeinstallprompt at module load before React mounts
let cachedPrompt: BeforeInstallPromptEvent | null = null;
let installedFlag = Capacitor.isNativePlatform()
  ? true
  : typeof window !== 'undefined'
    ? Boolean(
        window.matchMedia?.('(display-mode: standalone)').matches ||
          (navigator as Navigator & { standalone?: boolean }).standalone,
      )
    : false;

const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) listener();
}

if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    cachedPrompt = e as BeforeInstallPromptEvent;
    notifyListeners();
  });

  window.addEventListener('appinstalled', () => {
    installedFlag = true;
    cachedPrompt = null;
    notifyListeners();
  });
}

export function usePwaInstall() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onChange = () => setTick((t) => t + 1);
    listeners.add(onChange);

    if (Capacitor.isNativePlatform()) {
      installedFlag = true;
      return () => {
        listeners.delete(onChange);
      };
    }

    const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        installedFlag = true;
        notifyListeners();
      }
    };
    mediaQuery?.addEventListener?.('change', handleDisplayChange);

    return () => {
      listeners.delete(onChange);
      mediaQuery?.removeEventListener?.('change', handleDisplayChange);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<
    'accepted' | 'dismissed' | 'manual'
  > => {
    if (!cachedPrompt) {
      return 'manual';
    }
    await cachedPrompt.prompt();
    const { outcome } = await cachedPrompt.userChoice;
    if (outcome === 'accepted') {
      cachedPrompt = null;
      installedFlag = true;
      notifyListeners();
    }
    return outcome;
  }, []);

  return {
    isInstalled: installedFlag,
    canPromptNatively: Boolean(cachedPrompt),
    triggerInstall,
  };
}
````

## `src/utils/format.ts`

````ts
import type { ExpenseCategory } from '../constants/categories';

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
] as const;

const ARABIC_WEEKDAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
] as const;

export function normalizeArabicText(raw: string): string {
  return raw
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()
    .toLowerCase();
}

function normalizeSingleNumericTerm(term: string, preserveLiveComma = false): string {
  const cleaned = term.replace(/[^0-9.,]/g, '');
  if (!cleaned) return '';

  // Distinguish English thousands separators (e.g. 1,000 or 1,250,000.50) from decimal commas (e.g. 12,5)
  if (/^[1-9]\d{0,2}(,\d{3})+(\.\d*)?$/.test(cleaned)) {
    const noCommas = cleaned.replace(/,/g, '');
    const dotParts = noCommas.split('.');
    return dotParts.length > 2
      ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
      : noCommas;
  }

  // While user is actively typing "1,00" on the way to "1,000" or "12,5", keep trailing comma + up to 2 digits intact
  if (preserveLiveComma && /^[^.]*,\d{0,2}$/.test(cleaned)) {
    const firstComma = cleaned.indexOf(',');
    return (
      cleaned.slice(0, firstComma + 1) +
      cleaned.slice(firstComma + 1).replace(/,/g, '')
    );
  }

  const normalized = cleaned.includes('.')
    ? cleaned.replace(/,/g, '')
    : cleaned.replace(/,/g, '.');

  const dotParts = normalized.split('.');
  return dotParts.length > 2
    ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
    : normalized;
}

function convertDigitsOnly(raw: string): string {
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  let result = '';
  for (const ch of raw) {
    const arIdx = arabicDigits.indexOf(ch);
    if (arIdx !== -1) {
      result += String(arIdx);
      continue;
    }
    const faIdx = persianDigits.indexOf(ch);
    if (faIdx !== -1) {
      result += String(faIdx);
      continue;
    }
    if (ch === '٫') {
      result += '.';
      continue;
    }
    result += ch;
  }
  return result;
}

export function normalizeNumericInput(raw: string, allowPlus = false): string {
  const result = convertDigitsOnly(raw);

  if (!allowPlus) {
    return normalizeSingleNumericTerm(result, false);
  }

  // Collapse consecutive '+' and normalize each '+'-separated term independently
  return result
    .replace(/[^0-9.,+]/g, '')
    .replace(/\++/g, '+')
    .split('+')
    .map((term) => normalizeSingleNumericTerm(term, false))
    .join('+');
}

export function sanitizeLiveNumericInput(raw: string, allowPlus = false): string {
  const result = convertDigitsOnly(raw);

  if (!allowPlus) {
    return normalizeSingleNumericTerm(result, true);
  }

  return result
    .replace(/[^0-9.,+]/g, '')
    .replace(/\++/g, '+')
    .split('+')
    .map((term, idx, arr) =>
      normalizeSingleNumericTerm(term, idx === arr.length - 1),
    )
    .join('+');
}

export function parseNumericInput(raw: string): number {
  const normalized = normalizeNumericInput(raw, false).trim();
  if (!normalized || !/^\d+(\.\d+)?$/.test(normalized)) {
    return Number.NaN;
  }
  return Number.parseFloat(normalized);
}

export function evaluateAmountExpression(raw: string): number {
  const normalized = normalizeNumericInput(raw, true).trim();
  if (!normalized) return Number.NaN;
  const parts = normalized.split('+').map((p) => p.trim());
  if (parts.some((p) => p === '' || !/^\d+(\.\d+)?$/.test(p))) {
    return Number.NaN;
  }
  let sum = 0;
  for (const p of parts) {
    const val = Number.parseFloat(p);
    if (!Number.isFinite(val) || val <= 0) return Number.NaN;
    sum += val;
  }
  const rounded = Math.round(sum * 100) / 100;
  return rounded > 0 ? rounded : Number.NaN;
}

export function formatNumber(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(rounded);
}

export function formatEGP(amount: number, currencySymbol = 'ج.م'): string {
  return `${formatNumber(amount)} ${currencySymbol}`;
}

export function getCurrentMonthKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function formatMonthArabic(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIdx = Number(monthStr) - 1;
  const monthName = ARABIC_MONTHS[monthIdx] ?? monthStr;
  return `${monthName} ${year}`;
}

export function shiftMonthKey(monthKey: string, delta: number): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const date = new Date(Number(yearStr), Number(monthStr) - 1 + delta, 1);
  return getCurrentMonthKey(date);
}

export function getDaysForAverage(monthKey: string): number {
  const now = new Date();
  const currentKey = getCurrentMonthKey(now);
  if (monthKey === currentKey) {
    return Math.max(1, now.getDate());
  }
  if (monthKey < currentKey) {
    const [yearStr, monthStr] = monthKey.split('-');
    return new Date(Number(yearStr), Number(monthStr), 0).getDate();
  }
  return 1;
}

export function toLocalDateKey(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) return toLocalDateKey(new Date().toISOString());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatTimeArabic(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) return '';
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  const hoursStr = String(hours).padStart(2, '0');
  return `${hoursStr}:${minutes} ${period}`;
}

export function formatDateHeaderArabic(localDateKey: string): string {
  const todayKey = toLocalDateKey(new Date().toISOString());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toLocalDateKey(yesterday.toISOString());

  if (localDateKey === todayKey) return 'اليوم';
  if (localDateKey === yesterdayKey) return 'أمس';

  const [y, m, d] = localDateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = ARABIC_WEEKDAYS[date.getDay()] ?? '';
  const monthName = ARABIC_MONTHS[m - 1] ?? '';
  return `${weekday} ${d} ${monthName}`;
}

export function formatDateTimeFullArabic(isoTimestamp: string): string {
  const dateKey = toLocalDateKey(isoTimestamp);
  const dateLabel = formatDateHeaderArabic(dateKey);
  const timeLabel = formatTimeArabic(isoTimestamp);
  return `${dateLabel} • ${timeLabel}`;
}

export function toLocalDateTimeInputValue(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) {
    return toLocalDateTimeInputValue(new Date().toISOString());
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${day}T${hh}:${mm}`;
}

export function fromLocalDateTimeInputValue(localVal: string): string {
  if (!localVal) return new Date().toISOString();
  const parsed = new Date(localVal);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}

export interface CategorySummaryRow {
  category: ExpenseCategory;
  total: number;
  percentage: number;
  count: number;
}

export function generateWhatsAppSummary(params: {
  monthKey: string;
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  remaining: number;
  monthSavingsAdded?: number;
  monthSavingsWithdrawn?: number;
  savingsBalance?: number;
  currencySymbol?: string;
  categoriesBreakdown: CategorySummaryRow[];
}): string {
  const {
    monthKey,
    monthIncome,
    carriedOver,
    carryOverEnabled,
    totalSpent,
    remaining,
    monthSavingsAdded = 0,
    monthSavingsWithdrawn = 0,
    savingsBalance,
    currencySymbol = 'ج.م',
    categoriesBreakdown,
  } = params;

  const fmt = (val: number) => formatEGP(val, currencySymbol);
  const monthTitle = formatMonthArabic(monthKey);
  const lines: string[] = [
    `📊 *ملخص مصروف البيت — ${monthTitle}*`,
    `━━━━━━━━━━━━━━━━━━`,
    `💵 *إجمالي المستلم:* ${fmt(monthIncome)}`,
  ];

  if (carryOverEnabled && carriedOver !== 0) {
    lines.push(`🔄 *مرحل من الشهر السابق:* ${fmt(carriedOver)}`);
  }

  if (monthSavingsWithdrawn > 0) {
    lines.push(`📤 *مسحوب من التحويش:* +${fmt(monthSavingsWithdrawn)}`);
  }

  lines.push(`🛒 *إجمالي المصروفات الفعلية:* ${fmt(totalSpent)}`);

  if (monthSavingsAdded > 0) {
    lines.push(`🐷 *محجوز للتحويش هذا الشهر:* ${fmt(monthSavingsAdded)}`);
  }

  lines.push(
    `${remaining >= 0 ? '✅' : '⚠️'} *المتبقي حالياً:* ${fmt(remaining)}`,
  );

  if (savingsBalance !== undefined && savingsBalance > 0) {
    lines.push(`🏦 *رصيد التحويش المتراكم:* ${fmt(savingsBalance)}`);
  }

  if (categoriesBreakdown.length > 0) {
    lines.push('');
    lines.push(`📂 *تفاصيل المصاريف حسب البند:*`);
    for (const row of categoriesBreakdown) {
      const pct = row.percentage.toFixed(1);
      lines.push(`• ${row.category.name}: ${fmt(row.total)} (${pct}%)`);
    }
  } else {
    lines.push('');
    lines.push(`لا توجد مصروفات مسجلة في هذا الشهر حتى الآن.`);
  }

  lines.push('');
  lines.push(`_تم التحديث من تطبيق مصروف البيت_`);
  return lines.join('\n');
}

export function generateWeeklyWhatsAppSummary(params: {
  transactions: Array<{
    type: 'income' | 'expense';
    amount: number;
    categoryId?: string;
    paymentMethod?: string;
    timestamp: string;
  }>;
  categoriesMap: Map<string, ExpenseCategory>;
  savingsCategoryId: string;
  savingsWithdrawMethod: string;
  miscCategory: ExpenseCategory;
  currencySymbol?: string;
  now?: Date;
}): string {
  const {
    transactions,
    categoriesMap,
    savingsCategoryId,
    savingsWithdrawMethod,
    miscCategory,
    currencySymbol = 'ج.م',
    now = new Date(),
  } = params;

  const endMs = now.getTime();
  const startMs = endMs - 7 * 24 * 60 * 60 * 1000;
  let weeklyIncome = 0;
  let weeklySpent = 0;
  let weeklySaved = 0;
  const catTotals = new Map<string, number>();

  for (const tx of transactions) {
    const ms = new Date(tx.timestamp).getTime();
    if (Number.isNaN(ms) || ms < startMs || ms > endMs) continue;
    if (tx.type === 'income') {
      if (tx.paymentMethod !== savingsWithdrawMethod) weeklyIncome += tx.amount;
    } else if (tx.categoryId === savingsCategoryId) {
      weeklySaved += tx.amount;
    } else {
      weeklySpent += tx.amount;
      const catId =
        tx.categoryId && categoriesMap.has(tx.categoryId)
          ? tx.categoryId
          : miscCategory.id;
      catTotals.set(catId, (catTotals.get(catId) ?? 0) + tx.amount);
    }
  }

  const fmt = (val: number) => formatEGP(val, currencySymbol);
  const lines: string[] = [
    `📅 *ملخص الأسبوع (آخر 7 أيام) — مصروف البيت*`,
    `━━━━━━━━━━━━━━━━━━`,
    `🛒 *إجمالي مصروفات الأسبوع:* ${fmt(weeklySpent)}`,
  ];
  if (weeklyIncome > 0) lines.push(`💵 *المستلم خلال الأسبوع:* ${fmt(weeklyIncome)}`);
  if (weeklySaved > 0) lines.push(`🐷 *محجوز للتحويش:* ${fmt(weeklySaved)}`);

  const sortedCats = Array.from(catTotals.entries()).sort((a, b) => b[1] - a[1]);
  if (sortedCats.length > 0) {
    lines.push('');
    lines.push(`📂 *أبرز بنود الصرف:*`);
    for (const [catId, amt] of sortedCats.slice(0, 6)) {
      const name = categoriesMap.get(catId)?.name ?? miscCategory.name;
      const pct = weeklySpent > 0 ? ((amt / weeklySpent) * 100).toFixed(0) : '0';
      lines.push(`• ${name}: ${fmt(amt)} (${pct}%)`);
    }
  } else {
    lines.push('');
    lines.push('لا توجد مصروفات مسجلة خلال آخر 7 أيام.');
  }

  lines.push('');
  lines.push(`_تم التحديث من تطبيق مصروف البيت_`);
  return lines.join('\n');
}
````

## `src/utils/summary.ts`

````ts
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, Transaction } from '../db/database';
import {
  getDaysForAverage,
  normalizeArabicText,
  toLocalDateKey,
  type CategorySummaryRow,
} from './format';

export interface SavingsStatsResult {
  balance: number;
  monthAdded: number;
  monthWithdrawn: number;
}

export function resolveExpenseCategoryId(
  rawCategoryId: string | undefined,
  categoriesMap: Map<string, ExpenseCategory>,
): string {
  if (rawCategoryId === SAVINGS_CATEGORY_ID) return SAVINGS_CATEGORY_ID;
  if (rawCategoryId && categoriesMap.has(rawCategoryId)) return rawCategoryId;
  return MISC_CATEGORY.id;
}

export interface MonthSummaryResult {
  monthIncome: number;
  carriedOver: number;
  totalSpent: number;
  todaySpent: number;
  monthSavingsAdded: number;
  monthSavingsWithdrawn: number;
  remaining: number;
  dailyAverage: number;
  breakdown: CategorySummaryRow[];
}

export function computeMonthSummary(params: {
  monthKey: string;
  monthTransactions: Transaction[];
  carryOverEnabled: boolean;
  priorBalance: number;
  categoriesMap: Map<string, ExpenseCategory>;
  todayKey?: string;
}): MonthSummaryResult {
  const {
    monthKey,
    monthTransactions,
    carryOverEnabled,
    priorBalance,
    categoriesMap,
    todayKey = toLocalDateKey(new Date().toISOString()),
  } = params;

  let monthIncome = 0;
  let monthSavingsWithdrawn = 0;
  let totalSpent = 0;
  let monthSavingsAdded = 0;
  let todaySpent = 0;
  const categoryTotals = new Map<string, { total: number; count: number }>();

  for (const tx of monthTransactions) {
    if (tx.type === 'income') {
      if (tx.paymentMethod === SAVINGS_WITHDRAW_METHOD) {
        monthSavingsWithdrawn += tx.amount;
      } else {
        monthIncome += tx.amount;
      }
      continue;
    }

    // Expense branch
    if (tx.categoryId === SAVINGS_CATEGORY_ID) {
      monthSavingsAdded += tx.amount;
      continue;
    }

    totalSpent += tx.amount;
    if (toLocalDateKey(tx.timestamp) === todayKey) {
      todaySpent += tx.amount;
    }

    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    const prev = categoryTotals.get(catId);
    if (prev) {
      prev.total += tx.amount;
      prev.count += 1;
    } else {
      categoryTotals.set(catId, { total: tx.amount, count: 1 });
    }
  }

  const carriedOver = carryOverEnabled ? priorBalance : 0;
  const remaining =
    monthIncome + carriedOver + monthSavingsWithdrawn - (totalSpent + monthSavingsAdded);
  const days = getDaysForAverage(monthKey);
  const dailyAverage = totalSpent / days;

  const breakdown: CategorySummaryRow[] = Array.from(categoryTotals.entries())
    .map(([catId, data]) => {
      const category = categoriesMap.get(catId) ?? MISC_CATEGORY;
      return {
        category,
        total: data.total,
        count: data.count,
        percentage: totalSpent > 0 ? (data.total / totalSpent) * 100 : 0,
      };
    })
    .sort((a, b) => b.total - a.total);

  return {
    monthIncome: Math.round(monthIncome * 100) / 100,
    carriedOver: Math.round(carriedOver * 100) / 100,
    totalSpent: Math.round(totalSpent * 100) / 100,
    todaySpent: Math.round(todaySpent * 100) / 100,
    monthSavingsAdded: Math.round(monthSavingsAdded * 100) / 100,
    monthSavingsWithdrawn: Math.round(monthSavingsWithdrawn * 100) / 100,
    remaining: Math.round(remaining * 100) / 100,
    dailyAverage: Math.round(dailyAverage * 100) / 100,
    breakdown,
  };
}

export function computePrevMonthSpentForPeriod(
  prevMonthTransactions: Transaction[],
  maxDayOfMonth?: number,
): number {
  let spent = 0;
  for (const tx of prevMonthTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    if (maxDayOfMonth !== undefined) {
      const dayNum = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (dayNum > maxDayOfMonth) continue;
    }
    spent += tx.amount;
  }
  return Math.round(spent * 100) / 100;
}

export function computeSavingsBalanceAt(
  allTransactions: Transaction[],
  targetIsoTimestamp: string,
  excludeTxId?: number,
): number {
  const targetMs = new Date(targetIsoTimestamp).getTime();
  const limitMs = Number.isNaN(targetMs) ? Date.now() : targetMs;
  let balance = 0;

  for (const tx of allTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    const txMs = new Date(tx.timestamp).getTime();
    if (Number.isNaN(txMs) || txMs > limitMs) continue;

    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      balance += tx.amount;
    } else if (
      tx.type === 'income' &&
      tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
    ) {
      balance -= tx.amount;
    }
  }

  return Math.round(balance * 100) / 100;
}

export function computeSavingsStats(
  upToMonthTxs: Transaction[],
  monthKey: string,
): SavingsStatsResult {
  let balance = 0;
  let monthAdded = 0;
  let monthWithdrawn = 0;
  for (const tx of upToMonthTxs) {
    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      balance += tx.amount;
      if (tx.monthKey === monthKey) monthAdded += tx.amount;
    } else if (
      tx.type === 'income' &&
      tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
    ) {
      balance -= tx.amount;
      if (tx.monthKey === monthKey) monthWithdrawn += tx.amount;
    }
  }
  return {
    balance: Math.round(balance * 100) / 100,
    monthAdded: Math.round(monthAdded * 100) / 100,
    monthWithdrawn: Math.round(monthWithdrawn * 100) / 100,
  };
}

export function isTransactionMatchingBill(
  tx: Transaction,
  bill: RecurringBill,
): boolean {
  if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
    return false;
  }
  if (tx.recurringBillId) {
    return tx.recurringBillId === bill.id;
  }
  const billNameNorm = normalizeArabicText(bill.name);
  if (!billNameNorm) return false;
  return (
    tx.categoryId === bill.categoryId &&
    normalizeArabicText(tx.note).includes(billNameNorm)
  );
}

export type BillPaymentStatusState = 'unpaid' | 'partial' | 'paid' | 'overpaid';

export interface BillPaymentStatus {
  bill: RecurringBill;
  status: BillPaymentStatusState;
  paymentCount: number;
  paidAmount: number;
  expectedAmount: number;
  remainingAmount: number;
  isEstimatedFromHistory: boolean;
}

export function computeBillPaymentStatuses(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions?: Transaction[];
}): BillPaymentStatus[] {
  const { bills, monthTransactions, historicalTransactions = [] } = params;

  return bills.map((bill) => {
    const matchedThisMonth = monthTransactions.filter((tx) =>
      isTransactionMatchingBill(tx, bill),
    );
    const paidAmount =
      Math.round(matchedThisMonth.reduce((sum, tx) => sum + tx.amount, 0) * 100) /
      100;
    const paymentCount = matchedThisMonth.length;

    let expectedAmount = 0;
    let isEstimatedFromHistory = false;

    if (bill.defaultAmount && bill.defaultAmount > 0) {
      expectedAmount = bill.defaultAmount;
    } else {
      const historyMatches = historicalTransactions
        .filter((tx) => isTransactionMatchingBill(tx, bill))
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
        .slice(0, 3);
      if (historyMatches.length > 0) {
        expectedAmount =
          Math.round(
            (historyMatches.reduce((sum, tx) => sum + tx.amount, 0) /
              historyMatches.length) *
              100,
          ) / 100;
        isEstimatedFromHistory = true;
      }
    }

    let status: BillPaymentStatusState = 'unpaid';
    let remainingAmount = 0;

    if (paymentCount === 0) {
      status = 'unpaid';
      remainingAmount = expectedAmount;
    } else if (expectedAmount > 0) {
      if (paidAmount + 0.01 < expectedAmount) {
        status = 'partial';
        remainingAmount =
          Math.round((expectedAmount - paidAmount) * 100) / 100;
      } else if (paidAmount > expectedAmount + 0.01) {
        status = 'overpaid';
        remainingAmount = 0;
      } else {
        status = 'paid';
        remainingAmount = 0;
      }
    } else {
      status = 'paid';
      remainingAmount = 0;
    }

    return {
      bill,
      status,
      paymentCount,
      paidAmount,
      expectedAmount,
      remainingAmount,
      isEstimatedFromHistory,
    };
  });
}

export interface RemainingBillsEstimate {
  unpaidBills: RecurringBill[];
  unpaidCount: number;
  estimatedTotal: number;
  hasEstimatedFromHistory: boolean;
}

export function estimateRemainingBills(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions?: Transaction[];
}): RemainingBillsEstimate {
  const statuses = computeBillPaymentStatuses(params);
  const unpaidBills: RecurringBill[] = [];
  let estimatedTotal = 0;
  let hasEstimatedFromHistory = false;

  for (const s of statuses) {
    if (s.status === 'unpaid' || s.status === 'partial') {
      unpaidBills.push(s.bill);
      if (s.remainingAmount > 0) {
        estimatedTotal += s.remainingAmount;
        if (s.isEstimatedFromHistory) {
          hasEstimatedFromHistory = true;
        }
      }
    }
  }

  return {
    unpaidBills,
    unpaidCount: unpaidBills.length,
    estimatedTotal: Math.round(estimatedTotal * 100) / 100,
    hasEstimatedFromHistory,
  };
}

export interface SafeToSpendResult {
  status: 'ok' | 'bills_shortfall' | 'deficit';
  safeDailyAmount: number;
  remainingDaysInMonth: number;
  unpaidBillsCount: number;
  estimatedRemainingBills: number;
  availableAfterBills: number;
}

export function computeSafeToSpend(params: {
  monthKey: string;
  remaining: number;
  unpaidBillsCount: number;
  estimatedRemainingBills: number;
  now?: Date;
}): SafeToSpendResult {
  const {
    monthKey,
    remaining,
    unpaidBillsCount,
    estimatedRemainingBills,
    now = new Date(),
  } = params;

  const [yearStr, monthStr] = monthKey.split('-');
  const totalDaysInMonth = new Date(Number(yearStr), Number(monthStr), 0).getDate();
  const currentDay = Math.min(totalDaysInMonth, Math.max(1, now.getDate()));
  const remainingDaysInMonth = Math.max(1, totalDaysInMonth - currentDay + 1);
  const availableAfterBills =
    Math.round((remaining - estimatedRemainingBills) * 100) / 100;

  if (remaining <= 0) {
    return {
      status: 'deficit',
      safeDailyAmount: 0,
      remainingDaysInMonth,
      unpaidBillsCount,
      estimatedRemainingBills,
      availableAfterBills,
    };
  }

  if (availableAfterBills <= 0) {
    return {
      status: 'bills_shortfall',
      safeDailyAmount: 0,
      remainingDaysInMonth,
      unpaidBillsCount,
      estimatedRemainingBills,
      availableAfterBills,
    };
  }

  return {
    status: 'ok',
    safeDailyAmount: Math.round((availableAfterBills / remainingDaysInMonth) * 100) / 100,
    remainingDaysInMonth,
    unpaidBillsCount,
    estimatedRemainingBills,
    availableAfterBills,
  };
}

export interface EndOfMonthForecastResult {
  status: 'surplus' | 'shortfall' | 'early';
  confidence: 'preliminary' | 'medium' | 'high';
  fixedSpent: number;
  variableSpent: number;
  variableDailyRate: number;
  projectedEndBalance: number;
  daysUntilZero: number | null;
  recommendedDailySaving: number | null;
  remainingDaysAfterToday: number;
  elapsedDays: number;
}

export function computeEndOfMonthForecast(params: {
  monthKey: string;
  monthTransactions: Transaction[];
  bills: RecurringBill[];
  remaining: number;
  estimatedRemainingBills: number;
  historicalVariableDailyRate?: number;
  now?: Date;
}): EndOfMonthForecastResult {
  const {
    monthKey,
    monthTransactions,
    bills,
    remaining,
    estimatedRemainingBills,
    historicalVariableDailyRate = 0,
    now = new Date(),
  } = params;

  const [yearStr, monthStr] = monthKey.split('-');
  const totalDaysInMonth = new Date(Number(yearStr), Number(monthStr), 0).getDate();
  const elapsedDays = Math.min(totalDaysInMonth, Math.max(1, now.getDate()));
  const remainingDaysAfterToday = Math.max(0, totalDaysInMonth - elapsedDays);

  let fixedSpent = 0;
  let variableSpent = 0;
  let expenseCount = 0;

  for (const tx of monthTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    expenseCount += 1;
    const isFixed =
      Boolean(tx.recurringBillId) ||
      bills.some((bill) => isTransactionMatchingBill(tx, bill));
    if (isFixed) {
      fixedSpent += tx.amount;
    } else {
      variableSpent += tx.amount;
    }
  }

  fixedSpent = Math.round(fixedSpent * 100) / 100;
  variableSpent = Math.round(variableSpent * 100) / 100;

  const confidence: 'preliminary' | 'medium' | 'high' =
    elapsedDays < 5 || expenseCount < 8
      ? 'preliminary'
      : elapsedDays >= 15 && historicalVariableDailyRate > 0
        ? 'high'
        : 'medium';

  if (elapsedDays < 3 && variableSpent === 0 && historicalVariableDailyRate <= 0) {
    return {
      status: 'early',
      confidence: 'preliminary',
      fixedSpent,
      variableSpent,
      variableDailyRate: 0,
      projectedEndBalance: Math.round((remaining - estimatedRemainingBills) * 100) / 100,
      daysUntilZero: null,
      recommendedDailySaving: null,
      remainingDaysAfterToday,
      elapsedDays,
    };
  }

  // Staged historical blending across the month when prior comparable rate is available
  const rawVariableDaily = variableSpent / elapsedDays;
  let variableDailyRate = rawVariableDaily;
  if (historicalVariableDailyRate > 0) {
    const currentWeight =
      elapsedDays <= 3
        ? 0.25
        : elapsedDays <= 7
          ? 0.5
          : elapsedDays <= 14
            ? 0.7
            : 0.85;
    variableDailyRate =
      rawVariableDaily * currentWeight +
      historicalVariableDailyRate * (1 - currentWeight);
  }

  const projectedFutureVariable = variableDailyRate * remainingDaysAfterToday;
  const projectedEndBalance =
    Math.round((remaining - estimatedRemainingBills - projectedFutureVariable) * 100) /
    100;

  if (projectedEndBalance >= 0) {
    return {
      status: 'surplus',
      confidence,
      fixedSpent,
      variableSpent,
      variableDailyRate: Math.round(variableDailyRate * 100) / 100,
      projectedEndBalance,
      daysUntilZero: null,
      recommendedDailySaving: null,
      remainingDaysAfterToday,
      elapsedDays,
    };
  }

  const availableAfterBills = Math.max(0, remaining - estimatedRemainingBills);
  const daysUntilZero =
    variableDailyRate > 0
      ? Math.max(0, Math.floor(availableAfterBills / variableDailyRate))
      : 0;
  const remainingDaysIncludingToday = remainingDaysAfterToday + 1;
  const recommendedDailySaving = Math.max(
    1,
    Math.ceil(Math.abs(projectedEndBalance) / remainingDaysIncludingToday),
  );

  return {
    status: 'shortfall',
    confidence,
    fixedSpent,
    variableSpent,
    variableDailyRate: Math.round(variableDailyRate * 100) / 100,
    projectedEndBalance,
    daysUntilZero,
    recommendedDailySaving,
    remainingDaysAfterToday,
    elapsedDays,
  };
}
````

## `src/utils/insights.ts`

````ts
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, SavingsGoal, Transaction } from '../db/database';
import {
  formatEGP,
  getCurrentMonthKey,
  normalizeArabicText,
  shiftMonthKey,
  toLocalDateKey,
} from './format';
import {
  isTransactionMatchingBill,
  resolveExpenseCategoryId,
} from './summary';

const ARABIC_SHORT_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
] as const;

const ARABIC_WEEKDAY_NAMES = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
] as const;

export interface MonthlyTrendPoint {
  monthKey: string;
  shortLabel: string;
  income: number;
  spent: number;
  saved: number;
}

export function computeSixMonthTrend(
  allTransactions: Transaction[],
  endMonthKey: string,
): MonthlyTrendPoint[] {
  const monthKeys: string[] = [];
  for (let delta = -5; delta <= 0; delta++) {
    monthKeys.push(shiftMonthKey(endMonthKey, delta));
  }

  const buckets = new Map<
    string,
    { income: number; spent: number; saved: number }
  >();
  for (const key of monthKeys) {
    buckets.set(key, { income: 0, spent: 0, saved: 0 });
  }

  for (const tx of allTransactions) {
    const bucket = buckets.get(tx.monthKey);
    if (!bucket) continue;

    if (tx.type === 'income') {
      if (tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD) {
        bucket.income += tx.amount;
      }
    } else if (tx.categoryId === SAVINGS_CATEGORY_ID) {
      bucket.saved += tx.amount;
    } else {
      bucket.spent += tx.amount;
    }
  }

  return monthKeys.map((key) => {
    const [, mStr] = key.split('-');
    const mIdx = Number(mStr) - 1;
    const b = buckets.get(key)!;
    return {
      monthKey: key,
      shortLabel: ARABIC_SHORT_MONTHS[mIdx] ?? mStr,
      income: Math.round(b.income * 100) / 100,
      spent: Math.round(b.spent * 100) / 100,
      saved: Math.round(b.saved * 100) / 100,
    };
  });
}

export function computeHistoricalVariableDailyRate(
  historicalTransactions: Transaction[],
  bills: RecurringBill[],
  currentMonthKey: string,
): number {
  const priorKeys = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);

  const monthTotals = new Map<string, number>();
  for (const tx of historicalTransactions) {
    if (!priorKeys.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    const isFixed =
      Boolean(tx.recurringBillId) ||
      bills.some((bill) => isTransactionMatchingBill(tx, bill));
    if (isFixed) continue;
    monthTotals.set(tx.monthKey, (monthTotals.get(tx.monthKey) ?? 0) + tx.amount);
  }

  if (monthTotals.size === 0) return 0;

  let sumDailyRates = 0;
  for (const [mKey, spent] of monthTotals.entries()) {
    const [yStr, mStr] = mKey.split('-');
    const days = new Date(Number(yStr), Number(mStr), 0).getDate();
    sumDailyRates += spent / Math.max(1, days);
  }

  return Math.round((sumDailyRates / monthTotals.size) * 100) / 100;
}

export interface BillDuePrediction {
  billId: string;
  billName: string;
  typicalStartDay: number;
  typicalEndDay: number;
}

export function computeBillDuePredictions(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions: Transaction[];
  currentMonthKey: string;
  todayDayOfMonth: number;
}): Map<string, BillDuePrediction> {
  const {
    bills,
    monthTransactions,
    historicalTransactions,
    currentMonthKey,
    todayDayOfMonth,
  } = params;

  const priorMonths = [
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ];
  const priorMonthSet = new Set(priorMonths);
  const predictions = new Map<string, BillDuePrediction>();

  for (const bill of bills) {
    const isPaidThisMonth = monthTransactions.some((tx) =>
      isTransactionMatchingBill(tx, bill),
    );
    if (isPaidThisMonth) continue;

    const paymentDaysByMonth = new Map<string, number>();
    for (const tx of historicalTransactions) {
      if (!priorMonthSet.has(tx.monthKey)) continue;
      if (!isTransactionMatchingBill(tx, bill)) continue;
      const day = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (Number.isFinite(day) && !paymentDaysByMonth.has(tx.monthKey)) {
        paymentDaysByMonth.set(tx.monthKey, day);
      }
    }

    const days = Array.from(paymentDaysByMonth.values());
    if (days.length < 2) continue;

    const minDay = Math.min(...days);
    const maxDay = Math.max(...days);
    if (maxDay - minDay <= 7 && todayDayOfMonth > maxDay) {
      predictions.set(bill.id, {
        billId: bill.id,
        billName: bill.name,
        typicalStartDay: minDay,
        typicalEndDay: maxDay,
      });
    }
  }

  return predictions;
}

export interface InsightAction {
  label: string;
  type: 'pay_bill' | 'filter_category' | 'add_income' | 'add_recurring_bill';
  targetId: string;
  payload?: {
    name: string;
    categoryId: string;
    defaultAmount: number;
  };
}

export interface SmartInsight {
  id: string;
  kind:
    | 'bill_due'
    | 'budget_pace'
    | 'category_spike'
    | 'recurring_candidate'
    | 'data_quality'
    | 'weekday_rhythm'
    | 'hijri_season'
    | 'fx_stale';
  title: string;
  detail: string;
  evidence?: string;
  tone: 'amber' | 'teal' | 'rose';
  action?: InsightAction;
}

const HIJRI_FORMATTER = (() => {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      month: 'numeric',
      day: 'numeric',
    });
  } catch {
    return null;
  }
})();

const HIJRI_DAY_CACHE = new Map<string, { hMonth: number; hDay: number } | null>();

function getHijriMonthDay(date: Date): { hMonth: number; hDay: number } | null {
  if (!HIJRI_FORMATTER || Number.isNaN(date.getTime())) return null;
  const cacheKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  const cached = HIJRI_DAY_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  try {
    const parts = HIJRI_FORMATTER.formatToParts(date);
    const hMonth = Number(parts.find((p) => p.type === 'month')?.value);
    const hDay = Number(parts.find((p) => p.type === 'day')?.value);
    const val =
      Number.isFinite(hMonth) && Number.isFinite(hDay) ? { hMonth, hDay } : null;
    if (HIJRI_DAY_CACHE.size < 400) HIJRI_DAY_CACHE.set(cacheKey, val);
    return val;
  } catch {
    HIJRI_DAY_CACHE.set(cacheKey, null);
    return null;
  }
}

export function getHijriSeasonNotice(
  now = new Date(),
  allTransactions: Transaction[] = [],
): SmartInsight | null {
  const cur = getHijriMonthDay(now);
  if (!cur) return null;
  const { hMonth, hDay } = cur;

  if (hMonth === 8 && hDay >= 15) {
    const daysLeft = Math.max(1, 30 - hDay);
    // Check if historical Ramadan months exist to compute actual historical % uplift
    let historicalLiftText = '';
    if (allTransactions.length > 0) {
      const ramadanMonthTotals = new Map<string, number>();
      const regularMonthTotals = new Map<string, number>();
      const currentMonthKey = getCurrentMonthKey(now);

      for (const tx of allTransactions) {
        if (
          tx.type !== 'expense' ||
          tx.categoryId === SAVINGS_CATEGORY_ID ||
          tx.monthKey === currentMonthKey
        ) {
          continue;
        }
        const hInfo = getHijriMonthDay(new Date(tx.timestamp));
        if (!hInfo) continue;
        if (hInfo.hMonth === 9) {
          ramadanMonthTotals.set(
            tx.monthKey,
            (ramadanMonthTotals.get(tx.monthKey) ?? 0) + tx.amount,
          );
        } else {
          regularMonthTotals.set(
            tx.monthKey,
            (regularMonthTotals.get(tx.monthKey) ?? 0) + tx.amount,
          );
        }
      }

      if (ramadanMonthTotals.size >= 1 && regularMonthTotals.size >= 2) {
        const ramAvg =
          Array.from(ramadanMonthTotals.values()).reduce((s, v) => s + v, 0) /
          ramadanMonthTotals.size;
        const regAvg =
          Array.from(regularMonthTotals.values()).reduce((s, v) => s + v, 0) /
          regularMonthTotals.size;
        if (regAvg > 0 && ramAvg > regAvg) {
          const pct = Math.round(((ramAvg - regAvg) / regAvg) * 100);
          if (pct >= 10) {
            historicalLiftText = ` (تاريخياً مصاريفك بتزيد ~${pct}%)`;
          }
        }
      }
    }

    return {
      id: 'hijri_ramadan_soon',
      kind: 'hijri_season',
      title: `رمضان على الأبواب (باقي ~${daysLeft} يوم)`,
      detail: `موسمياً مصاريف البقالة واللحوم بتزيد${historicalLiftText} — راجعي ميزانية الشهر`,
      tone: 'teal',
    };
  }
  if (hMonth === 9 && hDay >= 20) {
    return {
      id: 'hijri_eid_fitr',
      kind: 'hijri_season',
      title: 'عيد الفطر قرب',
      detail: 'تذكير لطيف لحجز ميزانية الملابس والعيديات والمخبوزات',
      tone: 'teal',
    };
  }
  if (hMonth === 12 && hDay >= 1 && hDay <= 9) {
    return {
      id: 'hijri_eid_adha',
      kind: 'hijri_season',
      title: 'موسم عيد الأضحى',
      detail: 'تذكير لمراجعة بند اللحوم والمناسبات قبل العيد',
      tone: 'teal',
    };
  }
  return null;
}

export function getStaleFxInsight(
  exchangeRates: Record<string, number>,
  exchangeRateUpdatedAt: Record<string, string>,
  now = new Date(),
): SmartInsight | null {
  const rateKeys = Object.keys(exchangeRates);
  if (rateKeys.length === 0) return null;

  for (const rk of rateKeys) {
    const updatedIso = exchangeRateUpdatedAt[rk];
    if (!updatedIso) continue;
    const ms = new Date(updatedIso).getTime();
    if (Number.isNaN(ms)) continue;
    const ageDays = Math.floor((now.getTime() - ms) / (24 * 60 * 60 * 1000));
    if (ageDays >= 30) {
      const foreignCode = rk.split('->')[0] ?? rk;
      return {
        id: `fx_stale_${rk}`,
        kind: 'fx_stale',
        title: `سعر صرف ${foreignCode} قديم نسبياً`,
        detail: `تم حفظه منذ ${ageDays} يوماً — تأكدي من تحديثه عند التحويل القادم`,
        tone: 'amber',
      };
    }
  }
  return null;
}

export function computeSuggestedCategoryBudgets(
  allTransactions: Transaction[],
  categories: ExpenseCategory[],
  currentMonthKey: string,
): Record<string, number> {
  const priorMonths = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
    shiftMonthKey(currentMonthKey, -4),
    shiftMonthKey(currentMonthKey, -5),
    shiftMonthKey(currentMonthKey, -6),
  ]);

  const activePriorMonths = new Set<string>();
  const catMonthTotals = new Map<string, Map<string, number>>();
  for (const tx of allTransactions) {
    if (!priorMonths.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    activePriorMonths.add(tx.monthKey);
    const catId = tx.categoryId ?? MISC_CATEGORY.id;
    let mMap = catMonthTotals.get(catId);
    if (!mMap) {
      mMap = new Map();
      catMonthTotals.set(catId, mMap);
    }
    mMap.set(tx.monthKey, (mMap.get(tx.monthKey) ?? 0) + tx.amount);
  }

  if (activePriorMonths.size < 2) return {};
  const activeMonthsList = Array.from(activePriorMonths);

  const suggested: Record<string, number> = {};
  for (const cat of categories) {
    if (cat.id === SAVINGS_CATEGORY_ID) continue;
    const mMap = catMonthTotals.get(cat.id);
    if (!mMap || mMap.size === 0) continue;
    // Include zero-spend active months so occasional one-off purchases don't inflate monthly budgets
    const values = activeMonthsList
      .map((mk) => mMap.get(mk) ?? 0)
      .sort((a, b) => a - b);
    const p75Idx = Math.min(values.length - 1, Math.floor(values.length * 0.75));
    const raw = values[p75Idx];
    if (raw > 0) {
      // Round up to nearest 50 for clean household budget caps
      suggested[cat.id] = Math.max(50, Math.ceil(raw / 50) * 50);
    }
  }
  return suggested;
}

export function computeAdaptiveReminderHour(
  allTransactions: Transaction[],
): number | null {
  const hours: number[] = [];
  for (const tx of allTransactions) {
    if (tx.type !== 'expense') continue;
    const d = new Date(tx.timestamp);
    if (Number.isNaN(d.getTime())) continue;
    hours.push(d.getHours());
  }
  if (hours.length < 10) return null;
  hours.sort((a, b) => a - b);
  return hours[Math.floor(hours.length / 2)];
}

export interface GoalEtaResult {
  weeksToGoal: number | null;
  avgMonthlySavings: number;
  boostedWeeklyExtra: number;
  boostedWeeksSaved: number | null;
}

export function computeGoalEta(params: {
  savingsGoal: SavingsGoal | null;
  savingsBalance: number;
  allTransactions: Transaction[];
  currentMonthKey: string;
}): GoalEtaResult | null {
  const { savingsGoal, savingsBalance, allTransactions, currentMonthKey } = params;
  if (!savingsGoal || savingsGoal.targetAmount <= 0) return null;
  const remainingForGoal = Math.max(0, savingsGoal.targetAmount - Math.max(0, savingsBalance));
  if (remainingForGoal <= 0) return null;

  const recentKeys = [
    currentMonthKey,
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
  ];
  const monthNet = new Map<string, number>();
  for (const tx of allTransactions) {
    if (!recentKeys.includes(tx.monthKey)) continue;
    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      monthNet.set(tx.monthKey, (monthNet.get(tx.monthKey) ?? 0) + tx.amount);
    } else if (tx.type === 'income' && tx.paymentMethod === SAVINGS_WITHDRAW_METHOD) {
      monthNet.set(tx.monthKey, (monthNet.get(tx.monthKey) ?? 0) - tx.amount);
    }
  }

  const activeMonths = Array.from(monthNet.values()).filter((v) => v > 0);
  const avgMonthlySavings =
    activeMonths.length > 0
      ? Math.round((activeMonths.reduce((s, v) => s + v, 0) / activeMonths.length) * 100) / 100
      : 0;

  const weeklyRate = avgMonthlySavings / 4.33;
  const weeksToGoal =
    weeklyRate > 0 ? Math.max(1, Math.ceil(remainingForGoal / weeklyRate)) : null;

  const boostedWeeklyExtra = Math.max(50, Math.round((remainingForGoal / 12) / 50) * 50);
  const boostedWeeksSaved =
    weeksToGoal !== null && weeklyRate + boostedWeeklyExtra > 0
      ? Math.max(
          0,
          weeksToGoal - Math.ceil(remainingForGoal / (weeklyRate + boostedWeeklyExtra)),
        )
      : null;

  return {
    weeksToGoal,
    avgMonthlySavings,
    boostedWeeklyExtra,
    boostedWeeksSaved,
  };
}

export interface MonthCloseChecklistResult {
  shouldShow: boolean;
  allBillsPaid: boolean;
  unpaidBillsCount: number;
  hasSavingsThisMonth: boolean;
  hasBackupThisMonth: boolean;
}

export function computeMonthCloseChecklist(params: {
  currentMonthKey: string;
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  monthSavingsAdded: number;
  lastBackupAt: string | null;
  now?: Date;
}): MonthCloseChecklistResult {
  const {
    currentMonthKey,
    bills,
    monthTransactions,
    monthSavingsAdded,
    lastBackupAt,
    now = new Date(),
  } = params;

  const [yStr, mStr] = currentMonthKey.split('-');
  const totalDays = new Date(Number(yStr), Number(mStr), 0).getDate();
  const shouldShow = now.getDate() >= totalDays - 3;

  const unpaidBillsCount = bills.filter(
    (b) => !monthTransactions.some((tx) => isTransactionMatchingBill(tx, b)),
  ).length;

  const hasBackupThisMonth = Boolean(
    lastBackupAt && lastBackupAt.slice(0, 7) === currentMonthKey,
  );

  return {
    shouldShow,
    allBillsPaid: unpaidBillsCount === 0,
    unpaidBillsCount,
    hasSavingsThisMonth: monthSavingsAdded > 0,
    hasBackupThisMonth,
  };
}

export interface RecurringCandidate {
  id: string;
  name: string;
  categoryId: string;
  medianAmount: number;
  typicalStartDay: number;
  typicalEndDay: number;
  monthsCount: number;
}

export function detectRecurringCandidates(params: {
  allTransactions: Transaction[];
  bills: RecurringBill[];
  currentMonthKey: string;
}): RecurringCandidate[] {
  const { allTransactions, bills, currentMonthKey } = params;
  const recent4Months = new Set([
    currentMonthKey,
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);

  const groups = new Map<
    string,
    {
      displayName: string;
      categoryId: string;
      months: Set<string>;
      amounts: number[];
      days: number[];
    }
  >();

  for (const tx of allTransactions) {
    if (
      tx.type !== 'expense' ||
      tx.categoryId === SAVINGS_CATEGORY_ID ||
      !tx.categoryId ||
      !recent4Months.has(tx.monthKey)
    ) {
      continue;
    }
    if (tx.recurringBillId || bills.some((b) => isTransactionMatchingBill(tx, b))) {
      continue;
    }
    const rawNote = tx.note.trim();
    const norm = normalizeArabicText(rawNote);
    if (norm.length < 3) continue;

    const key = `${tx.categoryId}::${norm}`;
    const day = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
    const existing = groups.get(key);
    if (existing) {
      existing.months.add(tx.monthKey);
      existing.amounts.push(tx.amount);
      if (Number.isFinite(day)) existing.days.push(day);
    } else {
      groups.set(key, {
        displayName: rawNote,
        categoryId: tx.categoryId,
        months: new Set([tx.monthKey]),
        amounts: [tx.amount],
        days: Number.isFinite(day) ? [day] : [],
      });
    }
  }

  const candidates: RecurringCandidate[] = [];
  for (const [key, g] of groups.entries()) {
    if (g.months.size < 3 || g.amounts.length < 3) continue;
    const sortedAmts = [...g.amounts].sort((a, b) => a - b);
    const median = sortedAmts[Math.floor(sortedAmts.length / 2)];
    if (median <= 0) continue;

    // Require amounts within ±25% of median for stability
    const withinBand = sortedAmts.every(
      (amt) => Math.abs(amt - median) / median <= 0.25,
    );
    if (!withinBand) continue;

    const minDay = g.days.length > 0 ? Math.min(...g.days) : 1;
    const maxDay = g.days.length > 0 ? Math.max(...g.days) : 28;
    candidates.push({
      id: key,
      name: g.displayName,
      categoryId: g.categoryId,
      medianAmount: Math.round(median),
      typicalStartDay: minDay,
      typicalEndDay: maxDay,
      monthsCount: g.months.size,
    });
  }

  return candidates.sort((a, b) => b.monthsCount - a.monthsCount);
}

export function computeSmartInsights(params: {
  currentMonthKey: string;
  monthTransactions: Transaction[];
  allTransactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
  bills: RecurringBill[];
  categoryBudgets?: Record<string, number>;
  carryOverEnabled?: boolean;
  monthIncome?: number;
  monthSavingsWithdrawn?: number;
  exchangeRates?: Record<string, number>;
  exchangeRateUpdatedAt?: Record<string, string>;
  currencySymbol: string;
  privacyMode: boolean;
  now?: Date;
}): SmartInsight[] {
  const {
    currentMonthKey,
    monthTransactions,
    allTransactions,
    categoriesMap,
    bills,
    categoryBudgets = {},
    carryOverEnabled = false,
    monthIncome,
    monthSavingsWithdrawn = 0,
    exchangeRates = {},
    exchangeRateUpdatedAt = {},
    currencySymbol,
    privacyMode,
    now = new Date(),
  } = params;

  const insights: SmartInsight[] = [];
  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  const isCurrentRealMonth = currentMonthKey === getCurrentMonthKey(now);
  const [yStr, mStr] = currentMonthKey.split('-');
  const totalDaysInMonth = new Date(Number(yStr), Number(mStr), 0).getDate();

  // 0. Data Quality: Expenses recorded without any monthly income / funds
  let totalSpent = 0;
  let computedIncome = 0;
  let miscSpent = 0;
  let miscCount = 0;
  const currentCatTotals = new Map<string, number>();

  for (const tx of monthTransactions) {
    if (tx.type === 'income') {
      if (tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD) {
        computedIncome += tx.amount;
      }
      continue;
    }
    if (tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    totalSpent += tx.amount;
    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    currentCatTotals.set(catId, (currentCatTotals.get(catId) ?? 0) + tx.amount);
    if (catId === MISC_CATEGORY.id) {
      miscSpent += tx.amount;
      miscCount += 1;
    }
  }

  const effectiveIncome = monthIncome ?? computedIncome;
  if (
    isCurrentRealMonth &&
    totalSpent >= 100 &&
    effectiveIncome <= 0 &&
    !carryOverEnabled &&
    monthSavingsWithdrawn <= 0
  ) {
    insights.push({
      id: 'data_quality_no_income',
      kind: 'data_quality',
      title: 'لم يُسجّل دخل لهذا الشهر بعد',
      detail: 'أضيفي المبلغ المستلم لتظهر نسب المتبقي والتوقع بدقة',
      evidence: `إجمالي المصروفات المسجلة ${mask(totalSpent)} بدون رصيد مستلم حتى الآن.`,
      tone: 'amber',
      action: {
        label: 'إضافة رصيد',
        type: 'add_income',
        targetId: 'income',
      },
    });
  }

  // 1. Predictive recurring bill due reminders
  const duePredictions = computeBillDuePredictions({
    bills,
    monthTransactions,
    historicalTransactions: allTransactions,
    currentMonthKey,
    todayDayOfMonth: now.getDate(),
  });

  const firstDue = Array.from(duePredictions.values())[0];
  if (firstDue) {
    const windowText =
      firstDue.typicalStartDay === firstDue.typicalEndDay
        ? `يوم ${firstDue.typicalStartDay}`
        : `بين يوم ${firstDue.typicalStartDay} و${firstDue.typicalEndDay}`;
    insights.push({
      id: `bill_due_${firstDue.billId}`,
      kind: 'bill_due',
      title: `تذكير: ${firstDue.billName}`,
      detail: `تعودتي تسجيلها ${windowText} في الشهور السابقة ولم تُسجل بعد`,
      evidence: `التاريخ اليوم ${now.getDate()} من الشهر ولم يظهر سجل دفع لهذا الالتزام.`,
      tone: 'amber',
      action: {
        label: 'سجليها الآن',
        type: 'pay_bill',
        targetId: firstDue.billId,
      },
    });
  }

  // 2. Budget Pace Alerts (budgetUsed% vs monthElapsed%)
  if (isCurrentRealMonth && now.getDate() >= 4) {
    const elapsedPct = (now.getDate() / Math.max(1, totalDaysInMonth)) * 100;
    let fastestPace: {
      catId: string;
      catName: string;
      usedPct: number;
      paceDelta: number;
      spent: number;
      budget: number;
    } | null = null;

    for (const [catId, spent] of currentCatTotals.entries()) {
      const budget = categoryBudgets[catId] ?? 0;
      if (budget <= 0) continue;
      const usedPct = (spent / budget) * 100;
      const paceDelta = usedPct - elapsedPct;
      if (
        paceDelta >= 20 &&
        usedPct < 100 &&
        (!fastestPace || paceDelta > fastestPace.paceDelta)
      ) {
        const cat = categoriesMap.get(catId) ?? MISC_CATEGORY;
        fastestPace = {
          catId,
          catName: cat.name,
          usedPct,
          paceDelta,
          spent,
          budget,
        };
      }
    }

    if (fastestPace) {
      insights.push({
        id: `budget_pace_${fastestPace.catId}`,
        kind: 'budget_pace',
        title: `وتيرة سريعة في ${fastestPace.catName}`,
        detail: `استُهلك ${Math.round(fastestPace.usedPct)}% من السقف خلال ${Math.round(elapsedPct)}% فقط من الشهر`,
        evidence: `أنفقتِ ${mask(fastestPace.spent)} من أصل سقف ${mask(fastestPace.budget)} في ${now.getDate()} يوماً فقط.`,
        tone: fastestPace.paceDelta >= 35 ? 'rose' : 'amber',
        action: {
          label: 'عرض السجل',
          type: 'filter_category',
          targetId: fastestPace.catId,
        },
      });
    }
  }

  // 3. Category vs 3-month historical average (same-period when viewing current month)
  const prior3Keys = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);
  const maxDayCutoff = isCurrentRealMonth ? now.getDate() : undefined;

  const histCatMonths = new Map<string, Map<string, number>>();
  for (const tx of allTransactions) {
    if (!prior3Keys.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    if (maxDayCutoff !== undefined) {
      const dayNum = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (dayNum > maxDayCutoff) continue;
    }
    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    let mMap = histCatMonths.get(catId);
    if (!mMap) {
      mMap = new Map();
      histCatMonths.set(catId, mMap);
    }
    mMap.set(tx.monthKey, (mMap.get(tx.monthKey) ?? 0) + tx.amount);
  }

  let topSpike: {
    catId: string;
    catName: string;
    pctAbove: number;
    curAmt: number;
    histAvg: number;
    monthCount: number;
  } | null = null;
  for (const [catId, curTotal] of currentCatTotals.entries()) {
    if (curTotal < 100) continue;
    const mMap = histCatMonths.get(catId);
    if (!mMap || mMap.size < 2) continue;
    const avg =
      Array.from(mMap.values()).reduce((s, v) => s + v, 0) / mMap.size;
    if (avg <= 0) continue;
    const pctAbove = Math.round(((curTotal - avg) / avg) * 100);
    if (pctAbove >= 20 && (!topSpike || pctAbove > topSpike.pctAbove)) {
      const cat = categoriesMap.get(catId) ?? MISC_CATEGORY;
      topSpike = {
        catId,
        catName: cat.name,
        pctAbove,
        curAmt: curTotal,
        histAvg: Math.round(avg),
        monthCount: mMap.size,
      };
    }
  }

  if (topSpike) {
    insights.push({
      id: 'category_spike',
      kind: 'category_spike',
      title: `ارتفاع في بند ${topSpike.catName}`,
      detail: `أعلى بـ ${topSpike.pctAbove}% من متوسط آخر ${topSpike.monthCount >= 3 ? '3' : 'شهرين'} شهور${isCurrentRealMonth ? ' (نفس الفترة)' : ''} (${mask(topSpike.curAmt)})`,
      evidence: `الصرف الحالي ${mask(topSpike.curAmt)} مقارنة بمتوسط ${mask(topSpike.histAvg)} في الشهور السابقة.`,
      tone: 'rose',
      action: {
        label: 'عرض السجل',
        type: 'filter_category',
        targetId: topSpike.catId,
      },
    });
  }

  // 4. Auto-detected recurring bill candidate
  const recurringCandidate = detectRecurringCandidates({
    allTransactions,
    bills,
    currentMonthKey,
  })[0];
  if (recurringCandidate) {
    insights.push({
      id: `recurring_candidate_${recurringCandidate.id}`,
      kind: 'recurring_candidate',
      title: `التزام متكرر مقترح: ${recurringCandidate.name}`,
      detail: `تكرر ${recurringCandidate.monthsCount} شهور بمبلغ ~${mask(recurringCandidate.medianAmount)}`,
      evidence: `ظهر في ${recurringCandidate.monthsCount} من آخر 4 شهور بمبالغ متقاربة (أيام ${recurringCandidate.typicalStartDay}–${recurringCandidate.typicalEndDay}).`,
      tone: 'teal',
      action: {
        label: 'إضافة كالتزام',
        type: 'add_recurring_bill',
        targetId: recurringCandidate.id,
        payload: {
          name: recurringCandidate.name,
          categoryId: recurringCandidate.categoryId,
          defaultAmount: recurringCandidate.medianAmount,
        },
      },
    });
  }

  // 5. Data quality: high misc share
  if (totalSpent >= 500 && miscCount >= 3 && miscSpent / totalSpent >= 0.25) {
    const miscPct = Math.round((miscSpent / totalSpent) * 100);
    insights.push({
      id: 'data_quality_high_misc',
      kind: 'data_quality',
      title: `بند الطوارئ والنثريات وصل لـ ${miscPct}%`,
      detail: 'نقل العمليات لبنودها المخصصة يساعد في دقة التحليل',
      evidence: `${miscCount} عمليات بإجمالي ${mask(miscSpent)} مسجلة في «طوارئ ونثريات».`,
      tone: 'amber',
      action: {
        label: 'مراجعة البنود',
        type: 'filter_category',
        targetId: MISC_CATEGORY.id,
      },
    });
  }

  // 6. Weekday spending rhythm over the last 90 days
  const ninetyDaysAgoMs = now.getTime() - 90 * 24 * 60 * 60 * 1000;
  const weekdayTotals = new Array<number>(7).fill(0);
  const weekdayDateSets = Array.from({ length: 7 }, () => new Set<string>());
  let recentTxCount = 0;

  for (const tx of allTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    const d = new Date(tx.timestamp);
    const ms = d.getTime();
    if (Number.isNaN(ms) || ms < ninetyDaysAgoMs || ms > now.getTime()) continue;
    const dayIdx = d.getDay();
    weekdayTotals[dayIdx] += tx.amount;
    weekdayDateSets[dayIdx].add(toLocalDateKey(tx.timestamp));
    recentTxCount += 1;
  }

  const distinctActiveDays = weekdayDateSets.reduce((acc, s) => acc + s.size, 0);
  if (recentTxCount >= 8 && distinctActiveDays >= 4) {
    let bestDayIdx = -1;
    let bestDayAvg = 0;
    for (let i = 0; i < 7; i++) {
      const daysCount = weekdayDateSets[i].size;
      if (daysCount === 0) continue;
      const avg = weekdayTotals[i] / daysCount;
      if (avg > bestDayAvg) {
        bestDayAvg = avg;
        bestDayIdx = i;
      }
    }

    if (bestDayIdx >= 0 && bestDayAvg > 0) {
      insights.push({
        id: 'weekday_rhythm',
        kind: 'weekday_rhythm',
        title: `إيقاع الأسبوع: يوم ${ARABIC_WEEKDAY_NAMES[bestDayIdx]}`,
        detail: `أعلى يوم صرف عندك بمتوسط ${mask(Math.round(bestDayAvg))}`,
        evidence: `محسوب من متوسط أيام ${ARABIC_WEEKDAY_NAMES[bestDayIdx]} النشطة خلال آخر 90 يوماً.`,
        tone: 'teal',
      });
    }
  }

  // 7. Stale FX rate alert
  const fxAlert = getStaleFxInsight(exchangeRates, exchangeRateUpdatedAt, now);
  if (fxAlert) {
    insights.push(fxAlert);
  }

  // 8. Offline Hijri seasonality notice
  const hijriNotice = getHijriSeasonNotice(now, allTransactions);
  if (hijriNotice) {
    insights.push(hijriNotice);
  }

  return insights.slice(0, 10);
}

export interface PredictedShoppingItem {
  note: string;
  categoryId: string;
  estimatedAmount: number;
  frequency: number;
}

export function computePredictedShoppingList(params: {
  allTransactions: Transaction[];
  categories: ExpenseCategory[];
  bills: RecurringBill[];
  now?: Date;
}): { items: PredictedShoppingItem[]; estimatedTotal: number } {
  const { allTransactions, categories, bills, now = new Date() } = params;
  const validCatIds = new Set(
    categories.map((c) => c.id).filter((id) => id !== SAVINGS_CATEGORY_ID),
  );
  const cutoffMs = now.getTime() - 60 * 24 * 60 * 60 * 1000;

  const grouped = new Map<
    string,
    { displayNote: string; categoryId: string; amounts: number[]; latestMs: number }
  >();

  for (const tx of allTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    if (tx.recurringBillId || bills.some((b) => isTransactionMatchingBill(tx, b))) {
      continue;
    }
    const ms = new Date(tx.timestamp).getTime();
    if (Number.isNaN(ms) || ms < cutoffMs || ms > now.getTime()) continue;
    const rawNote = tx.note.trim();
    const norm = normalizeArabicText(rawNote);
    if (norm.length < 2) continue;
    const catId =
      tx.categoryId && validCatIds.has(tx.categoryId)
        ? tx.categoryId
        : MISC_CATEGORY.id;

    const existing = grouped.get(norm);
    if (existing) {
      existing.amounts.push(tx.amount);
      if (ms > existing.latestMs) {
        existing.latestMs = ms;
        existing.displayNote = rawNote;
        existing.categoryId = catId;
      }
    } else {
      grouped.set(norm, {
        displayNote: rawNote,
        categoryId: catId,
        amounts: [tx.amount],
        latestMs: ms,
      });
    }
  }

  const items: PredictedShoppingItem[] = Array.from(grouped.values())
    .filter((g) => g.amounts.length >= 2)
    .sort((a, b) => {
      if (b.amounts.length !== a.amounts.length) {
        return b.amounts.length - a.amounts.length;
      }
      return b.latestMs - a.latestMs;
    })
    .slice(0, 5)
    .map((g) => {
      const avg = g.amounts.reduce((s, v) => s + v, 0) / g.amounts.length;
      return {
        note: g.displayNote,
        categoryId: g.categoryId,
        estimatedAmount: Math.round(avg),
        frequency: g.amounts.length,
      };
    });

  const estimatedTotal = items.reduce((s, it) => s + it.estimatedAmount, 0);
  return { items, estimatedTotal };
}

export function computeMonthlyAverageFxRates(
  monthTransactions: Transaction[],
): Array<{ currency: string; avgRate: number; count: number }> {
  const buckets = new Map<string, { weightedTotal: number; foreignTotal: number; count: number }>();
  for (const tx of monthTransactions) {
    if (!tx.foreignCurrency || !tx.foreignAmount || !tx.exchangeRate) continue;
    const prev = buckets.get(tx.foreignCurrency);
    if (prev) {
      prev.weightedTotal += tx.amount;
      prev.foreignTotal += tx.foreignAmount;
      prev.count += 1;
    } else {
      buckets.set(tx.foreignCurrency, {
        weightedTotal: tx.amount,
        foreignTotal: tx.foreignAmount,
        count: 1,
      });
    }
  }

  return Array.from(buckets.entries()).map(([currency, b]) => ({
    currency,
    avgRate:
      b.foreignTotal > 0
        ? Math.round((b.weightedTotal / b.foreignTotal) * 100) / 100
        : 0,
    count: b.count,
  }));
}
````

## `src/utils/classifier.ts`

````ts
import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction, UserClassificationRule } from '../db/database';
import { normalizeArabicText } from './format';

export interface ClassificationPrediction {
  categoryId: string;
  source: 'rule' | 'history' | 'dictionary' | 'bayes';
  reason: string;
}

const EGYPTIAN_KEYWORD_RULES: Array<{ categoryId: string; keywords: string[] }> = [
  {
    categoryId: 'meat_poultry',
    keywords: [
      'فراخ',
      'فرخه',
      'بانيه',
      'وراك',
      'صدور',
      'شيش طاووق',
      'لحمه',
      'لحوم',
      'مفروم',
      'كبده',
      'سجق',
      'كفته',
      'جزار',
      'جزاره',
      'سمك',
      'جمبري',
      'بيض',
      'كرتونه بيض',
      'بطه',
      'حمام',
      'رنجه',
      'فسيخ',
      'كاليماري',
      'بوفتيك',
    ],
  },
  {
    categoryId: 'veg_fruit',
    keywords: [
      'طماطم',
      'قوطه',
      'بطاطس',
      'بصل',
      'توم',
      'ثوم',
      'خيار',
      'كوسه',
      'باذنجان',
      'بتنجان',
      'فلفل',
      'ملوخيه',
      'سبانخ',
      'باميه',
      'فاصوليا',
      'بسله',
      'جزر',
      'ليمون',
      'جرجير',
      'بقدونس',
      'شبت',
      'كسبره',
      'خضار',
      'خضره',
      'سوق',
      'فاكهه',
      'موز',
      'تفاح',
      'برتقال',
      'برتقان',
      'عنب',
      'مانجا',
      'مانجو',
      'بطيخ',
      'فراوله',
      'جوافه',
      'رمان',
      'بلح',
      'خوخ',
      'مشمش',
      'يوسفي',
      'كانتالوب',
    ],
  },
  {
    categoryId: 'groceries',
    keywords: [
      'بقاله',
      'سوبر ماركت',
      'لبن',
      'حليب',
      'زبادي',
      'جبنه',
      'جبن',
      'رومي',
      'شيدر',
      'زيت',
      'سمنه',
      'زبده',
      'سكر',
      'شاي',
      'قهوه',
      'نسكافيه',
      'رز',
      'ارز',
      'مكرونه',
      'دقيق',
      'عدس',
      'فول',
      'طعميه',
      'صلصه',
      'تونه',
      'حلاوه',
      'عسل',
      'مربي',
      'عصير',
      'بيبسي',
      'شيبسي',
      'بسكوت',
      'اندومي',
      'توابل',
      'ملح',
      'كمون',
      'خل',
      'طحينه',
      'لانشون',
      'بسطرمه',
    ],
  },
  {
    categoryId: 'bakery',
    keywords: [
      'عيش',
      'فينو',
      'فرن',
      'مخبز',
      'مخبوزات',
      'باتيه',
      'كرواسون',
      'بقسماط',
      'توست',
      'فطير',
      'رقاق',
      'جلاش',
      'قرص',
      'سميط',
      'كحك',
    ],
  },
  {
    categoryId: 'bills',
    keywords: [
      'فاتوره',
      'كهرباء',
      'كارت كهرباء',
      'ميه',
      'مياه',
      'غاز',
      'انبوبه',
      'نت',
      'نت ارضي',
      'انترنت',
      'وي',
      'فودافون',
      'اورنج',
      'اتصالات',
      'شحن',
      'باقه',
      'رصيد',
      'ايجار',
      'بواب',
      'تليفون',
    ],
  },
  {
    categoryId: 'kids_edu',
    keywords: [
      'درس',
      'دروس',
      'مستر',
      'ميس',
      'مس',
      'مدرسه',
      'حضانه',
      'ملزمه',
      'مذكره',
      'كراسه',
      'كشكول',
      'كتاب',
      'كتب',
      'اقلام',
      'قلم',
      'ادوات مدرسيه',
      'باص',
      'تمرين',
      'نادي',
      'جامعه',
      'كليه',
      'مصاريف الاولاد',
    ],
  },
  {
    categoryId: 'health',
    keywords: [
      'صيدليه',
      'دواء',
      'ادويه',
      'علاج',
      'برشام',
      'فيتامين',
      'مضاد',
      'كشف',
      'دكتور',
      'طبيب',
      'مستشفي',
      'عياده',
      'تحاليل',
      'معمل',
      'اشعه',
      'سونار',
      'اسنان',
      'نظاره',
    ],
  },
  {
    categoryId: 'transport',
    keywords: [
      'توك توك',
      'توكتوك',
      'ميكروباص',
      'مواصلات',
      'تاكسي',
      'اوبر',
      'كريم',
      'ديدي',
      'اندرايف',
      'مترو',
      'اتوبيس',
      'قطر',
      'قطار',
      'بنزين',
      'تفويل',
      'ركنه',
      'سايس',
      'توصيله',
      'مشوار',
    ],
  },
  {
    categoryId: 'home_supplies',
    keywords: [
      'منظفات',
      'مسحوق',
      'اريال',
      'برسيل',
      'تايد',
      'اوكسي',
      'صابون',
      'بريل',
      'فيري',
      'كلور',
      'ديتول',
      'معطر',
      'مناديل',
      'بامبرز',
      'حفاضات',
      'زباله',
      'لمبه',
      'سباك',
      'كهربائي',
      'نجار',
      'صيانه',
      'مواعين',
      'سلك',
      'اسفنج',
    ],
  },
  {
    categoryId: 'clothes',
    keywords: [
      'هدوم',
      'ملابس',
      'تيشيرت',
      'بنطلون',
      'فستان',
      'جيبه',
      'عبايه',
      'طرحه',
      'جاكيت',
      'جزمه',
      'كوتشي',
      'شوز',
      'شبشب',
      'شنطه',
      'شراب',
      'كوافير',
      'حلاق',
      'برفان',
      'عطر',
      'مكياج',
    ],
  },
  {
    categoryId: 'misc',
    keywords: [
      'طوارئ',
      'نثريات',
      'هديه',
      'مجامله',
      'نقطه',
      'صدقه',
      'تبرع',
      'زكاه',
      'فسحه',
      'خروجه',
      'كافيه',
      'دليفري',
      'مطعم',
    ],
  },
];

function tokenizeArabic(normalizedText: string): string[] {
  return normalizedText
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 2) return 3;
  const prev = Array.from({ length: lb + 1 }, (_, i) => i);
  const curr = new Array<number>(lb + 1);
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

export interface ExpenseClassifier {
  predict: (note: string) => ClassificationPrediction | null;
}

export function buildExpenseClassifier(
  transactions: Transaction[],
  categories: ExpenseCategory[],
  userRules: UserClassificationRule[] = [],
): ExpenseClassifier {
  const validCatIds = new Set(
    categories
      .map((c) => c.id)
      .filter((id) => id !== SAVINGS_CATEGORY_ID),
  );

  const normalizedUserRules = userRules
    .filter((r) => validCatIds.has(r.categoryId))
    .map((r) => ({
      ...r,
      normKeyword: normalizeArabicText(r.keyword),
    }))
    .filter((r) => r.normKeyword.length >= 2)
    .sort((a, b) => b.normKeyword.length - a.normKeyword.length);

  // Layer 1: Exact normalized note -> best category (frequency + recency)
  const exactMap = new Map<string, Map<string, { count: number; latestMs: number }>>();
  // Layer 3: Naive Bayes token statistics
  const catDocCounts = new Map<string, number>();
  const catTokenCounts = new Map<string, Map<string, number>>();
  const catTotalTokens = new Map<string, number>();
  const vocab = new Set<string>();
  let totalDocs = 0;

  for (const tx of transactions) {
    if (tx.type !== 'expense' || !tx.categoryId) continue;
    if (!validCatIds.has(tx.categoryId)) continue;
    const norm = normalizeArabicText(tx.note || '');
    if (!norm) continue;

    const ms = new Date(tx.timestamp).getTime() || 0;
    let perCat = exactMap.get(norm);
    if (!perCat) {
      perCat = new Map();
      exactMap.set(norm, perCat);
    }
    const prev = perCat.get(tx.categoryId);
    if (prev) {
      prev.count += 1;
      if (ms > prev.latestMs) prev.latestMs = ms;
    } else {
      perCat.set(tx.categoryId, { count: 1, latestMs: ms });
    }

    const tokens = tokenizeArabic(norm);
    if (tokens.length === 0) continue;

    totalDocs += 1;
    catDocCounts.set(tx.categoryId, (catDocCounts.get(tx.categoryId) ?? 0) + 1);
    let tokenMap = catTokenCounts.get(tx.categoryId);
    if (!tokenMap) {
      tokenMap = new Map();
      catTokenCounts.set(tx.categoryId, tokenMap);
    }
    for (const tok of tokens) {
      vocab.add(tok);
      tokenMap.set(tok, (tokenMap.get(tok) ?? 0) + 1);
      catTotalTokens.set(
        tx.categoryId,
        (catTotalTokens.get(tx.categoryId) ?? 0) + 1,
      );
    }
  }

  // Normalized Egyptian dictionary entries
  const normalizedDict = EGYPTIAN_KEYWORD_RULES.filter((r) =>
    validCatIds.has(r.categoryId),
  ).map((rule) => ({
    categoryId: rule.categoryId,
    keywords: rule.keywords.map((k) => normalizeArabicText(k)),
  }));

  // Also index custom category names/subtitles dynamically
  const customRules = categories
    .filter((c) => c.id !== SAVINGS_CATEGORY_ID && validCatIds.has(c.id))
    .map((c) => ({
      categoryId: c.id,
      terms: [
        ...tokenizeArabic(normalizeArabicText(c.name)),
        ...tokenizeArabic(normalizeArabicText(c.subtitle)),
      ].filter((w) => w.length >= 3),
    }));

  const predict = (rawNote: string): ClassificationPrediction | null => {
    const norm = normalizeArabicText(rawNote);
    if (!norm) return null;

    // 0. Explicit user-defined rules (highest priority, transparent)
    for (const rule of normalizedUserRules) {
      if (norm.includes(rule.normKeyword)) {
        return {
          categoryId: rule.categoryId,
          source: 'rule',
          reason: `قاعدتك: «${rule.keyword}»`,
        };
      }
    }

    // 1. Exact user history match (or repeated personal habit)
    const exactCats = exactMap.get(norm);
    if (exactCats && exactCats.size > 0) {
      const sorted = Array.from(exactCats.entries()).sort((a, b) => {
        if (b[1].count !== a[1].count) return b[1].count - a[1].count;
        return b[1].latestMs - a[1].latestMs;
      });
      return {
        categoryId: sorted[0][0],
        source: 'history',
        reason: `متعلّم من سجلّك (${sorted[0][1].count}×)`,
      };
    }

    // 1b. Substring history match if the user used a known repeated label >= 2 times
    let bestHistSub: {
      categoryId: string;
      count: number;
      len: number;
      histNote: string;
    } | null = null;
    for (const [histNote, perCat] of exactMap.entries()) {
      if (histNote.length < 3) continue;
      if (!norm.includes(histNote)) continue;
      for (const [catId, meta] of perCat.entries()) {
        if (meta.count < 2) continue;
        if (
          !bestHistSub ||
          histNote.length > bestHistSub.len ||
          (histNote.length === bestHistSub.len && meta.count > bestHistSub.count)
        ) {
          bestHistSub = {
            categoryId: catId,
            count: meta.count,
            len: histNote.length,
            histNote,
          };
        }
      }
    }
    if (bestHistSub) {
      return {
        categoryId: bestHistSub.categoryId,
        source: 'history',
        reason: `شبه «${bestHistSub.histNote}» من سجلّك`,
      };
    }

    const inputTokens = tokenizeArabic(norm);

    // 2. Egyptian Dialect Dictionary (+ custom category names)
    let bestDictMatch: { categoryId: string; score: number; matchedKw: string } | null =
      null;
    for (const rule of normalizedDict) {
      let score = 0;
      let matchedKw = '';
      for (const kw of rule.keywords) {
        if (kw.includes(' ')) {
          if (norm.includes(kw)) {
            score += 3;
            matchedKw = matchedKw || kw;
          }
        } else if (inputTokens.includes(kw)) {
          score += 2;
          matchedKw = matchedKw || kw;
        } else if (kw.length >= 4 && norm.includes(kw)) {
          score += 1;
          matchedKw = matchedKw || kw;
        }
      }
      if (score > 0 && (!bestDictMatch || score > bestDictMatch.score)) {
        bestDictMatch = { categoryId: rule.categoryId, score, matchedKw };
      }
    }
    if (bestDictMatch) {
      return {
        categoryId: bestDictMatch.categoryId,
        source: 'dictionary',
        reason: `كلمة «${bestDictMatch.matchedKw}»`,
      };
    }

    // 2b. Check custom category name/subtitle tokens
    for (const cr of customRules) {
      const hit = cr.terms.find((t) => inputTokens.includes(t));
      if (hit) {
        return {
          categoryId: cr.categoryId,
          source: 'dictionary',
          reason: `تطابق اسم البند «${hit}»`,
        };
      }
    }

    // 3. Lightweight Multinomial Naive Bayes on user's past vocabulary
    if (totalDocs >= 3 && vocab.size > 0 && inputTokens.length > 0) {
      const knownTokens = inputTokens.filter((t) => vocab.has(t));
      if (knownTokens.length === 0) return null;

      const vocabSize = vocab.size;
      const scored: Array<{ catId: string; logProb: number }> = [];

      for (const [catId, docCount] of catDocCounts.entries()) {
        let logProb = Math.log(docCount / totalDocs);
        const tokenMap = catTokenCounts.get(catId);
        const denom = (catTotalTokens.get(catId) ?? 0) + vocabSize;
        for (const tok of knownTokens) {
          const count = tokenMap?.get(tok) ?? 0;
          logProb += Math.log((count + 1) / denom);
        }
        scored.push({ catId, logProb });
      }

      scored.sort((a, b) => b.logProb - a.logProb);
      if (scored.length === 1) {
        return {
          categoryId: scored[0].catId,
          source: 'bayes',
          reason: `تعلّم إحصائي من كلماتك`,
        };
      }
      if (scored.length >= 2 && scored[0].logProb - scored[1].logProb >= 0.35) {
        return {
          categoryId: scored[0].catId,
          source: 'bayes',
          reason: `تعلّم إحصائي من «${knownTokens[0]}»`,
        };
      }
    }

    // 4. Lightweight fuzzy typo match (Levenshtein <= 1 for 4+ char tokens) against dictionary
    for (const tok of inputTokens) {
      if (tok.length < 4) continue;
      for (const rule of normalizedDict) {
        for (const kw of rule.keywords) {
          if (kw.includes(' ') || kw.length < 4) continue;
          if (levenshteinDistance(tok, kw) <= 1) {
            return {
              categoryId: rule.categoryId,
              source: 'dictionary',
              reason: `تطابق قريب مع «${kw}»`,
            };
          }
        }
      }
    }

    return null;
  };

  return { predict };
}
````

## `src/utils/guards.ts`

````ts
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
} from '../constants/categories';
import type { Transaction } from '../db/database';

export interface DuplicateExpenseWarning {
  matchedTx: Transaction;
  minutesAgo: number;
}

export function checkDuplicateExpense(params: {
  amount: number;
  categoryId: string;
  note?: string;
  timestampIso: string;
  recentTransactions: Transaction[];
  excludeTxId?: number;
  windowMinutes?: number;
}): DuplicateExpenseWarning | null {
  const {
    amount,
    categoryId,
    note,
    timestampIso,
    recentTransactions,
    excludeTxId,
    windowMinutes = 10,
  } = params;

  const targetMs = new Date(timestampIso).getTime();
  if (Number.isNaN(targetMs)) return null;
  const maxDeltaMs = windowMinutes * 60 * 1000;
  const normalizedTargetNote = note?.trim().toLowerCase() ?? '';

  let closest: { tx: Transaction; deltaMs: number } | null = null;

  for (const tx of recentTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    if (tx.type !== 'expense' || tx.categoryId !== categoryId) continue;
    if (Math.abs(tx.amount - amount) > 0.01) continue;

    const txMs = new Date(tx.timestamp).getTime();
    if (Number.isNaN(txMs)) continue;
    const deltaMs = Math.abs(targetMs - txMs);
    if (deltaMs > maxDeltaMs) continue;

    // If both transactions have explicit, clearly different notes outside a 2-minute double-tap window, skip false positive
    const txNoteNorm = tx.note.trim().toLowerCase();
    if (
      normalizedTargetNote &&
      txNoteNorm &&
      normalizedTargetNote !== txNoteNorm &&
      !normalizedTargetNote.includes(txNoteNorm) &&
      !txNoteNorm.includes(normalizedTargetNote) &&
      deltaMs > 2 * 60 * 1000
    ) {
      continue;
    }

    if (!closest || deltaMs < closest.deltaMs) {
      closest = { tx, deltaMs };
    }
  }

  if (!closest) return null;

  return {
    matchedTx: closest.tx,
    minutesAgo: Math.max(1, Math.round(closest.deltaMs / 60000)),
  };
}

export interface AmountAnomalyWarning {
  medianAmount: number;
  ratio: number;
}

export function checkAmountAnomaly(params: {
  amount: number;
  categoryId: string;
  historicalTransactions: Transaction[];
  excludeTxId?: number;
  multiplier?: number;
  minSamples?: number;
}): AmountAnomalyWarning | null {
  const {
    amount,
    categoryId,
    historicalTransactions,
    excludeTxId,
    multiplier = 3,
    minSamples = 4,
  } = params;

  if (
    amount < 100 ||
    categoryId === SAVINGS_CATEGORY_ID ||
    categoryId === MISC_CATEGORY.id
  ) {
    return null;
  }

  const samples: number[] = [];
  for (const tx of historicalTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    if (tx.type !== 'expense' || tx.categoryId !== categoryId) continue;
    if (tx.amount > 0) samples.push(tx.amount);
  }

  if (samples.length < minSamples) return null;

  samples.sort((a, b) => a - b);
  const mid = Math.floor(samples.length / 2);
  const medianAmount =
    samples.length % 2 === 1
      ? samples[mid]
      : (samples[mid - 1] + samples[mid]) / 2;

  if (medianAmount <= 0) return null;

  const ratio = amount / medianAmount;
  if (ratio < multiplier) return null;

  return {
    medianAmount: Math.round(medianAmount * 100) / 100,
    ratio: Math.round(ratio * 10) / 10,
  };
}

export interface FxRateDriftWarning {
  savedRate: number;
  diffPercent: number;
}

export function checkFxRateDrift(params: {
  foreignCurrency: string;
  primaryCurrencyCode: string;
  exchangeRate: number;
  savedRates: Record<string, number>;
  thresholdRatio?: number;
}): FxRateDriftWarning | null {
  const {
    foreignCurrency,
    primaryCurrencyCode,
    exchangeRate,
    savedRates,
    thresholdRatio = 0.15,
  } = params;

  const rateKey = `${foreignCurrency}->${primaryCurrencyCode}`;
  const savedRate = savedRates[rateKey];
  if (!savedRate || savedRate <= 0 || exchangeRate <= 0) return null;

  const diffRatio = Math.abs(exchangeRate - savedRate) / savedRate;
  if (diffRatio <= thresholdRatio) return null;

  return {
    savedRate,
    diffPercent: Math.round(diffRatio * 100),
  };
}
````

## `src/utils/egyptianParser.ts`

````ts
import {
  MISC_CATEGORY,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, TransactionType } from '../db/database';
import type { ExpenseClassifier } from './classifier';
import { normalizeArabicText, normalizeNumericInput } from './format';

export interface ParsedExpenseItem {
  id: string;
  type: TransactionType;
  note: string;
  amount: number;
  categoryId: string;
  paymentMethod?: string;
  predictionSource: 'rule' | 'history' | 'dictionary' | 'bayes' | 'fallback';
  predictionReason?: string;
  timestampIso?: string;
  dateLabel?: string;
  recurringBillId?: string;
  matchedBillName?: string;
  foreignAmount?: number;
  foreignCurrency?: string;
  exchangeRate?: number;
}

const FX_CURRENCY_ALIASES: Array<{ regex: RegExp; code: string }> = [
  { regex: /(?:ريال\s*سعودي|ريال|ر\.س)/, code: 'SAR' },
  { regex: /(?:دولار|USD|\$)/i, code: 'USD' },
  { regex: /(?:درهم\s*اماراتي|درهم|د\.إ)/, code: 'AED' },
  { regex: /(?:دينار\s*كويتي|دينار|د\.ك)/, code: 'KWD' },
  { regex: /(?:يورو|EUR|€)/i, code: 'EUR' },
];

const SINGLE_NUM_WORDS: Record<string, number> = {
  واحد: 1,
  واحده: 1,
  اتنين: 2,
  اثنين: 2,
  تلاته: 3,
  ثلاثه: 3,
  تلات: 3,
  ثلاث: 3,
  اربعه: 4,
  اربع: 4,
  خمسه: 5,
  خمس: 5,
  سته: 6,
  ست: 6,
  سبعه: 7,
  سبع: 7,
  تمانيه: 8,
  ثمانيه: 8,
  تمن: 8,
  ثمان: 8,
  تسعه: 9,
  تسع: 9,
  عشره: 10,
  عشر: 10,
  حداشر: 11,
  احدعشر: 11,
  اتناشر: 12,
  اثناشر: 12,
  تلتاشر: 13,
  ثلاثهعشر: 13,
  اربعتاشر: 14,
  خمستاشر: 15,
  ستاشر: 16,
  سبعتاشر: 17,
  تمنتاشر: 18,
  تسعتاشر: 19,
};

const TENS_WORDS: Record<string, number> = {
  عشرين: 20,
  تلاتين: 30,
  ثلاثين: 30,
  اربعين: 40,
  خمسين: 50,
  ستين: 60,
  سبعين: 70,
  تمانين: 80,
  ثمانين: 80,
  تسعين: 90,
};

const HUNDREDS_WORDS: Record<string, number> = {
  ميه: 100,
  مائه: 100,
  ميتين: 200,
  مائتين: 200,
  تلتميه: 300,
  تلاتميه: 300,
  ثلاثمائه: 300,
  ربعميه: 400,
  اربعميه: 400,
  اربعمائه: 400,
  خمسميه: 500,
  خمسمائه: 500,
  ستميه: 600,
  ستمائه: 600,
  سبعميه: 700,
  سبعمائه: 700,
  تمنميه: 800,
  تمانميه: 800,
  ثمانمائه: 800,
  تسعميه: 900,
  تسعمائه: 900,
};

const THOUSANDS_WORDS: Record<string, number> = {
  الف: 1000,
  الفين: 2000,
  الاف: 1000,
  تلاف: 1000,
};

const FRACTION_WORDS: Record<string, number> = {
  ونص: 0.5,
  ونصف: 0.5,
  نص: 0.5,
  وربع: 0.25,
  ربع: 0.25,
};

const CURRENCY_STOPWORDS = new Set(['جنيه', 'جنيهات', 'ج', 'جم', 'ج.م', 'قرش']);
const PRICE_MARKERS = new Set(['ب', 'بـ', 'بمبلغ', 'سعر', 'تمن', 'تمنه', 'تمنها', 'على', 'علي', 'حوالي']);

const FILLER_PREFIX_REGEX =
  /^(?:و\s*|(?:ثم|كمان|برضو|جبت|اشتريت|دفعت|صرفنا|صرفت|عملت|خدت|طلعت|حاسبت(?:\s+على)?)(?:\s+|$))+/g;

function normalizeTokenForNumber(token: string): string {
  return normalizeArabicText(token).replace(/[^\u0600-\u06FF0-9.]/g, '');
}

function parseArabicNumberSequence(
  rawTokens: string[],
  startIdx: number,
  prevNormToken: string,
): { value: number; consumed: number } | null {
  let idx = startIdx;
  let total = 0;
  let hasBigNumber = false;
  let hasDigit = false;
  let consumed = 0;

  while (idx < rawTokens.length) {
    const raw = rawTokens[idx];
    const strippedLeadingWaw =
      idx > startIdx && raw.startsWith('و') && raw.length > 1
        ? raw.slice(1)
        : raw;

    const normWithWaw = normalizeTokenForNumber(raw);
    const norm = normalizeTokenForNumber(strippedLeadingWaw);

    // Handle "ونص" / "وربع" after a number
    if (idx > startIdx && (normWithWaw === 'ونص' || normWithWaw === 'ونصف' || normWithWaw === 'وربع' || norm === 'نص' || norm === 'نصف' || norm === 'ربع')) {
      const frac = normWithWaw.includes('ربع') || norm === 'ربع' ? 0.25 : 0.5;
      if (total >= 1000 && total % 1000 === 0) {
        total += frac * 1000;
      } else {
        total += frac;
      }
      consumed += 1;
      idx += 1;
      continue;
    }

    // Plain numeric token inside a phrase (e.g. "200 ونص")
    const numericCandidate = normalizeNumericInput(strippedLeadingWaw);
    if (/^\d+(\.\d+)?$/.test(numericCandidate) && idx === startIdx) {
      total += Number.parseFloat(numericCandidate);
      hasDigit = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    // Check thousands like "تلات تلاف" or "خمس الاف"
    if (
      idx + 1 < rawTokens.length &&
      SINGLE_NUM_WORDS[norm] !== undefined &&
      THOUSANDS_WORDS[normalizeTokenForNumber(rawTokens[idx + 1])] === 1000
    ) {
      total += SINGLE_NUM_WORDS[norm] * 1000;
      hasBigNumber = true;
      consumed += 2;
      idx += 2;
      continue;
    }

    if (norm === 'الف' || norm === 'الفين') {
      total += THOUSANDS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (HUNDREDS_WORDS[norm] !== undefined) {
      total += HUNDREDS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (TENS_WORDS[norm] !== undefined) {
      total += TENS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (SINGLE_NUM_WORDS[norm] !== undefined) {
      // Only treat single-digit words as price numbers if preceded by price marker,
      // part of a larger number, or followed by currency/fraction word
      const nextNorm =
        idx + 1 < rawTokens.length
          ? normalizeTokenForNumber(rawTokens[idx + 1])
          : '';
      const isMarked =
        PRICE_MARKERS.has(prevNormToken) ||
        CURRENCY_STOPWORDS.has(nextNorm) ||
        FRACTION_WORDS[nextNorm] !== undefined ||
        hasBigNumber ||
        (idx + 1 < rawTokens.length &&
          TENS_WORDS[normalizeTokenForNumber(rawTokens[idx + 1].replace(/^و/, ''))] !== undefined);
      if (!isMarked) break;

      total += SINGLE_NUM_WORDS[norm];
      consumed += 1;
      idx += 1;
      continue;
    }

    break;
  }

  if (consumed === 0 || total <= 0) return null;
  if (!hasBigNumber && !hasDigit && consumed === 1) {
    const nextNorm =
      idx < rawTokens.length ? normalizeTokenForNumber(rawTokens[idx]) : '';
    if (!PRICE_MARKERS.has(prevNormToken) && !CURRENCY_STOPWORDS.has(nextNorm)) {
      return null;
    }
  }

  return { value: Math.round(total * 100) / 100, consumed };
}

export function normalizeEgyptianSpokenText(rawText: string): string {
  // Normalize Arabic/Persian digits first (keeping spaces and words intact)
  let text = rawText.replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)),
  );
  text = text.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  text = text.replace(/٫/g, '.');
  // Detach "بـ" or "ب" prefix stuck to a digit (e.g. "ب220" or "بـ220" -> "بـ 220")
  text = text.replace(/(^|\s)بـ?(\d+(?:\.\d+)?)/g, '$1بـ $2');
  // Detach leading "و" stuck to a digit? Usually not needed, e.g. "و20" -> "و 20"
  text = text.replace(/(^|\s)و(\d+(?:\.\d+)?)/g, '$1و $2');

  const lines = text.split(/\n+/);
  const convertedLines = lines.map((line) => {
    const tokens = line.trim().split(/\s+/).filter(Boolean);
    const out: string[] = [];
    let i = 0;
    while (i < tokens.length) {
      const prevNorm = i > 0 ? normalizeTokenForNumber(tokens[i - 1]) : '';
      const parsed = parseArabicNumberSequence(tokens, i, prevNorm);
      if (parsed && parsed.consumed > 0) {
        out.push(String(parsed.value));
        i += parsed.consumed;
      } else {
        out.push(tokens[i]);
        i += 1;
      }
    }
    return out.join(' ');
  });

  return convertedLines.join('\n');
}

function cleanParsedNote(rawNote: string): string {
  let s = rawNote.trim();
  // Strip currency words at start/end
  s = s.replace(/(?:^|\s)(?:جنيهات|جنيه|ج\.م|جم|قرش)(?=\s|$)/g, ' ');
  // Strip trailing/leading price markers
  s = s.replace(/(?:\s|^)(?:بـ|ب|بمبلغ|سعر|تمنه|تمنها|تمن|حوالي|بس|فقط)\s*$/g, '');
  s = s.replace(/^\s*(?:بـ|ب|على|في)\s+/g, '');
  // Strip leading Egyptian action verbs and conjunctions
  let prev = '';
  while (prev !== s) {
    prev = s;
    s = s.replace(FILLER_PREFIX_REGEX, '').trim();
  }
  s = s.replace(/[،,.;:]+$/g, '').replace(/^[،,.;:]+/g, '').trim();
  return s;
}

interface PriceSpan {
  start: number;
  end: number;
  amount: number;
  hasExplicitMarker: boolean;
}

function findPriceSpansInClause(clause: string): PriceSpan[] {
  const spans: PriceSpan[] = [];
  // Matches optional marker + number + optional currency
  const regex =
    /(?:^|(?<=\s))(?:(بـ|ب|بمبلغ|سعر|تمنه|تمنها|على|حوالي)\s+)?(\d+(?:,\d{3})*(?:\.\d+)?)\s*(جنيهات|جنيه|ج\.م|جم|ج)?(?=\s|$|[،,])/g;

  let m: RegExpExecArray | null;
  while ((m = regex.exec(clause)) !== null) {
    const numStr = m[2].replace(/,/g, '');
    const amount = Math.round(Number.parseFloat(numStr) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) continue;

    spans.push({
      start: m.index,
      end: m.index + m[0].length,
      amount,
      hasExplicitMarker: Boolean(m[1] || m[3]),
    });
  }

  return spans;
}

function parseSingleClause(clause: string): Array<{ note: string; amount: number }> {
  const trimmed = clause.trim();
  if (!trimmed) return [];

  const spans = findPriceSpansInClause(trimmed);
  if (spans.length === 0) return [];

  // Filter out likely quantity numbers when an explicit price span exists right after
  // e.g. "2 كيلو طماطم بـ 50" -> keep "بـ 50", ignore "2"
  const filteredSpans: PriceSpan[] = [];
  for (let i = 0; i < spans.length; i++) {
    const cur = spans[i];
    const next = spans[i + 1];
    if (
      !cur.hasExplicitMarker &&
      next &&
      next.hasExplicitMarker &&
      cur.amount <= 20
    ) {
      const between = trimmed.slice(cur.end, next.start).trim();
      const betweenWords = between.split(/\s+/).filter(Boolean);
      // If no conjunction "و" separating another item between cur and next, cur is a quantity
      if (
        betweenWords.length > 0 &&
        betweenWords.length <= 4 &&
        !betweenWords.some((w) => w === 'و' || w.startsWith('و'))
      ) {
        continue;
      }
    }
    filteredSpans.push(cur);
  }

  if (filteredSpans.length === 0) return [];

  // Detect "amount before item" order when the first span has no item text before it
  const beforeFirstClean = cleanParsedNote(trimmed.slice(0, filteredSpans[0].start));
  const amountFirstOrder = beforeFirstClean.length === 0;

  const items: Array<{ note: string; amount: number }> = [];

  if (amountFirstOrder) {
    for (let i = 0; i < filteredSpans.length; i++) {
      const cur = filteredSpans[i];
      const nextStart =
        i + 1 < filteredSpans.length ? filteredSpans[i + 1].start : trimmed.length;
      const rawNote = trimmed.slice(cur.end, nextStart);
      const note = cleanParsedNote(rawNote) || 'مصروف';
      items.push({ note, amount: cur.amount });
    }
  } else {
    let cursor = 0;
    for (let i = 0; i < filteredSpans.length; i++) {
      const cur = filteredSpans[i];
      const rawNote = trimmed.slice(cursor, cur.start);
      const note = cleanParsedNote(rawNote) || 'مصروف';
      items.push({ note, amount: cur.amount });
      cursor = cur.end;
    }
  }

  return items;
}

function extractRelativeDate(
  clause: string,
  now: Date,
): { cleaned: string; timestampIso?: string; dateLabel?: string } {
  const twoDaysRegex = /(?:^|\s)(?:اول\s+امبارح|أول\s+امبارح|أول\s+أمس)(?=\s|$|[،,])/g;
  if (twoDaysRegex.test(clause)) {
    const d = new Date(now);
    d.setDate(d.getDate() - 2);
    return {
      cleaned: clause.replace(twoDaysRegex, ' ').trim(),
      timestampIso: d.toISOString(),
      dateLabel: 'أول أمس',
    };
  }

  const yesterdayRegex = /(?:^|\s)(?:امبارح|أمس|البارحه)(?=\s|$|[،,])/g;
  if (yesterdayRegex.test(clause)) {
    const d = new Date(now);
    d.setDate(d.getDate() - 1);
    return {
      cleaned: clause.replace(yesterdayRegex, ' ').trim(),
      timestampIso: d.toISOString(),
      dateLabel: 'أمس',
    };
  }

  const todayRegex = /(?:^|\s)(?:النهارده|النهاردة|اليوم)(?=\s|$|[،,])/g;
  if (todayRegex.test(clause)) {
    return {
      cleaned: clause.replace(todayRegex, ' ').trim(),
    };
  }

  return { cleaned: clause };
}

function extractInlineFxClause(clause: string): {
  note: string;
  amount: number;
  foreignAmount: number;
  foreignCurrency: string;
  exchangeRate: number;
} | null {
  const fxPattern =
    /(\d+(?:\.\d+)?)\s*(ريال\s*سعودي|ريال|ر\.س|دولار|USD|\$|درهم\s*اماراتي|درهم|د\.إ|دينار\s*كويتي|دينار|د\.ك|يورو|EUR|€)\s*(?:بسعر|سعر|على|علي|بـ|ب|×|x)\s*(\d+(?:\.\d+)?)/i;
  const match = fxPattern.exec(clause);
  if (!match) return null;

  const foreignAmount = Math.round(Number.parseFloat(match[1]) * 100) / 100;
  const exchangeRate = Math.round(Number.parseFloat(match[3]) * 10000) / 10000;
  if (
    !Number.isFinite(foreignAmount) ||
    foreignAmount <= 0 ||
    !Number.isFinite(exchangeRate) ||
    exchangeRate <= 0
  ) {
    return null;
  }

  const currencyToken = match[2];
  const matchedCur = FX_CURRENCY_ALIASES.find((c) => c.regex.test(currencyToken));
  if (!matchedCur) return null;

  const primaryAmount = Math.round(foreignAmount * exchangeRate * 100) / 100;
  const leftoverText = `${clause.slice(0, match.index)} ${clause.slice(match.index + match[0].length)}`;
  const cleanedNote =
    cleanParsedNote(leftoverText) ||
    `تحويل ${foreignAmount} ${currencyToken.trim()}`;

  return {
    note: cleanedNote,
    amount: primaryAmount,
    foreignAmount,
    foreignCurrency: matchedCur.code,
    exchangeRate,
  };
}

function matchRecurringBillByNote(
  note: string,
  recurringBills: RecurringBill[],
): RecurringBill | undefined {
  const normNote = normalizeArabicText(note);
  if (!normNote) return undefined;
  for (const bill of recurringBills) {
    const normBill = normalizeArabicText(bill.name);
    if (!normBill) continue;
    if (normNote.includes(normBill)) return bill;
    // Match main significant tokens (e.g. "نت" -> "نت ارضي", "كهرباء" -> "فاتوره كهرباء")
    const billTokens = normBill
      .split(/\s+/)
      .filter((t) => t.length >= 2 && t !== 'فاتوره' && t !== 'ارضي' && t !== 'الاولاد');
    if (
      billTokens.length > 0 &&
      billTokens.some((tok) => normNote.split(/\s+/).includes(tok))
    ) {
      return bill;
    }
  }
  return undefined;
}

function detectIncomeClause(clause: string): {
  isIncome: boolean;
  paymentMethod: string;
  cleaned: string;
} {
  const norm = normalizeArabicText(clause);
  const incomeTriggers = [
    'استلمت',
    'وصلني',
    'قبضت',
    'جالي',
    'تحويل داخل',
    'اتحولي',
    'اضافه رصيد',
    'مصروف الشهر وصل',
    'مصروف الاسبوع وصل',
  ];
  const isIncome = incomeTriggers.some((t) => norm.includes(t));
  if (!isIncome) {
    return { isIncome: false, paymentMethod: PAYMENT_METHODS[0], cleaned: clause };
  }

  let paymentMethod: string = PAYMENT_METHODS[0];
  if (norm.includes('انستاباي') || norm.includes('instapay')) {
    paymentMethod = PAYMENT_METHODS[1];
  } else if (norm.includes('فودافون كاش') || norm.includes('محفظه')) {
    paymentMethod = PAYMENT_METHODS[2];
  } else if (norm.includes('تحويل بنكي') || norm.includes('بنك')) {
    paymentMethod = PAYMENT_METHODS[3];
  }

  const cleaned = clause
    .replace(
      /(?:^|\s)(?:استلمت|وصلني|قبضت|جالي|اتحولي|تحويل\s+داخل)(?=\s|$)/g,
      ' ',
    )
    .trim();

  return { isIncome: true, paymentMethod, cleaned: cleaned || clause };
}

export function parseEgyptianExpenseText(params: {
  rawText: string;
  categories: ExpenseCategory[];
  classifier?: ExpenseClassifier;
  recurringBills?: RecurringBill[];
  now?: Date;
}): ParsedExpenseItem[] {
  const {
    rawText,
    categories,
    classifier,
    recurringBills = [],
    now = new Date(),
  } = params;
  if (!rawText.trim()) return [];

  const normalized = normalizeEgyptianSpokenText(rawText);
  // Split by newlines, commas (non-numeric), or explicit mixed action-verb boundaries ("وصرفت", "واستلمت", ...)
  const clauses = normalized
    .split(
      /\n+|،|(?<!\d),(?!\d)|\s+(?=و(?:صرفت|صرفنا|دفعت|جبت|اشتريت|استلمت|وصلني|قبضت|جالي|اتحولي)(?:\s|$))/,
    )
    .map((c) => c.trim())
    .filter(Boolean);

  const fallbackCategoryId =
    categories.find((c) => c.id !== SAVINGS_CATEGORY_ID)?.id ?? MISC_CATEGORY.id;

  const results: ParsedExpenseItem[] = [];
  let idx = 0;

  for (const rawClause of clauses) {
    const { cleaned: dateStripped, timestampIso, dateLabel } = extractRelativeDate(
      rawClause,
      now,
    );
    const { isIncome, paymentMethod, cleaned: clause } =
      detectIncomeClause(dateStripped);

    const fxParsed = extractInlineFxClause(clause);
    if (fxParsed) {
      if (isIncome) {
        results.push({
          id: `parsed_${idx++}_${Date.now()}`,
          type: 'income',
          note: fxParsed.note || 'استلام مصروف',
          amount: fxParsed.amount,
          categoryId: fallbackCategoryId,
          paymentMethod,
          predictionSource: 'fallback',
          timestampIso,
          dateLabel,
          foreignAmount: fxParsed.foreignAmount,
          foreignCurrency: fxParsed.foreignCurrency,
          exchangeRate: fxParsed.exchangeRate,
        });
        continue;
      }

      const matchedBill = matchRecurringBillByNote(fxParsed.note, recurringBills);
      const prediction = classifier?.predict(fxParsed.note);
      const targetCatId =
        matchedBill && categories.some((c) => c.id === matchedBill.categoryId)
          ? matchedBill.categoryId
          : prediction && categories.some((c) => c.id === prediction.categoryId)
            ? prediction.categoryId
            : fallbackCategoryId;

      results.push({
        id: `parsed_${idx++}_${Date.now()}`,
        type: 'expense',
        note: fxParsed.note,
        amount: fxParsed.amount,
        categoryId: targetCatId,
        predictionSource: prediction ? prediction.source : 'fallback',
        predictionReason: prediction?.reason,
        timestampIso,
        dateLabel,
        recurringBillId: matchedBill?.id,
        matchedBillName: matchedBill?.name,
        foreignAmount: fxParsed.foreignAmount,
        foreignCurrency: fxParsed.foreignCurrency,
        exchangeRate: fxParsed.exchangeRate,
      });
      continue;
    }

    const parsedPairs = parseSingleClause(clause);
    for (const pair of parsedPairs) {
      if (isIncome) {
        results.push({
          id: `parsed_${idx++}_${Date.now()}`,
          type: 'income',
          note: pair.note === 'مصروف' ? 'استلام رصيد' : pair.note,
          amount: pair.amount,
          categoryId: fallbackCategoryId,
          paymentMethod,
          predictionSource: 'fallback',
          timestampIso,
          dateLabel,
        });
        continue;
      }

      const matchedBill = matchRecurringBillByNote(pair.note, recurringBills);
      const prediction = classifier?.predict(pair.note);
      const validCategoryId =
        matchedBill && categories.some((c) => c.id === matchedBill.categoryId)
          ? matchedBill.categoryId
          : prediction && categories.some((c) => c.id === prediction.categoryId)
            ? prediction.categoryId
            : fallbackCategoryId;

      results.push({
        id: `parsed_${idx++}_${Date.now()}`,
        type: 'expense',
        note: pair.note,
        amount: pair.amount,
        categoryId: validCategoryId,
        predictionSource: prediction ? prediction.source : 'fallback',
        predictionReason: matchedBill
          ? `مطابقة التزام: ${matchedBill.name}`
          : prediction?.reason,
        timestampIso,
        dateLabel,
        recurringBillId: matchedBill?.id,
        matchedBillName: matchedBill?.name,
      });
    }
  }

  return results;
}
````

## `src/utils/naturalSearch.ts`

````ts
import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import type { ExpenseClassifier } from './classifier';
import {
  getCurrentMonthKey,
  normalizeArabicText,
  shiftMonthKey,
} from './format';
import { resolveExpenseCategoryId } from './summary';

export interface NaturalQueryAnswer {
  query: string;
  topicLabel: string;
  periodLabel: string;
  totalSpent: number;
  count: number;
  matchedTransactionIds: number[];
  previousTotal: number | null;
  filterMode: 'category' | 'keyword' | 'all';
}

const QUESTION_TRIGGERS = [
  'صرفنا كام',
  'دفعت كام',
  'صرفت كام',
  'اتصرف كام',
  'كام على',
  'كام علي',
  'كام في',
  'اجمالي',
  'مجموع',
  'مصاريف',
  'كم صرفنا',
  'كم دفعت',
];

type QueryRange =
  | 'this_month'
  | 'last_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | 'all_time';

function getMonthKeysForRange(
  range: QueryRange,
  currentMonthKey: string,
): Set<string> | null {
  if (range === 'all_time') return null;
  if (range === 'this_month') return new Set([currentMonthKey]);
  if (range === 'last_month') return new Set([shiftMonthKey(currentMonthKey, -1)]);
  if (range === 'last_3_months') {
    return new Set([
      currentMonthKey,
      shiftMonthKey(currentMonthKey, -1),
      shiftMonthKey(currentMonthKey, -2),
    ]);
  }
  if (range === 'last_6_months') {
    const keys = new Set<string>();
    for (let d = 0; d > -6; d--) keys.add(shiftMonthKey(currentMonthKey, d));
    return keys;
  }
  // this_year
  const yearPrefix = currentMonthKey.slice(0, 4);
  const set = new Set<string>();
  for (let m = 1; m <= 12; m++) {
    set.add(`${yearPrefix}-${String(m).padStart(2, '0')}`);
  }
  return set;
}

export function evaluateNaturalLanguageQuery(params: {
  rawQuery: string;
  allTransactions: Transaction[];
  categories: ExpenseCategory[];
  categoriesMap: Map<string, ExpenseCategory>;
  classifier?: ExpenseClassifier;
  currentMonthKey?: string;
}): NaturalQueryAnswer | null {
  const {
    rawQuery,
    allTransactions,
    categories,
    categoriesMap,
    classifier,
    currentMonthKey = getCurrentMonthKey(),
  } = params;

  const norm = normalizeArabicText(rawQuery.replace(/[؟?]/g, ' '));
  if (!norm || norm.length < 4) return null;

  const looksLikeQuestion =
    rawQuery.includes('؟') ||
    rawQuery.includes('?') ||
    QUESTION_TRIGGERS.some((t) => norm.includes(normalizeArabicText(t)));

  if (!looksLikeQuestion) return null;

  // Detect period
  let range: QueryRange = 'this_month';
  let periodLabel = 'هذا الشهر';
  let remainingText = norm;

  const periodPatterns: Array<{
    regex: RegExp;
    range: QueryRange;
    label: string;
  }> = [
    {
      regex: /(?:الشهر اللي فات|الشهر الماضي|الشهر السابق|امس الشهر|الشهر الفايت)/g,
      range: 'last_month',
      label: 'الشهر السابق',
    },
    {
      regex: /(?:اخر 3 شهور|اخر ثلاث شهور|اخر ٣ شهور|3 شهور)/g,
      range: 'last_3_months',
      label: 'آخر 3 شهور',
    },
    {
      regex: /(?:اخر 6 شهور|اخر ست شهور|اخر ٦ شهور|6 شهور)/g,
      range: 'last_6_months',
      label: 'آخر 6 شهور',
    },
    {
      regex: /(?:السنه دي|هذه السنه|العام الحالي)/g,
      range: 'this_year',
      label: 'هذه السنة',
    },
    {
      regex: /(?:كل الشهور|طول الوقت|من البدايه|الاجمالي الكلي)/g,
      range: 'all_time',
      label: 'كل الشهور',
    },
    {
      regex: /(?:الشهر ده|هذا الشهر|الشهر الحالي)/g,
      range: 'this_month',
      label: 'هذا الشهر',
    },
  ];

  for (const p of periodPatterns) {
    if (p.regex.test(remainingText)) {
      range = p.range;
      periodLabel = p.label;
      remainingText = remainingText.replace(p.regex, ' ');
      break;
    }
  }

  // Strip question boilerplate to isolate the topic
  let topic = remainingText
    .replace(
      /(?:صرفنا|صرفت|دفعت|اتصرف|كم|كام|اجمالي|مجموع|مصاريف|مصروفات|مصروف|على|علي|في|من|عن|هو|هي|قد ايه)/g,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();

  // Strip leading "ال" from Arabic topic tokens for matching flexibility
  const stripAl = (w: string) => (w.startsWith('ال') && w.length > 3 ? w.slice(2) : w);
  const topicNoAl = topic
    .split(/\s+/)
    .map(stripAl)
    .join(' ')
    .trim();

  const targetMonths = getMonthKeysForRange(range, currentMonthKey);
  const prevMonths =
    range === 'this_month'
      ? new Set([shiftMonthKey(currentMonthKey, -1)])
      : range === 'last_month'
        ? new Set([shiftMonthKey(currentMonthKey, -2)])
        : null;

  const expenseTxs = allTransactions.filter(
    (tx) => tx.type === 'expense' && tx.categoryId !== SAVINGS_CATEGORY_ID,
  );

  let matchedCat: ExpenseCategory | undefined;
  if (topic) {
    // Direct category name match
    matchedCat = categories.find((c) => {
      if (c.id === SAVINGS_CATEGORY_ID) return false;
      const catNorm = normalizeArabicText(c.name);
      const catTokens = catNorm.split(/\s+/).map(stripAl);
      const topicTokens = topicNoAl.split(/\s+/).filter((t) => t.length >= 2);
      return (
        catNorm.includes(topic) ||
        (topicNoAl.length >= 3 && catNorm.includes(topicNoAl)) ||
        topicTokens.some((tt) => catTokens.includes(tt))
      );
    });
  }

  const filterByTopic = (
    txs: Transaction[],
  ): { list: Transaction[]; mode: 'category' | 'keyword' | 'all'; label: string } => {
    if (!topic) {
      return { list: txs, mode: 'all', label: 'كل المصاريف' };
    }
    if (matchedCat) {
      return {
        list: txs.filter(
          (tx) => resolveExpenseCategoryId(tx.categoryId, categoriesMap) === matchedCat!.id,
        ),
        mode: 'category',
        label: matchedCat.name,
      };
    }

    // Try keyword match inside note (handling Arabic singular/plural like فراخ/فرخه)
    const noteMatches = txs.filter((tx) => {
      const noteNorm = normalizeArabicText(tx.note);
      if (noteNorm.includes(topic) || (topicNoAl.length >= 2 && noteNorm.includes(topicNoAl))) {
        return true;
      }
      if (topicNoAl === 'فراخ' && noteNorm.includes('فرخه')) return true;
      if (topicNoAl === 'فرخه' && noteNorm.includes('فراخ')) return true;
      return false;
    });

    if (noteMatches.length > 0) {
      return { list: noteMatches, mode: 'keyword', label: topic };
    }

    // Fallback to classifier prediction if keyword not literally in notes
    const pred = classifier?.predict(topic);
    if (pred) {
      const cat = categoriesMap.get(pred.categoryId);
      return {
        list: txs.filter(
          (tx) => resolveExpenseCategoryId(tx.categoryId, categoriesMap) === pred.categoryId,
        ),
        mode: 'category',
        label: cat?.name ?? topic,
      };
    }

    return { list: [], mode: 'keyword', label: topic };
  };

  const inPeriod = targetMonths
    ? expenseTxs.filter((tx) => targetMonths.has(tx.monthKey))
    : expenseTxs;
  const periodRes = filterByTopic(inPeriod);
  const totalSpent =
    Math.round(periodRes.list.reduce((sum, tx) => sum + tx.amount, 0) * 100) / 100;

  let previousTotal: number | null = null;
  if (prevMonths) {
    const inPrev = expenseTxs.filter((tx) => prevMonths.has(tx.monthKey));
    const prevRes = filterByTopic(inPrev);
    previousTotal =
      Math.round(prevRes.list.reduce((sum, tx) => sum + tx.amount, 0) * 100) / 100;
  }

  return {
    query: rawQuery,
    topicLabel: periodRes.label,
    periodLabel,
    totalSpent,
    count: periodRes.list.length,
    matchedTransactionIds: periodRes.list
      .map((t) => t.id)
      .filter((id): id is number => id !== undefined),
    previousTotal,
    filterMode: periodRes.mode,
  };
}
````

## `src/utils/speech.ts`

````ts
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition as CapacitorSpeechRecognition } from '@capacitor-community/speech-recognition';

export type SpeechEnvironment = 'capacitor' | 'web' | 'unsupported';

interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface BrowserSpeechRecognitionErrorEvent {
  error?: string;
  message?: string;
}

interface BrowserSpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((e: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getWebSpeechConstructor():
  | (new () => BrowserSpeechRecognitionInstance)
  | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function getSpeechEnvironment(): SpeechEnvironment {
  if (Capacitor.isNativePlatform()) return 'capacitor';
  if (getWebSpeechConstructor()) return 'web';
  return 'unsupported';
}

export interface SpeechSessionCallbacks {
  onTranscript: (text: string, isFinal: boolean) => void;
  onError: (message: string, needsOfflineLanguagePackHint: boolean) => void;
  onEnded: () => void;
}

let activeWebRecognition: BrowserSpeechRecognitionInstance | null = null;
let capacitorListenersActive = false;

async function cleanupCapacitorListeners(): Promise<void> {
  if (!capacitorListenersActive) return;
  capacitorListenersActive = false;
  try {
    await CapacitorSpeechRecognition.removeAllListeners();
  } catch {
    // Ignore cleanup errors
  }
}

export async function startArabicSpeechRecognition(
  callbacks: SpeechSessionCallbacks,
): Promise<boolean> {
  const env = getSpeechEnvironment();

  if (env === 'unsupported') {
    callbacks.onError(
      'التعرف الصوتي غير مدعوم في هذا المتصفح — يمكنك استخدام ميكروفون لوحة المفاتيح أو الكتابة مباشرة',
      false,
    );
    return false;
  }

  if (env === 'capacitor') {
    try {
      const perm = await CapacitorSpeechRecognition.checkPermissions();
      if (perm.speechRecognition !== 'granted') {
        const req = await CapacitorSpeechRecognition.requestPermissions();
        if (req.speechRecognition !== 'granted') {
          callbacks.onError(
            'يرجى السماح بصلاحية الميكروفون للتسجيل الصوتي',
            false,
          );
          callbacks.onEnded();
          return false;
        }
      }

      await cleanupCapacitorListeners();

      // Primary path on Android: system RecognizerIntent popup (routes directly to Google Voice UI
      // instead of OEM stub RecognitionService services, and resolves matches cleanly).
      try {
        const res = await CapacitorSpeechRecognition.start({
          language: 'ar-EG',
          maxResults: 3,
          prompt: 'اتكلمي بالمصري... مثال: فرخة بـ 220 وطماطم بـ 55',
          partialResults: false,
          popup: true,
        });

        const finalText = res?.matches?.[0]?.trim();
        if (finalText) {
          callbacks.onTranscript(finalText, true);
        }
        callbacks.onEnded();
        return true;
      } catch (popupErr) {
        const popupMsg =
          popupErr instanceof Error ? popupErr.message : String(popupErr || '');
        const trimmed = popupMsg.trim();
        // Activity.RESULT_CANCELED === 0 -> user closed the voice popup intentionally
        if (trimmed === '0' || trimmed.toLowerCase().includes('cancel')) {
          callbacks.onEnded();
          return false;
        }

        // Fallback to headless RecognitionService (only if popup intent failed to launch)
        const avail = await CapacitorSpeechRecognition.available();
        if (!avail.available) {
          throw popupErr;
        }
        const fallbackRes = await CapacitorSpeechRecognition.start({
          language: 'ar-EG',
          maxResults: 3,
          partialResults: false,
          popup: false,
        });
        const fallbackText = fallbackRes?.matches?.[0]?.trim();
        if (fallbackText) {
          callbacks.onTranscript(fallbackText, true);
        }
        callbacks.onEnded();
        return true;
      }
    } catch (err) {
      await cleanupCapacitorListeners();
      const rawMsg = err instanceof Error ? err.message : String(err || '');
      const lower = rawMsg.toLowerCase();

      if (lower.includes('permission')) {
        callbacks.onError(
          'يرجى تفعيل إذن الميكروفون للتطبيق من إعدادات الهاتف',
          false,
        );
        callbacks.onEnded();
        return false;
      }

      const isOfflineOrLang =
        lower.includes('network') ||
        lower.includes('offline') ||
        lower.includes('language') ||
        lower.includes('server') ||
        lower.includes('no match') ||
        lower.includes('no speech') ||
        lower.includes('not available') ||
        lower.includes('recognizer');

      callbacks.onError(
        lower.includes('no speech') || lower.includes('no match')
          ? 'لم يتم التقاط كلام واضح — اضغطي على الميكروفون وتكلمي بوضوح'
          : isOfflineOrLang
            ? 'تعذر الاتصال بمحرك الصوت — تأكدي من تنزيل «العربية (مصر)» في التعرف على الكلام على الجهاز أو الاتصال بالإنترنت'
            : `تعذر تشغيل التسجيل الصوتي (${rawMsg || 'خطأ غير معروف'}) — يمكنك استخدام ميكروفون الكيبورد`,
        isOfflineOrLang,
      );
      callbacks.onEnded();
      return false;
    }
  }

  // Web Speech API fallback (PWA / Browser)
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    callbacks.onError(
      'ميكروفون المتصفح يعمل فقط على رابط آمن (HTTPS أو localhost) — يمكنك استخدام ميكروفون الكيبورد',
      false,
    );
    callbacks.onEnded();
    return false;
  }

  const Ctor = getWebSpeechConstructor();
  if (!Ctor) {
    callbacks.onEnded();
    return false;
  }

  // Ensure browser mic permission prompt is triggered cleanly before starting Web Speech
  if (navigator.mediaDevices?.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch {
      callbacks.onError(
        'تم رفض إذن الميكروفون في المتصفح — اسمحي للموقع باستخدام الميكروفون من إعدادات المتصفح',
        false,
      );
      callbacks.onEnded();
      return false;
    }
  }

  try {
    activeWebRecognition?.stop();
  } catch {
    // Ignore
  }

  const rec = new Ctor();
  rec.lang = 'ar-EG';
  rec.continuous = false;
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  let receivedResult = false;

  rec.onresult = (event) => {
    let combined = '';
    for (let i = 0; i < event.results.length; i++) {
      const item = event.results[i];
      combined += `${item[0]?.transcript ?? ''} `;
    }
    const clean = combined.trim();
    if (clean) {
      receivedResult = true;
      callbacks.onTranscript(clean, true);
    }
  };

  rec.onerror = (event) => {
    const code = (event.error || '').toLowerCase();
    if (code === 'aborted' && receivedResult) return;

    const isNetwork =
      code === 'network' ||
      code === 'language-not-supported' ||
      code === 'service-not-allowed';

    const msg =
      code === 'not-allowed'
        ? 'يرجى السماح بصلاحية الميكروفون في المتصفح (من أيقونة القفل بجانب الرابط)'
        : code === 'audio-capture'
          ? 'تعذر الوصول للميكروفون — تأكدي أن لا يوجد تطبيق آخر يستخدمه'
          : code === 'no-speech'
            ? 'لم يتم سماع صوت — اضغطي وتكلمي مباشرة بعد ظهور المؤشر'
            : isNetwork
              ? 'التعرف الصوتي في المتصفح يتطلب اتصالاً بالإنترنت (أو استخدمي ميكروفون لوحة المفاتيح أو نسخة الـ APK الأوفلاين)'
              : `تعذر التعرف الصوتي في المتصفح (${code || 'error'}) — يمكنك استخدام ميكروفون الكيبورد`;
    callbacks.onError(msg, isNetwork);
  };

  rec.onend = () => {
    activeWebRecognition = null;
    callbacks.onEnded();
  };

  activeWebRecognition = rec;
  try {
    rec.start();
    return true;
  } catch (err) {
    activeWebRecognition = null;
    const msg = err instanceof Error ? err.message : '';
    callbacks.onError(
      `تعذر تشغيل الميكروفون في المتصفح${msg ? ` (${msg})` : ''} — يمكنك استخدام ميكروفون الكيبورد`,
      false,
    );
    callbacks.onEnded();
    return false;
  }
}

export async function stopArabicSpeechRecognition(): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await CapacitorSpeechRecognition.stop();
    } catch {
      // Ignore
    }
    await cleanupCapacitorListeners();
    return;
  }
  if (activeWebRecognition) {
    try {
      activeWebRecognition.stop();
    } catch {
      // Ignore
    }
    activeWebRecognition = null;
  }
}
````

## `src/utils/geminiReceipt.ts`

````ts
import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';

const GEMINI_KEY_STORAGE = 'masrouf_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'masrouf_gemini_model';
export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export const GEMINI_MODEL_OPTIONS = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (الافتراضي الأحدث)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (خفيف وسريع)' },
] as const;

const ALLOWED_GEMINI_MODELS = new Set<string>(
  GEMINI_MODEL_OPTIONS.map((m) => m.id),
);

const REQUEST_TIMEOUT_MS = 25000;
const MAX_NOTE_LENGTH = 120;

export function getGeminiApiKey(): string {
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) ?? '').trim();
  } catch {
    return '';
  }
}

export function setGeminiApiKey(rawKey: string): void {
  try {
    const clean = rawKey.trim();
    if (!clean) {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    } else {
      localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getGeminiModel(): string {
  try {
    const stored = (localStorage.getItem(GEMINI_MODEL_STORAGE) ?? '').trim();
    return ALLOWED_GEMINI_MODELS.has(stored) ? stored : DEFAULT_GEMINI_MODEL;
  } catch {
    return DEFAULT_GEMINI_MODEL;
  }
}

export function setGeminiModel(modelId: string): void {
  try {
    const clean = modelId.trim();
    if (ALLOWED_GEMINI_MODELS.has(clean)) {
      localStorage.setItem(GEMINI_MODEL_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors
  }
}

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey().length > 0;
}

export async function testGeminiApiKey(
  rawKey: string,
  modelId = getGeminiModel(),
): Promise<{ ok: boolean; message: string }> {
  const apiKey = rawKey.trim();
  if (!apiKey) {
    return { ok: false, message: 'اكتبي مفتاح Gemini API أولاً' };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}`,
      {
        method: 'GET',
        headers: { 'x-goog-api-key': apiKey },
        signal: controller.signal,
      },
    );
    if (res.ok) {
      return { ok: true, message: `المفتاح صالح ومتصل بـ ${modelId} ✓` };
    }
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      return { ok: false, message: 'المفتاح غير صالح أو مرفوض' };
    }
    if (res.status === 404) {
      return {
        ok: false,
        message: `النموذج ${modelId} غير متاح لهذا المفتاح — جربي اختيار نموذج آخر`,
      };
    }
    return { ok: false, message: `تعذر التحقق (${res.status})` };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, message: 'انتهت مهلة التحقق من المفتاح' };
    }
    return { ok: false, message: 'تعذر الاتصال بالإنترنت للتحقق من المفتاح' };
  } finally {
    clearTimeout(timeout);
  }
}

async function blobToBase64(blob: Blob): Promise<string> {
  if (typeof FileReader !== 'undefined') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذر قراءة صورة الفاتورة'));
      reader.onload = () => {
        const res = String(reader.result || '');
        const comma = res.indexOf(',');
        resolve(comma >= 0 ? res.slice(comma + 1) : res);
      };
      reader.readAsDataURL(blob);
    });
  }
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export interface ExtractedReceiptData {
  amount: number | null;
  note: string;
  categoryId: string | null;
}

export async function extractReceiptWithGemini(params: {
  blob: Blob;
  categories: ExpenseCategory[];
  currencySymbol: string;
  signal?: AbortSignal;
}): Promise<ExtractedReceiptData> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('لم يتم إضافة مفتاح Gemini API في الإعدادات');
  }
  if (params.blob.size > 4 * 1024 * 1024) {
    throw new Error('حجم صورة الفاتورة كبير جداً للإرسال');
  }

  const validCategories = params.categories.filter(
    (c) => c.id !== SAVINGS_CATEGORY_ID,
  );
  const categoriesListText = validCategories
    .map((c) => `- "${c.id}": ${c.name} (${c.subtitle})`)
    .join('\n');

  const base64Data = await blobToBase64(params.blob);
  const mimeType = params.blob.type || 'image/jpeg';

  const prompt = [
    'أنت مساعد لاستخراج بيانات فواتير المصروفات المنزلية.',
    `اقرأ صورة الفاتورة واستخرج الإجمالي النهائي المدفوع (بـ ${params.currencySymbol} أو عملة الفاتورة)، واسم المكان أو وصف مختصر جداً بالعربية المصرية (3 إلى 6 كلمات)، وأقرب categoryId من القائمة التالية:`,
    categoriesListText,
    'أرجع JSON فقط بهذا الشكل الدقيق: {"amount": number, "note": string, "categoryId": string}',
  ].join('\n\n');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const abortFromCaller = () => controller.abort();
  params.signal?.addEventListener('abort', abortFromCaller, { once: true });

  const modelId = getGeminiModel();
  let response: Response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.1,
          },
        }),
      },
    );
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('انتهت مهلة الاتصال بخدمة قراءة الفواتير — حاولي مرة أخرى');
    }
    throw new Error('تعذر الاتصال بالإنترنت لقراءة الفاتورة');
  } finally {
    clearTimeout(timeoutId);
    params.signal?.removeEventListener('abort', abortFromCaller);
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      throw new Error('مفتاح Gemini API غير صالح أو مرفوض — تأكدي منه في الإعدادات');
    }
    if (response.status === 404) {
      throw new Error(`نموذج ${modelId} غير متاح — يمكنك تغييره من الإعدادات`);
    }
    if (response.status === 429) {
      throw new Error('تم تجاوز حد الاستخدام المجاني مؤقتاً — حاولي بعد قليل');
    }
    throw new Error(`فشل الاتصال بخدمة قراءة الفواتير (${response.status})`);
  }

  const payload = (await response.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  if (!rawText) {
    throw new Error('لم يتمكن النموذج من قراءة الفاتورة');
  }

  let parsed: { amount?: unknown; note?: unknown; categoryId?: unknown };
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/```$/i, '')
      .trim();
    parsed = JSON.parse(cleaned) as typeof parsed;
  } catch {
    throw new Error('تعذر تحليل استجابة الفاتورة');
  }

  const amtNum = Math.round(Number(parsed.amount) * 100) / 100;
  const amount = Number.isFinite(amtNum) && amtNum > 0 ? amtNum : null;
  const note =
    typeof parsed.note === 'string'
      ? parsed.note.trim().slice(0, MAX_NOTE_LENGTH)
      : '';
  const rawCat = typeof parsed.categoryId === 'string' ? parsed.categoryId.trim() : '';
  const categoryId = validCategories.some((c) => c.id === rawCat) ? rawCat : null;

  return { amount, note, categoryId };
}
````

## `src/utils/shareFile.ts`

````ts
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة الملف للمشاركة'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.readAsDataURL(blob);
  });
}

function isCancelError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  if (err.name === 'AbortError') return true;
  const msg = err.message.toLowerCase();
  return msg.includes('cancel') || msg.includes('abort');
}

export async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export async function shareTextContent(
  title: string,
  text: string,
): Promise<'shared' | 'copied' | 'cancelled'> {
  if (Capacitor.isNativePlatform()) {
    try {
      await Share.share({
        title,
        text,
        dialogTitle: title,
      });
      return 'shared';
    } catch (err) {
      if (isCancelError(err)) {
        return 'cancelled';
      }
      // Fall back to clipboard if native share sheet unavailable
    }
  }

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text });
      return 'shared';
    } catch (err) {
      if (isCancelError(err)) {
        return 'cancelled';
      }
    }
  }

  await copyTextToClipboard(text);
  return 'copied';
}

export async function shareOrDownloadFile(
  blob: Blob,
  fileName: string,
  title: string,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (Capacitor.isNativePlatform()) {
    try {
      const base64Data = await blobToBase64(blob);
      const written = await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: Directory.Cache,
      });
      await Share.share({
        title,
        url: written.uri,
        dialogTitle: title,
      });
      return 'shared';
    } catch (err) {
      if (isCancelError(err)) {
        return 'cancelled';
      }
      throw err;
    }
  }

  const file = new File([blob], fileName, { type: blob.type });
  const nav = navigator as Navigator & {
    canShare?: (data?: ShareData) => boolean;
  };

  if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({
        title,
        files: [file],
      });
      return 'shared';
    } catch (err) {
      if (isCancelError(err)) {
        return 'cancelled';
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return 'downloaded';
}
````

## `src/utils/exportTypes.ts`

````ts
import type { ExpenseCategory } from '../constants/categories';
import type { Transaction } from '../db/database';
import type { CategorySummaryRow } from './format';

export interface MonthlyExportData {
  monthKey: string;
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  remaining: number;
  monthSavingsAdded?: number;
  monthSavingsWithdrawn?: number;
  savingsBalance: number;
  currencySymbol: string;
  breakdown: CategorySummaryRow[];
  transactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
}
````

## `src/utils/exportPdf.ts`

````ts
import {
  MISC_CATEGORY,
  SAVINGS_WITHDRAW_METHOD,
} from '../constants/categories';
import { getCurrencyByCode } from '../constants/currencies';
import type { MonthlyExportData } from './exportTypes';
import {
  formatDateHeaderArabic,
  formatEGP,
  formatMonthArabic,
  formatNumber,
  formatTimeArabic,
  toLocalDateKey,
} from './format';
import { shareOrDownloadFile } from './shareFile';

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpegPages(
  pages: { jpegBytes: Uint8Array; widthPx: number; heightPx: number }[],
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let byteOffset = 0;
  const offsets: number[] = [];

  const pushBytes = (arr: Uint8Array) => {
    chunks.push(arr);
    byteOffset += arr.length;
  };
  const pushText = (str: string) => {
    pushBytes(encoder.encode(str));
  };

  pushText('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const pageCount = pages.length;
  const pageObjIds: number[] = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(3 + i * 3);
  }

  offsets[1] = byteOffset;
  pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = byteOffset;
  pushText(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`,
  );

  const a4W = 595.28;
  const a4H = 841.89;

  for (let i = 0; i < pageCount; i++) {
    const pageId = 3 + i * 3;
    const contentId = 4 + i * 3;
    const imgId = 5 + i * 3;
    const { jpegBytes, widthPx, heightPx } = pages[i];

    const contentStream = `q\n${a4W.toFixed(2)} 0 0 ${a4H.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;

    offsets[pageId] = byteOffset;
    pushText(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${a4W} ${a4H}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );

    offsets[contentId] = byteOffset;
    pushText(
      `${contentId} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`,
    );

    offsets[imgId] = byteOffset;
    pushText(
      `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${widthPx} /Height ${heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
    );
    pushBytes(jpegBytes);
    pushText('\nendstream\nendobj\n');
  }

  const totalObjs = 2 + pageCount * 3;
  const xrefOffset = byteOffset;
  pushText(`xref\n0 ${totalObjs + 1}\n`);
  pushText('0000000000 65535 f \n');
  for (let id = 1; id <= totalObjs; id++) {
    pushText(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
  }
  pushText(
    `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`,
  );

  const merged = new Uint8Array(byteOffset);
  let pos = 0;
  for (const chunk of chunks) {
    merged.set(chunk, pos);
    pos += chunk.length;
  }
  return new Blob([merged], { type: 'application/pdf' });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function truncateNote(raw: string, maxChars = 32): string {
  const clean = raw.trim();
  if (!clean) return '—';
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, maxChars - 1)}…`;
}

export async function exportMonthToPdf(
  data: MonthlyExportData,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const W = 1240;
  const H = 1754;
  const MARGIN = 64;
  const CONTENT_W = W - MARGIN * 2;
  const FONT = '"Cairo", system-ui, -apple-system, sans-serif';
  const monthTitle = formatMonthArabic(data.monthKey);

  const createPageCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.direction = 'rtl';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    return { canvas, ctx };
  };

  const pages: HTMLCanvasElement[] = [];
  let { canvas, ctx } = createPageCanvas();
  pages.push(canvas);

  const finalizePage = (pageIndex: number) => {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 20px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      `مصروف البيت • ${monthTitle} • صفحة ${pageIndex}`,
      W / 2,
      H - 34,
    );
    ctx.restore();
  };

  const ensureSpace = (neededHeight: number, currentY: number): number => {
    if (currentY + neededHeight <= H - 80) return currentY;
    finalizePage(pages.length);
    const next = createPageCanvas();
    canvas = next.canvas;
    ctx = next.ctx;
    pages.push(canvas);

    ctx.fillStyle = '#0F766E';
    ctx.font = `700 24px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(`تقرير مصروف البيت — ${monthTitle} (تابع)`, W - MARGIN, 64);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(MARGIN, 84);
    ctx.lineTo(W - MARGIN, 84);
    ctx.stroke();
    return 118;
  };

  drawRoundedRect(ctx, MARGIN, 48, CONTENT_W, 132, 24);
  ctx.fillStyle = '#0F766E';
  ctx.fill();

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 40px ${FONT}`;
  ctx.fillText(`تقرير مصروف البيت — ${monthTitle}`, W - MARGIN - 36, 108);

  ctx.fillStyle = '#CCFBF1';
  ctx.font = `500 22px ${FONT}`;
  ctx.fillText(
    `تاريخ الاستخراج: ${formatDateHeaderArabic(toLocalDateKey(new Date().toISOString()))} • ${formatTimeArabic(new Date().toISOString())}`,
    W - MARGIN - 36,
    150,
  );

  let y = 210;

  const sym = data.currencySymbol || 'ج.م';
  const cardGap = 20;
  const cardW = (CONTENT_W - cardGap * 2) / 3;
  const cards = [
    {
      label: 'المتبقي حالياً',
      value: formatEGP(data.remaining, sym),
      bg: data.remaining >= 0 ? '#F0FDFA' : '#FFF1F2',
      border: data.remaining >= 0 ? '#99F6E4' : '#FECDD3',
      color: data.remaining >= 0 ? '#0F766E' : '#BE123C',
    },
    {
      label: 'إجمالي اللي اتصرف',
      value: formatEGP(data.totalSpent, sym),
      bg: '#FFF1F2',
      border: '#FECDD3',
      color: '#BE123C',
    },
    {
      label:
        data.carryOverEnabled && data.carriedOver !== 0
          ? `المستلم (+ مرحل ${formatNumber(data.carriedOver)})`
          : 'إجمالي المستلم',
      value: formatEGP(data.monthIncome, sym),
      bg: '#ECFDF5',
      border: '#A7F3D0',
      color: '#047857',
    },
  ];

  cards.forEach((card, idx) => {
    const cx = MARGIN + idx * (cardW + cardGap);
    drawRoundedRect(ctx, cx, y, cardW, 122, 20);
    ctx.fillStyle = card.bg;
    ctx.fill();
    ctx.strokeStyle = card.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#475569';
    ctx.font = `600 20px ${FONT}`;
    ctx.fillText(card.label, cx + cardW - 24, y + 46);

    ctx.fillStyle = card.color;
    ctx.font = `800 30px ${FONT}`;
    ctx.fillText(card.value, cx + cardW - 24, y + 92);
  });

  y += 142;

  if (
    data.savingsBalance > 0 ||
    (data.monthSavingsAdded ?? 0) > 0 ||
    (data.monthSavingsWithdrawn ?? 0) > 0
  ) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 56, 14);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1E40AF';
    ctx.font = `700 21px ${FONT}`;
    const savingsDetails: string[] = [];
    if ((data.monthSavingsAdded ?? 0) > 0) {
      savingsDetails.push(`حجز الشهر: ${formatEGP(data.monthSavingsAdded!, sym)}`);
    }
    if ((data.monthSavingsWithdrawn ?? 0) > 0) {
      savingsDetails.push(`سحب الشهر: ${formatEGP(data.monthSavingsWithdrawn!, sym)}`);
    }
    const labelText =
      savingsDetails.length > 0
        ? `رصيد التحويش المتراكم (${savingsDetails.join(' • ')}):`
        : 'رصيد التحويش والادخار المتراكم:';
    ctx.fillText(labelText, W - MARGIN - 24, y + 36);

    ctx.textAlign = 'left';
    ctx.font = `800 24px ${FONT}`;
    ctx.fillText(formatEGP(data.savingsBalance, sym), MARGIN + 24, y + 36);
    y += 76;
  } else {
    y += 18;
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 28px ${FONT}`;
  ctx.fillText('توزيع المصاريف حسب البند', W - MARGIN, y);
  y += 22;

  if (data.breakdown.length === 0) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 72, 16);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد مصروفات مسجلة في هذا الشهر', W / 2, y + 44);
    y += 100;
  } else {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 50, 12);
    ctx.fillStyle = '#F1F5F9';
    ctx.fill();

    ctx.fillStyle = '#334155';
    ctx.font = `700 20px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText('البند', W - MARGIN - 24, y + 32);
    ctx.textAlign = 'center';
    ctx.fillText('العمليات', MARGIN + 340, y + 32);
    ctx.fillText('النسبة', MARGIN + 200, y + 32);
    ctx.textAlign = 'left';
    ctx.fillText('الإجمالي', MARGIN + 24, y + 32);
    y += 58;

    for (const row of data.breakdown) {
      y = ensureSpace(56, y);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(MARGIN, y, CONTENT_W, 50);

      ctx.beginPath();
      ctx.arc(W - MARGIN - 24, y + 25, 8, 0, Math.PI * 2);
      ctx.fillStyle = row.category.color;
      ctx.fill();

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 21px ${FONT}`;
      ctx.fillText(row.category.name, W - MARGIN - 46, y + 32);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = `600 20px ${FONT}`;
      ctx.fillText(String(row.count), MARGIN + 340, y + 32);

      ctx.fillStyle = row.category.textColor;
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText(`${row.percentage.toFixed(1)}%`, MARGIN + 200, y + 32);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = `800 21px ${FONT}`;
      ctx.fillText(formatEGP(row.total, sym), MARGIN + 24, y + 32);

      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN, y + 50);
      ctx.lineTo(W - MARGIN, y + 50);
      ctx.stroke();
      y += 52;
    }
    y += 28;
  }

  y = ensureSpace(130, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 28px ${FONT}`;
  ctx.fillText(`سجل العمليات (${data.transactions.length})`, W - MARGIN, y);
  y += 22;

  const sortedTxs = [...data.transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  if (sortedTxs.length === 0) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 72, 16);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد عمليات مسجلة في هذا الشهر', W / 2, y + 44);
  } else {
    const drawLedgerHeader = (topY: number) => {
      drawRoundedRect(ctx, MARGIN, topY, CONTENT_W, 48, 12);
      ctx.fillStyle = '#F1F5F9';
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = `700 19px ${FONT}`;
      ctx.textAlign = 'right';
      ctx.fillText('البند / البيان', W - MARGIN - 20, topY + 31);
      ctx.fillText('الملاحظة', W - MARGIN - 360, topY + 31);
      ctx.textAlign = 'center';
      ctx.fillText('التاريخ والوقت', MARGIN + 280, topY + 31);
      ctx.textAlign = 'left';
      ctx.fillText('المبلغ', MARGIN + 20, topY + 31);
    };

    drawLedgerHeader(y);
    y += 54;

    for (const tx of sortedTxs) {
      const beforeY = y;
      y = ensureSpace(56, y);
      if (y < beforeY) {
        drawLedgerHeader(y);
        y += 54;
      }

      const isIncome = tx.type === 'income';
      const title = isIncome
        ? tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
          ? 'سحب من التحويش'
          : `استلام (${tx.paymentMethod || 'كاش'})`
        : (data.categoriesMap.get(tx.categoryId || MISC_CATEGORY.id)?.name ??
          MISC_CATEGORY.name);
      const dateTime = `${toLocalDateKey(tx.timestamp)} • ${formatTimeArabic(tx.timestamp)}`;
      const fxTag =
        tx.foreignAmount && tx.foreignCurrency
          ? `[${formatNumber(tx.foreignAmount)} ${getCurrencyByCode(tx.foreignCurrency).symbol} × ${tx.exchangeRate}]`
          : '';
      const noteText = truncateNote(
        [tx.note || '', fxTag].filter(Boolean).join(' '),
        38,
      );

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText(title, W - MARGIN - 20, y + 32);

      ctx.fillStyle = '#64748B';
      ctx.font = `500 19px ${FONT}`;
      ctx.fillText(noteText, W - MARGIN - 360, y + 32);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = `500 18px ${FONT}`;
      ctx.fillText(dateTime, MARGIN + 280, y + 32);

      ctx.textAlign = 'left';
      ctx.fillStyle = isIncome ? '#059669' : '#E11D48';
      ctx.font = `800 20px ${FONT}`;
      ctx.fillText(
        `${isIncome ? '+' : '-'} ${formatEGP(tx.amount, sym)}`,
        MARGIN + 20,
        y + 32,
      );

      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN, y + 50);
      ctx.lineTo(W - MARGIN, y + 50);
      ctx.stroke();
      y += 52;
    }
  }

  finalizePage(pages.length);

  const jpegPages = pages.map((pageCanvas) => {
    const dataUrl = pageCanvas.toDataURL('image/jpeg', 0.92);
    const base64 = dataUrl.split(',')[1] ?? '';
    return {
      jpegBytes: base64ToBytes(base64),
      widthPx: pageCanvas.width,
      heightPx: pageCanvas.height,
    };
  });

  const pdfBlob = buildPdfFromJpegPages(jpegPages);
  return shareOrDownloadFile(
    pdfBlob,
    `masrouf-el-beit-${data.monthKey}.pdf`,
    `تقرير مصروف البيت PDF - ${monthTitle}`,
  );
}
````

## `src/utils/exportXlsx.ts`

````ts
import * as XLSX from 'xlsx';
import {
  MISC_CATEGORY,
  SAVINGS_WITHDRAW_METHOD,
} from '../constants/categories';
import { getCurrencyByCode } from '../constants/currencies';
import type { MonthlyExportData } from './exportTypes';
import {
  formatMonthArabic,
  formatNumber,
  formatTimeArabic,
  toLocalDateKey,
} from './format';
import { shareOrDownloadFile } from './shareFile';

export async function exportMonthToXlsx(
  data: MonthlyExportData,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const monthTitle = formatMonthArabic(data.monthKey);
  const wb = XLSX.utils.book_new();
  wb.Workbook = { Views: [{ RTL: true }] };

  const sym = data.currencySymbol || 'ج.م';
  const summaryRows: (string | number)[][] = [
    ['تقرير مصروف البيت', monthTitle],
    [],
    ['البند', `القيمة (${sym})`],
    ['إجمالي المصروف المستلم', Math.round(data.monthIncome * 100) / 100],
  ];

  if (data.carryOverEnabled && data.carriedOver !== 0) {
    summaryRows.push([
      'مرحل من الشهر السابق',
      Math.round(data.carriedOver * 100) / 100,
    ]);
  }

  if (data.monthSavingsWithdrawn && data.monthSavingsWithdrawn > 0) {
    summaryRows.push([
      'مسحوب من التحويش',
      Math.round(data.monthSavingsWithdrawn * 100) / 100,
    ]);
  }

  summaryRows.push([
    'إجمالي اللي اتصرف فعلياً',
    Math.round(data.totalSpent * 100) / 100,
  ]);

  if (data.monthSavingsAdded && data.monthSavingsAdded > 0) {
    summaryRows.push([
      'محجوز للتحويش هذا الشهر',
      Math.round(data.monthSavingsAdded * 100) / 100,
    ]);
  }

  summaryRows.push(
    ['المتبقي حالياً', Math.round(data.remaining * 100) / 100],
    ['رصيد التحويش المتراكم', Math.round(data.savingsBalance * 100) / 100],
    [],
    ['تفاصيل المصاريف حسب البند', `المبلغ (${sym})`, 'النسبة (%)', 'عدد العمليات'],
  );

  for (const row of data.breakdown) {
    summaryRows.push([
      row.category.name,
      Math.round(row.total * 100) / 100,
      `${row.percentage.toFixed(1)}%`,
      row.count,
    ]);
  }

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!views'] = [{ RTL: true }];
  wsSummary['!cols'] = [{ wch: 28 }, { wch: 18 }, { wch: 14 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'ملخص الشهر');

  const sortedTxs = [...data.transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  const ledgerRows: (string | number)[][] = [
    ['التاريخ', 'الوقت', 'النوع', 'البند / طريقة الاستلام', `المبلغ (${sym})`, 'ملاحظة'],
  ];

  for (const tx of sortedTxs) {
    const dateStr = toLocalDateKey(tx.timestamp);
    const timeStr = formatTimeArabic(tx.timestamp);
    const typeLabel =
      tx.type === 'income'
        ? tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
          ? 'سحب تحويش'
          : 'مستلم'
        : 'مصروف';
    const catOrMethod =
      tx.type === 'income'
        ? tx.paymentMethod || 'كاش'
        : (data.categoriesMap.get(tx.categoryId || MISC_CATEGORY.id)?.name ??
          MISC_CATEGORY.name);

    const fxTag =
      tx.foreignAmount && tx.foreignCurrency
        ? `[${formatNumber(tx.foreignAmount)} ${getCurrencyByCode(tx.foreignCurrency).symbol} × ${tx.exchangeRate}]`
        : '';
    const fullNote = [tx.note || '', fxTag].filter(Boolean).join(' ');

    ledgerRows.push([
      dateStr,
      timeStr,
      typeLabel,
      catOrMethod,
      Math.round(tx.amount * 100) / 100,
      fullNote,
    ]);
  }

  const wsLedger = XLSX.utils.aoa_to_sheet(ledgerRows);
  wsLedger['!views'] = [{ RTL: true }];
  wsLedger['!cols'] = [
    { wch: 14 },
    { wch: 12 },
    { wch: 10 },
    { wch: 26 },
    { wch: 15 },
    { wch: 32 },
  ];
  XLSX.utils.book_append_sheet(wb, wsLedger, 'سجل العمليات');

  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  return shareOrDownloadFile(
    blob,
    `masrouf-el-beit-${data.monthKey}.xlsx`,
    `تقرير مصروف البيت - ${monthTitle}`,
  );
}
````

## `src/utils/imageCompress.ts`

````ts
export async function compressReceiptImage(
  file: File,
  maxDimension = 1024,
  quality = 0.72,
): Promise<Blob> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('تعذر قراءة الصورة المختارة'));
      el.src = objectUrl;
    });

    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) {
      throw new Error('أبعاد الصورة غير صالحة');
    }

    const scale = Math.min(1, maxDimension / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return file;
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((result) => resolve(result), 'image/jpeg', quality),
    );
    return blob ?? file;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
````

## `src/utils/notifications.ts`

````ts
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const DAILY_REMINDER_ID = 9001;

export function isNativeCapacitorApp(): boolean {
  return Capacitor.isNativePlatform();
}

export async function syncDailyReminderNotification(
  enabled: boolean,
  hour = 21,
): Promise<{ status: 'scheduled' | 'cancelled' | 'web-only' | 'denied' }> {
  if (!Capacitor.isNativePlatform()) {
    return { status: 'web-only' };
  }

  const safeHour = Number.isInteger(hour) && hour >= 0 && hour <= 23 ? hour : 21;

  try {
    if (!enabled) {
      await LocalNotifications.cancel({
        notifications: [{ id: DAILY_REMINDER_ID }],
      });
      return { status: 'cancelled' };
    }

    const perm = await LocalNotifications.checkPermissions();
    let displayPerm = perm.display;
    if (displayPerm !== 'granted') {
      const requested = await LocalNotifications.requestPermissions();
      displayPerm = requested.display;
    }
    if (displayPerm !== 'granted') {
      return { status: 'denied' };
    }

    await LocalNotifications.cancel({
      notifications: [{ id: DAILY_REMINDER_ID }],
    });

    await LocalNotifications.schedule({
      notifications: [
        {
          id: DAILY_REMINDER_ID,
          title: 'مصروف البيت',
          body: 'هل سجّلتي مصاريف النهارده؟ دقيقتين وتطمني على الميزانية 💚',
          schedule: {
            on: {
              hour: safeHour,
              minute: 0,
            },
            repeats: true,
            allowWhileIdle: true,
          },
        },
      ],
    });

    return { status: 'scheduled' };
  } catch {
    return { status: 'web-only' };
  }
}
````

## `src/utils/__tests__/appLogic.test.ts`

````ts
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CATEGORIES,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../../constants/categories';
import type { Transaction } from '../../db/database';
import {
  evaluateAmountExpression,
  normalizeArabicText,
  normalizeNumericInput,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../format';
import {
  computeMonthSummary,
  computePrevMonthSpentForPeriod,
  computeSavingsBalanceAt,
  computeSavingsStats,
  resolveExpenseCategoryId,
} from '../summary';

describe('normalizeNumericInput & evaluateAmountExpression', () => {
  it('converts Arabic and Persian numerals and decimals', () => {
    expect(normalizeNumericInput('١٢٥٫٥٠')).toBe('125.50');
    expect(normalizeNumericInput('۳۵+۴۰٫۲۵', true)).toBe('35+40.25');
    expect(normalizeNumericInput('35++40abc', true)).toBe('35+40');
  });

  it('evaluates valid market sum expressions without eval', () => {
    expect(evaluateAmountExpression('35+40+25')).toBe(100);
    expect(evaluateAmountExpression('٢٥+٤٠.٥')).toBe(65.5);
    expect(evaluateAmountExpression('185.25')).toBe(185.25);
  });

  it('distinguishes English thousands commas from decimal commas', () => {
    expect(normalizeNumericInput('1,000')).toBe('1000');
    expect(normalizeNumericInput('1,250,000')).toBe('1250000');
    expect(normalizeNumericInput('1,250.50')).toBe('1250.50');
    expect(normalizeNumericInput('12,5')).toBe('12.5');
    expect(normalizeNumericInput('0,500')).toBe('0.500');
    expect(evaluateAmountExpression('1,000+2,500+35,5')).toBe(3535.5);
  });

  it('preserves commas properly during live typing of 1,000 and 12,5 decimals', () => {
    const simulateTyping = (input: string, fn: (raw: string) => string): string => {
      let current = '';
      for (const ch of input) current = fn(current + ch);
      return current;
    };

    const typedThousand = simulateTyping('1,000', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedThousand)).toBe(1000);
    expect(parseNumericInput(typedThousand)).toBe(1000);

    const typedDecimal = simulateTyping('12,5', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedDecimal)).toBe(12.5);
    expect(parseNumericInput(typedDecimal)).toBe(12.5);

    const typedMixedExpr = simulateTyping('1,000+25,5', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedMixedExpr)).toBe(1025.5);
  });

  it('returns NaN for incomplete, zero, or invalid expressions', () => {
    expect(Number.isNaN(evaluateAmountExpression(''))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('10+'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('+10'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('0'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('0+50'))).toBe(true);
  });
});

describe('computeMonthSummary (savings separation & MISC fallback)', () => {
  const categoriesMap = new Map<string, ExpenseCategory>(
    DEFAULT_CATEGORIES.map((c) => [c.id, c]),
  );

  it('excludes savings deposits from spending analytics and withdrawals from income', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'income',
        amount: 5000,
        paymentMethod: 'كاش (نقدي)',
        note: 'مصروف الشهر',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'income',
        amount: 500,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب من التحويش',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش الشهر',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 4,
        type: 'expense',
        amount: 600,
        categoryId: 'veg_fruit',
        note: 'خضار',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 5,
        type: 'expense',
        amount: 400,
        categoryId: 'deleted_custom_cat',
        note: 'بند محذوف',
        timestamp: '2026-12-05T12:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const summary = computeMonthSummary({
      monthKey: '2026-12',
      monthTransactions: txs,
      carryOverEnabled: true,
      priorBalance: 200,
      categoriesMap,
      todayKey: '2026-12-05',
    });

    expect(summary.monthIncome).toBe(5000);
    expect(summary.monthSavingsWithdrawn).toBe(500);
    expect(summary.monthSavingsAdded).toBe(1000);
    expect(summary.totalSpent).toBe(1000);
    expect(summary.todaySpent).toBe(1000);
    // (5000 + 200 + 500) - (1000 + 1000) = 3700
    expect(summary.remaining).toBe(3700);

    // Breakdown excludes savings and maps unknown category to MISC_CATEGORY
    expect(summary.breakdown).toHaveLength(2);
    expect(summary.breakdown.some((r) => r.category.id === SAVINGS_CATEGORY_ID)).toBe(false);
    expect(summary.breakdown[0].category.id).toBe('veg_fruit');
    expect(summary.breakdown[0].percentage).toBeCloseTo(60, 5);
    expect(summary.breakdown[1].category.id).toBe(MISC_CATEGORY.id);
    expect(summary.breakdown[1].percentage).toBeCloseTo(40, 5);
  });

  it('computes same-period previous month spending excluding savings', () => {
    const prevTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: 'veg_fruit',
        note: 'يوم 2',
        timestamp: '2026-11-02T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش يوم 3',
        timestamp: '2026-11-03T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 500,
        categoryId: 'groceries',
        note: 'يوم 20',
        timestamp: '2026-11-20T12:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    expect(computePrevMonthSpentForPeriod(prevTxs, 5)).toBe(300);
    expect(computePrevMonthSpentForPeriod(prevTxs)).toBe(800);
  });

  it('normalizes Arabic letters (alef, taa marbuta, yaa, tashkeel)', () => {
    expect(normalizeArabicText('أَخْبَارٌ وإِنْتَرْنِت')).toBe('اخبار وانترنت');
    expect(normalizeArabicText('فاتورة كهرباء')).toBe('فاتوره كهرباء');
    expect(normalizeArabicText('شاي وقهوة وملبّس')).toBe('شاي وقهوه وملبس');
    expect(normalizeArabicText('مستشفى ومشتريات')).toBe('مستشفي ومشتريات');
  });

  it('computes savings balance accurately at a historical timestamp', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 400,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'حجز 1',
        timestamp: '2026-11-05T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'income',
        amount: 150,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب 1',
        timestamp: '2026-11-10T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'حجز ديسمبر',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Before Dec 1 deposit, balance on Nov 15 is 400 - 150 = 250
    expect(computeSavingsBalanceAt(txs, '2026-11-15T10:00:00.000Z')).toBe(250);
    // Editing withdrawal id=2 excludes its 150 -> available at Nov 10 is 400
    expect(computeSavingsBalanceAt(txs, '2026-11-10T10:00:00.000Z', 2)).toBe(400);
    // After Dec 1 deposit -> 1250
    expect(computeSavingsBalanceAt(txs, '2026-12-05T10:00:00.000Z')).toBe(1250);
  });

  it('resolves deleted custom categories to MISC_CATEGORY and exposes negative savings deficit', () => {
    expect(resolveExpenseCategoryId('deleted_custom_cat', categoriesMap)).toBe(
      MISC_CATEGORY.id,
    );
    expect(resolveExpenseCategoryId('veg_fruit', categoriesMap)).toBe('veg_fruit');
    expect(resolveExpenseCategoryId(SAVINGS_CATEGORY_ID, categoriesMap)).toBe(
      SAVINGS_CATEGORY_ID,
    );

    const deficitTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'إيداع مخفّض لاحقاً',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'income',
        amount: 500,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب سابق',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    expect(computeSavingsStats(deficitTxs, '2026-12')).toEqual({
      balance: -200,
      monthAdded: 300,
      monthWithdrawn: 500,
    });
  });
});
````

## `src/utils/__tests__/smartFeatures.test.ts`

````ts
import { describe, expect, it } from 'vitest';
import {
  SAVINGS_WITHDRAW_METHOD,
  DEFAULT_CATEGORIES,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
} from '../../constants/categories';
import type { RecurringBill, Transaction } from '../../db/database';
import { buildExpenseClassifier } from '../classifier';
import {
  normalizeEgyptianSpokenText,
  parseEgyptianExpenseText,
} from '../egyptianParser';
import { generateWeeklyWhatsAppSummary } from '../format';
import {
  checkAmountAnomaly,
  checkDuplicateExpense,
  checkFxRateDrift,
} from '../guards';
import {
  computeAdaptiveReminderHour,
  computeBillDuePredictions,
  computeGoalEta,
  computeMonthCloseChecklist,
  computeMonthlyAverageFxRates,
  computePredictedShoppingList,
  computeSixMonthTrend,
  computeSmartInsights,
  computeSuggestedCategoryBudgets,
  detectRecurringCandidates,
  getStaleFxInsight,
} from '../insights';
import { evaluateNaturalLanguageQuery } from '../naturalSearch';
import {
  computeBillPaymentStatuses,
  computeEndOfMonthForecast,
  computeSafeToSpend,
  estimateRemainingBills,
} from '../summary';
import { getCurrencyByCode } from '../../constants/currencies';

const SAMPLE_BILLS: RecurringBill[] = [
  { id: 'bill_internet', name: 'نت أرضي', categoryId: 'bills', defaultAmount: 300 },
  { id: 'bill_lessons', name: 'دروس الأولاد', categoryId: 'kids_edu' },
];

describe('Safe-to-Spend & Fixed vs Variable End-of-Month Forecast', () => {
  it('estimates unpaid bills using defaultAmount and historical average fallback', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    const historyTxs: Transaction[] = [
      {
        id: 10,
        type: 'expense',
        amount: 600,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-11-05T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 11,
        type: 'expense',
        amount: 600,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-10-05T10:00:00.000Z',
        monthKey: '2026-10',
      },
    ];

    const est = estimateRemainingBills({
      bills: SAMPLE_BILLS,
      monthTransactions: monthTxs,
      historicalTransactions: historyTxs,
    });

    expect(est.unpaidCount).toBe(1);
    expect(est.estimatedTotal).toBe(600);
    expect(est.hasEstimatedFromHistory).toBe(true);

    // Remaining = 3000, unpaid = 600, 16 days left in Dec (Dec 16..31) -> 2400 / 16 = 150
    const safe = computeSafeToSpend({
      monthKey: '2026-12',
      remaining: 3000,
      unpaidBillsCount: est.unpaidCount,
      estimatedRemainingBills: est.estimatedTotal,
      now: new Date(2026, 11, 16),
    });
    expect(safe.status).toBe('ok');
    expect(safe.remainingDaysInMonth).toBe(16);
    expect(safe.safeDailyAmount).toBe(150);
  });

  it('separates fixed recurring bills from variable daily burn rate in forecast', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 2000,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 1000,
        categoryId: 'veg_fruit',
        note: 'سوق',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Day 10 of 31: variableSpent = 1000 -> 100/day, remainingDaysAfterToday = 21 -> futureVar = 2100
    // remaining = 3500, unpaidBills = 300 -> projectedEndBalance = 3500 - 300 - 2100 = 1100
    const forecast = computeEndOfMonthForecast({
      monthKey: '2026-12',
      monthTransactions: monthTxs,
      bills: SAMPLE_BILLS,
      remaining: 3500,
      estimatedRemainingBills: 300,
      now: new Date(2026, 11, 10),
    });

    expect(forecast.status).toBe('surplus');
    expect(forecast.fixedSpent).toBe(2000);
    expect(forecast.variableSpent).toBe(1000);
    expect(forecast.variableDailyRate).toBe(100);
    expect(forecast.projectedEndBalance).toBe(1100);
  });

  it('detects projected shortfall and recommends daily savings', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 2000,
        categoryId: 'veg_fruit',
        note: 'سوق',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    // Day 10 of 31 -> 200/day, remainingDaysAfterToday = 21 -> futureVar = 4200
    // remaining = 2000 -> projected = 2000 - 0 - 4200 = -2200
    const forecast = computeEndOfMonthForecast({
      monthKey: '2026-12',
      monthTransactions: monthTxs,
      bills: [],
      remaining: 2000,
      estimatedRemainingBills: 0,
      now: new Date(2026, 11, 10),
    });
    expect(forecast.status).toBe('shortfall');
    expect(forecast.projectedEndBalance).toBe(-2200);
    expect(forecast.daysUntilZero).toBe(10);
    expect(forecast.recommendedDailySaving).toBeGreaterThan(0);
  });
});

describe('6-Month Trend & Smart Insights', () => {
  it('computes 6-month trend bars and bill-due prediction', () => {
    const allTxs: Transaction[] = [
      {
        id: 1,
        type: 'income',
        amount: 5000,
        paymentMethod: 'كاش (نقدي)',
        note: 'راتب',
        timestamp: '2026-10-01T09:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 2,
        type: 'expense',
        amount: 250,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-10-05T12:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 3,
        type: 'expense',
        amount: 250,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-11-07T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 4,
        type: 'expense',
        amount: 500,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش',
        timestamp: '2026-12-01T12:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const trend = computeSixMonthTrend(allTxs, '2026-12');
    expect(trend).toHaveLength(6);
    expect(trend[3].income).toBe(5000);
    expect(trend[3].spent).toBe(250);
    expect(trend[5].saved).toBe(500);
    expect(trend[5].spent).toBe(0);

    const due = computeBillDuePredictions({
      bills: SAMPLE_BILLS,
      monthTransactions: [],
      historicalTransactions: allTxs,
      currentMonthKey: '2026-12',
      todayDayOfMonth: 9,
    });
    expect(due.has('bill_internet')).toBe(true);

    const categoriesMap = new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c]));
    const insights = computeSmartInsights({
      currentMonthKey: '2026-12',
      monthTransactions: [],
      allTransactions: allTxs,
      categoriesMap,
      bills: SAMPLE_BILLS,
      currencySymbol: 'ج.م',
      privacyMode: false,
      now: new Date(2026, 11, 9),
    });
    expect(insights.some((i) => i.kind === 'bill_due')).toBe(true);
  });
});

describe('Local Self-Learning Classifier & Guards', () => {
  it('classifies Egyptian dialect keywords and learns personal habits', () => {
    const history: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 120,
        categoryId: 'groceries',
        note: 'أبو مازن',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 95,
        categoryId: 'groceries',
        note: 'أبو مازن',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const classifier = buildExpenseClassifier(history, DEFAULT_CATEGORIES);
    expect(classifier.predict('أبو مازن')?.categoryId).toBe('groceries');
    expect(classifier.predict('أبو مازن')?.source).toBe('history');
    expect(classifier.predict('فرخة وبانيه')?.categoryId).toBe('meat_poultry');
    expect(classifier.predict('توك توك ومواصلات')?.categoryId).toBe('transport');
    expect(classifier.predict('ملزمة ومستر محمود')?.categoryId).toBe('kids_edu');
  });

  it('triggers duplicate warning within 10 minutes and 5x median anomaly guard', () => {
    const baseTime = '2026-12-06T10:00:00.000Z';
    const recent: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 150,
        categoryId: 'groceries',
        note: 'لبن وزبادي',
        timestamp: '2026-12-06T09:56:00.000Z',
        monthKey: '2026-12',
      },
      ...Array.from({ length: 5 }, (_, idx) => ({
        id: 10 + idx,
        type: 'expense' as const,
        amount: 40 + idx * 5, // median = 50
        categoryId: 'bakery',
        note: 'عيش',
        timestamp: '2026-12-01T08:00:00.000Z',
        monthKey: '2026-12',
      })),
    ];

    const dup = checkDuplicateExpense({
      amount: 150,
      categoryId: 'groceries',
      timestampIso: baseTime,
      recentTransactions: recent,
    });
    expect(dup).not.toBeNull();
    expect(dup?.minutesAgo).toBe(4);

    const anomaly = checkAmountAnomaly({
      amount: 500,
      categoryId: 'bakery',
      historicalTransactions: recent,
    });
    expect(anomaly).not.toBeNull();
    expect(anomaly?.medianAmount).toBe(50);
    expect(anomaly?.ratio).toBe(10);

    // Should NOT trigger on MISC or SAVINGS
    expect(
      checkAmountAnomaly({
        amount: 5000,
        categoryId: MISC_CATEGORY.id,
        historicalTransactions: recent,
      }),
    ).toBeNull();
  });
});

describe('Egyptian Smart Parser (Text & Speech)', () => {
  const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES);

  it('parses multi-item Egyptian sentence without splitting "طماطم وخيار"', () => {
    const items = parseEgyptianExpenseText({
      rawText: 'جبت فرخة بـ 220 وطماطم وخيار بـ 55 وتوك توك بـ 20',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });

    expect(items).toHaveLength(3);
    expect(items[0]).toMatchObject({
      note: 'فرخة',
      amount: 220,
      categoryId: 'meat_poultry',
    });
    expect(items[1]).toMatchObject({
      note: 'طماطم وخيار',
      amount: 55,
      categoryId: 'veg_fruit',
    });
    expect(items[2]).toMatchObject({
      note: 'توك توك',
      amount: 20,
      categoryId: 'transport',
    });
  });

  it('converts spoken Egyptian number words and handles quantities', () => {
    expect(normalizeEgyptianSpokenText('فرخة ب ميتين وعشرين')).toContain('220');
    expect(normalizeEgyptianSpokenText('درس ب ألف ونص')).toContain('1500');

    const items = parseEgyptianExpenseText({
      rawText: 'جبت 2 كيلو طماطم بـ خمسين جنيه وعيش بـ عشرة ونص',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });
    expect(items).toHaveLength(2);
    expect(items[0].amount).toBe(50);
    expect(items[0].categoryId).toBe('veg_fruit');
    expect(items[1].amount).toBe(10.5);
    expect(items[1].categoryId).toBe('bakery');
  });

  it('extracts relative dates, inline FX conversion, and recurring bills', () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    const items = parseEgyptianExpenseText({
      rawText: '35 خضار امبارح، 100 ريال بسعر 13.5 هدية، نت 250',
      categories: DEFAULT_CATEGORIES,
      classifier,
      recurringBills: SAMPLE_BILLS,
      now,
    });

    expect(items).toHaveLength(3);
    expect(items[0].amount).toBe(35);
    expect(items[0].dateLabel).toBe('أمس');
    expect(items[0].timestampIso?.slice(0, 10)).toBe('2026-12-05');

    expect(items[1].foreignAmount).toBe(100);
    expect(items[1].foreignCurrency).toBe('SAR');
    expect(items[1].exchangeRate).toBe(13.5);
    expect(items[1].amount).toBe(1350);

    expect(items[2].amount).toBe(250);
    expect(items[2].recurringBillId).toBe('bill_internet');
    expect(items[2].categoryId).toBe('bills');
  });
});

describe('Natural Search, Custom Rules, p75 Budgets, Goal ETA & Checklist', () => {
  const categoriesMap = new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c]));

  it('answers natural-language Arabic questions across months', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 220,
        categoryId: 'meat_poultry',
        note: 'فرخة وبانيه',
        timestamp: '2026-11-12T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'expense',
        amount: 180,
        categoryId: 'meat_poultry',
        note: 'فراخ مشوية',
        timestamp: '2026-11-20T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 100,
        categoryId: 'meat_poultry',
        note: 'فرخة',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const ans = evaluateNaturalLanguageQuery({
      rawQuery: 'صرفنا كام على الفراخ الشهر اللي فات؟',
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      categoriesMap,
      currentMonthKey: '2026-12',
    });

    expect(ans).not.toBeNull();
    expect(ans?.periodLabel).toBe('الشهر السابق');
    expect(ans?.totalSpent).toBe(400);
    expect(ans?.count).toBe(2);
  });

  it('applies explicit user rules with explanation reason', () => {
    const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES, [
      { id: 'r1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);
    const pred = classifier.predict('طلبات من كارفور');
    expect(pred?.categoryId).toBe('groceries');
    expect(pred?.source).toBe('rule');
    expect(pred?.reason).toContain('كارفور');
  });

  it('computes p75 budgets, adaptive reminder hour, goal ETA, stale FX, and checklist', () => {
    const txs: Transaction[] = [
      ...Array.from({ length: 10 }, (_, idx) => ({
        id: idx + 1,
        type: 'expense' as const,
        amount: 400 + (idx % 3) * 100,
        categoryId: 'groceries',
        note: 'بقالة',
        timestamp: `2026-${idx < 5 ? '10' : '11'}-05T20:00:00.000Z`,
        monthKey: idx < 5 ? '2026-10' : '2026-11',
      })),
      {
        id: 20,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش',
        timestamp: '2026-11-10T20:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    const budgets = computeSuggestedCategoryBudgets(txs, DEFAULT_CATEGORIES, '2026-12');
    expect(budgets.groceries).toBeGreaterThanOrEqual(2000);

    const adaptiveHour = computeAdaptiveReminderHour(txs);
    expect(adaptiveHour).toBe(new Date('2026-10-05T20:00:00.000Z').getHours());

    const eta = computeGoalEta({
      savingsGoal: { title: 'العيد', targetAmount: 3000 },
      savingsBalance: 1000,
      allTransactions: txs,
      currentMonthKey: '2026-12',
    });
    expect(eta?.weeksToGoal).toBe(9);

    const stale = getStaleFxInsight(
      { 'SAR->EGP': 13.5 },
      { 'SAR->EGP': '2026-10-01T10:00:00.000Z' },
      new Date('2026-12-06T10:00:00.000Z'),
    );
    expect(stale?.kind).toBe('fx_stale');

    const checklist = computeMonthCloseChecklist({
      currentMonthKey: '2026-12',
      bills: SAMPLE_BILLS,
      monthTransactions: [],
      monthSavingsAdded: 0,
      lastBackupAt: null,
      now: new Date(2026, 11, 29),
    });
    expect(checklist.shouldShow).toBe(true);
    expect(checklist.allBillsPaid).toBe(false);
    expect(checklist.hasSavingsThisMonth).toBe(false);
    expect(checklist.hasBackupThisMonth).toBe(false);
  });

  it('builds predicted shopping list, weekly WhatsApp report, and insight actions', () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 60,
        categoryId: 'veg_fruit',
        note: 'طماطم وخيار',
        timestamp: '2026-12-04T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 80,
        categoryId: 'veg_fruit',
        note: 'طماطم وخيار',
        timestamp: '2026-11-28T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1350,
        foreignAmount: 100,
        foreignCurrency: 'SAR',
        exchangeRate: 13.5,
        categoryId: 'misc',
        note: 'هدية',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const shopping = computePredictedShoppingList({
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      bills: SAMPLE_BILLS,
      now,
    });
    expect(shopping.items).toHaveLength(1);
    expect(shopping.items[0].note).toBe('طماطم وخيار');
    expect(shopping.items[0].estimatedAmount).toBe(70);
    expect(shopping.estimatedTotal).toBe(70);

    const avgFx = computeMonthlyAverageFxRates(txs);
    expect(avgFx).toEqual([{ currency: 'SAR', avgRate: 13.5, count: 1 }]);

    const weeklyReport = generateWeeklyWhatsAppSummary({
      transactions: txs,
      categoriesMap,
      savingsCategoryId: SAVINGS_CATEGORY_ID,
      savingsWithdrawMethod: SAVINGS_WITHDRAW_METHOD,
      miscCategory: MISC_CATEGORY,
      currencySymbol: 'ج.م',
      now,
    });
    expect(weeklyReport).toContain('ملخص الأسبوع (آخر 7 أيام)');
    expect(weeklyReport).toContain('1,410 ج.م');
  });

  it('detects budget pace alerts, recurring candidates, data quality, FX drift, fuzzy typos, and income parsing', () => {
    const now = new Date(2026, 11, 6, 12, 0, 0);
    // 20% elapsed of Dec (day 6/31), 70% used of groceries budget (1400/2000) -> paceDelta ~ 50
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 1400,
        categoryId: 'groceries',
        note: 'سوبر ماركت',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    const allTxs: Transaction[] = [
      ...monthTxs,
      {
        id: 2,
        type: 'expense',
        amount: 200,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-09-10T10:00:00.000Z',
        monthKey: '2026-09',
      },
      {
        id: 3,
        type: 'expense',
        amount: 210,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-10-11T10:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 4,
        type: 'expense',
        amount: 205,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-11-12T10:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    const candidates = detectRecurringCandidates({
      allTransactions: allTxs,
      bills: SAMPLE_BILLS,
      currentMonthKey: '2026-12',
    });
    expect(candidates).toHaveLength(1);
    expect(candidates[0].name).toBe('اشتراك الجيم');
    expect(candidates[0].medianAmount).toBe(205);

    const insights = computeSmartInsights({
      currentMonthKey: '2026-12',
      monthTransactions: monthTxs,
      allTransactions: allTxs,
      categoriesMap,
      bills: SAMPLE_BILLS,
      categoryBudgets: { groceries: 2000 },
      carryOverEnabled: false,
      monthIncome: 0,
      currencySymbol: 'ج.م',
      privacyMode: false,
      now,
    });
    expect(insights.some((i) => i.kind === 'data_quality')).toBe(true);
    expect(insights.some((i) => i.kind === 'budget_pace')).toBe(true);

    // FX drift guard (>15%)
    const drift = checkFxRateDrift({
      foreignCurrency: 'SAR',
      primaryCurrencyCode: 'EGP',
      exchangeRate: 135,
      savedRates: { 'SAR->EGP': 13.5 },
    });
    expect(drift).not.toBeNull();
    expect(drift?.diffPercent).toBeGreaterThan(15);

    // Fuzzy Levenshtein typo fallback
    const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES);
    expect(classifier.predict('طماطم')?.categoryId).toBe('veg_fruit');
    expect(classifier.predict('فراخ')?.categoryId).toBe('meat_poultry');
    expect(classifier.predict('صدلية')?.categoryId).toBe('health'); // missing 'ي'

    // Income parsing in Egyptian quick parser
    const parsed = parseEgyptianExpenseText({
      rawText: 'استلمت 5000 إنستاباي وصرفت 50 عيش',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });
    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toMatchObject({
      type: 'income',
      amount: 5000,
      paymentMethod: 'إنستاباي (InstaPay)',
    });
    expect(parsed[1]).toMatchObject({
      type: 'expense',
      amount: 50,
      categoryId: 'bakery',
    });
  });

  it('handles partial bill payments, strict recurringBillId matching, EUR currency, and natural query IDs', () => {
    const bills: RecurringBill[] = [
      { id: 'bill_rent', name: 'إيجار', categoryId: 'bills', defaultAmount: 1000 },
      { id: 'bill_net', name: 'نت', categoryId: 'bills', defaultAmount: 300 },
    ];
    const txs: Transaction[] = [
      {
        id: 11,
        type: 'expense',
        amount: 600,
        categoryId: 'bills',
        recurringBillId: 'bill_rent',
        note: 'دفعة من الإيجار والنت',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Strict recurringBillId: bill_rent has partial payment (600 paid, 400 remaining),
    // and bill_net does NOT falsely match tx #11 even though the note mentions "نت"!
    const statuses = computeBillPaymentStatuses({ bills, monthTransactions: txs });
    expect(statuses[0].status).toBe('partial');
    expect(statuses[0].remainingAmount).toBe(400);
    expect(statuses[1].status).toBe('unpaid');
    expect(statuses[1].remainingAmount).toBe(300);

    const remainingEstimate = estimateRemainingBills({
      bills,
      monthTransactions: txs,
    });
    expect(remainingEstimate.unpaidCount).toBe(2);
    expect(remainingEstimate.estimatedTotal).toBe(700);

    // EUR currency supported in both parser and currencies lookup
    const eurOpt = getCurrencyByCode('EUR');
    expect(eurOpt.code).toBe('EUR');
    expect(eurOpt.symbol).toBe('€');

    // Natural search returns exact matchedTransactionIds
    const ans = evaluateNaturalLanguageQuery({
      rawQuery: 'صرفنا كام على الإيجار الشهر ده؟',
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      categoriesMap: new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c])),
      currentMonthKey: '2026-12',
    });
    expect(ans?.matchedTransactionIds).toEqual([11]);
  });
});
````

## `src/components/AppErrorBoundary.tsx`

````tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Download, RotateCcw } from 'lucide-react';
import { exportBackupJson } from '../db/database';
import { shareOrDownloadFile } from '../utils/shareFile';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  exporting: boolean;
  notice: string | null;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
    exporting: false,
    notice: null,
  };

  static getDerivedStateFromError(error: Error): Partial<AppErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error.message || 'خطأ غير متوقع في عرض البيانات',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Masrouf ErrorBoundary caught:', error.message, info.componentStack);
  }

  private handleEmergencyBackup = async () => {
    this.setState({ exporting: true, notice: null });
    try {
      const jsonStr = await exportBackupJson({ includeReceipts: false });
      const blob = new Blob([jsonStr], {
        type: 'application/json;charset=utf-8',
      });
      await shareOrDownloadFile(
        blob,
        `masrouf-emergency-backup-${new Date().toISOString().slice(0, 10)}.json`,
        'نسخة طوارئ - مصروف البيت',
      );
      this.setState({ notice: 'تم حفظ نسخة الطوارئ بنجاح ✓' });
    } catch {
      this.setState({ notice: 'تعذر تصدير نسخة الطوارئ تلقائياً' });
    } finally {
      this.setState({ exporting: false });
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        dir="rtl"
        className="flex min-h-dvh items-center justify-center bg-[#f8faf9] p-4"
      >
        <div className="w-full max-w-md rounded-3xl bg-white p-6 text-right shadow-xl ring-1 ring-rose-200">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-base font-extrabold text-slate-900">
                حدث خطأ غير متوقع في الشاشة
              </h1>
              <p className="text-xs text-slate-500">
                بياناتك محفوظة بأمان داخل الجهاز
              </p>
            </div>
          </div>

          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs font-medium text-slate-700 ring-1 ring-slate-200/70">
            {this.state.errorMessage}
          </p>

          {this.state.notice && (
            <p className="mt-2.5 text-xs font-bold text-teal-800">
              {this.state.notice}
            </p>
          )}

          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F766E] py-3 text-sm font-extrabold text-white active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>إعادة تحميل التطبيق</span>
            </button>

            <button
              type="button"
              disabled={this.state.exporting}
              onClick={() => void this.handleEmergencyBackup()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-50 py-2.5 text-xs font-extrabold text-amber-900 ring-1 ring-amber-200 active:scale-95 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>
                {this.state.exporting
                  ? 'جارٍ تجهيز نسخة الطوارئ...'
                  : 'تصدير نسخة احتياطية طارئة (JSON)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
````

## `src/components/HeroSummary.tsx`

````tsx
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarClock,
  Compass,
  Eye,
  EyeOff,
  RefreshCw,
  TrendingDown,
} from 'lucide-react';
import { formatEGP } from '../utils/format';
import type {
  EndOfMonthForecastResult,
  SafeToSpendResult,
} from '../utils/summary';

interface HeroSummaryProps {
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  todaySpent: number;
  prevMonthSpent: number;
  monthSavingsAdded: number;
  monthSavingsWithdrawn: number;
  isCurrentMonth: boolean;
  remaining: number;
  dailyAverage: number;
  safeToSpend?: SafeToSpendResult | null;
  forecast?: EndOfMonthForecastResult | null;
  privacyMode: boolean;
  currencySymbol: string;
  onTogglePrivacy: () => void;
}

export function HeroSummary({
  monthIncome,
  carriedOver,
  carryOverEnabled,
  totalSpent,
  todaySpent,
  prevMonthSpent,
  monthSavingsAdded,
  monthSavingsWithdrawn,
  isCurrentMonth,
  remaining,
  dailyAverage,
  safeToSpend,
  forecast,
  privacyMode,
  currencySymbol,
  onTogglePrivacy,
}: HeroSummaryProps) {
  const mask = (amount: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amount, currencySymbol);

  const totalAvailable =
    monthIncome + (carryOverEnabled ? carriedOver : 0) + monthSavingsWithdrawn;
  const spendableBudget = Math.max(0, totalAvailable - monthSavingsAdded);
  const rawPercent =
    spendableBudget > 0
      ? (totalSpent / spendableBudget) * 100
      : totalSpent > 0
        ? 100
        : 0;
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));
  const displayPercent = Math.round(rawPercent);

  const isEmpty = totalAvailable === 0 && totalSpent === 0 && monthSavingsAdded === 0;
  const isDeficit = remaining < 0;

  let statusLevel: 'neutral' | 'safe' | 'warn' | 'danger' = 'safe';
  if (isEmpty) {
    statusLevel = 'neutral';
  } else if (isDeficit || rawPercent > 90) {
    statusLevel = 'danger';
  } else if (rawPercent >= 70) {
    statusLevel = 'warn';
  }

  const statusStyles = {
    neutral: {
      badgeBg: 'bg-teal-50 text-teal-800 border-teal-200/70',
      dot: 'bg-teal-500',
      label: 'جاهز لتسجيل الشهر',
      bar: 'bg-teal-500',
      balanceText: 'text-slate-900',
    },
    safe: {
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
      dot: 'bg-emerald-500',
      label: 'الوضع مطمئن',
      bar: 'bg-emerald-500',
      balanceText: 'text-emerald-700',
    },
    warn: {
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200/80',
      dot: 'bg-amber-500',
      label: 'انتبهي للمصروف',
      bar: 'bg-amber-500',
      balanceText: 'text-amber-700',
    },
    danger: {
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-200/80',
      dot: 'bg-rose-500',
      label: isDeficit ? 'تجاوز الميزانية' : 'اقتربتي من النفاد',
      bar: 'bg-rose-500',
      balanceText: 'text-rose-600',
    },
  }[statusLevel];

  const diffSpent = totalSpent - prevMonthSpent;
  const showPrevComparison = totalSpent > 0 && prevMonthSpent > 0;

  return (
    <section
      aria-label="ملخص الرصيد الشهري"
      className="relative overflow-hidden rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgb(15,118,110,0.08)] ring-1 ring-teal-900/5"
    >
      {/* Subtle decorative corner glow */}
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-teal-50/80 blur-2xl" />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-500">
              المتبقي معاكي حالياً
            </span>
            <button
              type="button"
              onClick={onTogglePrivacy}
              aria-label={privacyMode ? 'إظهار الأرقام' : 'إخفاء الأرقام للخصوصية'}
              title={privacyMode ? 'إظهار الأرقام' : 'إخفاء الأرقام'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
            >
              {privacyMode ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles.badgeBg}`}
          >
            <span className={`h-2 w-2 rounded-full ${statusStyles.dot}`} />
            {statusStyles.label}
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <p
            dir="ltr"
            className={`tabular-nums-clean text-4xl font-extrabold tracking-tight sm:text-[2.6rem] ${statusStyles.balanceText}`}
          >
            {privacyMode
              ? `•••• ${currencySymbol}`
              : remaining < 0
                ? `- ${formatEGP(Math.abs(remaining), currencySymbol)}`
                : formatEGP(remaining, currencySymbol)}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>نسبة المصروف من المتاح</span>
            <span className="tabular-nums-clean font-bold text-slate-700">
              {isEmpty ? '0%' : `${displayPercent}%`}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${statusStyles.bar}`}
              style={{ width: `${clampedPercent}%` }}
            />
          </div>
        </div>

        {/* Two Side-by-Side Stat Pills */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {/* Total Received */}
          <div className="rounded-2xl bg-emerald-50/75 p-3 ring-1 ring-emerald-900/5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <ArrowDownLeft className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">إجمالي المستلم</span>
            </div>
            <p className="tabular-nums-clean mt-1.5 text-lg font-extrabold text-emerald-900">
              {mask(monthIncome)}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-[11px] font-medium text-emerald-700/90">
              {carryOverEnabled && carriedOver !== 0 ? (
                <div className="inline-flex items-center gap-1 self-start rounded-md bg-white/80 px-1.5 py-0.5 font-semibold text-teal-800">
                  <RefreshCw className="h-2.5 w-2.5" />
                  <span>
                    مرحل:{' '}
                    {privacyMode
                      ? '••••'
                      : carriedOver > 0
                        ? `+${formatEGP(carriedOver, currencySymbol)}`
                        : formatEGP(carriedOver, currencySymbol)}
                  </span>
                </div>
              ) : (
                <span className="truncate">
                  الميزانية المتاحة: {mask(spendableBudget)}
                </span>
              )}
              {monthSavingsWithdrawn > 0 && (
                <span className="truncate font-semibold text-blue-700">
                  مسحوب من التحويش: +{mask(monthSavingsWithdrawn)}
                </span>
              )}
              {monthSavingsAdded > 0 && (
                <span className="truncate font-semibold text-teal-800">
                  محجوز للتحويش: {mask(monthSavingsAdded)}
                </span>
              )}
            </div>
          </div>

          {/* Total Spent */}
          <div className="rounded-2xl bg-rose-50/75 p-3 ring-1 ring-rose-900/5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-700">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">إجمالي اللي اتصرف</span>
            </div>
            <p className="tabular-nums-clean mt-1.5 text-lg font-extrabold text-rose-900">
              {mask(totalSpent)}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-[11px] font-medium text-rose-700/90">
              {isCurrentMonth && (
                <span className="truncate">
                  النهارده: <strong className="tabular-nums-clean">{mask(todaySpent)}</strong>
                </span>
              )}
              <div className="flex items-center gap-1">
                <TrendingDown className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  متوسط اليوم: <strong className="tabular-nums-clean">{mask(dailyAverage)}</strong>
                </span>
              </div>
              {showPrevComparison && (
                <span
                  className={`truncate font-semibold ${
                    diffSpent < 0
                      ? 'text-emerald-700'
                      : diffSpent > 0
                        ? 'text-rose-700'
                        : 'text-slate-600'
                  }`}
                >
                  {diffSpent < 0
                    ? `أقل بـ ${mask(Math.abs(diffSpent))} ${isCurrentMonth ? 'عن نفس الفترة السابقة' : 'عن الشهر السابق'}`
                    : diffSpent > 0
                      ? `أعلى بـ ${mask(diffSpent)} ${isCurrentMonth ? 'عن نفس الفترة السابقة' : 'عن الشهر السابق'}`
                      : isCurrentMonth
                        ? 'نفس صرف نفس الفترة السابقة'
                        : 'نفس صرف الشهر السابق'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Calm Daily Safe-to-Spend & End-of-Month Forecast Strip */}
        {isCurrentMonth && !isEmpty && (safeToSpend || forecast) && (
          <div className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs">
            {safeToSpend && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                  <Compass className="h-3.5 w-3.5 text-teal-700" />
                  <span>المسموح النهارده:</span>
                </span>
                {safeToSpend.status === 'ok' ? (
                  <span className="tabular-nums-clean font-extrabold text-teal-800">
                    {mask(Math.floor(safeToSpend.safeDailyAmount))}/يوم
                    <span className="mr-1 font-medium text-slate-500">
                      ({safeToSpend.remainingDaysInMonth} يوم
                      {safeToSpend.unpaidBillsCount > 0 &&
                      safeToSpend.estimatedRemainingBills > 0
                        ? ` بعد خصم ${mask(safeToSpend.estimatedRemainingBills)} التزامات`
                        : ''}
                      )
                    </span>
                  </span>
                ) : safeToSpend.status === 'bills_shortfall' ? (
                  <span className="font-bold text-amber-800">
                    المتبقي أقل من الالتزامات المنتظرة ({mask(safeToSpend.estimatedRemainingBills)})
                  </span>
                ) : (
                  <span className="font-bold text-rose-700">
                    الميزانية الحالية مستنفدة
                  </span>
                )}
              </div>
            )}

            {forecast && forecast.status !== 'early' && (
              <div className="mt-1.5 flex items-start gap-1.5 border-t border-slate-200/60 pt-1.5 text-[11px] font-medium text-slate-600">
                <CalendarClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                {forecast.status === 'surplus' ? (
                  <span>
                    بالمعدل الحالي (مع فصل الفواتير الثابتة) هيتبقى معاكي آخر الشهر حوالي{' '}
                    <strong className="tabular-nums-clean font-extrabold text-emerald-700">
                      {mask(forecast.projectedEndBalance)}
                    </strong>
                    {forecast.confidence === 'preliminary' && (
                      <span className="mr-1 text-[10px] text-slate-400">
                        (تقدير أولي)
                      </span>
                    )}
                  </span>
                ) : (
                  <span className="text-rose-700">
                    الميزانية قد تنتهي قبل آخر الشهر بـ{' '}
                    <strong className="tabular-nums-clean font-extrabold">
                      {Math.max(1, forecast.remainingDaysAfterToday - (forecast.daysUntilZero ?? 0))}
                    </strong>{' '}
                    أيام — يُنصح بتوفير{' '}
                    <strong className="tabular-nums-clean font-extrabold">
                      {mask(forecast.recommendedDailySaving ?? 0)}
                    </strong>{' '}
                    يومياً
                    {forecast.confidence === 'preliminary' && (
                      <span className="mr-1 text-[10px] text-rose-500">
                        (تقدير أولي)
                      </span>
                    )}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
````

## `src/components/SmartInsightsStrip.tsx`

````tsx
import { useState } from 'react';
import {
  AlertCircle,
  BellRing,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Coins,
  HelpCircle,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import type { InsightAction, SmartInsight } from '../utils/insights';

const DISMISSED_INSIGHTS_KEY = 'masrouf_dismissed_insights_v2';
const DISMISS_TTL_DAYS = 14;

interface DismissedInsightRecord {
  id: string;
  expiresAt: number;
}

function loadDismissedIds(): string[] {
  try {
    const raw = localStorage.getItem(DISMISSED_INSIGHTS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed
      .filter(
        (x): x is DismissedInsightRecord =>
          Boolean(x) &&
          typeof x === 'object' &&
          typeof (x as DismissedInsightRecord).id === 'string' &&
          typeof (x as DismissedInsightRecord).expiresAt === 'number' &&
          (x as DismissedInsightRecord).expiresAt > now,
      )
      .map((x) => x.id);
  } catch {
    return [];
  }
}

interface SmartInsightsStripProps {
  insights: SmartInsight[];
  onAction?: (action: InsightAction) => void;
}

export function SmartInsightsStrip({
  insights,
  onAction,
}: SmartInsightsStripProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const [showAllExpanded, setShowAllExpanded] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>(loadDismissedIds);

  const visibleInsights = insights
    .filter((i) => !dismissedIds.includes(i.id))
    .slice(0, showAllExpanded ? 10 : 3);
  const totalNonDismissed = insights.filter((i) => !dismissedIds.includes(i.id)).length;
  if (visibleInsights.length === 0) return null;

  const safeIndex = activeIndex % visibleInsights.length;
  const item = visibleInsights[safeIndex];

  const handleDismiss = (id: string) => {
    const nextIds = [...dismissedIds, id].slice(-30);
    setDismissedIds(nextIds);
    setShowEvidence(false);
    try {
      const expiresAt = Date.now() + DISMISS_TTL_DAYS * 24 * 60 * 60 * 1000;
      const existingRaw = localStorage.getItem(DISMISSED_INSIGHTS_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as DismissedInsightRecord[]) : [];
      const merged = [
        ...(Array.isArray(existing)
          ? existing.filter((x) => x && x.id !== id && x.expiresAt > Date.now())
          : []),
        { id, expiresAt },
      ].slice(-30);
      localStorage.setItem(DISMISSED_INSIGHTS_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
  };

  const toneStyles = {
    amber: {
      box: 'border-amber-200/90 bg-amber-50/75',
      iconBg: 'bg-amber-100 text-amber-800',
      title: 'text-amber-950',
      detail: 'text-amber-800/90',
    },
    rose: {
      box: 'border-rose-200/90 bg-rose-50/75',
      iconBg: 'bg-rose-100 text-rose-700',
      title: 'text-rose-950',
      detail: 'text-rose-800/90',
    },
    teal: {
      box: 'border-teal-200/90 bg-teal-50/75',
      iconBg: 'bg-teal-100 text-teal-800',
      title: 'text-teal-950',
      detail: 'text-teal-800/90',
    },
  }[item.tone];

  const Icon =
    item.kind === 'bill_due' || item.kind === 'recurring_candidate'
      ? BellRing
      : item.kind === 'category_spike' || item.kind === 'budget_pace'
        ? TrendingUp
        : item.kind === 'data_quality'
          ? AlertCircle
          : item.kind === 'hijri_season'
            ? CalendarHeart
            : item.kind === 'fx_stale'
              ? Coins
              : Sparkles;

  return (
    <section
      aria-label="ملاحظات ذكية"
      className={`rounded-2xl border px-3.5 py-2.5 shadow-xs transition-colors ${toneStyles.box}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${toneStyles.iconBg}`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className={`truncate text-xs font-extrabold ${toneStyles.title}`}>
              {item.title}
            </p>
            <p className={`text-[11px] leading-snug font-medium ${toneStyles.detail}`}>
              {item.detail}
            </p>

            {showEvidence && item.evidence && (
              <p className="mt-1 rounded-lg bg-white/75 px-2 py-1 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200/70">
                {item.evidence}
              </p>
            )}

            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {item.action && onAction && (
                <button
                  type="button"
                  onClick={() => onAction(item.action!)}
                  className="inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-teal-800 ring-1 ring-slate-200/80 hover:bg-white active:scale-95"
                >
                  {item.action.label}
                </button>
              )}
              {item.evidence && (
                <button
                  type="button"
                  onClick={() => setShowEvidence((prev) => !prev)}
                  className="inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-[10px] font-bold text-slate-600 hover:bg-white/60"
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>{showEvidence ? 'إخفاء السبب' : 'ليه؟'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <button
            type="button"
            onClick={() => handleDismiss(item.id)}
            aria-label="إخفاء الملاحظة"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/70 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {totalNonDismissed > 3 && (
            <button
              type="button"
              onClick={() => setShowAllExpanded((prev) => !prev)}
              className="rounded-lg px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:bg-white/70"
            >
              {showAllExpanded ? 'أهم ٣' : `عرض الكل (${totalNonDismissed})`}
            </button>
          )}
          {visibleInsights.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setShowEvidence(false);
                  setActiveIndex(
                    (prev) =>
                      (prev - 1 + visibleInsights.length) % visibleInsights.length,
                  );
                }}
                aria-label="الملاحظة السابقة"
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/80 text-slate-600 ring-1 ring-slate-200/70 active:scale-95"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
              <span className="tabular-nums-clean min-w-[20px] text-center text-[10px] font-extrabold text-slate-600">
                {safeIndex + 1}/{visibleInsights.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowEvidence(false);
                  setActiveIndex((prev) => (prev + 1) % visibleInsights.length);
                }}
                aria-label="الملاحظة التالية"
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/80 text-slate-600 ring-1 ring-slate-200/70 active:scale-95"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
````

## `src/components/SavingsCard.tsx`

````tsx
import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownToLine,
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  PiggyBank,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import { SETTINGS_KEYS, setSetting, type SavingsGoal } from '../db/database';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import type { GoalEtaResult } from '../utils/insights';

interface SavingsCardProps {
  savingsBalance: number;
  monthAdded: number;
  monthWithdrawn: number;
  savingsGoal: SavingsGoal | null;
  goalEta?: GoalEtaResult | null;
  privacyMode: boolean;
  currencySymbol: string;
  onAddToSavings: () => void;
  onWithdrawFromSavings: () => void;
  onToast: (msg: string) => void;
}

export function SavingsCard({
  savingsBalance,
  monthAdded,
  monthWithdrawn,
  savingsGoal,
  goalEta,
  privacyMode,
  currencySymbol,
  onAddToSavings,
  onWithdrawFromSavings,
  onToast,
}: SavingsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalTitle, setGoalTitle] = useState(savingsGoal?.title ?? '');
  const [goalTarget, setGoalTarget] = useState(
    savingsGoal?.targetAmount ? String(savingsGoal.targetAmount) : '',
  );

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  const openGoalEditor = () => {
    setGoalTitle(savingsGoal?.title ?? '');
    setGoalTarget(
      savingsGoal?.targetAmount ? String(savingsGoal.targetAmount) : '',
    );
    setEditingGoal(true);
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseNumericInput(goalTarget);
    if (!Number.isFinite(amount) || amount <= 0) {
      onToast('اكتبي مبلغ هدف صحيح أكبر من صفر');
      return;
    }
    const title = goalTitle.trim() || 'هدف التحويش';
    await setSetting<SavingsGoal>(SETTINGS_KEYS.SAVINGS_GOAL, {
      title,
      targetAmount: Math.round(amount * 100) / 100,
    });
    setEditingGoal(false);
    onToast('تم حفظ هدف التحويش ✓');
  };

  const handleClearGoal = async () => {
    await setSetting<SavingsGoal | null>(SETTINGS_KEYS.SAVINGS_GOAL, null);
    setEditingGoal(false);
    onToast('تم مسح هدف التحويش');
  };

  const hasDeficit = savingsBalance < 0;
  const deficitAmount = Math.abs(savingsBalance);
  const goalPct =
    savingsGoal && savingsGoal.targetAmount > 0
      ? Math.max(0, Math.min(100, Math.round((savingsBalance / savingsGoal.targetAmount) * 100)))
      : 0;
  const remainingForGoal = savingsGoal
    ? Math.max(0, savingsGoal.targetAmount - Math.max(0, savingsBalance))
    : 0;

  return (
    <section
      aria-label="صندوق التحويش والادخار"
      className={`rounded-3xl bg-white p-4 shadow-sm ring-1 ${
        hasDeficit ? 'ring-rose-300' : 'ring-blue-900/10'
      }`}
    >
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 text-right"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
              hasDeficit ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-700'
            }`}
          >
            <PiggyBank className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900">
              صندوق التحويش والادخار
            </h2>
            <p
              className={`truncate text-[11px] font-medium ${
                hasDeficit ? 'font-bold text-rose-600' : 'text-slate-500'
              }`}
            >
              {hasDeficit
                ? `عجز في التحويش بمقدار ${mask(deficitAmount)}`
                : savingsGoal && savingsGoal.targetAmount > 0
                  ? `${savingsGoal.title} (${goalPct}%)`
                  : 'رصيد متراكم منفصل عن مصروف الشهر'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <p
            dir="ltr"
            className={`tabular-nums-clean text-base font-extrabold ${
              hasDeficit ? 'text-rose-600' : 'text-blue-700'
            }`}
          >
            {mask(savingsBalance)}
          </p>
          {expanded ? (
            <ChevronUp className="h-4.5 w-4.5 text-slate-400" />
          ) : (
            <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
          )}
        </div>
      </button>

      {/* Tiny Goal Progress Preview when Collapsed */}
      {!expanded && savingsGoal && savingsGoal.targetAmount > 0 && (
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      )}

      {/* Expanded Body */}
      {expanded && (
        <div className="mt-3 border-t border-slate-100 pt-3">
          {hasDeficit && (
            <div className="mb-3 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                يوجد عجز في صندوق التحويش بمقدار{' '}
                <span className="tabular-nums-clean font-extrabold">
                  {mask(deficitAmount)}
                </span>{' '}
                نتيجة تعديل أو حذف إيداع سابق.
              </span>
            </div>
          )}
          {/* Savings Goal Progress or Prompt */}
          {!editingGoal && savingsGoal && savingsGoal.targetAmount > 0 && (
            <div className="rounded-2xl bg-blue-50/60 p-2.5 ring-1 ring-blue-100">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex min-w-0 items-center gap-1.5 font-bold text-blue-900">
                  <Target className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span className="truncate">{savingsGoal.title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="tabular-nums-clean font-extrabold text-blue-700">
                    {goalPct}%
                  </span>
                  <button
                    type="button"
                    onClick={openGoalEditor}
                    aria-label="تعديل هدف التحويش"
                    className="rounded-lg p-1 text-blue-600 hover:bg-blue-100"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${goalPct}%` }}
                />
              </div>

              <div className="mt-1 flex items-center justify-between text-[11px] font-semibold text-blue-800/80">
                <span>الهدف: {mask(savingsGoal.targetAmount)}</span>
                <span>
                  {remainingForGoal === 0
                    ? 'تم تحقيق الهدف 🎉'
                    : `المتبقي: ${mask(remainingForGoal)}`}
                </span>
              </div>

              {goalEta && remainingForGoal > 0 && (
                <p className="mt-1.5 border-t border-blue-200/70 pt-1.5 text-[11px] font-medium text-blue-900">
                  {goalEta.weeksToGoal !== null ? (
                    <>
                      بمعدل تحويشك الحالي ({mask(goalEta.avgMonthlySavings)}/شهر) هتحققي الهدف في{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        ~{goalEta.weeksToGoal} أسبوع
                      </strong>
                      {goalEta.boostedWeeksSaved && goalEta.boostedWeeksSaved >= 1
                        ? ` — ولو زوّدتي ${mask(goalEta.boostedWeeklyExtra)} أسبوعياً هتوصلي بدري ${goalEta.boostedWeeksSaved} أسبوع`
                        : ''}
                    </>
                  ) : (
                    <>
                      لو حوّشتي{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        {mask(goalEta.boostedWeeklyExtra)}
                      </strong>{' '}
                      أسبوعياً هتحققي الهدف في{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        ~{Math.max(1, Math.ceil(remainingForGoal / goalEta.boostedWeeklyExtra))} أسبوع
                      </strong>
                    </>
                  )}
                </p>
              )}
            </div>
          )}

          {!editingGoal && !savingsGoal && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={openGoalEditor}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline"
              >
                <Target className="h-3.5 w-3.5" />
                <span>+ تحديد هدف للتحويش (اختياري)</span>
              </button>
            </div>
          )}

          {editingGoal && (
            <form
              onSubmit={handleSaveGoal}
              className="space-y-2 rounded-2xl bg-blue-50/70 p-3 ring-1 ring-blue-200"
            >
              <p className="text-xs font-extrabold text-blue-900">هدف صندوق التحويش</p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="مثال: مصاريف العيد"
                  className="rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
                />
                <input
                  type="text"
                  inputMode="decimal"
                  value={goalTarget}
                  onChange={(e) =>
                    setGoalTarget(sanitizeLiveNumericInput(e.target.value))
                  }
                  placeholder="المبلغ (مثال: 10000)"
                  className="tabular-nums-clean rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-600 py-2 text-xs font-extrabold text-white active:scale-95"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>حفظ الهدف</span>
                </button>
                {savingsGoal && (
                  <button
                    type="button"
                    onClick={handleClearGoal}
                    aria-label="حذف الهدف"
                    className="rounded-xl bg-rose-50 px-2.5 py-2 text-rose-600 ring-1 ring-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEditingGoal(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200"
                >
                  إلغاء
                </button>
              </div>
            </form>
          )}

          {(monthAdded > 0 || monthWithdrawn > 0) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {monthAdded > 0 && (
                <span className="tabular-nums-clean rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                  + حجز هذا الشهر: {mask(monthAdded)}
                </span>
              )}
              {monthWithdrawn > 0 && (
                <span className="tabular-nums-clean rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  - سحب هذا الشهر: {mask(monthWithdrawn)}
                </span>
              )}
            </div>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onAddToSavings}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-blue-700 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>حجز للتحويش</span>
            </button>

            <button
              type="button"
              onClick={onWithdrawFromSavings}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 py-2.5 text-xs font-extrabold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100 active:scale-[0.98]"
            >
              <ArrowDownToLine className="h-4 w-4" />
              <span>سحب للمصروف</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
````

## `src/components/RecurringBillsCard.tsx`

````tsx
import { useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Plus,
  Trash2,
} from 'lucide-react';
import type { ExpenseCategory } from '../constants/categories';
import {
  SETTINGS_KEYS,
  setSetting,
  type RecurringBill,
  type Transaction,
} from '../db/database';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import type { BillDuePrediction } from '../utils/insights';
import { computeBillPaymentStatuses } from '../utils/summary';

interface RecurringBillsCardProps {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  allTransactions?: Transaction[];
  categories: ExpenseCategory[];
  duePredictions?: Map<string, BillDuePrediction>;
  privacyMode: boolean;
  currencySymbol: string;
  onPayBill: (bill: RecurringBill) => void;
  onToast: (msg: string) => void;
}

export function RecurringBillsCard({
  bills,
  monthTransactions,
  allTransactions = [],
  categories,
  duePredictions,
  privacyMode,
  currencySymbol,
  onPayBill,
  onToast,
}: RecurringBillsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategoryId, setNewCategoryId] = useState(
    categories.find((c) => c.id === 'bills')?.id ?? categories[0]?.id ?? 'bills',
  );
  const [newDefaultAmt, setNewDefaultAmt] = useState('');
  const [confirmDeleteBillId, setConfirmDeleteBillId] = useState<string | null>(null);

  const computedStatuses = computeBillPaymentStatuses({
    bills,
    monthTransactions,
    historicalTransactions: allTransactions,
  });

  const billStatuses = computedStatuses.map((s) => ({
    ...s,
    isPaid: s.status === 'paid' || s.status === 'overpaid',
    isPartial: s.status === 'partial',
    dueHint: s.status === 'unpaid' ? duePredictions?.get(s.bill.id) : undefined,
  }));

  const paidCount = billStatuses.filter((b) => b.isPaid).length;

  const handleAddBill = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      onToast('اكتبي اسم الالتزام أولاً');
      return;
    }
    const parsedAmt = parseNumericInput(newDefaultAmt);
    const nextBill: RecurringBill = {
      id: `bill_${Date.now()}`,
      name: trimmed,
      categoryId: newCategoryId,
      defaultAmount: Number.isFinite(parsedAmt) && parsedAmt > 0 ? parsedAmt : undefined,
    };
    await setSetting(SETTINGS_KEYS.RECURRING_BILLS, [...bills, nextBill]);
    setNewName('');
    setNewDefaultAmt('');
    setIsAdding(false);
    onToast('تمت إضافة الالتزام الشهري ✓');
  };

  const handleDeleteBill = async (id: string) => {
    await setSetting(
      SETTINGS_KEYS.RECURRING_BILLS,
      bills.filter((b) => b.id !== id),
    );
    setConfirmDeleteBillId(null);
    onToast('تم حذف الالتزام');
  };

  return (
    <section
      aria-label="الالتزامات الشهرية الثابتة"
      className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 text-right"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <CalendarCheck2 className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              الالتزامات الشهرية الثابتة
            </h2>
            <p className="text-[11px] font-medium text-slate-500">
              تم تسجيل {paidCount} من {bills.length} هذا الشهر
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`tabular-nums-clean rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
              bills.length > 0 && paidCount === bills.length
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-800'
            }`}
          >
            {paidCount}/{bills.length}
          </span>
          {expanded ? (
            <ChevronUp className="h-4.5 w-4.5 text-slate-400" />
          ) : (
            <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3">
          {billStatuses.map(({ bill, isPaid, isPartial, paymentCount, paidAmount, remainingAmount, dueHint }) => (
            <div
              key={bill.id}
              className={`flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 ring-1 ${
                isPaid
                  ? 'bg-emerald-50/50 ring-emerald-200/80'
                  : isPartial || dueHint
                    ? 'bg-amber-50/60 ring-amber-200/80'
                    : 'bg-slate-50/70 ring-slate-200/70'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {isPaid ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isPartial ? 'text-amber-500' : 'text-slate-400'
                    }`}
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="truncate text-xs font-bold text-slate-800">
                      {bill.name}
                    </p>
                    {isPartial && (
                      <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                        دفع جزئي
                      </span>
                    )}
                    {dueHint && (
                      <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                        ميعادها المعتاد
                      </span>
                    )}
                  </div>
                  {isPaid ? (
                    <p className="tabular-nums-clean text-[11px] font-semibold text-emerald-700">
                      {paymentCount > 1
                        ? `مدفوع (${paymentCount} دفعات): `
                        : 'مدفوع: '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(paidAmount, currencySymbol)}
                    </p>
                  ) : isPartial ? (
                    <p className="tabular-nums-clean text-[11px] font-semibold text-amber-800">
                      مدفوع{' '}
                      {privacyMode
                        ? `••••`
                        : formatEGP(paidAmount, currencySymbol)}{' '}
                      — متبقي{' '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(remainingAmount, currencySymbol)}
                    </p>
                  ) : bill.defaultAmount ? (
                    <p className="tabular-nums-clean text-[11px] text-slate-400">
                      المعتاد:{' '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(bill.defaultAmount, currencySymbol)}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onPayBill(
                      isPartial && remainingAmount > 0
                        ? { ...bill, defaultAmount: remainingAmount }
                        : bill,
                    )
                  }
                  className={
                    isPaid
                      ? 'rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50 active:scale-95'
                      : isPartial
                        ? 'rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95'
                        : 'rounded-xl bg-[#0F766E] px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95'
                  }
                >
                  {isPaid ? '+ دفعة' : isPartial ? 'استكمال' : 'تسجيل الدفع'}
                </button>
                {confirmDeleteBillId === bill.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDeleteBill(bill.id)}
                      className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white active:scale-95"
                    >
                      تأكيد الحذف
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteBillId(null)}
                      className="rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200"
                    >
                      إلغاء
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteBillId(bill.id)}
                    aria-label={`حذف ${bill.name}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {isAdding ? (
            <form
              onSubmit={handleAddBill}
              className="space-y-2 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200"
            >
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="اسم الالتزام (مثال: اشتراك الجيم)"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newCategoryId}
                  onChange={(e) => setNewCategoryId(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  inputMode="decimal"
                  value={newDefaultAmt}
                  onChange={(e) =>
                    setNewDefaultAmt(sanitizeLiveNumericInput(e.target.value))
                  }
                  placeholder="المبلغ المعتاد (اختياري)"
                  className="tabular-nums-clean rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-teal-700 py-2 text-xs font-extrabold text-white active:scale-95"
                >
                  إضافة
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200"
                >
                  إلغاء
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>إضافة التزام شهري جديد</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
````

## `src/components/AnalyticsCard.tsx`

````tsx
import { useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, PieChart, SlidersHorizontal, X } from 'lucide-react';
import { getCategoryIcon } from '../constants/categories';
import { formatEGP, formatNumber, type CategorySummaryRow } from '../utils/format';
import type { MonthlyTrendPoint } from '../utils/insights';

interface AnalyticsCardProps {
  breakdown: CategorySummaryRow[];
  totalSpent: number;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  categoryBudgets: Record<string, number>;
  sixMonthTrend?: MonthlyTrendPoint[];
  onSelectCategory: (categoryId: string | null) => void;
}

function SixMonthTrendChart({
  points,
  privacyMode,
  currencySymbol,
}: {
  points: MonthlyTrendPoint[];
  privacyMode: boolean;
  currencySymbol: string;
}) {
  const hasAnyData = points.some((p) => p.income > 0 || p.spent > 0 || p.saved > 0);
  if (!hasAnyData) return null;

  const maxVal = Math.max(
    1,
    ...points.map((p) => Math.max(p.income, p.spent + p.saved)),
  );
  const svgW = 320;
  const svgH = 102;
  const topPad = 8;
  const bottomPad = 20;
  const plotH = svgH - topPad - bottomPad;
  const groupW = svgW / points.length;

  return (
    <div className="mt-4 rounded-2xl bg-slate-50/80 p-3 ring-1 ring-slate-200/70">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
          <BarChart3 className="h-3.5 w-3.5 text-teal-700" />
          <span>اتجاه آخر 6 شهور</span>
        </div>
        <div className="flex items-center gap-2.5 text-[10px] font-bold text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-xs bg-emerald-500" />
            مستلم
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-xs bg-rose-500" />
            مصروف
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-xs bg-blue-500" />
            تحويش
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="h-28 w-full overflow-visible"
        role="img"
        aria-label="رسم بياني لاتجاه آخر 6 شهور"
      >
        {/* Subtle horizontal baseline */}
        <line
          x1={4}
          y1={topPad + plotH}
          x2={svgW - 4}
          y2={topPad + plotH}
          stroke="#CBD5E1"
          strokeWidth={1}
        />

        {points.map((pt, idx) => {
          const cx = idx * groupW + groupW / 2;
          const incomeH = pt.income > 0 ? Math.max(3, (pt.income / maxVal) * plotH) : 0;
          const spentH = pt.spent > 0 ? Math.max(3, (pt.spent / maxVal) * plotH) : 0;
          const savedH = pt.saved > 0 ? Math.max(3, (pt.saved / maxVal) * plotH) : 0;
          const barW = 9;
          const isLatest = idx === points.length - 1;

          return (
            <g key={pt.monthKey}>
              <title>
                {privacyMode
                  ? `${pt.shortLabel}`
                  : `${pt.shortLabel}: مستلم ${formatNumber(pt.income)} ${currencySymbol} • مصروف ${formatNumber(pt.spent)} ${currencySymbol}${pt.saved > 0 ? ` • تحويش ${formatNumber(pt.saved)} ${currencySymbol}` : ''}`}
              </title>
              {incomeH > 0 && (
                <rect
                  x={cx - 14}
                  y={topPad + plotH - incomeH}
                  width={barW}
                  height={incomeH}
                  rx={3}
                  fill="#10B981"
                  opacity={isLatest ? 1 : 0.78}
                />
              )}
              {spentH > 0 && (
                <rect
                  x={cx - 3}
                  y={topPad + plotH - spentH}
                  width={barW}
                  height={spentH}
                  rx={3}
                  fill="#F43F5E"
                  opacity={isLatest ? 1 : 0.78}
                />
              )}
              {savedH > 0 && (
                <rect
                  x={cx + 8}
                  y={topPad + plotH - savedH}
                  width={barW - 2}
                  height={savedH}
                  rx={3}
                  fill="#3B82F6"
                  opacity={isLatest ? 1 : 0.78}
                />
              )}
              <text
                x={cx}
                y={svgH - 4}
                textAnchor="middle"
                fontSize={10}
                fontWeight={isLatest ? 800 : 600}
                fill={isLatest ? '#0F766E' : '#64748B'}
              >
                {pt.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AnalyticsCard({
  breakdown,
  totalSpent,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  categoryBudgets,
  sixMonthTrend = [],
  onSelectCategory,
}: AnalyticsCardProps) {
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [whatIfCatId, setWhatIfCatId] = useState<string>('');
  const [whatIfPct, setWhatIfPct] = useState<number>(20);
  if (totalSpent <= 0 || breakdown.length === 0) {
    return (
      <section
        aria-label="تحليل مصاريف الشهر"
        className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <PieChart className="h-4 w-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">تحليل مصاريف الشهر</h2>
        </div>
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center">
          <p className="text-sm font-semibold text-slate-600">
            مفيش مصروفات متسجلة في الشهر ده لسه
          </p>
          <p className="mt-1 text-xs text-slate-400">
            أول ما تسجلي أي مصروف هيظهرلك هنا رسم بياني وتوزيع النسب لكل بند
          </p>
        </div>
        <SixMonthTrendChart
          points={sixMonthTrend}
          privacyMode={privacyMode}
          currencySymbol={currencySymbol}
        />
      </section>
    );
  }

  const size = 168;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const segments = breakdown.map((row) => {
    const fraction = totalSpent > 0 ? row.total / totalSpent : 0;
    const dashLength = Math.max(0, fraction * circumference);
    const gap = breakdown.length > 1 ? Math.min(3, dashLength * 0.25) : 0;
    const visibleLength = Math.max(0, dashLength - gap);
    const segment = {
      row,
      dashArray: `${visibleLength} ${circumference - visibleLength}`,
      dashOffset: -cumulativeOffset,
    };
    cumulativeOffset += dashLength;
    return segment;
  });

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  return (
    <section
      aria-label="تحليل مصاريف الشهر"
      className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <PieChart className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">تحليل مصاريف الشهر</h2>
            <p className="text-[11px] text-slate-500">اضغطي على أي بند لتصفية السجل</p>
          </div>
        </div>

        {selectedCategoryId && (
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200 active:scale-95"
          >
            <span>عرض الكل</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Centered Donut Chart */}
      <div className="mt-4 flex justify-center">
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90 overflow-visible"
            role="img"
            aria-label="رسم بياني لتوزيع المصاريف"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />
            {segments.map(({ row, dashArray, dashOffset }) => {
              const isSelected = selectedCategoryId === row.category.id;
              const isDimmed = selectedCategoryId !== null && !isSelected;
              return (
                <circle
                  key={row.category.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={row.category.color}
                  strokeWidth={isSelected ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                  className="cursor-pointer transition-all duration-300"
                  style={{ opacity: isDimmed ? 0.3 : 1 }}
                  onClick={() =>
                    onSelectCategory(isSelected ? null : row.category.id)
                  }
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <span className="text-[11px] font-semibold text-slate-500">إجمالي المصروف</span>
            <span className="tabular-nums-clean mt-0.5 text-base font-extrabold text-slate-900">
              {mask(totalSpent)}
            </span>
          </div>
        </div>
      </div>

      {/* Category Breakdown List (Highest to Lowest) */}
      <div className="mt-5 space-y-2.5">
        {breakdown.map((row) => {
          const Icon = getCategoryIcon(row.category.icon);
          const isSelected = selectedCategoryId === row.category.id;
          const pctString = row.percentage.toFixed(1);
          const budgetCap = categoryBudgets[row.category.id] ?? 0;
          const hasCap = budgetCap > 0;
          const capRatio = hasCap ? (row.total / budgetCap) * 100 : 0;
          const isOverCap = hasCap && row.total > budgetCap;
          const isNearCap = hasCap && !isOverCap && capRatio >= 80;

          return (
            <button
              key={row.category.id}
              type="button"
              onClick={() => onSelectCategory(isSelected ? null : row.category.id)}
              className={`w-full rounded-2xl p-2.5 text-right transition-all active:scale-[0.99] ${
                isSelected
                  ? 'bg-teal-50/70 ring-2 ring-teal-600'
                  : 'bg-slate-50/70 hover:bg-slate-100/70 ring-1 ring-slate-200/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: row.category.softBg,
                      color: row.category.textColor,
                    }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {row.category.name}
                      </p>
                      {isOverCap && (
                        <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-700">
                          تجاوز السقف
                        </span>
                      )}
                      {isNearCap && (
                        <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                          اقترب من السقف
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {row.count} {row.count === 1 ? 'عملية' : 'عمليات'}
                      {hasCap && (
                        <span className="mr-1.5 font-semibold text-slate-500">
                          • السقف: {mask(budgetCap)}
                          {!privacyMode && ` • ${Math.round(capRatio)}%`}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-left">
                  <p className="tabular-nums-clean text-sm font-extrabold text-slate-900">
                    {mask(row.total)}
                  </p>
                  <p
                    className="tabular-nums-clean text-xs font-bold"
                    style={{ color: row.category.textColor }}
                  >
                    {pctString}%
                  </p>
                </div>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(2, hasCap ? capRatio : row.percentage))}%`,
                    backgroundColor: isOverCap
                      ? '#E11D48'
                      : isNearCap
                        ? '#F59E0B'
                        : row.category.color,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <SixMonthTrendChart
        points={sixMonthTrend}
        privacyMode={privacyMode}
        currencySymbol={currencySymbol}
      />

      {/* Compact What-If Savings Simulator */}
      {breakdown.length > 0 && (
        <div className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3">
          <button
            type="button"
            onClick={() => setWhatIfOpen((prev) => !prev)}
            className="flex w-full items-center justify-between text-right text-xs font-extrabold text-slate-700"
          >
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-teal-700" />
              <span>محاكي التوفير (ماذا لو قللت بند؟)</span>
            </span>
            {whatIfOpen ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {whatIfOpen && (() => {
            const activeRow =
              breakdown.find((r) => r.category.id === whatIfCatId) ?? breakdown[0];
            const monthlySaved = Math.round((activeRow.total * whatIfPct) / 100);
            const yearlySaved = monthlySaved * 12;
            return (
              <div className="mt-2.5 space-y-2 border-t border-slate-200/70 pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <select
                    value={activeRow.category.id}
                    onChange={(e) => setWhatIfCatId(e.target.value)}
                    aria-label="اختيار بند للمحاكاة"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                  >
                    {breakdown.map((row) => (
                      <option key={row.category.id} value={row.category.id}>
                        {row.category.name}
                      </option>
                    ))}
                  </select>
                  <span className="tabular-nums-clean shrink-0 rounded-xl bg-teal-50 px-2.5 py-1.5 text-xs font-extrabold text-teal-800">
                    -{whatIfPct}%
                  </span>
                </div>

                <input
                  type="range"
                  min={5}
                  max={40}
                  step={5}
                  value={whatIfPct}
                  onChange={(e) => setWhatIfPct(Number(e.target.value))}
                  aria-label="نسبة التوفير"
                  className="w-full accent-teal-700"
                />

                <p className="text-[11px] font-medium text-slate-600">
                  لو قللتِ «{activeRow.category.name}» بنسبة{' '}
                  <strong>{whatIfPct}%</strong> هتوفرِ{' '}
                  <strong className="tabular-nums-clean text-emerald-700">
                    {mask(monthlySaved)}/شهر
                  </strong>{' '}
                  (حوالي{' '}
                  <strong className="tabular-nums-clean text-teal-800">
                    {mask(yearlySaved)}
                  </strong>{' '}
                  في السنة).
                </p>
              </div>
            );
          })()}
        </div>
      )}
    </section>
  );
}
````

## `src/components/LedgerList.tsx`

````tsx
import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  Camera,
  Clock,
  PiggyBank,
  ReceiptText,
  Search,
  X,
} from 'lucide-react';
import {
  getCategoryIcon,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import { getCurrencyByCode } from '../constants/currencies';
import type { Transaction } from '../db/database';
import {
  formatDateHeaderArabic,
  formatEGP,
  formatNumber,
  formatTimeArabic,
  normalizeArabicText,
  toLocalDateKey,
} from '../utils/format';
import { resolveExpenseCategoryId } from '../utils/summary';
import type { ExpenseClassifier } from '../utils/classifier';
import { evaluateNaturalLanguageQuery } from '../utils/naturalSearch';

export type LedgerFilterTab = 'all' | 'expense' | 'income';

interface LedgerListProps {
  transactions: Transaction[];
  allTransactions?: Transaction[];
  categories?: ExpenseCategory[];
  categoriesMap: Map<string, ExpenseCategory>;
  classifier?: ExpenseClassifier;
  currentMonthKey?: string;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  receiptTxIds: Set<number>;
  onClearCategoryFilter: () => void;
  onEditTransaction: (tx: Transaction) => void;
}

export function LedgerList({
  transactions,
  allTransactions = transactions,
  categories = [],
  categoriesMap,
  classifier,
  currentMonthKey,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  receiptTxIds,
  onClearCategoryFilter,
  onEditTransaction,
}: LedgerListProps) {
  const [filterTab, setFilterTab] = useState<LedgerFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllPeriodMatches, setShowAllPeriodMatches] = useState(true);

  const naturalAnswer = useMemo(
    () =>
      evaluateNaturalLanguageQuery({
        rawQuery: searchQuery,
        allTransactions,
        categories,
        categoriesMap,
        classifier,
        currentMonthKey,
      }),
    [
      searchQuery,
      allTransactions,
      categories,
      categoriesMap,
      classifier,
      currentMonthKey,
    ],
  );

  const filteredTransactions = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    const sourceList =
      naturalAnswer && showAllPeriodMatches ? allTransactions : transactions;
    const matchedIdsSet = naturalAnswer
      ? new Set(naturalAnswer.matchedTransactionIds)
      : null;

    return [...sourceList]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .filter((tx) => {
        if (selectedCategoryId) {
          if (
            tx.type !== 'expense' ||
            resolveExpenseCategoryId(tx.categoryId, categoriesMap) !== selectedCategoryId
          ) {
            return false;
          }
        }
        if (filterTab === 'expense' && tx.type !== 'expense') return false;
        if (filterTab === 'income' && tx.type !== 'income') return false;

        if (matchedIdsSet) {
          if (!showAllPeriodMatches) return true;
          return tx.id !== undefined && matchedIdsSet.has(tx.id);
        }

        if (q) {
          const catName =
            tx.type === 'expense'
              ? (categoriesMap.get(
                  resolveExpenseCategoryId(tx.categoryId, categoriesMap),
                )?.name ?? MISC_CATEGORY.name)
              : 'استلام مصروف';
          const method = tx.paymentMethod ?? '';
          const note = tx.note ?? '';
          const haystack = normalizeArabicText(`${catName} ${method} ${note}`);
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
  }, [
    transactions,
    allTransactions,
    selectedCategoryId,
    filterTab,
    searchQuery,
    categoriesMap,
    naturalAnswer,
    showAllPeriodMatches,
  ]);

  const groupedByDate = useMemo(() => {
    const groups = new Map<
      string,
      { dateKey: string; items: Transaction[]; daySpent: number; dayIncome: number }
    >();

    for (const tx of filteredTransactions) {
      const dateKey = toLocalDateKey(tx.timestamp);
      const isRealExpense =
        tx.type === 'expense' && tx.categoryId !== SAVINGS_CATEGORY_ID;
      const isRealIncome =
        tx.type === 'income' && tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD;
      const spentDelta = isRealExpense ? tx.amount : 0;
      const incomeDelta = isRealIncome ? tx.amount : 0;

      const existing = groups.get(dateKey);
      if (existing) {
        existing.items.push(tx);
        existing.daySpent += spentDelta;
        existing.dayIncome += incomeDelta;
      } else {
        groups.set(dateKey, {
          dateKey,
          items: [tx],
          daySpent: spentDelta,
          dayIncome: incomeDelta,
        });
      }
    }

    return Array.from(groups.values());
  }, [filteredTransactions]);

  const activeCategory = selectedCategoryId
    ? categoriesMap.get(selectedCategoryId)
    : undefined;

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  return (
    <section
      aria-label="سجل المصاريف والمبالغ المستلمة"
      className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ReceiptText className="h-4 w-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">
            سجل المصاريف والمبالغ المستلمة
          </h2>
        </div>
        <span className="tabular-nums-clean rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
          {filteredTransactions.length}
        </span>
      </div>

      {/* Selected Category Filter Chip */}
      {activeCategory && (
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-teal-50 px-3 py-2 ring-1 ring-teal-200">
          <span className="text-xs font-bold text-teal-900">
            تصفية البند: {activeCategory.name}
          </span>
          <button
            type="button"
            onClick={onClearCategoryFilter}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-teal-800 shadow-xs active:scale-95"
          >
            <span>عرض الكل</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100/90 p-1">
        {(
          [
            { id: 'all', label: 'الكل' },
            { id: 'expense', label: 'المصاريف' },
            { id: 'income', label: 'المستلم' },
          ] as const
        ).map((tab) => {
          const active = filterTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`rounded-xl py-2 text-xs font-extrabold transition-all ${
                active
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search Box */}
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحثي أو اسألي: صرفنا كام على الفراخ الشهر اللي فات؟"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-2.5 pr-10 pl-9 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="مسح البحث"
            onClick={() => setSearchQuery('')}
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Natural-Language Query Answer Card */}
      {naturalAnswer && (
        <div className="mt-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-extrabold text-teal-950">
              {naturalAnswer.topicLabel} — {naturalAnswer.periodLabel}
            </span>
            <span className="tabular-nums-clean text-sm font-extrabold text-teal-800">
              {mask(naturalAnswer.totalSpent)}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-teal-800/90">
              عدد العمليات: {naturalAnswer.count}
              {naturalAnswer.previousTotal !== null &&
                naturalAnswer.previousTotal > 0 && (
                  <span className="mr-2">
                    • مقارنة بالفترة السابقة: {mask(naturalAnswer.previousTotal)}
                  </span>
                )}
            </p>
            <button
              type="button"
              onClick={() => setShowAllPeriodMatches((prev) => !prev)}
              className="rounded-lg bg-white/90 px-2 py-1 text-[10px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-white active:scale-95"
            >
              {showAllPeriodMatches
                ? 'عرض سجل الشهر كاملاً'
                : 'عرض العمليات المكوّنة للإجابة'}
            </button>
          </div>
        </div>
      )}

      {/* Grouped Entries */}
      {groupedByDate.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
          <p className="text-sm font-bold text-slate-600">
            {transactions.length === 0
              ? 'السجل فاضي في الشهر ده'
              : 'مفيش نتائج مطابقة للبحث أو التصفية'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {transactions.length === 0
              ? 'اضغطي على "تسجيل مصروف" أو "استلام مصروف" فوق للبدء'
              : 'جربي مسح كلمة البحث أو اختيار "الكل"'}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {groupedByDate.map((group) => (
            <div key={group.dateKey}>
              {/* Date Group Header */}
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-extrabold text-slate-600">
                  {formatDateHeaderArabic(group.dateKey)}
                </span>
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  {group.dayIncome > 0 && (
                    <span className="tabular-nums-clean text-emerald-700">
                      {privacyMode ? '+ ••••' : `+ ${formatEGP(group.dayIncome, currencySymbol)}`}
                    </span>
                  )}
                  {group.daySpent > 0 && (
                    <span className="tabular-nums-clean text-rose-600">
                      {privacyMode ? '- ••••' : `- ${formatEGP(group.daySpent, currencySymbol)}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/40">
                {group.items.map((tx) => {
                  const isIncome = tx.type === 'income';
                  const isSavingsWithdraw =
                    isIncome && tx.paymentMethod === SAVINGS_WITHDRAW_METHOD;
                  const cat = tx.categoryId
                    ? categoriesMap.get(
                        resolveExpenseCategoryId(tx.categoryId, categoriesMap),
                      )
                    : undefined;
                  const Icon = isSavingsWithdraw
                    ? PiggyBank
                    : isIncome
                      ? ArrowDownLeft
                      : getCategoryIcon(cat?.icon);

                  return (
                    <button
                      key={tx.id ?? tx.timestamp}
                      type="button"
                      onClick={() => onEditTransaction(tx)}
                      className="flex w-full items-center justify-between gap-3 bg-white px-3.5 py-3 text-right transition-colors hover:bg-slate-50/80 active:bg-slate-100/70"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                          style={
                            isSavingsWithdraw
                              ? { backgroundColor: '#EFF6FF', color: '#1D4ED8' }
                              : isIncome
                                ? { backgroundColor: '#ECFDF5', color: '#059669' }
                                : {
                                    backgroundColor: cat?.softBg ?? '#F1F5F9',
                                    color: cat?.textColor ?? '#334155',
                                  }
                          }
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-sm font-bold text-slate-900">
                              {isSavingsWithdraw
                                ? 'سحب من التحويش'
                                : isIncome
                                  ? 'استلام مصروف'
                                  : (cat?.name ?? 'مصروف')}
                            </span>
                            {isIncome && tx.paymentMethod && !isSavingsWithdraw && (
                              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                {tx.paymentMethod}
                              </span>
                            )}
                          </div>

                          {tx.note && (
                            <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                              {tx.note}
                            </p>
                          )}

                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span className="tabular-nums-clean">
                                {formatTimeArabic(tx.timestamp)}
                              </span>
                            </span>
                            {tx.foreignAmount && tx.foreignCurrency && (
                              <span className="tabular-nums-clean rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                {privacyMode
                                  ? `•••• ${getCurrencyByCode(tx.foreignCurrency).symbol}`
                                  : `${formatNumber(tx.foreignAmount)} ${getCurrencyByCode(tx.foreignCurrency).symbol} × ${tx.exchangeRate}`}
                              </span>
                            )}
                            {tx.id !== undefined && receiptTxIds.has(tx.id) && (
                              <span
                                title="مرفق صورة فاتورة"
                                className="inline-flex items-center gap-0.5 rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-700"
                              >
                                <Camera className="h-2.5 w-2.5" />
                                <span>فاتورة</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-left">
                        <span
                          dir="ltr"
                          className={`tabular-nums-clean text-sm font-extrabold ${
                            isIncome ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {privacyMode
                            ? `•••• ${currencySymbol}`
                            : `${isIncome ? '+' : '-'} ${formatEGP(tx.amount, currencySymbol)}`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
````

## `src/components/TransactionModal.tsx`

````tsx
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CalendarClock,
  Camera,
  Check,
  Coins,
  PiggyBank,
  Plus,
  Sparkles,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import {
  getCategoryIcon,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import {
  getCurrencyByCode,
  SUPPORTED_CURRENCIES,
  type CurrencyOption,
} from '../constants/currencies';
import {
  addTransaction,
  db,
  deleteReceipt,
  deleteTransaction,
  getReceipt,
  saveReceipt,
  setSetting,
  SETTINGS_KEYS,
  toMonthKeyFromIso,
  updateTransaction,
  type RecurringBill,
  type Transaction,
  type TransactionType,
  type UserClassificationRule,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import {
  evaluateAmountExpression,
  formatDateTimeFullArabic,
  formatEGP,
  formatMonthArabic,
  fromLocalDateTimeInputValue,
  parseNumericInput,
  sanitizeLiveNumericInput,
  toLocalDateTimeInputValue,
} from '../utils/format';
import { compressReceiptImage } from '../utils/imageCompress';
import { computeSavingsBalanceAt } from '../utils/summary';
import type { ExpenseClassifier } from '../utils/classifier';
import {
  extractReceiptWithGemini,
  hasGeminiApiKey,
} from '../utils/geminiReceipt';
import {
  checkAmountAnomaly,
  checkDuplicateExpense,
  checkFxRateDrift,
} from '../utils/guards';

export interface QuickNoteSuggestion {
  note: string;
  categoryId?: string;
  paymentMethod?: string;
}

interface TransactionModalProps {
  isOpen: boolean;
  mode: TransactionType;
  categories: ExpenseCategory[];
  editingTransaction: Transaction | null;
  initialCategoryId?: string | null;
  initialPaymentMethod?: string | null;
  initialNote?: string | null;
  initialAmount?: number | null;
  initialRecurringBillId?: string | null;
  recurringBills?: RecurringBill[];
  quickNotes?: QuickNoteSuggestion[];
  classifier?: ExpenseClassifier;
  allExpenseTransactions?: Transaction[];
  exchangeRateUpdatedAt?: Record<string, string>;
  classificationRules?: UserClassificationRule[];
  availableSavings: number;
  currency: CurrencyOption;
  exchangeRates: Record<string, number>;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onDeleted?: (deletedTx: Transaction, receiptBlob?: Blob) => void;
}

export function TransactionModal({
  isOpen,
  mode,
  categories,
  editingTransaction,
  initialCategoryId,
  initialPaymentMethod,
  initialNote,
  initialAmount,
  initialRecurringBillId,
  recurringBills = [],
  quickNotes = [],
  classifier,
  allExpenseTransactions = [],
  exchangeRateUpdatedAt = {},
  classificationRules = [],
  availableSavings,
  currency,
  exchangeRates,
  onClose,
  onSuccess,
  onDeleted,
}: TransactionModalProps) {
  const isEditing = Boolean(editingTransaction?.id);
  const activeType: TransactionType = editingTransaction?.type ?? mode;

  const [amountText, setAmountText] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [note, setNote] = useState('');
  const [activeRecurringBillId, setActiveRecurringBillId] = useState<
    string | undefined
  >(undefined);

  // Multi-currency conversion state
  const [showFxPicker, setShowFxPicker] = useState(false);
  const [fxCurrencyCode, setFxCurrencyCode] = useState<string>(currency.code);
  const [fxRateText, setFxRateText] = useState<string>('');

  // Receipt photo state
  const [receiptBlob, setReceiptBlob] = useState<Blob | null>(null);
  const [receiptPreviewUrl, setReceiptPreviewUrl] = useState<string | null>(null);
  const [receiptRemoved, setReceiptRemoved] = useState(false);
  const [receiptLightboxOpen, setReceiptLightboxOpen] = useState(false);
  const [isCompressingReceipt, setIsCompressingReceipt] = useState(false);
  const [isScanningReceipt, setIsScanningReceipt] = useState(false);
  const [receiptScanMsg, setReceiptScanMsg] = useState<string | null>(null);

  const [dateTimeLocal, setDateTimeLocal] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [manualCategorySelected, setManualCategorySelected] = useState(false);
  const [autoSuggestedBadge, setAutoSuggestedBadge] = useState<string | null>(null);
  const [guardWarning, setGuardWarning] = useState<{
    message: string;
    keepOpenForNext: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const amountInputRef = useRef<HTMLInputElement>(null);
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const initialReceiptBlobRef = useRef<Blob | null>(null);
  const scanAbortRef = useRef<AbortController | null>(null);

  const setPreviewFromBlob = useCallback((blob: Blob | null) => {
    setReceiptPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return blob ? URL.createObjectURL(blob) : null;
    });
  }, []);

  useEffect(() => {
    return () => {
      scanAbortRef.current?.abort();
      setReceiptPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    if (editingTransaction) {
      const hasFx =
        Boolean(editingTransaction.foreignCurrency) &&
        Boolean(editingTransaction.foreignAmount) &&
        Boolean(editingTransaction.exchangeRate) &&
        editingTransaction.foreignCurrency !== currency.code;

      setAmountText(
        hasFx
          ? String(editingTransaction.foreignAmount)
          : String(editingTransaction.amount),
      );
      setCategoryId(editingTransaction.categoryId ?? categories[0]?.id ?? '');
      setPaymentMethod(editingTransaction.paymentMethod ?? PAYMENT_METHODS[0]);
      setNote(editingTransaction.note ?? '');
      setActiveRecurringBillId(editingTransaction.recurringBillId);
      setDateTimeLocal(toLocalDateTimeInputValue(editingTransaction.timestamp));
      setShowDatePicker(true);

      setShowFxPicker(hasFx);
      setFxCurrencyCode(
        hasFx ? editingTransaction.foreignCurrency! : currency.code,
      );
      setFxRateText(hasFx ? String(editingTransaction.exchangeRate) : '');

      setReceiptBlob(null);
      setReceiptRemoved(false);
      setReceiptLightboxOpen(false);
      initialReceiptBlobRef.current = null;
      setPreviewFromBlob(null);

      if (editingTransaction.id !== undefined) {
        void getReceipt(editingTransaction.id).then((rec) => {
          if (cancelled || !rec) return;
          initialReceiptBlobRef.current = rec.blob;
          setReceiptBlob(rec.blob);
          setPreviewFromBlob(rec.blob);
        });
      }
    } else {
      setAmountText(initialAmount && initialAmount > 0 ? String(initialAmount) : '');
      setCategoryId(initialCategoryId || categories[0]?.id || '');
      setPaymentMethod(initialPaymentMethod || PAYMENT_METHODS[0]);
      setNote(initialNote || '');
      setActiveRecurringBillId(initialRecurringBillId || undefined);
      setDateTimeLocal(toLocalDateTimeInputValue(new Date().toISOString()));
      setShowDatePicker(mode === 'income');

      setShowFxPicker(false);
      setFxCurrencyCode(currency.code);
      setFxRateText('');

      setReceiptBlob(null);
      setReceiptRemoved(false);
      setReceiptLightboxOpen(false);
      initialReceiptBlobRef.current = null;
      setPreviewFromBlob(null);
    }

    setConfirmDelete(false);
    setConfirmDiscard(false);
    setManualCategorySelected(Boolean(editingTransaction || initialCategoryId));
    setAutoSuggestedBadge(null);
    setGuardWarning(null);
    setIsScanningReceipt(false);
    setReceiptScanMsg(null);
    setErrorMsg(null);
    setIsSaving(false);

    if (!editingTransaction) {
      const timer = setTimeout(() => {
        amountInputRef.current?.focus();
      }, 80);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }
    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    editingTransaction,
    mode,
    categories,
    initialCategoryId,
    initialPaymentMethod,
    initialNote,
    initialAmount,
    initialRecurringBillId,
    currency.code,
    setPreviewFromBlob,
  ]);

  const isExpense = activeType === 'expense';
  const isSavingsDeposit = isExpense && categoryId === SAVINGS_CATEGORY_ID;
  const isSavingsWithdraw =
    !isExpense && paymentMethod === SAVINGS_WITHDRAW_METHOD;
  const allowFxConversion = !isSavingsDeposit && !isSavingsWithdraw;
  const isForeignActive = allowFxConversion && fxCurrencyCode !== currency.code;
  const inputCurrency = isForeignActive
    ? getCurrencyByCode(fxCurrencyCode)
    : currency;

  const allTxsForSavings = useLiveQuery(
    () =>
      isOpen && isSavingsWithdraw
        ? db.transactions.toArray()
        : Promise.resolve<Transaction[] | undefined>(undefined),
    [isOpen, isSavingsWithdraw],
  );

  const currentIsoPreview = fromLocalDateTimeInputValue(dateTimeLocal);

  const maxWithdrawableSavings =
    allTxsForSavings !== undefined
      ? computeSavingsBalanceAt(
          allTxsForSavings,
          currentIsoPreview,
          editingTransaction?.id,
        )
      : editingTransaction?.type === 'income' &&
          editingTransaction.paymentMethod === SAVINGS_WITHDRAW_METHOD
        ? availableSavings + editingTransaction.amount
        : availableSavings;

  const initialEditHasFx =
    Boolean(editingTransaction?.foreignCurrency) &&
    Boolean(editingTransaction?.foreignAmount) &&
    Boolean(editingTransaction?.exchangeRate) &&
    editingTransaction?.foreignCurrency !== currency.code;
  const initialCategoryValue =
    initialCategoryId || categories[0]?.id || '';
  const initialPaymentValue = initialPaymentMethod || PAYMENT_METHODS[0];

  const isDirty = isEditing
    ? amountText.trim() !==
        String(
          initialEditHasFx
            ? editingTransaction?.foreignAmount
            : (editingTransaction?.amount ?? ''),
        ) ||
      note.trim() !== (editingTransaction?.note ?? '').trim() ||
      categoryId !== (editingTransaction?.categoryId ?? categories[0]?.id ?? '') ||
      paymentMethod !== (editingTransaction?.paymentMethod ?? PAYMENT_METHODS[0]) ||
      dateTimeLocal !==
        toLocalDateTimeInputValue(editingTransaction?.timestamp ?? '') ||
      fxCurrencyCode !==
        (initialEditHasFx ? editingTransaction!.foreignCurrency! : currency.code) ||
      fxRateText.trim() !==
        (initialEditHasFx ? String(editingTransaction?.exchangeRate ?? '') : '') ||
      activeRecurringBillId !== editingTransaction?.recurringBillId ||
      receiptRemoved ||
      (receiptBlob !== null && receiptBlob !== initialReceiptBlobRef.current)
    : amountText.trim() !==
        (initialAmount && initialAmount > 0 ? String(initialAmount) : '') ||
      note.trim() !== (initialNote ?? '').trim() ||
      categoryId !== initialCategoryValue ||
      paymentMethod !== initialPaymentValue ||
      fxCurrencyCode !== currency.code ||
      fxRateText.trim() !== '' ||
      activeRecurringBillId !== (initialRecurringBillId || undefined) ||
      receiptBlob !== null;

  const handleAttemptClose = useCallback(() => {
    if (receiptLightboxOpen) {
      setReceiptLightboxOpen(false);
      return;
    }
    if (isSaving) return;
    if (isDirty && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    scanAbortRef.current?.abort();
    onClose();
  }, [receiptLightboxOpen, isSaving, isDirty, confirmDiscard, onClose]);

  useModalBehavior(isOpen, handleAttemptClose);

  if (!isOpen) return null;

  const hasPlusExpr = amountText.includes('+');
  const evaluatedInputAmount = evaluateAmountExpression(amountText);
  const parsedRate = parseNumericInput(fxRateText);
  const convertedPrimaryAmount =
    isForeignActive &&
    Number.isFinite(evaluatedInputAmount) &&
    Number.isFinite(parsedRate) &&
    parsedRate > 0
      ? Math.round(evaluatedInputAmount * parsedRate * 100) / 100
      : Number.NaN;

  const selectFxCurrency = (nextCode: string) => {
    setFxCurrencyCode(nextCode);
    if (nextCode === currency.code) {
      setFxRateText('');
    } else {
      const rateKey = `${nextCode}->${currency.code}`;
      const savedRate = exchangeRates[rateKey];
      setFxRateText(savedRate && savedRate > 0 ? String(savedRate) : '');
    }
    if (errorMsg) setErrorMsg(null);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = sanitizeLiveNumericInput(e.target.value, isExpense);
    setAmountText(cleaned);
    if (confirmDiscard) setConfirmDiscard(false);
    if (guardWarning) setGuardWarning(null);
    if (errorMsg) setErrorMsg(null);
  };

  const handleReceiptSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsCompressingReceipt(true);
    setErrorMsg(null);
    try {
      const compressed = await compressReceiptImage(file);
      setReceiptBlob(compressed);
      setReceiptRemoved(false);
      setReceiptScanMsg(null);
      setPreviewFromBlob(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر تحميل صورة الفاتورة',
      );
    } finally {
      setIsCompressingReceipt(false);
    }
  };

  const handleExtractReceiptWithGemini = async () => {
    if (!receiptBlob || isScanningReceipt) return;
    scanAbortRef.current?.abort();
    const controller = new AbortController();
    scanAbortRef.current = controller;
    setIsScanningReceipt(true);
    setErrorMsg(null);
    setReceiptScanMsg(null);
    try {
      const result = await extractReceiptWithGemini({
        blob: receiptBlob,
        categories,
        currencySymbol: currency.symbol,
        signal: controller.signal,
      });
      if (result.amount !== null) {
        setAmountText(String(result.amount));
      }
      if (result.note) {
        setNote(result.note);
      }
      if (result.categoryId && isExpense) {
        setCategoryId(result.categoryId);
        setManualCategorySelected(true);
        setAutoSuggestedBadge('مقروء من الفاتورة');
      }
      setReceiptScanMsg('تمت قراءة الفاتورة بنجاح — راجعي البيانات ثم احفظي ✓');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر قراءة الفاتورة',
      );
    } finally {
      setIsScanningReceipt(false);
    }
  };

  const saveEntry = async (keepOpenForNext: boolean, bypassGuard = false) => {
    const rawAmount = evaluateAmountExpression(amountText);
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
      setErrorMsg('اكتبي مبلغ صحيح أكبر من صفر');
      amountInputRef.current?.focus();
      return;
    }

    let finalPrimaryAmount = rawAmount;
    let fxMeta:
      | { foreignAmount: number; foreignCurrency: string; exchangeRate: number }
      | undefined;

    if (isForeignActive) {
      if (!Number.isFinite(parsedRate) || parsedRate <= 0) {
        setErrorMsg(`اكتبي سعر صرف صحيح للـ ${inputCurrency.shortName}`);
        return;
      }
      finalPrimaryAmount = Math.round(rawAmount * parsedRate * 100) / 100;
      if (!Number.isFinite(finalPrimaryAmount) || finalPrimaryAmount <= 0) {
        setErrorMsg('المبلغ المحوّل غير صالح');
        return;
      }
      fxMeta = {
        foreignAmount: rawAmount,
        foreignCurrency: fxCurrencyCode,
        exchangeRate: Math.round(parsedRate * 10000) / 10000,
      };
    }

    if (isExpense && !categoryId) {
      setErrorMsg('اختاري بند المصروف أولاً');
      return;
    }

    if (!bypassGuard && isForeignActive && fxMeta) {
      const fxDrift = checkFxRateDrift({
        foreignCurrency: fxMeta.foreignCurrency,
        primaryCurrencyCode: currency.code,
        exchangeRate: fxMeta.exchangeRate,
        savedRates: exchangeRates,
      });
      if (fxDrift) {
        setGuardWarning({
          message: `سعر الصرف المدخل (${fxMeta.exchangeRate}) يختلف بنسبة ${fxDrift.diffPercent}% عن السعر المحفوظ سابقاً (${fxDrift.savedRate}) — هل السعر صحيح؟`,
          keepOpenForNext,
        });
        return;
      }
    }

    const isoTimestamp = fromLocalDateTimeInputValue(dateTimeLocal);

    if (!bypassGuard && isExpense && allExpenseTransactions.length > 0) {
      const catName =
        categories.find((c) => c.id === categoryId)?.name ?? 'هذا البند';
      const dup = checkDuplicateExpense({
        amount: finalPrimaryAmount,
        categoryId,
        note,
        timestampIso: isoTimestamp,
        recentTransactions: allExpenseTransactions,
        excludeTxId: editingTransaction?.id,
      });
      if (dup) {
        setGuardWarning({
          message: `سجّلتي ${formatEGP(finalPrimaryAmount, currency.symbol)} (${catName}) من ${dup.minutesAgo === 1 ? 'دقيقة' : `${dup.minutesAgo} دقائق`} — هل دي عملية جديدة؟`,
          keepOpenForNext,
        });
        return;
      }

      const anomaly = checkAmountAnomaly({
        amount: finalPrimaryAmount,
        categoryId,
        historicalTransactions: allExpenseTransactions,
        excludeTxId: editingTransaction?.id,
      });
      if (anomaly) {
        setGuardWarning({
          message: `المبلغ ده أكبر بـ ${anomaly.ratio} أضعاف المعتاد لبند «${catName}» (${formatEGP(anomaly.medianAmount, currency.symbol)}) — هل المبلغ صحيح بدون صفر زائد؟`,
          keepOpenForNext,
        });
        return;
      }
    }

    setGuardWarning(null);
    setIsSaving(true);
    setErrorMsg(null);

    try {

      if (isSavingsWithdraw) {
        const latestTxs = await db.transactions.toArray();
        const exactAvailable = computeSavingsBalanceAt(
          latestTxs,
          isoTimestamp,
          editingTransaction?.id,
        );
        if (finalPrimaryAmount > exactAvailable) {
          setErrorMsg(
            exactAvailable <= 0
              ? `رصيد التحويش في هذا التاريخ هو 0 ${currency.symbol} — أضيفي تحويشاً قبله أولاً`
              : `الحد الأقصى المتاح للسحب في هذا التاريخ هو ${formatEGP(exactAvailable, currency.symbol)}`,
          );
          setIsSaving(false);
          amountInputRef.current?.focus();
          return;
        }
      }

      if (fxMeta) {
        const rateKey = `${fxMeta.foreignCurrency}->${currency.code}`;
        if (exchangeRates[rateKey] !== fxMeta.exchangeRate) {
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, {
            ...exchangeRates,
            [rateKey]: fxMeta.exchangeRate,
          });
        }
        await setSetting(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT, {
          ...exchangeRateUpdatedAt,
          [rateKey]: new Date().toISOString(),
        });
      }

      if (isEditing && editingTransaction?.id !== undefined) {
        const txId = editingTransaction.id;
        const nextMonthKey = toMonthKeyFromIso(isoTimestamp);
        await updateTransaction(txId, {
          type: activeType,
          amount: finalPrimaryAmount,
          categoryId: isExpense ? categoryId : undefined,
          paymentMethod: !isExpense ? paymentMethod : undefined,
          recurringBillId: isExpense ? activeRecurringBillId : undefined,
          foreignAmount: fxMeta?.foreignAmount,
          foreignCurrency: fxMeta?.foreignCurrency,
          exchangeRate: fxMeta?.exchangeRate,
          note,
          timestamp: isoTimestamp,
        });

        if (receiptRemoved) {
          await deleteReceipt(txId);
        } else if (
          receiptBlob &&
          receiptBlob !== initialReceiptBlobRef.current
        ) {
          await saveReceipt(txId, receiptBlob);
        }

        onSuccess(
          nextMonthKey !== editingTransaction.monthKey
            ? `تم حفظ التعديلات ونقل العملية لشهر ${formatMonthArabic(nextMonthKey)} ✓`
            : 'تم حفظ التعديلات بنجاح ✓',
        );
        onClose();
        return;
      }

      const createdId = await addTransaction({
        type: activeType,
        amount: finalPrimaryAmount,
        categoryId: isExpense ? categoryId : undefined,
        paymentMethod: !isExpense ? paymentMethod : undefined,
        recurringBillId: isExpense ? activeRecurringBillId : undefined,
        foreignAmount: fxMeta?.foreignAmount,
        foreignCurrency: fxMeta?.foreignCurrency,
        exchangeRate: fxMeta?.exchangeRate,
        note,
        timestamp: isoTimestamp,
      });

      if (receiptBlob) {
        await saveReceipt(createdId, receiptBlob);
      }

      if (keepOpenForNext && isExpense) {
        onSuccess('تم حفظ المصروف — سجلي اللي بعده ✓');
        setAmountText('');
        setNote('');
        setActiveRecurringBillId(undefined);
        setReceiptBlob(null);
        setReceiptRemoved(false);
        setPreviewFromBlob(null);
        setConfirmDiscard(false);
        setIsSaving(false);
        setTimeout(() => {
          amountInputRef.current?.focus();
        }, 40);
        return;
      }

      onSuccess(
        isSavingsDeposit
          ? 'تم حجز المبلغ في صندوق التحويش ✓'
          : isSavingsWithdraw
            ? 'تم السحب من التحويش وإضافته للرصيد ✓'
            : isExpense
              ? 'تم تسجيل المصروف بنجاح ✓'
              : 'تمت إضافة الرصيد بنجاح ✓',
      );
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء الحفظ');
      setIsSaving(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void saveEntry(false);
  };

  const handleDelete = async () => {
    if (!editingTransaction?.id) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setIsSaving(true);
    try {
      const deletedCopy: Transaction = { ...editingTransaction };
      const savedReceipt =
        initialReceiptBlobRef.current ?? receiptBlob ?? undefined;
      await deleteTransaction(editingTransaction.id);
      if (onDeleted) {
        onDeleted(deletedCopy, savedReceipt);
      } else {
        onSuccess('تم حذف العملية بنجاح');
      }
      onClose();
    } catch {
      setErrorMsg('تعذر حذف العملية');
      setIsSaving(false);
    }
  };

  const quickFxCodes = [currency.code, 'SAR', 'USD'].filter(
    (code, index, arr) => arr.indexOf(code) === index,
  );
  const otherFxCurrencies = SUPPORTED_CURRENCIES.filter(
    (c) => !quickFxCodes.includes(c.code),
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isExpense ? 'تسجيل مصروف' : 'استلام مصروف'}
      onClick={handleAttemptClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Unsaved Changes Guard Banner */}
        {confirmDiscard && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3">
            <span className="text-xs font-bold text-amber-900">
              يوجد بيانات غير محفوظة — إغلاق بدون حفظ؟
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-extrabold text-white active:scale-95"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
              >
                متابعة
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                isExpense
                  ? 'bg-teal-50 text-teal-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Wallet className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isEditing
                  ? isExpense
                    ? 'تعديل المصروف'
                    : 'تعديل المبلغ المستلم'
                  : isSavingsDeposit
                    ? 'حجز مبلغ للتحويش والادخار'
                    : isSavingsWithdraw
                      ? 'سحب من صندوق التحويش'
                      : isExpense
                        ? 'تسجيل مصروف جديد'
                        : 'استلام مصروف (إضافة رصيد)'}
              </h3>
              <p className="text-xs text-slate-500">
                {isSavingsDeposit
                  ? 'يُخصم من متاح الشهر ويُضاف إلى رصيد التحويش المتراكم'
                  : isSavingsWithdraw
                    ? 'يُخصم من التحويش ويُضاف إلى رصيد الشهر الحالي'
                    : isExpense
                      ? 'اكتبي المبلغ (أو اجمعي مثل 35+40) واختاري البند'
                      : 'سجلي المبلغ بالعملة المحلية أو المحوّل من الريال/الدولار'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAttemptClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Amount Input */}
          <div
            className={`rounded-2xl border-2 p-3.5 transition-colors ${
              errorMsg
                ? 'border-rose-400 bg-rose-50/40'
                : isExpense
                  ? 'border-teal-600/25 bg-teal-50/30 focus-within:border-teal-600'
                  : 'border-emerald-600/25 bg-emerald-50/30 focus-within:border-emerald-600'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <label
                htmlFor="tx-amount"
                className="block text-xs font-bold text-slate-500"
              >
                {isExpense
                  ? `المبلغ المدفوع (${inputCurrency.symbol})`
                  : `المبلغ المستلم (${inputCurrency.symbol})`}
              </label>

              <div className="flex items-center gap-1.5">
                {allowFxConversion && (
                  <button
                    type="button"
                    onClick={() => setShowFxPicker((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ring-1 active:scale-95 ${
                      isForeignActive || showFxPicker
                        ? 'bg-amber-50 text-amber-800 ring-amber-300'
                        : 'bg-white text-slate-600 ring-slate-200'
                    }`}
                  >
                    <Coins className="h-3 w-3" />
                    <span>{isForeignActive ? inputCurrency.code : 'عملة أخرى'}</span>
                  </button>
                )}

                {isExpense && (
                  <button
                    type="button"
                    onClick={() => {
                      if (amountText && !amountText.endsWith('+')) {
                        setAmountText((prev) => `${prev}+`);
                      }
                      amountInputRef.current?.focus();
                    }}
                    className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-teal-800 ring-1 ring-teal-200 active:scale-95"
                  >
                    {hasPlusExpr ? '+ رقم آخر' : '+ جمع أكثر من طلب'}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-1 flex items-center gap-2">
              <input
                ref={amountInputRef}
                id="tx-amount"
                type="text"
                inputMode="decimal"
                maxLength={24}
                placeholder={isExpense ? '0 أو 35+40' : '0'}
                value={amountText}
                onChange={handleAmountChange}
                className="tabular-nums-clean w-full bg-transparent text-3xl font-extrabold text-slate-900 placeholder:text-slate-300 focus:outline-none"
              />
              <span className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-sm font-extrabold text-slate-600 shadow-xs ring-1 ring-slate-200/70">
                {inputCurrency.symbol}
              </span>
            </div>

            {hasPlusExpr && (
              <div className="mt-2 flex items-center justify-between rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold ring-1 ring-teal-200/80">
                <span className="text-slate-500">حاسبة السوق السريعة:</span>
                {Number.isFinite(evaluatedInputAmount) ? (
                  <span className="tabular-nums-clean font-extrabold text-teal-800">
                    المجموع: {formatEGP(evaluatedInputAmount, inputCurrency.symbol)}
                  </span>
                ) : (
                  <span className="text-amber-700">أكملي الرقم بعد علامة +</span>
                )}
              </div>
            )}

            {/* Multi-Currency Converter Panel */}
            {allowFxConversion && showFxPicker && (
              <div className="mt-3 space-y-2 rounded-xl border border-amber-200 bg-amber-50/70 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {quickFxCodes.map((code) => {
                    const opt = getCurrencyByCode(code);
                    const active = fxCurrencyCode === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => selectFxCurrency(code)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                          active
                            ? 'bg-amber-600 text-white'
                            : 'bg-white text-slate-700 ring-1 ring-slate-200'
                        }`}
                      >
                        {opt.shortName} ({opt.symbol})
                      </button>
                    );
                  })}

                  <select
                    value={
                      otherFxCurrencies.some((c) => c.code === fxCurrencyCode)
                        ? fxCurrencyCode
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) selectFxCurrency(e.target.value);
                    }}
                    aria-label="اختيار عملة أخرى"
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 focus:outline-none"
                  >
                    <option value="">أخرى...</option>
                    {otherFxCurrencies.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {isForeignActive && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <span>1 {inputCurrency.symbol} =</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        maxLength={12}
                        value={fxRateText}
                        onChange={(e) =>
                          setFxRateText(sanitizeLiveNumericInput(e.target.value))
                        }
                        placeholder={inputCurrency.ratePlaceholder}
                        className="tabular-nums-clean w-24 rounded-lg border border-amber-300 bg-white px-2 py-1 text-center text-xs font-extrabold text-slate-900 focus:border-amber-600 focus:outline-none"
                      />
                      <span>{currency.symbol}</span>
                    </div>

                    {Number.isFinite(convertedPrimaryAmount) && (
                      <span className="tabular-nums-clean rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-200">
                        يساوي: {formatEGP(convertedPrimaryAmount, currency.symbol)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
              {errorMsg}
            </p>
          )}

          {/* Quick Banknote Amount Chips */}
          {!isEditing && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400">مبالغ سريعة:</span>
              {(isExpense
                ? inputCurrency.expensePresets
                : inputCurrency.incomePresets
              ).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmountText((prev) =>
                      prev.endsWith('+') ? `${prev}${preset}` : String(preset),
                    );
                    if (confirmDiscard) setConfirmDiscard(false);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  className={`tabular-nums-clean rounded-xl px-2.5 py-1 text-xs font-extrabold transition-colors active:scale-95 ${
                    amountText === String(preset)
                      ? isExpense
                        ? 'bg-teal-600 text-white'
                        : 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}

          {/* Expense Category Grid OR Income Payment Method Chips */}
          {isExpense ? (
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-bold text-slate-600">
                  بند المصروف
                </label>
                <div className="flex items-center gap-1.5">
                  {autoSuggestedBadge && (
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-extrabold text-teal-800 ring-1 ring-teal-200/80">
                      ليه؟ {autoSuggestedBadge}
                    </span>
                  )}
                  {!isEditing &&
                    manualCategorySelected &&
                    !isSavingsDeposit &&
                    note.trim().length >= 2 &&
                    !classificationRules.some(
                      (r) => r.keyword.toLowerCase() === note.trim().toLowerCase(),
                    ) && (
                      <button
                        type="button"
                        onClick={() => {
                          const kw = note.trim();
                          const nextRule: UserClassificationRule = {
                            id: `rule_${Date.now()}`,
                            keyword: kw,
                            categoryId,
                          };
                          void setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
                            ...classificationRules,
                            nextRule,
                          ]);
                          setAutoSuggestedBadge(`تم تثبيت قاعدة «${kw}»`);
                        }}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-teal-800 hover:bg-teal-50 ring-1 ring-slate-200"
                      >
                        + ثبّتي كقاعدة
                      </button>
                    )}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {categories.map((cat) => {
                  const Icon = getCategoryIcon(cat.icon);
                  const selected = categoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategoryId(cat.id);
                        setManualCategorySelected(true);
                        setAutoSuggestedBadge(null);
                        if (guardWarning) setGuardWarning(null);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className={`relative flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2.5 text-center transition-all active:scale-95 ${
                        selected
                          ? 'bg-teal-50 ring-2 ring-teal-600 shadow-xs'
                          : 'bg-slate-50/90 ring-1 ring-slate-200/70 hover:bg-slate-100'
                      }`}
                    >
                      {selected && (
                        <span className="absolute top-1.5 left-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: cat.softBg,
                          color: cat.textColor,
                        }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="line-clamp-2 text-[11px] leading-tight font-bold text-slate-800">
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Optional Recurring Bill Link */}
              {!isSavingsDeposit &&
                recurringBills.filter(
                  (b) => b.categoryId === categoryId || b.id === activeRecurringBillId,
                ).length > 0 && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl bg-amber-50/60 px-3 py-2 ring-1 ring-amber-200/70">
                    <label
                      htmlFor="tx-recurring-bill"
                      className="shrink-0 text-[11px] font-bold text-amber-900"
                    >
                      ربط بالتزام شهري:
                    </label>
                    <select
                      id="tx-recurring-bill"
                      value={activeRecurringBillId ?? ''}
                      onChange={(e) => {
                        const nextBillId = e.target.value || undefined;
                        setActiveRecurringBillId(nextBillId);
                        if (nextBillId && !note.trim()) {
                          const matchedBill = recurringBills.find(
                            (b) => b.id === nextBillId,
                          );
                          if (matchedBill) setNote(matchedBill.name);
                        }
                      }}
                      className="min-w-0 flex-1 rounded-xl border border-amber-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-amber-600 focus:outline-none"
                    >
                      <option value="">بدون ربط (مصروف عادي)</option>
                      {recurringBills
                        .filter(
                          (b) =>
                            b.categoryId === categoryId ||
                            b.id === activeRecurringBillId,
                        )
                        .map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                    </select>
                  </div>
                )}
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600">
                طريقة الاستلام
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method;
                  const isSavingsOption = method === SAVINGS_WITHDRAW_METHOD;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(method);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className={`flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-bold transition-all active:scale-95 ${
                        isSavingsOption ? 'col-span-2' : ''
                      } ${
                        selected
                          ? isSavingsOption
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-emerald-600 text-white shadow-sm'
                          : isSavingsOption
                            ? 'bg-blue-50 text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100'
                            : 'bg-slate-50 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {selected ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : isSavingsOption ? (
                        <PiggyBank className="h-3.5 w-3.5 shrink-0" />
                      ) : null}
                      <span className="truncate">{method}</span>
                    </button>
                  );
                })}
              </div>

              {isSavingsWithdraw && (
                <div className="mt-2 flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 ring-1 ring-blue-200">
                  <span>رصيد التحويش المتاح في هذا التاريخ:</span>
                  <span className="tabular-nums-clean font-extrabold">
                    {formatEGP(Math.max(0, maxWithdrawableSavings), currency.symbol)}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Note Input + 1-Tap Quick Notes */}
          <div>
            <label
              htmlFor="tx-note"
              className="mb-1.5 block text-xs font-bold text-slate-600"
            >
              ملاحظة (اختياري)
            </label>
            <input
              id="tx-note"
              type="text"
              value={note}
              onChange={(e) => {
                const nextNote = e.target.value;
                setNote(nextNote);
                if (confirmDiscard) setConfirmDiscard(false);
                if (guardWarning) setGuardWarning(null);
                if (
                  !isEditing &&
                  isExpense &&
                  !manualCategorySelected &&
                  classifier
                ) {
                  const pred = classifier.predict(nextNote);
                  if (pred) {
                    setCategoryId(pred.categoryId);
                    setAutoSuggestedBadge(pred.reason);
                  } else {
                    setAutoSuggestedBadge(null);
                  }
                }
              }}
              placeholder={
                isSavingsDeposit
                  ? 'مثال: تحويش من مصروف الأسبوع'
                  : isSavingsWithdraw
                    ? 'مثال: سحب لمصاريف طارئة'
                    : isExpense
                      ? 'مثال: فرخة وخضار من السوق'
                      : 'مثال: مصروف الأسبوع الأول'
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
            />
            {quickNotes.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {quickNotes.map((item) => {
                  const isActive = note.trim() === item.note;
                  return (
                    <button
                      key={item.note}
                      type="button"
                      onClick={() => {
                        setNote(item.note);
                        if (isExpense && item.categoryId) {
                          setCategoryId(item.categoryId);
                          setManualCategorySelected(true);
                          setAutoSuggestedBadge(null);
                        } else if (!isExpense && item.paymentMethod) {
                          setPaymentMethod(item.paymentMethod);
                        }
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors active:scale-95 ${
                        isActive
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {item.note}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Receipt Photo Attachment */}
          <div className="rounded-2xl bg-slate-50/80 p-3 ring-1 ring-slate-200/70">
            <input
              ref={receiptInputRef}
              type="file"
              accept="image/*"
              onChange={handleReceiptSelected}
              className="hidden"
            />
            {receiptPreviewUrl ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setReceiptLightboxOpen(true)}
                    className="flex min-w-0 items-center gap-2.5 text-right"
                  >
                    <img
                      src={receiptPreviewUrl}
                      alt="صورة الفاتورة"
                      className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-300"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-teal-800">
                        صورة الفاتورة مرفقة
                      </p>
                      <p className="text-[11px] font-medium text-slate-500">
                        اضغطي لعرض الصورة كاملة
                      </p>
                    </div>
                  </button>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => receiptInputRef.current?.click()}
                      className="rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200"
                    >
                      تغيير
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReceiptBlob(null);
                        setReceiptRemoved(true);
                        setReceiptScanMsg(null);
                        setPreviewFromBlob(null);
                      }}
                      aria-label="حذف صورة الفاتورة"
                      className="rounded-xl bg-rose-50 p-1.5 text-rose-600 ring-1 ring-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isExpense && hasGeminiApiKey() && (
                  <button
                    type="button"
                    disabled={isScanningReceipt}
                    onClick={() => void handleExtractReceiptWithGemini()}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-extrabold text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-100 active:scale-[0.99] disabled:opacity-60"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {isScanningReceipt
                        ? 'جارٍ قراءة الفاتورة...'
                        : 'استخراج المبلغ والبند من الصورة'}
                    </span>
                  </button>
                )}

                {receiptScanMsg && (
                  <p className="rounded-xl bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                    {receiptScanMsg}
                  </p>
                )}
              </div>
            ) : (
              <button
                type="button"
                disabled={isCompressingReceipt}
                onClick={() => receiptInputRef.current?.click()}
                className="flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-600"
              >
                <span className="flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-teal-700" />
                  <span>
                    {isCompressingReceipt
                      ? 'جارٍ ضغط الصورة...'
                      : 'إرفاق صورة فاتورة (اختياري)'}
                  </span>
                </span>
                <span className="text-teal-700">اختيار صورة</span>
              </button>
            )}
          </div>

          {/* Date & Time Picker */}
          <div className="rounded-2xl bg-slate-50/80 p-3 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowDatePicker((prev) => !prev)}
              className="flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-600"
            >
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4 text-teal-700" />
                <span>
                  {!isEditing && !showDatePicker
                    ? 'الوقت: الآن — اضغطي للتعديل'
                    : `الوقت: ${formatDateTimeFullArabic(currentIsoPreview)}`}
                </span>
              </span>
              <span className="text-teal-700">
                {showDatePicker ? 'إخفاء' : 'تعديل'}
              </span>
            </button>

            {showDatePicker && (
              <div className="mt-2.5">
                <input
                  type="datetime-local"
                  value={dateTimeLocal}
                  onChange={(e) => setDateTimeLocal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Duplicate / Typo Guard Confirmation Banner */}
          {guardWarning && (
            <div className="space-y-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5">
              <p className="text-xs leading-relaxed font-extrabold text-amber-950">
                {guardWarning.message}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void saveEntry(guardWarning.keepOpenForNext, true)}
                  className="flex-1 rounded-xl bg-amber-600 py-2.5 text-xs font-extrabold text-white active:scale-95"
                >
                  نعم، حفظ العملية
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGuardWarning(null);
                    amountInputRef.current?.focus();
                  }}
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 active:scale-95"
                >
                  مراجعة
                </button>
              </div>
            </div>
          )}

          {/* Primary Save Button */}
          <button
            type="submit"
            disabled={isSaving || isCompressingReceipt}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold text-white shadow-md transition-all active:scale-[0.98] disabled:opacity-60 ${
              isExpense
                ? 'bg-[#0F766E] hover:bg-teal-800 shadow-teal-900/15'
                : 'bg-[#059669] hover:bg-emerald-700 shadow-emerald-900/15'
            }`}
          >
            <Check className="h-5 w-5" />
            <span>
              {isEditing
                ? 'حفظ التعديلات'
                : isSavingsDeposit
                  ? 'حجز في التحويش'
                  : isSavingsWithdraw
                    ? 'سحب وإضافة للرصيد'
                    : isExpense
                      ? 'حفظ المصروف'
                      : 'إضافة للرصيد'}
            </span>
          </button>

          {/* Secondary Save & Add Another Button (New Expense Only) */}
          {!isEditing && isExpense && (
            <button
              type="button"
              disabled={isSaving || isCompressingReceipt}
              onClick={() => void saveEntry(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-teal-200 bg-teal-50/70 py-3 text-sm font-extrabold text-teal-800 hover:bg-teal-100/70 active:scale-[0.98] disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>حفظ وإضافة مصروف آخر</span>
            </button>
          )}

          {/* Delete button when editing */}
          {isEditing && (
            <div className="pt-1">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-rose-200 bg-rose-50/70 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 active:scale-[0.98]"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>حذف العملية</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50 p-2">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleDelete}
                    className="flex-1 rounded-xl bg-rose-600 py-2.5 text-sm font-extrabold text-white active:scale-95"
                  >
                    تأكيد الحذف نهائياً
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-700 ring-1 ring-slate-200 active:scale-95"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          )}
        </form>
      </div>

      {/* Fullscreen Receipt Lightbox */}
      {receiptLightboxOpen && receiptPreviewUrl && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setReceiptLightboxOpen(false);
          }}
        >
          <button
            type="button"
            aria-label="إغلاق الصورة"
            onClick={() => setReceiptLightboxOpen(false)}
            className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={receiptPreviewUrl}
            alt="صورة الفاتورة كاملة"
            className="max-h-[88dvh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
````

## `src/components/QuickVoiceModal.tsx`

````tsx
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Info,
  Mic,
  MicOff,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  getCategoryIcon,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import {
  addTransaction,
  db,
  SETTINGS_KEYS,
  setSetting,
  type RecurringBill,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { ExpenseClassifier } from '../utils/classifier';
import {
  parseEgyptianExpenseText,
  type ParsedExpenseItem,
} from '../utils/egyptianParser';
import type { PredictedShoppingItem } from '../utils/insights';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import {
  getSpeechEnvironment,
  startArabicSpeechRecognition,
  stopArabicSpeechRecognition,
} from '../utils/speech';

const OFFLINE_HINT_DISMISSED_KEY = 'masrouf_offline_voice_hint_dismissed';

interface QuickVoiceModalProps {
  isOpen: boolean;
  categories: ExpenseCategory[];
  recurringBills?: RecurringBill[];
  classifier?: ExpenseClassifier;
  predictedShopping?: { items: PredictedShoppingItem[]; estimatedTotal: number };
  currencyCode?: string;
  currencySymbol: string;
  exchangeRates?: Record<string, number>;
  exchangeRateUpdatedAt?: Record<string, string>;
  onClose: () => void;
  onSuccess: (msg: string) => void;
}

export function QuickVoiceModal({
  isOpen,
  categories,
  recurringBills = [],
  classifier,
  predictedShopping,
  currencyCode = 'EGP',
  currencySymbol,
  exchangeRates = {},
  exchangeRateUpdatedAt = {},
  onClose,
  onSuccess,
}: QuickVoiceModalProps) {
  const [rawText, setRawText] = useState('');
  const [items, setItems] = useState<ParsedExpenseItem[]>([]);
  const [amountDrafts, setAmountDrafts] = useState<Record<string, string>>({});
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [showOfflineHint, setShowOfflineHint] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OFFLINE_HINT_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const selectableCategories = useMemo(
    () => categories.filter((c) => c.id !== SAVINGS_CATEGORY_ID),
    [categories],
  );

  const forceClose = () => {
    if (isListening) {
      void stopArabicSpeechRecognition();
      setIsListening(false);
    }
    setConfirmDiscard(false);
    onClose();
  };

  const handleAttemptClose = () => {
    if (isSaving) return;
    if ((rawText.trim().length > 0 || items.length > 0) && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    forceClose();
  };

  useModalBehavior(isOpen, handleAttemptClose);

  useEffect(() => {
    if (!isOpen) return;
    setRawText('');
    setItems([]);
    setAmountDrafts({});
    setIsListening(false);
    setSpeechError(null);
    setConfirmDiscard(false);
    setIsSaving(false);
    const t = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 80);
    return () => {
      window.clearTimeout(t);
      void stopArabicSpeechRecognition();
    };
  }, [isOpen]);

  const handleTextUpdate = (nextText: string) => {
    setRawText(nextText);
    setSpeechError(null);
    if (confirmDiscard) setConfirmDiscard(false);
    const parsed = parseEgyptianExpenseText({
      rawText: nextText,
      categories: selectableCategories,
      classifier,
      recurringBills,
    });
    setItems(parsed);
    setAmountDrafts({});
  };

  const dismissOfflineHint = () => {
    setShowOfflineHint(false);
    try {
      localStorage.setItem(OFFLINE_HINT_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const toggleMic = async () => {
    if (isListening) {
      await stopArabicSpeechRecognition();
      setIsListening(false);
      return;
    }

    setSpeechError(null);
    setIsListening(true);
    const baseText = rawText.trim();

    const started = await startArabicSpeechRecognition({
      onTranscript: (spoken) => {
        const combined = baseText ? `${baseText} و${spoken}` : spoken;
        handleTextUpdate(combined);
      },
      onError: (msg, needsOfflineHint) => {
        setSpeechError(msg);
        if (needsOfflineHint) {
          setShowOfflineHint(true);
        }
        setIsListening(false);
      },
      onEnded: () => {
        setIsListening(false);
      },
    });

    if (!started) {
      setIsListening(false);
    }
  };

  const updateItem = (
    id: string,
    patch: Partial<
      Pick<ParsedExpenseItem, 'note' | 'amount' | 'categoryId' | 'paymentMethod'>
    >,
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const validItems = items.filter(
    (item) =>
      Number.isFinite(item.amount) &&
      item.amount > 0 &&
      (item.type === 'income' || Boolean(item.categoryId)),
  );
  const totalAmount = validItems.reduce((sum, item) => sum + item.amount, 0);

  const handleSaveAll = async () => {
    if (validItems.length === 0 || isSaving) return;
    setIsSaving(true);
    try {
      const defaultNowIso = new Date().toISOString();
      const nextRates = { ...exchangeRates };
      const nextUpdatedAt = { ...exchangeRateUpdatedAt };
      let fxChanged = false;

      await db.transaction('rw', db.transactions, db.settings, async () => {
        for (const item of validItems) {
          await addTransaction({
            type: item.type,
            amount: item.amount,
            categoryId: item.type === 'expense' ? item.categoryId : undefined,
            paymentMethod:
              item.type === 'income'
                ? (item.paymentMethod ?? PAYMENT_METHODS[0])
                : undefined,
            recurringBillId:
              item.type === 'expense' ? item.recurringBillId : undefined,
            foreignAmount: item.foreignAmount,
            foreignCurrency: item.foreignCurrency,
            exchangeRate: item.exchangeRate,
            note: item.note.trim() || (item.type === 'income' ? 'استلام رصيد' : 'مصروف'),
            timestamp: item.timestampIso ?? defaultNowIso,
          });

          if (
            item.foreignCurrency &&
            item.foreignCurrency !== currencyCode &&
            item.exchangeRate &&
            item.exchangeRate > 0
          ) {
            const rk = `${item.foreignCurrency}->${currencyCode}`;
            nextRates[rk] = item.exchangeRate;
            nextUpdatedAt[rk] = defaultNowIso;
            fxChanged = true;
          }
        }

        if (fxChanged) {
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, nextRates);
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT, nextUpdatedAt);
        }
      });
      onSuccess(
        validItems.length === 1
          ? 'تم تسجيل العملية بنجاح ✓'
          : `تم تسجيل ${validItems.length} عمليات دفعة واحدة ✓`,
      );
      forceClose();
    } catch {
      setSpeechError('تعذر حفظ العمليات — حاولي مرة أخرى');
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  const speechEnv = getSpeechEnvironment();

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="إدخال سريع بالصوت أو الكتابة"
      onClick={handleAttemptClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {confirmDiscard && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3">
            <span className="text-xs font-bold text-amber-900">
              يوجد مصاريف لم تُحفظ — إغلاق بدون حفظ؟
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={forceClose}
                className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200"
              >
                رجوع
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                إدخال سريع بالمصري (صوت أو كتابة)
              </h3>
              <p className="text-[11px] text-slate-500">
                اكتبي أو قولي كذا طلب في جملة واحدة وهيتفصّلوا تلقائياً
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {!showOfflineHint && (
              <button
                type="button"
                onClick={() => setShowOfflineHint(true)}
                aria-label="معلومة الصوت بدون إنترنت"
                title="تعليمات الصوت بدون إنترنت"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-700 ring-1 ring-amber-200"
              >
                <Info className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleAttemptClose}
              aria-label="إغلاق"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Offline Arabic Language Pack Guidance Banner */}
        {showOfflineHint && (
          <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50/85 p-3 text-xs text-amber-950">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-extrabold">
                    تنبيه لتشغيل الصوت بدون إنترنت (أوفلاين):
                  </p>
                  <p className="mt-0.5 leading-relaxed font-medium text-amber-900">
                    لتسجيل صوتك بالعامية المصرية حتى بدون نت، تأكدي من تنزيل{' '}
                    <strong>العربية (مصر)</strong> في{' '}
                    <strong>إعدادات الهاتف ← اللغات ← التعرف على الكلام على الجهاز</strong>{' '}
                    (خدمات الكلام من Google)؛ كما يمكنك دائماً استخدام ميكروفون لوحة مفاتيح الهاتف مباشرة داخل مربع النص.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissOfflineHint}
                className="shrink-0 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-amber-800 ring-1 ring-amber-200"
              >
                فهمت
              </button>
            </div>
          </div>
        )}

        {/* Voice Button + Smart Input Textarea */}
        <div className="mt-3.5 space-y-2.5">
          <div className="relative rounded-2xl border-2 border-teal-600/25 bg-teal-50/20 p-3 focus-within:border-teal-600">
            <textarea
              ref={textareaRef}
              rows={3}
              value={rawText}
              onChange={(e) => handleTextUpdate(e.target.value)}
              placeholder="مثال: جبت فرخة بـ 220 وطماطم وخيار بـ 55 وتوك توك بـ 20"
              className="w-full resize-none bg-transparent text-sm leading-relaxed font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-teal-900/10 pt-2">
              <button
                type="button"
                onClick={() => void toggleMic()}
                disabled={speechEnv === 'unsupported'}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 disabled:opacity-50 ${
                  isListening
                    ? 'animate-pulse bg-rose-600 text-white shadow-sm'
                    : 'bg-[#0F766E] text-white shadow-xs hover:bg-teal-800'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    <span>جارٍ الاستماع... اضغطي للإيقاف</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    <span>
                      {speechEnv === 'unsupported'
                        ? 'الميكروفون غير متاح هنا'
                        : 'تسجيل بالصوت (مصري)'}
                    </span>
                  </>
                )}
              </button>

              {rawText && (
                <button
                  type="button"
                  onClick={() => handleTextUpdate('')}
                  className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
                >
                  مسح النص
                </button>
              )}
            </div>
          </div>

          {speechError && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
              {speechError}
            </p>
          )}
        </div>

        {/* Parsed Items Review List */}
        {items.length > 0 ? (
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700">
                العمليات المستخرجة ({validItems.length})
              </span>
              <span className="tabular-nums-clean text-xs font-extrabold text-teal-800">
                الإجمالي: {formatEGP(totalAmount, currencySymbol)}
              </span>
            </div>

            <div className="max-h-60 space-y-2 overflow-y-auto pl-0.5">
              {items.map((item) => {
                const cat =
                  selectableCategories.find((c) => c.id === item.categoryId) ??
                  selectableCategories[0];
                const Icon = getCategoryIcon(cat?.icon);
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 p-2.5 ring-1 ring-slate-200/80"
                  >
                    <div className="flex items-center gap-2">
                      {cat && (
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: cat.softBg,
                            color: cat.textColor,
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                      )}

                      <input
                        type="text"
                        value={item.note}
                        onChange={(e) =>
                          updateItem(item.id, { note: e.target.value })
                        }
                        aria-label="اسم المصروف"
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                      />

                      <div className="flex w-24 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1.5">
                        <input
                          type="text"
                          inputMode="decimal"
                          value={
                            amountDrafts[item.id] ??
                            (item.amount > 0 ? String(item.amount) : '')
                          }
                          onChange={(e) => {
                            const cleaned = sanitizeLiveNumericInput(e.target.value);
                            setAmountDrafts((prev) => ({
                              ...prev,
                              [item.id]: cleaned,
                            }));
                            const num = parseNumericInput(cleaned);
                            updateItem(item.id, {
                              amount: Number.isFinite(num) ? num : 0,
                            });
                          }}
                          aria-label="المبلغ"
                          className="tabular-nums-clean w-full bg-transparent text-left text-xs font-extrabold text-slate-900 focus:outline-none"
                        />
                        <span className="text-[10px] font-bold text-slate-400">
                          {currencySymbol}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="حذف العنصر"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      {item.type === 'income' ? (
                        <>
                          <select
                            value={item.paymentMethod ?? PAYMENT_METHODS[0]}
                            onChange={(e) =>
                              updateItem(item.id, { paymentMethod: e.target.value })
                            }
                            aria-label="طريقة الاستلام"
                            className="w-full rounded-xl border border-emerald-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 focus:border-emerald-600 focus:outline-none"
                          >
                            {PAYMENT_METHODS.filter(
                              (m) => m !== SAVINGS_WITHDRAW_METHOD,
                            ).map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                          <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-extrabold text-emerald-800 ring-1 ring-emerald-200">
                            استلام رصيد
                          </span>
                        </>
                      ) : (
                        <>
                          <select
                            value={item.categoryId}
                            onChange={(e) =>
                              updateItem(item.id, { categoryId: e.target.value })
                            }
                            aria-label="اختيار البند"
                            className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                          >
                            {selectableCategories.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>

                          {item.predictionReason && (
                            <span className="shrink-0 rounded-lg bg-teal-50 px-2 py-1 text-[10px] font-bold text-teal-800">
                              {item.predictionReason}
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    {(item.dateLabel || item.foreignCurrency || item.matchedBillName) && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {item.dateLabel && (
                          <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                            تاريخ: {item.dateLabel}
                          </span>
                        )}
                        {item.foreignCurrency && item.foreignAmount && item.exchangeRate && (
                          <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-800 ring-1 ring-blue-200">
                            {item.foreignAmount} {item.foreignCurrency} × {item.exchangeRate}
                          </span>
                        )}
                        {item.matchedBillName && (
                          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                            التزام: {item.matchedBillName}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-center text-xs text-slate-500">
              اكتبي أو اتكلمي بالجملة وهتظهرلك هنا قائمة العمليات جاهزة للحفظ بضغطة واحدة
            </div>

            {predictedShopping && predictedShopping.items.length > 0 && (
              <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-teal-900">
                    قائمة السوق المعتادة ({predictedShopping.items.length} طلبات •{' '}
                    <span className="tabular-nums-clean">
                      ~{formatEGP(predictedShopping.estimatedTotal, currencySymbol)}
                    </span>
                    )
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const base = Date.now();
                      setItems(
                        predictedShopping.items.map((it, i) => ({
                          id: `shop_${i}_${base}`,
                          type: 'expense',
                          note: it.note,
                          amount: it.estimatedAmount,
                          categoryId: it.categoryId,
                          predictionSource: 'history',
                          predictionReason: `تكررت ${it.frequency}×`,
                        })),
                      );
                    }}
                    className="shrink-0 rounded-xl bg-teal-700 px-2.5 py-1 text-[11px] font-extrabold text-white active:scale-95"
                  >
                    تعبئة القائمة
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Save All CTA */}
        <button
          type="button"
          disabled={validItems.length === 0 || isSaving}
          onClick={() => void handleSaveAll()}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F766E] py-3.5 text-sm font-extrabold text-white shadow-md shadow-teal-900/15 transition-all hover:bg-teal-800 active:scale-[0.98] disabled:opacity-50"
        >
          <Check className="h-5 w-5" />
          <span>
            {validItems.length > 0
              ? `حفظ الكل (${validItems.length} ${validItems.length === 1 ? 'عملية' : 'عمليات'})`
              : 'اكتبي مصروفاً أولاً'}
          </span>
        </button>
      </div>
    </div>
  );
}
````

## `src/components/ExportShareModal.tsx`

````tsx
import { useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  Copy,
  FileSpreadsheet,
  FileText,
  Loader2,
  MessageCircle,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { MonthlyExportData } from '../utils/exportTypes';
import {
  formatMonthArabic,
  generateWeeklyWhatsAppSummary,
  generateWhatsAppSummary,
} from '../utils/format';
import { copyTextToClipboard, shareTextContent } from '../utils/shareFile';

interface ExportShareModalProps {
  isOpen: boolean;
  data: MonthlyExportData;
  allTransactions?: Transaction[];
  onClose: () => void;
  onToast: (message: string) => void;
}

async function importWithChunkRecovery<T>(loader: () => Promise<T>): Promise<T> {
  try {
    return await loader();
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (
      msg.includes('dynamically imported module') ||
      msg.includes('chunk') ||
      msg.includes('loading css')
    ) {
      window.location.reload();
    }
    throw err;
  }
}

export function ExportShareModal({
  isOpen,
  data,
  allTransactions = data.transactions,
  onClose,
  onToast,
}: ExportShareModalProps) {
  const [busyAction, setBusyAction] = useState<'pdf' | 'xlsx' | null>(null);
  const [whatsAppPeriod, setWhatsAppPeriod] = useState<'monthly' | 'weekly'>('monthly');

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const monthTitle = formatMonthArabic(data.monthKey);
  const isNative = Capacitor.isNativePlatform();

  const buildSummaryText = () =>
    whatsAppPeriod === 'weekly'
      ? generateWeeklyWhatsAppSummary({
          transactions: allTransactions,
          categoriesMap: data.categoriesMap,
          savingsCategoryId: SAVINGS_CATEGORY_ID,
          savingsWithdrawMethod: SAVINGS_WITHDRAW_METHOD,
          miscCategory: MISC_CATEGORY,
          currencySymbol: data.currencySymbol,
        })
      : generateWhatsAppSummary({
          monthKey: data.monthKey,
          monthIncome: data.monthIncome,
          carriedOver: data.carriedOver,
          carryOverEnabled: data.carryOverEnabled,
          totalSpent: data.totalSpent,
          remaining: data.remaining,
          monthSavingsAdded: data.monthSavingsAdded,
          monthSavingsWithdrawn: data.monthSavingsWithdrawn,
          savingsBalance: data.savingsBalance,
          currencySymbol: data.currencySymbol,
          categoriesBreakdown: data.breakdown,
        });

  const handleCopyOnly = async () => {
    try {
      await copyTextToClipboard(buildSummaryText());
      onToast(
        whatsAppPeriod === 'weekly'
          ? 'تم نسخ ملخص الأسبوع للواتساب ✓'
          : 'تم نسخ ملخص الشهر للواتساب ✓',
      );
      onClose();
    } catch {
      onToast('تعذر نسخ الملخص');
    }
  };

  const handleWhatsAppShare = async () => {
    try {
      const result = await shareTextContent(
        whatsAppPeriod === 'weekly'
          ? 'ملخص الأسبوع - مصروف البيت'
          : `ملخص مصروف البيت - ${monthTitle}`,
        buildSummaryText(),
      );
      if (result === 'shared') {
        onClose();
      } else if (result === 'copied') {
        onToast(
          whatsAppPeriod === 'weekly'
            ? 'تم نسخ ملخص الأسبوع للواتساب ✓'
            : 'تم نسخ ملخص الشهر للواتساب ✓',
        );
        onClose();
      }
    } catch {
      onToast('تعذر مشاركة أو نسخ الملخص');
    }
  };

  const handleExportPdf = async () => {
    setBusyAction('pdf');
    try {
      const { exportMonthToPdf } = await importWithChunkRecovery(
        () => import('../utils/exportPdf'),
      );
      const result = await exportMonthToPdf(data);
      if (result === 'shared') {
        onToast('تمت مشاركة ملف PDF ✓');
        onClose();
      } else if (result === 'downloaded') {
        onToast('تم حفظ ملف PDF بنجاح ✓');
        onClose();
      }
    } catch {
      onToast('تعذر إنشاء ملف PDF');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportXlsx = async () => {
    setBusyAction('xlsx');
    try {
      const { exportMonthToXlsx } = await importWithChunkRecovery(
        () => import('../utils/exportXlsx'),
      );
      const result = await exportMonthToXlsx(data);
      if (result === 'shared') {
        onToast('تمت مشاركة ملف Excel ✓');
        onClose();
      } else if (result === 'downloaded') {
        onToast('تم حفظ ملف Excel (.xlsx) بنجاح ✓');
        onClose();
      }
    } catch {
      onToast('تعذر إنشاء ملف Excel');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePrintPage = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 180);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تصدير ومشاركة ملخص الشهر"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Share2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                مشاركة وتصدير التقرير
              </h3>
              <p className="text-xs font-medium text-slate-500">
                ملخص شهر {monthTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Options */}
        <div className="mt-4 space-y-3">
          {/* WhatsApp Summary */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-xs">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-slate-900">
                  ملخص الواتساب النصي
                </p>
                <p className="text-xs text-slate-500">
                  رسالة منسقة بالإجمالي ونسب كل بند جاهزة للإرسال
                </p>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-xl bg-white/80 p-1 ring-1 ring-emerald-200/70">
              <button
                type="button"
                onClick={() => setWhatsAppPeriod('monthly')}
                className={`rounded-lg py-1.5 text-[11px] font-extrabold transition-colors ${
                  whatsAppPeriod === 'monthly'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ملخص الشهر
              </button>
              <button
                type="button"
                onClick={() => setWhatsAppPeriod('weekly')}
                className={`rounded-lg py-1.5 text-[11px] font-extrabold transition-colors ${
                  whatsAppPeriod === 'weekly'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ملخص آخر 7 أيام
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleWhatsAppShare}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#059669] py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" />
                <span>مشاركة الآن</span>
              </button>

              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleCopyOnly}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-300 hover:bg-emerald-50 active:scale-95 disabled:opacity-60"
              >
                <Copy className="h-4 w-4" />
                <span>نسخ النص</span>
              </button>
            </div>
          </div>

          {/* Export PDF */}
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleExportPdf}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-rose-200/80 bg-rose-50/45 p-3.5 text-right transition-colors hover:bg-rose-50 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
              {busyAction === 'pdf' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <FileText className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-900">
                تصدير / حفظ كملف PDF
              </p>
              <p className="text-xs text-slate-500">
                تقرير منسق بالملخص وتفاصيل البنود وسجل العمليات للمشاركة أو الحفظ
              </p>
            </div>
          </button>

          {/* Export Excel (XLSX) */}
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleExportXlsx}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-teal-200/80 bg-teal-50/45 p-3.5 text-right transition-colors hover:bg-teal-50 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-xs">
              {busyAction === 'xlsx' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <FileSpreadsheet className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-900">
                تصدير / حفظ كملف Excel (.xlsx)
              </p>
              <p className="text-xs text-slate-500">
                ملف إكسل بصفحتين: ملخص الشهر + جدول العمليات الكامل بالعربي
              </p>
            </div>
          </button>

          {/* Selectable Print / Browser Save PDF */}
          {!isNative && (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handlePrintPage}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-right transition-colors hover:bg-slate-100 active:scale-[0.99]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-700 text-white">
                <Printer className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-slate-900">
                  طباعة أو حفظ PDF بنص قابل للبحث
                </p>
                <p className="text-xs text-slate-500">
                  يستخدم محرك طباعة المتصفح لإخراج نص عربي قابل للتحديد والنسخ
                </p>
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
````

## `src/components/SettingsModal.tsx`

````tsx
import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Download,
  ExternalLink,
  KeyRound,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { APP_COPYRIGHT, APP_VERSION } from '../constants/appInfo';
import { SUPPORTED_CURRENCIES } from '../constants/currencies';
import {
  CATEGORY_COLOR_PRESETS,
  getCategoryIcon,
  ICON_PICKER_OPTIONS,
  SAVINGS_CATEGORY_ID,
  type CategoryIconName,
  type ExpenseCategory,
} from '../constants/categories';
import {
  exportBackupJson,
  hasPreImportRecoverySnapshot,
  importBackupJson,
  markBackupCompleted,
  MAX_BACKUP_FILE_BYTES,
  resetCategoriesToDefault,
  resetMonthTransactions,
  restorePreImportSnapshot,
  saveCategories,
  SETTINGS_KEYS,
  setSetting,
  type Transaction,
  type UserClassificationRule,
} from '../db/database';
import {
  computeAdaptiveReminderHour,
  computeSuggestedCategoryBudgets,
} from '../utils/insights';
import {
  isNativeCapacitorApp,
  syncDailyReminderNotification,
} from '../utils/notifications';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { shareOrDownloadFile } from '../utils/shareFile';
import {
  formatEGP,
  formatMonthArabic,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import {
  GEMINI_MODEL_OPTIONS,
  getGeminiApiKey,
  getGeminiModel,
  setGeminiApiKey,
  setGeminiModel,
  testGeminiApiKey,
} from '../utils/geminiReceipt';

interface SettingsModalProps {
  isOpen: boolean;
  monthKey: string;
  carryOverEnabled: boolean;
  dailyReminderEnabled: boolean;
  reminderHour?: number;
  currencyCode: string;
  currencySymbol: string;
  categories: ExpenseCategory[];
  categoryBudgets: Record<string, number>;
  classificationRules?: UserClassificationRule[];
  allTransactions?: Transaction[];
  isAppInstalled: boolean;
  canPromptInstall: boolean;
  onInstallApp: () => void;
  onClose: () => void;
  onToast: (message: string) => void;
}

export function SettingsModal({
  isOpen,
  monthKey,
  carryOverEnabled,
  dailyReminderEnabled,
  reminderHour = 21,
  currencyCode,
  currencySymbol,
  categories,
  categoryBudgets,
  classificationRules = [],
  allTransactions = [],
  isAppInstalled,
  canPromptInstall,
  onInstallApp,
  onClose,
  onToast,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showCategoriesEditor, setShowCategoriesEditor] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [catName, setCatName] = useState('');
  const [catSubtitle, setCatSubtitle] = useState('');
  const [catBudgetText, setCatBudgetText] = useState('');
  const [catIcon, setCatIcon] = useState<CategoryIconName>('wallet');
  const [catColorIdx, setCatColorIdx] = useState(0);

  const [pendingImportText, setPendingImportText] = useState<string | null>(null);
  const [pendingImportFileName, setPendingImportFileName] = useState<string>('');
  const [confirmResetMonth, setConfirmResetMonth] = useState(false);
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [includeReceiptsInBackup, setIncludeReceiptsInBackup] = useState(true);
  const [hasRecoveryPoint, setHasRecoveryPoint] = useState(() =>
    hasPreImportRecoverySnapshot(),
  );
  const [showAiOcrSettings, setShowAiOcrSettings] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getGeminiApiKey());
  const [geminiModelInput, setGeminiModelInput] = useState(() => getGeminiModel());
  const [isTestingGeminiKey, setIsTestingGeminiKey] = useState(false);
  const [geminiTestMsg, setGeminiTestMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [showRulesEditor, setShowRulesEditor] = useState(false);
  const [newRuleKeyword, setNewRuleKeyword] = useState('');
  const [newRuleCategoryId, setNewRuleCategoryId] = useState(
    categories.find((c) => c.id !== SAVINGS_CATEGORY_ID)?.id ?? 'groceries',
  );

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const adaptiveHour = computeAdaptiveReminderHour(allTransactions);
  const formatHourArabic = (h: number) => {
    const period = h >= 12 ? 'مساءً' : 'صباحاً';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12} ${period}`;
  };

  const handleToggleCarryOver = async () => {
    await setSetting(SETTINGS_KEYS.CARRY_OVER_ENABLED, !carryOverEnabled);
    onToast(
      !carryOverEnabled
        ? 'تم تفعيل ترحيل الرصيد من الشهر السابق'
        : 'تم إيقاف ترحيل الرصيد',
    );
  };

  const handleCurrencyChange = async (nextCode: string) => {
    await setSetting(SETTINGS_KEYS.CURRENCY, nextCode);
    const chosen = SUPPORTED_CURRENCIES.find((c) => c.code === nextCode);
    onToast(`تم تغيير العملة إلى ${chosen?.label ?? nextCode} ✓`);
  };

  const handleToggleDailyReminder = async () => {
    const nextVal = !dailyReminderEnabled;
    const res = await syncDailyReminderNotification(nextVal, reminderHour);
    if (res.status === 'denied') {
      onToast('يرجى السماح بالإشعارات من إعدادات الهاتف');
      return;
    }
    await setSetting(SETTINGS_KEYS.DAILY_REMINDER_ENABLED, nextVal);
    if (res.status === 'web-only' && nextVal) {
      onToast('تم حفظ التفضيل (يعمل التذكير تلقائياً داخل نسخة الـ APK)');
    } else {
      onToast(
        nextVal
          ? `تم تفعيل التذكير اليومي الساعة ${formatHourArabic(reminderHour)} ✓`
          : 'تم إيقاف التذكير اليومي',
      );
    }
  };

  const handleApplyAdaptiveReminder = async () => {
    if (adaptiveHour === null) return;
    await setSetting(SETTINGS_KEYS.REMINDER_HOUR, adaptiveHour);
    if (dailyReminderEnabled) {
      await syncDailyReminderNotification(true, adaptiveHour);
    }
    onToast(`تم ضبط التذكير على ${formatHourArabic(adaptiveHour)} ✓`);
  };

  const handleSuggestP75Budgets = async () => {
    const suggested = computeSuggestedCategoryBudgets(
      allTransactions,
      categories,
      monthKey,
    );
    const keys = Object.keys(suggested);
    if (keys.length === 0) {
      onToast('يُشترط وجود شهرين سابقين على الأقل لاقتراح سقوف دقيقة');
      return;
    }
    await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, {
      ...suggested,
      ...categoryBudgets,
    });
    onToast(`تم اقتراح سقوف لـ ${keys.length} بنود حسب تاريخك ✓`);
  };

  const handleExportJson = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const jsonStr = await exportBackupJson({
        includeReceipts: includeReceiptsInBackup,
      });
      const fileName = `masrouf-el-beit-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const res = await shareOrDownloadFile(
        blob,
        fileName,
        'نسخة احتياطية - مصروف البيت',
      );
      if (res === 'shared') {
        await markBackupCompleted();
        onToast(
          includeReceiptsInBackup
            ? 'تمت مشاركة النسخة الاحتياطية ✓'
            : 'تمت مشاركة النسخة الخفيفة (بدون صور) ✓',
        );
      } else if (res === 'downloaded') {
        await markBackupCompleted();
        onToast(
          includeReceiptsInBackup
            ? 'تم تنزيل ملف النسخة الاحتياطية ✓'
            : 'تم تنزيل النسخة الخفيفة (بدون صور) ✓',
        );
      }
    } catch {
      setErrorMsg('تعذر تصدير النسخة الاحتياطية');
    } finally {
      setIsBusy(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_BACKUP_FILE_BYTES) {
      setErrorMsg('حجم الملف المختار يتجاوز الحد الأقصى المسموح (50 ميجابايت)');
      return;
    }

    try {
      const text = await file.text();
      setPendingImportText(text);
      setPendingImportFileName(file.name);
      setErrorMsg(null);
    } catch {
      setErrorMsg('تعذر قراءة الملف المختار');
    }
  };

  const handleConfirmImport = async () => {
    if (!pendingImportText) return;
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const { transactionsCount, skippedCount } =
        await importBackupJson(pendingImportText);
      setHasRecoveryPoint(hasPreImportRecoverySnapshot());
      setPendingImportText(null);
      setPendingImportFileName('');
      onToast(
        skippedCount > 0
          ? `تمت استعادة ${transactionsCount} عملية (وتجاهل ${skippedCount} غير صالحة)`
          : `تمت استعادة ${transactionsCount} عملية بنجاح ✓`,
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'ملف النسخة الاحتياطية غير صالح',
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleRestoreRecoverySnapshot = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const { transactionsCount } = await restorePreImportSnapshot();
      setHasRecoveryPoint(false);
      onToast(`تم التراجع واستعادة ${transactionsCount} عملية من نقطة الأمان ✓`);
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر الرجوع لنقطة الاستعادة',
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleResetMonth = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const deletedCount = await resetMonthTransactions(monthKey);
      setConfirmResetMonth(false);
      onToast(
        deletedCount > 0
          ? `تم مسح ${deletedCount} عملية من شهر ${formatMonthArabic(monthKey)}`
          : 'لا توجد عمليات لمسحها في هذا الشهر',
      );
      onClose();
    } catch {
      setErrorMsg('تعذر تصفير الشهر');
    } finally {
      setIsBusy(false);
    }
  };

  const startAddCategory = () => {
    setIsAddingCategory(true);
    setEditingCatId(null);
    setCatName('');
    setCatSubtitle('');
    setCatBudgetText('');
    setCatIcon('wallet');
    setCatColorIdx(0);
  };

  const startEditCategory = (cat: ExpenseCategory) => {
    setIsAddingCategory(false);
    setEditingCatId(cat.id);
    setCatName(cat.name);
    setCatSubtitle(cat.subtitle);
    setCatBudgetText(
      categoryBudgets[cat.id] ? String(categoryBudgets[cat.id]) : '',
    );
    setCatIcon(cat.icon);
    const idx = CATEGORY_COLOR_PRESETS.findIndex((p) => p.color === cat.color);
    setCatColorIdx(idx >= 0 ? idx : 0);
  };

  const handleSaveCategory = async () => {
    const trimmed = catName.trim();
    if (!trimmed) {
      setErrorMsg('اكتبي اسم البند أولاً');
      return;
    }

    const preset = CATEGORY_COLOR_PRESETS[catColorIdx] ?? CATEGORY_COLOR_PRESETS[0];
    const parsedBudget = parseNumericInput(catBudgetText);
    const nextBudgets = { ...categoryBudgets };

    if (isAddingCategory) {
      const newId = `custom_${Date.now()}`;
      const newCategory: ExpenseCategory = {
        id: newId,
        name: trimmed,
        subtitle: catSubtitle.trim() || 'بند مخصص',
        icon: catIcon,
        color: preset.color,
        softBg: preset.softBg,
        textColor: preset.textColor,
        ringColor: preset.ringColor,
        isCustom: true,
      };
      await saveCategories([...categories, newCategory]);
      if (Number.isFinite(parsedBudget) && parsedBudget > 0) {
        nextBudgets[newId] = Math.round(parsedBudget * 100) / 100;
        await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
      }
      setIsAddingCategory(false);
      onToast('تمت إضافة البند الجديد ✓');
    } else if (editingCatId) {
      const updated = categories.map((c) =>
        c.id === editingCatId
          ? {
              ...c,
              name: trimmed,
              subtitle: catSubtitle.trim() || c.subtitle,
              icon: catIcon,
              color: preset.color,
              softBg: preset.softBg,
              textColor: preset.textColor,
              ringColor: preset.ringColor,
            }
          : c,
      );
      await saveCategories(updated);
      if (editingCatId !== SAVINGS_CATEGORY_ID) {
        if (Number.isFinite(parsedBudget) && parsedBudget > 0) {
          nextBudgets[editingCatId] = Math.round(parsedBudget * 100) / 100;
        } else {
          delete nextBudgets[editingCatId];
        }
        await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
      }
      setEditingCatId(null);
      onToast('تم تعديل البند ✓');
    }
    setErrorMsg(null);
  };

  const handleDeleteCustomCategory = async (catId: string) => {
    if (categories.length <= 1) return;
    await saveCategories(categories.filter((c) => c.id !== catId));
    if (catId in categoryBudgets) {
      const nextBudgets = { ...categoryBudgets };
      delete nextBudgets[catId];
      await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
    }
    setConfirmDeleteCatId(null);
    onToast('تم حذف البند');
  };

  const handleResetCategories = async () => {
    await resetCategoriesToDefault();
    setEditingCatId(null);
    setIsAddingCategory(false);
    onToast('تمت استعادة البنود الافتراضية ✓');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="الإعدادات والنسخ الاحتياطي"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              الإعدادات والنسخ الاحتياطي
            </h3>
            <p className="text-xs text-slate-500">
              بياناتك محفوظة على جهازك 100% بدون إنترنت
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 rounded-2xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
            {errorMsg}
          </div>
        )}

        <div className="mt-4 space-y-3.5">
          {/* Install App Locally (PWA) */}
          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                  {isAppInstalled ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Smartphone className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {isAppInstalled
                      ? 'التطبيق مثبت ويعمل محلياً'
                      : 'تحميل التطبيق على الموبايل'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isAppInstalled
                      ? 'التطبيق يعمل الآن بشكل مستقل بدون إنترنت 100%'
                      : canPromptInstall
                        ? 'ثبتي التطبيق على الشاشة الرئيسية ليعمل أوفلاين بدون سيرفر'
                        : 'أضيفي التطبيق للشاشة الرئيسية ليعمل محلياً بدون إنترنت'}
                  </p>
                </div>
              </div>

              {!isAppInstalled && (
                <button
                  type="button"
                  onClick={onInstallApp}
                  className="shrink-0 rounded-xl bg-[#0F766E] px-3 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 active:scale-95"
                >
                  تثبيت
                </button>
              )}
            </div>
          </div>

          {/* Currency Selector */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Coins className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">العملة المستخدمة</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    لتغيير رمز العرض فقط — لا يحوّل المبالغ المسجلة سابقاً
                  </p>
                </div>
              </div>

              <select
                value={currencyCode}
                onChange={(e) => void handleCurrencyChange(e.target.value)}
                aria-label="العملة المستخدمة"
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-extrabold text-slate-800 focus:border-teal-600 focus:outline-none"
              >
                {SUPPORTED_CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Carry Over Setting */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <RefreshCw className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  ترحيل الرصيد المتبقي من الشهر السابق
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  يضيف ما تبقى (أو العجز) من الشهور السابقة تلقائياً للشهر الحالي
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={carryOverEnabled}
              aria-label="تفعيل أو إيقاف ترحيل الرصيد المتبقي من الشهر السابق"
              onClick={handleToggleCarryOver}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                carryOverEnabled ? 'bg-teal-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  carryOverEnabled ? '-translate-x-6' : '-translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Daily Adaptive Reminder (Capacitor APK) */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Bell className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    تذكير يومي الساعة {formatHourArabic(reminderHour)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isNativeCapacitorApp()
                      ? 'إشعار يومي: هل سجّلتي مصاريف النهارده؟'
                      : 'تذكير محلي يومي (يعمل تلقائياً عند التغليف كـ Android APK)'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={dailyReminderEnabled}
                aria-label="تفعيل أو إيقاف التذكير اليومي"
                onClick={handleToggleDailyReminder}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  dailyReminderEnabled ? 'bg-teal-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    dailyReminderEnabled ? '-translate-x-6' : '-translate-x-1'
                  }`}
                />
              </button>
            </div>

            {adaptiveHour !== null && adaptiveHour !== reminderHour && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-amber-50/80 px-3 py-2 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200/80">
                <span>
                  وقتك المعتاد للتسجيل: {formatHourArabic(adaptiveHour)}
                </span>
                <button
                  type="button"
                  onClick={() => void handleApplyAdaptiveReminder()}
                  className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[10px] font-extrabold text-white active:scale-95"
                >
                  تكييف التذكير
                </button>
              </div>
            )}
          </div>

          {/* Categories Editor Collapsible */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowCategoriesEditor((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  بنود المصاريف ({categories.length})
                </p>
                <p className="text-xs text-slate-500">
                  تعديل أسماء البنود أو إضافة بند جديد
                </p>
              </div>
              {showCategoriesEditor ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showCategoriesEditor && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                {/* Add / Edit Category Form */}
                {(isAddingCategory || editingCatId) && (
                  <div className="space-y-2.5 rounded-2xl bg-white p-3 ring-1 ring-teal-200">
                    <p className="text-xs font-extrabold text-teal-800">
                      {isAddingCategory ? 'إضافة بند جديد' : 'تعديل البند'}
                    </p>
                    <input
                      type="text"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      placeholder="اسم البند (مثال: مصروفات العربية)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={catSubtitle}
                      onChange={(e) => setCatSubtitle(e.target.value)}
                      placeholder="وصف مختصر (اختياري)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
                    />
                    {editingCatId !== SAVINGS_CATEGORY_ID && (
                      <input
                        type="text"
                        inputMode="decimal"
                        value={catBudgetText}
                        onChange={(e) =>
                          setCatBudgetText(sanitizeLiveNumericInput(e.target.value))
                        }
                        placeholder={`سقف الميزانية الشهري بالـ ${currencySymbol} (اختياري)`}
                        className="tabular-nums-clean w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                      />
                    )}

                    {/* Color swatches */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {CATEGORY_COLOR_PRESETS.map((preset, idx) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setCatColorIdx(idx)}
                          className={`h-6 w-6 rounded-full transition-transform ${
                            catColorIdx === idx
                              ? 'scale-110 ring-2 ring-slate-800 ring-offset-1'
                              : ''
                          }`}
                          style={{ backgroundColor: preset.color }}
                          aria-label={preset.id}
                        />
                      ))}
                    </div>

                    {/* Icon picker */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ICON_PICKER_OPTIONS.map((opt) => {
                        const IconComp = getCategoryIcon(opt.name);
                        const active = catIcon === opt.name;
                        return (
                          <button
                            key={opt.name}
                            type="button"
                            onClick={() => setCatIcon(opt.name)}
                            title={opt.label}
                            className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all ${
                              active
                                ? 'bg-teal-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <IconComp className="h-4 w-4" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleSaveCategory}
                        className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-teal-600 py-2 text-xs font-extrabold text-white active:scale-95"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>حفظ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingCategory(false);
                          setEditingCatId(null);
                        }}
                        className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                )}

                <div className="max-h-52 space-y-1.5 overflow-y-auto pl-1">
                  {categories.map((cat) => {
                    const Icon = getCategoryIcon(cat.icon);
                    return (
                      <div
                        key={cat.id}
                        className="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-2 ring-1 ring-slate-200/60"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: cat.softBg,
                              color: cat.textColor,
                            }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block truncate text-xs font-bold text-slate-800">
                              {cat.name}
                            </span>
                            {categoryBudgets[cat.id] > 0 && (
                              <span className="tabular-nums-clean block text-[10px] font-semibold text-teal-700">
                                السقف: {formatEGP(categoryBudgets[cat.id], currencySymbol)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditCategory(cat)}
                            aria-label={`تعديل ${cat.name}`}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {cat.isCustom &&
                            (confirmDeleteCatId === cat.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCustomCategory(cat.id)}
                                  className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white active:scale-95"
                                >
                                  تأكيد
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteCatId(null)}
                                  className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600"
                                >
                                  إلغاء
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteCatId(cat.id)}
                                aria-label={`حذف ${cat.name}`}
                                className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={startAddCategory}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>إضافة بند جديد</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSuggestP75Budgets()}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-50 px-3 py-2 text-xs font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100 active:scale-95"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>اقترحي سقوفاً (p75)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetCategories}
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>استعادة الافتراضي</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Transparent User Classification Rules */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowRulesEditor((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  قواعد التصنيف السريعة ({classificationRules.length})
                </p>
                <p className="text-xs text-slate-500">
                  مثال: أي ملاحظة فيها «كارفور» ← بقالة وسوبر ماركت
                </p>
              </div>
              {showRulesEditor ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showRulesEditor && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                <div className="flex flex-col gap-2 rounded-2xl bg-white p-2.5 ring-1 ring-slate-200">
                  <input
                    type="text"
                    value={newRuleKeyword}
                    onChange={(e) => setNewRuleKeyword(e.target.value)}
                    placeholder="كلمة في الملاحظة (مثال: كارفور)"
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={newRuleCategoryId}
                      onChange={(e) => setNewRuleCategoryId(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                    >
                      {categories
                        .filter((c) => c.id !== SAVINGS_CATEGORY_ID)
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const kw = newRuleKeyword.trim();
                        if (kw.length < 2) {
                          onToast('اكتبي كلمة من حرفين على الأقل');
                          return;
                        }
                        const rule: UserClassificationRule = {
                          id: `rule_${Date.now()}`,
                          keyword: kw,
                          categoryId: newRuleCategoryId,
                        };
                        void setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
                          ...classificationRules,
                          rule,
                        ]);
                        setNewRuleKeyword('');
                        onToast('تمت إضافة القاعدة ✓');
                      }}
                      className="shrink-0 rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                    >
                      إضافة
                    </button>
                  </div>
                </div>

                {classificationRules.length > 0 && (
                  <div className="max-h-40 space-y-1.5 overflow-y-auto">
                    {classificationRules.map((rule) => {
                      const catName =
                        categories.find((c) => c.id === rule.categoryId)?.name ??
                        rule.categoryId;
                      return (
                        <div
                          key={rule.id}
                          className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-slate-200/70"
                        >
                          <span className="truncate font-bold text-slate-800">
                            «{rule.keyword}» ←{' '}
                            <span className="text-teal-700">{catName}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              void setSetting(
                                SETTINGS_KEYS.CLASSIFICATION_RULES,
                                classificationRules.filter((r) => r.id !== rule.id),
                              );
                              onToast('تم حذف القاعدة');
                            }}
                            aria-label="حذف القاعدة"
                            className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Backup & Restore */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <p className="text-sm font-bold text-slate-900">النسخ الاحتياطي</p>
            <p className="mt-0.5 text-xs text-slate-500">
              احفظي نسخة من بياناتك على الموبايل أو استعيدي نسخة سابقة
            </p>

            <label className="mt-2.5 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200/80">
              <input
                type="checkbox"
                checked={includeReceiptsInBackup}
                onChange={(e) => setIncludeReceiptsInBackup(e.target.checked)}
                className="h-4 w-4 rounded accent-teal-700"
              />
              <span>تضمين صور الفواتير في النسخة (قد يكبر حجم الملف)</span>
            </label>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isBusy}
                onClick={handleExportJson}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2.5 text-xs font-extrabold text-white shadow-xs active:scale-95 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>تصدير JSON</span>
              </button>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100 active:scale-95 disabled:opacity-60"
              >
                <Upload className="h-4 w-4" />
                <span>استيراد JSON</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileSelected}
              className="hidden"
            />

            {pendingImportText && (
              <div className="mt-3 space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-3">
                <p className="text-xs font-bold text-amber-900">
                  استبدال البيانات الحالية بالملف: {pendingImportFileName}؟
                </p>
                <p className="text-[11px] font-medium text-amber-800">
                  سيتم حفظ نقطة أمان تلقائية لبياناتك الحالية قبل الاستبدال، ويمكنك أيضاً تنزيل نسخة احتياطية كاملة أولاً.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleConfirmImport}
                    className="flex-1 rounded-lg bg-amber-600 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    نعم، استعادة الآن
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleExportJson}
                    className="rounded-lg bg-white px-2.5 py-2 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50"
                  >
                    احفظي الحالية أولاً
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingImportText(null);
                      setPendingImportFileName('');
                    }}
                    className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}

            {hasRecoveryPoint && !pendingImportText && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-teal-50/90 px-3 py-2 text-[11px] ring-1 ring-teal-200">
                <span className="font-bold text-teal-900">
                  تتوفر نقطة أمان لما قبل آخر استعادة
                </span>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleRestoreRecoverySnapshot()}
                  className="shrink-0 rounded-lg bg-white px-2.5 py-1 font-extrabold text-teal-800 ring-1 ring-teal-300 hover:bg-teal-100 active:scale-95"
                >
                  تراجع عن الاستعادة
                </button>
              </div>
            )}
          </div>

          {/* Reset Selected Month */}
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-3.5">
            {!confirmResetMonth ? (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-rose-900">
                    تصفير شهر {formatMonthArabic(monthKey)}
                  </p>
                  <p className="text-xs text-rose-700/80">
                    حذف جميع المصاريف والمبالغ المستلمة في هذا الشهر فقط
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmResetMonth(true)}
                  className="shrink-0 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-rose-700 ring-1 ring-rose-300 hover:bg-rose-100 active:scale-95"
                >
                  تصفير الشهر
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-start gap-2 text-xs font-bold text-rose-800">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    هل أنتِ متأكدة من مسح كل عمليات شهر {formatMonthArabic(monthKey)}؟ لا يمكن التراجع بعد الحذف.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleResetMonth}
                    className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-extrabold text-white active:scale-95"
                  >
                    تأكيد مسح الشهر
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetMonth(false)}
                    className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Optional BYOK Gemini Receipt OCR */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowAiOcrSettings((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    قراءة الفواتير تلقائياً (اختياري)
                  </p>
                  <p className="text-xs text-slate-500">
                    {geminiKeyInput.trim()
                      ? 'مفتاح Gemini مضاف — يظهر زر القراءة على صور الفواتير'
                      : 'مطفأة افتراضياً — الإنترنت يُستخدم فقط للميزات الاختيارية عند طلبها'}
                  </p>
                </div>
              </div>
              {showAiOcrSettings ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showAiOcrSettings && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                <p className="text-[11px] leading-relaxed text-slate-600">
                  يمكنك إضافة مفتاح مجاني من{' '}
                  <strong className="text-slate-800">Google AI Studio</strong>{' '}
                  لقراءة صور الفواتير الورقية. تُرسل الصورة فقط عند الضغط على زر الاستخراج، ويُحفظ المفتاح محلياً ولا يدخل النسخ الاحتياطي.
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2">
                    <KeyRound className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <input
                      type="password"
                      dir="ltr"
                      value={geminiKeyInput}
                      onChange={(e) => {
                        setGeminiKeyInput(e.target.value);
                        setGeminiTestMsg(null);
                      }}
                      placeholder="AIza..."
                      aria-label="مفتاح Gemini API"
                      className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={isTestingGeminiKey || !geminiKeyInput.trim()}
                    onClick={async () => {
                      setIsTestingGeminiKey(true);
                      setGeminiTestMsg(null);
                      const res = await testGeminiApiKey(
                        geminiKeyInput,
                        geminiModelInput,
                      );
                      setGeminiTestMsg({ ok: res.ok, text: res.message });
                      setIsTestingGeminiKey(false);
                    }}
                    className="rounded-xl bg-white px-2.5 py-2 text-xs font-extrabold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50"
                  >
                    {isTestingGeminiKey ? 'فحص...' : 'اختبار'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGeminiApiKey(geminiKeyInput);
                      setGeminiModel(geminiModelInput);
                      onToast(
                        geminiKeyInput.trim()
                          ? 'تم حفظ إعدادات قراءة الفواتير محلياً ✓'
                          : 'تم إزالة المفتاح وإيقاف قراءة الفواتير',
                      );
                    }}
                    className="rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    حفظ
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="gemini-model-select"
                    className="text-[11px] font-bold text-slate-600"
                  >
                    النموذج المستخدم:
                  </label>
                  <select
                    id="gemini-model-select"
                    dir="ltr"
                    value={geminiModelInput}
                    onChange={(e) => {
                      setGeminiModelInput(e.target.value);
                      setGeminiModel(e.target.value);
                      setGeminiTestMsg(null);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                  >
                    {GEMINI_MODEL_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {geminiTestMsg && (
                  <p
                    className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold ${
                      geminiTestMsg.ok
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                    }`}
                  >
                    {geminiTestMsg.text}
                  </p>
                )}

                {geminiKeyInput.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setGeminiKeyInput('');
                      setGeminiApiKey('');
                      setGeminiTestMsg(null);
                      onToast('تم مسح مفتاح Gemini API');
                    }}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    مسح المفتاح وإيقاف الميزة
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Smart User Guide Link */}
          <a
            href="./guide.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-teal-50/75 px-3.5 py-3 text-xs font-bold text-teal-900 ring-1 ring-teal-200/80 hover:bg-teal-100/70"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-teal-700" />
              <span>دليل المميزات الذكية (شرح بالصور والأمثلة)</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-teal-600" />
          </a>

          {/* Privacy Policy Link */}
          <a
            href="./privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-slate-50/90 px-3.5 py-3 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70 hover:bg-slate-100"
          >
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-teal-700" />
              <span>سياسة الخصوصية (Privacy Policy)</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>

          {/* App Version & Copyright */}
          <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-3 text-center">
            <p className="text-xs font-extrabold text-slate-700">
              تطبيق مصروف البيت — الإصدار{' '}
              <span dir="ltr" className="tabular-nums-clean text-teal-800">
                v{APP_VERSION}
              </span>
            </p>
            <p dir="ltr" className="mt-0.5 text-[11px] font-semibold text-slate-500">
              {APP_COPYRIGHT}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
````

## `src/components/InstallGuideModal.tsx`

````tsx
import { CheckCircle2, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface InstallGuideModalProps {
  isOpen: boolean;
  isInstalled: boolean;
  onClose: () => void;
}

export function InstallGuideModal({
  isOpen,
  isInstalled,
  onClose,
}: InstallGuideModalProps) {
  useModalBehavior(isOpen, onClose);
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تثبيت التطبيق على الموبايل"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                تحميل وتثبيت التطبيق على الموبايل
              </h3>
              <p className="text-xs text-slate-500">
                ليعمل كتطبيق مستقل بدون إنترنت 100%
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isInstalled ? (
          <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-emerald-50 p-4 text-emerald-900 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
            <p className="text-sm font-bold">
              التطبيق مثبت بالفعل ويعمل بشكل محلي كامل بدون إنترنت!
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-right">
            <div className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
              <p className="text-xs font-extrabold text-teal-800">
                على أندرويد (Google Chrome):
              </p>
              <ol className="mt-1.5 space-y-1 text-xs font-medium text-slate-600">
                <li className="flex items-center gap-1.5">
                  <span>1. اضغطي على قائمة المتصفح بالأعلى</span>
                  <MoreVertical className="inline h-3.5 w-3.5 text-slate-700" />
                </li>
                <li>2. اختاري <strong>"تثبيت التطبيق"</strong> أو <strong>"إضافة إلى الشاشة الرئيسية"</strong></li>
                <li>3. اضغطي <strong>"تثبيت"</strong> — وسيظهر كأيقونة تطبيق على الموبايل ويعمل بدون إنترنت.</li>
              </ol>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
              <p className="text-xs font-extrabold text-slate-700">
                على آيفون (Safari):
              </p>
              <ol className="mt-1.5 space-y-1 text-xs font-medium text-slate-600">
                <li className="flex items-center gap-1.5">
                  <span>1. اضغطي على زر المشاركة بالأسفل</span>
                  <Share className="inline h-3.5 w-3.5 text-slate-700" />
                </li>
                <li>2. اختاري <strong>"إضافة إلى الصفحة الرئيسية"</strong> (Add to Home Screen).</li>
              </ol>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-2xl bg-[#0F766E] py-3 text-sm font-extrabold text-white active:scale-[0.98]"
        >
          فهمت
        </button>
      </div>
    </div>
  );
}
````

## `android/app/build.gradle`

````groovy
apply plugin: 'com.android.application'

android {
    namespace "com.masroufelbeit.app"
    compileSdk rootProject.ext.compileSdkVersion
    defaultConfig {
        applicationId "com.masroufelbeit.app"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        def ciRun = System.getenv("GITHUB_RUN_NUMBER")
        versionCode ciRun ? Math.max(10401, 10400 + ciRun.toInteger()) : 10401
        versionName System.getenv("APP_VERSION_NAME") ?: "1.4.1"
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
        aaptOptions {
             // Files and dirs to omit from the packaged assets dir, modified to accommodate modern web apps.
             // Default: https://android.googlesource.com/platform/frameworks/base/+/282e181b58cf72b6ca770dc7ca5f91f135444502/tools/aapt/AaptAssets.cpp#61
            ignoreAssetsPattern '!.svn:!.git:!.ds_store:!*.scc:.*:!CVS:!thumbs.db:!picasa.ini:!*~'
        }
    }
    signingConfigs {
        release {
            def keystorePath = System.getenv("ANDROID_KEYSTORE_PATH")
            if (keystorePath && file(keystorePath).exists()) {
                storeFile file(keystorePath)
                storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias System.getenv("ANDROID_KEY_ALIAS")
                keyPassword System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
            def keystorePath = System.getenv("ANDROID_KEYSTORE_PATH")
            if (keystorePath && file(keystorePath).exists()) {
                signingConfig signingConfigs.release
            }
        }
    }
}

repositories {
    flatDir{
        dirs '../capacitor-cordova-android-plugins/src/main/libs', 'libs'
    }
}

dependencies {
    implementation fileTree(include: ['*.jar'], dir: 'libs')
    implementation "androidx.appcompat:appcompat:$androidxAppCompatVersion"
    implementation "androidx.coordinatorlayout:coordinatorlayout:$androidxCoordinatorLayoutVersion"
    implementation "androidx.core:core-splashscreen:$coreSplashScreenVersion"
    implementation project(':capacitor-android')
    testImplementation "junit:junit:$junitVersion"
    androidTestImplementation "androidx.test.ext:junit:$androidxJunitVersion"
    androidTestImplementation "androidx.test.espresso:espresso-core:$androidxEspressoCoreVersion"
    implementation project(':capacitor-cordova-android-plugins')
}

apply from: 'capacitor.build.gradle'

try {
    def servicesJSON = file('google-services.json')
    if (servicesJSON.text) {
        apply plugin: 'com.google.gms.google-services'
    }
} catch(Exception e) {
    logger.info("google-services.json not found, google-services plugin not applied. Push Notifications won't work")
}
````

## `android/app/src/main/AndroidManifest.xml`

````xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <application
        android:allowBackup="false"
        android:fullBackupContent="false"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">

        <activity
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"
            android:name=".MainActivity"
            android:label="@string/title_activity_main"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:launchMode="singleTask"
            android:exported="true">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <meta-data
                android:name="android.app.shortcuts"
                android:resource="@xml/shortcuts" />

        </activity>

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths"></meta-data>
        </provider>
    </application>

    <!-- Permissions -->

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />

    <queries>
        <intent>
            <action android:name="android.speech.RecognitionService" />
        </intent>
        <intent>
            <action android:name="android.speech.action.RECOGNIZE_SPEECH" />
        </intent>
    </queries>
</manifest>
````

## `android/app/src/main/java/com/masroufelbeit/app/MainActivity.java`

````java
package com.masroufelbeit.app;

import android.content.Intent;
import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    private String pendingQuickAction;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        captureQuickAction(getIntent());

        if (getBridge() != null) {
            getBridge().addWebViewListener(new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    super.onPageLoaded(webView);
                    String url = webView != null ? webView.getUrl() : null;
                    if (url != null && !url.equals("about:blank")) {
                        flushPendingQuickAction(webView);
                    }
                }
            });
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureQuickAction(intent);
        if (getBridge() != null && getBridge().getWebView() != null) {
            final WebView webView = getBridge().getWebView();
            webView.post(() -> flushPendingQuickAction(webView));
        }
    }

    private void captureQuickAction(Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();
        if ("com.masroufelbeit.app.QUICK_EXPENSE".equals(action)) {
            pendingQuickAction = "expense";
        } else if ("com.masroufelbeit.app.QUICK_INCOME".equals(action)) {
            pendingQuickAction = "income";
        }
    }

    private void flushPendingQuickAction(WebView webView) {
        if (pendingQuickAction == null || webView == null) {
            return;
        }
        final String quickType = pendingQuickAction;
        pendingQuickAction = null;
        final String js = "window.__MASROUF_QUICK_ACTION__='" + quickType + "';"
                + "window.dispatchEvent(new CustomEvent('masroufQuickAction',{detail:'" + quickType + "'}));";
        webView.evaluateJavascript(js, null);
    }
}
````

## `android/app/src/main/res/values/ic_launcher_background.xml`

````xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#0F766E</color>
</resources>
````

## `android/app/src/main/res/values/strings.xml`

````xml
<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">مصروف البيت</string>
    <string name="title_activity_main">مصروف البيت</string>
    <string name="package_name">com.masroufelbeit.app</string>
    <string name="custom_url_scheme">com.masroufelbeit.app</string>
    <string name="shortcut_expense_short">تسجيل مصروف</string>
    <string name="shortcut_expense_long">تسجيل مصروف سريع</string>
    <string name="shortcut_income_short">استلام مصروف</string>
    <string name="shortcut_income_long">استلام مصروف (إضافة رصيد)</string>
</resources>
````

## `android/app/src/main/res/xml/shortcuts.xml`

````xml
<?xml version="1.0" encoding="utf-8"?>
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
    <shortcut
        android:shortcutId="quick_expense"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher_round"
        android:shortcutShortLabel="@string/shortcut_expense_short"
        android:shortcutLongLabel="@string/shortcut_expense_long">
        <intent
            android:action="com.masroufelbeit.app.QUICK_EXPENSE"
            android:targetPackage="com.masroufelbeit.app"
            android:targetClass="com.masroufelbeit.app.MainActivity" />
    </shortcut>
    <shortcut
        android:shortcutId="quick_income"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher_round"
        android:shortcutShortLabel="@string/shortcut_income_short"
        android:shortcutLongLabel="@string/shortcut_income_long">
        <intent
            android:action="com.masroufelbeit.app.QUICK_INCOME"
            android:targetPackage="com.masroufelbeit.app"
            android:targetClass="com.masroufelbeit.app.MainActivity" />
    </shortcut>
</shortcuts>
````

## `android/app/src/main/res/xml/data_extraction_rules.xml`

````xml
<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="root" />
        <exclude domain="file" />
        <exclude domain="database" />
        <exclude domain="sharedpref" />
        <exclude domain="external" />
    </cloud-backup>
    <device-transfer>
        <exclude domain="root" />
        <exclude domain="file" />
        <exclude domain="database" />
        <exclude domain="sharedpref" />
        <exclude domain="external" />
    </device-transfer>
</data-extraction-rules>
````

---
## Binary Assets Generator (`public/*.png` & `android/app/src/main/res/mipmap-*/drawable*/splash.png`)

بعد تشغيل `npm install && npm run build && npx cap add android`، شغّل هذا السكربت عبر Node.js لتوليد أيقونات PWA وأيقونات وشاشات الأندرويد المخصصة بالكامل بدون أي مكتبات خارجية:

````js
const fs = require("fs");
const zlib = require("zlib");

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}
function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, makeChunk("IHDR", ihdr), makeChunk("IDAT", idat), makeChunk("IEND", Buffer.alloc(0))]);
}
function sdRoundedBox(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
}
function sdSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function blendOver(rgba, idx, r, g, b, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  if (a <= 0) return;
  const dstA = rgba[idx + 3] / 255;
  const outA = a + dstA * (1 - a);
  if (outA <= 0) return;
  rgba[idx] = Math.round((r * a + rgba[idx] * dstA * (1 - a)) / outA);
  rgba[idx + 1] = Math.round((g * a + rgba[idx + 1] * dstA * (1 - a)) / outA);
  rgba[idx + 2] = Math.round((b * a + rgba[idx + 2] * dstA * (1 - a)) / outA);
  rgba[idx + 3] = Math.round(outA * 255);
}
function drawEmblemPixel(rgba, idx, px, py, aa) {
  const dRoof1 = sdSegment(px, py, 116, 230, 256, 116) - 14;
  const dRoof2 = sdSegment(px, py, 256, 116, 396, 230) - 14;
  const dRoof = Math.min(dRoof1, dRoof2);
  if (dRoof < aa) blendOver(rgba, idx, 167, 243, 208, 1 - Math.max(0, dRoof) / aa);
  const dBody = sdRoundedBox(px, py, 256, 304, 124, 86, 36);
  if (dBody < aa) {
    const wt = Math.max(0, Math.min(1, (py - 218) / 172));
    blendOver(rgba, idx, Math.round(255 * (1 - wt) + 230 * wt), Math.round(255 * (1 - wt) + 244 * wt), Math.round(255 * (1 - wt) + 241 * wt), 1 - Math.max(0, dBody) / aa);
  }
  const dLine1 = sdRoundedBox(px, py, 206, 277, 38, 9, 9);
  if (dLine1 < aa) blendOver(rgba, idx, 15, 118, 110, 0.22 * (1 - Math.max(0, dLine1) / aa));
  const dLine2 = sdRoundedBox(px, py, 194, 311, 26, 9, 9);
  if (dLine2 < aa) blendOver(rgba, idx, 15, 118, 110, 0.16 * (1 - Math.max(0, dLine2) / aa));
  const dClasp = sdRoundedBox(px, py, 335, 304, 57, 28, 22);
  if (dClasp < aa) blendOver(rgba, idx, 16, 185, 129, 1 - Math.max(0, dClasp) / aa);
  const dDot = Math.hypot(px - 310, py - 304) - 12;
  if (dDot < aa) blendOver(rgba, idx, 255, 255, 255, 1 - Math.max(0, dDot) / aa);
}
function renderFullIcon(size, outPath) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = size / 512, aa = 1.2 / scale;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = (x + 0.5) / scale, py = (y + 0.5) / scale, idx = (y * size + x) * 4;
      const t = (px + py) / 1024;
      rgba[idx] = Math.round(15 * (1 - t) + 13 * t);
      rgba[idx + 1] = Math.round(118 * (1 - t) + 92 * t);
      rgba[idx + 2] = Math.round(110 * (1 - t) + 86 * t);
      rgba[idx + 3] = 255;
      drawEmblemPixel(rgba, idx, px, py, aa);
    }
  }
  fs.writeFileSync(outPath, encodePNG(size, size, rgba));
}
function renderLauncherIcon(size, shape, outPath) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = size / 512, aa = 1.3 / scale;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = (x + 0.5) / scale, py = (y + 0.5) / scale, idx = (y * size + x) * 4;
      if (shape === "foreground") {
        drawEmblemPixel(rgba, idx, (px - 256) / 0.66 + 256, (py - 256) / 0.66 + 256, aa / 0.66);
      } else {
        const dMask = shape === "round"
          ? Math.hypot(px - 256, py - 256) - 244
          : sdRoundedBox(px, py, 256, 256, 236, 236, 56);
        const maskAlpha = dMask < aa ? 1 - Math.max(0, dMask) / aa : 0;
        if (maskAlpha > 0) {
          const t = (px + py) / 1024;
          blendOver(rgba, idx, Math.round(15 * (1 - t) + 13 * t), Math.round(118 * (1 - t) + 92 * t), Math.round(110 * (1 - t) + 86 * t), maskAlpha);
          if (maskAlpha > 0.95) drawEmblemPixel(rgba, idx, (px - 256) / 0.92 + 256, (py - 256) / 0.92 + 256, aa / 0.92);
        }
      }
    }
  }
  fs.writeFileSync(outPath, encodePNG(size, size, rgba));
}
function renderSplash(width, height, outPath) {
  const rgba = Buffer.alloc(width * height * 4);
  const scale = (Math.min(width, height) * 0.34) / 512, aa = 1.4 / scale;
  const cx = width / 2, cy = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4, t = (x / width + y / height) / 2;
      rgba[idx] = Math.round(15 * (1 - t) + 13 * t);
      rgba[idx + 1] = Math.round(118 * (1 - t) + 92 * t);
      rgba[idx + 2] = Math.round(110 * (1 - t) + 86 * t);
      rgba[idx + 3] = 255;
      const px = (x + 0.5 - cx) / scale + 256, py = (y + 0.5 - cy) / scale + 256;
      if (px >= 40 && px <= 472 && py >= 40 && py <= 472) drawEmblemPixel(rgba, idx, px, py, aa);
    }
  }
  fs.writeFileSync(outPath, encodePNG(width, height, rgba));
}

renderFullIcon(192, "public/pwa-192x192.png");
renderFullIcon(512, "public/pwa-512x512.png");
renderFullIcon(180, "public/apple-touch-icon.png");

for (const [dir, iconSz, fgSz] of [["mipmap-mdpi",48,108],["mipmap-hdpi",72,162],["mipmap-xhdpi",96,216],["mipmap-xxhdpi",144,324],["mipmap-xxxhdpi",192,432]]) {
  renderLauncherIcon(iconSz, "square", `android/app/src/main/res/${dir}/ic_launcher.png`);
  renderLauncherIcon(iconSz, "round", `android/app/src/main/res/${dir}/ic_launcher_round.png`);
  renderLauncherIcon(fgSz, "foreground", `android/app/src/main/res/${dir}/ic_launcher_foreground.png`);
}
for (const [dir, w, h] of [["drawable",480,320],["drawable-land-mdpi",480,320],["drawable-land-hdpi",800,480],["drawable-land-xhdpi",1280,720],["drawable-land-xxhdpi",1600,960],["drawable-land-xxxhdpi",1920,1280],["drawable-port-mdpi",320,480],["drawable-port-hdpi",480,800],["drawable-port-xhdpi",720,1280],["drawable-port-xxhdpi",960,1600],["drawable-port-xxxhdpi",1280,1920]]) {
  renderSplash(w, h, `android/app/src/main/res/${dir}/splash.png`);
}
````
