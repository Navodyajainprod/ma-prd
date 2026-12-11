---
title: "Plans & Credits: Industry Plans, Packed Pricing & Credit Actions"
product: "admin"
module: "plans"
route: "/admin/plans"
status: "In Review"
build_status: "Works"
created_date: "2026-11-10"
last_updated: "2026-12-11"
---

| Product | ADMIN |
| :--- | :--- |
| Module | PLANS & CREDITS |
| Route | `/admin/plans` |
| Status | In Review |
| Build status | Works |
| Created | 2026-11-10 |
| Last updated | 2026-12-11 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | A single consolidated Admin module (**Plans & Credits**) with three tabs: **Industry Plans** (primary subscription plan catalogue and 4-tab Create/Edit Plan drawer), **Packed Pricing** (Team Member seat packs & Credit top-up packs), and **Credit Actions** (per-action credit deduction rates). |
| **Who uses it** | Platform Admin / Product Operations (builds the commercial plan catalogue, add-on packs, and credit rates). |
| **Where you start it** | **Plans & Credits** in the Admin sidebar (`/admin/plans`). |
| **Where the result goes** | Powers plan options in Client **Settings → Billing**, public **Pricing**, onboarding/signup plan assignment, top-up packs, action rate cards, and **live client-side feature gating** across every Client module, drawer, and integration. |
| **How real is it** | 1 feature works, 4 are partly simulated, 0 are not built. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| **Client (Billing & Plans)** | Plan catalogue, tier comparison, top-ups & action rates | Client **Settings → Billing** reads active, non-staff-only Industry Plans matching the organization's industry category, industry, and country; Packed Pricing populates credit/seat top-ups; Credit Actions populates the Action Rate Card. | [View Billing](/client/settings/billing) |
| **Client (All Gated Modules & Actions)** | Real-time feature gating & Upgrade Drawer | Every gated module/feature (`Overview`, `Contacts` imports, `Call` schedule/CSV import, `Chats` channels & sub-features, `Process` import, `Task` create, `AI Scribe` & `Notes Templates`, `Invoice`, `Insurance & Claims`, `Reports`, `Webforms`, `AI Voices / Models`, `AI Receptionist`, `AI Assistant`) checks the active plan. Locked items remain discoverable and open `UpgradeFeatureDrawer` on click, pointing to the lowest tier that unlocks them. | [View Billing](/client/settings/billing) |
| **Client (Default-Included Workspace)** | Guaranteed baseline capabilities | Default modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and default sub-features (`Add number`, `Buy number`, `Plivo`, core Settings pages) are always unlocked for every organization regardless of plan. | [View Appointments](/client/appointments/calendar) |
| **Client (Settings → Integrations)** | Nested category & per-integration gating | Under `Settings → Integrations`, individual integrations across `Telephony`, `EHR`, `CRM / Data Source`, `Mailbox`, `SMS`, and `Marketing` are gated per plan (`Plivo`, `Add number`, `Buy number` are Default). Clicking a locked integration opens the Upgrade Drawer; clicking an unlocked integration opens its Config Drawer. | [View Integrations](/client/settings/integrations) |
| **Admin (Feature Upgrades CMS)** | Decoupled 1-to-1 educational & upgrade content | Plans no longer embed a `CMS Page` column or unlinked-CMS warnings. Educational and upgrade nurturing content is authored in **CMS → Feature Upgrades** and mapped 1-to-1 to any feature key; when a gated feature is clicked on the client, the Upgrade Drawer pulls its content from CMS. | [View Feature Upgrades CMS](/admin/how-it-works) |
| **Admin (Organizations)** | Plan assignment & industry scoping | Plans are assigned during organization creation, onboarding, or from the Organizations row menu. The organization's Industry Category and Location determine which scoped plans are eligible. | [View Organizations](/admin/organizations) |
| **Public Site (Pricing)** | Public plan cards | The public Pricing page reads active, non-staff-only plans from the catalogue. | [View Pricing](/client/auth/pricing-payment) |

---

## 1. Module Summary

### The story in one minute

Leo Martin opens **Plans & Credits** (`/admin/plans`)—a single unified page in the Admin Console. On the default **Industry Plans** tab, he clicks **Create Plan** to build a new Healthcare Starter plan through a 4-tab drawer:
1. **General & Quotas**: Sets Plan Name, **Plan Category** (configured directly inside the drawer rather than a separate sidebar page), Tier (`Starter`), Admin Scope (Industry Category, Industry, Country), Included Seats (`2`), Monthly Credits (`1,000`, auto-calculating `12,000` yearly), and flags (`Active`, `Popular`, `Staff Only`).
2. **Modules & Features**: Configures the clean 3-column entitlement tree (`Entity`, `Show`, `Available`—no CMS column). Core operational modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and core telephony/settings items (`Add number`, `Buy number`, `Plivo`, `Organization`, `Team`, `Sections / Fields`, `Audit Logs`, `Notifications`, `Billing`) are marked **Default** and locked to `Yes`. Leo expands `Contacts`, `Process`, `Call`, and `Settings` to gate high-value actions and integrations using binary `Yes` / `No` dropdowns (no `Inherit` option).
3. **Templates**: Picks starter Process and Workflow templates to provision with the plan.
4. **Country Pricing**: Sets localized monthly and yearly prices per country.

From the same page's tab switcher, Leo can also switch to **Packed Pricing** to manage extra Team Member seat packs and Credit top-up packs, or **Credit Actions** to adjust how many credits each AI/telephony/SMS action deducts.

### Journey position

```
Admin Plans & Credits (/admin/plans)
  ├─▶ Tab: Industry Plans ─▶ Create / Edit Plan (4-Tab Drawer: General & Quotas → Modules & Features → Templates → Country Pricing)
  │     ├─▶ Default Scope (Locked Yes, Non-Editable) ──▶ Always unlocked in Client
  │     └─▶ Gated Scope (Binary Yes/No) ──▶ Enforced in Client ──▶ UpgradeFeatureDrawer (pulls CMS by featureKey)
  ├─▶ Tab: Packed Pricing ─▶ Seat Packs & Credit Top-Up Packs ──▶ Client Billing Top-Up / Add Seats
  └─▶ Tab: Credit Actions ─▶ Per-Action Credit Deduction Rates ──▶ Client Billing Action Rate Card
```

---

## 2. Feature Requests

### F-1: Industry Plans Catalogue Table & Filters

#### 1. What it does
Displays all subscription plans in a paginated table (20 rows/page) with customizable columns. Each row shows Plan Name (with `"Popular"` badge), Category, Tier, Admin Scope, Included Seats, Included Credits (monthly/yearly), and Status (`Active`, `Inactive`, `Staff Only`). Admins can search, filter by Tier or Scope, and manage plans via row actions (`Edit`, `Duplicate`, `Toggle Active`, `Delete`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Plans table | Table | Plan Name, Category, Tier, Admin Scope, Included Seats, Included Credits (monthly & yearly), Status | ● Works | |
| F-1.2: Tier & Scope filters | Filter | Filters plans by Tier (`Free`, `Starter`, `Growth`, `Professional`) and Admin Scope | ● Works | |
| F-1.3: Row menu | Menu | `Edit`, `Duplicate`, `Toggle Active`, `Delete` | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin wants to review Growth plans | Filters **Tier** to `Growth` | **Only Growth plans remain in the table** |
| 2 | Admin wants to launch a variant | Clicks **Duplicate** on an existing plan | **A copy is created and ready for editing** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Platform Admin | When managing our commercial catalogue, I want to filter, inspect, duplicate, and toggle plans quickly, so that tiers stay accurate across industries. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** plans exist, **when** `/admin/plans` opens, **then** the Industry Plans table lists plans with Category, Tier, Scope, Seats, Credits, and Status. |

---

### F-2: How to Create & Edit an Industry Plan (4-Tab Drawer)

#### 1. What it does
Clicking **Create Plan** or **Edit** opens a 4-tab right-side drawer guiding the admin through every step of plan creation:
1. **Tab 1 — General & Quotas**:
   - Enter **Plan Name**, select **Plan Category** (managed directly inside this drawer), **Tier** (`Free`, `Starter`, `Growth`, `Professional`), and **Description**.
   - Configure **Admin Scope** (Industry Category, Industry, Country) to control which organizations can see the plan.
   - Set **Included Seats** (`1–500`) and **Monthly Credits** (automatically computes **Yearly Credits** as `12 × monthly`).
   - Toggle flags: **Active**, **Highlight as Popular**, **Internal-Staff Only**.
2. **Tab 2 — Modules & Features**:
   - 3-column hierarchical matrix (`Entity`, `Show`, `Available`) supporting 4 nesting levels (`Module → Sub-module → Category → Feature`).
   - **Default Scope (Non-Editable)**: Core modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and core sub-features (`Call → Add number`, `Call → Buy number`, `Settings → Organization/Team/Sections/Audit Logs/Notifications/Billing`, `Integrations → Telephony → Plivo/Add number/Buy number`) display a `Default` badge and are locked to `Show: Yes`, `Available: Yes`.
   - **Gated Scope (Binary `Yes` / `No`)**: Non-default modules, sub-features (`Contacts → Import via CSV / Import via webhook`, `Call → Schedule call / Import via CSV`, `Process → Import`, `Task → Create task`, `AI Scribe → Notes Templates`, `Chats` channels, `Invoice`, `Insurance & Claims`, `Reports`, `Webforms`, `AI Assistant`), and `Settings` gated sub-modules (`Integrations`, `AI Voices / Models`, `AI Receptionist`) use binary **Show (`Yes` / `No`)** and **Available (`Yes` / `No`)** dropdowns (`Inherit` is removed; `Available: No` forces `Show: No`).
   - **No CMS Column**: `CMS Page` column and unlinked-CMS warnings are removed from Plans; CMS mapping lives in Admin CMS.
3. **Tab 3 — Templates**:
   - Select starter Process Templates and Workflow Templates provisioned with the plan.
4. **Tab 4 — Country Pricing**:
   - Add per-country Monthly and Yearly prices; prevents duplicate countries and prevents deleting the final remaining country row.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Tab 1 — General & Quotas | Form | Plan Name, Plan Category (inside drawer), Tier, Description, Admin Scope, Seats, Monthly/Yearly Credits, Flags | ● Works | |
| F-2.2: Tab 2 — Default Scope (Non-Editable) | Tree Rules | Core modules & core telephony/settings items show `Default` pill and locked `Yes` dropdowns | ● Works | Cannot be disabled |
| F-2.3: Tab 2 — Gated Scope & Binary Controls | Tree Matrix | Editable modules, sub-features, and nested `Settings → Integrations` categories use `Yes`/`No` only | ● Works | No `Inherit`; no `CMS Page` column |
| F-2.4: Tab 3 — Templates | Picker | Links starter Process and Workflow templates | ◐ Simulated | |
| F-2.5: Tab 4 — Country Pricing | Table | Per-country monthly & yearly pricing | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin creates a new plan | Clicks **Create Plan**, fills Name, Category, Tier, Scope, Seats, and Credits in Tab 1 | **Proceeds to Tab 2 (`Modules & Features`)** |
| 2 | Admin inspects Default vs. Gated rows | Expands `Contacts`, `Process`, and `Settings → Integrations → Telephony` | **Parents/defaults show `Default` locked `Yes`; `Import via CSV`, `Import via webhook`, `Import`, and `Twilio` are editable `Yes`/`No`** |
| 3 | Admin finishes Templates & Country Pricing | Picks starter templates in Tab 3, sets US & India prices in Tab 4, clicks Save | **Plan is saved and immediately available to matching organizations** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Platform Admin | When creating a subscription plan, I want a clear 4-tab flow covering quotas, default-protected + gated entitlements, templates, and country pricing, so that every tier is launch-ready. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** Tab 1, **then** Plan Category is selected directly inside the drawer (no separate sidebar page). |
| F-2-2 | **Given** Tab 2, **then** only `Entity`, `Show`, and `Available` columns appear, `Show` offers `Yes`/`No` only, and `Default` rows are locked to `Yes`. |
| F-2-3 | **Given** `Contacts`, `Process`, `Call`, or `Settings`, **when** expanded, **then** gated child features remain editable `Yes`/`No`. |

---

### F-3: Plan Lifecycle & Client-Side Enforcement (Cross-Product)

#### 1. What it does
Controls plan visibility (`Active`, non-`Staff Only`, matching Industry & Country), assignment to organizations, and live Client-side feature gating:
- **Default items** are always unlocked on every plan.
- **Gated items** with `Show: No` open `UpgradeFeatureDrawer` when clicked on the Client side, displaying the lowest unlocking plan tier, CMS educational content, and a sticky **Upgrade now** button.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Tenant visibility & assignment | Rule | Matching active plans appear in Client Billing; selecting one updates the org's active plan | ● Works | |
| F-3.2: Live Client gating & Upgrade Drawer | Logic/UI | Locked modules, actions, and integrations open `UpgradeFeatureDrawer` on click | ● Works | Cross-product: Client ↔ CMS ↔ Billing |
| F-3.3: Seat hard-cap & credit auto-renewal | Rule | Displayed in Billing; hard seat blocking & monthly cron renewal are not built | ◐ Simulated | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | `Contacts → Import via webhook` is `No` on Starter | User clicks **Webhook** in Contacts Import | **`UpgradeFeatureDrawer` opens with upgrade prompt & CMS benefits** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Practice Admin | When I click a locked feature, I want to see which plan unlocks it and upgrade directly, so that my team can adopt new capabilities seamlessly. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** a gated feature is `No` and not in Default scope, **when** clicked in Client, **then** `UpgradeFeatureDrawer` opens. |

---

### F-4: Packed Pricing (Seat Packs & Credit Top-Ups)

#### 1. What it does
The **Packed Pricing** tab inside **Plans & Credits** configures add-on **Team Member** seat packs and **Credit** top-up packs (with base rates and pack cards) offered to organizations in Client **Settings → Billing**.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Team Member & Credit Packs | Cards/Drawer | Create/edit pack name, quantity, price, and active status | ◐ Simulated | Client top-ups apply immediately without live payment gateway |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin adds a 5,000-credit top-up pack | Switches to **Packed Pricing → Credits**, creates pack | **Pack appears in Client Billing credit top-up flow** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Platform Admin | When organizations need extra seats or credits mid-cycle, I want to configure add-on packs in the same Plans & Credits console, so that billing stays unified. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** an active credit or seat pack, **then** it is offered in Client Settings → Billing. |

---

### F-5: Credit Actions (Per-Action Deduction Rates)

#### 1. What it does
The **Credit Actions** tab inside **Plans & Credits** defines the credit cost for billable platform actions (e.g., AI Voice minutes, SMS segments, AI Scribe, workflow actions), feeding the Client **Credit Usage** Action Rate Card.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-5.1: Action Rate Table & Edit Modal | Table/Modal | Lists billable actions and their credit rates with an **Edit Rate** modal | ◐ Simulated | Reflects on Client Action Rate Card; usage simulator tests deductions |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin updates AI Voice credit rate | Opens **Credit Actions** tab, clicks **Edit Rate**, saves new rate | **Updated rate displays on Client Billing → Credit Usage** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-5-J1 | Platform Admin | When adjusting AI or telephony unit economics, I want to edit per-action credit rates in one table, so that Client rate cards stay up to date. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-5-1 | **Given** a rate edit in **Credit Actions**, **then** Client **Credit Usage** displays the updated rate. |

---

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Industry Plans catalogue & filters | F-1.1 – F-1.3 | ● Works | Paginated plan list with Tier/Scope filters, duplicate, toggle, and delete. |
| F-2 | Create & Edit Plan (4-Tab Drawer) | F-2.1 – F-2.5 | ● / ◐ | General & Quotas (with Plan Category), Default-locked + binary Yes/No Modules tree, Templates, Country Pricing. |
| F-3 | Plan lifecycle & Client gating | F-3.1 – F-3.3 | ● / ◐ | Industry/country scoping and live Client feature gating with Upgrade Drawer. |
| F-4 | Packed Pricing | F-4.1 | ◐ Simulated | Add-on Team Member seat packs and Credit top-up packs. |
| F-5 | Credit Actions | F-5.1 | ◐ Simulated | Per-action credit deduction rates synced to Client Action Rate Card. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Platform Admin | When managing our commercial catalogue, I want to filter, inspect, duplicate, and toggle plans quickly, so that tiers stay accurate across industries. | F-1 |
| 2 | Platform Admin | When creating a subscription plan, I want a clear 4-tab flow covering quotas, default-protected + gated entitlements, templates, and country pricing, so that every tier is launch-ready. | F-2 |
| 3 | Practice Admin | When I click a locked feature, I want to see which plan unlocks it and upgrade directly, so that my team can adopt new capabilities seamlessly. | F-3 |
| 4 | Platform Admin | When organizations need extra seats or credits mid-cycle, I want to configure add-on packs in the same Plans & Credits console, so that billing stays unified. | F-4 |
| 5 | Platform Admin | When adjusting AI or telephony unit economics, I want to edit per-action credit rates in one table, so that Client rate cards stay up to date. | F-5 |

## 4. Roles and access

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Platform Admin | Create, edit, duplicate, activate/deactivate, and price plans; manage Packed Pricing & Credit Actions | Disabling `Default`-locked modules/features |
| Practice Admin | View eligible plans in Billing, upgrade plans, buy packs, view Upgrade Drawers for locked features | Editing plan definitions or accessing locked features without upgrading |

## 5. Metrics and definitions

| Metric | Where | Formula as built |
| :--- | :--- | :--- |
| Yearly credits | Plan drawer | 12 times monthly credits when monthly is typed |
| Remaining credits | Workspace subscription | Plan plus add-on credits minus used, never below zero |

## 6. Cross-module journeys this module appears in

Connects Admin **Plans & Credits** (`/admin/plans`) to **Feature Upgrades CMS** (`/admin/how-it-works`), **Organizations** (`/admin/organizations`), Client **Settings → Billing**, Client **Settings → Integrations**, and all Client gated modules/actions.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-54 | Which plan tier names are canonical, and what are the plan change rules? | F-1.2, F-2.1 |
| D-55 | Do plan seat limits hard-block team invites, and can a plan with subscribers be deleted? | F-2.1, F-3.3 |
| D-56 | What is the monthly credit renewal rule and what happens at zero credits? | F-2.1, F-3.3 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-11 | Consolidated **Industry Plans**, **Packed Pricing**, and **Credit Actions** into a single Admin page (`/admin/plans`), removed **Plan Categories** from the sidebar (kept inside Tab 1 of the Plan Drawer), documented full plan creation flow, Default vs. Gated scope, binary `Yes`/`No` controls, and cross-product Client/CMS behavior. |
| 2026-11-14 | Rewritten to describe prototype state. |
| 2026-11-10 | First version. |
