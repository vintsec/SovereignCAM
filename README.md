# SovereignCam (SovereignCAM.com)

**SovereignCam** (`SovereignCAM.com`) is a zero-custody, BYOC (Bring Your Own Cloud) privacy bridge for CCTV cameras routing motion-triggered clips directly to user-owned Google Drive, OneDrive, or AWS S3 with 0 MB server disk persistence.

---

## Implemented Features

- **Sticky Top Navigation Bar & 4 Primary Tabs**: Overview & Architecture, 4-Screen App Prototype, Edge AI & Telemetry, and AI Setup Assistant.
- **Persistent Floating Drawer**: Bottom-right floating "AI Setup" button opening a slide-over assistant drawer from any tab.
- **Interactive Architecture Comparison**: Side-by-side comparison matrix contrasting traditional vendor cloud honeypots with zero-custody routing.
- **Dual Ingestion Paths**: 
  - **Path A**: Stateless Virtual FTP-to-OAuth RAM Relay for legacy DVRs/NVRs (CP Plus, Hikvision, Dahua).
  - **Path B**: Spare-Device Edge Worker for Wi-Fi cameras (Tapo C220, Qubo, Mi).
- **Centered 4-Screen Smartphone Prototype**:
  - **Screen 1**: Cloud Vault Onboarding (Google Drive `drive.file` scope, OneDrive app folder, AWS S3 with automated retention selector).
  - **Screen 2**: Local LAN Camera Discovery with inline hardware caveat warning for Tapo C220 (2-stream limit).
  - **Screen 3**: Copy-Paste DVR FTP / RTSP Setup with one-tap copy buttons and instant feedback.
  - **Screen 4**: Live Zero-Custody Telemetry & Alerts with interactive toggles (DPDP Face Blur, Person-Only Filter, FOV Drift Alert, WhatsApp/Telegram Alerts) and a "Simulate Motion Alert" WhatsApp preview card.
- **Edge AI & Telemetry Dashboard**: Live estimated storage savings (GB/day and %), Daily AI Shift Digest card, camera health & FOV drift simulator, and opt-in BYOK scene captions with Zero-Data-Retention mode.
- **Natural-Language Vault Search**: Querying indexed JSON metadata events without video blob storage.
- **AI Setup Assistant**: Brand and cloud selectors, preset prompt chips, copyable config snippets, and "Jump to Screen 3".

---

## Tech Stack

- **React**: `^19.0.1` (`react`, `react-dom`)
- **TypeScript**: `^7.0.2`
- **Vite**: `^8.3.0` (`@vitejs/plugin-react: ^6.1.1`)
- **Tailwind CSS**: `^4.3.3` (`@tailwindcss/vite: ^4.3.3`)
- **Icons**: `lucide-react` (`^0.546.0`)
- **AI SDK**: `@google/genai` (`^2.4.0`)
- **Server / Runtime**: `express` (`^4.21.2`), `dotenv` (`^17.2.3`)

---

## Architecture & Folder Structure

- **Frontend Entry**: `src/main.tsx` → `src/App.tsx`
- **Components (`src/components/`)**:
  - `OverviewTab.tsx` — Architecture overview, hero banner, KPI strip, and comparison matrix.
  - `PrototypeTab.tsx` — 4-screen smartphone onboarding and telemetry simulator.
  - `EdgeAiTab.tsx` — Privacy controls, storage calculator, shift digest, health simulator, and vault search.
  - `SetupAssistant.tsx` — Guided setup assistant for tab view and slide-over drawer.
  - `CopyButton.tsx` — Clipboard copy utility with safe iframe fallback.
- **Data & Types**: `src/data/sovereignData.ts`
- **Root Config**: `vite.config.ts`, `tsconfig.json`, `index.html`, `metadata.json`, `package.json`

---

## AI & Gateway Setup

- `@google/genai` (`^2.4.0`) with local intelligent matching in the Setup Assistant, structured for expansion with `gemini-2.5-flash`.
- Opt-in BYOK client-side key input and Zero-Data-Retention toggle for optional keyframe captioning.

---

## Configuration & Runtime Environment Variables

- **Runtime Environment Variables (names only)**:
  - `GEMINI_API_KEY`
  - `APP_URL`
- **Non-Secret Config & Metadata**: Configured in `metadata.json`, `index.html`, and `vite.config.ts`.

---

## Available Scripts

- `npm run dev` (`vite --port=3000 --host=0.0.0.0`)
- `npm run build` (`vite build`)
- `npm run preview` (`vite preview`)
- `npm run clean` (`rm -rf dist server.js`)
- `npm run lint` (`tsc --noEmit`)
