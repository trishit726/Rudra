# Rudra outbound call setup in Indus

Rudra's reminder form can save reminders locally. A real outbound call needs a committed Sarvam Voice Agent and a phone connection configured in Indus.

## In Indus

1. Open **Voice Agents** and select your Rudra agent. Set its greeting, language, voice, and instructions, then test and **commit** the version.
2. Open **Deploy with code → Instant outbound** for that agent. The recipe shows the agent's `app_id`, committed integer `app_version`, and the required request shape.
3. In the same recipe, select or create the outbound phone connection. Copy the `connection_id` and the exact caller number as `agent_phone_number` from the connection details. The number must be assigned and enabled for outbound calling.
4. From the API key settings page, create or use a workspace key with Voice Agents access. Keep it only in the local project `.env`.

## Local `.env`

Use these names, with no trailing backslash or quotes unless the value itself needs quoting:

```dotenv
SARVAM_API_KEY=
SARVAM_ORG_ID=
SARVAM_WORKSPACE_ID=
SARVAM_APP_ID=
SARVAM_APP_VERSION=1
SARVAM_CONNECTION_ID=
SARVAM_AGENT_PHONE_NUMBER=
```

Organization and workspace IDs are available from the workspace context in Indus; the IDs already supplied for Rudra can be used for those two values. `SARVAM_APP_VERSION` must be an integer version committed for the selected agent.

The caller number belongs to the agent's Sarvam/telephony connection. The user's number is entered in Rudra and is sent as `user_config.user_phone_number`; it does not go in `.env`.

## Start locally

```powershell
python -m pip install -r requirements.txt
python -m uvicorn server:app --host 127.0.0.1 --port 8010
```

Run Vite in another terminal with `npm run dev`. Vite proxies `/api` to the local Python service. The **Place test call now** button sends one immediate outbound request after the user checks consent and confirms the call.

Sarvam's documented request is `POST https://apps.sarvam.ai/api/outbounds/v1/orgs/{org_id}/workspaces/{workspace_id}/outbounds`, with `app_config`, `user_config`, and an `X-API-Key` workspace key. See [the exact API reference](https://docs.sarvam.ai/api-reference/instant-outbound/create) and [Deploy with code](https://indus.sarvam.ai/samvaad/deploy/with-code/recipes/instant).
