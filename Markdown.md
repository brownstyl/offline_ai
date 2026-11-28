# SMS-Query Project Status and Development Guide

## What This Project Is

SMS-Query provides AI-assisted answers over SMS. A user on a smartphone or
feature phone can send a plain text message without using mobile data. The
backend receives the message, passes it to the AI engine, and sends a reply
back by SMS. The backend and AI service still require network access.

The backend is built in **Go**, the AI service in **Python**, and the
administrative frontend in **HTML/CSS/JavaScript**. The dashboard is currently
a static page; live query logs are a planned feature.

---

## Architecture Overview

```
[User's Phone — SMS; no mobile data required]
        │
        ▼
[Africa's Talking Gateway]
        │  sends an HTTP POST (webhook)
        ▼
[Public callback URL — ngrok during development]
        │  forwards to localhost:8080
        ▼
[Go Backend — :8080]
        ├── finds or creates the user in PostgreSQL
        ├── sends the message to the Python AI service — :5000
        │       └── calls Gemini
        └── sends the AI reply through Africa's Talking
        ▼
[Reply delivered back to user's phone]
```

The phone user sends and receives SMS without mobile data. The gateway,
backend, database, and Gemini service still require network access. In
production, ngrok must be replaced with a properly secured public deployment.

### Current implementation status

- The Go `/incoming-sms` handler finds or creates a PostgreSQL user, calls the
  Python `/generate` endpoint, and sends the returned reply by SMS.
- `database/schema.sql` defines conversation and event tables, and
  `ConversationRepository.SaveConversation` exists. The handler does not call
  it yet, so incoming questions and replies are not currently saved as
  conversation records.
- The dashboard is a static page at present. The Go server does not yet expose
  the `/api/logs` endpoint, so it cannot display live conversation logs.
- The AI service calls Gemini; it is not an offline model. SMS avoids requiring
  mobile data from the phone user, but backend services need internet access.

---

## File Structure

```
OFFLINE_AI/
├── backend/
├── ai_engine/
├── frontend/
├── database/
└── go.mod
```

---

## What Each File Does

### `backend/server/main.go`
- Loads `.env` from the process working directory using `godotenv.Load()`
- Reads Africa's Talking settings from the environment and opens a PostgreSQL connection using `DATABASE_URL`
- Creates a user repository using the database connection pool
- Creates an `AfricasTalkingSender` struct with those credentials
- Registers the `/incoming-sms` route using `http.NewServeMux()`
- Uses a **closure** to inject the sender into the handler without changing the handler's signature
- Starts the HTTP server on `:8080`

### `backend/handlers/handler.go`
- `HandleIncomingSms` receives the incoming webhook POST from Africa's Talking
- Guards against non-POST requests with an early return
- Extracts `from` (sender phone number) and `text` (message body) using `r.FormValue()`
- Finds or creates a user, calls the Python AI service, then calls `sender.Send()` to dispatch the reply
- Logs received data to terminal

### `backend/repository/conversations.go`
- Defines `ConversationRepository.SaveConversation` for inserting a question and AI reply into PostgreSQL
- This repository is not yet wired into the incoming SMS handler; conversation persistence remains a follow-up task

### `backend/services/sendsms.go`
- Defines the `SmsSender` interface with one method: `Send(to, message string) error`
- Defines `AfricasTalkingSender` struct holding `username`, `apikey`, and `url`
- `Send` method builds a form-encoded POST body using `url.Values{}`
- Wraps it with `strings.NewReader` so it satisfies `io.Reader` for `http.NewRequest`
- Sets the required headers: `apiKey`, `Accept: application/json`, and `Content-Type: application/x-www-form-urlencoded`
- Sends the request via `http.Client{}`
- Returns descriptive errors for 401 (bad key), 400 (bad request), and other non-2xx statuses

### Local environment files

```
AT_USERNAME=sandbox
AT_APIKEY=your_api_key_here
AT_URL=https://api.sandbox.africastalking.com/version1/messaging
```

The Africa's Talking settings above are shown in `backend/.env.example`.
`backend/.env` must also define `DATABASE_URL`. The AI engine reads
`GEMINI_API_KEY` from `ai_engine/.env`. Local `.env` files are gitignored and
must never be committed. In production, inject these values through the hosting
platform's environment settings instead.

---

## Key Concepts Learned Building This

### Webhooks
Africa's Talking cannot reach `localhost` directly. When a user sends an SMS, AT converts it to an HTTP POST and sends it to a registered callback URL. During development, **ngrok** creates a public tunnel that forwards requests to `localhost:8080`. In production, a real server with a public IP replaces ngrok entirely.

### Why the Interface Exists
`handlers.go` accepts a `SmsSender` interface, not an `AfricasTalkingSender` directly. This means swapping Africa's Talking for a different provider (Android gateway, Twilio, etc.) requires:
- Writing a new struct that implements `Send(to, message string) error`
- Changing one line in `main.go` to pass the new struct

Zero changes to `handlers.go`. The handler doesn't know or care what's underneath — it only knows the behavior it needs.

### Environment Variables vs `.env` Files
`os.Getenv("KEY")` reads from the **shell environment**, not from files. A `.env` file on its own does nothing — `godotenv.Load()` bridges the gap by reading the file and loading each line into the shell environment at startup. In production, the hosting platform (Railway, Heroku, a VPS) injects these values directly into the process environment through a settings dashboard — no `.env` file ever touches the server.

### HTTP Status Codes Matter
Africa's Talking returns HTTP **201 Created** on a successful send, not 200 OK. The response body contains the real status. Our error handling checks for both `200` and `201` as success, and reads the body to surface meaningful error messages instead of silent failures.

### Form Encoding vs JSON
Africa's Talking's SMS API uses `application/x-www-form-urlencoded` POST bodies — the same format HTML forms use — not JSON. `url.Values{}.Encode()` handles encoding correctly, including safely escaping special characters like `+` in phone numbers as `%2B`. Never manually manipulate encoded strings with `strings.ReplaceAll` — it cannot distinguish between a `+` that means "space" and a `+` that is a real character.

---

## How to Run Locally

**Prerequisites:** Go 1.25 or newer, Python 3.14 or newer, `uv`, a reachable
PostgreSQL database, and Africa's Talking and Gemini credentials. ngrok and an
Africa's Talking sandbox account are needed to receive real test SMS messages.

From the repository root, create local environment files from the examples:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item ai_engine\.env.example ai_engine\.env
```

Set the Africa's Talking values in `backend/.env` and add `DATABASE_URL` for
the PostgreSQL instance. Set `GEMINI_API_KEY` in `ai_engine/.env`. Apply
`database/schema.sql` to that database before starting the backend. Keep both
`.env` files local and never commit credentials.

Start the AI service in one terminal:

```powershell
Set-Location ai_engine
uv sync --locked
uv run python main.py
```

Start the Go backend in a second terminal:

```powershell
Set-Location backend
go run ./server
```

For inbound SMS testing, start ngrok in another terminal with `ngrok http
8080`, then configure the Africa's Talking callback to use the generated public
URL followed by `/incoming-sms`.

---

## What's Next

- [x] Connect the Go backend to the Python AI service and Gemini.
- [x] Connect PostgreSQL and find or create a user for each incoming message.
- [ ] Save each question and reply through `ConversationRepository` as part of the SMS request flow.
- [ ] Define and implement `/api/logs`, then connect it to the admin dashboard.
- [ ] Verify the complete inbound SMS, AI response, persistence, and outbound SMS flow.

## Recent Project Notes

- The schema and conversation repository are in place, but conversation writes are not yet part of the request path.
- The Go handler expects the Python service at `http://localhost:5000/generate`; start both services for end-to-end testing.
- The backend requires `DATABASE_URL` in addition to the Africa's Talking settings. Apply the schema manually; startup does not create tables.
- Before merging, verify the SMS request path end to end, including database persistence and delivery failures.

---

> ⚠️ The sandbox and live environments use **separate API keys**. A sandbox key will always fail against the live URL and vice versa. Always confirm which environment your credentials belong to before debugging auth errors.