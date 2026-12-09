export const GOOGLE_ANALYTICS_CONSENT_KEY = "analytics_consent";
export const OPEN_COOKIE_PREFERENCES = "open-cookie-preferences";
const MEASUREMENT_ID = "G-LRK044YNFB";
const disableKey = 'ga-disable-' + MEASUREMENT_ID;

type AnalyticsWindow = Window & { dataLayer?: IArguments[]; gtag?: (...args: unknown[]) => void };

export const isAutoMindSite = () =>
  typeof window !== "undefined" && ["myautomind.com", "www.myautomind.com"].includes(window.location.hostname);

export const initGoogleAnalytics = () => {
  if (!isAutoMindSite()) return;
  try {
    if (localStorage.getItem(GOOGLE_ANALYTICS_CONSENT_KEY) !== "accepted") return;
  } catch {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  Reflect.set(analyticsWindow, disableKey, false);
  if (analyticsWindow.gtag) return;

  const queue = analyticsWindow.dataLayer ??= [];
  analyticsWindow.gtag = function (..._args: unknown[]) { queue.push(arguments); };
  analyticsWindow.gtag("js", new Date());
  analyticsWindow.gtag("config", MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + window.location.pathname,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(script);
};

export const disableGoogleAnalytics = () => {
  if (!isAutoMindSite()) return;
  Reflect.set(window, disableKey, true);
  for (const name of ["_ga", "_ga_" + MEASUREMENT_ID.slice(2)]) {
    const expiry = name + "=; Max-Age=0; Path=/";
    document.cookie = expiry;
    document.cookie = expiry + "; Domain=myautomind.com";
  }
};
