"use client";
import { useEffect, useState } from 'react';

export function EmailMarketingConsent({ email, complete, items, promoCode }: {
  email: string; complete: boolean; items: Array<{ planId: string; quantity: number }>; promoCode: string | null;
}) {
  const [optIn, setOptIn] = useState(false);
  const [failed, setFailed] = useState(false);
  const cart = JSON.stringify(items);
  useEffect(() => {
    if (!complete || !email) return;
    const timer = setTimeout(() => {
      try { window.klaviyo = window.klaviyo || []; window.klaviyo.push(['identify', { email }]); } catch { /* Email capture never blocks payment. */ }
      const body = JSON.stringify({ email, items: JSON.parse(cart), promoCode, marketingConsent: optIn });
      void fetch('/api/lifecycle/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true })
        .then(r => setFailed(!r.ok)).catch(() => setFailed(true));
    }, 1000);
    return () => clearTimeout(timer);
  }, [email, complete, cart, promoCode, optIn]);
  return <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, color: '#514657' }}>
    <label style={{ display: 'flex', gap: 9, alignItems: 'flex-start', cursor: 'pointer' }}>
      <input type="checkbox" checked={optIn} onChange={e => setOptIn(e.target.checked)} style={{ marginTop: 3, accentColor: '#3c2448' }} />
      <span>Email me Buudy offers, checkout reminders and skincare tips. Unsubscribe anytime.</span>
    </label>
    <a href="/policies/privacy-policy" style={{ color: 'inherit', textDecoration: 'underline', marginLeft: 22 }}>Privacy policy</a>
    {failed && optIn ? <p role="status">We couldn’t save your email preference. You can still complete your order.</p> : null}
  </div>;
}
