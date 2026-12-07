import React from "react";
import { SettingsIcon } from "../icons.jsx";

const NAV_ITEMS = [
  { id: "recent", label: "Recents"},
  { id: "local", label: "Local Library"},
];

/**
 * Left sidebar for the Home/dashboard view.
 * Navigation: Recents, Local Library.
 * Bottom: Settings.
 */
export default function HomeSidebar({
  activeView,
  onSelectView,
  onOpenSettings,
}) {
  return (
    <div
      style={{
        width: 220,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRight: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      {/* Main navigation */}
      <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectView(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "8px 10px",
                marginBottom: 2,
                borderRadius: 8,
                border: "none",
                background: isActive ? "var(--accent-bg)" : "transparent",
                color: isActive ? "var(--accent)" : "var(--text-h)",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom: Settings */}
      <div style={{ borderTop: "1px solid var(--border)", padding: "8px" }}>
        <button
          onClick={onOpenSettings}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            width: "100%",
            padding: "8px 10px",
            borderRadius: 8,
            border: "none",
            background: "transparent",
            color: "var(--text-h)",
            fontSize: 13,
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <SettingsIcon size={18} />
          Settings
        </button>

      </div>
    </div>
  );
}