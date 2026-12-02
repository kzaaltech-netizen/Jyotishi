import { Router } from 'express';
import { sendDailyNotifications } from '../services/push.js';

const router = Router();

// ─── GET /api/cron/daily-notifications ───────────────────────────────────────
// Triggered once a day by the Vercel Cron Job declared in vercel.json. Vercel
// calls scheduled routes with GET and, when a CRON_SECRET env var is set on
// the project, automatically attaches it as `Authorization: Bearer <secret>`
// — so setting CRON_SECRET is both what turns this route's check on and what
// Vercel itself uses to satisfy it. Required (not optional) here: without a
// secret configured, anyone who finds this path could trigger a mass send.
router.get('/daily-notifications', async (req, res, next) => {
  try {
    const secret = process.env.CRON_SECRET;
    if (!secret) {
      return res.status(503).json({ error: 'CRON_SECRET is not configured.' });
    }
    if (req.headers.authorization !== `Bearer ${secret}`) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }
    const result = await sendDailyNotifications();
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
