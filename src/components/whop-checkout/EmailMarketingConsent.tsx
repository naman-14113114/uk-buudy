"use client";

export function EmailMarketingConsent({ checked, onChange }: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, color: "#514657" }}>
      <label style={{ display: "flex", gap: 9, alignItems: "flex-start", cursor: "pointer" }}>
        <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)}
          style={{ marginTop: 3, accentColor: "#3c2448" }} />
        <span>Email me Buudy offers and skincare tips. Unsubscribe anytime.</span>
      </label>
      <a href="/policies/privacy-policy" style={{ color: "inherit", textDecoration: "underline", marginLeft: 22 }}>Privacy policy</a>
    </div>
  );
}
