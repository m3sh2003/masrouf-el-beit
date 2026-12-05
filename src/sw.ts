import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';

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

// Cache Google Fonts stylesheets for offline Cairo typography
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new StaleWhileRevalidate({
    cacheName: 'google-fonts-stylesheets',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  }),
);

// Cache Google Fonts webfonts files for 1 year
registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'google-fonts-webfonts',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  }),
);
