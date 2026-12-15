import React from "react";
import "./about.css";
import PageShell from "../components/PageShell.jsx";

const GUIDING_PRINCIPLES = [
  {
    number: "01",
    title: "Reading comes first",
    description:
      "Every interface decision starts with the document. Tools and controls should support reading, never compete with it.",
  },
  {
    number: "02",
    title: "Your files stay yours",
    description:
      "Documents stay on your device. No account is needed to start reading, and offline access is built into the experience.",
  },
  {
    number: "03",
    title: "Simplicity is intentional",
    description:
      "A focused set of useful features is better than an interface filled with tools you may never use.",
  },
];

const EXPERIENCE_CARDS = [
  {
    title: "A reading-first interface",
    description:
      "A minimal layout, collapsible sidebar, and focused mode keep the document at the center of your workspace.",
  },
  {
    title: "Reading modes that respect the page",
    description:
      "Carefully designed dark reading modes adapt document appearance while aiming to preserve the content and visual details that matter.",
  },
  {
    title: "Smooth document navigation",
    description:
      "Canvas-based rendering supports smooth scrolling and zooming, including when working with larger PDFs.",
  },
  {
    title: "Multiple documents, one workspace",
    description:
      "Open documents in tabs and move between them without losing your reading flow.",
  },
  {
    title: "Offline by design",
    description:
      "Open and read local PDFs without depending on an internet connection. Your files remain on your device.",
  },
];

const THEMES = [
  {
    name: "Original",
    subtitle: "Exact document appearance",
    description:
      "Displays the PDF as it was created, preserving its original colors and appearance. Ideal when document accuracy matters.",
  },
  {
    name: "Native",
    subtitle: "Standard PDF rendering",
    description:
      "Uses the PDF renderer's standard appearance, keeping the document's original colors while providing a straightforward reading experience.",
  },
  {
    name: "Smart",
    subtitle: "Best for everyday reading",
    description:
      "Automatically selects a suitable reading approach based on the document, making it a convenient choice for everyday use.",
  },
  {
    name: "Pure Black",
    subtitle: "Designed for OLED screens",
    description:
      "Uses a true-black background for a darker reading environment and reduced light output on OLED displays.",
  },
  {
    name: "GPU Dark",
    subtitle: "Dark mode with natural colors",
    description:
      "Darkens the page while working to preserve the natural appearance of images, illustrations, and other visual content.",
  },
  {
    name: "Scan Dark",
    subtitle: "For scanned documents",
    description:
      "Designed for scanned PDFs, including documents made from photos and screenshots. Improves contrast to make scanned text easier to read.",
  },
  {
    name: "Preserve",
    subtitle: "For image-heavy PDFs",
    description:
      "Applies a gentler dark reading approach that keeps photographs, illustrations, and other visual content closer to their original appearance.",
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <PageShell title="About" onNavigate={onNavigate} maxWidth={1040} hideTitle>
      <main className="np-about">
        <header className="np-about-hero">
          <div>
            <p className="np-about-kicker">About NocturaPDF</p>
            <h1>A better space for reading.</h1>
          </div>
          <p className="np-about-hero-copy">
            NocturaPDF is a focused PDF reader designed around one simple idea:
            your documents deserve your attention, not a crowded interface.
          </p>
        </header>

        <section className="np-about-section">
          <div className="np-about-section-heading">
            <span>01</span>
            <div>
              <p className="np-about-label">The Idea</p>
              <h2>Less getting in the way. More time with what matters.</h2>
            </div>
          </div>
          <div className="np-about-idea-card np-about-prose-card">
            <p>
              PDF readers are essential tools for students, professionals, and
              anyone working with digital documents. But somewhere along the way,
              reading became surrounded by file managers, crowded toolbars, and
              features that not everyone needs.
            </p>
            <p>
              NocturaPDF takes a different approach. It focuses on the essentials:
              a clean interface, comfortable reading, smooth navigation, and tools
              that stay out of your way.
            </p>
            <p>
              Whether you are working through lecture notes, reviewing a report,
              or reading late at night, NocturaPDF gives you a straightforward
              place to focus on the document itself.
            </p>
          </div>
        </section>

        <section className="np-about-section">
          <div className="np-about-section-heading">
            <span>02</span>
            <div>
              <p className="np-about-label">What Guides Us</p>
              <h2>Built around a few simple principles.</h2>
            </div>
          </div>
          <div className="np-about-principles">
            {GUIDING_PRINCIPLES.map((principle) => (
              <article className="np-about-card" key={principle.number}>
                <span className="np-about-card-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="np-about-section">
          <div className="np-about-section-heading">
            <span>03</span>
            <div>
              <p className="np-about-label">The Experience</p>
              <h2>The essentials, thoughtfully handled.</h2>
            </div>
          </div>
          <div className="np-about-experience">
            {EXPERIENCE_CARDS.map((item, index) => (
              <article className="np-about-card" key={item.title}>
                <span className="np-about-card-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="np-about-section">
          <div className="np-about-section-heading">
            <span>04</span>
            <div>
              <p className="np-about-label">Reading Your Way</p>
              <h2>A reading mode for every document.</h2>
            </div>
          </div>
          <p className="np-about-section-intro">
            Different documents deserve different approaches. NocturaPDF offers
            multiple themes to help you find a comfortable way to read.
          </p>
          <div className="np-about-themes">
            {THEMES.map((theme) => (
              <article className="np-about-theme-card" key={theme.name}>
                <div className={`np-about-theme-preview np-about-theme-${theme.name.toLowerCase().replace(" ", "-")}`} />
                <h3>{theme.name}</h3>
                <p className="np-about-theme-subtitle">{theme.subtitle}</p>
                <p>{theme.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="np-about-section">
          <div className="np-about-section-heading">
            <span>05</span>
            <div>
              <p className="np-about-label">Looking Ahead</p>
              <h2>Small by intention. Better with every update.</h2>
            </div>
          </div>
          <div className="np-about-idea-card np-about-prose-card np-about-vision-card">
            <p>
              NocturaPDF is built to stay focused on reading. Its future is not
              about becoming a tool for everything. It is about making the reading
              experience better through faster rendering, smoother navigation,
              thoughtful improvements to dark mode, and a more refined interface.
            </p>
            <p className="np-about-vision-question">
              Every new feature should earn its place by answering one question:
              <strong> does it help someone read better?</strong>
            </p>
          </div>
        </section>

        <section className="np-about-cta">
          <p className="np-about-label">Ready to get back to reading?</p>
          <h2>Open your documents in a quieter, more focused reading space.</h2>
          <p>No account. No unnecessary setup.</p>
          <button type="button" onClick={() => onNavigate("/app")}>
            Start Reading Now <span aria-hidden="true">→</span>
          </button>
          <div className="np-about-cta-meta">
            <span>Free to use</span>
            <span>Works offline</span>
          </div>
        </section>

      </main>
    </PageShell>
  );
}
