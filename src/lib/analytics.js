import { aiReferral } from './ai-referral.js';
import { staging, lookup, origin } from '../data/catalog.js';
import { useSyncExternalStore } from 'react';
export const useTestMode = () =>
  useSyncExternalStore(
    () => () => {},
    () => testMode,
    () => staging || import.meta.env.VITE_DEMO_PREVIEW !== 'false',
  );

export const testMode =
  staging ||
  import.meta.env.VITE_DEMO_PREVIEW !== 'false' ||
  (typeof location !== 'undefined' && location.origin !== origin);
const ga = import.meta.env.VITE_GA4_ID,
  gtm = import.meta.env.VITE_GTM_ID,
  clarity = import.meta.env.VITE_CLARITY_ID;
export const allowed =
  !testMode && import.meta.env.VITE_ENABLE_ANALYTICS === 'true' && !!(ga || gtm || clarity);
// Reserve the event for a verified partnership form only.
export function trackResellerEnquiry(saved) {
  if (saved === true) track('reseller_enquiry');
}
let source;
let enabled = false,
  last = '',
  campaign = {};
const layer = () => (window.dataLayer ??= []);
function tag() {
  layer().push(arguments);
}
function script(src) {
  const el = document.createElement('script');
  el.src = src;
  el.async = true;
  el.referrerPolicy = 'no-referrer';
  document.head.append(el);
}
export function track(event, depth) {
  if (!enabled || !lookup(location.pathname)) return;
  const fields = { page_location: origin + location.pathname, page_referrer: '', ...campaign };
  if (depth) fields.percent_scrolled = depth;
  if (gtm) layer().push({ event, ...fields });
  else if (ga) tag('event', event, fields);
  if (source && event === 'generate_lead') track('ai_lead_' + source);
}
export function view() {
  const p = lookup(location.pathname);
  if (!enabled || !p || last === p.path) return;
  last = p.path;
  track('page_view');
  if (p.kind === 'article') track('article_view');
  if (p.kind === 'product' || p.path === '/features') track('feature_view');
}
export function start() {
  if (!allowed || enabled || !lookup(location.pathname)) return;
  enabled = true;
  // Only accept campaign labels explicitly approved by the site owner.
  const safe = (import.meta.env.VITE_CAMPAIGN_LABELS || '').split(',').filter(Boolean);
  for (const k of ['source', 'medium', 'campaign', 'content', 'term']) {
    const v = new URLSearchParams(location.search).get('utm_' + k);
    if (safe.includes(v) && /^[a-z][a-z0-9_-]{0,50}$/i.test(v) && !/[0-9]{7}/.test(v))
      campaign['campaign_' + (k === 'campaign' ? 'name' : k)] = v;
  }
  if (/^GTM-[A-Z0-9]+$/.test(gtm)) {
    layer().push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    script('https://www.googletagmanager.com/gtm.js?id=' + gtm);
  } else if (/^G-[A-Z0-9]+$/.test(ga)) {
    window.gtag = tag;
    tag('js', new Date());
    tag('config', ga, {
      send_page_view: false,
      page_location: origin + location.pathname,
      page_referrer: '',
      allow_google_signals: false,
    });
    script('https://www.googletagmanager.com/gtag/js?id=' + ga);
  }
  if (/^[a-z0-9]+$/.test(clarity || '') && !location.search && !location.hash) {
    window.clarity = function () {
      (window.clarity.q ??= []).push(arguments);
    };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    script('https://www.clarity.ms/tag/' + clarity);
  }
  source = aiReferral(document.referrer);
  if (source) track('ai_referral_' + source);
  view();
}
export function handleLink(e) {
  const a = e.target.closest('a');
  if (!a) return;
  const wa = a.hostname === 'wa.me',
    phone = a.protocol === 'tel:',
    email = a.protocol === 'mailto:';
  if (wa && a.hasAttribute('data-demo')) track('demo_click');
  const event =
    wa && a.pathname === '/'
      ? 'share'
      : wa
        ? 'whatsapp_click'
        : phone
          ? 'phone_click'
          : email
            ? 'email_click'
            : a.pathname === '/pricing'
              ? 'pricing_click'
              : a.pathname === '/request-demo' || a.hash === '#contact'
                ? 'demo_click'
                : a.origin !== origin && a.protocol === 'https:'
                  ? 'outbound_click'
                  : null;
  if (event) track(event);
}
