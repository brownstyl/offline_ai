# offline_ai (SMS-Query)

**Working Title:** SMS-Query — An Offline AI Knowledge Assistant for Nigeria

**Mission:** Give anyone with a basic phone — no smartphone, no internet data, no app — access to an AI assistant through plain SMS. Text a question, get an answer, no data required.

---

## Project Philosophy

This is not just a product build — it is a structured full-stack engineering journey where every concept is learned before it is implemented, and every implementation is understood before the next one starts.

**Development Rules (Locked):**
- Every new concept is explained and understood before it's written into code.
- No blind copy-pasting of solutions — code is written by the team, with reasoning behind every line.
- Debugging starts from raw evidence (logs, response bodies, status codes) before guessing.
- We build one working, demoable version before adding complexity.
- Learn → Build → Debug → Understand → Improve

---

## The Problem

Millions of Nigerians — especially in rural and semi-urban areas — cannot access modern AI tools like ChatGPT or Gemini because they:
- Don't own a smartphone, or
- Can't afford consistent mobile data

Meanwhile, almost everyone owns a phone capable of sending and receiving SMS, even the cheapest feature phones. SMS-Query bridges that gap: AI access through infrastructure that already exists everywhere.

---

## Does This Already Exist?

Partially. Companies like **SkyDew** have attempted AI-over-SMS concepts in Africa, and infrastructure for USSD/SMS banking (`*737#`, `*919#`) is common. But a genuinely working, publicly usable AI knowledge assistant over plain SMS is not something we found live and functional in Nigeria at the time of building this.

**The honest opportunity:** not "no one thought of this" — but "no one has shipped it at scale for everyday public use." That's the gap this project targets.

---

## Product Vision

SMS-Query eventually becomes:

**A phone number you can text any question to, and get a useful, trustworthy answer back — no internet required on your end.**

Built in stages, starting with a free, general-purpose MVP, with a future path toward sponsored/business-backed keywords (e.g., a pharmacy sponsoring health questions) to make it financially sustainable without charging individual users per message.

---

## Architecture Overview

```
[User's Phone — no internet needed]
        │  plain SMS
        ▼
[Africa's Talking Gateway]
        │  converts SMS → HTTP POST (webhook)
        ▼
[ngrok tunnel — development only]
        │  forwards public URL → localhost:8080
        ▼
[Go Backend — :8080]
        │  finds/creates user, extracts message
        ▼
[Python AI Engine — :5000 — Flask]
        │  sends message + system prompt to Gemini
        ▼
[Gemini API]
        │  generates reply (constrained to SMS length)
        ▼
[Go Backend]
        │  saves conversation to PostgreSQL
        │  sends reply via Africa's Talking Send SMS API
        ▼
[Reply delivered back to user's phone]
```

In production, ngrok is replaced by a real server with a public IP, connected directly to Africa's Talking.

---

## Why This Stack?

| Layer | Technology | Why |
|---|---|---|
| Gateway | Africa's Talking | Established SMS/USSD aggregator with real telecom relationships — individuals cannot get direct MTN/Airtel API access |
| Backend | Go | Fast, excellent concurrency (handles many simultaneous SMS webhooks), strong typing catches errors early |
| AI Engine | Python + Flask | Best ecosystem for AI API integration (Gemini SDK), simple to wire as an internal microservice |
| AI Model | Google Gemini (free tier) | Genuinely free tier (`gemini-3.6-flash`) with no card required, good enough quality for MVP — not training our own model yet |
| Database | PostgreSQL (via Supabase) | Real concurrent-user support, free hosted tier, works the same in dev and production — avoids local database setup friction |
| Dev Tunnel | ngrok | Exposes localhost to Africa's Talking during development without deploying |
| Python Env | uv | Modern, fast dependency + environment management, replacing manual venv + pip |

---

## Project Folder Structure

```
offline_ai/
│
├── backend/
│   ├── handler/        → HTTP route handlers (receives incoming SMS webhook)
│   ├── server/         → main.go — server startup, env loading, dependency wiring
│   ├── ai_handler/      → communicates with the Python AI engine over HTTP
│   ├── services/       → Africa's Talking communication (SmsSender interface + implementation)
│   └── repository/     → PostgreSQL access layer (UserRepository, ConversationRepository)
│
├── ai_engine/
│   ├── main.py          → Flask server, Gemini integration, system prompt
│   ├── pyproject.toml   → uv-managed dependencies
│   └── .env             → GEMINI_API_KEY (gitignored)
│
├── database/
│   └── schema.sql        → PostgreSQL table definitions (source of truth for DB structure)
│
├── frontend/
│   └── (admin dashboard — in progress, separate team pair)
│
├── go.mod / go.sum
└── .gitignore
```

**Why `repository/` is separate from `database/`:** `database/schema.sql` defines *what the database looks like*. `backend/repository/` defines *how the Go application talks to it*. Different responsibilities, kept apart deliberately.

---

## Core Engineering Principles Applied

**Separation of Concerns** — Go handles HTTP/orchestration, Python handles AI generation, PostgreSQL handles persistence. Each layer does one job.

**Interface-Driven Design** — The `SmsSender` interface means swapping Africa's Talking for another SMS provider (e.g., a future Android SIM gateway) requires zero changes to the handler logic — only a new struct implementing the same interface.

**Instruct + Enforce** — AI behavior (reply length, tone, keyword-triggered elaboration) is never trusted on prompt instruction alone. Every AI-dependent constraint has a code-level enforcement backing it up.

**Environment-Based Configuration** — No credentials are ever hardcoded. Every API key, URL, and connection string lives in `.env` (gitignored) and is loaded via environment variables — identical pattern in both Go (`godotenv`) and Python (`python-dotenv`), and portable to any hosting platform without code changes.

---

## Database Design

**`users`** — tracks who has texted the system
- `phone_number` (unique), `free_messages_used` (lifetime counter), `messages_today` (resets daily), `user_status` (active/suspended/blocked)

**`conversations`** — logs every question + AI reply, linked to a user
- `question`, `ai_reply`, `reply_budget` (planned character limit), `reply_length` (actual length), `was_truncated`, `conversation_status`

**`events`** *(designed, not yet wired into code)* — audit trail for pipeline debugging
**`cache`** *(designed, not yet wired into code)* — future optimization to avoid repeat AI calls for identical questions

---

## Key Technical Lessons From Building This

- **Webhooks require a public endpoint** — ngrok bridges localhost to the internet during development; Africa's Talking cannot reach `localhost` directly.
- **Sandbox and live environments use completely separate credentials** — a sandbox API key against a live URL (or vice versa) always fails with a 401, and this is one of the most common integration bugs.
- **SMS billing happens per 160-character segment**, both incoming and outgoing — this directly shapes the system prompt (reply length constraints) and the business model.
- **LLM APIs are stateless** — no AI provider remembers previous messages automatically; conversation memory must be built by storing and re-supplying history, which is part of why the database layer exists.
- **Free-tier AI APIs have real daily limits** (confirmed via Google AI Studio's rate-limit dashboard) — this shaped the decision to add code-level safety nets (truncation, error handling) rather than trusting the model's output blindly.
- **Go's connection pool (`pgxpool.Pool`)** allows many concurrent database operations to share a small set of real connections, instead of opening a new one per request — critical for handling multiple SMS arriving simultaneously.

---

## Current Status

**✅ Working end-to-end (sandbox):**
- SMS received via Africa's Talking webhook → Go
- Go calls Python AI engine → Gemini generates a reply
- Reply sent back to user via Africa's Talking
- PostgreSQL connection pool established
- User lookup/creation (`FindOrCreate`) working with race-condition-safe upsert

**🚧 In progress:**
- `ConversationRepository.SaveConversation` — finishing the database write for every exchange
- 160-character output truncation (Python-side safety net)
- 503/error handling around the Gemini call

**⏳ Not yet started:**
- `/api/logs` endpoint (Go) for the admin dashboard to poll
- Frontend dashboard connection
- `events` and `cache` tables (designed, deferred post-MVP)

---

## Monetization Direction (Post-MVP, Not Yet Built)

Explored but intentionally deferred for the mentor demo: individual per-message airtime billing has poor unit economics once telecom and Africa's Talking cuts are applied. The more promising direction is a **B2B sponsorship model** — businesses pay a flat fee for branded keyword access (e.g., a pharmacy sponsoring "HEALTH" queries), avoiding the telecom revenue-split problem entirely. This is a business decision for after the MVP is demoed, not a current engineering priority.

---

## Team

Built by a 4-person student team as part of the Talent-Nation curriculum, split across backend (Go + Python + database) and frontend (admin dashboard) responsibilities, with shared learning across the whole stack.
