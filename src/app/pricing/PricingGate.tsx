"use client";

/**
 * /pricing is two pages in one.
 *
 * Opened from the app (Android top-ups: PlansScreen's handleWebCheckout opens
 * https://bluto.co/pricing#token=...), it is the checkout: TopUp, exactly as
 * it was before the Nov 2026 refresh. TopUp reads and then clears the hash
 * itself, so this only looks for it and never touches it.
 *
 * Anyone else gets the public pricing page (rendered on the server, passed
 * in as `children`).
 */

import { useEffect, useState } from "react";
import TopUp from "./TopUp";

export default function PricingGate({ children }: { children: React.ReactNode }) {
  const [fromApp, setFromApp] = useState(false);

  useEffect(() => {
    // The address hash only exists in the browser, so it is read after mount,
    // and again if it changes on a page that is already open.
    const check = () => { if (/(^#|&)token=/.test(window.location.hash)) setFromApp(true); };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return fromApp ? <TopUp /> : <>{children}</>;
}
