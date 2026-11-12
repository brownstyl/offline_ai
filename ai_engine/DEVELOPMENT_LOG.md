# AI Engine Development Log

## What we have built

The AI engine is the Python service that connects the Go SMS backend to Gemini:

- A Flask server listens on port `5000` and exposes `POST /generate` for the Go
  backend.
- The endpoint accepts a JSON `message`, checks that the request has the
  expected format, and sends the message to Gemini using the Google GenAI
  client.
- The prompt is designed for SMS: short, direct replies by default and longer
  replies (up to 480 characters) when the user asks for more detail.
- The Gemini API key is read from the environment, with `python-dotenv` loading
  local `.env` settings during development.
- Errors are returned to the caller with useful HTTP status codes: invalid
  requests receive `400`, Gemini API errors receive `503`, and unexpected
  failures receive `500`.

The current dependency list is in `requirements.txt`. This gives the team a
record of the packages and versions the engine needs.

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

## Migration status

This log records the reason for choosing uv. In the current checkout,
`requirements.txt` and the existing local `myenv` are still present; there is
not yet a `pyproject.toml` or `uv.lock`. The uv-based project setup and lockfile
should be added as a separate migration step before treating the engine as
fully migrated.
