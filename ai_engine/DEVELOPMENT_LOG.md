# AI Engine Development Log

## What we have built

The AI engine is the Python service that connects the Go SMS backend to Gemini:

- A Flask server listens on port `5000` and exposes `POST /generate` for the Go
  backend.
- The endpoint accepts a JSON `message`, checks that the request has the
  expected format, and sends the message to Gemini using the Google GenAI
  client.
- The prompt is designed for SMS: short, direct replies by default and longer
  replies (up to 480 characters) when the user asks for more detail. These are
  prompt instructions; the endpoint does not independently enforce a reply
  length.
- The Gemini API key is read from the environment, with `python-dotenv` loading
  local `.env` settings during development.
- Errors are returned to the caller with useful HTTP status codes: invalid
  requests receive `400`, Gemini API errors receive `503`, and unexpected
  failures receive `500`.

The Go client in `backend/ai_handler/ai_client.go` posts a JSON `message` to
`http://localhost:5000/generate` and reads the `reply` field from the JSON
response. The response contract is `{"status": "...", "reply": "..."}`. The
client currently decodes the reply without checking the HTTP status code, so
service error replies are not distinguished from successful replies by the Go
caller.

## Current integration status

- The Go handler calls the AI service after finding or creating the sender in
  PostgreSQL, then sends the returned reply through Africa's Talking.
- The conversation schema and repository are present, but the handler does not
  yet save questions and replies. The dashboard logs endpoint is also not
  implemented.
- The prompt requests concise default replies and expanded replies of up to
  480 characters when asked. The service does not validate or truncate the
  generated text to enforce an SMS character limit.
- The backend and AI engine run as separate local services. The Go client
  expects the AI engine at `http://localhost:5000/generate`.

## Why we chose uv instead of using pip directly

`pip` is a reliable installer and remains available in a uv-managed
environment. We chose uv to make the development setup faster and easier to
repeat across machines:

- **Faster installs and dependency resolution:** uv is designed to resolve and
  install packages quickly, which helps when setting up the engine or changing
  dependencies.
- **One consistent workflow:** uv can manage the project dependencies, virtual
  environment, and Python commands together, rather than relying on separate
  manual steps around pip.
- **More reproducible installs:** a checked-in `uv.lock` can record the
  resolved dependency graph so teammates install the same package versions,
  reducing “works on my machine” differences.
- **Simpler onboarding and maintenance:** commands such as `uv sync` and
  `uv run python main.py` make the expected setup and run steps explicit.

The goal is not to change how the AI engine behaves or replace Python. It is to
make managing the Python environment more predictable and less time-consuming.

## Current environment setup

The migration to uv is complete. `pyproject.toml` declares the project,
Python `3.14+` requirement, and pinned dependencies; `uv.lock` records the
resolved dependency graph. The old `requirements.txt` has been removed.

From the `ai_engine` directory, install the locked dependencies and run the
service with:

```powershell
uv sync --locked
uv run python main.py
```

Set `GEMINI_API_KEY` in the environment (or in a local `.env` file) before
starting the service. Keep credentials out of commits.

## Production serving

The current `app.run(port=5000, debug=True)` call starts Flask's development
server with debug mode enabled. It is for local development only and must not
be used in production. Gunicorn is declared as a dependency, but production
serving has not yet been implemented or deployed. FastAPI is not used by the
AI engine and is not being added. A production server does not require changing
the `POST /generate` route or the JSON contract used by the Go backend.

Remaining implementation and verification steps:

1. Keep the Gunicorn dependency in `pyproject.toml` and the resolved version in
   `uv.lock`.
2. Ensure production does not start through `app.run` or enable Flask debug
   mode.
3. Start the production service from the `ai_engine` directory with:

   ```powershell
   uv run gunicorn --bind 127.0.0.1:5000 main:app
   ```

   `main:app` refers to the Flask `app` object in `main.py`. Binding to
   `127.0.0.1` keeps the service local to the same machine as the Go backend.
   If deployment later requires access from other machines or containers, the
   bind address and network/firewall configuration must be reviewed explicitly.
4. Verify that the service starts, that valid and invalid `POST /generate`
   requests retain their existing response formats and status codes, and that
   the Go backend can still reach it at `http://localhost:5000/generate`.
5. Keep `GEMINI_API_KEY` in the runtime environment (or a local, uncommitted
   `.env` file). Do not enable Flask debug mode in production.

## Development process

The recent work followed small, reviewable steps: record the move to uv,
declare dependencies in `pyproject.toml`, generate and check in `uv.lock`,
then remove the superseded `requirements.txt`. Earlier engine changes completed
the Go-to-Python request path, refined the SMS-oriented prompt, and added
responses for invalid input and service errors.

For future changes, keep the Python dependency declaration and lockfile in
sync, check the Go/Python JSON contract when changing the endpoint, and verify
the service starts and handles both valid and invalid requests before merging.
Also check that the Go client handles non-success HTTP statuses explicitly,
and verify SMS-length requirements in code rather than relying on prompt
instructions alone.

## Verification checklist

Before every merge, confirm that:

- `uv sync --locked` succeeds from `ai_engine/`.
- `uv run python main.py` starts the local Flask service.
- A valid `POST /generate` request returns the expected JSON `reply` field.
- Invalid input and upstream Gemini failures keep their documented status codes.
- The Go backend can reach the engine and distinguishes successful responses
  from AI service errors.
- Conversation persistence is verified once the handler is wired to the
  conversation repository; it is not implemented in the current request flow.

