# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development (full stack)
```bash
npm run dev          # starts frontend (Vite :5173) + server (Express :3001) concurrently
npm run dev:frontend # Vite only
npm run dev:server   # Express API server only (via tsx watch)
```

### Frontend
```bash
npm run build        # tsc + vite build (outputs to dist/)
npm run preview      # serve production build locally
```

### AI Service (Python — separate process)
```bash
cd ai-service
pip install -r requirements.txt
python main.py       # FastAPI on :8001
```

### Server (standalone)
```bash
cd server && npx tsx src/index.ts
```

## Architecture

Three independent services that form the complete stack:

### 1. Frontend — `src/` (React + TypeScript + Vite)
Single-page app with React Router. Entry at `src/main.tsx` → `App.tsx`.

**Routing:**
- `/onboarding` — standalone page (no shell)
- `/*` — wrapped in `AppShell` (sidebar + topbar layout)
  - `/` → MorningBrief (Insight Digest)
  - `/command-center` → unified campaign dashboard
  - `/insights` → InsightsFeed (full insight list)
  - `/audience-intelligence` → AudienceIntelligence
  - `/consumer-intel` → ConsumerIntel
  - `/actions` → ActionLog (history of executed actions)
  - `/integrations` → platform connection management

**State management:** A single React context (`ActionContext` in `src/context/ActionContext.tsx`) manages the action log and resolved insight cards. It persists to `localStorage` using keys `jocket_action_log_v5` and `jocket_brief_state_v5`. All other state is local to components.

**Data:** All campaign and insight data is currently mocked in `src/data/`. Files follow a naming pattern: `mockInsights.ts`, `mockCampaigns.ts`, `mockAudience.ts`, etc.

**Types:** All shared types live in `src/types/index.ts` and mirror the PRD's Section 7 data model — `Insight`, `Campaign`, `Recommendation`, `ActionOutcome`, `AudienceSegment`, etc.

**Styling:** Tailwind CSS v4 via `@tailwindcss/vite`. Design tokens defined as CSS custom properties in `src/index.css` under the `--fw-*` namespace (e.g. `--fw-bg-surface`, `--fw-text-primary`, `--fw-red`, `--fw-amber`). Use these tokens for colors rather than Tailwind palette utilities. Severity tint classes (`severity-red-tint`, etc.) are defined in CSS and used on insight cards.

**Utilities:** `src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge), `formatCurrency()`, `formatPercent()`, `formatROAS()`, `formatNumber()`, `formatTimeAgo()`, `getSeverityColor()`, `getSeverityTintClass()`.

**Component structure:**
- `src/components/layout/` — `AppShell`, `Sidebar`, `TopBar`
- `src/components/ui/` — primitives (`button`, `card`, `badge`, `progress`, `tooltip`, `ScoreBadge`)
- `src/components/insights/` — `InsightCard`, `ActionModal`, `MetricCard`
- `src/components/ai/` — `AIAssistant`
- `src/components/integrations/` — connection workflow modals, settings panel
- `src/components/consumer-intel/Tabs/` — consumer intelligence tab views

### 2. API Gateway — `server/src/index.ts` (Express on :3001)
Single-file Express server with in-memory mock data. Vite proxies `/api` → `:3001`.

**Endpoints:**
- `GET /api/v1/campaigns` / `GET /api/v1/campaigns/:id`
- `GET /api/v1/insights` / `GET /api/v1/insights/:id`
- `POST /api/v1/insights/:id/action` — executes action, records 30-min undo window
- `POST /api/v1/insights/:id/snooze` / `/ignore`
- `GET /api/v1/brief` — morning brief items ranked by index
- `GET /api/v1/actions` / `POST /api/v1/actions/:id/undo`
- `GET /api/v1/health`

State is in-memory only (no database); restarts reset all changes.

### 3. AI/ML Service — `ai-service/main.py` (FastAPI on :8001)
Python stub service with three endpoints:
- `POST /analyze/anomalies` — Z-score anomaly detection on metric time-series
- `POST /analyze/fatigue` — creative fatigue prediction (currently randomized stub)
- `POST /generate/insight` — insight generation stub

The frontend does not yet call this service directly; it's a forward-looking service layer. Run independently from the Node services.

## Key Conventions

- **Insight severity** drives visual treatment everywhere: RED = immediate action + dollar impact shown, AMBER = 24h window, GREEN = scale opportunity, BLUE = new opportunity. Always pass `severity` through to `getSeverityTintClass()` / `getSeverityColor()` rather than hardcoding colors.
- **`useActionContext()`** must be called within `<ActionProvider>`. The provider wraps the app in `main.tsx`.
- **`@/` path alias** resolves to `src/`. Use it for all non-relative imports.
- The `Insight` type's `recommendation` field (type `Recommendation`) contains `actionLabel` and `actionDescription` — these are what get displayed on action buttons and logged in the action history, not the insight headline.
