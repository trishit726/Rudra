# Gym Habit Calling Agent — Project Source of Truth

**Status:** Initial prospect / requirements baseline  
**Track:** Sarvam Year-End Hackathon — Hit the Gym  
**Last updated:** 2026-12-25

This file is the authoritative checklist for the project. Before calling a feature implemented, verify it against the acceptance checks here. If the product direction changes, update this file first and record the change in the decision log.

## 1. Product goal

Build a fitness and health habit app that uses an AI voice agent to call a user at times they choose and help them follow through on gym and nutrition habits.

## 2. Confirmed requirements from the founder

- [ ] The app has an AI calling agent that can call the user.
- [ ] The agent can remind the user to go to the gym at a chosen time (example: 4:00 a.m.).
- [ ] The agent can remind the user about protein / nutrition habits (example: eat your protein).
- [ ] The user needs to provide a phone number for regular phone calls.
- [ ] Sarvam API credits are available in the account (the shared billing page showed 1,100 credits); use Sarvam services for the project.
- [ ] The project is intended for the Sarvam hackathon’s Hit the Gym track.

## 3. Minimum demo scope

The first demo should let one user configure a phone number and at least one reminder, then receive a real or clearly demonstrated agent call at the scheduled time. The call should say what the reminder is for and let the user respond naturally.

### Required user flow

1. User enters a phone number and explicitly opts in to calls.
2. User configures a reminder type (gym or protein/nutrition), time, and timezone.
3. User can review and edit the reminder.
4. At the scheduled time, the agent calls and gives the relevant reminder.
5. User can respond (for example, going, done, skip, or change the time); the app handles the response or records it.
6. User can pause or delete the reminder and stop future calls.

## 4. Feature acceptance checklist

Do not mark a row complete until its acceptance check passes in the running app or demo.

| ID | Feature | Acceptance check | Status |
|---|---|---|---|
| F-01 | Phone number setup | User can enter a valid phone number and see which number will be called. | Not started |
| F-02 | Call consent | User actively opts in before any outbound call can be scheduled. | Not started |
| F-03 | Reminder scheduling | User can set a reminder time and timezone; saved reminder displays the correct local time. | Not started |
| F-04 | Gym reminder | A due gym reminder triggers an agent call with a gym-specific prompt. | Not started |
| F-05 | Protein / nutrition reminder | A due nutrition reminder triggers an appropriate reminder call. | Not started |
| F-06 | Conversational response | Agent can understand at least “yes/going”, “skip”, and “change it” in the demo language and respond appropriately. | Not started |
| F-07 | Reminder controls | User can pause, edit, and delete reminders; deleted or paused reminders do not trigger calls. | Not started |
| F-08 | Call outcome | App records a simple result such as answered, no answer, completed, or skipped. | Not started |
| F-09 | Sarvam integration | Public project code visibly uses at least one Sarvam product; document which API/product and where it is called. | Not started |
| F-10 | Hackathon-ready repo | Public GitHub repo has setup instructions, environment-variable guidance, and a working link or demo video. | Not started |

## 5. Product and safety rules

- Respect the user’s selected reminder times and timezone. Never assume a 4:00 a.m. call is acceptable; it is only an example until the user chooses it.
- Obtain clear opt-in before placing outbound calls. Provide an obvious way to pause, change, or stop reminders.
- Keep reminders supportive and non-judgmental. Do not shame the user for skipping.
- Nutrition reminders are habit prompts only. Do not prescribe protein amounts, diagnose conditions, or present medical advice as fact.
- Do not call outside the user’s chosen window. Handle no-answer without creating repeated unwanted calls.
- Keep API keys and phone numbers out of public source control and demo logs.
- Confirm actual Voice Agents access and billing in the Sarvam account before depending on live outbound calls. The displayed 1,100 credits are a shared Sarvam balance; this does not itself prove Voice Agents access is enabled.

## 6. Current assumptions and open decisions

These are not confirmed requirements yet. Keep them visibly undecided until the founder chooses.

- Primary user / audience: undecided.
- Languages and voice: undecided.
- Reminder recurrence (one-time, weekdays, selected days): undecided.
- Whether to support replies by call only, app UI, SMS, or another channel: undecided.
- How the user enters or tracks protein/nutrition goals: undecided.
- Whether the demo will use a live phone call or simulated call: undecided; confirm Voice Agents access first.
- App name, platform, and stack: undecided.

## 7. Sarvam and credit notes

- The user’s screenshot showed **1,100.00 credits left** under Sarvam Pay as you go.
- Sarvam documentation says supported APIs and Voice Agents draw from a shared balance. Outbound calling also needs telephony and a caller number, which can have separate usage/rental charges.
- Before implementation, verify Voice Agents is available to this account and check current pricing in the dashboard/docs. Do not claim live calling works until a test call succeeds.
- Likely product fit: Sarvam Voice Agents for phone calls; optionally use Sarvam speech/text APIs directly only if the design needs them. The voice-agent platform may already bundle speech recognition, an LLM, and speech generation.

## 8. Verification workflow

For each feature:

1. Read its acceptance check above.
2. Implement it.
3. Verify it in the app or demo and record the evidence (test steps, screenshot, or demo timestamp) in the table below.
4. Change status to **Verified** only when the acceptance check passes. If it is incomplete, leave it **In progress** or **Blocked** and state why.

| Feature ID | Verification evidence / notes | Verified by / date |
|---|---|---|
| | | |

## 9. Decision log

| Date | Decision / change | Reason |
|---|---|---|
| 2026-12-25 | Initial requirements captured from the founder’s description. | Establish a shared baseline before implementation. |

