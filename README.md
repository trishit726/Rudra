# Rudra

Rudra is a pixel-art fitness habit app prototype for the Sarvam Year-End Hackathon's **Hit the Gym** track. It includes a home dashboard, workout log, weekly plan, a call-reminder form, and a visual voice-agent builder.

![Rudra call-agent flow: user reminder settings go through the app backend and scheduler to Sarvam Voice Agents, which calls the user's phone and returns an outcome.](docs/rudra-call-flow.svg)

## How the app is intended to work

1. The user enters their number and reminder details, then opts in.
2. The local Python backend saves the reminder and consent in SQLite.
3. At the selected local time, the scheduler asks Sarvam's Instant Outbound API to start the call.
4. Sarvam runs the committed Voice Agent on the connected telephony number.
5. The user can pause or delete reminders in the app.

Reminder storage and scheduling use the local Python backend. Real outbound calls require the Indus Voice Agent and telephony connection values in `.env`. A manual test call is only requested after the user opts in and confirms the action.

## Frontend screens

- **Home:** workout summary, progress, and consistency tracker.
- **Workouts:** exercise sets, weight and rep controls, and a session timer.
- **Plan:** weekly split, day details, and plan templates.
- **Voice Agent:** outbound reminder setup, saved reminders, and visual call-flow concept.

The consistency tracker appears only on Home. Its labels and activity grid are HTML, with the supplied pixel-art landscape displayed as a still banner.

## Run the app locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

In a second terminal, start the backend:

```bash
python -m pip install -r requirements.txt
python -m uvicorn server:app --host 127.0.0.1 --port 8010
```

Vite proxies `/api` to the backend. The backend can save and manage reminders before the Sarvam outbound configuration is complete; placing a real call stays disabled until the required `.env` values are set.

## Deploy frontend and API

The repository includes `vercel.json` for the Vite single-page frontend and `render.yaml` for the FastAPI service. Deploy the repo to Render first, then deploy the same repo to Vercel.

- On Render, set the Sarvam values from `.env.example` as secret environment variables. Set `FRONTEND_ORIGIN` to the Vercel site origin (for example `https://your-project.vercel.app`).
- On Vercel, set `VITE_API_BASE_URL` to the Render service origin (for example `https://rudra-api.onrender.com`), then redeploy.
- Render's default ephemeral filesystem does not preserve SQLite data across service restarts/redeploys. Add a persistent disk mounted at `/opt/render/project/src/data` before relying on saved reminders in production, or replace SQLite with hosted PostgreSQL.
- Scheduled reminders require the Render service to stay awake. Confirm the chosen Render plan supports that before depending on timed calls.

Never put Sarvam secrets in Vercel frontend variables or commit `.env`.

See [Indus outbound setup](public/indus-outbound-setup.md) for where to get each value. Keep the API key private; `.env` is ignored by Git.

## Sarvam setup sample

The existing `sarvam_first_call.py` demonstrates a text chat-completion request using `sarvam-105b-conversations`. It is separate from the planned phone agent and does not place a call.

```bash
python -m pip install sarvamai
python sarvam_first_call.py
```

Set `SARVAM_API_KEY` in the local `.env` first. Never commit or print the key.

## Call-agent integration

The backend calls Sarvam's documented Instant Outbound endpoint using the workspace API key. The request is server-side; no Sarvam key is sent to the browser. Sarvam's real-time conversation SDK is for streaming voice sessions, while this app's phone-dial action uses the Instant Outbound API.

## Project checklist

See [GYM_HABIT_AGENT_SPEC.md](GYM_HABIT_AGENT_SPEC.md) for product requirements and acceptance checks. Do not treat a screen mockup as proof that a scheduled call works.
