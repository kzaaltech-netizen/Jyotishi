// Invite-a-friend referral system, riding on the existing TokenWallet/TokenLedger
// rails (server/src/routes/tokens.js) rather than inventing a second reward
// mechanism. Every user — guest or real — gets a referralCode at creation, so
// sharing never waits on a signup step. The actual payout only ever happens
// once, for a referred person's *real* account (register or Google sign-in,
// never a bare guest session), which is the anti-abuse gate: spinning up guest
// sessions is nearly free, so rewarding those would be trivially farmable.

import prisma from '../db.js';

export const REFERRAL_REWARD = { referrer: 25, referred: 25 };

// Unambiguous, easy-to-read-aloud alphabet: no 0/O/1/I.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomCode(length = 7) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return out;
}

// Generates a referralCode guaranteed unused at call time. The chance of a
// collision (7 chars from a 32-letter alphabet, ~34 trillion combinations) is
// astronomically small; the retry loop is just a correctness backstop.
export async function uniqueReferralCode() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = randomCode();
    // eslint-disable-next-line no-await-in-loop
    const existing = await prisma.user.findUnique({ where: { referralCode: code }, select: { id: true } });
    if (!existing) return code;
  }
  // Fall back to a longer code if we somehow lost five coin flips in a row.
  return randomCode(10);
}

// Every new signup gets a code eagerly (see routes/auth.js). This is the
// lazy-backfill path for rows that existed before this feature shipped —
// referralCode is nullable in the schema specifically so adding the column
// never needs a migration to touch every existing row; this is what gives an
// old account a code the first time it asks for one.
export async function ensureReferralCode(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { referralCode: true } });
  if (user?.referralCode) return user.referralCode;
  const code = await uniqueReferralCode();
  const updated = await prisma.user.update({ where: { id: userId }, data: { referralCode: code }, select: { referralCode: true } });
  return updated.referralCode;
}

// Resolves an invite code from a request body to the referrer's user id.
// Never throws on a bad/missing code — an invalid code should never block
// account creation, it should just mean no referral is attached.
export async function resolveReferrer(rawCode) {
  if (!rawCode || typeof rawCode !== 'string') return null;
  const code = rawCode.trim().toUpperCase();
  if (!code) return null;
  const referrer = await prisma.user.findUnique({ where: { referralCode: code }, select: { id: true } });
  return referrer?.id || null;
}

async function getOrCreateWallet(userId) {
  let wallet = await prisma.tokenWallet.findUnique({ where: { userId } });
  if (!wallet) wallet = await prisma.tokenWallet.create({ data: { userId, balance: 50 } });
  return wallet;
}

// Call this whenever a user is confirmed to be a real (non-guest) account —
// after /register and /google, for both a brand-new row and a guest-to-real
// conversion. No-ops silently if there's nothing to reward or it already was.
export async function rewardReferralIfDue(userId) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, isGuest: true, referredById: true },
    });
    if (!user || user.isGuest || !user.referredById || user.referredById === user.id) return;

    const already = await prisma.referral.findUnique({ where: { referredId: userId } });
    if (already) return;

    const [referrerWallet, referredWallet] = await Promise.all([
      getOrCreateWallet(user.referredById),
      getOrCreateWallet(userId),
    ]);
    const referrerBalance = referrerWallet.balance + REFERRAL_REWARD.referrer;
    const referredBalance = referredWallet.balance + REFERRAL_REWARD.referred;

    await prisma.$transaction([
      // The unique constraint on referredId is the real guard against a double
      // payout from a race; this create is what the whole transaction hinges on.
      prisma.referral.create({
        data: {
          referrerId: user.referredById,
          referredId: userId,
          referrerReward: REFERRAL_REWARD.referrer,
          referredReward: REFERRAL_REWARD.referred,
        },
      }),
      prisma.tokenWallet.update({ where: { id: referrerWallet.id }, data: { balance: referrerBalance } }),
      prisma.tokenLedger.create({
        data: {
          walletId: referrerWallet.id,
          action: 'referral_bonus',
          description: 'A friend you invited joined Jyotishly',
          cost: -REFERRAL_REWARD.referrer,
          balance: referrerBalance,
        },
      }),
      prisma.tokenWallet.update({ where: { id: referredWallet.id }, data: { balance: referredBalance } }),
      prisma.tokenLedger.create({
        data: {
          walletId: referredWallet.id,
          action: 'referral_bonus',
          description: 'Welcome bonus for joining via a friend’s invite',
          cost: -REFERRAL_REWARD.referred,
          balance: referredBalance,
        },
      }),
    ]);
  } catch (err) {
    // A unique-constraint hit here means a concurrent request already paid this
    // referral out — that's a correct no-op, not a failure. Anything else
    // should surface like any other unexpected error.
    if (err?.code !== 'P2002') throw err;
  }
}
