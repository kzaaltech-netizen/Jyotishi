import React, { useEffect, useState } from 'react';
import { Coins, Crown, Plus, Gift, Copy, Check, Share2 } from '../components/icons/index.jsx';
import AppShell, { Page } from '../components/shell/AppShell.jsx';
import CountUp from '../components/reactbits/CountUp.jsx';
import { useTokens } from '../context/TokenContext.jsx';
import { useApp } from '../context/AppContext.jsx';
import useT from '../hooks/useT.js';
import { apiGetReferral } from '../lib/api.js';
import { SITE_URL } from '../lib/routes.js';

// Invite-a-friend card: your own link plus a small invited/joined stats line.
// Reward amount and stats come from the backend (GET /api/referral); the card
// quietly does nothing if that call fails, since it's a bonus feature, not
// something the wallet page should ever block or error out on.
function InviteCard() {
  const { t, f } = useT();
  const w = t.wallet.invite;
  const [referral, setReferral] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiGetReferral()
      .then((data) => { if (!cancelled) setReferral(data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  if (!referral?.code) return null;

  const link = `${SITE_URL}/?ref=${referral.code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: w.title, text: w.title, url: link });
      } catch {
        /* share sheet closed */
      }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${w.title}\n${link}`)}`, '_blank', 'noopener');
    }
  };

  return (
    <div className="card mt-6 p-6">
      <p className="flex items-center gap-2 text-sm text-muted">
        <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
        {w.eyebrow}
      </p>
      <h2 className="mt-1 font-display text-xl">{w.title}</h2>
      <p className="mt-1 text-sm text-muted">{f(w.body, { amount: referral.reward?.referrer ?? 25 })}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <label htmlFor="invite-link" className="sr-only">{w.linkLabel}</label>
        <input
          id="invite-link"
          type="text"
          readOnly
          value={link}
          onFocus={(e) => e.target.select()}
          className="min-w-0 flex-1 rounded-xl border border-line bg-panel-2/70 px-3 py-2 text-sm text-muted num"
        />
        <button type="button" className="btn-ghost" onClick={copy}>
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? w.copied : w.copy}
        </button>
        <button type="button" className="btn-primary" onClick={share}>
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {w.share}
        </button>
      </div>

      {(referral.stats?.invited > 0 || referral.stats?.joined > 0) && (
        <p className="mt-3 text-sm text-muted num">
          {/* f()'s {n} fill treats a numeric 0 as "nothing to fill" (0 is falsy),
              so pass counts as strings here — "0 joined" must still render when
              someone has invited friends but none have converted yet. */}
          {f(w.invited, { n: String(referral.stats?.invited ?? 0) })} · {f(w.joined, { n: String(referral.stats?.joined ?? 0) })}
        </p>
      )}
    </div>
  );
}

export default function TokenWalletPage() {
  const { balance, ledger, todayUsed, totalUsed, costs } = useTokens();
  const { setCurrentPage } = useApp();
  const { t, f, dateTime } = useT();
  const w = t.wallet;

  return (
    <AppShell>
      <Page eyebrow={w.eyebrow} title={w.title} subtitle={w.subtitle}>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="card flex flex-col justify-between gap-6 p-6">
            <div>
              <p className="flex items-center gap-2 text-sm text-muted">
                <Coins className="h-4 w-4 text-gold" aria-hidden="true" />
                {w.balance}
              </p>
              <p className="mt-1 font-display text-6xl num">
                <CountUp to={balance} duration={1.2} trigger="load" />
              </p>
              <p className="mt-2 text-sm text-muted num">{f(w.used, { today: todayUsed, total: totalUsed })}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-primary" onClick={() => setCurrentPage('buy-tokens')}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t.common.addTokens}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setCurrentPage('premium')}>
                <Crown className="h-4 w-4" aria-hidden="true" />
                {w.seePro}
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">{w.costs}</h2>
            <ul className="mt-3 divide-y divide-line text-sm">
              {Object.entries(costs || {}).map(([key, cost]) => (
                <li key={key} className="flex items-center justify-between py-2.5">
                  <span>{w.costLabels[key] || key}</span>
                  <span className="pill num">{f(cost === 1 ? t.common.token : t.common.tokens, { n: cost })}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <InviteCard />

        <section className="mt-6">
          <h2 className="mb-3 text-lg">{w.history}</h2>
          {ledger.length === 0 ? (
            <p className="card p-6 text-center text-muted">{w.none}</p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-panel-2/70 text-xs text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">{w.when}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{w.what}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{w.tokens}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-panel/80">
                  {ledger.slice(0, 30).map((l, i) => {
                    const credit = (l.cost ?? 0) < 0;
                    return (
                      <tr key={i}>
                        <td className="px-4 py-3 text-muted num">{dateTime(l.timestamp || l.createdAt || Date.now(), { dateStyle: 'medium', timeStyle: 'short' })}</td>
                        <td className="px-4 py-3">{l.description || l.action}</td>
                        <td className={`px-4 py-3 text-right font-semibold num ${credit ? 'text-ok' : ''}`}>
                          {credit ? `+${Math.abs(l.cost)}` : `−${l.cost ?? 0}`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </Page>
    </AppShell>
  );
}
