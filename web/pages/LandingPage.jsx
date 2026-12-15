import React, { useEffect, useRef, useState } from "react";
import "./landing.css";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { PlusIcon } from "../../reader/components/icons.jsx";
import {
  InstantIcon,
  MinimalIcon,
  SpeedIcon,
  ShieldIcon,
  LockKeyholeIcon,
  WifiOffIcon,
  FreeIcon,
} from "../../reader/components/icons.jsx";
import heroArtwork from "../main.png";
import footerArtwork from "../footer.png";

const FEATURES = [
  {
    icon: "privacy",
    title: "Private by Default",
    description: "Your PDFs stay on your device. No uploads or account required.",
  },
  {
    icon: WifiOffIcon,
    title: "Read Anywhere",
    description: "Open and read your documents offline, whenever you need them.",
  },
  {
    icon: InstantIcon,
    title: "Ready in Seconds",
    description: "No registration or complicated setup. Open a PDF and get started.",
  },
  {
    icon: MinimalIcon,
    title: "Built for Reading",
    description: "A clean workspace that keeps your document at the center.",
  },
  {
    icon: SpeedIcon,
    title: "Smooth Navigation",
    description: "Navigate pages, scroll and zoom through your documents smoothly.",
  },
  {
    icon: FreeIcon,
    title: "Free to Use",
    description: "Essential PDF reading without subscriptions or premium tiers.",
  },
];

const WHY_CARDS = [
  {
    title: "Your files remain yours.",
    description: "No account, no unnecessary uploads. Your documents stay on your device.",
  },
  {
    title: "Reading comes first.",
    description: "No cluttered dashboards or distracting extras. Just your document and the tools you need.",
  },
  {
    title: "No paywall for the essentials.",
    description: "A free reading experience without subscription tiers or premium restrictions.",
  },
];

function PrivacyIcon({ size = 20 }) {
  return (
    <span className="np-private-icon" aria-hidden="true" style={{ width: size, height: size }}>
      <ShieldIcon size={size} />
      <LockKeyholeIcon
        size={Math.max(8, Math.round(size * 0.42))}
        className="np-private-icon-lock"
      />
    </span>
  );
}

function Hero({ onStartReading }) {
  return (
    <section className="np-hero">
      <div className="np-hero-copy">
        <h1>A dark PDF reader for focused long reads.</h1>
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
              {icon === "privacy"
                ? <PrivacyIcon size={20} />
                : React.createElement(icon, { size: 20 })}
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

function WhyNocturaPDF() {
  return (
    <section className="np-why">
      <div className="np-why-heading">
        <h2>Why NocturaPDF?</h2>
       {/*<p className="np-why-subheading">
          <strong>Your documents deserve a better reading experience.</strong>
        </p>*/}
        <p>
          Most PDF readers come with features you may never need. NocturaPDF
          takes a simpler approach: a comfortable place to read, with the
          essentials in reach and nothing getting in your way.
        </p>
      </div>
      <div className="np-why-grid">
        {WHY_CARDS.map(({ title, description }) => (
          <article className="np-why-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="np-why-closing">Less managing documents. More time reading them.</p>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    question: "Is NocturaPDF free to use?",
    answer: "Yes. NocturaPDF is free to use, with no premium tier.",
  },
  {
    question: "Do I need an account?",
    answer: "No. You can open the reader and start reading without creating an account.",
  },
  {
    question: "Are my PDF files uploaded or stored online?",
    answer: "No. Your PDFs stay on your device while you read; NocturaPDF doesn’t upload them to a server.",
  },
  {
    question: "Can I read PDFs without an internet connection?",
    answer: "Yes. NocturaPDF supports offline reading. You may need an internet connection to open the website the first time.",
  },
  {
    question: "How do I open a PDF?",
    answer: <>Select <strong>Open Reader</strong>, then choose a PDF from your device.</>,
  },
  {
    question: "Can I read large PDFs?",
    answer: "Yes. NocturaPDF is designed for smooth scrolling and zooming, including with large files. Actual performance can vary depending on your device and the PDF.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqRef = useRef(null);

  useEffect(() => {
    if (openIndex === null) return undefined;

    function handlePointerDown(event) {
      if (faqRef.current && !faqRef.current.contains(event.target)) {
        setOpenIndex(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpenIndex(null);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openIndex]);

  return (
    <section className="np-faq" ref={faqRef}>
      <h2>Frequently Asked Questions</h2>
      <div className="np-faq-list">
        {FAQ_ITEMS.map(({ question, answer }, index) => {
          const isOpen = openIndex === index;
          const questionId = `np-faq-question-${index}`;
          const answerId = `np-faq-answer-${index}`;

          return (
            <div className="np-faq-item" key={question}>
              <button
                className="np-faq-question"
                id={questionId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{question}</span>
                <PlusIcon
                  className={`np-faq-toggle${isOpen ? " is-open" : ""}`}
                  size={22}
                  aria-hidden="true"
                />
              </button>
              <div
                className="np-faq-answer"
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                hidden={!isOpen}
              >
                <p>{answer}</p>
              </div>
            </div>
          );
        })}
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
      <WhyNocturaPDF />
      <FAQ />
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