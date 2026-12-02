import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { initialLocale } from './lib/routes.js'
import { storedLocale } from './content/locales.js'
import { loadLocale } from './content/index.js'
import './index.css'

// Capture a referral code from the URL (?ref=CODE) before anything else runs,
// so it's on hand whichever page a visitor lands on and however long they
// browse before actually signing up (see getStoredRefCode in lib/api.js).
// Only overwrite what's stored when a ref param is actually present, so a
// later link without one (or a page reload) never erases a real attribution.
try {
  const refParam = new URLSearchParams(window.location.search).get('ref')
  if (refParam && refParam.trim()) {
    localStorage.setItem('jy_ref_code', refParam.trim().slice(0, 20))
  }
} catch {
  // Private browsing / disabled storage: referral attribution is a nice-to-have,
  // never something that should block the app from loading.
}

// Load the page's language (and the saved choice, used on app screens) before the first
// render, so the prerendered text is replaced in the same language.
const lang = initialLocale(window.location.pathname)

Promise.all([loadLocale(lang), storedLocale() && loadLocale(storedLocale())])
  .catch(() => {})
  .then(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
  })

// Register the service worker so the app is installable (Android/Chrome
// requires one alongside the manifest) and gets basic offline resilience.
// Production builds only, and only after the page has finished loading, so
// this never competes with first paint or interferes with Vite's dev-server
// HMR (a cached dev bundle would be actively confusing to iterate against).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Installability is a progressive enhancement, not a requirement —
      // a registration failure (unsupported browser, blocked by an
      // extension, etc.) should never break the app itself.
    })
  })
}
