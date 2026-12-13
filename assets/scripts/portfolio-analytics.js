/* Basic opt-in analytics: the Google tag is not loaded until permission is granted. */
(() => {
  'use strict';
  const id = 'G-6TKF99XF5C';
  const key = 'portfolio-analytics-choice-v1';
  const notice = document.getElementById('analytics-notice');
  const settings = document.getElementById('analytics-settings');
  const accept = document.getElementById('analytics-accept');
  const decline = document.getElementById('analytics-decline');
  if (!notice || !settings || !accept || !decline) return;
  let enabled = false;
  let loaded = false;
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function store(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function clearCookies() {
    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0].trim();
      if (name === '_ga' || name.startsWith('_ga_')) {
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname + '; SameSite=Lax; Secure';
      }
    }
  }
  function startTag() {
    if (enabled || navigator.globalPrivacyControl === true) return;
    enabled = true;
    window['ga-disable-' + id] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch (_) {}
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: referrer,
      cookie_domain: location.hostname,
      cookie_expires: 15552000
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    tag.addEventListener('error', analyticsUnavailable);
    document.head.appendChild(tag);
  }
  function analyticsUnavailable() {
    enabled = false;
    loaded = false;
    window['ga-disable-' + id] = true;
    settings.textContent = 'Privacy & analytics (unavailable)';
  }
  function start() {
    try { startTag(); } catch (error) {
      analyticsUnavailable();
      console.warn('Portfolio analytics could not start:', error);
    }
  }
  function respectPrivacySignal() {
    store('decline');
    enabled = false;
    window['ga-disable-' + id] = true;
    accept.disabled = true;
    accept.title = 'Your browser requests that tracking be disabled.';
    accept.textContent = 'Analytics blocked by browser';
    try { clearCookies(); } catch (_) {}
  }
  window.portfolioAnalytics = function (event, params) {
    if (enabled && typeof window.gtag === 'function') window.gtag('event', event, params || {});
  };
  function hideNotice() {
    notice.hidden = true;
    try { settings.focus({preventScroll: true}); } catch (_) {}
  }
  settings.hidden = false;
  settings.addEventListener('click', () => {
    notice.hidden = !notice.hidden;
    if (!notice.hidden) (accept.disabled ? decline : accept).focus({preventScroll: true});
  });
  accept.addEventListener('click', () => {
    if (navigator.globalPrivacyControl === true) {
      respectPrivacySignal();
      hideNotice();
      return;
    }
    store('allow');
    hideNotice();
    start();
  });
  decline.addEventListener('click', () => {
    store('decline');
    enabled = false;
    window['ga-disable-' + id] = true;
    hideNotice();
    try { clearCookies(); } catch (_) {}
    if (loaded) location.reload();
  });
  if (navigator.globalPrivacyControl === true) {
    respectPrivacySignal();
  } else if (choice === 'allow') {
    start();
  } else if (choice !== 'decline') {
    notice.hidden = false;
  }
  document.addEventListener('click', event => {
    if (!enabled || !(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    let url;
    try { url = new URL(link.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === '/assets/documents/resume.pdf') {
      window.portfolioAnalytics('resume_click', {document_path: url.pathname});
    } else if (url.pathname === '/assets/documents/uz413-trajectory-design-report.pdf') {
      window.portfolioAnalytics('report_click', {document_path: url.pathname});
    }
  }, true);
})();
