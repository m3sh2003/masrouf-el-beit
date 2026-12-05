# مصروف البيت (Masrouf El-Beit) v1.3.0 — Full Verbatim Source Code Bundle

> يحتوي هذا الملف على الكود المصدري الكامل والحرفي لجميع ملفات المشروع المحدّث لإصدار **v1.3.0** (49 ملفاً)، لتسليمه مباشرة إلى أي وكيل ذكاء اصطناعي لإعادة إنشاء التطبيق 1:1 بدون أخطاء. راجع [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md) للتوثيق المعماري والمنطقي الكامل.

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
13. `public/privacy.html`
14. `src/vite-env.d.ts`
15. `src/index.css`
16. `src/main.tsx`
17. `src/sw.ts`
18. `src/App.tsx`
19. `src/constants/categories.ts`
20. `src/constants/currencies.ts`
21. `src/db/database.ts`
22. `src/db/__tests__/backup.test.ts`
23. `src/hooks/useModalBehavior.ts`
24. `src/hooks/usePwaInstall.ts`
25. `src/utils/format.ts`
26. `src/utils/summary.ts`
27. `src/utils/shareFile.ts`
28. `src/utils/exportTypes.ts`
29. `src/utils/exportPdf.ts`
30. `src/utils/exportXlsx.ts`
31. `src/utils/imageCompress.ts`
32. `src/utils/notifications.ts`
33. `src/utils/__tests__/appLogic.test.ts`
34. `src/components/HeroSummary.tsx`
35. `src/components/SavingsCard.tsx`
36. `src/components/RecurringBillsCard.tsx`
37. `src/components/AnalyticsCard.tsx`
38. `src/components/LedgerList.tsx`
39. `src/components/TransactionModal.tsx`
40. `src/components/ExportShareModal.tsx`
41. `src/components/SettingsModal.tsx`
42. `src/components/InstallGuideModal.tsx`
43. `android/app/build.gradle`
44. `android/app/src/main/AndroidManifest.xml`
45. `android/app/src/main/java/com/masroufelbeit/app/MainActivity.java`
46. `android/app/src/main/res/values/ic_launcher_background.xml`
47. `android/app/src/main/res/values/strings.xml`
48. `android/app/src/main/res/xml/shortcuts.xml`
49. `android/app/src/main/res/xml/data_extraction_rules.xml`
50. `scripts/generate-icons` (سكربت توليد أيقونات PWA و Android mipmap/splash)

---
## `package.json`

````json
{
  "name": "masrouf-el-beit",
  "private": true,
  "version": "1.3.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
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
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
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

      - name: Build Android APK & Release AAB
        env:
          ANDROID_KEYSTORE_PASSWORD: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          ANDROID_KEY_ALIAS: ${{ secrets.ANDROID_KEY_ALIAS }}
          ANDROID_KEY_PASSWORD: ${{ secrets.ANDROID_KEY_PASSWORD }}
          APP_VERSION_NAME: "1.3.${{ github.run_number }}"
        run: |
          cd android
          chmod +x gradlew
          if [ "$RELEASE_SIGNED" = "true" ]; then
            ./gradlew assembleRelease bundleRelease --no-daemon
          else
            ./gradlew assembleDebug bundleRelease --no-daemon
          fi

      - name: Prepare APK and AAB files
        run: |
          if [ "$RELEASE_SIGNED" = "true" ]; then
            cp android/app/build/outputs/apk/release/app-release.apk masrouf-el-beit.apk
            cp android/app/build/outputs/bundle/release/app-release.aab masrouf-el-beit.aab
            echo "AAB_FILENAME=masrouf-el-beit.aab" >> "$GITHUB_ENV"
          else
            cp android/app/build/outputs/apk/debug/app-debug.apk masrouf-el-beit.apk
            cp android/app/build/outputs/bundle/release/app-release.aab masrouf-el-beit-unsigned.aab
            echo "AAB_FILENAME=masrouf-el-beit-unsigned.aab" >> "$GITHUB_ENV"
          fi

      - name: Upload APK Artifact
        uses: actions/upload-artifact@v4
        with:
          name: masrouf-el-beit-apk
          path: masrouf-el-beit.apk

      - name: Upload AAB Artifact (Google Play)
        uses: actions/upload-artifact@v4
        with:
          name: masrouf-el-beit-aab
          path: ${{ env.AAB_FILENAME }}

      - name: Publish GitHub Release
        uses: softprops/action-gh-release@v2
        with:
          tag_name: v1.3.${{ github.run_number }}
          name: مصروف البيت v1.3.${{ github.run_number }}
          body: |
            تطبيق **مصروف البيت** للأندرويد (v1.3.0).
            - للتثبيت المباشر على الموبايل: نزّل ملف `masrouf-el-beit.apk`.
            - للرفع على متجر Google Play: ملف `${{ env.AAB_FILENAME }}` (التوقيع التلقائي: `${{ env.RELEASE_SIGNED }}` — يجب أن يكون `true` لقبوله في Google Play).
          files: |
            masrouf-el-beit.apk
            ${{ env.AAB_FILENAME }}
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

````svg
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
      <span class="badge">تطبيق أوفلاين 100% — خصوصية كاملة</span>
      <h1>سياسة الخصوصية — تطبيق مصروف البيت</h1>
      <p><strong>تاريخ التحديث:</strong> ديسمبر 2026</p>

      <h2>1. جمع البيانات وتخزينها</h2>
      <p>
        يعمل تطبيق <strong>مصروف البيت</strong> محلياً بالكامل على جهازك بدون إنشاء حسابات أو تسجيل دخول وبدون أي خادم خارجي.
        جميع البيانات التي تدخلها (المبالغ المستلمة، المصروفات، الملاحظات، التحويش، والإعدادات) تُحفظ محلياً فقط داخل قاعدة بيانات جهازك (<code>IndexedDB</code>).
      </p>

      <h2>2. عدم مشاركة البيانات مع أي طرف ثالث</h2>
      <p>
        نحن لا نجمع ولا نرفع ولا نبيع ولا نشارك أي بيانات مالية أو شخصية مع أي جهة خارجية أو شركة إعلانات أو خدمات تحليل.
        عند استخدامك لميزة التصدير أو المشاركة (ملخص واتساب، PDF، Excel، أو النسخة الاحتياطية JSON)، يتم إنشاء الملف محلياً على جهازك وتتم مشاركته فقط بناءً على اختيارك الصريح.
      </p>

      <h2>3. الأذونات (Permissions)</h2>
      <p>
        قد يطلب التطبيق في نسخة الأندرويد إذن <strong>الإشعارات (Notifications)</strong> فقط إذا قمت بتفعيل خيار التذكير اليومي من الإعدادات، وتعمل هذه الإشعارات محلياً على جهازك دون اتصال بالإنترنت.
      </p>

      <h2>4. حذف البيانات</h2>
      <p>
        لك التحكم الكامل في بياناتك؛ يمكنك مسح بيانات أي شهر أو حذف التطبيق في أي وقت ليتم مسح كافة البيانات المخزنة على جهازك نهائياً.
      </p>

      <hr />

      <section class="ltr" lang="en">
        <h1>Privacy Policy — Masrouf El-Beit</h1>
        <p><strong>Last Updated:</strong> December 2026</p>

        <h2>1. Data Collection &amp; Local Storage</h2>
        <p>
          <strong>Masrouf El-Beit</strong> is an offline-first household expense tracker with no user accounts, no sign-in, and no backend server.
          All entries you record (allowances, expenses, notes, savings, and settings) are stored strictly locally on your device inside <code>IndexedDB</code>.
        </p>

        <h2>2. No Third-Party Data Sharing</h2>
        <p>
          We do not collect, transmit, sell, or share any personal or financial data with third parties, analytics providers, or ad networks.
          Exported reports (WhatsApp summary, PDF, Excel, or JSON backups) are generated locally on your device and shared only when you explicitly initiate sharing or downloading.
        </p>

        <h2>3. Permissions</h2>
        <p>
          The Android app may request notification permission solely to deliver optional local daily reminder notifications if you enable them in Settings.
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
    <App />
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
  ChevronLeft,
  ChevronRight,
  Download,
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
import { RecurringBillsCard } from './components/RecurringBillsCard';
import { SavingsCard } from './components/SavingsCard';
import { SettingsModal } from './components/SettingsModal';
import {
  TransactionModal,
  type QuickNoteSuggestion,
} from './components/TransactionModal';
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
  computeMonthSummary,
  computePrevMonthSpentForPeriod,
  computeSavingsStats,
} from './utils/summary';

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

  useEffect(() => {
    if (rawSettingsQuery === undefined || reminderSyncedRef.current) return;
    reminderSyncedRef.current = true;
    if (Capacitor.isNativePlatform() && dailyReminderEnabled) {
      void syncDailyReminderNotification(true);
    }
  }, [rawSettingsQuery, dailyReminderEnabled]);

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
          isCurrentMonth={monthKey === currentRealMonth}
          remaining={summary.remaining}
          dailyAverage={summary.dailyAverage}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onTogglePrivacy={() =>
            void setSetting(SETTINGS_KEYS.PRIVACY_MODE, !privacyMode)
          }
        />

        {/* Primary Action Buttons */}
        <section aria-label="إجراءات سريعة" className="no-print grid grid-cols-2 gap-3">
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
        </section>

        {/* Collapsible Savings Box Card + Optional Goal */}
        <SavingsCard
          savingsBalance={savingsStats.balance}
          monthAdded={savingsStats.monthAdded}
          monthWithdrawn={savingsStats.monthWithdrawn}
          savingsGoal={savingsGoal}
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
          categories={categories}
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
          onSelectCategory={setSelectedCategoryId}
        />

        {/* Chronological Transaction Ledger */}
        <LedgerList
          transactions={monthTransactions}
          categoriesMap={categoriesMap}
          selectedCategoryId={selectedCategoryId}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          receiptTxIds={receiptTxIds}
          onClearCategoryFilter={() => setSelectedCategoryId(null)}
          onEditTransaction={openEditModal}
        />
      </main>

      {/* Subtle Floating '+' Button when scrolled */}
      {showFloatingAdd &&
        !txModalOpen &&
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
        quickNotes={
          (editingTx?.type ?? txModalMode) === 'expense'
            ? recentMeta.expenseNotes
            : recentMeta.incomeNotes
        }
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
        onClose={() => setExportModalOpen(false)}
        onToast={showToast}
      />

      {/* Settings & Backup Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        monthKey={monthKey}
        carryOverEnabled={carryOverEnabled}
        dailyReminderEnabled={dailyReminderEnabled}
        currencyCode={currencyCode}
        currencySymbol={activeCurrency.symbol}
        categories={categories}
        categoryBudgets={categoryBudgets}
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
];

export function getCurrencyByCode(code?: string | null): CurrencyOption {
  return (
    SUPPORTED_CURRENCIES.find((c) => c.code === code) ?? SUPPORTED_CURRENCIES[0]
  );
}
````

## `src/db/database.ts`

````ts
import Dexie, { type Table } from 'dexie';
import { DEFAULT_CATEGORIES, type ExpenseCategory } from '../constants/categories';
import { SUPPORTED_CURRENCIES } from '../constants/currencies';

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
  CURRENCY: 'currency',
  EXCHANGE_RATES: 'exchangeRates',
} as const;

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
    foreignAmount && exchangeRate && typeof input.foreignCurrency === 'string'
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
    note: input.note.trim(),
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
    Boolean(nextForeignCurrency) &&
    nextForeignAmount !== undefined &&
    nextExchangeRate !== undefined;

  await db.transactions.update(id, {
    ...updates,
    type: nextType,
    amount: nextAmount,
    timestamp: nextTimestamp,
    monthKey: nextMonthKey,
    note: (updates.note ?? existing.note).trim(),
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
  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mimeType || 'image/jpeg' });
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
      const valid = value.filter(
        (c): c is ExpenseCategory =>
          Boolean(c) &&
          typeof c === 'object' &&
          typeof (c as ExpenseCategory).id === 'string' &&
          typeof (c as ExpenseCategory).name === 'string' &&
          typeof (c as ExpenseCategory).color === 'string',
      );
      return valid.length > 0 ? { key, value: valid } : null;
    }

    case SETTINGS_KEYS.RECURRING_BILLS: {
      if (!Array.isArray(value)) return null;
      const valid = value
        .filter(
          (b): b is RecurringBill =>
            Boolean(b) &&
            typeof b === 'object' &&
            typeof (b as RecurringBill).id === 'string' &&
            typeof (b as RecurringBill).name === 'string' &&
            typeof (b as RecurringBill).categoryId === 'string',
        )
        .map((b) => ({
          id: b.id,
          name: b.name.trim(),
          categoryId: b.categoryId,
          defaultAmount:
            b.defaultAmount !== undefined &&
            Number.isFinite(Number(b.defaultAmount)) &&
            Number(b.defaultAmount) > 0
              ? Math.round(Number(b.defaultAmount) * 100) / 100
              : undefined,
        }))
        .filter((b) => b.name.length > 0);
      return { key, value: valid };
    }

    default:
      return null;
  }
}

export async function importBackupJson(
  rawText: string,
): Promise<{ transactionsCount: number; skippedCount: number }> {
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
    const monthKey =
      typeof t.monthKey === 'string' && /^\d{4}-\d{2}$/.test(t.monthKey)
        ? t.monthKey
        : toMonthKeyFromIso(timestamp);

    if (t.type === 'expense' && (typeof t.categoryId !== 'string' || !t.categoryId.trim())) {
      skippedCount += 1;
      continue;
    }

    const foreignAmount = sanitizeOptionalPositive(t.foreignAmount);
    const exchangeRate = sanitizeOptionalPositive(t.exchangeRate);
    const foreignCurrency =
      foreignAmount && exchangeRate && typeof t.foreignCurrency === 'string'
        ? t.foreignCurrency
        : undefined;

    const newIndex = sanitizedTransactions.length;
    origIndexToNewIndex.set(idx, newIndex);

    sanitizedTransactions.push({
      type: t.type,
      amount,
      categoryId: t.type === 'expense' ? t.categoryId : undefined,
      paymentMethod:
        t.type === 'income' && typeof t.paymentMethod === 'string'
          ? t.paymentMethod
          : undefined,
      recurringBillId:
        t.type === 'expense' &&
        typeof t.recurringBillId === 'string' &&
        t.recurringBillId.trim()
          ? t.recurringBillId.trim()
          : undefined,
      foreignAmount: foreignCurrency ? Math.round(foreignAmount! * 100) / 100 : undefined,
      foreignCurrency,
      exchangeRate: foreignCurrency ? exchangeRate : undefined,
      note: typeof t.note === 'string' ? t.note.trim() : '',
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

function normalizeSingleNumericTerm(term: string): string {
  const cleaned = term.replace(/[^0-9.,]/g, '');
  if (!cleaned) return '';

  // Distinguish pasted English thousands separators (e.g. 1,000 or 1,250,000.50) from decimal commas (e.g. 12,5)
  if (/^[1-9]\d{0,2}(,\d{3})+(\.\d*)?$/.test(cleaned)) {
    const noCommas = cleaned.replace(/,/g, '');
    const dotParts = noCommas.split('.');
    return dotParts.length > 2
      ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
      : noCommas;
  }

  const normalized = cleaned.includes('.')
    ? cleaned.replace(/,/g, '')
    : cleaned.replace(/,/g, '.');

  const dotParts = normalized.split('.');
  return dotParts.length > 2
    ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
    : normalized;
}

export function normalizeNumericInput(raw: string, allowPlus = false): string {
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

  if (!allowPlus) {
    return normalizeSingleNumericTerm(result);
  }

  // Collapse consecutive '+' and normalize each '+'-separated term independently
  return result
    .replace(/[^0-9.,+]/g, '')
    .replace(/\++/g, '+')
    .split('+')
    .map((term) => normalizeSingleNumericTerm(term))
    .join('+');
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
````

## `src/utils/summary.ts`

````ts
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import {
  getDaysForAverage,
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
): Promise<{ status: 'scheduled' | 'cancelled' | 'web-only' | 'denied' }> {
  if (!Capacitor.isNativePlatform()) {
    return { status: 'web-only' };
  }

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
              hour: 21,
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

## `src/components/HeroSummary.tsx`

````tsx
import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff, RefreshCw, TrendingDown } from 'lucide-react';
import { formatEGP } from '../utils/format';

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
import { formatEGP, normalizeNumericInput } from '../utils/format';

interface SavingsCardProps {
  savingsBalance: number;
  monthAdded: number;
  monthWithdrawn: number;
  savingsGoal: SavingsGoal | null;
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
    const amount = Number.parseFloat(normalizeNumericInput(goalTarget));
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
                    setGoalTarget(normalizeNumericInput(e.target.value))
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
  normalizeArabicText,
  normalizeNumericInput,
} from '../utils/format';

interface RecurringBillsCardProps {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  categories: ExpenseCategory[];
  privacyMode: boolean;
  currencySymbol: string;
  onPayBill: (bill: RecurringBill) => void;
  onToast: (msg: string) => void;
}

export function RecurringBillsCard({
  bills,
  monthTransactions,
  categories,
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

  const billStatuses = bills.map((bill) => {
    const billNameNorm = normalizeArabicText(bill.name);
    const matched = monthTransactions.filter((tx) => {
      if (tx.type !== 'expense') return false;
      if (tx.recurringBillId === bill.id) return true;
      if (!billNameNorm) return false;
      return (
        tx.categoryId === bill.categoryId &&
        normalizeArabicText(tx.note).includes(billNameNorm)
      );
    });
    const paidAmount = matched.reduce((acc, t) => acc + t.amount, 0);
    return {
      bill,
      isPaid: matched.length > 0,
      paymentCount: matched.length,
      paidAmount,
    };
  });

  const paidCount = billStatuses.filter((b) => b.isPaid).length;

  const handleAddBill = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      onToast('اكتبي اسم الالتزام أولاً');
      return;
    }
    const parsedAmt = Number.parseFloat(normalizeNumericInput(newDefaultAmt));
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
          {billStatuses.map(({ bill, isPaid, paymentCount, paidAmount }) => (
            <div
              key={bill.id}
              className={`flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 ring-1 ${
                isPaid
                  ? 'bg-emerald-50/50 ring-emerald-200/80'
                  : 'bg-slate-50/70 ring-slate-200/70'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {isPaid ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-800">
                    {bill.name}
                  </p>
                  {isPaid ? (
                    <p className="tabular-nums-clean text-[11px] font-semibold text-emerald-700">
                      {paymentCount > 1
                        ? `مدفوع (${paymentCount} دفعات): `
                        : 'مدفوع: '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(paidAmount, currencySymbol)}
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
                  onClick={() => onPayBill(bill)}
                  className={
                    isPaid
                      ? 'rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50 active:scale-95'
                      : 'rounded-xl bg-[#0F766E] px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95'
                  }
                >
                  {isPaid ? '+ دفعة' : 'تسجيل الدفع'}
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
                    setNewDefaultAmt(normalizeNumericInput(e.target.value))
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
import { PieChart, X } from 'lucide-react';
import { getCategoryIcon } from '../constants/categories';
import { formatEGP, type CategorySummaryRow } from '../utils/format';

interface AnalyticsCardProps {
  breakdown: CategorySummaryRow[];
  totalSpent: number;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  categoryBudgets: Record<string, number>;
  onSelectCategory: (categoryId: string | null) => void;
}

export function AnalyticsCard({
  breakdown,
  totalSpent,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  categoryBudgets,
  onSelectCategory,
}: AnalyticsCardProps) {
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

export type LedgerFilterTab = 'all' | 'expense' | 'income';

interface LedgerListProps {
  transactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  receiptTxIds: Set<number>;
  onClearCategoryFilter: () => void;
  onEditTransaction: (tx: Transaction) => void;
}

export function LedgerList({
  transactions,
  categoriesMap,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  receiptTxIds,
  onClearCategoryFilter,
  onEditTransaction,
}: LedgerListProps) {
  const [filterTab, setFilterTab] = useState<LedgerFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    const q = normalizeArabicText(searchQuery);

    return [...transactions]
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
  }, [transactions, selectedCategoryId, filterTab, searchQuery, categoriesMap]);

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
          placeholder="ابحثي بالملاحظة أو اسم البند..."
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
                    ? categoriesMap.get(tx.categoryId)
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
  type Transaction,
  type TransactionType,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import {
  evaluateAmountExpression,
  formatDateTimeFullArabic,
  formatEGP,
  formatMonthArabic,
  fromLocalDateTimeInputValue,
  normalizeNumericInput,
  toLocalDateTimeInputValue,
} from '../utils/format';
import { compressReceiptImage } from '../utils/imageCompress';
import { computeSavingsBalanceAt } from '../utils/summary';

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
  quickNotes?: QuickNoteSuggestion[];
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
  quickNotes = [],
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

  const [dateTimeLocal, setDateTimeLocal] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const amountInputRef = useRef<HTMLInputElement>(null);
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const initialReceiptBlobRef = useRef<Blob | null>(null);

  const setPreviewFromBlob = useCallback((blob: Blob | null) => {
    setReceiptPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return blob ? URL.createObjectURL(blob) : null;
    });
  }, []);

  useEffect(() => {
    return () => {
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

  const isDirty = isEditing
    ? amountText.trim() !==
        String(
          editingTransaction?.foreignCurrency &&
            editingTransaction.foreignCurrency !== currency.code &&
            editingTransaction.foreignAmount
            ? editingTransaction.foreignAmount
            : (editingTransaction?.amount ?? ''),
        ) ||
      note.trim() !== (editingTransaction?.note ?? '').trim() ||
      receiptRemoved ||
      (receiptBlob !== null && receiptBlob !== initialReceiptBlobRef.current)
    : amountText.trim() !==
        (initialAmount && initialAmount > 0 ? String(initialAmount) : '') ||
      note.trim() !== (initialNote ?? '').trim() ||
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
    onClose();
  }, [receiptLightboxOpen, isSaving, isDirty, confirmDiscard, onClose]);

  useModalBehavior(isOpen, handleAttemptClose);

  if (!isOpen) return null;

  const hasPlusExpr = amountText.includes('+');
  const evaluatedInputAmount = evaluateAmountExpression(amountText);
  const parsedRate = Number.parseFloat(normalizeNumericInput(fxRateText));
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
    const cleaned = normalizeNumericInput(e.target.value, isExpense);
    setAmountText(cleaned);
    if (confirmDiscard) setConfirmDiscard(false);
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
      setPreviewFromBlob(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر تحميل صورة الفاتورة',
      );
    } finally {
      setIsCompressingReceipt(false);
    }
  };

  const saveEntry = async (keepOpenForNext: boolean) => {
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

    setIsSaving(true);
    setErrorMsg(null);

    try {
      const isoTimestamp = fromLocalDateTimeInputValue(dateTimeLocal);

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
                          setFxRateText(normalizeNumericInput(e.target.value))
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
              <label className="mb-2 block text-xs font-bold text-slate-600">
                بند المصروف
              </label>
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
                setNote(e.target.value);
                if (confirmDiscard) setConfirmDiscard(false);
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
                      setPreviewFromBlob(null);
                    }}
                    aria-label="حذف صورة الفاتورة"
                    className="rounded-xl bg-rose-50 p-1.5 text-rose-600 ring-1 ring-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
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
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { MonthlyExportData } from '../utils/exportTypes';
import { formatMonthArabic, generateWhatsAppSummary } from '../utils/format';
import { copyTextToClipboard, shareTextContent } from '../utils/shareFile';

interface ExportShareModalProps {
  isOpen: boolean;
  data: MonthlyExportData;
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
  onClose,
  onToast,
}: ExportShareModalProps) {
  const [busyAction, setBusyAction] = useState<'pdf' | 'xlsx' | null>(null);

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const monthTitle = formatMonthArabic(data.monthKey);
  const isNative = Capacitor.isNativePlatform();

  const buildSummaryText = () =>
    generateWhatsAppSummary({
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
      onToast('تم نسخ ملخص الشهر للواتساب ✓');
      onClose();
    } catch {
      onToast('تعذر نسخ الملخص');
    }
  };

  const handleWhatsAppShare = async () => {
    try {
      const result = await shareTextContent(
        `ملخص مصروف البيت - ${monthTitle}`,
        buildSummaryText(),
      );
      if (result === 'shared') {
        onClose();
      } else if (result === 'copied') {
        onToast('تم نسخ ملخص الشهر للواتساب ✓');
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
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Download,
  ExternalLink,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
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
  importBackupJson,
  markBackupCompleted,
  resetCategoriesToDefault,
  resetMonthTransactions,
  saveCategories,
  SETTINGS_KEYS,
  setSetting,
} from '../db/database';
import {
  isNativeCapacitorApp,
  syncDailyReminderNotification,
} from '../utils/notifications';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { shareOrDownloadFile } from '../utils/shareFile';
import {
  formatEGP,
  formatMonthArabic,
  normalizeNumericInput,
} from '../utils/format';

interface SettingsModalProps {
  isOpen: boolean;
  monthKey: string;
  carryOverEnabled: boolean;
  dailyReminderEnabled: boolean;
  currencyCode: string;
  currencySymbol: string;
  categories: ExpenseCategory[];
  categoryBudgets: Record<string, number>;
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
  currencyCode,
  currencySymbol,
  categories,
  categoryBudgets,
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

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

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
    const res = await syncDailyReminderNotification(nextVal);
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
          ? 'تم تفعيل التذكير اليومي الساعة 9 مساءً ✓'
          : 'تم إيقاف التذكير اليومي',
      );
    }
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
    const parsedBudget = Number.parseFloat(normalizeNumericInput(catBudgetText));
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

          {/* Daily 9 PM Reminder (Capacitor APK) */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Bell className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  تذكير يومي الساعة 9 مساءً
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
                          setCatBudgetText(normalizeNumericInput(e.target.value))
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

                <div className="flex items-center justify-between gap-2 pt-1">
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
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3">
                <p className="text-xs font-bold text-amber-900">
                  استبدال البيانات الحالية بالملف: {pendingImportFileName}؟
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleConfirmImport}
                    className="flex-1 rounded-lg bg-amber-600 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    نعم، استعادة الآن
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

````gradle
apply plugin: 'com.android.application'

android {
    namespace "com.masroufelbeit.app"
    compileSdk rootProject.ext.compileSdkVersion
    defaultConfig {
        applicationId "com.masroufelbeit.app"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        def ciRun = System.getenv("GITHUB_RUN_NUMBER")
        versionCode ciRun ? Math.max(5, ciRun.toInteger() + 10) : 5
        versionName System.getenv("APP_VERSION_NAME") ?: "1.3.0"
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
