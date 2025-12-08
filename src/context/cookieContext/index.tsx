import React, { useState, useEffect } from 'react';
import { CookieConsentContext } from './context';
import { disableAnalytics, startAnalytics } from '../../firebase/analytics';

function getCookie(name: string): string | undefined {
  // eslint-disable-next-line no-useless-escape
  const match = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\/+^])/g, '\\$1') + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function setCookie(name: string, value: string, days = 365) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = '; expires=' + d.toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/; SameSite=Lax`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [consentGiven, setConsentGiven] = useState<boolean>(false);
    const [bannerVisible, setBannerVisible] = useState<boolean>(true);

    useEffect(() => {
        // Check for consent cookie when component mounts
        const storedConsent = getCookie("cookieConsent");
        const hasConsent = storedConsent === "true";
        setConsentGiven(hasConsent);
        setBannerVisible(storedConsent === undefined); // Show banner only if no cookie
    }, []);

    useEffect(() => {
        if (consentGiven) {
            startAnalytics().catch(() => { /* ignore analytics load failures (e.g., adblock) */ });
        } else {
            disableAnalytics();
        }
    }, [consentGiven]);

    const setConsent = (consent: boolean) => {
        setCookie("cookieConsent", consent.toString(), 365); // Set cookie with consent status
        setConsentGiven(consent);
        setBannerVisible(false); // Hide banner after consent or decline

        if (consent) {
            startAnalytics().catch(() => { /* ignore analytics load failures (e.g., adblock) */ });
        } else {
            disableAnalytics();
        }
    };

    const resetConsent = () => {
        clearCookie("cookieConsent");
        setConsentGiven(false);
        setBannerVisible(true);
        disableAnalytics();
    };

    const showBanner = () => {
        setBannerVisible(true);
    };

    return (
        <CookieConsentContext.Provider value={{ consentGiven, setConsent, resetConsent, showBanner, bannerVisible, setBannerVisible }}>
            {children}
        </CookieConsentContext.Provider>
    );
};
