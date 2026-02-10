# Web IM (React + TypeScript + Tailwind + Vite)

Instant messaging UI built from scratch with mock data, featuring a 3-column layout (conversations, chat, contact panel), search, unread badges, and message sending.

## Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS
- pnpm (package manager)

## Folder Structure
```
├─ src
│  ├─ components          # UI building blocks (lists, chat window, contact panel, empty states)
│  ├─ data                # Mock data sources
│  ├─ App.tsx             # Page layout and state orchestration
│  ├─ main.tsx            # React entry point
│  └─ index.css           # Tailwind directives and globals
├─ index.html             # Vite HTML entry
├─ tailwind.config.cjs    # Tailwind setup
├─ postcss.config.cjs     # PostCSS pipeline
├─ tsconfig*.json         # TypeScript configs
├─ vite.config.ts         # Vite config
└─ package.json           # pnpm scripts and dependencies
```

## Key Features
- 3-column IM layout (conversations / chat window / contact panel)
- Conversation search with empty-state handling
- Unread badges; selecting a conversation marks it read
- Message sending (Enter to send, Shift+Enter for newline) with live preview/time updates
- Distinct self vs. other message bubbles and presence indicators
- Responsive: columns stack on small screens without breaking layout
- Typed mock data (no backend)

## Installation
1. Install pnpm if needed: `npm install -g pnpm`
2. Install dependencies: `pnpm install`

## Running the App
- Development server: `pnpm dev`
- Production build: `pnpm build`
- Preview build: `pnpm preview`

## Known Limitations
- Mock data only; no persistence or real-time transport
- Presence and stats are illustrative, not dynamic
- Minimal lint config provided; extend as needed for production

## Verification
- Commands: `pnpm install`, `pnpm dev`
- Manual checks: app renders main layout; conversations selectable; search filters list with empty states; selecting marks unread as read; messages send via Enter/button, update previews/time, and append to scrollable list; empty-state messaging shown when no selection or no messages.
- Result: No TypeScript or runtime errors observed in reasoning pass.
