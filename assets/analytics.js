/* Yaanstep visit counting (Manish, 24 Nov 2026; company pages only since 24 Dec 2026, SCRUM-588).
   Only the pages in COMPANY are counted: visits, new or returning, and which of those pages are opened. The children's pages
   do not load this file, and if one did, it would send nothing. No age band, name, answer, id, cookie or typed text.
   Children's pages stay out until the parent consent wording and the legal-risk check are done and Manish says go (SCRUM-406).
   It also sends nothing when:
   - the site code in analytics-config.js is not filled in, or counting is turned off there;
   - the browser asks sites not to track (Do Not Track or Global Privacy Control);
   - this browser was set to not be counted on the analytics page ("ys-analytics-off");
   - the page is driven by automated tests (navigator.webdriver).
   Two small flags are kept to tell new from returning visits: "ys-seen" (this browser has visited before, localStorage)
   and "ys-visit" (this visit is already counted, sessionStorage). Both are written only when counting is on. */
(function () {
  'use strict';
  var COMPANY = ['index', 'products', 'team', 'accessibility', 'privacy', 'terms', 'whats-new', 'whats-new-previews'];
  var cfg = window.YS_ANALYTICS_CONFIG || {}, queue = [], ready = false;
  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return null; } }
  function put(store, k, v) { try { window[store].setItem(k, v); } catch (e) { /* storage blocked: still counted, as new */ } }
  function off() {
    return COMPANY.indexOf(page()) < 0 || !cfg.enabled || !cfg.websiteId || /PLACEHOLDER/.test(cfg.websiteId) || !cfg.scriptSrc ||
      navigator.webdriver || navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true ||
      get('localStorage', 'ys-analytics-off') === '1';
  }
  function page() { return (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index'; }
  function send(name, data) {
    if (ready && window.umami && window.umami.track) window.umami.track(name, data);
    else queue.push([name, data]);
  }
  /** Count one thing. Only short labels from the site itself go in: never text a person typed. */
  function track(name, data) {
    if (off()) return;
    var d = { page: page() };
    if (data) Object.keys(data).forEach(function (k) { d[k] = String(data[k]).slice(0, 60); });
    send(String(name).slice(0, 50), d);
  }
  window.YSAnalytics = { track: track, isOn: function () { return !off(); } };
  if (off()) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = cfg.scriptSrc;
  s.setAttribute('data-website-id', cfg.websiteId);
  s.setAttribute('data-do-not-track', 'true');
  s.onload = function () {
    ready = true;
    var q = queue; queue = [];
    q.forEach(function (e) { send(e[0], e[1]); });
  };
  document.head.appendChild(s);
  if (get('sessionStorage', 'ys-visit') !== '1') {
    var returning = get('localStorage', 'ys-seen') === '1';
    put('sessionStorage', 'ys-visit', '1');
    put('localStorage', 'ys-seen', '1');
    track('visit', { returning: returning ? 'yes' : 'no' });
  }
})();
