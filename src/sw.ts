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
