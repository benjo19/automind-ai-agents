import test from 'node:test';
import assert from 'node:assert/strict';
test('GA loads once, only on the AutoMind domain after explicit acceptance', async () => {
  const { initGoogleAnalytics, GOOGLE_ANALYTICS_CONSENT_KEY } = await import('../src/lib/google-analytics.ts');
  const scripts = [];
  let consent = null;
  globalThis.window = { location: { hostname: 'myautomind.com', origin: 'https://myautomind.com', pathname: '/cijene' } };
  globalThis.document = { location: window.location, createElement: () => ({}), head: { appendChild: (s) => scripts.push(s) } };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (key) => key === GOOGLE_ANALYTICS_CONSENT_KEY ? consent : 'accepted' } });
  try {
    initGoogleAnalytics();
    assert.equal(scripts.length, 0);
    consent = 'denied';
    initGoogleAnalytics();
    assert.equal(scripts.length, 0);
    consent = 'accepted';
    window.location.hostname = 'preview.example';
    initGoogleAnalytics();
    assert.equal(scripts.length, 0);
    window.location.hostname = 'myautomind.com';
    initGoogleAnalytics();
    initGoogleAnalytics();
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-LRK044YNFB');
    const config = window.dataLayer.find((args) => args[0] === 'config');
    assert.equal(config[1], 'G-LRK044YNFB');
    assert.equal(config[2].allow_google_signals, false);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.localStorage;
  }
});
