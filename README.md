# AtlasPass — Visitor-Powered AI Travel Concierge

A complete React 19 + TypeScript + Vite showcase built with **TensorPass AI Connect** (`@tensorpass/aiconnect` and `@tensorpass/aiconnect-react`).

Visitors search curated boutique stays, estimate trip budgets, and create or cancel reservations using **their own AI account** (ChatGPT, Claude, Gemini, Grok, or OpenRouter) — with zero provider API keys stored on the site.

## What It Demonstrates

- **All 5 AI Connect Interface Modules** — live switcher for `AiChatPanel`, `AiChatPopup`, `AiChatInline`, `AiChatPage`, and `AiSearch`.
- **Dual Tool Transport** — switch seamlessly between:
  - **Browser `ToolSource`**: in-memory catalog & reservations synced live with the React UI (works on static hosts).
  - **Stateless Streamable HTTP MCP Server (`/api/mcp`)**: real `@modelcontextprotocol/sdk` server mounted in Vite dev/preview middleware and as a standalone Node server (`npm run mcp`), complete with discovery card at `/.well-known/mcp/server-card.json` and `<link rel="mcp-server">`.
- **Custom Tool Result Cards (`renderToolResults`)** — renders stay cards under AI answers in the exact order the answer mentions them, with one-click reservation prompts wired through `AiModuleHandle` (`ref.current?.ask(...)`).
- **Tool Approval Gates (`approval` & `approvalDetails`)** — `reserve_stay` (write) and `cancel_reservation` (destructive) always prompt the visitor with a visual preview card (stay, dates, nights, guests, total USD) across `ask`, `auto`, and `trust` modes.
- **Attachments Toggle** — turn file/image attachments on or off via `attachments: {}`.
- **Multi-Locale & RTL** — full English (`en`), French (`fr`), and Arabic (`ar` with automatic `dir="rtl"`) UI copy, system prompts, suggestions, and `toolLabels` wired to `<AiConnectProvider locale={...}>`.
- **Light & Dark Theme Tokens** — overrides `--aic-*` CSS custom properties cleanly for both themes.
- **Multi-Page Sign-In Callback (`callback.html`)** — bundled in Rollup `input` alongside `index.html`, calling `finishSignIn()` from `@tensorpass/aiconnect` so web sign-in redirects complete cleanly in production builds.

## Project Structure

```text
atlaspass-aiconnect/
├── index.html                    # Main page with MCP discovery <link>
├── callback.html                 # OAuth / web sign-in callback page
├── vite.config.ts                # Multi-page build + /api/mcp middleware
├── server/
│   ├── mcpHandlers.mjs           # Stateless Streamable HTTP MCP handlers
│   └── mcp.mjs                   # Standalone MCP HTTP server (port 7200)
└── src/
    ├── App.tsx                   # Module switcher, live state, controls
    ├── callback.ts               # finishSignIn() entrypoint
    ├── components/StayCards.tsx  # renderToolResults & approvalDetails
    ├── data/
    │   ├── stays.mjs             # Shared catalog, validation & tool schemas
    │   ├── stays.d.ts            # TypeScript declarations for stays.mjs
    │   └── catalog.test.mjs      # Unit tests (node:test)
    ├── i18n/copy.ts              # EN / FR / AR (RTL) copy & prompts
    ├── styles/app.css            # Responsive UI + --aic-* token overrides
    └── tools/browserToolSource.ts# Live React-synced ToolSource
```

## Tools Exposed

| Tool | Read-Only | Destructive | Purpose |
| --- | :---: | :---: | --- |
| `search_stays` | Yes | No | Filter stays by query, region, vibe, max nightly USD, and guests |
| `get_stay_details` | Yes | No | Retrieve highlights, rating, capacity, and cancellation policy |
| `estimate_trip_budget` | Yes | No | Calculate lodging, cleaning fee, taxes, flights, and per-guest share |
| `reserve_stay` | No | No | Create a reservation (always asks visitor approval) |
| `cancel_reservation` | No | Yes | Cancel a reservation by confirmation ID (always asks approval) |

## Quickstart

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. To enable free answers and **Sign in with TensorPass**, set `VITE_TENSORPASS_SITE_KEY=tpk_...` in `.env.local` (generated with `npx @tensorpass/aiconnect site-key <domain>`) or paste it into the collapsible **SDK & MCP Settings** panel.

## Other Commands

```bash
npm test          # Run catalog, budget, and reservation validation unit tests
npm run typecheck # Run TypeScript strict typecheck
npm run build     # Build both index.html and callback.html into dist/
npm run preview   # Preview production build with /api/mcp middleware
npm run mcp       # Run standalone MCP HTTP server on http://localhost:7200/api/mcp
```

## License

MIT
