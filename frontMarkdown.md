
# NexusSMS Frontend Blueprint (MVP)

> Purpose: Build the Admin Dashboard in a separate working folder outside the main `offline_ai` project. Learn and build in parallel with the backend team.

## Goal

Build a production-minded Admin Dashboard that controls and monitors the SMS AI platform.

**Tech Stack**

- HTML5
- CSS3
- JavaScript (Vanilla)
- Fetch API
- Chart.js (later)

---

# Team Workflow

| Team | Responsibility |
|------|---------------|
| Backend Team | Go, Python AI, PostgreSQL |
| Frontend Team | Dashboard UI and API integration |
| Later | Merge into one repository |

## Separate Working Folder

```text
nexus_dashboard/
├── pages/
├── css/
├── js/
├── assets/
└── README.md
```

Do not build inside `offline_ai` yet.

---

# Folder Structure

```text
nexus_dashboard/
├── pages/
│   ├── login.html
│   ├── dashboard.html
│   ├── messages.html
│   ├── users.html
│   ├── knowledge.html
│   ├── analytics.html
│   └── settings.html
├── css/
│   ├── global.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
├── js/
│   ├── api.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── messages.js
│   ├── users.js
│   ├── knowledge.js
│   └── analytics.js
└── assets/
    ├── icons/
    └── logo/
```

Split CSS responsibilities:
- global.css → colors/fonts
- layout.css → sidebar/navbar
- components.css → cards/buttons/tables
- pages.css → page-specific styles

---

# Product Pipeline

Admin Login

↓

Dashboard Home

↓

Live Messages • Users • Knowledge Base • Analytics

↓

Settings

The frontend only talks to the Go backend.

---

# API Contract

| Endpoint | Purpose |
|----------|----------|
| POST `/admin/login` | Login |
| GET `/admin/stats` | Dashboard cards |
| GET `/conversations` | Conversation list |
| GET `/conversation/:id` | Full chat |
| GET `/users` | User list |
| GET `/knowledge` | Knowledge entries |
| POST `/knowledge` | Add knowledge |
| GET `/analytics` | Charts |

Use mock JSON until the backend is ready.

---

# Build Order (Parallel Learning + Implementation)

## Days 1–2

### Login Page

Build:
- Logo
- Email
- Password
- Login button
- Validation

Learn:
- Forms
- Fetch API
- Local storage (temporary)

---

## Days 3–4

### Dashboard Layout

Build:
- Sidebar
- Top navigation
- Responsive layout

Sidebar items:
- Dashboard
- Live Messages
- Users
- Knowledge Base
- Analytics
- Settings

Learn:
- Flexbox
- Grid
- Responsive design

---

## Days 5–6

### Dashboard Home

Build four statistic cards:
- Messages Today
- Active Users
- SMS Sent
- Estimated Cost

Use mock data like:

```json
{
  "messages_today":431,
  "active_users":72,
  "sms_sent":450,
  "estimated_cost":2250
}
```

Learn:
- DOM rendering
- JSON
- Reusable cards

---

## Days 7–8

### Live Messages

Two-panel layout.

Left:
- Phone number
- Time
- Preview

Right:
- Full conversation
- AI reply
- Timestamp

Learn:
- Dynamic lists
- Detail panels

---

## Days 9–10

### Users

Build:
- User table
- User profile page

Show:
- Phone number
- Total messages
- Last seen
- Estimated cost

Learn:
- Tables
- Detail pages

---

## Days 11–12

### Knowledge Base

Build:
- Add
- Edit
- Delete
- Search

This page will later control AI knowledge without editing Python.

---

## Days 13–14

### Analytics + Settings

Analytics:
- Chart.js placeholders
- Messages per hour
- Top questions
- Cost trend

Settings:
- SMS Provider
- AI Status
- Admin Accounts
- API Health

Finish:
- Responsive fixes
- Component cleanup
- `api.js`

---

# Reusable Component Library

Create once, reuse everywhere.

Buttons:
- Primary
- Secondary
- Danger

Cards:
- Statistic
- Conversation
- User

Tables:
- One reusable table component.

Modals:
- Add
- Edit
- Delete

---

# Backend Integration Rule

Never connect directly to Africa's Talking or Gemini.

Pipeline:

Frontend

↓

Go Backend

↓

Python AI

↓

Gemini

---

# Definition of Done

Before merging into the main repository:

- [ ] Login page
- [ ] Dashboard layout
- [ ] Sidebar
- [ ] Top navigation
- [ ] Statistic cards
- [ ] Live Messages page
- [ ] Users page
- [ ] User profile
- [ ] Knowledge Base UI
- [ ] Analytics page
- [ ] Settings page
- [ ] Responsive design
- [ ] Reusable buttons
- [ ] Reusable cards
- [ ] Reusable tables
- [ ] Modal system
- [ ] `api.js` ready for backend integration

---

# Development Rules

1. Keep business logic out of the frontend.
2. Build reusable components before duplicating UI.
3. Use mock data until backend endpoints exist.
4. Keep features isolated for clean merging.
5. Build like a student team that understands production workflows—not just how to make pages.

## Success Target

By the time the Go, Python, and PostgreSQL backend is finished, the dashboard should already be complete and waiting. The final merge should mostly involve connecting APIs instead of rebuilding the UI.