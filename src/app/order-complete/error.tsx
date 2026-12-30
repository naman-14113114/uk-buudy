"use client";

export default function OrderCompleteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#FAF7F2",
        color: "#2E102F",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "460px",
          width: "100%",
          background: "#FFFFFF",
          border: "1px solid #E8DEC8",
          borderRadius: "16px",
          padding: "32px 24px",
          textAlign: "center",
          boxShadow: "0 12px 32px rgba(46, 16, 47, 0.06)",
        }}
      >
        <h1 style={{ margin: "0 0 10px", fontSize: "22px", fontWeight: 700 }}>
          Confirming your order
        </h1>
        <p style={{ margin: "0 0 22px", fontSize: "14px", color: "#5C435E", lineHeight: 1.55 }}>
          If your payment succeeded, your confirmation email is already on its way. Tap below to refresh your receipt.
        </p>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "12px 20px",
              borderRadius: "999px",
              border: "none",
              background: "#2E102F",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Refresh receipt
          </button>
          <a
            href="/order-tracking"
            style={{
              padding: "12px 20px",
              borderRadius: "999px",
              border: "1px solid #DFD4C0",
              background: "#FFFFFF",
              color: "#2E102F",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Track order
          </a>
        </div>
      </div>
    </div>
  );
}
