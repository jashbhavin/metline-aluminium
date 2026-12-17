// Cookie consent for Google Analytics 4 (Google Consent Mode v2, basic mode). Self-hosted; no third party.
// The page <head> sets every consent type to 'denied' and defines gtag() (scripts/build_gh_pages.py).
// gtag.js is fetched ONLY after the visitor accepts analytics; before that, after "Reject" and after a
// withdrawal nothing is sent to Google. Advertising consent stays denied permanently.
// The choice is kept in localStorage ("taf_consent") for 12 months, then the visitor is asked again.
// Any element with [data-cookie-preferences] (the footer link) reopens the choice.
(() => {
  const script = document.currentScript;
  const ID = script && script.dataset.ga;
  if (!ID || window.__tafConsent) return;
  window.__tafConsent = true;
  const KEY = 'taf_consent', VERSION = 1, MAX_AGE = 365 * 864e5;
  const w = window, d = document;
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') w.gtag = function () { w.dataLayer.push(arguments); };

  const read = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      if (v && v.v === VERSION && (v.analytics === 'granted' || v.analytics === 'denied') && Date.now() - v.t < MAX_AGE) return v.analytics;
    } catch { /* storage blocked: ask on each page */ }
    return null;
  };
  const save = a => { try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics: a, t: Date.now() })); } catch { /* not remembered */ } };

  let started = false;
  const start = () => {
    w['ga-disable-' + ID] = false;
    if (started) { gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
    started = true;
    // Events queued before consent (e.g. a click) are dropped: nothing from before the choice is sent.
    for (let i = w.dataLayer.length - 1; i >= 0; i--) { const c = w.dataLayer[i]; if (c && c[0] === 'event') w.dataLayer.splice(i, 1); }
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID);   // the one page_view for this page
    const s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    d.head.appendChild(s);
  };
  const stop = () => {
    w['ga-disable-' + ID] = true;   // stops any further hit from a tag already loaded on this page
    gtag('consent', 'update', { analytics_storage: 'denied' });
    // Remove Google Analytics cookies (set on the registrable domain or the host).
    const host = location.hostname, parts = host.split('.'), domains = [''];
    for (let i = 0; i < parts.length - 1; i++) { const dm = parts.slice(i).join('.'); domains.push('; domain=' + dm, '; domain=.' + dm); }
    for (const c of d.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (/^(_ga|_ga_.+|_gid|_gat.*)$/.test(name)) for (const dm of domains) d.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dm;
    }
  };

  let box, lastFocus;

  const build = () => {
    // Styles live in consent.css (fetched only when the banner is needed); show the box once they apply.
    const link = d.createElement('link');
    link.rel = 'stylesheet';
    link.href = script.src.replace(/consent\.js(\?.*)?$/, 'consent.css');
    box = d.createElement('div');
    box.className = 'taf-cc';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie preferences');
    box.hidden = true;
    box.innerHTML = '<p id="taf-cc-text"><strong>Analytics cookies</strong>We would like to use Google Analytics cookies to see which pages are useful, so we can improve the site. They stay off unless you accept. No advertising cookies are used. <a href="/privacy.html#cookies">Privacy and cookies</a><span class="taf-cc-status" aria-live="polite"></span></p>'
      + '<div class="taf-cc-actions"><button type="button" data-cc="denied">Reject</button><button type="button" data-cc="granted">Accept</button></div>';
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-cc]');
      if (!b) return;
      choose(b.dataset.cc);
    });
    box.addEventListener('keydown', e => { if (e.key === 'Escape' && read()) close(); });
    d.body.appendChild(box);
    return new Promise(r => { link.onload = link.onerror = r; d.head.appendChild(link); });
  };
  let ready;
  const open = async fromLink => {
    if (!ready) ready = build();
    await ready;
    const cur = read();
    box.querySelector('.taf-cc-status').textContent = cur ? 'Your current choice: analytics cookies ' + (cur === 'granted' ? 'accepted.' : 'rejected.') : '';
    box.hidden = false;
    if (fromLink) { lastFocus = d.activeElement; box.querySelector('button').focus(); }
  };
  const close = () => {
    box.hidden = true;
    if (lastFocus && d.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
  };
  const choose = a => {
    const before = read();
    save(a);
    if (a === 'granted') start(); else if (before === 'granted' || started) stop();
    close();
  };

  d.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-cookie-preferences]');
    if (!a) return;
    e.preventDefault();
    open(true);
  });

  const choice = read();
  if (choice === 'granted') start();
  else if (choice === null) (d.body ? open(false) : d.addEventListener('DOMContentLoaded', () => open(false)));
})();
