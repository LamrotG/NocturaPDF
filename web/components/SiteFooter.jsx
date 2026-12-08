import React from "react";

// Shared footer for every public page.
export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <div style={{ borderTop: "1px solid var(--border)", padding: "20px 24px" }}>
      <div
        style={{
          textAlign: "center",
          maxWidth: 1040,
          margin: "0 auto",
          fontSize: 13,
          color: "var(--text)",
        }}
      >
        © {year} Lg - NocturaPDF | All right reserved
      </div>
    </div>
  );
}