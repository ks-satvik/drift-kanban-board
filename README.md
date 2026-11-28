<div align="center">
  <img src="./public/drift-mark.svg" width="72" alt="Drift logo" />
  <h1>Drift</h1>
  <p>A collaborative Kanban board that keeps projects and teams moving.</p>
</div>

Drift is a flexible workspace for organizing tasks across customizable columns. It combines fast drag-and-drop planning with card details, filters, team activity, responsive layouts, and immediate feedback for every board change.

## Features

### Boards and cards

- Reorder cards and complete columns with drag and drop
- Pointer, touch, and keyboard drag controls
- Create, edit, and archive cards
- Add descriptions, labels, due dates, priorities, and assignees
- Create additional workflow columns
- Search cards and filter the board by label

### Collaboration

- Live synchronization between open browser tabs
- Optimistic updates with one-click undo
- Team presence indicators and member avatars
- Board activity feed
- Invitation and share-link interface
- Persistent board data and user sessions

### Productivity

- `/` focuses the card search field
- `C` opens the new-card form
- `Escape` closes active dialogs
- Responsive desktop, tablet, and swipeable mobile layouts
- Clear focus states and keyboard-friendly controls

## Getting started

### Requirements

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) 9 or newer

### Installation

```bash
git clone https://github.com/ks-satvik/drift-kanban-board.git
cd drift-kanban-board
pnpm install
pnpm dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Type-check and create a production build |
| `pnpm lint` | Run ESLint across the project |
| `pnpm preview` | Preview the production build locally |

## Demo sign-in

Select **Continue as Maya** to enter the sample workspace immediately. You can also use the pre-filled credentials or enter any valid email address with a password of at least four characters.

Authentication is local to the browser. No account is created and no credentials are transmitted.

## How synchronization works

Board changes are applied optimistically so the interface responds immediately. Each update is then saved to `localStorage` and broadcast through a board-specific `BroadcastChannel`.

Opening Drift in two tabs demonstrates the synchronization flow: changes made in one tab appear in the other, together with collaboration feedback. A production backend can replace this browser channel with a database subscription while keeping the same update boundary and rollback behavior.

## Built with

- React 19
- TypeScript
- Vite
- dnd-kit
- Lucide React
- Browser `localStorage` and `BroadcastChannel`
- Custom CSS

## Project structure

```text
src/
├── components/
│   ├── AuthScreen.tsx  # Demo sign-in experience
│   └── Workspace.tsx   # Board, cards, drag-and-drop, and collaboration
├── App.tsx             # Authentication boundary
├── data.ts             # Initial board, labels, members, and cards
├── types.ts            # Shared TypeScript models
├── main.tsx            # Application entry point
└── styles.css          # Design system and responsive layouts
```

## Data and privacy

Drift stores the current session and board data in the browser. Nothing is uploaded to an external service.

To restore the original sample board, clear the site's stored data through your browser settings.

## Future improvements

- Supabase-backed accounts and durable team workspaces
- Comments with mentions and notifications
- Multiple independent boards
- File attachments
- List and timeline views
- Fine-grained workspace permissions

## License

This project is available for personal and educational use.
