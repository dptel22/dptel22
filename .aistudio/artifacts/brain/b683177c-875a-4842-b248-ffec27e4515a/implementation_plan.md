# Dhruv Patel — AI/ML Systems Profile README & Interactive Preview Workbench

This project transforms the GitHub Profile `README.md` and automated metrics workflow into an authentic, zero-emoji AI/ML Systems Engineering specification—featuring end-to-end training-to-inference ASCII pipelines, quantitative model benchmarks, and full SVG telemetry—alongside an interactive web workbench to preview, customize, and export the profile across GitHub Dark and Light themes.

## User Review & Critical Decisions

> [!IMPORTANT]
> All core architectural choices from the clarification phase have been locked in below. Review the planned structure and click **Proceed** to execute both the repository upgrades (`README.md`, custom SVG header/diagrams, and `.github/workflows/metrics.yml`) and the interactive preview web application.

- **Confirmed Decision 1 (Deliverable Scope)**: Upgrade the repository's `README.md` and `.github/workflows/metrics.yml` directly while also providing an interactive GitHub Profile Preview & Markdown Workbench web app on port 3000.
- **Confirmed Decision 2 (Visual & Editorial Direction)**: Strict zero-emoji policy across both the `README.md` and the web workbench. The README uses structured HTML/Markdown system architecture tables, monospaced ASCII inference pipelines, and flat high-contrast technical badges so it reads like a production ML engineer's specification rather than AI-generated fluff.
- **Confirmed Decision 3 (Technical & Workflow Upgrades)**: Include quantitative model performance tables (AUC, recall, latency, hardware targets), embed all three generated SVG metrics (`metrics.stats.svg`, `metrics.languages.svg`, `metrics.isocalendar.svg`) in a clean side-by-side layout, and expand the GitHub Actions workflow with automated repository/commit telemetry options.

---

## 1. Overview & Core Concept

- **What It Does**:
  1. **Production AI/ML Profile README**: Re-architects `README.md` around applied ML engineering rigor—opening with a clean typographic header, an end-to-end ML systems architecture diagram (`Data Ingestion -> Training & Fine-Tuning -> Quantization / Edge Export -> Deployed Inference`), a structured quantitative benchmark matrix for the four flagship systems (**A.R.I.A**, **Resolve**, **RoBoat**, and **VitaSakhi / MaternalGuard**), a categorized technical stack matrix, and a unified 3-panel SVG telemetry section (`stats`, `languages`, `isocalendar`).
  2. **Expanded GitHub Actions Telemetry Workflow**: Enhances `.github/workflows/metrics.yml` with refined styling, lines-of-code/followup plugin metrics, and clean layout formatting so all three SVG artifacts stay synchronized daily.
  3. **Interactive GitHub Profile Workbench (Web App)**: Provides a live browser environment that renders the exact GitHub-flavored Markdown & HTML layout in real time, lets you toggle between GitHub Dark Default (`#0d1117`) and GitHub Light (`#ffffff`) canvases, inspect the local SVG metrics (`metrics.isocalendar.svg`, `metrics.languages.svg`, `metrics.stats.svg`), customize benchmark rows or badge styles interactively, and copy/download the raw `README.md` and `metrics.yml` with one click.
- **Target Audience / Persona**: Technical recruiters, Senior ML Engineers, MLOps leads, and hiring managers evaluating Dhruv Patel's GitHub profile (`@dptel22`) for AI/ML and Computer Vision engineering roles.
- **Key Value**: Eliminates generic template clichés (emojis, filler bullet points, unsubstantiated claims) and replaces them with verifiable system specifications, hardware deployment targets (Raspberry Pi 5 + Hailo-8L, Kubernetes + Prometheus), and empirical model metrics (AUC `0.947`, `96.4%` recall, 4-class YOLOv11n severity pipelines).

---

## 2. User Experience & Visual Design

### Key User Flows
1. **GitHub Profile Canvas Inspection**: Upon opening the workbench, users see the rendered `README.md` inside an authentic GitHub repository profile frame (`dptel22 / README.md`). Users can switch seamlessly between **Rendered GitHub View**, **Split Editor + Preview**, **System Architecture Deep-Dive**, and **GitHub Actions SVG Telemetry Inspector**.
2. **Theme & Layout Verification**: Users toggle between **GitHub Dark Dimmed / Default** and **GitHub Light** modes and test desktop vs. tablet viewport widths to verify that HTML tables, ASCII pipelines, and side-by-side SVG metrics (`stats` + `languages` + `isocalendar`) align cleanly without horizontal overflow.
3. **Interactive Section & Badge Customizer**: Users can toggle badge styles (`flat-square` vs. `for-the-badge` vs. minimal monochrome), edit project benchmark metrics or learning focus areas, and immediately copy or download the updated `README.md` and `.github/workflows/metrics.yml`.

### Visual Identity & Theme
- **Aesthetic Direction**: Utilitarian Systems Engineering & Monograph Precision. Zero emojis anywhere in the markdown or UI. All metadata uses clean unboxed typography with `·` or `/` separators (strict zero-pill discipline).
- **Color Palette & Mood (60-30-10 Distribution)**:
  - **60% Dominant Neutral Canvas**: Deep slate carbon (`#0D1117` in dark mode / `#FAFAFA` in light mode) mirroring authentic GitHub engineering surfaces.
  - **30% Structural Surfaces**: Crisp 1px hairline borders (`#21262D` dark / `#E4E4E7` light), elevated table headers (`#161B22` dark / `#F4F4F5` light), and subdued secondary text (`#8B949E`).
  - **10% Focal Accent Budget**: Precision cobalt blue (`#2F81F7` / `#2563EB`) for primary interactive actions, active view tabs, and verified hyperlinked repository references, paired with semantic emerald (`#16A34A`) strictly for verified workflow build status.
- **Typography & Hierarchy (2+1 Font Rule)**:
  - *Display & Navigation*: `Plus Jakarta Sans` (SemiBold 600 / Bold 700, tight tracking `-0.02em`) for structural headings.
  - *Body Prose*: `Public Sans` (Regular 400 / Medium 500, 15px, line-height `1.6`) for dense technical readability.
  - *Code, ASCII Pipelines & Tabular Benchmarks*: `JetBrains Mono` with `font-variant-numeric: tabular-nums` so all model metrics (`AUC 0.947`, `Recall 96.4%`, `YOLOv11n`), ASCII box diagrams, and raw markdown lines align vertically.
- **Component Styling & Layout**:
  - Follows the strict 3-Zone Top Bar Contract (`Dhruv Patel · Profile Workbench` wordmark on the left, 4 single-line view navigation links in the center, and a single primary `Copy README.md` CTA button on the right).
  - Single-elevation surface hierarchy using 1px borders (`border-neutral-800`) with zero nested card-in-card clutter and zero thick left accent borders.

### Interactive Feedback & Motion
- Instantaneous ($\le 150\text{ms}$) view switching and theme toggling using compositor-friendly opacity transitions.
- One-click clipboard copy with immediate button state confirmation (`Copied to Clipboard — 5,420 bytes`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Structured HTML + Markdown Tables & ASCII Pipelines Over Emojis**
  - *Chosen Approach*: Replace all emoji bullet lists and casual headers with a clean typographic masthead, a monospaced end-to-end ML pipeline diagram, and a structured 5-column engineering matrix (`System`, `Domain & Architecture`, `Core Models & Stack`, `Deployment & Hardware`, `Validation / Outcome`).
  - *Why*: Senior ML engineers and technical recruiters scan for system architecture, model selection rationale, inference constraints, and empirical metrics. Removing emojis and adding structured tables immediately signals engineering maturity.
  - *Alternatives Considered*: Heavy external dynamic image cards—passed over because external third-party image generators frequently rate-limit or fail to load on GitHub, whereas native Markdown/HTML tables, ASCII diagrams, and self-hosted repo SVGs render reliably 100% of the time.
- **Decision 2: Full Utilization of Self-Hosted SVG Metrics**
  - *Chosen Approach*: Embed all three repository SVG artifacts (`metrics.stats.svg`, `metrics.languages.svg`, and `metrics.isocalendar.svg`) inside a responsive HTML `<table width="100%">` grid in `README.md`, and serve the actual local SVG files directly inside the preview web app.
  - *Why*: Previously, `.github/workflows/metrics.yml` generated three SVG files daily, but `README.md` only displayed `metrics.isocalendar.svg`, leaving `metrics.stats.svg` and `metrics.languages.svg` unused. Combining all three gives an immediate visual summary of code volume, language distribution, and commit consistency.
- **Decision 3: Live Dual-Mode Synchronization (Disk `README.md` + Interactive Web Previewer)**
  - *Chosen Approach*: Write the upgraded production `README.md` and `.github/workflows/metrics.yml` directly to the repository root so it is immediately ready to commit/push to GitHub, while also building a React + TypeScript preview workbench on port 3000.
  - *Why*: Gives the user both the final deployable files in their repo and a visual sandbox to inspect how GitHub renders the markdown, customize badge styles, and preview the local SVG files.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```
┌────────────────────────────────────────────────────────────────────────────┐
│                   REPOSITORY ARTIFACTS (GitHub Ready)                      │
│  ┌──────────────────────┐  ┌───────────────────────────┐  ┌──────────────┐ │
│  │ /README.md           │  │ /.github/workflows/       │  │ /metrics.*.  │ │
│  │ (Zero-Emoji Systems  │  │ metrics.yml (Automated    │  │ svg (Local   │ │
│  │  Spec + HTML Tables) │  │ Daily SVG Generation)     │  │ SVG Assets)  │ │
│  └──────────┬───────────┘  └─────────────┬─────────────┘  └──────┬───────┘ │
└─────────────┼────────────────────────────┼───────────────────────┼─────────┘
              │                            │                       │
              ▼                            ▼                       ▼
┌────────────────────────────────────────────────────────────────────────────┐
│               INTERACTIVE GITHUB PROFILE WORKBENCH (Port 3000)             │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │ Top Bar: Brand Wordmark  │  4 View Nav Links  │  Copy README CTA     │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                     │                                      │
│        ┌────────────────────────────┼────────────────────────────┐         │
│        ▼                            ▼                            ▼         │
│  ┌───────────────────┐    ┌────────────────────┐    ┌───────────────────┐  │
│  │ GitHub Profile    │    │ Markdown & Badge   │    │ SVG Telemetry &   │  │
│  │ Frame Previewer   │    │ Customizer Studio  │    │ Workflow Inspector│  │
│  │ - Dark/Light Mode │    │ - Badge Style Sync │    │ - Live Local SVGs │  │
│  │ - HTML/MD Render  │    │ - Live Source Diff │    │ - YAML Config     │  │
│  │ - Pipeline Viewer │    │ - Raw File Export  │    │   Generator       │  │
│  └───────────────────┘    └────────────────────┘    └───────────────────┘  │
└────────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State
- **Profile Specification State**: Structured TypeScript model holding header metadata (name, role, institution, location, contact links), the end-to-end ML architecture pipeline stages, the 4 featured engineering systems (**A.R.I.A**, **Resolve**, **RoBoat**, **VitaSakhi / MaternalGuard**) with quantitative benchmarks, categorized tech stack badges, and telemetry configuration.
- **Compiler Engine (`compileReadmeMarkdown`)**: Pure deterministic function that compiles the current configuration state (such as selected badge style `flat-square` vs `flat`, layout density, and toggleable sections) into the exact raw `README.md` string, ensuring the preview and the copied markdown are always 100% identical.

### Interactive Component & State Mapping
- **Top Navigation Bar**: Switches active workspace section (`Profile Preview`, `Split Markdown Editor`, `Systems Benchmark Matrix`, `Workflow & SVG Telemetry`) and triggers one-click clipboard copy of `README.md` with visual toast feedback.
- **GitHub Canvas Toolbar**: Controls preview theme (`GitHub Dark #0d1117` vs `GitHub Light #ffffff`), badge style (`flat-square` vs `flat`), and section visibility toggles (e.g., toggling the ASCII ML architecture diagram or learning roadmap).
- **Local SVG Asset Resolver**: Automatically maps `https://raw.githubusercontent.com/dptel22/dptel22/main/metrics.*.svg` URLs inside the preview renderer to the local `/metrics.*.svg` files in the workspace so the user sees their real generated GitHub metrics immediately inside the previewer.
