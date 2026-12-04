---
title: "How It Works: In-App Help Modal & Written Guides"
product: "client"
module: "how-it-works"
route: "/guide/*"
status: "In Review"
build_status: "Works"
created_date: "2026-12-04"
last_updated: "2026-12-04"
---

| Product | CLIENT |
| :--- | :--- |
| Module | HOW-IT-WORKS |
| Route | `/guide/:slug` (modal accessible from any workspace page header) |
| Status | In Review |
| Build status | Works |
| Created | 2026-12-04 |
| Last updated | 2026-12-04 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | Page-level contextual help across the Client workspace. Every major page header includes a **How \<Page\> Works** button (`HowItWorksButton`) that opens `HowItWorksModal` with a 16:9 video walkthrough, plain-language summary, key action bullets, and a **View Detailed Guide →** link into the full `/guide/:slug` documentation reader. |
| **Who uses it** | All Client workspace users (providers, coordinators, front-desk staff, practice admins). |
| **Where you start it** | Click **How \<Page\> Works** in the top-right `PageHeader` actions on Overview, Contact, Call Logs, Chats, Process, Tasks, Appointments, AI Scribe, Invoices, Payments, Claims, Reports, Web Forms, or Knowledge Base. |
| **Where the result goes** | Reads active Admin CMS overrides from `howItWorksStore` (`getAdminHowItWorksOverride`) when available, or falls back to each page's built-in summary, bullets, and `guideUrl`. Dismissal preferences (`howItWorks_dismissedThisSession`, `howItWorks_dontShowAgain`) are stored in `sessionStorage` and `localStorage` via `HowItWorksContext`. |
| **How real is it** | 2 features work, 0 are partly simulated, 0 are not built. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| Admin (How It Works) | Page-level popup overrides | Any active popup configured in `/admin/how-it-works` overrides the Client modal's title, summary, bullets, video/thumbnail, and guide link for that page. | [View Admin How It Works](/admin/how-it-works) |

## 1. Module Summary

### The story in one minute

A clinic coordinator opens **Tasks** for the first time and clicks **How Tasks Works** in the page header. `HowItWorksModal` checks `getAdminHowItWorksOverride("How Tasks Works", "/tasks")`: if the Platform Admin has published an active override in `/admin/how-it-works`, the modal shows that custom video, thumbnail, summary, bullets, and guide link; otherwise it shows the page's default walkthrough. Clicking the 16:9 video area expands a full-screen video overlay (supporting YouTube embeds and `.mp4`/`.webm`/`.ogg` videos). Clicking **View Detailed Guide →** navigates to `/guide/tasks` (`GuidePageRoute`), where the user can browse searchable feature breakdowns and step-by-step workflows across every workspace module.

### Journey position

```
Client Page Header ("How <Page> Works") ─▶ HowItWorksModal (Admin override or default) ─▶ Inline / Full-View Video OR "View Detailed Guide →" (/guide/:slug)
```

## 2. Feature Requests

### F-1: Page-Level How It Works Trigger & Modal

#### 1. What it does
`HowItWorksButton` in `PageHeader` opens `HowItWorksModal` for the current screen, displaying a 16:9 media area, summary text, bullet list, **View Detailed Guide →** action, and **Got it** button.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Header trigger button | Button | `HowItWorksButton` rendered in `PageHeader` actions across Client modules | ● Works | |
| F-1.2: Admin override lookup | Logic | `getAdminHowItWorksOverride(title, pathname)` applies active Admin CMS content when configured | ● Works | Falls back to page props if no active override matches |
| F-1.3: Video player & full-view overlay | Media | Supports YouTube (`watch?v=` / `youtu.be/`) embeds and direct `.mp4`/`.webm`/`.ogg` video playback with full-screen modal expansion | ● Works | Shows placeholder state if no `videoUrl` is set |
| F-1.4: Dismissal preferences | Context | `HowItWorksContext` tracks `seeLater` (`sessionStorage`) and `dontShowAgain` (`localStorage`) for auto-open flows | ● Works | |

#### 3. Worked example
A user opens contextual help on Tasks.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | User needs help on `/tasks` | Clicks **How Tasks Works** in the header | **`HowItWorksModal` opens with Admin override or default content** |
| 2 | User wants to watch the video | Clicks the 16:9 video area | **Full-screen video overlay opens and plays** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Practice Manager | When learning a workspace screen, I want an instant video and bullet summary from the header, so that I can understand the workflow without leaving my task. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** any page with `HowItWorksButton`, **when** clicked, **then** `HowItWorksModal` opens with Admin override or fallback props. |
| F-1-2 | **Given** `dontShowAgain` is triggered, **then** `triggerAutoOpen` does not re-open the modal. |

### F-2: Detailed Written Guides (`/guide/:slug`)

#### 1. What it does
Clicking **View Detailed Guide →** inside `HowItWorksModal` routes to `GuidePageRoute` (`/guide/:slug`), which provides a searchable multi-module documentation portal with grouped navigation, feature explanations (`What it does`, `Why it helps`, `How to use`), and step-by-step workflows.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Guide navigation & search | Navigation | Sidebar index + search across all `GUIDE_DATA` modules and features | ● Works | |
| F-2.2: Feature & workflow sections | Content | Structured feature cards and numbered workflow steps per module | ● Works | |
| F-2.3: Back to source page | Navigation | Preserves `location.state.from` so users can return to the page they came from | ● Works | |

#### 3. Worked example
A user reads the detailed written guide.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | User clicks **View Detailed Guide →** | Navigates to `/guide/tasks` | **Full written guide opens with features and step-by-step workflows** |
| 2 | User finishes reading | Clicks Back | **Returns to the originating workspace page** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Practice Manager | When I need step-by-step instructions, I want a searchable written guide per module, so that I can follow each workflow accurately. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** `/guide/:slug`, **then** matching `GUIDE_DATA` features and workflows are rendered with search and sidebar navigation. |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Header trigger & modal | F-1.1 – F-1.4 | ● Works | Page-level How It Works modal with Admin overrides and video playback. |
| F-2 | Detailed written guides | F-2.1 – F-2.3 | ● Works | Searchable `/guide/:slug` documentation portal with workflows. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Practice Manager | Watch a quick walkthrough from any page header | F-1 |
| 2 | Practice Manager | Read detailed feature & workflow documentation | F-2 |

## 4. Roles and access (as built)

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Signed-in Client user | Open `HowItWorksModal` and browse `/guide/:slug` | Editing Admin CMS popup overrides |

## 5. Metrics and definitions

No analytics metrics are emitted by `HowItWorksModal` or `GuidePageRoute`.

## 6. Cross-module journeys this module appears in

Available across all primary Client workspace pages via `PageHeader`.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-91 | Should `HowItWorksModal` auto-open on a user's very first visit to each module? | F-1.4 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-04 | Initial Client PRD authored from `HowItWorksModal.tsx`, `HowItWorksContext.tsx`, and `GuidePageRoute.tsx`. |
