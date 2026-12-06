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
