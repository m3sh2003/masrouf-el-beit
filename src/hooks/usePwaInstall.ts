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
