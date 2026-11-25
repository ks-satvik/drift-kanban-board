# Drift — Collaborative Kanban

Drift is a portfolio-grade collaborative task board with a tactile, editorial interface. It is designed to demonstrate complex frontend state, optimistic interactions, accessible drag-and-drop, responsive product design, and lightweight real-time collaboration.

## Highlights

- Sortable cards and columns with pointer, touch, and keyboard sensors
- Protected workspace with a polished demo sign-in experience
- Optimistic board mutations with a one-click undo action
- Cross-tab real-time synchronization using `BroadcastChannel`
- Persistent boards and sessions through browser storage
- Card creation, editing, archiving, labels, due dates, priorities, and assignees
- Search and label filtering across the full board
- Team presence, activity feed, invitations, and collaboration feedback
- Keyboard shortcuts: `/` focuses search, `C` creates a card, and `Escape` closes dialogs
- Responsive desktop, tablet, and swipeable mobile board layouts

## Run locally

The repository has pinned project dependencies and its own lockfile.

```bash
pnpm install
pnpm dev
```

Production checks:

```bash
pnpm lint
pnpm build
```

## Demo authentication

Use the pre-filled account, select **Continue as Maya**, or enter any valid-looking email and a password of four or more characters. Authentication is intentionally local for a credential-free portfolio demo; no account or personal data is transmitted.

## Real-time architecture

Every committed board change is written optimistically, persisted to `localStorage`, and sent through a board-specific `BroadcastChannel`. Open Drift in two tabs to see changes and presence feedback propagate immediately. This mirrors the subscription boundary used by services such as Supabase Realtime while keeping the project runnable without private environment variables.

For production, the same `commit` boundary can write to a `boards`/`cards` backend and replace `BroadcastChannel` messages with a database subscription. The UI and optimistic rollback flow do not need to change.

## Stack

React 19, TypeScript, Vite, dnd-kit, Lucide icons, custom CSS, `localStorage`, and `BroadcastChannel`.
