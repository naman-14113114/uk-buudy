"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "G-FSV104S5S3";
const GOOGLE_ADS_ID = "AW-11011334237";
const BING_UET_TAG_ID =
  process.env.NEXT_PUBLIC_BING_UET_TAG_ID || "211072489";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    uetq?: unknown[];
    bingPrimaryUetq?: unknown[];
    __buudyGa4Ready?: boolean;
    __buudyUetReady?: boolean;
  }
}

function loadExternalScript(id: string, src: string) {
  if (document.getElementById(id)) {
    return;
  }

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function initGa4() {
  if (!GA4_MEASUREMENT_ID) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };

  loadExternalScript(
    "buudy-ga4-loader",
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      GOOGLE_ADS_ID,
    )}`,
  );

  if (!window.__buudyGa4Ready) {
    window.gtag("js", new Date());
    window.gtag("set", "url_passthrough", true);
    window.gtag("set", "linker", {
      domains: [
        "bestproductverdict.com",
        "www.bestproductverdict.com",
        "buudy.co.uk",
        "www.buudy.co.uk",
        "buudy.com",
        "www.buudy.com",
      ],
      accept_incoming: true,
    });
    window.gtag("config", GOOGLE_ADS_ID);
    window.__buudyGa4Ready = true;
  }
}

function analyticsPath() {
  const { pathname, search } = window.location;
  return pathname === "/order-complete" ? pathname : pathname + search;
}

function trackGa4PageView() {
  if (!GA4_MEASUREMENT_ID || !window.gtag) {
    return;
  }

  window.gtag("config", GA4_MEASUREMENT_ID, {
    page_title: document.title,
    page_location: window.location.origin + analyticsPath(),
    page_path: analyticsPath(),
  });
}

function initBingUet() {
  if (!BING_UET_TAG_ID || window.__buudyUetReady) {
    return;
  }

  // Note: Microsoft Shopping UET tag 355060364 is loaded directly in <head> (layout.tsx)
  // via window.uetq so it is present in SSR HTML and avoids duplicate pageLoad beacons.
  // Keep primary UET tag 211072489 on its own official multi-tag queue (?q=bingPrimaryUetq).
  window.bingPrimaryUetq = window.bingPrimaryUetq || [];

  const script = document.createElement("script");
  script.id = "buudy-bing-uet-loader";
  script.text = `
    (function(w, d, t, u, o) {
      w[u] = w[u] || [], o.ts = (new Date).getTime();
      var n = d.createElement(t);
      n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : ""),
      n.async = 1,
      n.onload = n.onreadystatechange = function() {
        var s = this.readyState;
        s && "loaded" !== s && "complete" !== s || (o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"), n.onload = n.onreadystatechange = null);
      };
      var i = d.getElementsByTagName(t)[0];
      i.parentNode.insertBefore(n, i);
    })(window, document, "script", "bingPrimaryUetq", { ti: "${BING_UET_TAG_ID}", enableAutoSpaTracking: true });
  `;
  document.head.appendChild(script);
  window.__buudyUetReady = true;
}

export function MarketingAnalytics() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    initGa4();
    initBingUet();
  }, []);

  useEffect(() => {
    const path = analyticsPath();

    if (lastTrackedPath.current === path) {
      return;
    }

    trackGa4PageView();

    if (lastTrackedPath.current && window.uetq) {
      window.uetq.push("event", "page_view", {
        page_path: path,
        page_location: window.location.origin + analyticsPath(),
        page_title: document.title,
      });
    }

    if (lastTrackedPath.current && window.bingPrimaryUetq) {
      window.bingPrimaryUetq.push("event", "page_view", {
        page_path: path,
        page_location: window.location.origin + analyticsPath(),
        page_title: document.title,
      });
    }

    lastTrackedPath.current = path;
  }, [pathname]);

  return null;
}
