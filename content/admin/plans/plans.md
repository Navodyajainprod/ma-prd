---
title: "Industry Plans: Subscription Plan Catalogue & Entitlements"
product: "admin"
module: "plans"
channel: "plans"
route: "/admin/plans"
status: "In Review"
build_status: "Works"
created_date: "2026-11-10"
last_updated: "2026-12-11"
---

| Product | ADMIN |
| :--- | :--- |
| Module | PLANS |
| Route | `/admin/plans` |
| Status | In Review |
| Build status | Works |
| Created | 2026-11-10 |
| Last updated | 2026-12-11 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | The **Industry Plans** tab of **Plans & Credits**. A catalogue table of subscription plans and a four-tab drawer to create or edit each plan: **General & Quotas**, **Modules & Features** (hierarchical entitlement tree with **Default** vs. **Gated** scope), **Templates**, and **Country Pricing**. |
| **Who uses it** | Platform Admin / Product Operations (builds and maintains the commercial catalogue tenants subscribe to). |
| **Where you start it** | **Plans & Credits** in the Admin sidebar (`/admin/plans`, also `/admin/plans-credits` and `/admin/credits`), then the **Industry Plans** tab. |
| **Where the result goes** | Powers plan options in Client **Settings → Billing**, public **Pricing**, onboarding/signup plan assignment, and **live client-side feature gating** across every Client module, drawer, and integration. |
| **How real is it** | 0 features work, 4 are partly simulated, 0 are not built. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| **Client (Billing & Plans)** | Plan catalogue, tier comparison, & self-serve upgrade | Client **Settings → Billing → Plans & Subscriptions** reads active, non-staff-only plans matching the organization's industry category, industry, and country. Selecting a plan updates the active subscription and immediately unlocks its entitled modules/features. | [View Billing](/client/settings/billing) |
| **Client (All Gated Modules & Actions)** | Real-time feature gating & Upgrade Drawer | Every gated module/feature (`Overview`, `Contacts` imports, `Call` schedule/CSV import, `Chats` channels & sub-features, `Process` import, `Task` create, `AI Scribe` & `Notes Templates`, `Invoice`, `Insurance & Claims`, `Reports`, `Webforms`, `AI Voices / Models`, `AI Receptionist`, `AI Assistant`) checks the active plan. Locked items remain discoverable without lock clutter and open `UpgradeFeatureDrawer` on click, pointing to the lowest tier that unlocks them. | [View Billing](/client/settings/billing) |
| **Client (Default-Included Workspace)** | Guaranteed baseline capabilities | Default modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and default sub-features (`Add number`, `Buy number`, `Plivo`, core Settings pages) are always unlocked for every organization regardless of plan. | [View Appointments](/client/appointments/calendar) |
| **Client (Settings → Integrations)** | Nested category & per-integration gating | Under `Settings → Integrations`, individual integrations across `Telephony`, `EHR`, `CRM / Data Source`, `Mailbox`, `SMS`, and `Marketing` are gated per plan (`Plivo`, `Add number`, `Buy number` are Default). Clicking a locked integration opens the Upgrade Drawer; clicking an unlocked integration opens its Config Drawer. | [View Integrations](/client/settings/integrations) |
| **Admin (Feature Upgrades CMS)** | Decoupled educational & upgrade content | Plans no longer embed a CMS Page column or unlinked-CMS warnings. Educational and upgrade nurturing content is authored in **CMS → Feature Upgrades** and mapped 1-to-1 to any module, sub-feature, or integration key; when a gated feature is clicked on the client, the Upgrade Drawer pulls its content from CMS by feature key. | [View Feature Upgrades CMS](/admin/how-it-works) |
| **Admin (Organizations)** | Plan assignment & industry scoping | Plans are assigned during organization creation, onboarding, or from the Organizations row menu. The organization's Industry Category and Location determine which scoped plans are eligible. | [View Organizations](/admin/organizations) |
| **Admin (Workspace Billing)** | Subscription overrides & credit top-ups | Workspace Billing displays the organization's active plan snapshot, credit balance, and plan-change controls. | [View Organizations](/admin/organizations) |
| **Public Site (Pricing)** | Public plan cards | The public Pricing page reads active, non-staff-only plans from the catalogue. | [View Pricing](/client/auth/pricing-payment) |

---

## 1. Module Summary

### The story in one minute

Leo Martin opens **Plans & Credits → Industry Plans** to build a Healthcare Starter plan. In the **Modules & Features** tab, he sees a clean 3-column tree (`Entity`, `Show`, `Available`) with no CMS clutter. Core operational modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and essential telephony/settings items (`Add number`, `Buy number`, `Plivo`, `Organization`, `Team`, `Sections / Fields`, `Audit Logs`, `Notifications`, `Billing`) are marked **Default** and locked to `Yes` so no plan can accidentally break core product workflows. However, Leo can still expand `Contacts`, `Process`, `Call`, and `Settings` to gate high-value actions—such as `Import via CSV`, `Import via webhook`, `Schedule call`, `AI Voices / Models`, `AI Receptionist`, and specific `Integrations` (like `Cliniko` or `Twilio`)—using simple `Yes` / `No` dropdowns (no `Inherit` ambiguity). When a clinic on that plan clicks a locked feature like `Cliniko` or `Import via webhook`, the client app opens the **Upgrade Feature Drawer** (styled with CMS content if active) and guides them to **Upgrade Now**.

### What is real and what is not

- **Real in the prototype:** The plans table with search & filters, 4-tab Create/Edit drawer, nested `Module → Sub-module → Category → Feature` entitlement tree, **Default** non-editable scope enforcement, binary `Yes`/`No` `Show` & `Available` controls, Duplicate/Active toggle, Country Pricing, and **live client-side gating** that opens `UpgradeFeatureDrawer` on locked modules, actions, and integrations.
- **Simulated:** Monthly credits display `"Renewed every month"` without a background cron job; Delete/Delete All on seeded plans restore on full reset; seat limits display without hard-blocking team invites.
- **Not built:** Automated Stripe checkout execution on upgrade, automated monthly credit reset scheduler, audit log entries for plan mutations.

### Journey position

```
Admin builds Plan (General + Default/Gated Tree + Templates + Country Pricing)
  └─▶ Scope matched to Organization (Industry + Country + Active)
        ├─▶ Client uses Default & Entitled Features freely
        └─▶ Client clicks Gated Feature ─▶ UpgradeFeatureDrawer (pulls CMS by featureKey) ─▶ Billing / Upgrade Now
```

---

## 2. Feature Requests

### F-1: Plans table and filters

#### 1. What it does
Displays all subscription plans in a paginated table (20 rows/page) with customizable columns. Each row displays Plan Name (with `"Popular"` badge), Category, Tier, Admin Scope, Included Seats, Included Credits (monthly/yearly), and Status (`Active`, `Inactive`, `Staff Only`). Admins can search, filter by Tier or Scope, and manage plans via row actions (`Edit`, `Duplicate`, `Toggle Active`, `Delete`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Plans table | Table | Plan Name, Category, Tier, Admin Scope, Included Seats, Included Credits (monthly & yearly), Status | ● Works | |
| F-1.2: Tier & Scope filters | Filter | Filters plans by Tier (`Free`, `Starter`, `Growth`, `Professional`) and Admin Scope | ● Works | |
| F-1.3: Row menu | Menu | `Edit`, `Duplicate`, `Toggle Active`, `Delete` | ● Works | |
| F-1.4: Role control | Rule | Accessible to Admin console users | ◐ Simulated | |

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
| F-1-1 | **Given** plans exist, **when** `/admin/plans` opens, **then** the table lists plans with Category, Tier, Scope, Seats, Credits, and Status. |
| F-1-2 | **Given** Tier or Scope filters are applied, **then** the table updates immediately to show only matching plans. |

---

### F-2: Create & Edit Plan Drawer (4-Tab Configuration)

#### 1. What it does
Clicking **Create Plan** or **Edit** opens a 4-tab right-side drawer:
1. **General & Quotas**: Plan Name, Plan Category (managed directly inside the drawer rather than a separate sidebar page), Tier, Description, Admin Scope (Industry Category, Industry, Country), Included Seats, Monthly/Yearly Credits, and visibility flags (`Active`, `Popular`, `Staff Only`).
2. **Modules & Features**: 3-column hierarchical matrix (`Entity`, `Show`, `Available`) supporting 4 nesting levels (`Module → Sub-module → Category → Feature`).
3. **Templates**: Picker for Process Templates and Workflow Templates provisioned with the plan.
4. **Country Pricing**: Per-country monthly and yearly pricing overrides.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: General & Quotas | Form | Name, Tier, Category, Description, Scope, Seats (`1–500`), Monthly/Yearly Credits (`yearly = monthly × 12`), Flags (`Active`, `Popular`, `Staff Only`) | ● Works | |
| F-2.2: Default Scope (Non-Editable) | Tree Rules | Core modules (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings`) and core sub-features (`Call → Add number`, `Call → Buy number`, `Settings → Organization/Team/Sections/Audit Logs/Notifications/Billing`, `Integrations → Telephony → Plivo/Add number/Buy number`) are marked with a `Default` badge and locked to `Show: Yes`, `Available: Yes` | ● Works | Cannot be disabled by any admin |
| F-2.3: Gated Scope & Binary Controls | Tree Matrix | All non-default modules, sub-modules, and features (`Overview`, `Contacts` imports, `Call` schedule/CSV, `Chats` channels, `Process → Import`, `Task → Create task`, `AI Scribe`, `Invoice`, `Insurance & Claims`, `Reports`, `Webforms`, `Settings → Integrations / AI Voices / AI Receptionist`, `AI Assistant`) use binary **Show (`Yes` / `No`)** and **Available (`Yes` / `No`)** dropdowns | ● Works | `Inherit` option removed; `Available: No` forces `Show: No` |
| F-2.4: Nested Integrations Tree | Tree Matrix | Under `Settings → Integrations`, categories (`Telephony`, `EHR`, `CRM / Data Source`, `Mailbox`, `SMS`, `Marketing`) expand to reveal individual integrations for granular gating | ● Works | |
| F-2.5: Clean Plans Scope (No CMS Column) | UI | Plans matrix contains only `Entity`, `Show`, and `Available` columns; no `CMS Page` dropdown or unlinked-CMS warning banner | ● Works | CMS mapping lives in Admin CMS |
| F-2.6: Templates Picker | Picker | Selects starter Process and Workflow templates to associate with the plan | ◐ Simulated | |
| F-2.7: Country Pricing | Table | Per-country monthly & yearly pricing; prevents duplicate countries and deleting the last country | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin opens Tab 2 (`Modules & Features`) | Inspects `Workflow`, `Appointment`, `Automation`, `Knowledge Base` | **Rows show `Default` badge with `Show: Yes` and `Available: Yes` disabled** |
| 2 | Admin expands `Contacts` or `Process` | Views child rows under the default parent | **Parent is `Default`; `Import via CSV`, `Import via webhook`, and `Import` are editable `Yes`/`No`** |
| 3 | Admin expands `Settings → Integrations → Telephony` | Views `Twilio`, `Plivo`, `Add number`, `Buy number` | **`Plivo`, `Add number`, `Buy number` are `Default`; `Twilio` & others are `Yes`/`No` gated** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Platform Admin | When packaging a plan tier, I want core product workflows to stay guaranteed by default while high-value imports, channels, and integrations are cleanly gated, so that plans never break baseline workflows. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** Tab 2 (`Modules & Features`), **then** only `Entity`, `Show`, and `Available` columns appear (no `CMS Page` column, no `Inherit` option). |
| F-2-2 | **Given** any `Default` row, **then** its `Default` badge is visible and its `Show` and `Available` dropdowns are locked to `Yes` and disabled. |
| F-2-3 | **Given** `Contacts`, `Process`, or `Settings`, **when** expanded, **then** gated child features (`Import via CSV`, `Import via webhook`, `Import`, `Integrations`, `AI Voices / Models`, `AI Receptionist`) remain editable. |

---

### F-3: Plan Lifecycle, Visibility & Assignment

#### 1. What it does
Controls which organizations see a plan, how plans are duplicated/activated/deleted, and how assigning a plan updates the workspace subscription.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Tenant visibility | Rule | Organization sees a plan only if `Active`, not `Staff Only`, and matching Industry Category / Industry / Country | ● Works | |
| F-3.2: Duplicate & Toggle Active | Row action | Creates a copy or toggles visibility immediately | ● Works | |
| F-3.3: Plan assignment & sync | Rule | Assigning or upgrading a plan updates the organization's active plan and refreshes module/feature entitlements across the client app | ● Works | |
| F-3.4: Delete protection | Rule | Removes plan from list (seed plans re-seed on storage reset) | ◐ Simulated | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | A Healthcare clinic opens Settings → Billing → Plans | Views available plans | **Only active, non-staff-only plans scoped to Healthcare or All appear** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Platform Admin | When targeting specific industries or regions, I want scoped plans to appear only to matching organizations, so that tenants only see relevant plans. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** a plan is `Inactive` or `Staff Only`, **then** it is hidden from Client Billing. |
| F-3-2 | **Given** a plan is assigned to an organization, **then** Client entitlement checks immediately reflect that plan's `Modules & Features`. |

---

### F-4: Client-Side Entitlement Enforcement & Upgrade Flow (Cross-Product)

#### 1. What it does
Every gated module, sub-feature, and integration in the Client workspace evaluates the organization's active plan:
- **Default items** (`Contacts`, `Process`, `Appointment`, `Product Service`, `Workflow`, `Automation`, `Knowledge Base`, `Settings` base pages, `Add number`, `Buy number`, `Plivo`) are always unlocked.
- **Gated items** with `Show: No` remain visible for product discovery and open the **Upgrade Feature Drawer** when clicked, showing the lowest plan tier that unlocks them and pulling educational content from **Admin CMS**.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Module & Sub-feature gating | Logic | Evaluates `plan.modules` and `plan.moduleFeatures` with `DEFAULT_UNLOCKED_MODULES` & default node guarantees | ● Works | Cross-product: Client sidebar, drawers, tabs, Settings |
| F-4.2: Upgrade Drawer trigger | UI | Clicking any locked module, import action, channel, or integration opens `UpgradeFeatureDrawer` instead of executing the gated action | ● Works | Cross-product: Client ↔ CMS ↔ Billing |
| F-4.3: Credit balance tracking | Calculation | Computes `planCredits + addOnCredits - usedCredits` | ● Works | Monthly auto-renewal cron not built |
| F-4.4: Seat hard-cap enforcement | Rule | Displays included + extra seats; does not hard-block inviting team members | ○ Not built | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | `Contacts → Import via webhook` is `No` on Starter | User opens Contacts → Import and clicks **Webhook** | **`UpgradeFeatureDrawer` opens with Starter/Growth upgrade prompt & CMS benefits** |
| 2 | `Settings → Integrations → Telephony → Plivo` | User clicks **Plivo** | **Opens Config Drawer directly because `Plivo` is Default-included** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Practice Admin | When I click a locked capability, I want to understand what it does and which plan unlocks it, so that I can upgrade seamlessly. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** a feature is `No` on the org's active plan and not in Default scope, **when** clicked in Client, **then** `UpgradeFeatureDrawer` opens with the target tier and CMS content. |
| F-4-2 | **Given** a Default module or feature (`Workflow`, `Plivo`, `Add number`, `Buy number`, etc.), **then** it is always accessible on every plan. |

---

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Plans table & filters | F-1.1 – F-1.4 | ● / ◐ | Catalogue table with Tier/Scope filters, duplicate, toggle, and delete. |
| F-2 | 4-Tab Plan Drawer | F-2.1 – F-2.7 | ● / ◐ | General & Quotas, Default-locked + binary Yes/No Modules tree, Templates, Country Pricing. |
| F-3 | Plan lifecycle & visibility | F-3.1 – F-3.4 | ● / ◐ | Industry/country scoping and workspace plan assignment. |
| F-4 | Client gating & upgrade flow | F-4.1 – F-4.4 | ● / ○ | Live cross-product gating for modules, sub-features, and integrations with Upgrade Drawer. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Platform Admin | When managing our commercial catalogue, I want to filter, inspect, duplicate, and toggle plans quickly, so that tiers stay accurate across industries. | F-1 |
| 2 | Platform Admin | When packaging a plan tier, I want core product workflows to stay guaranteed by default while high-value imports, channels, and integrations are cleanly gated, so that plans never break baseline workflows. | F-2 |
| 3 | Platform Admin | When targeting specific industries or regions, I want scoped plans to appear only to matching organizations, so that tenants only see relevant plans. | F-3 |
| 4 | Practice Admin | When I click a locked capability, I want to understand what it does and which plan unlocks it, so that I can upgrade seamlessly. | F-4 |

## 4. Roles and access
| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Super Admin | Create, edit, duplicate, activate/deactivate, and price plans; configure gated modules/features | Disabling `Default`-locked modules/features |
| Practice Admin | View eligible plans in Billing, upgrade plans, view Upgrade Drawers for locked features | Editing plan definitions or accessing locked features without upgrading |

## 5. Metrics and definitions

| Metric | Where | Formula as built |
| :--- | :--- | :--- |
| Yearly credits | Plan drawer | 12 times monthly credits when monthly is typed |
| Remaining credits | Workspace subscription | Plan plus add-on credits minus used, never below zero |

## 6. Cross-module journeys this module appears in

This module connects Admin Plans, Admin Feature Upgrades CMS, Client Billing, and Client feature-gating surfaces across all modules and Settings.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-54 | Which plan tier names are canonical, and what are the plan change rules? | F-1.2, F-2.1 |
| D-55 | Do plan seat limits hard-block team invites, and can a plan with subscribers be deleted? | F-2.1, F-3.4, F-4.4 |
| D-56 | What is the monthly credit renewal rule and what happens at zero credits? | F-2.1, F-4.3 |

## 8. Change log
| Date | Change |
| :--- | :--- |
| 2026-12-11 | Added Default (non-editable) vs. Gated scope, removed `Inherit` option (binary `Yes`/`No` only), removed `CMS Page` column from Plans, added Default `Add number`/`Buy number`/`Plivo`/`Automation`/`Knowledge Base` rules, and documented live cross-product Client gating & CMS integration. |
| 2026-11-14 | Rewritten to describe prototype state. |
| 2026-11-10 | First version. |
