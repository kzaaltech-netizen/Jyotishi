import React, { useState } from 'react';
import { m } from 'motion/react';
import { ChevronDown, MessageCircle, Share2 } from '../components/icons/index.jsx';
import PublicFrame from '../components/shell/PublicFrame.jsx';
import AppLink from '../components/ui/AppLink.jsx';
import ShareSheet from '../components/share/ShareSheet.jsx';
import { useApp } from '../context/AppContext.jsx';
import useChartSummary from '../hooks/useChartSummary.js';
import { fill } from '../hooks/useT.js';
import useContent from '../hooks/useContent.js';
import { localeInfo } from '../content/locales.js';
import { renderRashiCard } from '../lib/shareCard.js';
import { rashiIn } from '../content/rashis.js';
import { pathFor, SITE_URL } from '../lib/routes.js';

// Mirrors the shape of NakshatraPage.jsx (and, before that, LearnPage.jsx):
// chrome text comes from useContent()'s `ui.vedicRef` (shared with
// NakshatraPage.jsx) and `ui.rashi` blocks, entity data from `content.rashis`
// — the per-locale, deep-merged array built in content/index.js — rather than
// the static English-only RASHIS export.

function RashiIndex() {
  const { locale } = useApp();
  const content = useContent();
  const { ui, rashis, rashisUpdated } = content;
  const vr = ui.vedicRef;
  const rt = ui.rashi;
  const updated = new Date(rashisUpdated).toLocaleDateString(localeInfo(locale).hreflang, { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-8 lg:pt-14">
      <p className="eyebrow">{vr.eyebrow}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{rt.indexTitle}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        {rt.indexSub}
      </p>
      <p className="mt-2 text-sm text-muted">{vr.updated} {updated}</p>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rashis.map((r, i) => (
          <m.div key={r.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.4) }}>
            <AppLink page="rashis" param={r.slug} className="card group block h-full p-5 transition-colors hover:border-accent/40">
              <h2 className="text-lg group-hover:text-accent">{r.name} <span className="text-muted">({r.western})</span></h2>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">{r.lord} · {r.element}</p>
              <p className="mt-2 text-sm text-muted">{r.short}</p>
            </AppLink>
          </m.div>
        ))}
      </div>
    </div>
  );
}

function RashiArticle({ r }) {
  const app = useApp();
  const content = useContent();
  const { ui, rashisUpdated } = content;
  const vr = ui.vedicRef;
  const rt = ui.rashi;
  const { moon } = useChartSummary();
  const [shareOpen, setShareOpen] = useState(false);
  const isOwn = Boolean(moon?.sign) && moon.sign === r.western;
  const updated = new Date(rashisUpdated).toLocaleDateString(localeInfo(app.locale).hreflang, { day: 'numeric', month: 'long', year: 'numeric' });
  const shareUrl = `${SITE_URL}${pathFor('rashis', r.slug, app.locale)}`;

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-20 pt-6 sm:px-8 lg:pt-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><AppLink page="splash" className="hover:text-accent">{ui.nav.home}</AppLink></li>
          <li aria-hidden="true">/</li>
          <li><AppLink page="rashis" className="hover:text-accent">{ui.nav.rashis}</AppLink></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{r.name}</li>
        </ol>
      </nav>

      <h1 className="mt-6 text-4xl sm:text-5xl">{r.name} <span className="text-muted">({r.western})</span></h1>
      <p className="mt-3 text-sm text-muted">{vr.updated} {updated}</p>

      <section aria-label={vr.atAGlance} className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-accent/30 bg-accent-soft/40 p-5 sm:grid-cols-4 sm:p-6">
        <div><p className="text-xs uppercase tracking-wide text-muted">{vr.lord}</p><p className="mt-1 text-sm font-semibold">{r.lord}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">{vr.symbol}</p><p className="mt-1 text-sm font-semibold capitalize">{r.symbol}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">{rt.element}</p><p className="mt-1 text-sm font-semibold">{r.element}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">{rt.quality}</p><p className="mt-1 text-sm font-semibold">{r.quality}</p></div>
      </section>

      <p className="mt-8 text-lg leading-relaxed">{r.short}</p>

      <div className="mt-10 space-y-10">
        {r.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 text-[16.5px] leading-[1.75] text-ink/90">{p}</p>
            ))}
          </section>
        ))}
      </div>

      <aside className="card mt-12 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
        <div className="flex-1">
          <p className="font-display text-xl">{fill(isOwn ? vr.isOwnTitle : vr.notOwnTitle, { entity: rt.entityWord })}</p>
          <p className="mt-1 text-sm text-muted">
            {fill(isOwn ? vr.isOwnBody : vr.notOwnBody, { name: r.name })}
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          {isOwn && (
            <button type="button" className="btn-ghost" onClick={() => setShareOpen(true)}>
              <Share2 className="h-4 w-4" aria-hidden="true" />
              {vr.share}
            </button>
          )}
          {app?.user ? (
            <button type="button" className="btn-primary" onClick={() => app.startChat?.(fill(rt.askGurujiQuestion, { name: r.name }))}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {vr.askGuruji}
            </button>
          ) : (
            <AppLink page="onboarding" className="btn-primary">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {vr.getKundli}
            </AppLink>
          )}
        </div>
      </aside>

      {isOwn && (
        <ShareSheet
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          render={() => renderRashiCard(r)}
          fileName={`${r.slug}-rashi.png`}
          shareText={fill(rt.shareText, { name: r.name, western: r.western, lord: r.lord, url: shareUrl })}
          title={rt.shareSheetTitle}
        />
      )}

      <section className="mt-12" aria-labelledby="rashi-faq">
        <h2 id="rashi-faq" className="text-2xl">{vr.faqs}</h2>
        <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-panel/80">
          {r.faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-12 text-xs text-muted">
        {fill(vr.disclaimer, { entity: rt.entityWord })}
      </p>
    </article>
  );
}

export default function RashiPage() {
  const { routeParam, setCurrentPage } = useApp();
  const content = useContent();
  const rt = content.ui.rashi;
  const r = routeParam ? rashiIn(content.rashis, routeParam) : null;

  return (
    <PublicFrame footer>
      {routeParam && !r ? (
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="text-3xl">{rt.notFound}</h1>
          <button type="button" className="btn-primary mt-6" onClick={() => setCurrentPage('rashis')}>{rt.seeAll}</button>
        </div>
      ) : r ? (
        <RashiArticle r={r} />
      ) : (
        <RashiIndex />
      )}
    </PublicFrame>
  );
}
