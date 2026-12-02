import { Router } from 'express';
import prisma from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { REFERRAL_REWARD, ensureReferralCode } from '../services/referral.js';

const router = Router();
router.use(requireAuth);

// ─── GET /api/referral ────────────────────────────────────────────────────────
// Your own invite code plus a small stats line (how many people you've brought
// in, how many of them turned into a real, rewarded account).
router.get('/', async (req, res, next) => {
  try {
    const code = await ensureReferralCode(req.userId);
    const [invited, joined] = await Promise.all([
      prisma.user.count({ where: { referredById: req.userId } }),
      prisma.referral.count({ where: { referrerId: req.userId } }),
    ]);

    res.json({ code, reward: REFERRAL_REWARD, stats: { invited, joined } });
  } catch (err) {
    next(err);
  }
});

export default router;
