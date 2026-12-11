---
title: "Feature Upgrades & How It Works CMS"
product: "admin"
module: "how-it-works"
route: "/admin/how-it-works"
status: "In Review"
build_status: "Works"
created_date: "2026-12-04"
last_updated: "2026-12-11"
---

| Product | ADMIN |
| :--- | :--- |
| Module | FEATURE-UPGRADES-CMS |
| Route | `/admin/how-it-works` |
| Status | In Review |
| Build status | Works |
| Created | 2026-12-04 |
| Last updated | 2026-12-11 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | The centralized **Feature Upgrades & Educational CMS** in the Admin Console. Admins author multi-section educational and upgrade-nurturing content—with expandable key points and attached Image, Video, or HTML resources—and map each CMS page **1-to-1** to any module, sub-feature, or integration via a nested dropdown tree. |
| **Who uses it** | Platform Admin / Product Marketing / CMS Editors with access to `/admin/how-it-works`. |
| **Where you start it** | **Feature Upgrades** under `CMS` in the Admin sidebar (`/admin/how-it-works`). |
| **Where the result goes** | Saved in the CMS store and synced in real time to the Client workspace. Powers both **"How it works"** educational drawers (for unlocked modules, sub-features, and integration config drawers) and **Upgrade Feature Drawers** (when a user clicks a plan-gated feature). |
| **How real is it** | 4 features work, 0 are partly simulated, 0 are not built. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| **Client (Module Page Headers)** | Module-level **"How it works"** button | Every module page header (e.g., `Overview`, `Contacts`, `Workflow`, `AI Scribe`, `Settings → Organization`) checks whether an **Active** CMS page is mapped to that module. If mapped & active, the **"How it works"** button appears in the header and opens the unified Feature Detail Drawer (`UpgradeFeatureDrawer`) directly—never a legacy popup modal. If unassigned or inactive, the button is hidden. | [View Overview](/client/overview) |
| **Client (Feature & Action Drawers)** | Sub-feature **"How it works"** triggers | Drawers and modals for sub-features (e.g., `Import Clients` CSV/Webhook drawer, `Buy Phone Number` drawer, `Add Phone Number` drawer) display a **"How \<Feature\> Works"** button in their header when an Active CMS page is mapped to that sub-feature. | [View Clients](/client/clients) |
| **Client (Settings → Integrations)** | Integration card & Config Drawer header **"How it works"** | When an integration is unlocked, its **Configure \<Integration\>** drawer header includes **"How \<Integration\> Works"** (if an Active CMS page is mapped to `settings.integrations.<category>.<integration>`), opening the Feature Detail Drawer without duplicate triggers from the card behind it. When gated, clicking the integration card opens the Upgrade Drawer with CMS content + sticky **Upgrade Now** CTA. | [View Integrations](/client/settings/integrations) |
| **Client (Plan-Gated Features)** | Upgrade nurturing inside `UpgradeFeatureDrawer` | When a client clicks any gated feature (e.g., `AI Scribe`, `Import via webhook`, `Cliniko`), `UpgradeFeatureDrawer` renders the dark-navy hero header (`{Category} · {Tier}` pill, title, description), scrollable CMS sections/key points/media, and a sticky **Upgrade Now** footer button linking to Billing. | [View Billing](/client/settings/billing) |
| **Admin (Industry Plans)** | Decoupled 1-to-1 mapping | Plans (`/admin/plans`) no longer contain a `CMS Page` column or unlinked-CMS warnings. All feature-to-CMS mapping is owned exclusively here in CMS via the nested **Target Feature** dropdown, supporting both **Default** and **Gated** features. | [View Admin Plans & Credits](/admin/plans) |

---

## 1. Module Summary

### The story in one minute

An Admin opens **CMS → Feature Upgrades** to create an educational and upgrade guide for **Cliniko** (under `Settings → Integrations → EHR → Cliniko`). They click **+ Add Feature Content**, open the **Target Feature** dropdown at the top of the drawer, expand `Settings → Integrations → EHR`, and select **Cliniko** (any feature already owned by another CMS page shows an `Assigned` pill and is blocked to enforce 1-to-1 mapping). Next, they configure the **Drawer Header & Marketplace Tags** (Header Title, Description, Rating, `Recommended`, `Included in Plan`, `Active`), add two **Sections** with **Key Points**—attaching a walkthrough video URL to one key point and an HTML embed to another—and click **Preview Drawer** to inspect the exact dark-navy hero drawer a user will see. Once saved as Active, unlocked clinics see **"How Cliniko Works"** inside the Cliniko Config Drawer header, while clinics on plans without Cliniko see the full Upgrade Drawer with these sections when they click the Cliniko card.

### Journey position

```
Admin CMS (/admin/how-it-works)
  ├─▶ Target Feature Dropdown (1-to-1 nested Module → Sub-module → Category → Feature)
  ├─▶ Author Sections, Key Points + Media (Image / Video / HTML) OR CSV Bulk Import
  └─▶ Saved & Active ─┬─▶ Client Unlocked Module/Feature/Integration Header ("How it works" → Feature Detail Drawer)
                      └─▶ Client Gated Feature Click (UpgradeFeatureDrawer + Sticky "Upgrade Now" CTA)
```

---

## 2. Feature Requests

### F-1: Feature Upgrades CMS Table & Filtering

#### 1. What it does
Displays all CMS entries in `TableComponent` with search (feature name, target key, heading, summary), **Type** filter (`All`, `Module`, `Feature`, `Integration`), and **Status** filter (`All`, `Active`, `Inactive`, `Unassigned`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: CMS table | Table | Feature Name, Type & Key, Primary Heading, Sections/Points count, Status (`Active` / `Inactive`), Updated date | ● Works | |
| F-1.2: Search & filters | Filters | Search by name/key/copy; filter by Type and Status | ● Works | |
| F-1.3: Row actions | Menu | `Preview Drawer`, `Edit`, `Toggle Active`, `Delete` | ● Works | Deleting frees the mapped feature for another CMS page |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin wants to verify Cliniko CMS UI | Clicks `Preview Drawer` on the Cliniko row | **Live Feature Detail Drawer (`UpgradeFeatureDrawer`) opens with current header, sections, and media** |
| 2 | Admin disables an outdated guide | Toggles Status to `Inactive` | **`"How it works"` button immediately hides on the Client side** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Platform Admin | When maintaining product guides, I want to filter, preview, toggle, and edit all CMS entries from one table, so that help and upgrade content stays accurate. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** `/admin/how-it-works`, **then** entries are filterable by Type, Status, and search query. |
| F-1-2 | **Given** an `Inactive` or unassigned entry, **then** no `"How it works"` button is rendered for that target on the Client side. |

---

### F-2: Nested 1-to-1 Target Feature Dropdown & Drawer Authoring

#### 1. What it does
Clicking **+ Add Feature Content** or **Edit** opens the CMS Editor Drawer structured cleanly top-to-bottom:
1. **Target Feature**: A clean dropdown button displaying the currently selected feature in its header (plus a `Clear` action). Opening the dropdown reveals the nested `Module → Sub-module → Category → Feature` tree (spanning both Default and Gated features, including all Integrations).
   - **1-to-1 Rule**: Features already mapped to another CMS entry show an `Assigned` pill and cannot be selected.
2. **Drawer Header & Marketplace Tags**: Header Title, Header Description, Rating, `Recommended`, `Included in Plan`, `Active` toggle.
3. **Sections & Key Points**: One or more sections (Heading + Description) with expandable Key Points (Title, Description, and optional Image URL/upload, Video URL/upload, or HTML block).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Target Feature Dropdown | Dropdown Tree | Nested 4-level selector (`Module → Sub-module → Category → Feature`); selected feature appears in the dropdown header; closes on pick | ● Works | No search bar or helper subtitle clutter |
| F-2.2: 1-to-1 Assignment Guard | Rule | Features assigned to another CMS page are marked `Assigned` and blocked in both the dropdown and on Save | ● Works | One feature can have one CMS page only |
| F-2.3: Header & Marketplace Tags | Inputs | Header Title, Header Description, Rating, `Recommended`, `Included in Plan`, `Active` | ● Works | |
| F-2.4: Multi-Section & Key Point Editor | Rich Editor | Ordered sections (Heading + Description) and expandable Key Points with Description + Image / Video / HTML block | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin maps a page to `Twilio` | Opens Target Feature dropdown → expands `Settings → Integrations → Telephony` → clicks `Twilio` | **Dropdown closes, header shows `Twilio`, and `featureKey` is set** |
| 2 | Another CMS page already owns `AI Scribe` | Admin opens Target Feature dropdown on a new page | **`AI Scribe` displays `Assigned` pill and is disabled** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Platform Admin | When creating a feature guide, I want to pick the exact module, sub-feature, or integration from a structured dropdown, so that each feature has one dedicated CMS page. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** the Target Feature dropdown, **when** a feature is selected, **then** the dropdown closes and displays the selected feature name in the trigger header. |
| F-2-2 | **Given** a feature already mapped to another CMS entry, **then** it shows `Assigned` and cannot be selected or saved as a duplicate. |
| F-2-3 | **Given** a Key Point, **then** the editor supports adding a Description plus Image (URL/file), Video (URL/file), or HTML block. |

---

### F-3: Page-Level & Section-Level CSV Import

#### 1. What it does
- **Page-Level Import (Side Drawer)**: Allows bulk importing multiple CMS pages—each with multiple sections and key points with resources—via CSV, with **Merge** or **Replace** mode, an **Active status override** (`From file`, `Active`, `Inactive`), and a downloadable **Sample CSV**.
- **Drawer-Level Section Import**: Allows importing multiple sections and key points (with resources) directly into the currently open CMS entry in **Replace** or **Append** mode, with a downloadable **Sample CSV**.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Page-Level Import Drawer | Side Drawer | Bulk CSV import for multiple features, sections, key points, and resource URLs/HTML | ● Works | Same side-drawer pattern as Contact Import |
| F-3.2: Section-Level CSV Import | Drawer Panel | Import sections + key points for the active CMS entry (`Replace` / `Append`) | ● Works | |
| F-3.3: Sample CSV Downloads | Action | One-click download of formatted sample CSVs for both page-level and section-level import | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin wants to seed 10 integration guides at once | Opens `Import CSV` side drawer, downloads Sample CSV, uploads completed CSV in `Merge` mode | **All 10 entries and their nested sections/key points import cleanly** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Platform Admin | When onboarding a new integration suite, I want to bulk-import CMS guides and media links via CSV, so that I do not have to enter them one by one. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** a valid page-level CSV, **when** imported in `Merge` mode, **then** matching entries update and new entries are added with their sections and key points. |

---

### F-4: Client-Side Unified Drawer & "How It Works" Resolution (Cross-Product)

#### 1. What it does
Replaces legacy video popups with one consistent, clinical dark-navy hero drawer (`UpgradeFeatureDrawer`):
- **Unlocked Modules / Features / Integrations**: `"How it works"` buttons appear in module Page Headers, feature drawers (`Import Clients`, `Buy Phone Number`, `Add Phone Number`), and integration Config Drawer headers **only when** an Active CMS entry is mapped to that exact `featureKey`. Clicking opens the Feature Detail Drawer.
- **Gated Features**: Clicking any plan-locked feature opens the same drawer with the target plan tier pill (`{Category} · {Tier}`), CMS educational sections/media, and a sticky **Upgrade Now** footer CTA.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Unified Drawer UI | Drawer | Dark-navy hero header (`#181e25 → #2c3e50`), scrollable CMS sections + expandable Key Points with media/HTML, sticky `Upgrade Now` CTA when gated | ● Works | |
| F-4.2: Conditional "How it works" | Visibility | Shown only when an Active CMS entry is mapped; completely hidden when unassigned or inactive | ● Works | Applies to Module headers, Sub-feature drawers, and Integration Config headers |
| F-4.3: No Legacy Popups | Rule | `HowItWorksModal` video popup is retired; all triggers open the unified side drawer | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | `Overview` has an Active CMS page | User opens Overview | **`How Overview Works` appears in the header and opens the Feature Detail Drawer** |
| 2 | `Twilio` CMS entry is deleted or set Inactive | User opens `Configure Twilio` drawer | **No `How Twilio Works` button appears in the header** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Practice Admin | When I need help with a module, import flow, or integration, I want a consistent side drawer with clear steps and media, so that I am not interrupted by popups. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** an Active CMS page mapped to a module, sub-feature, or integration, **then** `"How it works"` renders in its header/drawer and opens the Feature Detail Drawer. |
| F-4-2 | **Given** no Active CMS page is mapped, **then** `"How it works"` does not render. |

---

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | CMS Table & Filters | F-1.1 – F-1.3 | ● Works | Search, Type/Status filters, Preview, Edit, Toggle Active, and Delete. |
| F-2 | Nested 1-to-1 Target & Rich Editor | F-2.1 – F-2.4 | ● Works | Nested Target Feature dropdown with 1-to-1 guard, Header Tags, Sections & Key Points with Media/HTML. |
| F-3 | Page & Section CSV Import | F-3.1 – F-3.3 | ● Works | Side-drawer bulk CSV import and drawer-level Section CSV import with Sample CSVs. |
| F-4 | Client Unified Drawer & Triggers | F-4.1 – F-4.3 | ● Works | Conditional `"How it works"` triggers and unified `UpgradeFeatureDrawer` across Client modules & integrations. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Platform Admin | When maintaining product guides, I want to filter, preview, toggle, and edit all CMS entries from one table, so that help and upgrade content stays accurate. | F-1 |
| 2 | Platform Admin | When creating a feature guide, I want to pick the exact module, sub-feature, or integration from a structured dropdown, so that each feature has one dedicated CMS page. | F-2 |
| 3 | Platform Admin | When onboarding a new integration suite, I want to bulk-import CMS guides and media links via CSV, so that I do not have to enter them one by one. | F-3 |
| 4 | Practice Admin | When I need help with a module, import flow, or integration, I want a consistent side drawer with clear steps and media, so that I am not interrupted by popups. | F-4 |

## 4. Roles and access

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Platform Admin | Create, edit, import, preview, activate/deactivate, and delete CMS pages; map targets 1-to-1 | Assigning two CMS pages to the same feature |
| Practice Admin | View `"How it works"` Feature Detail Drawers and Upgrade Drawers across Client modules and integrations | Editing CMS content |

## 5. Metrics and definitions

No analytics metrics are shown on this screen.

## 6. Cross-module journeys this module appears in

This module connects Admin Feature Upgrades CMS to Client module Page Headers, Feature Drawers, Settings → Integrations Config Drawers, and Plan-Gated Upgrade Drawers.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-61 | How do Admin-managed telephony numbers relate to Client Integrations? | F-2, F-4 |

## 8. Change log
| Date | Change |
| :--- | :--- |
| 2026-12-11 | Rewrote for the Feature Upgrades CMS: added nested 1-to-1 Target Feature dropdown (enforcing one page per feature), removed search bar & helper subtitle, multi-section Key Points with Image/Video/HTML resources, page/section CSV import drawers, retirement of legacy popups, and detailed cross-product Client & Plans integration. |
| 2026-12-04 | Initial How It Works CMS PRD. |
