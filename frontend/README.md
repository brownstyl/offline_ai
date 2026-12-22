# NexusSMS Admin — React frontend

React + Vite rewrite of the NexusSMS/offline_ai admin dashboard. This phase is
frontend-only: authentication, conversations, customers, analytics and the
knowledge base all run on mock data.

## Stack

- React 18 + Vite
- React Router 6
- Recharts for charts
- lucide-react for icons
- Plain CSS design tokens (`src/index.css`) — no UI framework

## Run it

### Windows: one click

Double-click:

```
C:\Users\brownstyl\offline_ai\frontend\start-frontend.cmd
```

It puts Node on `PATH`, installs dependencies the first time, starts Vite and
opens the browser. Keep the console window open; close it (or press `Ctrl+C`)
to stop the server.

To put a shortcut on the desktop: right-click `start-frontend.cmd` →
**Send to** → **Desktop (create shortcut)**.

### Manual

```powershell
Set-Location frontend
$env:Path = "C:\Program Files\nodejs;$env:Path"
npm.cmd install
npm.cmd run dev
```

Open <http://localhost:5173>.

Demo login:

- Email: `admin@nexussms.com`
- Password: `123456`

`npm.cmd run build` produces a production bundle in `dist/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/login` | Mock admin sign-in, with demo credentials |
| `/forgot-password` | Mock password reset flow |
| `/dashboard` | KPIs, message volume, system status, recent conversations |
| `/messages` | Inbox + SMS thread + reply composer |
| `/customers` | Searchable customer table and add-customer modal |
| `/analytics` | 7/30/90-day volume, top questions, delivery health, peak hours, response time |
| `/knowledge` | Knowledge base cards with create/edit/pause/delete |
| `/settings` | Profile, AI engine, SMS gateway and notification settings |

The sidebar collapses into an off-canvas drawer below 1024px, and the messages
view switches between the inbox and a thread below 900px.

## Data layer

Everything is mocked in `src/data/mockData.js` and exposed through
`src/lib/api.js`. Each API method is async and returns cloned data, so a page
can be pointed at the Go backend later by replacing a method body with `fetch`:

```js
async getConversations() {
  const response = await fetch("/api/logs");
  if (!response.ok) throw new Error("Could not load conversations");
  return response.json();
}
```

`vite.config.js` already proxies `/api` to `http://localhost:8080`.

## Auth

`src/auth/AuthContext.jsx` keeps the session in `localStorage` (wrapped in
try/catch for private browsing) and guards the dashboard routes. The demo
credentials are hardcoded because the Go backend does not expose admin auth
endpoints yet.

## Notes

- Charts use the validated light-surface palette in `src/lib/chartTheme.js`;
  every chart has a tooltip, and line/bar charts include a table view.
- The old static HTML/CSS/JS pages are kept in `pages/`, `css/` and `js/` until
  you confirm they can be removed, but they are not part of the React build.
