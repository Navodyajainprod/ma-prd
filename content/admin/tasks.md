---
title: "Corporate Tasks, Task Templates, and Admin Resources"
product: "admin"
module: "tasks"
route: "/admin/tasks, /admin/task-templates, and /admin/resources"
status: "In Review"
build_status: "Partly simulated"
created_date: "2026-11-12"
last_updated: "2026-12-04"
---

| Product | ADMIN |
| Module | TASKS |
| Route | `/admin/tasks`, `/admin/task-templates`, `/admin/resources` |
| Status | In Review |
| Build status | Partly simulated |
| Created | 2026-11-12 |
| Last updated | 2026-12-04 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | Three separated Admin surfaces for Task governance: **Tasks** (`/admin/tasks` under `CORPORATE`) for corporate/popup task assignments (`All Users`, `Client Portal`, or `Permission / Role` with per-user Task IDs), **Task Templates** (`/admin/task-templates` under `TEMPLATES`) for reusable task templates without Assignee or Popup settings, and **Resources** (`/admin/resources`) for managing scoped shared resources (`File`, `Video`, `Image`, `URL`, `HTML`). |
| **Who uses it** | Platform Admin. No role is checked: any signed-in user can open `/admin/tasks`, `/admin/task-templates`, and `/admin/resources`. |
| **Where you start it** | **Tasks** (`CORPORATE`), **Task Templates** (`TEMPLATES`), or **Resources** (`TEMPLATES & CONTENT`) in the admin sidebar. |
| **Where the result goes** | Admin corporate tasks and templates are scoped via `AdminControlAccordion` (`Industries` / `Services` / `Users`) and pushed to matching clinics; Admin Resources appear in the Resources Library selector across tasks and checklists. |
| **How real is it** | 0 features work, 4 are partly simulated, 0 are not built. See the legend below. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| Client (My Tasks) | Role-targeted delegation | Not connected. An Admin task aimed at a clinic role is saved but never appears in any clinic My Tasks, because clinic users never see Admin-scope tasks. | [View My Tasks](/client/tasks/my-tasks) |
| Client (Tasks by me) | Same page, other scope | The clinic tab shares the page and the composer. It adds the Workflow Pipeline, deadline and repeat, which Admin tasks omit. Tasks made there never appear here. | [View Tasks by me](/client/tasks/tasks-by-me) |
| Companion | Patient firewall | Admin tasks are left out of every patient's list and a direct link shows **Task Not Available**. The Share drawer on an Admin task can still post it into a patient's chat. | [View Companion Tasks](/companion/tasks) |
| Admin (Organizations) | Scope and organization | The ORGANIZATION column shows "Demo Mantra Care" for every Admin task. No organization is chosen in the composer. | [View Organizations](/admin/organizations) |
| Admin (Roles, Industries) | Role catalog | The scope and role pickers use the industry role catalog and stored custom roles. | [View Roles](/admin/roles) |

## 1. Module Summary

### The story in one minute

Leo Martin, a Platform Admin, opens **Tasks** (`/admin/tasks` under `CORPORATE`) in the admin shell. The table lists Admin corporate/popup tasks with **TASK ID**, **TASK NAME**, **SCOPE**, **ORGANIZATION**, **ROLE / RESPONSIBLE**, **POPUP**, **CHECKLISTS**, and **RESOURCES**. He clicks **New Task** to open the single-step **Create Task** drawer: he sets **Admin Control** scoping rules, chooses an Assignee Type (`All Users`, `Client Portal`, or `Permission / Role`), toggles **Popup** settings (`Popup` or `Non-Popup` / modal notification), attaches shared **Resources**, and builds inline **Checklists** using the 3-dots menu (`Description`, `HTML`, `File`, `Image`, `Video`, `URL`, `Resources Library`). When saved for `All Users`, `Client Portal`, or `Permission / Role`, the prototype expands and assigns individual **Task IDs** per target user. Separately, under `TEMPLATES`, Leo opens **Task Templates** (`/admin/task-templates`), which uses the same composer without Assignee or Popup settings, and **Resources** (`/admin/resources`) to manage scoped shared resources (`File`, `Video`, `Image`, `URL`, `HTML`) with searchable/creatable categories.

### What is real and what is not

- **Real in the prototype:** separated `/admin/tasks` (corporate/popup tasks) and `/admin/task-templates` (templates without Assignee/Popup), single-step composer with inline `Resources` and `Checklists` (3-dots multi-select menu), per-user Task ID expansion for `All Users`/`Client Portal`/`Permission / Role`, and `/admin/resources` with `AdminControlAccordion` scope, `SCOPE` column, HTML block support, and searchable/creatable Categories.
- **Simulated:** the ORGANIZATION column (a fixed name), Mark Completed (closes without deliverables), the creator detail page (unreachable), and the Share drawer (can post an internal task into a patient chat).
- **Not built:** live cross-organization server push, a STAGE column, a role check on the page, and a loading or error state.

### Journey position

```
/admin/tasks (CORPORATE) ──▶ Single-step Composer (Scope + Assignee/Popup + Resources + Checklists) ──▶ Per-user Task IDs
/admin/task-templates (TEMPLATES) ──▶ Template Composer (Scope + Resources + Checklists, no Assignee/Popup)
/admin/resources ──▶ Scoped Resources Library (File, Video, Image, URL, HTML) ──▶ Checklist / Task Resource Picker
```

## 2. Feature Requests

### F-1: Corporate tasks table and Task Templates separation

#### 1. What it does
Leo opens `/admin/tasks` (under **CORPORATE**) to manage corporate and popup tasks, or `/admin/task-templates` (under **TEMPLATES**) to manage reusable Admin task templates. On `/admin/tasks`, the table shows **TASK ID**, **TASK NAME**, **SCOPE**, **ORGANIZATION**, **ROLE / RESPONSIBLE**, **POPUP**, **CHECKLISTS**, and **RESOURCES**, with a search box and **New Task** button. `/admin/task-templates` lists Admin-scoped templates without Assignee or Popup columns. The row menu holds **Edit Task**, **Mark Completed**, and **Delete**.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Separated Admin pages | Navigation | `/admin/tasks` sits under **CORPORATE** for corporate/popup tasks; `/admin/task-templates` sits under **TEMPLATES** for reusable templates (without Assignee or Popup) | ● Works | Replaces the single combined page |
| F-1.2: Corporate table columns | Table | TASK ID, TASK NAME, SCOPE (scope summary), ORGANIZATION, ROLE / RESPONSIBLE, POPUP, CHECKLISTS, RESOURCES | ◐ Simulated | ORGANIZATION reads "Demo Mantra Care" for every task (G5-E-27). Decision needed: D-105 |
| F-1.3: Search | Controls | Searches title, code, responsible, observers, category, and scope. The Workflow switcher is not shown in Admin | ● Works | |
| F-1.4: Edit Task | Row action | Opens the single-step drawer pre-filled | ◐ Simulated | Saving clears every person's deliverable completion (G5-E-20) |
| F-1.5: Mark Completed | Row action | Sets the task to Completed with a toast | ◐ Simulated | No deliverable is checked (G5-E-18). Decision needed: D-108 |
| F-1.6: Delete | Row action | Browser confirm, then removes the task | ● Works | |
| F-1.7: Empty state | State | "No tasks found matching your filters." | ● Works | |
| F-1.8: STAGE column | Column | Shown in the earlier PRD | ○ Not built | Decision needed: D-105 |
| F-1.9: Role check on the page | Rule | Only a Platform Admin should open it | ○ Not built | Any signed-in user can open it and create cross-org tasks (G5-E-28). Decision needed: D-12 |
| F-1.10: Loading and error states | State | None exist | ○ Not built | Tasks are stored in the browser |

#### 3. Worked example
Leo reviews the credentialing checklist.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Page opens | Types "audit" in the search box | **Only Admin tasks matching it are listed. There is no workflow switcher, and no deadline or stage column shows** |
| 2 | He reads the row | Looks at ORGANIZATION | **It reads Demo Mantra Care, whatever the intended organization** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Platform Admin | When I manage platform-wide compliance work, I want one table of corporate tasks by scope and role, so that I can see what is open. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** `/admin/tasks`, **then** only Admin-scope tasks are listed, with no STAGE or DEADLINE column. |
| F-1-2 | **Given** any Admin task, **then** ORGANIZATION shows "Demo Mantra Care". |
| F-1-3 | **Given** a signed-in user with any clinic role, **when** they open `/admin/tasks`, **then** the page opens. |

### F-2: Single-step Admin task & template composer

#### 1. What it does
**New Task** (on `/admin/tasks`) and **New Template** (on `/admin/task-templates`) open a single-step drawer (replacing the former two-step Task Studio). The drawer takes a title, description, **Admin Control** scoping (`Industries`, `Services`, `Users`), **Category**, inline **Resources**, and inline **Checklists** (with a 3-dots menu available from the start for multi-select `Description`, `HTML`, `File`, `Image`, `Video`, `URL`, and `Resources Library`). On `/admin/tasks`, the drawer also includes **Assignee** (`All Users`, `Client Portal`, or `Permission / Role` — expanding into individual per-user Task IDs on save) and **Popup** settings (`Popup` vs `Non-Popup`). On `/admin/task-templates`, Assignee and Popup settings are omitted so templates stay user-agnostic.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Admin Control scoping | Rules | Scope by Industries, Services, and Users via `AdminControlAccordion` | ◐ Simulated | The scope is stored and shown in the table. It routes within local browser state (G5-M-02) |
| F-2.2: Assignee & per-user Task IDs | Picker, Rule | On `/admin/tasks`, Assignee selects `All Users`, `Client Portal`, or `Permission / Role`. Saving expands targets into individual Task IDs per matching user. Omitted on `/admin/task-templates` | ◐ Simulated | Local expansion in `tasksStore.ts`. Decision needed: D-105 |
| F-2.3: Popup settings | Toggle | On `/admin/tasks`, sets whether the corporate task displays as a **Popup** (`Popup` / `Non-Popup`). Omitted on `/admin/task-templates` | ● Works | |
| F-2.4: Important and Observers | Toggle, picker | **Mark as Important** is a star toggle. **Observers** picks team members or contacts by role or category, with a searchable multi-select | ● Works | |
| F-2.5: Inline Checklists & Resources | Builder | Single-step inline **Resources** and **Checklists** sections replace Task Studio. Each checklist item exposes a 3-dots menu from the start to multi-select `Description`, `HTML`, `File`, `Image`, `Video`, `URL`, and `Resources Library` | ● Works | 1MB file limit and http/https URL check |
| F-2.6: Task code | Rule | `TSK-` plus task count plus 101 | ◐ Simulated | A code can repeat after a delete (G5-E-23) |
| F-2.7: Template parity | Rule | `/admin/task-templates` shares the same composer, Categories, Resources, and Checklists, but omits Assignee and Popup settings | ● Works | |

#### 3. Worked example
Leo rolls out a credentialing checklist.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Configure step | Sets a Healthcare scope, keeps **Lead Physician**, turns on **Mark as Important**, adds observers | **Only roles for that industry are offered** |
| 2 | Studio step | Adds two items and saves | **The task appears in the admin table with its scope. It does not appear in any clinic inbox** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Platform Admin | When I roll out a standard checklist by industry and role, I want quick scoping and deliverable authoring, so that I need no deadline for it. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** a Healthcare scope, **then** the role list is limited to that industry's roles. **When** the scope is cleared, **then** all roles show. |
| F-2-2 | **Given** admin mode, **then** Workflow Pipeline, Deadline, Target Time and Repeat are not shown, **Next** does not ask for a workflow, and the saved task has no deadline or recurrence. |
| F-2-3 | **Given** Task Studio, **when** there is no item or a URL is not http or https, **then** the task is not saved. |

### F-3: Task detail and sharing

#### 1. What it does
`/admin/tasks/:taskId` is meant to show the Overall Completion ring, **View Breakdown**, **Share** and **Delete**, without the deadline. A task that fails the "assigned to me" test is sent to the edit drawer before the page renders, so Leo cannot normally reach it.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Manager detail page | Page | Overall Completion, per-person breakdown, stage badge, Share, Delete | ◐ Simulated | Unreachable for normal Admin tasks (G5-E-19). Decision needed: D-108 |
| F-3.2: Auto-complete | Rule | Completes when all responsible people finish all items and raises a "Task Completed" notice | ● Works | The notice has no recipient (G5-E-29). Decision needed: D-107 |
| F-3.3: Share by SMS, WhatsApp or Email | Channels | Success toast | ◐ Simulated | Nothing is sent (G5-E-24) |
| F-3.4: Share to Client Portal | Channel | Posts the task title, stage and link into a patient's Companion chat | ◐ Simulated | It can put an internal Admin task in a patient chat (G5-E-26). Decision needed: D-106 |
| F-3.5: Delete from the detail header | Permission | Shown on the admin path | ◐ Simulated | Otherwise depends on the creator's display name containing "admin" (G5-E-25). Decision needed: D-21 |

#### 3. Worked example
Leo shares a task.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | The detail page is open | Presses **Share**, **Client Portal**, selects Sarah Johnson | **The internal task's title, stage and link arrive in Sarah's chat** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Platform Admin | When several clinics owe items on one rollout, I want a per-person breakdown, so that I see who is pending. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** an Admin task not assigned to the user, **when** its detail link opens, **then** the edit drawer opens, not the manager page. |
| F-3-2 | **Given** Share then Client Portal on an Admin task, **when** it is sent, **then** the message is posted to the patient's chat. |
| F-3-3 | **Given** every responsible person has finished, **then** the task is Completed. |

### F-4: Admin Resources Library and product boundaries

#### 1. What it does
`/admin/resources` provides the platform-wide Resources Library with **Admin Control** scoping (`AdminControlAccordion`), a **SCOPE** column, separate **RESOURCE NAME** and **DESCRIPTION** columns, **HTML** block support, and a searchable/creatable **Category** dropdown. Meanwhile, Admin tasks stay isolated from patient lists unless explicitly shared, and corporate tasks scope to matching clinics/users.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Admin Resources Library | Page | Lists scoped shared resources (`File`, `Video`, `Image`, `URL`, `HTML`) with **RESOURCE NAME**, **DESCRIPTION**, **SCOPE**, **TYPE**, **CATEGORY**, **FILE / LINK**, and **ADDED BY** columns | ● Works | Separate Name & Description columns; no icon capsules in table cells |
| F-4.2: Admin Control & Categories | Drawer | **Add Resource** drawer includes `AdminControlAccordion` scope rules, dynamic source input per type (including HTML block), and a searchable/creatable Category dropdown | ● Works | Categories created by the user persist for reuse |
| F-4.3: Patient firewall | Rule | Admin tasks never appear in a patient's list and a direct link shows **Task Not Available** | ● Works | See F-3.4 for the share leak (G5-A-12) |
| F-4.4: Overdue exemption | Rule | The overdue scan skips Admin tasks | ● Works | They have no deadline |
| F-4.5: Delivery to clinic My Tasks | Hand-off | Role-targeted tasks arrive in matching staff's My Tasks | ◐ Simulated | Expanded locally per user via `tasksStore.ts` (G5-M-02). Decision needed: D-105 |
| F-4.6: Clinic tasks stay out of Admin | Rule | Tasks made in Client never show here | ● Works | |

#### 3. Worked example
A patient opens an Admin task link.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Link to an Admin task | Opens `/patient/tasks/<id>` | **Task Not Available with Return to My Tasks. No task content shows** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Platform Admin | When I create internal governance tasks, I want them hidden from patients, so that audit and billing memos never leak. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** an Admin task, **then** it is not listed in `/patient/tasks` and its link shows Task Not Available. |
| F-4-2 | **Given** an Admin task past any date, **then** no overdue alert is raised. |
| F-4-3 | **Given** a role-targeted Admin task, **then** no clinic My Tasks list receives it. |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Corporate tasks table & Task Templates | F-1.1 – F-1.10 | ● / ◐ / ○ | Separated `/admin/tasks` and `/admin/task-templates`; organization is fixed text; no role check. |
| F-2 | Single-step Admin task & template composer | F-2.1 – F-2.7 | ● / ◐ | Scoping, per-user Task IDs, Popup toggle, and inline Resources/Checklists work locally. |
| F-3 | Task detail and sharing | F-3.1 – F-3.5 | ● / ◐ | Detail is unreachable; share can leak. |
| F-4 | Admin Resources Library & boundaries | F-4.1 – F-4.6 | ● / ◐ | `/admin/resources` with scope, HTML & creatable categories works; patient firewall holds. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Platform Admin | See corporate tasks by scope and role | F-1 |
| 2 | Platform Admin | Roll out a checklist by industry and role | F-2 |
| 3 | Platform Admin | See who is pending on a rollout task | F-3 |
| 4 | Platform Admin | Keep internal tasks away from patients | F-4 |

## 4. Roles and access (as built)

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Any signed-in user | Open `/admin/tasks`, create, edit, complete and delete Admin tasks, share them | Nothing |
| Signed-out visitor | Nothing (sent to sign-in) | Everything |
| Patient | Nothing here | Admin task content (lock screen) |

The earlier PRD names the Platform Administrator and a compliance or security officer and assumes only they reach this page. Decision needed: D-12.

## 5. Metrics and definitions

| Metric | Where | Formula as built |
| :--- | :--- | :--- |
| CHECKLIST | Table | People who finished all items out of people responsible |
| ORGANIZATION | Table | **Hardcoded, formula undefined**: the fixed name "Demo Mantra Care" |
| SCOPE | Table | The saved scope name or industry list |

## 6. Cross-module journeys this module appears in

| Journey | Step | What happens as built |
| :--- | :--- | :--- |
| Patient portal ↔ Appointments / Invoices | Admin task visibility for patients | Hidden from the list and blocked by link. Share to Client Portal can still post one into a chat. |

Full journey: see Journeys page.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-12 | Who may open `/admin/*` and must permissions block direct URLs? | F-1.9 |
| D-21 | Who may delete a task from the detail header? | F-3.5 |
| D-105 | Should Admin role-targeted tasks appear in clinic My Tasks, should they target organizations, and keep or drop the STAGE column? | F-1.2, F-1.8, F-2.2, F-2.3, F-4.3 |
| D-106 | Is Client Portal share disabled for Admin tasks? | F-3.4 |
| D-107 | Who receives each task notification? | F-3.2 |
| D-108 | What does Mark Completed mean and how does a creator reach Overall Completion? | F-1.5, F-3.1 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-04 | Updated for single-step drawer (inline Resources & Checklists replacing Task Studio), per-user Task ID expansion for All Users / Roles, separate `/admin/task-templates` (without Assignee or Popup settings), and `/admin/resources` with Admin Scope. |
| 2026-11-14 | Updated to the task UI changed on 2026-11-13 and 2026-11-14 (workflow pipeline and Workflow switcher removed in Admin, role picker under Task Responsible). |
| 2026-11-14 | Rewritten to describe the prototype as built. Added status marks, roles, metrics, journeys and decisions. |
| 2026-11-12 | First version. |
