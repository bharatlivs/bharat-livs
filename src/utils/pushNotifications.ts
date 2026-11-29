/**
 * Web Push Notification Architecture Preparation
 * 
 * IMPORTANT:
 * - Actual background push notifications require a backend push service and VAPID keys.
 * - Permission is NOT requested automatically on app launch.
 * - Users can explicitly opt-in via the Notification Center or Account settings.
 */

export interface PushStatus {
  isSupported: boolean;
  permission: NotificationPermission;
  isSubscribed: boolean;
}

export const getPushNotificationStatus = async (): Promise<PushStatus> => {
  if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
    return {
      isSupported: false,
      permission: 'default',
      isSubscribed: false
    };
  }

  let isSubscribed = false;
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    isSubscribed = Boolean(subscription);
  } catch {
    isSubscribed = false;
  }

  return {
    isSupported: true,
    permission: Notification.permission,
    isSubscribed
  };
};

/**
 * Request notification permission upon explicit user action
 */
export const requestPushNotificationPermission = async (): Promise<boolean> => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    alert('Web Push Notifications are not supported by this browser.');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      console.log('Push notification permission granted.');
      return true;
    }
    return false;
  } catch (e) {
    console.warn('Error requesting notification permission:', e);
    return false;
  }
};
