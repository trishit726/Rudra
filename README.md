# Rudra

Rudra is a pixel-art fitness habit app prototype for the Sarvam Year-End Hackathon's **Hit the Gym** track. The current build contains the dashboard, workout log, weekly plan, and a visual voice-agent builder. Live outbound calls are the next integration step.

![Rudra call-agent flow: user reminder settings go through the app backend and scheduler to Sarvam Voice Agents, which calls the user's phone and returns an outcome.](docs/rudra-call-flow.svg)

## How the app is intended to work

1. The user chooses a reminder, local time, and phone number, then opts in to calls.
2. The app stores that reminder and the consent state on the backend.
3. A scheduler finds reminders that are due and asks Sarvam Voice Agents to start a call.
4. The agent speaks the reminder, listens for the user's response, and records the outcome.
5. The user can pause or change reminders in the app.

Steps 1–5 describe the planned call flow. The current frontend is a visual prototype; the backend, scheduler, and live calling are not wired up yet. No calls are placed by this UI.

## Frontend screens

- **Home:** workout summary, progress, and consistency tracker.
- **Workouts:** exercise sets, weight and rep controls, and a session timer.
- **Plan:** weekly split, day details, and plan templates.
- **Voice Agent:** visual reminder-flow concept. Its controls are frontend placeholders.

The bottom consistency tracker keeps its labels and activity grid as HTML. Its woven scenery uses the supplied pixel-art assets and a small pointer effect on mouse/trackpad devices. Touch and reduced-motion environments skip that effect.

## Run the frontend

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Create a local `.env` from `.env.example` if you plan to run the Sarvam sample script. Keep the key private; `.env` is ignored by Git.

## Sarvam setup sample

The existing `sarvam_first_call.py` demonstrates a text chat-completion request using `sarvam-105b-conversations`. It is separate from the planned phone agent and does not place a call.

```bash
python -m pip install sarvamai
python sarvam_first_call.py
```

Set `SARVAM_API_KEY` in the local `.env` first. Never commit or print the key.

## Call-agent integration status

The next implementation needs the Sarvam Voice Agents API access details and the account's outbound-call configuration. The regular chat API key alone may not be enough to start calls. We will confirm the required agent identifier, caller-number setup, and callback/status flow against the current Sarvam docs before adding server code.

## Project checklist

See [GYM_HABIT_AGENT_SPEC.md](GYM_HABIT_AGENT_SPEC.md) for product requirements and acceptance checks. Do not treat a screen mockup as proof that a scheduled call works.
