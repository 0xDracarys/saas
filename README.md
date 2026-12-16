# saas — n8n AI Architect (D-NLG)

![saas screenshot](docs/screenshot.png)

Describe an n8n workflow in plain English — one step per line — and D-NLG compiles it into n8n nodes on a visual canvas. The compiled workflow JSON can be copied for import into n8n, or saved through the API.

Example input:

```text
Monitor Webhook
If error
Post to Slack #alerts
```

## Layout

- `WE/apps/web` — Next.js web app (canvas, command bar, workflow API)
- `WE/apps/extension` — browser extension shell (React + Vite)
- `WE/packages/d-nlg` — the D-NLG compiler: keyword dictionary + compiler that turns each line into an n8n node

## Tech stack

Next.js, React, TypeScript, MUI, React Flow, Mongoose.

## Run locally

```sh
cd WE/apps/web
npm install
npm run dev
```

Then open http://localhost:3000.
