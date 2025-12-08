import { useEffect, useState } from "react";
import React from 'react';
import Home from "./pages/Home";
import HelpCenter from "./pages/HelpCenter";
import ForSchools from "./pages/ForSchools";
import Imprint from "./pages/Imprint";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import { useCookieConsent } from "./context/cookieContext/useCookieConsent";
import { startAnalytics, trackPageView } from "./firebase/analytics";

const routes: { [key: string]: () => React.JSX.Element } = {
    "/": () => <Home/>,
    "/helpcenter": () => <HelpCenter/>,
    "/schools": () => <ForSchools/>,
    "/imprint": () => <Imprint/>,
    "/privacy": () => <Privacy/>,
    "/terms": () => <Terms/>
}

const Router: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const { consentGiven } = useCookieConsent();

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const search = window.location.search;
      const full = path + search;
      // Persist last non-auth, non-checkout page for post-login redirect
      const isAuthPage = path === "/login" || path === "/register";
      const params = new URLSearchParams(search);
      const isCheckoutFlow = path === "/checkout" || path === "/success" || path === "/cancel" || params.has("buy") || params.has("tpl");
      if (!isAuthPage) {
        try { sessionStorage.setItem("llpro:lastNonAuthPath", full); } catch { /* no-op */ }
      }

      // If we just landed on login/register without an explicit next, inject lastNonAuthPath
      if (isAuthPage && !params.get("next") && !isCheckoutFlow) {
        try {
          const prev = sessionStorage.getItem("llpro:lastNonAuthPath");
          if (prev && typeof prev === "string") {
            params.set("next", prev);
            window.history.replaceState({}, "", `${path}?${params.toString()}`);
          }
        } catch { /* no-op */ }
      }

      setCurrentPath(path);

      // Handle Scrolling based on Hash
      const hash = window.location.hash;
      if (hash) {
          // Allow DOM to update first
          setTimeout(() => {
              const id = hash.replace('#', '');
              const element = document.getElementById(id);
              if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
              }
          }, 100);
      } else {
          // Always scroll to top on new page route
          window.scrollTo(0, 0);
      }
    };

    // erster Hit direkt beim Mount (falls Consent schon erteilt wurde)
    handleLocationChange();

    // Back/Forward
    window.addEventListener("popstate", handleLocationChange);

    // Programmatic SPA-Navigation abfangen
    const _pushState = history.pushState;
    history.pushState = function (...args) {
      const ret = _pushState.apply(this, args as any);
      window.dispatchEvent(new Event("popstate"));
      return ret;
    };
    const _replaceState = history.replaceState;
    history.replaceState = function (...args) {
      const ret = _replaceState.apply(this, args as any);
      window.dispatchEvent(new Event("popstate"));
      return ret;
    };

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      history.pushState = _pushState;
      history.replaceState = _replaceState;
    };
  }, []);

  useEffect(() => {
    if (!consentGiven) return;

    const pathWithSearch = `${window.location.pathname}${window.location.search}`;
    startAnalytics()
      .then((analytics) => trackPageView(pathWithSearch, document.title, analytics))
      .catch(() => { /* no-op for analytics errors */ });
  }, [consentGiven, currentPath]);


  const renderRoute = () => {
    const match = Object.entries(routes).find(([pattern]) => {
      if (pattern.includes(":")) {
        const regexRoute = pattern.replace(/:[^\\s/]+/g, "([\\w-]+)");
        const regex = new RegExp(`^${regexRoute}$`);
        return regex.test(currentPath);
      }
      return pattern === currentPath;
    });

    if (match) {
      const [, component] = match;
      return component();
    }

    return <NotFound />;
  };

  return <>{renderRoute()}</>;
};

export default Router;
