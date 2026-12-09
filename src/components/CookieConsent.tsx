import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { COOKIE_CONSENT_KEY, initMetaPixel } from "@/lib/meta";

import { disableGoogleAnalytics, GOOGLE_ANALYTICS_CONSENT_KEY, initGoogleAnalytics, isAutoMindSite, OPEN_COOKIE_PREFERENCES } from "@/lib/google-analytics";

const CookieConsent = () => {
  const { t, language } = useLanguage();
  const analyticsAvailable = isAutoMindSite();
  const hr = language === "hr";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
      const analyticsConsent = localStorage.getItem(GOOGLE_ANALYTICS_CONSENT_KEY);
      const timer = !consent || (analyticsAvailable && !analyticsConsent)
        ? window.setTimeout(() => setVisible(true), 800)
        : undefined;
      const open = () => { window.clearTimeout(timer); setVisible(true); };
      window.addEventListener(OPEN_COOKIE_PREFERENCES, open);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener(OPEN_COOKIE_PREFERENCES, open);
      };
    } catch {
      // If storage is unavailable, no optional tracker is enabled.
    }
  }, [analyticsAvailable]);

  const accept = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    } catch {
      // ignore
    }
    initMetaPixel();
    setVisible(false);
  };

  const savePreference = (analytics: boolean, marketing: boolean) => {
    try {
      const wasMarketing = localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
      localStorage.setItem(GOOGLE_ANALYTICS_CONSENT_KEY, analytics ? "accepted" : "denied");
      localStorage.setItem(COOKIE_CONSENT_KEY, marketing ? "accepted" : "denied");
      if (analytics) initGoogleAnalytics();
      else disableGoogleAnalytics();
      if (marketing) initMetaPixel();
      else if (wasMarketing && window.fbq) window.location.reload();
    } catch {
      // Without a saved preference, do not initialize optional trackers.
    } finally {
      setVisible(false);
    }
  };
  const dismiss = () => setVisible(false);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[60] animate-fade-in-up">
      <div className="glass-card p-5 shadow-glow flex flex-col gap-3 relative">
        <button
          onClick={dismiss}
          aria-label={t.cookie.close}
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-start gap-3">
          <Cookie className="h-5 w-5 text-accent-amber icon-glow-amber shrink-0 mt-0.5" />
          <p className="text-sm text-foreground/90">
            {analyticsAvailable
              ? (hr ? "Google Analytics mjeri posjete, a Meta Pixel služi za oglašavanje. Možeš odabrati što dopuštaš." : "Google Analytics measures visits and Meta Pixel supports advertising. Choose what to allow.")
              : t.cookie.text}{" "}
            <Link to="/kolacici" className="text-accent-cyan hover:underline">
              {t.cookie.link}
            </Link>
          </p>
        </div>
        {analyticsAvailable ? (
          <div className="grid gap-2">
            <Button variant="outline" size="sm" onClick={() => savePreference(false, false)}>
              {hr ? "Samo nužni" : "Essential only"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => savePreference(false, true)}>
              {hr ? "Samo marketing" : "Marketing only"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => savePreference(true, false)}>
              {hr ? "Samo analitika" : "Analytics only"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => savePreference(true, true)}>
              {hr ? "Prihvati sve" : "Allow all"}
            </Button>
          </div>
        ) : (
          <Button variant="hero" size="sm" onClick={accept} className="w-full">{t.cookie.accept}</Button>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
