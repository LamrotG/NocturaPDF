# NocturaPDF

A dark, focused, offline-first PDF reader for the browser — installable as a
Progressive Web App (PWA).

NocturaPDF is intentionally minimal: no accounts, cloud services, or network
dependency for reading. Open a PDF and read it, with a dark mode that recolors
the interface without distorting the page itself.

## Features

- Careful dark mode that recolors the chrome, not the document content
- Canvas based rendering (pdf.js) with smooth scrolling and zoom
- Tabs for reading multiple documents at once
- Collapsible sidebar and a distraction-free focus mode
- Offline-first PWA (installable, works without a network after first load)
- No account or cloud service — documents stay on your device

## Technology stack

- **Frontend:** React 19, plain JavaScript/JSX (no TypeScript, no CSS
  framework — inline style objects plus a handful of plain CSS files for
  hover states and media queries)
- **PDF rendering:** [pdfjs-dist](https://github.com/mozilla/pdf.js), canvas
  based rendering with a color remapping layer for dark mode
- **Runtime:** Progressive Web App with a service worker for offline support
- **Local storage:** OPFS (Origin Private File System) for the Local Library,
  IndexedDB for metadata
- **Build tooling:** Vite
- **State management:** React Context + `useReducer`, no external state
  library

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm

### Installation

```bash
git clone https://github.com/LamrotG/NocturaPDF.git
cd NocturaPDF
npm install
```

### Development

Run the app in the browser with hot reload:

```bash
npm run dev
```

### Linting

```bash
npm run lint
```

## Building

Build the PWA for production:

```bash
npm run build
```

Output is written to `dist/`. The service worker and manifest enable
installation as a PWA when served over HTTPS (or localhost).

## Project structure

```
public/
  icons/           PWA icons (192, 512, maskable)
  manifest.webmanifest   PWA manifest
  sw.js            Service worker (offline caching)
src/
  components/
    common/        Shared UI primitives (Button, Modal, PageShell, ...)
    layout/        App chrome (TopAppBar, Sidebar, TabBar, SiteHeader/Footer)
    reader/        PDF viewing surface (PdfViewer, PageCanvas, EmptyState)
  features/
    darkmode/      Dark-mode color remapping engine for rendered pages
  hooks/           React hooks (routing, keyboard shortcuts, theme, ...)
  pages/           Public site pages (Landing, About, Docs, Developers)
  services/        Local persistence (localStorage, OPFS, IndexedDB)
  store/           App-wide state (open tabs, active document)
  utils/           Small shared helpers and constants
scripts/
  generate-icons.ps1   Regenerates PWA icons from build/icon.png
```

## License

Licensed under the [MIT License](LICENSE).