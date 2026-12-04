---
title: "How It Works: Page-Level Help Popups & CMS"
product: "admin"
module: "how-it-works"
route: "/admin/how-it-works"
status: "In Review"
build_status: "Works"
created_date: "2026-12-04"
last_updated: "2026-12-04"
---

| Product | ADMIN |
| :--- | :--- |
| Module | HOW-IT-WORKS |
| Route | `/admin/how-it-works` |
| Status | In Review |
| Build status | Works |
| Created | 2026-12-04 |
| Last updated | 2026-12-04 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | A CMS page in the Admin Console for configuring page-level "How It Works" help popups across Client workspace screens. Each popup defines a target page, modal title, summary description, tutorial video URL, optional thumbnail image, bullet highlights, written guide resource link, active status, and admin scope rules. |
| **Who uses it** | Platform Admin / CMS Editors with access to `/admin/how-it-works`. |
| **Where you start it** | **How It Works** under `CMS` in the Admin sidebar (`/admin/how-it-works`). |
| **Where the result goes** | Saved to `localStorage` (`mantra_admin_how_it_works_v1`) and synced via `mantra-how-it-works-updated`. When a user clicks **How \<Page\> Works** (`HowItWorksButton`) on any matching Client page, `HowItWorksModal` checks `getAdminHowItWorksOverride(title, pathname)` and renders the Admin-configured title, video/thumbnail, summary, bullets, and guide link. |
| **How real is it** | 3 features work, 0 are partly simulated, 0 are not built. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| Client (How It Works) | Page-level `HowItWorksButton` & `HowItWorksModal` | Clicking the header **How \<Page\> Works** button opens `HowItWorksModal`, which reads active Admin overrides (`getAdminHowItWorksOverride`) for that page and displays the configured video, summary, bullets, and guide link. | [View Client How It Works](/client/how-it-works) |

## 1. Module Summary

### The story in one minute

An Admin opens **How It Works** under `CMS` to update the onboarding walkthrough for **Tasks**. They filter the table by Page (`Tasks`) or search by title, open the **Edit** drawer for `"How Tasks Works"`, paste a YouTube or MP4 video URL, add a thumbnail image URL, update the summary and bullet points, set a written guide link (`/guide/tasks`), and optionally restrict visibility by industry or location using **Admin Scope**. Before saving, they click **Preview Popup** from the row menu to inspect the exact 16:9 video modal a clinic user will see. Once saved as Active, any user clicking **How Tasks Works** in the Client workspace immediately sees the updated modal.

### Journey position

```
Admin Sidebar (CMS -> How It Works) ─▶ Create / Edit Popup + Scope ─▶ Saved in howItWorksStore ─▶ Client Page Header ("How X Works") ─▶ HowItWorksModal (with Admin Override)
```

## 2. Feature Requests

### F-1: How It Works Popups Table & Filtering

#### 1. What it does
Displays all configured page-level How It Works popups in the standard `TableComponent` with search, Page dropdown filter (`All` + `HOW_IT_WORKS_PAGES`: Overview, Contacts, Call Logs, Chats, Process, Tasks, Appointments, AI Scribe, Invoices, Payments, Claims, Reports, Web Forms, Knowledge Base), and Status filter (`All`, `Active`, `Inactive`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Popups table | Table | Columns: `Title`, `Page`, `Video URL`, `Resource Link`, `Admin Scope` | ● Works | Seeded with default popups (`Tasks`, `Contacts`, `Appointments`, etc.) |
| F-1.2: Search & filters | Filters | Search by title, page, description, or resource link; filter by Page and Active/Inactive status | ● Works | |
| F-1.3: Row actions | Menu | `Preview Popup`, `Edit`, `Duplicate` (creates inactive copy), `Delete` | ● Works | |

#### 3. Worked example
An Admin filters and previews an existing popup.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin wants to update Tasks help | Filters Page to `Tasks` | **The `"How Tasks Works"` row appears** |
| 2 | Admin wants to verify modal UI | Clicks `Preview Popup` from row actions | **Live `HowItWorksModal` opens with current settings** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Platform Admin | When managing help content, I want to filter and inspect popups by page and status, so that I can quickly find and update a specific guide. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** the `/admin/how-it-works` table, **then** popups are filterable by Page, Status, and search query. |
| F-1-2 | **Given** a popup row, **when** `Duplicate` is clicked, **then** an inactive copy is created. |

### F-2: Add / Edit Popup Drawer & Admin Scoping

#### 1. What it does
Clicking **+ Add Popup** or **Edit** opens `DrawerShell` to configure the modal content and targeting.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Target Page & Title | Inputs | Select target page from `HOW_IT_WORKS_PAGES` and set modal title | ● Works | Required fields validated on save |
| F-2.2: Description & Key Bullets | Inputs | Summary paragraph plus dynamic bullet list (add/remove bullets) | ● Works | |
| F-2.3: Video & Thumbnail URLs | Inputs | Optional tutorial video URL (auto-normalizes YouTube `watch?v=` / `youtu.be/` to embed URL, or plays `.mp4`/`.webm`/`.ogg` directly) and optional thumbnail URL | ● Works | Falls back to placeholder if omitted |
| F-2.4: Resource Link & Active Toggle | Inputs | Written guide route (e.g. `/guide/tasks`) or external `https://` URL for `View Detailed Guide →`, plus Active/Inactive toggle | ● Works | Only Active popups override Client modals |
| F-2.5: Admin Scope | Accordion | `AdminControlAccordion` to scope popup visibility by industry category, industry, or location | ● Works | Defaults to `Global (All)` when empty |

#### 3. Worked example
An Admin creates a scoped popup for Appointments.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin creates a new popup | Clicks `+ Add Popup`, picks `Appointments`, enters title, description, video URL, and bullets | **Fields validate and store cleanly** |
| 2 | Admin restricts to Healthcare | Adds a Healthcare rule in `Admin Scope` and clicks Save | **Popup saves with `Healthcare (1)` scope summary** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Platform Admin | When rolling out new features, I want to attach tutorial videos, bullets, and guide links per page and industry scope, so that clinics see tailored onboarding. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** an Active popup with a YouTube `watch?v=` URL, **then** it saves and overrides the matching Client modal. |
| F-2-2 | **Given** empty Page or Title, **when** Save is clicked, **then** validation prevents saving and shows an error toast. |

### F-3: Client Modal Playback & Live Preview

#### 1. What it does
`HowItWorksModal` renders the 16:9 video/thumbnail area (with full-screen video overlay toggle on play), summary, bullet list, **View Detailed Guide →** link, and **Got it** button. `HowItWorksContext` also manages session/permanent dismissal keys (`howItWorks_dismissedThisSession`, `howItWorks_dontShowAgain`) for auto-open flows.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Admin Override Resolution | Logic | `getAdminHowItWorksOverride(title, pathname)` matches active popups to the current Client page | ● Works | |
| F-3.2: Inline & Full-View Video Player | Media | Clickable 16:9 thumbnail/placeholder opens full-screen video modal with YouTube embed or HTML5 `<video>` | ● Works | |
| F-3.3: Live Preview from Admin | Modal | Admin `Preview Popup` action renders the exact `HowItWorksModal` with current settings | ● Works | |

#### 3. Worked example
An Admin previews the video playback experience.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin opens `Preview Popup` | Clicks the 16:9 video preview box | **Full-screen video overlay opens and plays the video** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Platform Admin | Before publishing a walkthrough, I want to preview the exact modal and video player, so that I know the tenant experience is accurate. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** `Preview Popup` in Admin, **then** `HowItWorksModal` opens with the row's title, description, bullets, video, and guide link. |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Popups table & filtering | F-1.1 – F-1.3 | ● Works | Manage all page-level popups with Page, Status, and search filters. |
| F-2 | Add / Edit drawer & Admin scope | F-2.1 – F-2.5 | ● Works | Configure title, description, bullets, video/thumbnail URLs, guide link, and scope rules. |
| F-3 | Client modal override & preview | F-3.1 – F-3.3 | ● Works | Live preview in Admin and real-time override resolution in Client. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Platform Admin | Find and manage page-level help popups | F-1 |
| 2 | Platform Admin | Author video, bullet, and guide content per page and scope | F-2 |
| 3 | Platform Admin | Preview modal playback before tenants see it | F-3 |

## 4. Roles and access (as built)

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Platform Admin (`SystemAdmin` / CMS role with `howItWorks` permission) | View, create, edit, duplicate, preview, and delete How It Works popups | Nothing |
| Client workspace user | View active popups via `HowItWorksButton` in Client page headers | Editing or deleting Admin CMS popups |

## 5. Metrics and definitions

No standalone analytics metrics are tracked on `/admin/how-it-works`.

## 6. Cross-module journeys this module appears in

Supports onboarding across all Client workspace modules (Tasks, Contacts, Appointments, Chats, Process, AI Scribe, Invoices, Claims, Reports, Web Forms, Knowledge Base) via `HowItWorksModal`.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-90 | Should Admin How It Works popups support uploading video files directly instead of URL-only embeds? | F-2.3 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-04 | Initial PRD authored from `AdminHowItWorks.tsx`, `howItWorksStore.ts`, and `HowItWorksModal.tsx`. |
