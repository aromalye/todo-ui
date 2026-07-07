# Todo Console — React Frontend

A React + TypeScript frontend for the [Todo API](../todo-api), built as an
**ops console** rather than a generic todo-app template: tasks render as
rows in a manifest, status is an LED indicator, IDs and timestamps are set
in monospace, and a footer status bar shows the live `X-Request-ID`
correlation header from the backend's own middleware — a small, honest
signal that the two halves of this project are actually talking to each
other.

## Design

| Token | Value |
|---|---|
| Background | `#12151C` (ink) |
| Panel surface | `#1B1F29` |
| Accent (pending / focus) | `#E8A33D` (amber) |
| In progress | `#5B8DEF` |
| Completed | `#5FB49C` |
| Urgent / overdue | `#E1575A` |
| Display type | Space Grotesk |
| Body type | Inter |
| Data / mono | JetBrains Mono |

See `tailwind.config.js` for the full token system.

## Stack

- **React 18 + TypeScript** — function components, hooks, no class components
- **Vite** — dev server + build
- **React Router** — client-side routing
- **Tailwind CSS** — utility-first styling with a custom token system (no default theme)
- **Vitest + React Testing Library** — unit and component tests

No state-management library, no data-fetching library (React Query, SWR,
etc.), and no chart library — deliberately. Hand-rolled hooks
(`useTodos`, `useTags`, `useAnalytics`) and a small CSS bar chart keep the
codebase small enough to read end-to-end, matching the backend's own
"roll it yourself, explain why" philosophy. Swapping in React Query later
would only touch the `hooks/` folder.

## Project layout

```
src/
├── api/                 # typed fetch wrapper + one module per backend resource
│   ├── client.ts         # apiRequest(), ApiError, auth header, correlation ID
│   ├── types.ts           # mirrors app/schemas.py on the backend
│   ├── todos.ts, users.ts, tags.ts, analytics.ts
├── context/
│   └── AuthContext.tsx    # API-key session state, persisted in localStorage
├── hooks/
│   ├── useTodos.ts         # filters + pagination + CRUD, backs the Board page
│   ├── useTags.ts
│   ├── useAnalytics.ts
│   └── useDebounce.ts
├── components/
│   ├── common/            # Button, Input, Select, Modal, Toast, Feedback
│   ├── todos/              # TodoRow, TodoList, FilterBar, TodoFormModal, StatusLed…
│   ├── tags/                # TagManagerModal
│   ├── analytics/          # StatusSummaryChart, TopOwnersTable, PriorityRankingTable, AttentionList
│   ├── auth/                # LoginForm, RegisterForm
│   └── layout/              # AppShell, Sidebar, StatusBar
├── pages/                 # LoginPage, RegisterPage, BoardPage, AnalyticsPage
├── utils/                  # cn(), date formatting/parsing
└── test/                   # vitest specs, mirrors src/ structure
```

This mirrors the backend's own layering (`routers` → `crud_*` → `models`):
here it's `pages` → `hooks` → `api`, with `components` as the presentation
layer that only ever talks to `hooks`, never to `api/*` directly.

## Quickstart

The backend must be running first — see [`../todo-api/README.md`](../todo-api/README.md).

```bash
npm install
cp .env.example .env      # defaults to http://localhost:8000
npm run dev
```

Open http://localhost:5173.

### First run

The backend has no separate login endpoint — auth is a static per-user API
key issued once at registration (see the backend's
`docs/LEARNING_GUIDE.md`). So on first visit:

1. Go to **Create an account**, fill in username/email/password.
2. The API key is shown **once** — the app copies it into `localStorage`
   for you automatically, so you won't need to paste it again on this
   device/browser.
3. On a different device (or after clearing storage), use **Connect** on
   the login screen and paste that same key.

## Scripts

```bash
npm run dev             # start the dev server
npm run build           # type-check + production build to dist/
npm run preview         # serve the production build locally
npm test                # run the vitest suite once
npm run test:watch      # watch mode
npm run test:coverage   # with coverage report
npm run lint            # eslint
```

## Testing

```bash
npm test
```

Tests cover the API client (auth header, query serialization, error
envelope parsing, network failures), utility functions (date math,
overdue detection), hooks (`useDebounce`), and components (`StatusLed`,
`PriorityBadge`, `FilterBar`'s debounced search). No backend or network
access is required — `fetch` is mocked in `src/test/api/client.test.ts`,
and everything else is pure component/hook logic.

## Key design decisions

- **No auto-generated API client.** Types in `api/types.ts` are hand-kept
  in sync with the backend's Pydantic schemas. For a project this size
  that's more readable than adding an OpenAPI codegen step — see the
  comment at the top of that file for the tradeoff.
- **Optimistic-free mutations.** Every create/update/delete calls the API
  and then refetches, rather than guessing the new state locally. Simpler
  to reason about, and correct by construction — the UI never shows
  something the server didn't actually confirm.
- **Soft delete surfaced, not hidden.** Deleted todos can still be shown
  via "Show deleted" in the filter bar (greyed out, with a `deleted` tag) —
  because the backend keeps them, hiding that fact from the UI would be
  misleading.
- **A status bar that isn't decoration.** The `X-Request-ID` shown at the
  bottom of the screen is the same correlation ID the backend's logs use
  for that exact request — if something goes wrong, that ID is what you'd
  search your backend logs for.
