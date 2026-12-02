import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getVapidPublicKey, isPushConfigured, saveSubscription, removeSubscription } from '../services/push.js';

const router = Router();

// ─── GET /api/push/vapid-public-key ───────────────────────────────────────────
// Public — the frontend needs this before a user is necessarily signed in
// (guests can turn notifications on too) to call pushManager.subscribe().
router.get('/vapid-public-key', (_req, res) => {
  res.json({ key: getVapidPublicKey(), configured: isPushConfigured() });
});

router.use(requireAuth);

// ─── POST /api/push/subscribe ─────────────────────────────────────────────────
router.post('/subscribe', async (req, res, next) => {
  try {
    if (!isPushConfigured()) {
      return res.status(503).json({ error: 'Push notifications are not set up yet.', code: 'PUSH_UNAVAILABLE' });
    }
    const { subscription, locale } = req.body || {};
    await saveSubscription(req.userId, subscription, locale);
    res.status(201).json({ success: true });
  } catch (err) {
    if (err.message?.includes('valid push subscription')) {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
});

// ─── POST /api/push/unsubscribe ───────────────────────────────────────────────
router.post('/unsubscribe', async (req, res, next) => {
  try {
    const { endpoint } = req.body || {};
    await removeSubscription(req.userId, endpoint);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
