# CTPETEAMS — Project Summary and Development Roadmap

**Status: Pre-alpha. Parked. The alpha below is real and working; everything after it is planned. Nothing here is presented as finished or shipped.**

Public site: https://ctpteams.github.io/
Application: https://ctpeteams.vercel.app/
Contact: info@ctp-energy.com

---

## 1. What CTPETEAMS is

CTPETEAMS is general-purpose team and project management, in the shape of ProjectFork, with CTP energetic components as the organizing layer.

- **Any team of 2–3 or more.** It is not built for one company or one kind of work — it is for any team running projects together.
- **Energy-type architectures govern the mission roles.** Collaborators are brought into a project according to what they carry, instead of one person carrying every aspect.
- **Free with ads and patron tiers.** The base is free; patrons support it.
- **AI agents and scheduled social posting are later extensions**, not part of the first builds.
- **Centre-column pyramid order:** verticals, then projects, then the operating system. The vertical is the top of the structure, the project sits inside it, and the operating system runs underneath.
- **38 verticals at Monster scope, including CTPSci.**

CTPETEAMS is the software used throughout CTP corporate, across CTPVerse projects, and for the disclosure movement — but it is a general tool first, not a CTP-only tool.

## 2. Who it is for

Teams running projects — inside CTP and outside it. A small team coordinating a build, a community running a campaign, a company running its work. If a group of people needs a wall, a board, a team view, and a record of energy and milestones, CTPETEAMS is for them.

## 3. Where things stand — honest status

| Item | Status |
| --- | --- |
| Alpha v0.1.0-alpha (Wall, Project Portal, six views) | **Done** — live on Vercel |
| 10-chapter User Manual plus 8-page PDF | **Done** — live Dec 1, 2026 |
| Theme: Midnight black + #5ED0F0 blue; Orbitron for the CTP box and title | **Done** |
| Degree colors as theme variables (--degree-1 green, --degree-2 orange, --degree-3 purple) | **Done** in the app and the site stylesheet |
| Persistence (data survives a reload) | **Planned** — all alpha data is sample, in-memory |
| Login and member access | **Planned** — no login, no back end |
| Real projects, boards, teams, energy data | **Planned** — sample seed only |
| The 38 verticals | **Planned** — not built |
| AI agents, scheduled social posting | **Planned** — later extensions |
| Live-site GitHub push of the degree-variable stylesheet edit | **Owed** — the source edit is local only |

The project is **parked** — set aside to return to later, by decision. The alpha stays live and working while it is parked.

### What works in the alpha

- **Wall:** composer (Project update / Task / Photo chips + audience), filter tabs (All Activity / Project Updates / Team Posts / Energy Flow), feed with three streams, Resonate / Comment / Share on each post.
- **Project Portal:** Sample Project hero at the centre, Wall / Board / Team / Energy / Milestones & Task Lists arranged around it, Fork Project button (forks into My Projects and posts to the wall).
- **Views:** My Wall, Dashboard, Project Board, Team View, Energy View, Project Portal — all switching client-side.
- **Theme decision (settled):** the inside portal tracks the outside portal's theme — one theme everywhere, no second selector. The app carries the same theme list and defaults to match the outside portal. When the Club CTP login lands, the theme lives in the member profile and follows the user.

---

## 4. Architecture — how the front and the back fit together

- **GitHub Pages is the front public face.** The public site at ctpteams.github.io is the front door. People read it and sign in FROM it.
- **Vercel is the back end, not a public site.** The application lives on Vercel. The Vercel URL is not a public destination.
- **Sign-in happens from the public front end.** The sign-in entry point lives on the GitHub Pages site and authenticates against the back end (Supabase Auth, through the Club CTP login).
- **Vercel serves members only.** Every route in the Vercel application checks for a valid member session. An anonymous visitor gets the login screen only — no wall, no board, no project data.
- **Current state: Vercel team SSO is a dev-time lock, not the member gate.** The Vercel deployment is currently locked with Vercel team SSO (team-only). That lock stays on until member auth is built. It is replaced, not removed, by the Club CTP member gate in Phase 2 below. The Vercel URL is never opened to the public unprotected.
- **One login across all sites.** CTPETEAMS uses the Club CTP login. A member joins once at Club CTP and is recognised in CTPETEAMS with the same profile, tier, and theme.
- **Stack:** the application on Vercel + Supabase (Postgres + Auth, row-level security) for persistence, provided through the Club CTP back end.

## 5. Roadmap — phases in order

### Phase 1 — Persistence (Supabase wiring)

**What it requires:** Supabase tables for projects, tasks, teams, posts, milestones, and energy data; row-level security so members only see their own teams' work; the alpha's sample seed replaced by reads and writes against the database.

**Depends on:** the Supabase project from the Club CTP back end.

**Done looks like:** a reload keeps everything. Create a project, add a task, post to the wall — close the tab, come back, and it is all still there.

### Phase 2 — Member gate (Club CTP login)

**What it requires:** real auth through the Club CTP login; the session check on every Vercel route; anonymous visitors get the login screen only; the Vercel team SSO lock is replaced by the member gate; the theme is read from the member profile.

**Depends on:** Phase 1, and the Club CTP auth foundation.

**Done looks like:** only logged-in members get into the application. An anonymous visitor to the Vercel URL sees the login screen and nothing else. A member's theme follows them from their profile.

### Phase 3 — Real data and the verticals

**What it requires:** the 38 verticals built out, including CTPSci; the centre-column pyramid order in the interface (verticals, then projects, then the operating system); project forking against real data; teams with real members.

**Depends on:** Phases 1 and 2.

**Done looks like:** a member can pick a vertical, create a real project in it, fork a project, and add real teammates — and all of it persists.

### Phase 4 — Collaboration depth

**What it requires:** mission roles governed by the energy-type architectures; milestones and task lists on real data; the Energy View showing real energy flow; board, team, and dashboard views running on live data.

**Depends on:** Phase 3.

**Done looks like:** a team can run a whole project end to end inside CTPETEAMS — plan it, assign it, track it, and see its energy — without anything falling back to sample data.

### Phase 5 — Later extensions (AI agents, scheduled social posting)

**What it requires:** AI agents that assist inside projects; scheduled social posting from the wall.

**Depends on:** Phase 4.

**Done looks like:** an agent can be asked to help with a project, and a post can be scheduled to go out on time. Both are extensions to a working system, not substitutes for one.

### Phase 6 — Monetization (free with ads, patron tiers)

**What it requires:** the ad placement for free members; patron tiers with their benefits; the boundary between free and patron kept clean.

**Depends on:** Phases 2–4.

**Done looks like:** the application pays for itself — free members see ads, patrons get the patron tier, and neither side breaks the other.

## 6. What this project does not include

- CTPETEAMS is not finished, and is not presented as finished. It is pre-alpha, parked, and the roadmap above is the order of work when it resumes.
- The alpha's sample data is not real data. Nothing in the alpha is a member's real project.
- AI agents and scheduled social posting are extensions for later phases, not part of the first builds.

## 7. Branding

The corporate mark is the circular CTP Energy logo — the LENS logo: a black disc/lens with C at top, T bottom left, P bottom right, ENERGY across the middle, in an alien-encounters-style font. It conveys the entire science — the C, T and P and the physical energy; the disc below is the atom in the outer electron shell, and also the craft in the field that emanates from the craft itself. The logo is both the craft and CTP Energy itself.

It is the CTP Energy logo, NOT the CTP-EOS logo — CTP-EOS is the triangular logo with the letters. Never present the lens logo as the CTP-EOS logo. CTPETEAMS carries the CTP wordmark in Orbitron for its title; the lens logo is the corporate mark above it, not the CTPETEAMS logo.

File: `~/workspace/ctpverse-dashboard/artwork/ctp-energy-logo.jpg` (640×640).

## 8. Open questions — decisions needed

1. **When does CTPETEAMS unpark** — what comes first when work resumes, and what is the trigger?
2. **The 38 verticals** — is the list final, and which verticals come first in Phase 3?
3. **Patron tier pricing and benefits** — what do patrons get that free members do not?
4. **Energy-type role model** — how are the energy types defined for mission roles, and who sets them?
5. **The owed stylesheet push** — the degree-variable edit to the site stylesheet is local only; when does it go live on the GitHub Pages site?
6. **Calendar dates** — phases are sequenced here, not dated. Dates are set when each phase is ordered, not before.

---

*Written from CTP Energy Software Group.*
