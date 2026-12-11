---
title: "How It Works: Feature Detail Drawer & Educational Guides"
product: "client"
module: "how-it-works"
route: "/guide/*"
status: "In Review"
build_status: "Works"
created_date: "2026-12-04"
last_updated: "2026-12-11"
---

| Product | CLIENT |
| :--- | :--- |
| Module | HOW-IT-WORKS |
| Route | Side drawer accessible from module headers, sub-feature drawers, and integration config drawers (`/guide/:slug` for written guides) |
| Status | In Review |
| Build status | Works |
| Created | 2026-12-04 |
| Last updated | 2026-12-11 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | Contextual feature education and upgrade guidance rendered inside a unified **Feature Detail Drawer** (`UpgradeFeatureDrawer`, never a popup modal). For unlocked modules, sub-features, and integrations, clicking **How \<Name\> Works** opens the drawer in informational mode (white header with title, star rating, description, `Recommended` / `Included in your plan` tags, and scrollable CMS sections with key points and media). For plan-gated features, clicking the locked feature opens the same drawer in upgrade mode (dark-navy hero header, plan tier pill, CMS sections, and sticky **Upgrade now** footer CTA). |
| **Who uses it** | All Client workspace users (providers, coordinators, front-desk staff, practice admins). |
| **Where you start it** | Module `PageHeader` (**How \<Module\> Works**), sub-feature drawers (`Import Clients`, `Add Phone Number`, `Buy Phone Number`), and unlocked `Configure <Integration>` drawer headers (**How \<Integration\> Works**). The button only appears when an **Active** CMS entry is mapped to that exact feature key in Admin CMS. |
| **Where the result goes** | Reads Active CMS content from `featureUpgradeCmsStore` by `featureKey` / `moduleId`. If no Active CMS entry is mapped, the **How it works** button is hidden. Clicking **Upgrade now** in gated mode routes to Client **Settings → Billing**. |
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
| **Admin (Feature Upgrades CMS)** | 1-to-1 CMS content & activation | Admin CMS (`/admin/how-it-works`) authors the header title, description, star rating, tags (`Recommended`, `Included in Plan`), sections, and key points (with Image, Video, or HTML resources). Only **Active** mapped entries show the **How it works** trigger on the Client side. | [View Admin Feature Upgrades CMS](/admin/how-it-works) |
| **Admin (Industry Plans)** | Plan gating & Upgrade Drawer trigger | When a module, sub-feature, or integration is gated (`Show: No`) on the org's active plan, clicking it opens the same drawer in Upgrade mode (`showUpgradeBanner = true`) with the lowest unlocking tier pill and sticky **Upgrade now** button. | [View Admin Plans & Credits](/admin/plans) |
| **Client (Settings → Integrations)** | Integration Config Drawer header trigger | Unlocked integration Config Drawers (and `Add Number` / `Buy Number` drawers) show **How \<Integration\> Works** in the header when an Active CMS entry is mapped to that integration, opening the Feature Detail Drawer without duplicate card-click triggers. | [View Integrations](/client/settings/integrations) |

## 1. Module Summary

### The story in one minute

A clinic coordinator opens **Contacts** or **Configure Twilio** and clicks **How Contacts Works** (or **How Twilio Works**) in the header. Instead of an old popup modal, a clean **Feature Detail Drawer** slides in from the right (`max-w-[540px]`). The white header shows the feature title, a 5-star rating badge (e.g. `4.8`), a concise description, and optional `Recommended` / `Included in your plan` pills. Below, white cards display each CMS **Section** (heading, description) and its **Key Points** (check icon, title, explanation, and embedded Image, Video player, or HTML block). If the coordinator instead clicks a **plan-gated** feature like `Cliniko` or `Import via webhook`, the same drawer opens in **Upgrade mode** with a dark-navy hero header (`EHR · Starter` pill, `"Upgrade your plan to use Cliniko"`, description, `"Upgrade now"` button), the CMS benefit sections, and a sticky **Upgrade now** footer CTA.

### Journey position

```
Unlocked Module Header / Sub-feature Drawer / Integration Config Header ("How <Name> Works" when Active CMS exists)
  └─▶ Feature Detail Drawer (White header + Star Rating + Tags + CMS Sections & Key Points)

Plan-Gated Module / Action / Integration Click
  └─▶ Upgrade Feature Drawer (Dark-navy Hero + Tier Pill + CMS Sections & Key Points + Sticky "Upgrade now" -> Billing)
```

## 2. Feature Requests

### F-1: Conditional "How It Works" Triggers (No Popup Modals)

#### 1. What it does
Renders **How \<Name\> Works** triggers in module `PageHeader`s, sub-feature drawers (`Import Clients`, `Add Phone Number`, `Buy Phone Number`), and unlocked `Configure <Integration>` drawer headers **only** when an Active CMS entry is mapped to that target. Legacy `HowItWorksModal` popups are retired; every trigger opens the side drawer directly.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Module header trigger | Button | `How <Module> Works` rendered in `PageHeader` actions when an Active CMS page is mapped to that module | ● Works | Hidden when unassigned or inactive |
| F-1.2: Sub-feature drawer triggers | Button | Rendered inside sub-feature drawers (`Import Clients`, `Add Phone Number`, `Buy Phone Number`) when mapped | ● Works | |
| F-1.3: Integration config header trigger | Button | `How <Integration> Works` rendered in `Configure <Integration>` drawer header when mapped | ● Works | Fires cleanly without duplicate card-click triggers |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | `Overview` has an Active CMS page | User opens Overview | **`How Overview Works` appears in the header and opens the Feature Detail Drawer** |
| 2 | Admin deletes or deactivates the `Twilio` CMS entry | User opens `Configure Twilio` | **No `How Twilio Works` button appears in the drawer header** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Practice Manager | When learning a module, import flow, or integration, I want to open a clean side drawer from the header, so that I can read steps and watch media without leaving my workspace. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** an Active CMS page mapped to a module, sub-feature, or integration, **when** **How \<Name\> Works** is clicked, **then** the Feature Detail Drawer opens (never a popup modal). |
| F-1-2 | **Given** no Active CMS page is mapped, **then** the **How \<Name\> Works** button does not render. |

---

### F-2: Feature Detail Drawer (Informational & Upgrade Modes)

#### 1. What it does
`UpgradeFeatureDrawer` renders CMS-authored content in a consistent `540px` right-side drawer (`DrawerShell`):
- **Informational mode** (`showUpgradeBanner = false`): White header with `headerTitle`, 5-star `rating`, `headerDescription`, and `Recommended` / `Included in your plan` pills; no upgrade footer.
- **Upgrade mode** (`showUpgradeBanner = true`): Dark-navy gradient hero header (`{Category} · {Tier}` pill, `"Upgrade your plan to use {Feature}"`, availability copy, `"Upgrade now"` button) and a sticky **Upgrade now** footer CTA.
- **Body (both modes)**: Scrollable cards per CMS Section showing heading, description, and Key Points with check icons, descriptions, and optional Image, Video (YouTube embed / HTML5 video), File download, or HTML block.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Informational drawer header | Header | White header with title, 5-star rating, description, and `Recommended` / `Included in your plan` pills | ● Works | Used for `"How it works"` triggers |
| F-2.2: Upgrade drawer header & sticky footer | Header/Footer | Dark-navy hero header with tier pill + sticky **Upgrade now** footer routing to Billing | ● Works | Used for plan-gated features |
| F-2.3: Multi-section & Key Point media rendering | Body | Renders CMS sections and key points with Image, Video embed/player, File link, or HTML block | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | User clicks **How Contacts Works** | Opens Feature Detail Drawer | **White header with rating & tags, plus CMS sections and media key points** |
| 2 | User clicks gated **AI Scribe** | Opens Upgrade Feature Drawer | **Dark-navy hero header, CMS sections, and sticky `Upgrade now` button** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Practice Admin | When exploring an enabled or locked feature, I want clear benefits, media, and upgrade paths in one consistent drawer, so that I can adopt or unlock capabilities quickly. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** `"How it works"` is clicked, **then** `UpgradeFeatureDrawer` renders in informational mode with no upgrade footer. |
| F-2-2 | **Given** a gated feature is clicked, **then** `UpgradeFeatureDrawer` renders in upgrade mode with sticky **Upgrade now** CTA. |

---

### F-3: Detailed Written Guides (`/guide/:slug`)

#### 1. What it does
Provides a searchable multi-module documentation portal at `/guide/:slug` (`GuidePageRoute`) with grouped sidebar navigation, feature breakdowns, and numbered workflows.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Guide navigation & search | Navigation | Sidebar index + search across all `GUIDE_DATA` modules and features | ● Works | |
| F-3.2: Feature & workflow sections | Content | Structured feature cards and numbered workflow steps per module | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | User opens `/guide/tasks` | Searches for a task workflow | **Matching workflow steps display cleanly** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Practice Manager | When I need step-by-step instructions, I want a searchable written guide per module, so that I can follow each workflow accurately. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** `/guide/:slug`, **then** matching `GUIDE_DATA` features and workflows render with search and sidebar navigation. |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Conditional "How it works" triggers | F-1.1 – F-1.3 | ● Works | Active-CMS-gated header & drawer triggers opening the side drawer (no popups). |
| F-2 | Feature Detail Drawer | F-2.1 – F-2.3 | ● Works | Informational and Upgrade drawer modes with CMS sections, key points, and media. |
| F-3 | Detailed written guides | F-3.1 – F-3.2 | ● Works | Searchable `/guide/:slug` documentation portal. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Practice Manager | Open a side-drawer walkthrough from module, sub-feature, or integration headers | F-1 |
| 2 | Practice Admin | View structured benefits, media, and upgrade paths in one drawer | F-2 |
| 3 | Practice Manager | Read detailed feature & workflow documentation | F-3 |

## 4. Roles and access

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Signed-in Client user | Open Feature Detail Drawers, view Upgrade Drawers, and browse `/guide/:slug` | Editing Admin CMS entries |

## 5. Metrics and definitions

No analytics metrics are shown on this screen.

## 6. Cross-module journeys this module appears in

Available across Client module headers, sub-feature drawers, `Settings → Integrations`, and plan-gated upgrade flows.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-91 | Should first-visit auto-open apply to the Feature Detail Drawer? | F-1 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-11 | Updated from legacy `HowItWorksModal` popup to the unified `UpgradeFeatureDrawer` side drawer (informational & upgrade modes), conditional Active-CMS-only triggers across module headers, sub-feature drawers, and integration Config Drawers. |
| 2026-12-04 | Initial Client PRD. |
