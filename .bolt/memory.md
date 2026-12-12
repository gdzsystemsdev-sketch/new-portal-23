# Project memory

## Product intent & audience

- "Mini Cookies" Agency Admin Portal + Creator (Model) Portal — internal admin tool plus a creator-facing portal for a talent/creator agency; not public-facing.
- All 9 Admin sections complete: Dashboard, Statistics, Payouts, Schedule, Staff, Onboarding, Competitions, Library, Tasks.
- Model Portal complete: all 9 routes built — onboarding, streaming, off-platform, subscriptions, settings, competitions, credentials, library (`ModelLibrary.tsx`), meetings (`/model/meetings`).
- `/model/credentials` ("Credentials Vault"): 5 Quick Links tiles — Streaming Logins, Off-Platform & Social Logins, Subscription Page Logins, Verification & 2FA Status, Security & Access Notes. Masked passwords with Show/Hide/Copy, status badges, verification status pills + reminder notes, 3-tab notes section.
- `/model/competitions`: reads admin competitions from shared local data layer; persists joined state, reward claims, strategy notes under `minicookies_model_competitions_*`. No fabricated runs/rankings/winners.
- `/model/library` (Creator Resource Library): header + instant search bar + 6 Quick Links tiles (Platform Setup Manuals, Streaming Best Practices, Compliance & Safety Walkthroughs, Operational Checklists, Performance & Funnel Optimization, Saved & Downloaded Tools). 15 pre-loaded agency starter guides; resource cards show format badge (Guide/Checklist/Walkthrough/Manual), read time, summary; full-screen mobile reader with bullets + takeaways; `Download Copy` generates a local `.txt` (zero network); Save/Bookmark toggle persisted. Saved view starts with exact zero-state message.
- `/model/meetings` (Agency Meetings & Check-Ins): dedicated page, `max-w-xl mx-auto`; big pink `+ Schedule a Meeting` opens sheet with Meeting Type pills (Onboarding Walkthrough, Streaming Strategy Call, Off-Platform & PPV Review, Payout / Account Check-In, Urgent Support), Platform pills (Telegram/WhatsApp/Meet-Zoom/Text Chat), date/time pickers, topic note, `Confirm Meeting`. Upcoming / Past-Completed tabs, zero-state start; cards with Reschedule / Mark Completed / Cancel.
- Meetings access wiring: drawer `Meetings` entry opens `/model/meetings` in Model mode (Admin keeps existing panel); Onboarding "Talk to My Manager" routes there too; Meetings slide-over remains available from Model pages.
- Model drawer has a "Viewing as" creator selector pill (Dashboard roster, defaults to Guest empty state). Drawer label for `/model/settings` is `Settings & Preferences`.
- Strictly no fabricated data — user-created records start zero/empty; derived figures from real data only. Coaching/sample copy is pre-populated and editable; user data never faked.

## Brand personality & voice

- Minimalist, modern dark-mode SaaS aesthetic; crisp and understated rather than decorative.
- Wordmark "Mini Cookies." with the trailing period accented in pink.

## Visual design & UX direction

- Palette: pure black (#000000) canvas; elevated cards #0A0A0A / #111111 with thin subtle borders; deep pink (#FF1493) accent for active states, primary actions, highlights, pills, progress bars; white primary text; muted gray (#888888) secondary labels.
- **Model Portal UX standard:** mobile-first, single-column centered layout, generous padding; body 16–18px, headings 22–26px bold; buttons/inputs/cards ≥48–56px tall; no dense tables or tiny text.
- **Quick Links action-tile pattern (off-platform, subscriptions, settings, competitions, credentials, library):** main screen = header + compact 2-column (mobile) / 3-column (desktop) grid of dark tiles with rounded colored icon badges, bold title, 1-line subtitle; each tile opens a dedicated sub-view with prominent `← Back` header. Never put flat uncategorized lists on main screens; strictly group items by platform/category/status inside sub-views.
- Top header: Menu toggle + wordmark left; `Admin`/`Model` role switcher pill + Logout right. Left slide-out drawer shared by both modes with pink active highlight.
- Admin page pattern (Admin only): pink primary + secondary config action → filter bar → KPI row → breakdown/ledger cards → detail drawer/modal.
- Modal pattern: clean dark modal, drag-and-drop multi-CSV + manual entry; per-row delete + CSV export in ledger.
- Platform rosters: Streaming = Stripchat, Chaturbate, MyFreeCams + 2 optional; Off-Platform = WhatsApp, Telegram, Snapchat + 2 optional; Subscription = OnlyFans, Fansly + 2 optional; optional names sync via shared `minicookies_platform_config` key.
- `/model/subscriptions`: 6 tiles — Subscription Vault (per platform → Wall/Teaser, PPV sets, Audio, VIPs/Whales with Photos/Videos/Custom Content/Voice Notes), Scripts & PPV Flows (5–8 step shot lists), Custom Fan Orders (Pending/Completed, 1-tap "Upload Custom" → VIPs/Whales Custom Content), Feed & Promo Ideas, Page Notes & Rules, My Ideas.
- `/model/settings`: 5 tiles — My Profile & Bio, Payout Method & Details, Equipment/Toys & Space, Privacy & Content Boundaries, Notifications & App Preferences; grouped sub-views, big pink save buttons with saved-confirmation feedback.
- Library reader: full-screen dark mobile reader with structured bullets and actionable takeaways; search filters across all categories instantly.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` alias (per `.bolt/prompt`). React Router; `/` → `/dashboard`; role gating via route-based navigation.
- Dashboard (`Dashboard.tsx`) locked; creator roster (Sara, Amy) drives creator selectors. Never modify completed pages — build new features via new files + drawer/router updates.
- **Persistence patterns:** Admin pages + Model Onboarding persist to Supabase (computed figures from DB, never hardcoded). **All Model local-only pages — off-platform, subscriptions, settings, competitions, credentials, library, meetings — are 100% local**: `localStorage` under `minicookies_offplatform_*` / `minicookies_subscriptions_*` / `minicookies_settings_*` / `minicookies_model_competitions_*` / `minicookies_credentials_*` / `minicookies_library_*` / `minicookies_meetings_*` keys, scoped per creator/preview profile; media via `URL.createObjectURL`; zero Supabase calls, network requests, or `.env` references (Supabase wiring deferred to the very end).
- `/model/settings` writes payout method summary in the exact format `ModelStatistics.tsx` reads locally; save buttons gate on required fields.
- Off-Platform Content Folder structure (exact order): L1 platform folders → L2: Morning/Daily/Night Selfies-Photos, Lifestyle Photos, Morning/Daily/Night Selfies-Videos, Lifestyle Videos, Voice Notes, then VIPs and Whales (each L3: Photos, Videos, Custom Content, Voice Notes). Coaching Description bullets + expandable `Detailed Description` per folder.
- Upload metadata rules (shared): standard folders require Description; VIPs/Whales sub-folders require BOTH Fan Name/Username AND Description (Save disabled until filled). Galleries with thumbnails; full-screen lightbox with prev/next + thumbnail strip; inline `<audio controls>` for voice notes; session-only object-URL edge case handled defensively; credentials page warns on localStorage save failure.
- Agency split editable; splits applied at ingest; Payouts derives Net Payout from Statistics. Payout statuses default "Funds Processing". Admin Onboarding "Approve & Activate" adds applicant to Dashboard roster at 100%.
- Subscriptions Vault folder ordering: Wall & Free/Teaser → PPV Sets (Soft/Lingerie, Explicit/Solo, Themed/Roleplay) → Audio → VIPs/Whales. Coaching copy emphasizes multi-step escalation for PPV selling.
- Library starter guides are the only pre-populated content category (agency onboarding/compliance/streaming/optimization manuals); all user-saved bookmarks and meetings start empty.
- Type check and production build pass for library + meetings build; manual tap-through of UI still recommended.

## Open questions & assumptions

- All Model Portal routes are now built; no remaining plac…