// Web Push subscribe/unsubscribe helpers for the daily re-engagement
// notification (see server/src/services/push.js for the sending side and
// public/sw.js for the 'push' / 'notificationclick' handlers).

export function isPushSupported() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

export function getNotificationPermission() {
  return isPushSupported() ? Notification.permission : 'unsupported';
}

// The VAPID public key arrives as the URL-safe base64 string web-push
// generates; pushManager.subscribe() needs it as a Uint8Array.
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

// The subscription already on this browser for this app, if any — used to
// show the right toggle state on load without re-subscribing.
export async function getExistingSubscription() {
  if (!isPushSupported()) return null;
  const registration = await navigator.serviceWorker.ready;
  return registration.pushManager.getSubscription();
}

export async function subscribeToPush(vapidPublicKey) {
  if (!isPushSupported()) throw new Error('Notifications are not supported in this browser.');
  if (!vapidPublicKey) throw new Error('Push notifications are not set up yet.');

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    const err = new Error('Notification permission was not granted.');
    err.code = 'PERMISSION_DENIED';
    throw err;
  }

  const registration = await navigator.serviceWorker.ready;
  const existing = await registration.pushManager.getSubscription();
  if (existing) return existing;

  return registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
  });
}

export async function unsubscribeFromPush() {
  const subscription = await getExistingSubscription();
  if (!subscription) return null;
  const endpoint = subscription.endpoint;
  await subscription.unsubscribe();
  return endpoint;
}
