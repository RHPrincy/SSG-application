import { useState, useEffect, useCallback } from "react";

export type CookieConsent = {
  necessary: boolean;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
};

export type ConsentRecord = CookieConsent & {
  timestamp: string;
  version: string;
};

const CONSENT_VERSION = "1.0";
const STORAGE_KEY = "mak-agency-cookie-consent";

const DEFAULT_CONSENT: CookieConsent = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

function getInitialConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentRecord;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsent>(DEFAULT_CONSENT);
  const [hasResponded, setHasResponded] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const record = getInitialConsent();
    if (record) {
      const { timestamp, version, ...rest } = record;
      setConsent(rest);
      setHasResponded(true);
    }
    setIsReady(true);
  }, []);

  const saveConsent = useCallback((next: CookieConsent) => {
    const record: ConsentRecord = {
      ...next,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    setConsent(next);
    setHasResponded(true);
  }, []);

  const acceptAll = useCallback(() => {
    saveConsent({
      necessary: true,
      preferences: true,
      analytics: true,
      marketing: true,
    });
  }, [saveConsent]);

  const rejectAll = useCallback(() => {
    saveConsent({
      necessary: true,
      preferences: false,
      analytics: false,
      marketing: false,
    });
  }, [saveConsent]);

  const updateConsent = useCallback(
    (category: keyof CookieConsent, value: boolean) => {
      if (category === "necessary") return;
      const next = { ...consent, [category]: value };
      saveConsent(next);
    },
    [consent, saveConsent]
  );

  const resetConsent = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setConsent(DEFAULT_CONSENT);
    setHasResponded(false);
  }, []);

  return {
    consent,
    hasResponded,
    isReady,
    acceptAll,
    rejectAll,
    updateConsent,
    saveConsent,
    resetConsent,
  };
}
