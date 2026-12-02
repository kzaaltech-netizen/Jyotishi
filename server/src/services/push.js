// Web Push (daily re-engagement notifications), riding on the standard
// Push API / VAPID protocol — no third-party notification service, no app
// store SDK, just the browser's own push infrastructure. Any page that has
// subscribed (see routes/push.js) gets a once-a-day nudge back to the app;
// see routes/cron.js for the scheduled job that calls sendDailyNotifications.
//
// Requires VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / VAPID_SUBJECT in the
// environment. Generate a keypair once with `npx web-push generate-vapid-keys`
// and keep it stable — rotating it invalidates every existing subscription,
// since the browser ties a subscription to the public key it was created with.
// web-push ships as a plain CommonJS module (no named-export map Node can see
// statically), so it has to come in through the default import and be
// destructured afterwards — a direct `import { sendNotification } from
// 'web-push'` throws "Named export not found" at module load time.
import webpush from 'web-push';
import prisma from '../db.js';

const { setVapidDetails, sendNotification } = webpush;

const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env;
const configured = Boolean(VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY);

if (configured) {
  setVapidDetails(VAPID_SUBJECT || 'mailto:support@jyotishly.com', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
} else {
  console.warn('WARNING: VAPID_PUBLIC_KEY/VAPID_PRIVATE_KEY are not set — push notifications are disabled until they are.');
}

export function isPushConfigured() {
  return configured;
}

export function getVapidPublicKey() {
  return VAPID_PUBLIC_KEY || null;
}

// Called from POST /api/push/subscribe. One row per endpoint (browser+device),
// not per user — the same person can have a phone and a laptop subscribed at
// once. Upserts so re-subscribing (e.g. the browser rotated the endpoint, or
// the user just re-ticked an already-on toggle) updates the keys/locale in
// place instead of erroring on the unique constraint.
export async function saveSubscription(userId, subscription, locale) {
  const { endpoint, keys } = subscription || {};
  if (!endpoint || !keys?.p256dh || !keys?.auth) {
    throw new Error('A valid push subscription (endpoint and keys) is required.');
  }
  return prisma.pushSubscription.upsert({
    where: { endpoint },
    update: { userId, p256dh: keys.p256dh, auth: keys.auth, locale: locale || 'en' },
    create: { userId, endpoint, p256dh: keys.p256dh, auth: keys.auth, locale: locale || 'en' },
  });
}

// Called from POST /api/push/unsubscribe. Scoped to the requesting user so
// one person can never deregister someone else's device by guessing an
// endpoint string; deleteMany rather than delete so an endpoint that's
// already gone (double-click, stale tab) is a silent no-op, not a 404.
export async function removeSubscription(userId, endpoint) {
  if (!endpoint) return { count: 0 };
  return prisma.pushSubscription.deleteMany({ where: { userId, endpoint } });
}

// A short, warm line per supported UI locale — kept here rather than pulled
// from the frontend's src/content/app/*.js files, since this server package
// is deployed independently of the frontend build and has no access to them.
// Keys match the app's locale codes (see src/content/locales.js).
const COPY = {
  en: { title: '✨ Your sky has shifted since yesterday', body: 'See what today looks like for you.' },
  hi: { title: '✨ कल से आपका आकाश बदल गया है', body: 'देखें आज आपके लिए क्या है।' },
  mr: { title: '✨ कालपासून तुमचे आकाश बदलले आहे', body: 'आज तुमच्यासाठी काय आहे ते पाहा.' },
  bn: { title: '✨ গতকাল থেকে আপনার আকাশ বদলেছে', body: 'আজ আপনার জন্য কী আছে দেখুন।' },
  ta: { title: '✨ நேற்றிலிருந்து உங்கள் வானம் மாறியுள்ளது', body: 'இன்று உங்களுக்காக என்ன இருக்கிறது என்று பாருங்கள்.' },
  te: { title: '✨ నిన్నటి నుండి మీ ఆకాశం మారింది', body: 'ఈరోజు మీ కోసం ఏముందో చూడండి.' },
};

function payloadFor(locale) {
  const text = COPY[locale] || COPY.en;
  return JSON.stringify({ ...text, url: '/today', tag: 'daily-horoscope' });
}

// The scheduled job itself (see routes/cron.js). Batches sends so a single
// bad/expired subscription can't abort the rest, and prunes any subscription
// the push service reports as gone (404/410 — the browser dropped it, the
// user uninstalled, etc.) so the table doesn't accumulate dead rows forever.
export async function sendDailyNotifications({ batchSize = 50 } = {}) {
  if (!configured) {
    return { sent: 0, failed: 0, pruned: 0, skipped: true, reason: 'VAPID keys not configured' };
  }

  const subscriptions = await prisma.pushSubscription.findMany({
    select: { id: true, endpoint: true, p256dh: true, auth: true, locale: true },
  });

  let sent = 0, failed = 0, pruned = 0;
  const staleIds = [];
  const sentIds = [];

  for (let i = 0; i < subscriptions.length; i += batchSize) {
    const batch = subscriptions.slice(i, i + batchSize);
    // eslint-disable-next-line no-await-in-loop
    const results = await Promise.allSettled(batch.map((sub) => sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      payloadFor(sub.locale),
    ).then(() => sub.id)));

    results.forEach((result, idx) => {
      const sub = batch[idx];
      if (result.status === 'fulfilled') {
        sent += 1;
        sentIds.push(sub.id);
      } else {
        failed += 1;
        const statusCode = result.reason?.statusCode;
        // 404/410 mean the push service itself says this endpoint is gone —
        // any other error (network blip, 5xx) leaves the row for next time.
        if (statusCode === 404 || statusCode === 410) staleIds.push(sub.id);
      }
    });
  }

  if (staleIds.length) {
    const result = await prisma.pushSubscription.deleteMany({ where: { id: { in: staleIds } } });
    pruned = result.count;
  }

  // Only the subscriptions that actually succeeded, not just "not stale" —
  // a transient failure (network blip, 5xx) should leave lastSentAt alone so
  // it still reads as "never got today's notification" if that's checked later.
  if (sentIds.length) {
    await prisma.pushSubscription.updateMany({
      where: { id: { in: sentIds } },
      data: { lastSentAt: new Date() },
    });
  }

  return { sent, failed, pruned, total: subscriptions.length };
}
