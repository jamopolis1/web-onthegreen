/* Google Analytics 4 for onthegreengame.com
   - GA4 property 539234933. gtag needs the stream's Measurement ID (G-...), not the property number:
     GA Admin > Data collection > Data streams > the web stream > Measurement ID.
   - Consent Mode v2: analytics cookies stay off until the visitor clicks Allow. Until then GA only
     gets cookieless pings, which it uses for modelled counts. Ads storage is always denied.
   - Events: steam_click (every Steam link, with label, position and app) and trailer_play.
   - Nothing loads on localhost, file:// or the claude.ai preview, so testing doesn't pollute the data.
     Add ?ga_debug=1 to a live URL to see hits in GA's DebugView. */
(() => {
  const GA_ID = 'G-TBDR61TGBZ'; // GA4 property 539234933
  const KEY = 'otg-analytics-consent'; // 'granted' | 'denied'
  const APPS = { '4750590': 'full_game', '5322380': 'demo' };

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: ask again next visit */ } }
  };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  const choice = store.get();
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: choice === 'granted' ? 'granted' : 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  const debug = /[?&]ga_debug=1\b/.test(location.search);
  gtag('config', GA_ID, debug ? { debug_mode: true } : {});

  const host = location.hostname;
  const isPreview = location.protocol === 'file:' || host === '' || host === 'localhost' || host === '127.0.0.1' || host.endsWith('claude.ai') || host.endsWith('claudeusercontent.com') || host.endsWith('hostingersite.com');
  const hasId = /^G-[A-Z0-9]{6,}$/.test(GA_ID) && !GA_ID.includes('XXXX');
  if (hasId && !isPreview) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function setConsent(v) {
    store.set(v);
    gtag('consent', 'update', { analytics_storage: v });
    hideBanner();
  }

  /* consent banner */
  let banner = null;
  function showBanner() {
    if (!banner) {
      const css = document.createElement('style');
      css.textContent = `
.consent{position:fixed;left:16px;bottom:16px;z-index:50;max-width:420px;background:#FFFDF6;color:#163222;border:2px solid #163222;border-radius:16px;padding:16px 18px;box-shadow:0 6px 0 rgba(22,50,34,.3);font:15px/1.45 'DM Sans',system-ui,sans-serif;display:grid;gap:12px}
.consent[hidden]{display:none}
.consent p{margin:0}
.consent a{color:#00788A;font-weight:600}
.consent .row{display:flex;gap:10px;flex-wrap:wrap}
.consent button{min-height:44px;padding:0 18px;border-radius:12px;border:0;font:700 16px/1 Fredoka,sans-serif;cursor:pointer;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3)}
.consent .yes{background:#00AFC4;box-shadow:0 4px 0 #008797}
.consent .no{background:#76AE52;box-shadow:0 4px 0 #5A853E;border-radius:999px}
.consent button:focus-visible{outline:3px solid #F4C95D;outline-offset:3px}
@media(max-width:760px){.consent{left:12px;right:12px;bottom:12px;max-width:none}body:has(.bar[aria-label="Quick links"]) .consent{bottom:84px}}`;
      document.head.appendChild(css);
      banner = document.createElement('div');
      banner.className = 'consent';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Analytics choice');
      banner.innerHTML = '<p>Can we use Google Analytics cookies to see which pages help players find the game? No ads, no selling data. <a href="https://onthegreengame.com/privacy-policy">Privacy policy</a></p>' +
        '<div class="row"><button type="button" class="yes">Allow</button><button type="button" class="no">No thanks</button></div>';
      banner.querySelector('.yes').addEventListener('click', () => setConsent('granted'));
      banner.querySelector('.no').addEventListener('click', () => setConsent('denied'));
      document.body.appendChild(banner);
    }
    banner.hidden = false;
  }
  function hideBanner() { if (banner) banner.hidden = true; }

  /* events */
  function track(name, params) { gtag('event', name, params || {}); }
  window.otgTrack = track;

  document.addEventListener('click', e => {
    const open = e.target.closest('[data-consent-open]');
    if (open) { e.preventDefault(); showBanner(); return; }

    const a = e.target.closest('a[href*="store.steampowered.com"]');
    if (a) {
      let url; try { url = new URL(a.href); } catch (err) { return; }
      const id = (url.pathname.match(/\/app\/(\d+)/) || [])[1] || '';
      track('steam_click', {
        cta_label: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 60),
        cta_position: url.searchParams.get('utm_medium') || a.closest('footer') && 'footer_links' || 'other',
        steam_app: APPS[id] || id,
        link_url: a.href
      });
      return;
    }

    const t = e.target.closest('[data-track]');
    if (t) track(t.dataset.track);
  });

  /* trailer_play: clicks inside the YouTube iframe can't be seen directly, but the page loses
     focus to the iframe when someone clicks play. Counted once per page view. */
  let trailerSeen = false;
  window.addEventListener('blur', () => {
    const f = document.activeElement;
    if (!trailerSeen && f && f.tagName === 'IFRAME' && /youtube(-nocookie)?\.com/.test(f.src)) {
      trailerSeen = true;
      track('trailer_play', { video: 'trailer' });
    }
  });

  const start = () => { if (!choice) showBanner(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
