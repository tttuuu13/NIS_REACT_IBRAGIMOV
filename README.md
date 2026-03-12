# ✦ AI Resume Builder

Generate a professional, beautifully formatted PDF resume in minutes using Mistral AI.
Built with SvelteKit, TailwindCSS, and jsPDF.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your Mistral API key to .env
echo "MISTRAL_API_KEY=your_key_here" > .env

# 3. Run the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — no key prompt, just start building.

## Setup

Get a free API key at [console.mistral.ai](https://console.mistral.ai), then:

```
# .env
MISTRAL_API_KEY=sk-...your-key...
```

The key lives server-side only and is never exposed to the browser.

## Stack

| | |
|---|---|
| **SvelteKit** | Full-stack framework |
| **TailwindCSS** | Styling |
| **Mistral AI** | Resume generation (`mistral-large-latest`) |
| **jsPDF** | Client-side PDF export |

## Project Structure

```
src/
├── routes/
│   ├── +page.svelte              # UI: intro → questions → result
│   └── api/generate/+server.js   # Mistral API proxy (server-side)
└── lib/
    ├── questions.js               # 9 interview questions
    └── pdfGenerator.js            # PDF layout & rendering
```
