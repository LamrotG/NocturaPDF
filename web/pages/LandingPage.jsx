import React from "react";
import "./landing.css";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import {
  FocusIcon,
  InstantIcon,
  MinimalIcon,
  NoAccountIcon,
  OfflineIcon,
  SpeedIcon,
} from "../../reader/components/icons.jsx";
import heroArtwork from "../main.png";
import footerArtwork from "../footer.png";

const FEATURES = [
  {
    icon: OfflineIcon,
    title: "Always Free",
    description: "Offline PDF reading at no cost, with no premium tier.",
  },
  {
    icon: NoAccountIcon,
    title: "No account, files stay local.",
    description: "Your PDFs stay on your device while you read, including offline.",
  },
  {
    icon: InstantIcon,
    title: "Instant Access",
    description: "No setup steps. Just open a file and read.",
  },
  {
    icon: MinimalIcon,
    title: "Minimal Interface",
    description: "A clean layout that keeps focus on your document.",
  },
  {
    icon: SpeedIcon,
    title: "Fast Performance",
    description: "Smooth scrolling and zoom, even on large files.",
  },
  {
    icon: FocusIcon,
    title: "Distraction Free",
    description: "A calm reading environment with nothing pulling your attention.",
  },
];

function Hero({ onStartReading }) {
  return (
    <section className="np-hero">
      <div className="np-hero-copy">
        <h1>A dark, focused space for long reads.</h1>
        <p>
          Built for students and professionals reading long PDFs. Dark mode
          reduces eye strain and keeps the page calm, clear, and free of
          distraction.
        </p>
        <div className="np-hero-actions">
          <button className="np-btn-primary" onClick={onStartReading}>
            Start Reading in Browser
          </button>
        </div>
      </div>
      <img
        className="np-hero-artwork"
        src={heroArtwork}
        alt="A person reading a document on a laptop"
      />
    </section>
  );
}

function Features() {
  return (
    <section className="np-features">
      <h2
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: "var(--text-h)",
          textAlign: "center",
          margin: "0 0 32px",
        }}
      >
        Features
      </h2>

      <div className="np-features-grid">
        {FEATURES.map(({ icon, title, description }) => (
          <div
            key={title}
            className="np-feature-card"
            style={{
              padding: 20,
              borderRadius: 12,
              border: "1px solid var(--border)",
              background: "var(--code-bg)",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "var(--accent-bg)",
                color: "var(--accent)",
                marginBottom: 14,
              }}
            >
              {React.createElement(icon, { size: 20 })}
            </span>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-h)", marginBottom: 6 }}>
              {title}
            </div>
            <div style={{ fontSize: 13.5, color: "var(--text)", lineHeight: 1.5 }}>{description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function LandingPage({ onStartReading, onNavigate }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      <SiteHeader onNavigate={onNavigate} />
      <Hero onStartReading={onStartReading} />
      <Features />
      <div className="np-footer-artwork">
        <img
          className="np-footer-artwork-image"
          src={footerArtwork}
          alt="A person reading on a tablet"
        />
      </div>
      <SiteFooter />
    </div>
  );
}