# Cognitive Bias Audit Tool

A lightweight web app for product teams to detect cognitive biases in UX copy and survey design. Built on dual-process theory (Kahneman) and nudge economics (Thaler & Sunstein).

## Features

- **Rule-based mode** — instant offline detection across 10 bias categories using pattern matching
- **AI mode** — Claude-powered analysis for nuanced, contextual detection
- **Bias score** — 0–100 rating with severity breakdown
- **Suggested fixes** — concrete rewrites for each flagged phrase
- **Example presets** — onboarding, survey, pricing, and checkout copy

## Bias categories detected

Social proof manipulation · Scarcity/urgency bias · Loaded/leading language · Anchoring effect · Framing effect · Double negatives · False consensus · Biased response scales · Loss aversion framing · Social comparison pressure

## Getting started

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/cognitive-bias-audit-tool.git
cd cognitive-bias-audit-tool

# 2. Install dependencies
npm install

# 3. Set up your API key (only needed for AI mode)
cp .env.example .env
# Edit .env and add your Anthropic API key from https://console.anthropic.com

# 4. Run the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to Netlify (free)

1. Run `npm run build`
2. Drag the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Get a live URL instantly

> **Note:** For the deployed version, add `VITE_ANTHROPIC_API_KEY` as an environment variable in your Netlify site settings. AI mode won't work without it.

## Project structure

```
src/
├── App.jsx              # Root component, audit logic
├── biasData.js          # Bias patterns + example copy
├── aiAudit.js           # Anthropic API integration
├── index.css            # All styles
├── main.jsx             # Entry point
└── components/
    ├── Header.jsx
    ├── ModeToggle.jsx
    ├── InputArea.jsx
    ├── ExamplePills.jsx
    └── ResultsArea.jsx  # ScoreBar + BiasCard
```

## Theoretical grounding

- **System 1 / System 2** — Kahneman's dual-process theory (*Thinking, Fast and Slow*)
- **Nudge framework** — Thaler & Sunstein (*Nudge*)
- **Prospect theory** — asymmetric weighting of losses vs. gains
- **Acquiescence bias** — skewed response scale design in survey methodology

## License

MIT
