"""Local Rudra reminder API and Sarvam Voice Agents outbound-call bridge."""

from __future__ import annotations

import json
import os
import re
import sqlite3
import threading
import time
import urllib.error
import urllib.request
import uuid
from contextlib import asynccontextmanager
from datetime import datetime
from pathlib import Path
from typing import Literal
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator


ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "data" / "rudra.sqlite3"
OUTBOUND_URL = "https://apps.sarvam.ai/api/outbounds/v1/orgs/{org_id}/workspaces/{workspace_id}/outbounds"
PHONE_PATTERN = re.compile(r"^\+[1-9]\d{7,14}$")
CONFIG_KEYS = (
    "SARVAM_API_KEY",
    "SARVAM_ORG_ID",
    "SARVAM_WORKSPACE_ID",
    "SARVAM_APP_ID",
    "SARVAM_APP_VERSION",
    "SARVAM_CONNECTION_ID",
    "SARVAM_AGENT_PHONE_NUMBER",
)


def load_local_env() -> None:
    """Load local .env values without ever printing them."""
    env_path = ROOT / ".env"
    if not env_path.exists():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        value = value.strip().strip("\"'")
        os.environ.setdefault(key.strip(), value)


def config_ready() -> bool:
    return all(os.environ.get(key) for key in CONFIG_KEYS)


def get_db() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DB_PATH, timeout=10)
    db.row_factory = sqlite3.Row
    return db


def init_db() -> None:
    with get_db() as db:
        db.execute(
            """CREATE TABLE IF NOT EXISTS reminders (
                id TEXT PRIMARY KEY,
                phone TEXT NOT NULL,
                reminder_type TEXT NOT NULL,
                reminder_time TEXT NOT NULL,
                timezone TEXT NOT NULL,
                consent INTEGER NOT NULL CHECK (consent IN (0, 1)),
                active INTEGER NOT NULL CHECK (active IN (0, 1)),
                last_called_date TEXT,
                last_attempt_id TEXT,
                last_status TEXT NOT NULL DEFAULT 'scheduled',
                preferred_language TEXT NOT NULL DEFAULT 'en-IN',
                created_at TEXT NOT NULL
            )"""
        )
        columns = {row[1] for row in db.execute("PRAGMA table_info(reminders)").fetchall()}
        if "preferred_language" not in columns:
            db.execute("ALTER TABLE reminders ADD COLUMN preferred_language TEXT NOT NULL DEFAULT 'en-IN'")


class ReminderInput(BaseModel):
    phone: str = Field(min_length=9, max_length=16)
    reminder_type: Literal["gym", "protein"]
    reminder_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    timezone: str = Field(min_length=1, max_length=64)
    preferred_language: Literal["en-IN", "hi-IN", "bn-IN", "ta-IN", "te-IN", "mr-IN", "gu-IN", "kn-IN", "ml-IN", "pa-IN", "od-IN"] = "en-IN"
    consent: bool

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, value: str) -> str:
        value = value.strip().replace(" ", "").replace("-", "")
        if not PHONE_PATTERN.fullmatch(value):
            raise ValueError("Enter a phone number in international format, such as +919876543210.")
        return value

    @field_validator("timezone")
    @classmethod
    def valid_timezone(cls, value: str) -> str:
        try:
            ZoneInfo(value)
        except ZoneInfoNotFoundError as exc:
            raise ValueError("Choose a valid timezone.") from exc
        return value


class ImmediateCallInput(ReminderInput):
    confirm_call: bool


def place_call(phone: str, reminder_type: str, reminder_time: str, timezone: str, preferred_language: str) -> str:
    if not config_ready():
        raise HTTPException(
            status_code=503,
            detail="Voice Agents setup is incomplete. Add the required Sarvam workspace values to .env.",
        )

    try:
        app_version = int(os.environ["SARVAM_APP_VERSION"])
        if app_version < 1:
            raise ValueError
    except ValueError as exc:
        raise HTTPException(status_code=503, detail="SARVAM_APP_VERSION must be an integer of at least 1.") from exc

    payload = {
        "app_config": {
            "app_id": os.environ["SARVAM_APP_ID"],
            "app_version": app_version,
            "app_type": "agent",
            "connection_config": {
                "connection_id": os.environ["SARVAM_CONNECTION_ID"],
                "agent_phone_number": os.environ["SARVAM_AGENT_PHONE_NUMBER"],
            },
            "agent_variables": {
                "reminder_type": reminder_type,
                "reminder_time": reminder_time,
                "preferred_language": preferred_language,
            },
        },
        "user_config": {"user_phone_number": phone},
    }
    url = OUTBOUND_URL.format(
        org_id=os.environ["SARVAM_ORG_ID"],
        workspace_id=os.environ["SARVAM_WORKSPACE_ID"],
    )
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "X-API-Key": os.environ["SARVAM_API_KEY"],
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            result = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"Sarvam rejected the outbound call (HTTP {exc.code}).") from exc
    except (urllib.error.URLError, TimeoutError) as exc:
        raise HTTPException(status_code=502, detail="Could not reach Sarvam Voice Agents.") from exc
    except (json.JSONDecodeError, KeyError) as exc:
        raise HTTPException(status_code=502, detail="Sarvam returned an unexpected response.") from exc

    attempt_id = result.get("attempt_id")
    if not attempt_id:
        raise HTTPException(status_code=502, detail="Sarvam did not return a call attempt ID.")
    return str(attempt_id)


def reminder_view(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "phone": row["phone"],
        "reminder_type": row["reminder_type"],
        "reminder_time": row["reminder_time"],
        "timezone": row["timezone"],
        "preferred_language": row["preferred_language"],
        "consent": bool(row["consent"]),
        "active": bool(row["active"]),
        "last_attempt_id": row["last_attempt_id"],
        "last_status": row["last_status"],
    }


def scheduled_call_loop(stop: threading.Event) -> None:
    while not stop.is_set():
        try:
            with get_db() as db:
                rows = db.execute("SELECT * FROM reminders WHERE active = 1 AND consent = 1").fetchall()
            if config_ready():
                for row in rows:
                    try:
                        local_now = datetime.now(ZoneInfo(row["timezone"]))
                    except ZoneInfoNotFoundError:
                        continue
                    local_date = local_now.date().isoformat()
                    if local_now.strftime("%H:%M") != row["reminder_time"] or row["last_called_date"] == local_date:
                        continue
                    with get_db() as db:
                        changed = db.execute(
                            "UPDATE reminders SET last_called_date = ?, last_status = 'calling' "
                            "WHERE id = ? AND active = 1 AND consent = 1 "
                            "AND (last_called_date IS NULL OR last_called_date != ?)",
                            (local_date, row["id"], local_date),
                        ).rowcount
                    if not changed:
                        continue
                    try:
                        attempt_id = place_call(
                            row["phone"], row["reminder_type"], row["reminder_time"], row["timezone"], row["preferred_language"]
                        )
                    except HTTPException:
                        with get_db() as db:
                            db.execute(
                                "UPDATE reminders SET last_status = 'failed' WHERE id = ?", (row["id"],)
                            )
                    else:
                        with get_db() as db:
                            db.execute(
                                "UPDATE reminders SET last_attempt_id = ?, last_status = 'started' WHERE id = ?",
                                (attempt_id, row["id"]),
                            )
        except Exception:
            # Keep the scheduler alive; never log phone numbers, payloads, or credentials.
            pass
        stop.wait(5)


@asynccontextmanager
async def lifespan(_: FastAPI):
    load_local_env()
    init_db()
    stop = threading.Event()
    worker = threading.Thread(target=scheduled_call_loop, args=(stop,), name="rudra-reminders", daemon=True)
    worker.start()
    try:
        yield
    finally:
        stop.set()
        worker.join(timeout=2)


app = FastAPI(title="Rudra local reminder API", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.environ.get("FRONTEND_ORIGIN", "http://localhost:5173,http://127.0.0.1:5173").split(",") if origin.strip()],
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health() -> dict:
    return {"ok": True, "voice_agent_ready": config_ready()}


@app.get("/api/reminders")
def list_reminders() -> dict:
    with get_db() as db:
        rows = db.execute("SELECT * FROM reminders ORDER BY created_at DESC").fetchall()
    return {"reminders": [reminder_view(row) for row in rows]}


@app.post("/api/reminders", status_code=201)
def create_reminder(body: ReminderInput) -> dict:
    if not body.consent:
        raise HTTPException(status_code=400, detail="Call consent is required before saving a reminder.")
    try:
        datetime.strptime(body.reminder_time, "%H:%M")
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Enter a valid reminder time.") from exc
    reminder_id = str(uuid.uuid4())
    created_at = datetime.utcnow().isoformat(timespec="seconds") + "Z"
    with get_db() as db:
        db.execute(
            "INSERT INTO reminders (id, phone, reminder_type, reminder_time, timezone, preferred_language, consent, active, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?)",
            (reminder_id, body.phone, body.reminder_type, body.reminder_time, body.timezone, body.preferred_language, created_at),
        )
        row = db.execute("SELECT * FROM reminders WHERE id = ?", (reminder_id,)).fetchone()
    return {"reminder": reminder_view(row)}


@app.patch("/api/reminders/{reminder_id}")
def update_reminder(reminder_id: str, active: bool = Query(...)) -> dict:
    with get_db() as db:
        changed = db.execute("UPDATE reminders SET active = ? WHERE id = ?", (int(active), reminder_id)).rowcount
        row = db.execute("SELECT * FROM reminders WHERE id = ?", (reminder_id,)).fetchone()
    if not changed or row is None:
        raise HTTPException(status_code=404, detail="Reminder not found.")
    return {"reminder": reminder_view(row)}


@app.delete("/api/reminders/{reminder_id}", status_code=204)
def delete_reminder(reminder_id: str) -> None:
    with get_db() as db:
        changed = db.execute("DELETE FROM reminders WHERE id = ?", (reminder_id,)).rowcount
    if not changed:
        raise HTTPException(status_code=404, detail="Reminder not found.")


@app.post("/api/calls/test")
def test_call(body: ImmediateCallInput) -> dict:
    if not body.consent or not body.confirm_call:
        raise HTTPException(status_code=400, detail="Confirm that you consent to this immediate call.")
    attempt_id = place_call(body.phone, body.reminder_type, body.reminder_time, body.timezone, body.preferred_language)
    return {"attempt_id": attempt_id, "status": "started"}
