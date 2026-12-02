---
title: "Global Automation Engine, Flow Canvas UI & Node Specifications"
product: "client"
module: "automation"
route: "/automation"
status: "In Review"
build_status: "Partly simulated"
created_date: "2026-11-10"
last_updated: "2026-12-02"
---

| Product | CLIENT |
| Module | AUTOMATION |
| Route | `/automation` |
| Status | In Review |
| Build status | Partly simulated |
| Created | 2026-11-10 |
| Last updated | 2026-12-02 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | Visual event-driven rule engine and Flow Builder (`FlowBuilderTab.tsx` inside `AddAutomationDrawer.tsx`, `StepDetailDrawer.tsx`, `StepParametersFields.tsx`, and `ruleEngine.ts`) connecting Process, Client, Appointment, Invoice, Call, and Task lifecycle triggers to Logic, CRM Entity, Task, Billing, Template Messaging, Assignment, and Webhook nodes. |
| **Who uses it** | Practice Admin (monitors rules, KPI capsules, and health) and Care Coordinator (authors and maintains multi-step flows). Stage automations created on **Workflows** share the same rule store. |
| **Where you start it** | The route `/automation` (under `CUSTOMIZATIONS`) or a deep link; there is no sidebar link yet (`D-08`). Stage automations authored in **Workflows** also appear here. |
| **Where the result goes** | Updates stages (`Processes`, `Appointment`, `Invoice`), creates Contacts, Appointments, Processes, Duplicated Processes, Tasks (with Checklists & Resources), idempotent Invoices, token-merged Documents, field mutations, staff assignments, template dispatches, in-app push notifications, and webhook payloads, with `StageMove` and activity audit entries. |
| **How real is it** | 5 features work, 4 are partly simulated, 0 are not built. See the legend below. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| Client (Workflows) | Workflow Designer & Stage Entry | Shares the unified Visual Flow Builder (`FlowBuilderTab`), step parameter drawer (`StepDetailDrawer`), and stage movement timeline across entity workflows and Global Automations. | [View Workflows](/client/workflows) |
| Client (Tasks) | Tasks Queue & Deliverables (`Tasks by me` / `My Tasks`) | `tasksStore.ts` emits `task.created` and `task.updated` events to `eventBus` for **Task** triggers; **Create Task** (`create_task`) mirrors `TaskQuickCreateDrawer` settings including `Mark as Important`, `Inherit from Previous Node` (`Team Member` / `Contact`) / `Choose Responsible`, `Choose Observers` / `Inherit from Previous Node`, relative schedule, recurrence, direct `Resources & Files`, and multiple named checklists (`Checklists & Resources`). | [View Tasks](/client/tasks/tasks-by-me) |
| Client (Chats) | Multi-Channel Templates & Integrations | **Send WhatsApp**, **Send SMS**, and **Send Email** nodes draw connected accounts and approved message templates directly from `Settings > Integrations` and `Chats > Template Builder`. | [View WhatsApp](/client/chat/whatsapp) |
| Client (Invoices) | Billing Invoices & Appointments | Lifecycle events (`appointment.created/updated`, `invoice.created/updated`) fire Global Automation rules; **Generate Invoice**, **Generate Document**, **Create Appointment**, **Send Payment**, and **Send Invoice** update billing and calendar state idempotently. | [View Invoices](/client/invoices) |
| Client (Appointments) | Events and stage moves | `appointment.created` / `appointment.updated` triggers and **Create Appointment** / **Update to stage** nodes read and update appointment records and stages. | [View Appointments](/client/appointments/list) |
| Client (Clients) | Contact creation & profile updates | **Create Contact** (`create_contact`) replaces legacy `Create Client`, using dynamic contact categories and falling back blank attributes to trigger payloads. | [View Clients](/client/clients) |
| AI Receptionist | Check-in events | Patient check-in emits check-in events; check-in rule persistence remains guarded by rule loading (`D-113`). | [View Scheduled Check-in](/ai-receptionist/checkin/scheduled) |

## 1. Module Summary

### The story in one minute

Practice Admin opens `/automation` and sees four clickable KPI capsules (`TOTAL AUTOMATIONS`, `ACTIVE`, `RUNS THIS WEEK`, `FAILED`), filter presets (`All Rules`, `Active`, `Paused`, `Failed`), and the Rules Table. Pressing **`+ New Rule`** opens `AddAutomationDrawer.tsx` (`88vw`) on **Select Trigger**. They pick an event trigger (e.g., `Invoice Created`) and click **`Proceed to Add Actions →`**. The sidebar locks onto **Add Actions**—clicking the Start crystal node on the canvas no longer jumps the sidebar back to triggers unless they deliberately click **`← Change Trigger`**. They add crystal action nodes (`248×92` cards with `CrystalOrbIcon` and a single dynamic subtitle pill, free of `TRIGGER`/`ACTION` chips or raw step IDs), wire **Condition** `Case N` / `Else` port dots directly to target nodes without empty placeholder cards, double-click any node to configure flat parameters in `StepDetailDrawer` (`onlyParameters` mode) and save with the dark crystal **`Save Changes`** button.

### What is real and what is not

- **Real in the prototype:** the `/automation` registry with 4 clickable KPI capsules, search and filter presets, inline status toggle, delete with confirmation, scoped product rules, crystal-card Flow Builder (`FlowBuilderTab.tsx`) with locked trigger sidebar (`← Change Trigger`), double-click `StepDetailDrawer` (`onlyParameters`), Condition port-dot branching (`Case N` + `Else` without `empty-branch` boxes), Undo/Redo/Zoom/Fit/Hand Tool/`Tidy Up`, inline `[+]` edge insertion, cycle checking (`isStepAncestor`), all 6 trigger groups (`Process`, `Client`, `Appointment`, `Invoice`, `Call`, and `Task` `.created` / `.updated` + filters), `Create Contact` (replacing `Create Client`), `Duplicate Process`, `Create Task` (mirrored parameter drawer with `Inherit Assignee Type`, `Choose Responsible`, `Mark as Important`, `Choose Observers`, and `Checklists & Resources`), `Generate Invoice` (idempotent), `Generate Document` (entity-scoped), `Send Payment` / `Send Invoice`, `Send WhatsApp` / `Send SMS` / `Send Email` (with `Select Sender` & template pickers), `Send App Notification` (`send-app-notification`), `Field Update`, `Assign Responsible` (`MultiSelectDropdown` + `Round Robin` / `Random`), `Webhook` with URL preview, `Update to stage` (`End current process before moving`), and `ruleEngine.ts` idempotency (`${recordId}:${rule.id}:${event.id}`), loop guard (`MAX_CHAIN_DEPTH = 10`), and entity target validation.
- **Simulated:** `Runs this week` capsule semantics (`D-99`), browser-simulated `Wait / Delay` timers and `Parallel Branches` concurrency (`D-110`), check-in rule persistence on reload (`D-113`), and unimplemented action runners in `ruleEngine.ts` such as `Create Task` (`D-110`).
- **Not built:** a dedicated sidebar item under `CUSTOMIZATIONS` (`D-08`), a rule execution audit log drawer with per-run count/success rate columns (`D-99`), role-based access gating on `/automation` (`D-17`), and Draft rule save toggle (`D-113`).

### Journey position

```
Event (Process / Client / Appointment / Invoice / Call / Task) ─▶ ruleEngine.ts (Idempotency & Loop Guard) ─▶ Trigger Filters ─▶ Condition / Branching ─▶ CRM / Billing / Template / Assignment / Webhook Nodes ─▶ StageMove Audit & Cascade
```

## 2. Feature Requests

### F-1: Global Automated Rule Registry, KPI Capsules & Runtime Safeguards

#### 1. What it does
Manages all organization-scoped automation rules from `/automation` with real-time health monitoring and loop-safe event execution via `ruleEngine.ts`:
- **4 Filterable KPI Capsules:** `TOTAL AUTOMATIONS`, `ACTIVE`, `RUNS THIS WEEK`, and `FAILED` (`All healthy` / `Needs action`), each clickable to filter the table below.
- **Filter Presets & Search Bar (`PageTopBar`):** Search by rule name, trigger event, or description; switch presets across `All Rules`, `Active`, `Paused`, and `Failed`; launch **`+ New Rule`**.
- **Rules Table (`TableComponent`):** Displays `Name` (+ subtitle description), `Trigger` (prioritizing `Stage: <stageName>` with event subtitle), `Activity` (run count + last run date), `Last Updated`, and inline `Status` switch toggle. Row click or **`View / Edit Rule`** opens the full Flow Builder drawer; **`Delete Rule`** removes the rule with confirmation.
- **Runtime Execution Engine (`ruleEngine.ts`):** Subscribes to `eventBus` events, matches active rules by normalized event + entity scope + stage/process/monitored-field filters + trigger conditions, enforces **Idempotency** (`${recordId}:${rule.id}:${event.id}`), **Loop Guard** (`visitedRules` + `MAX_CHAIN_DEPTH = 10`), and **Entity Target Validation** (`validateRuleEntityTarget`), executes flattened action branches, logs `StageMove` history with attribution cause, updates `lastRunAt` / `health`, and cascades `${recordType}.entered_stage`.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: KPI Summary Capsules | Metric Row | Displays Total, Active, Runs this week, and Failed rule counts with click-to-filter support | ◐ Simulated | `Runs this week` counts rules run in past 7d rather than total executions; counts include hidden out-of-scope rules (`D-99`) |
| F-1.2: Rules Registry & Status Switch | Data Table | Lists custom client & scoped product rules with instant enable/disable toggle and row actions (`View / Edit Rule`, `Delete Rule`) | ● Works | Disabling pauses evaluation immediately on subsequent `eventBus` events |
| F-1.3: Search and Filter Presets | Search, Chips | Filters rules by name, trigger label, or description across `All Rules`, `Active`, `Paused`, and `Failed` | ● Works | |
| F-1.4: Loop Guard & Idempotency Engine | Runtime Service | Prevents duplicate event firings (`recordId:ruleId:eventId`), blocks circular rule cascades, and enforces `MAX_CHAIN_DEPTH = 10` | ● Works | Invalid entity targets flag the rule as `failed` |
| F-1.5: Stage Move Audit & Cascade | Runtime Service | Records `logStageMove` entries with rule cause and emits `${recordType}.entered_stage` for downstream chained automations | ● Works | Supports Undo metadata on timeline |
| F-1.6: Sidebar Navigation Entry | Navigation | Reachable via `/automation` URL or deep link; no sidebar item exists yet | ○ Not built | Decision needed: D-08 |
| F-1.7: Execution Audit Log Drawer | Drawer | Per-firing execution log drawer and success rate column | ○ Not built | Only `lastRunAt` and aggregate run count are shown. Decision needed: D-99 |
| F-1.8: Role-Based Access Gating | Rule | Restricting `/automation` edits to authorized admin roles | ○ Not built | Any signed-in user can currently add, toggle, or delete rules. Decision needed: D-17 |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin checks `/automation` and enables rule "Booking -> Draft Invoice" | Clicks Status toggle on, then triggers `appointment.created` | **Rule executes idempotently, updates `lastRunAt`, logs run count, and leaves failed count at 0 (`All healthy`)** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Practice Admin | When operating clinic-wide automations, I want centralized status toggles, health alerts, and loop-safe execution, so that patient records never stall or trigger infinite loops. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** a rule's status toggle is switched off, **when** subsequent `eventBus` events arrive, **then** evaluation stops immediately without deleting graph configuration. |
| F-1-2 | **Given** duplicate event delivery (`recordId:ruleId:eventId`) or re-entrant execution (`visitedRules` or `depth >= 10`), **when** `ruleEngine.ts` evaluates the event, **then** it skips execution safely without infinite looping. |

### F-2: Visual Flow Builder Canvas UI, Crystal Nodes & Trigger Lock Behavior

#### 1. What it does
Standardizes how automations are authored inside `AddAutomationDrawer.tsx` (`88vw` slide-over drawer) and `FlowBuilderTab.tsx`:
- **Clean Crystal Glossy Node Cards (`248×92`):** White bordered cards with specular top highlight, circular gradient `CrystalOrbIcon`, bold node title (plus `COND` pill when step conditions are active), delete button (`Trash2`) on non-start nodes, and a single concise **dynamic context subtitle pill** with colored status dot. Legacy `TRIGGER` / `ACTION` badge pills and uppercase raw step-key subtexts (such as `CREATE_PROCESS`) are removed.
- **Two-Stage Sidebar Flow & Trigger Lock Behavior:**
  - New rules open on **Select Trigger** (grouped trigger categories: `Process`, `Client`, `Appointment`, `Invoice`, `Call`, `Task`) with **`Proceed to Add Actions →`** CTA.
  - Once actions mode (`Add Actions` categories: `Logic & Routing`, `Create CRM Entities`, `Records & Billing`, `Communication`, `Data & Assignment`) is active, clicking the canvas Start/Trigger node **does not** switch the left panel back to trigger categories; switching triggers requires clicking **`← Change Trigger`** at the bottom of the left panel.
- **Double-Click Parameter Drawer (`StepDetailDrawer` `35vw`, `onlyParameters={true}`):** Single-clicking selects/highlights a node or drags it; **double-clicking** any canvas node (Trigger, Condition, Wait, or Action) opens its parameter drawer with flat clean inputs and the dark crystal **`Save Changes`** footer CTA (`from-[#181e25] to-[#2c3e50]`).
- **Canvas Controls & Connection Mechanics:** Floating toolbar provides `Undo`, `Redo`, `Zoom In/Out` (`25%`–`200%`), `Max View / Fit to Screen`, `Hand Tool` (`Space` hold/click-drag pan), and dark crystal **`Tidy Up`** (`computeTreeCanvasLayout`). Hovering any Bezier edge reveals `[+]` (**Insert Step Between** searchable menu) and `[Trash2]` (**Delete Connection**, preserving both nodes). Dragging/clicking from a bottom output port dot to another node's top input port connects steps while blocking circular ancestor links (`isStepAncestor`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: Crystal Node Cards | Canvas UI | Renders `CrystalOrbIcon`, clean title, and dynamic subtitle pill without `TRIGGER`/`ACTION` chips or raw IDs | ● Works | Dynamic subtitle reflects live config |
| F-2.2: Locked Trigger Navigation | Sidebar UX | Keeps sidebar in **Add Actions** when clicking canvas Trigger node; requires explicit **`← Change Trigger`** button to swap triggers | ● Works | Prevents accidental palette resets |
| F-2.3: Double-Click Parameter Drawer | Interaction | Double-clicking any node opens `StepDetailDrawer` with `onlyParameters` mode and dark crystal `Save Changes` footer | ● Works | Supports Escape to close |
| F-2.4: Canvas Toolbar & Edge Insertion | Canvas Tools | Provides Undo/Redo, Zoom (`25%`–`200%`), Fit, Hand Tool (`Space`), Tidy Up auto-layout, inline edge `[+]` insertion, and cycle-checked wiring (`isStepAncestor`) | ● Works | Preserves tree hierarchy |
| F-2.5: Save & Entity Target Validation | Rule | Validates `Update to stage` entity match against trigger entity before persisting rule | ● Works | Prevents mismatched cross-entity stage moves |
| F-2.6: Draft Status Toggle | Rule | Saving a rule sets it to `Active`; a dedicated `Draft` save mode is not exposed in the UI | ○ Not built | Decision needed: D-113 |
| F-2.7: Unsaved Changes Confirmation | State | Closing the drawer via Escape or backdrop discards unsaved edits without a confirmation prompt | ○ Not built | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Admin selects `Invoice Created`, clicks **Proceed to Add Actions**, clicks `Create Process`, then double-clicks it | Sidebar stays on Actions even when clicking the Trigger card; double-clicking opens `StepDetailDrawer` | **Admin configures process enrollment cleanly without losing sidebar position, or uses `← Change Trigger` when intentionally changing triggers** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Care Coordinator | When building multi-step flows, I want uncluttered node cards, predictable double-click configuration, and deliberate trigger switching, so that editing never disrupts my action palette. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** a canvas node in `FlowBuilderTab`, **when** rendered, **then** it displays `CrystalOrbIcon`, title, and dynamic subtitle without `TRIGGER`/`ACTION` role chips or raw step-key IDs. |
| F-2-2 | **Given** the sidebar is in **Add Actions** mode, **when** the user clicks the Trigger node on canvas, **then** the sidebar stays in **Add Actions** unless **`← Change Trigger`** is clicked, and double-clicking any node opens `StepDetailDrawer`. |

### F-3: Event Trigger Nodes (`Process`, `Client`, `Appointment`, `Invoice`, `Call`, `Task`)

#### 1. What it does
Every Global Automation begins with one Start Trigger node (`type: "start"`) from `GLOBAL_TRIGGER_CATALOG`, paired with `trigger_config` parameter filtering:
- **Process Triggers (`workflow` indigo orb):** `Process Created` (`process.created`) — fires when a workflow record is enrolled/created; `Process Updated` (`process.updated`) — fires when process fields or stages change.
- **Client Triggers (`user` emerald orb):** `Client Created` (`client.created`) — fires when a new contact/client is added from any intake source; `Client Updated` (`client.updated`) — fires when demographic or custom client attributes change.
- **Appointment Triggers (`calendar` purple orb):** `Appointment Created` (`appointment.created`) — fires when a booking is scheduled; `Appointment Updated` (`appointment.updated`) — fires when time, provider, or stage changes.
- **Invoice Triggers (`receipt` amber orb):** `Invoice Created` (`invoice.created`) — fires when a billing invoice is drafted/created; `Invoice Updated` (`invoice.updated`) — fires when invoice items, amounts, or payment status update.
- **Call Triggers (`phone` blue orb):** `Call Created` (`call.created`) — fires when an inbound or outbound call session starts; `Call Updated` (`call.updated`) — fires when recording, transcript, AI analysis, or disposition updates.
- **Task Triggers (`checksquare` fuchsia orb):** `Task Created` (`task.created`) — fires when a new task is created or assigned via `useTasks().addTask`; `Task Updated` (`task.updated`) — fires when task details, status, stage, deliverables, or assignee are modified via `useTasks().updateTask`, `toggleDeliverable`, or `toggleDeliverableForUser`. (`EVENT_CATALOG.task` also defines `task.assigned`, `task.status_changed`, `task.completed`, and `task.overdue`, while the Flow Builder trigger catalog exposes `task.created` and `task.updated`.)
- **Trigger Behavior & Filtering:** Double-clicking the Trigger node opens `trigger_config` where admins choose the exact event (`created` vs `updated`), optional process/stage filters, product/service/payment-mode filters, monitored fields (`any`/`all` match logic), and optional trigger guard conditions evaluated by `ruleEngine.ts` before any downstream node runs.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Process Triggers | Trigger | `process.created` and `process.updated` with Target Process & Stage scope, monitored fields, and guard conditions | ● Works | Matches process lifecycle events matching selected scope |
| F-3.2: Client Triggers | Trigger | `client.created` and `client.updated` with source/category context, monitored fields, and guard conditions | ● Works | Evaluates on contact/client creation or attribute edits |
| F-3.3: Appointment Triggers | Trigger | `appointment.created` and `appointment.updated` with `appointmentServiceFilter`, provider filter, and stage filters | ● Works | Evaluates when `appointmentService` emits create/update/stage events |
| F-3.4: Invoice Triggers | Trigger | `invoice.created` and `invoice.updated` with `invoicePaymentMode` and stage filters | ● Works | Evaluates when `invoiceService` creates or updates invoices |
| F-3.5: Call Triggers | Trigger | `call.created` and `call.updated` with telephony session context; enables `Caller Intent` mode inside downstream **Condition** nodes | ● Works | Fires on call creation or post-call transcript/analysis update |
| F-3.6: Task Triggers | Trigger | `task.created` and `task.updated` emitted by `tasksStore.ts`; `ruleEngine.ts` evaluates matching rules and `validateRuleEntityTarget` resolves `DEFAULT_ENTITY_PROCESSES.task` | ● Works | Skips client stage sync for `recordType === "task"` |
| F-3.7: Check-in Trigger Guard | Rule | Legacy check-in rules remain filtered when rules load from storage | ◐ Simulated | Decision needed: D-113 |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Clinic creates rule triggered by `Appointment Updated` with stage filter `Completed` | Configures `Appointment Updated` filter to `Completed`, saves, and completes an appointment | **Trigger passes stage & condition filters and fires downstream billing/document nodes** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Practice Admin | When connecting CRM modules, I want entity-specific Created and Updated triggers with inline field and stage filters, so that automations only run on qualifying events. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** any of the 6 trigger categories (`Process`, `Client`, `Appointment`, `Invoice`, `Call`, `Task`), **when** configured with `.created` or `.updated` and filters, **then** `trigger_config` persists and `ruleEngine.ts` evaluates matching events accurately. |

### F-4: Logic & Routing Nodes (`Condition`, `Wait / Delay`, `Update to stage`, `Parallel Branches`, `End Workflow`)

#### 1. What it does
Controls branching, timing delays, and record stage transitions across the flow graph:
- **Condition (`condition`, cyan orb, `Split`):**
  - *Canvas UI:* Displays dynamic summary (`<N> Case(s) + Else`) and renders individual circular **output port dots** directly at the bottom of the Condition node with compact white/dark pill labels (`Case 1`, `Case 2`, ..., `Else`)—**empty dashed `Case`/`Else` placeholder boxes (`empty-branch`) are omitted** so users wire edges directly from each Case/Else dot to target action nodes (or click a dot to select that branch before clicking an action in the sidebar).
  - *Configuration UI:* Flat `Condition Cases` drawer with **`+ Add Case`** (dark crystal pill), editable Case Name badges, per-case delete button, **`Condition #N`** rows supporting **`Standard Field`** (with **`Browse Registry`** `FieldRegistry` modal + operator + static or **`Dynamic Field`** comparison value) or **`Caller Intent`** (when call trigger active), per-rule **`AND` / `OR`** connector toggle, **`+ Add Condition`** (`#1456f0` action pill), and **`+ Add Another Case`**.
  - *Runtime Behavior:* `ensureValidBranches` guarantees valid `Case 1..N` + `Else` branch structures; `evaluateCondition` tests operators (`Equal To`, `Not Equal To`, `Contains`, `Not Contains`, `Starts With`, `Ends With`, numeric `>` / `<` / `>=` / `<=`, `Is Empty`, `Is Not Empty`, normalized source matching, and dynamic secondary field comparison). Matching cases execute their connected branch steps; unmatched records route down `Else`.
- **Wait / Delay (`wait`, slate orb, `Clock`):**
  - *UI & Behavior:* Subtitle shows `Wait <delayValue> <delayUnit>`. Drawer configures numeric quantity (`Wait Quantity / Value`) and unit (`Seconds`, `Minutes`, `Hours`, `Days`, `Weeks`, `Months`) with a live summary card.
- **Update to stage (`update_to_stage` / `update-stage`, violet orb, `Workflow`):**
  - *UI & Behavior:* Subtitle displays `<ProcessName> → <StageName>` or `<Entity> → <StageName>`. Drawer configures target Entity (`Processes`, `Appointment`, `Invoice`), Process, Stage, an optional **`End current process before moving`** switch (`stepEndCurrentProcess`), and stage-specific Required/Optional fields with inline field pickers. At runtime, `ruleEngine.ts` resolves the target entity record, calls `moveClientToStage` / `appointmentService.moveToStage` / `invoiceService.moveToStage`, logs a `StageMove` entry (`logStageMove`), and triggers a cascaded `.entered_stage` event.
- **Parallel Branches (`parallel`) & End Workflow (`endworkflow` / `end`):**
  - *UI & Behavior:* `parallel` fans out concurrent execution branches (add/remove branch with minimum 2 branches); `end` terminates active workflow execution (`"Terminate workflow execution"`).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Condition | Step | Multi-case `Standard Field` / `Caller Intent` rules, `AND`/`OR` logic, `Case N` & `Else` output dots directly on node (no `empty-branch` boxes); `evaluateCondition` routes first matching branch or `Else` | ● Works | Supports `FieldRegistry` modal and dynamic field comparison |
| F-4.2: Wait / Delay | Step | Configures numeric quantity + unit (`Seconds` to `Months`) with live summary card | ◐ Simulated | Durable server-side timer scheduling is simulated in the browser prototype (`D-110`) |
| F-4.3: Update to stage | Step | Entity (`processes`/`appointment`/`invoice`), Process, Stage, `End current process before moving` (`stepEndCurrentProcess`), stage fields; moves record stage, logs `StageMove`, cascades `.entered_stage` | ● Works | Validated on save against trigger entity |
| F-4.4: Parallel Branches | Step | Fans out 2+ independent `branches[]` on canvas with add/remove branch controls | ◐ Simulated | Prototype executes branches in JS sequence rather than distributed workers (`D-110`) |
| F-4.5: End Workflow | Step | Terminates active branch execution (`"Terminate workflow execution"`) | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Triage condition routes VIP invoices separately | Adds `Condition` (`Case 1`: `Invoice Amount > 500`), drags edge from `Case 1` dot to `Create Task` and edge from `Else` dot to `Send Email` | **High-value invoices spawn an urgent review task via Case 1; all others receive standard email via Else without cluttered empty branch boxes** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Practice Admin | When designing conditional routing, timing delays, and stage transitions, I want direct dot-to-node branching, crisp condition builders, and cross-entity stage updates, so that flows log and cascade cleanly. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** a Condition node on the canvas, **when** rendered, **then** it shows labeled output port dots (`Case N` + `Else`) directly on the node card without generating `empty-branch` dotted placeholder boxes, and supports full case/condition editing in `StepDetailDrawer`. |
| F-4-2 | **Given** an `Update to stage` node and a matching event, **when** executed, **then** `ruleEngine.ts` moves the record in its matching entity service (`Client`, `Appointment`, or `Invoice`), records a `StageMove`, and emits `${recordType}.entered_stage`. |

### F-5: Create CRM Entities — `Create Contact`, `Create Appointment`, `Create Process` & `Duplicate Process`

#### 1. What it does
Creates or duplicates core CRM records inside an automation flow using live field registry and store schemas:
- **Create Appointment (`create_appointment` / `create-appointment`, teal orb, `Calendar`):**
  - *UI & Behavior:* Subtitle displays `Appt: <serviceName> • <offset> <unit> <after|before>`. Configures `Service / Appointment Type` (from `MOCK_SERVICES` with fee), `Appointment Title` (with inline `<Sliders />` field picker & clear icon), logical **Appointment Schedule** (`Time Amount`, `Time Unit` [`Hours`, `Days`, `Business Days`, `Weeks`], `Timing` [`After`/`Before`], and `Relative To` reference anchor: `Client Created`, `Process Enrolled Date`, `Stage Entered Date`, `Automation Execution Time`, or custom `Field Token`), `Location / Method` (`In-Person Clinic`, `Telehealth / Video Call`, `Phone Call`), and `Assigned Provider / Staff`. Resolves the baseline date at runtime and books the CRM appointment.
- **Create Contact (`create_contact` / `create-contact`, sky orb, `User`) *(replaces removed `Create Client`)*:**
  - *UI & Behavior:* Subtitle displays `Type: <contactType>`. Configures dynamic **Contact Type** from `getContactCategories()` (`Lead`, `Client`, `Supplier`, `Vendor`, custom admin categories; live-synced via `CONTACT_CATEGORIES_EVENT`) and Contact (`"client"`) fields scoped by organization + category, grouped into **Required Fields** (`name`, `phone`, custom required fields) and collapsible **Optional Fields** (`email`, `location`, `country`, category-specific attributes) using `renderFieldCardsList` with inline `<Sliders />` token pickers. Any blank fields automatically fall back to matching values from the triggering payload when creating the CRM Contact record.
- **Create Process (`create_process` / `create-process`, purple orb, `Workflow`):**
  - *UI & Behavior:* Subtitle displays `Enroll in <processName>`. Selects target Client Workflow Process and Stage, then renders stage-required and optional Process fields (`renderProcessFieldsCardList`) with inline variable pickers. Creates and enrolls a process record at the configured stage upon execution.
- **Duplicate Process (`duplicate_process` / `duplicate-process`, indigo orb, `Copy`):**
  - *UI & Behavior:* Subtitle displays `Duplicate to <processName> • <stageName>`. Resolves the **Source Process** (locked read-only badge card when stage-scoped, or configurable `Source Process (from Trigger)` dropdown in global scope), selects **Choose Target Process** and **Choose Target Stage**, displays a **Copied Shared Fields** card with `<N> auto-copied` badges for overlapping field keys, and renders **Unique Fields for Target Process** via Required/Optional field cards (or an explanatory banner when all fields match). At runtime, creates the target process record in the selected stage, auto-copies all matching field values from the trigger process record, and applies configured unique field values.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-5.1: Create Appointment | Step | Teal orb (`Appt: <Service> • <Offset>`); Service selector, Title + token picker, relative schedule anchor & offset, Location/Method, Assigned Provider; computes relative datetime and creates CRM Appointment | ● Works | |
| F-5.2: Create Contact | Step | Sky orb (`Type: <contactType>`); replaces removed `Create Client`; dynamic Contact Type (`getContactCategories()`), Required & Optional category-scoped fields (`<Sliders />` inline pickers), auto-fills blank fields from trigger payload | ● Works | Syncs live via `CONTACT_CATEGORIES_EVENT` |
| F-5.3: Create Process | Step | Purple orb (`Enroll in <Process>`); Client Process, Stage, Required & Optional stage fields (`<Sliders />` pickers); enrolls contact into chosen process & stage | ● Works | |
| F-5.4: Duplicate Process | Step | Indigo orb (`Duplicate to <Process> • <Stage>`); Source Process context/dropdown, Target Process & Stage, Copied Shared Fields summary (`auto-copied` badges), Unique-only field cards | ● Works | Spawns target process record, auto-copies shared field keys, applies unique fields |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Clinic duplicates an intake process into "Insurance Pre-Auth" | Adds **Duplicate Process** targeting "Insurance Pre-Auth" where 5 patient/insurance fields overlap | **Highlights 5 shared fields as `auto-copied`, prompts only for 2 unique Pre-Auth fields, and spawns the new process with copied intake data** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-5-J1 | Care Coordinator | When onboarding leads or spawning parallel care tracks, I want automations to create contacts, appointments, and duplicated processes, so that staff avoid redundant manual data re-mapping. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-5-1 | **Given** legacy `create_client` is removed, **when** configuring `create_contact`, **then** it dynamically filters fields by `Contact Type` and falls back blank attributes to trigger data at runtime. |
| F-5-2 | **Given** a `duplicate_process` node, **when** Source and Target Processes share field keys, **then** shared keys are excluded from manual forms, summarized in the `auto-copied` card, and auto-copied on execution. |

### F-6: Create CRM Entity — `Create Task` (`create_task` / `create-task`)

#### 1. What it does
Creates structured, deliverable-driven CRM tasks synchronized parameter-for-parameter with the Tasks module (`TaskQuickCreateDrawer`):
- **Task Title & Task Description Card:** Grouped together inside a single bordered section (`Task Title *` required input + `Task Description` textarea). Both inputs place their inline field-picker (`<Sliders />`) and clear (`<X />`) buttons **inside** their respective input/textarea containers (`alignTop` in Description). No standalone `Important` star button is shown above Task Title.
- **Task Responsible Card (`Assignment Source` Dropdown):** Defaults to **`Inherit from Previous Node`** (`responsibleSource === "custom" ? "custom" : "inherit"`), with **`Choose Responsible`** as the second option (replacing `"Custom"`):
  - **`Inherit from Previous Node` (default):** Displays an **`Inherit Assignee Type`** (`inheritResponsibleType`) dropdown with **`Team Member`** (inherits automatically from a previous node such as `Assign Responsible`, or falls back to the triggering record owner) and **`Contact`** (inherits the Contact automatically from the triggering record or a previous `Create Contact` step).
  - **`Choose Responsible`:** Switch between **Team Members** (`Role` filter + multi-select `Select Members` + **`Assignment Strategy`**: `Round Robin — Rotate evenly across selected members` or `Assign All Selected — Create individual tasks per member`) and **Contacts** (`Category` filter + multi-select `Select Contacts`).
- **Mark as Important Toggle (`isImportant` / `taskIsImportant`):** Replaces the removed `Mark Required` (`isRequired`) switch. Renders a `Star` icon toggle card (`"Flags this task with high urgency priority"`) synced with the **Mark as Important** toggle in `TaskQuickCreateDrawer.tsx` (`TaskEntity.isImportant`).
- **Workflow Pipeline Card:** Bordered dropdown selecting from Task pipelines (`entityType === "task"` / `DEFAULT_TASK_PROCESSES`).
- **Schedule Card (Relative Offset Only):** Configures **Deadline Offset** (`number` + `Hours` / `Days` / `Weeks`) and **Target Time** (`<input type="time">`); the `Fixed Date` toggle is removed.
- **Repeat (Recurrence) Card:** Toggle enabling recurring task creation with `Every <N> <Days|Weeks|Months|Years>`, `End Recurrence` (`never` / `count` / `date`), and `Skip weekends`.
- **Observers Card (`Observer Source` Dropdown):** Offers **`Choose Observers`** (replacing `"Custom"`) and **`Inherit from Previous Node`**. When `Choose Observers` is selected, provides `Role` filter, multi-select `Select Observer Members`, and **Observer Strategy** (`Round Robin` or `Assign All Selected`).
- **Checklists & Resources Card (`studioChecklists`, `studioItems`, `taskAttachments`):** Replaces the legacy flat `Task studio deliverables` list with two structured capabilities:
  - **Resources & Files (`taskAttachments`):** Attach files or reference documents directly to the created task via multi-file upload, displayed as removable file name/size chips.
  - **Multiple Checklists (`studioChecklists` + `studioItems`):** Add one or more named checklists (`+ Add Checklist`, editable checklist title e.g. `Checklist #1`, item count badge, delete checklist), and add items inside each checklist (`+ Add Item`). Each checklist item supports title, importance star toggle (`Mark checklist item as important`), **Up / Down** reordering (`moveStudioItem`), delete, description, and resource attachments across all types: **`None`**, **`File`**, **`Image`**, **`Video`**, **`URL`**, and **`HTML Block`** (supporting `Direct Upload` up to 1MB via FileReader or `Online URL` with inline preview).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-6.1: Task Title & Description Card | Form Group | Shared bordered card; inline `<Sliders />` + clear inside Title input & Description textarea (`alignTop`); no `Important` star above Title | ● Works | Substitutes `{{field}}` tokens into created task |
| F-6.2: Task Responsible (`Assignment Source`) | Dropdown | `Assignment Source` (`Inherit from Previous Node` default with `Inherit Assignee Type` `Team Member`/`Contact`, or `Choose Responsible` with Team/Contact filters, multi-select, `Round Robin` vs `Assign All Selected`) | ● Works | Inherits Team Member or Contact from prior nodes, or assigns explicitly |
| F-6.3: Mark as Important & Workflow Pipeline | Toggle, Select | Standalone `Mark as Important` switch (`isImportant`, replacing removed `Mark Required`) + bordered `Workflow Pipeline` selector (`DEFAULT_TASK_PROCESSES`) | ● Works | Synced with `TaskQuickCreateDrawer`; runtime `create_task` executor in `ruleEngine.ts` not yet wired (`D-110`) |
| F-6.4: Schedule & Repeat Recurrence | Form Group | Bordered `Schedule` (`Deadline Offset` + `Target Time`, no `Fixed Date` toggle) + `Repeat (Recurrence)` card (`Every N`, `End Recurrence`, `Skip weekends`) | ● Works | Computes due timestamp relative to trigger execution |
| F-6.5: Observers (`Observer Source`) | Dropdown | `Observer Source` dropdown (`Choose Observers` vs `Inherit from Previous Node`) + Role + MultiSelect + `Observer Strategy` (`Round Robin` / `Assign All Selected`) | ● Works | Attaches or rotates team observers on created task |
| F-6.6: Checklists & Resources | Checklist + Files | Direct `Resources & Files` (`taskAttachments`), `+ Add Checklist` with editable titles & item counts, per-checklist `+ Add Item`, `ChevronUp` / `ChevronDown` reordering (`moveStudioItem`), importance toggle, and `None`/`File`/`Image`/`Video`/`URL`/`HTML Block` item resources | ● Works | Replaces legacy flat `Task studio deliverables` list |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Clinic configures pre-visit insurance check after Lead assignment | Configures `Assign Responsible` followed by `Create Task` with `Assignment Source = Inherit from Previous Node` (`Inherit Assignee Type = Team Member`), `Observer Source = Choose Observers` (`Round Robin`), `Mark as Important = On`, attached intake PDF under `Resources & Files`, and 2 named checklists under `Checklists & Resources` | **Step saves inherited Team Member assignment, rotated observer, high-urgency Important flag, attached task file, and multiple ordered checklists** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-6-J1 | Care Coordinator | When automating staff follow-up tasks, I want full parity with manual task creation including inherited assignees, direct file attachments, and multiple checklists, so that automated tasks match clinic handoff standards. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-6-1 | **Given** `Create Task` parameters in `StepDetailDrawer`, **when** rendered, **then** **Task Title** and **Task Description** share one bordered card with no `Important` star above Title and inline field pickers sit inside both containers. |
| F-6-2 | **Given** **Task Responsible**, **Mark as Important**, **Observers**, and **Checklists & Resources**, **when** configured, **then** **Assignment Source** defaults to `Inherit from Previous Node` with `Inherit Assignee Type` (`Team Member` / `Contact`) alongside `Choose Responsible`, **Mark as Important** replaces `Mark Required`, **Observers** uses `Choose Observers` / `Inherit from Previous Node`, **Schedule** omits `Fixed Date`, **Workflow Pipeline** has a border, and **Checklists & Resources** supports direct `Resources & Files` attachments plus multiple named checklists with reorderable items and all 6 item resource types. |

### F-7: Records & Billing Nodes (`Generate Invoice`, `Generate Document`, `Send Payment`, `Send Invoice`)

#### 1. What it does
Automates compliant financial and clinical paperwork inside flows:
- **Generate Invoice (`generate_invoice` / `generate-invoice`, fuchsia orb):** Selects `Bill for` (`Appointment's service`, `Client's services`, `Choose services` multi-item builder), quantities, discounts (`%`/`$`), `Due in` days, and `Payment mode` (`Bank Transfer`, `Card`, `Cash`, `Insurance-EMI`). Strictly **idempotent per appointment** via `invoiceService.createInvoiceFromAppointment`, writes back `appointment.invoiceId` and `event.data.invoiceId`, or bills client products and logs `activityEngine`.
- **Generate Document (`generate_document` / `generate-document`, blue orb):** Picks Entity dice (`Client`, `Process`, `Appointment`, `Invoice`) showing matching scoped template counts, applies Admin scope badge filtering, picks a template from `getStoredDocumentTemplates()`, sets `Document Title / File Name` with variables (`{client_name}`), and selects `.pdf` or `.docx`. Substitutes all `{var}`/`{{var}}` tokens at runtime and generates invoice PDFs via `generateInvoiceDocument()` or client/entity docs via `saveClientDocument()`.
- **Send Payment (`send_payment` / `send-payment`, green orb):** Configures `Payment Provider / Link Type` (`Stripe Hosted` / `Patient Portal`), `Dispatch Notification Channel` (`WhatsApp & SMS`, `WhatsApp`, `SMS`, `Email`), and optional custom message; dispatches checkout link for the linked invoice via `invoiceService.sendInvoice()`.
- **Send Invoice (`send-invoice` / `send_invoice`, violet orb):** Configures delivery channel (`WhatsApp`, `Email`, `SMS`) and `Attach downloadable PDF invoice statement`; dispatches invoice statement via `invoiceService.sendInvoice()`.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-7.1: Generate Invoice | Step | `Bill for` (`appointment`/`client`/`choose`), dynamic service lines, qty, `%`/`$` discount, `dueDays`, `paymentMode`; calls `invoiceService.createInvoiceFromAppointment` idempotently | ● Works | Links `invoiceId` onto appointment & event context |
| F-7.2: Generate Document | Step | `Entity` dice (`Client`, `Process`, `Appointment`, `Invoice`), scope badge, scoped Template dropdown, Document Name + variables, format (`.pdf`/`.docx`); resolves tokens and saves `StoredClientDocument` or invoice PDF | ● Works | Logs generation to activity timeline |
| F-7.3: Send Payment | Step | Configures `Payment Provider / Link Type` (`Stripe Hosted` / `Patient Portal`), `Dispatch Notification Channel`, and custom message; sends checkout link via `invoiceService.sendInvoice()` | ● Works | |
| F-7.4: Send Invoice | Step | Configures delivery channel (`WhatsApp`, `Email`, `SMS`) and PDF invoice statement attachment toggle; dispatches via `invoiceService.sendInvoice()` | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Appointment enters `Completed` -> `Generate Invoice` -> `Generate Document` (`Invoice`) -> `Send Invoice` | Wires the three billing nodes in sequence after `Appointment Updated` (`Completed`) | **Invoice creates once idempotently, attaches its billing PDF, and dispatches via WhatsApp** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-7-J1 | Billing Specialist | When encounters finish or appointments book, I want idempotent invoice creation, token-merged PDFs, and automated payment link delivery, so that duplicate charges never occur. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-7-1 | **Given** `generate_invoice` runs for an appointment that already has an `invoiceId`, **when** re-triggered, **then** it never produces a second duplicate invoice. |
| F-7-2 | **Given** `generate_document` with a selected Entity and scope, **when** executed, **then** it filters templates strictly by Entity/scope and saves resolved output with tokens substituted. |

### F-8: Communication Nodes (`Send WhatsApp`, `Send SMS`, `Send Email`, `Send App Notification`)

#### 1. What it does
Standardizes compliant, clinic-approved messaging across template-based external channels and in-app push notifications:
- **Send WhatsApp (`whatsapp` / `send-whatsapp`, emerald orb):** Selects **Connected Account** from `getStoredWhatsAppNumbers()`, **Select Sender** (required: `Client` default, or `Static Phone Number` which reveals a required `Phone Number` input), and **Template** from `getStoredTemplates()` with read-only **Template Preview**. Legacy `Select Source` (`Template | Campaign`) and `Website Chat Notification Message` fields are removed.
- **Send SMS (`sms` / `send-sms`, green orb):** Selects **Connected Account** from `getStoredPhoneNumbers()` (`telephonyAdminStore`), **Select Sender** (required: `Client` default, or `Static Phone Number` which reveals a required `Phone Number` input), and **Template** from `getStoredSmsTemplates()` with read-only **Template Preview**. Legacy free-form message box and `Website Chat Notification Message` are removed.
- **Send Email (`email` / `send-email`, pink orb):** Selects **Connected Account** from `getStoredMailboxAccounts()` (`mailboxStore`), **Select Sender** (required: `Client Email` default, or `Literal Email` which reveals a required `Email Address` input), and **Template** from `getStoredEmailTemplates()` with read-only **Subject** and **Body Preview**. Manual rich-text composer fields are removed.
- **Send App Notification (`app_notification` / `send-app-notification`, indigo orb, `Bell`):** Sends an in-app push notification. Configures **Recipient** (required: `Client (Companion App)`, `Assigned Team Member`, or `All Care Team Members`), **Notification Title** (required text input with inline `<Sliders />` dynamic field token picker `{{...}}` and clear button), and **Notification Message** (required textarea with inline `<Sliders />` dynamic field token picker `{{...}}` and clear button). Canvas subtitle displays `appNotificationTitle` when set or `"Configure app notification"`.
- **Runtime Behavior:** Resolves dynamic variables inside the selected template body/subject or notification title/message against the triggering contact/record context and dispatches through the chosen connected WhatsApp, SMS, Mailbox account, or in-app notification target.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-8.1: Send WhatsApp | Step | **Connected Account** (`getStoredWhatsAppNumbers()`) + **Select Sender** (`Client` / `Static Phone Number`) + **Template** (`getStoredTemplates()`) + read-only `Template Preview`; legacy `Select Source`, `Campaign`, and `Website Chat Notification Message` removed | ● Works | Resolves template tokens against triggering record |
| F-8.2: Send SMS | Step | **Connected Account** (`getStoredPhoneNumbers()`) + **Select Sender** (`Client` / `Static Phone Number`) + **Template** (`getStoredSmsTemplates()`) + read-only `Template Preview`; legacy free-form SMS textarea and `Website Chat Notification Message` removed | ● Works | Dispatches via chosen connected SMS number |
| F-8.3: Send Email | Step | **Connected Account** (`getStoredMailboxAccounts()`) + **Select Sender** (`Client Email` / `Literal Email`) + **Template** (`getStoredEmailTemplates()`) + read-only `Subject` & `Body Preview`; manual Email composer fields removed | ● Works | Dispatches via chosen connected Mailbox account |
| F-8.4: Send App Notification | Step | Indigo orb (`Bell`); **Recipient** (`Client (Companion App)`, `Assigned Team Member`, `All Care Team Members`), **Notification Title** + token picker, and **Notification Message** + token picker | ● Works | In-app push notification node in Communication category |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Clinic configures appointment confirmation WhatsApp | Opens `Send WhatsApp`, chooses clinic number `+1 555-0199` under **Connected Account**, keeps **Select Sender** as `Client`, selects approved `Appointment Confirmation` template, inspects body preview | **Step saves cleanly with connected sender account, recipient target, and template ID, preventing ad-hoc unapproved WhatsApp copy** |
| 2 | Clinic sends an urgent reminder to the patient's Companion App | Adds `Send App Notification`, chooses `Client (Companion App)`, enters `"Reminder for {{client_name}}"` as Notification Title and `"Your session starts in 30 minutes."` as Notification Message | **Node saves with token-enabled push title/body and displays the title in the canvas subtitle** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-8-J1 | Practice Manager | When automating patient outreach over WhatsApp, SMS, Email, and Companion App notifications, I want staff restricted to approved templates or structured push notifications with explicit sender/recipient controls, so that brand and compliance rules are always upheld. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-8-1 | **Given** `Send WhatsApp`, `Send SMS`, or `Send Email` in `StepDetailDrawer`, **when** opened, **then** each displays required **Connected Account**, **Select Sender** (`Client`/`Static Phone Number` or `Client Email`/`Literal Email`), and **Template** dropdowns with read-only preview and omits legacy campaign, free-form editors, and website chat notification inputs. |
| F-8-2 | **Given** `Send App Notification` in `StepDetailDrawer`, **when** configured, **then** it requires **Recipient** (`Client (Companion App)`, `Assigned Team Member`, `All Care Team Members`), **Notification Title**, and **Notification Message** with inline dynamic field token pickers. |

### F-9: Data, Assignment & Integration Nodes (`Field Update`, `Assign Responsible`, `Webhook`)

#### 1. What it does
Modifies CRM attributes, distributes ownership across staff, and pushes structured payloads to external systems:
- **Field Update (`fieldupdate` / `field-update`, amber orb, `Sliders`):** Selects Entity (`Processes`, `Appointment`, `Invoice`), Process, and Stage, then configures one or more field update blocks (`Field`, `Operator`, and `Value` with inline `<Sliders />` token picker + clear button; `Clear` operator shows explanatory notice) via **`+ Add Another Field Update`**. At runtime, mutates `event.data[fieldKey]` for each block and logs a `field_update` entry in `activityEngine`.
- **Assign Responsible (`assignhuman` / `assign-responsible`, rose orb, `UserCheck`):**
  - *UI:* Uses **`Assign By`** (`Department & Roles` vs `Team Members`), searchable **`MultiSelectDropdown`** pickers (`Departments` + dynamically role-filtered `Roles`, or `Team Members`) — replacing card blocks and sequence priority drag handles — plus **`Distribution Method`** offering **`Round Robin`** and **`Random`** only (**`Strict Priority` is removed**).
  - *Runtime Behavior:* Evaluates matching staff within the chosen departments/roles or member list, selects an assignee via Round Robin or Random distribution, updates ownership on the triggering record, and exposes that resolved assignee to subsequent steps (including **`Create Task`** configured with `Assignment Source = Inherit from Previous Node`).
- **Webhook (`webhook_trigger` / `webhook`, orange orb, `Webhook`):** Configures `Name`, `Target URL`, dynamic key-value `Parameters` mapped via `SelectFieldsModal` (`{{field_key}}` tokens), and live query-encoded **URL Preview**. At runtime, resolves tokens against event/record context and dispatches an HTTP webhook payload to the external receiver.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-9.1: Field Update | Step | Entity/Process/Stage scope, multi-block Field + Operator + Value (`renderInputTrailingIcons`), `+ Add Another Field Update`; mutates `event.data` / record fields and logs `field_update` timeline activity | ● Works | `Clear` operator displays explanatory notice |
| F-9.2: Assign Responsible | Step | `Assign By` toggle (`Department & Roles` / `Team Members`), searchable `MultiSelectDropdown`, `Distribution Method` (`Round Robin` / `Random`, no `Strict Priority`); assigns owner and passes resolved owner downstream | ● Works | Feeds `Create Task` (`Inherit from Previous Node`) |
| F-9.3: Webhook | Step | `Name`, `Target URL`, key-value `Parameters` (`SelectFieldsModal` variables), live query-encoded **URL Preview**; substitutes variables and dispatches outbound webhook HTTP request | ● Works | |

#### 3. Worked example
| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | New intake lead enters flow with `Assign Responsible` (`Department: Clinical`, `Roles: Intake Specialist`, `Round Robin`) -> `Create Task` (`Inherit from Previous Node`) -> `Webhook` | Configures all three nodes in sequence and enrolls an intake lead | **`Assign Responsible` rotates to the next Intake Specialist, `Create Task` inherits that user, and `Webhook` fires synced URL with `{{client_id}}`** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-9-J1 | Practice Manager | When orchestrating team handoffs and external webhooks, I want searchable multi-select staff pickers, Round Robin/Random routing, field updates, and variable-mapped webhooks, so that external systems and staff stay synchronized. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-9-1 | **Given** `Assign Responsible`, **when** configured, **then** it renders `MultiSelectDropdown` pickers and supports solely `Round Robin` and `Random` without priority card blocks or `Strict Priority`. |
| F-9-2 | **Given** `Webhook` and `Field Update`, **when** configured and executed, **then** `Webhook` previews encoded query parameters with `SelectFieldsModal` tokens and `Field Update` logs every mutated field to `activityEngine`. |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Global Automated Rule Registry, KPI Capsules & Runtime Safeguards | F-1.1 – F-1.8 | ● / ◐ / ○ | Manages rules table, 4 KPI filter capsules, loop guard, idempotency, entity validation, and cascaded stage moves; lacks sidebar link, audit log drawer, and role gating. |
| F-2 | Visual Flow Builder Canvas UI, Crystal Nodes & Trigger Lock Behavior | F-2.1 – F-2.7 | ● / ○ | Crystal node cards (no role chips/raw IDs), locked Trigger sidebar via `← Change Trigger`, double-click `StepDetailDrawer`, and Tidy Up canvas controls. |
| F-3 | Event Trigger Nodes (`Process`, `Client`, `Appointment`, `Invoice`, `Call`, `Task`) | F-3.1 – F-3.7 | ● / ◐ | Process, Client, Appointment, Invoice, Call, and Task `Created` / `Updated` triggers with entity, stage, and monitored-field filters. |
| F-4 | Logic & Routing Nodes | F-4.1 – F-4.5 | ● / ◐ | Dot-branched Condition (`Case N` + `Else` without empty boxes), Wait/Delay, Update to stage (`End current process`), Parallel, and End. |
| F-5 | Create CRM Entities (`Create Contact`, `Create Appointment`, `Create Process`, `Duplicate Process`) | F-5.1 – F-5.4 | ● | Replaces `Create Client` with `Create Contact` and adds relative `Create Appointment`, `Create Process`, and auto-copying `Duplicate Process`. |
| F-6 | Create CRM Entity — `Create Task` | F-6.1 – F-6.6 | ● | Mirrors `TaskQuickCreateDrawer` with grouped Title/Description, Responsible (`Inherit from Previous Node` + `Inherit Assignee Type` / `Choose Responsible`), `Mark as Important`, `Choose Observers`, offset Schedule, and `Checklists & Resources` (file attachments + multiple checklists). |
| F-7 | Records & Billing Nodes | F-7.1 – F-7.4 | ● | Idempotent `Generate Invoice`, scoped/entity-filtered `Generate Document`, `Send Payment`, and `Send Invoice`. |
| F-8 | Communication Nodes | F-8.1 – F-8.4 | ● | Connected Account, `Select Sender`, and approved Template pickers for `Send WhatsApp`, `Send SMS`, and `Send Email`, plus `Send App Notification` push node. |
| F-9 | Data, Assignment & Integration Nodes | F-9.1 – F-9.3 | ● | Multi-block `Field Update`, `MultiSelectDropdown` `Assign Responsible` (`Round Robin` / `Random`), and variable-mapped `Webhook`. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Practice Admin | When operating clinic-wide automations, I want centralized status toggles, health alerts, and loop-safe execution, so that patient records never stall or trigger infinite loops. | F-1 |
| 2 | Care Coordinator | When building multi-step flows, I want uncluttered node cards, predictable double-click configuration, and deliberate trigger switching, so that editing never disrupts my action palette. | F-2 |
| 3 | Practice Admin | When connecting CRM modules, I want entity-specific Created and Updated triggers with inline field and stage filters, so that automations only run on qualifying events. | F-3 |
| 4 | Practice Admin | When designing conditional routing, timing delays, and stage transitions, I want direct dot-to-node branching, crisp condition builders, and cross-entity stage updates, so that flows log and cascade cleanly. | F-4 |
| 5 | Care Coordinator | When onboarding leads or spawning parallel care tracks, I want automations to create contacts, appointments, and duplicated processes, so that staff avoid redundant manual data re-mapping. | F-5 |
| 6 | Care Coordinator | When automating staff follow-up tasks, I want full parity with manual task creation including inherited assignees, direct file attachments, and multiple checklists, so that automated tasks match clinic handoff standards. | F-6 |
| 7 | Billing Specialist | When encounters finish or appointments book, I want idempotent invoice creation, token-merged PDFs, and automated payment link delivery, so that duplicate charges never occur. | F-7 |
| 8 | Practice Manager | When automating patient outreach over WhatsApp, SMS, Email, and Companion App notifications, I want staff restricted to approved templates or structured push notifications with explicit sender/recipient controls, so that brand and compliance rules are always upheld. | F-8 |
| 9 | Practice Manager | When orchestrating team handoffs and external webhooks, I want searchable multi-select staff pickers, Round Robin/Random routing, field updates, and variable-mapped webhooks, so that external systems and staff stay synchronized. | F-9 |

## 4. Roles and access (as built)

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Any signed-in user | Open `/automation`, add, edit, pause and delete rules, including admin-made rules | Nothing |
| Signed-out visitor | Nothing (sent to sign-in) | Everything |

The earlier PRD names the Practice Administrator as the user and says nothing about access. Decision needed: D-17.

## 5. Metrics and definitions

| Metric | Where | Formula as built |
| :--- | :--- | :--- |
| TOTAL AUTOMATIONS | Capsule | Count of all stored rules. Sub-label shows paused count or "all active" |
| ACTIVE | Capsule | Count of rules with the enabled flag |
| RUNS THIS WEEK | Capsule | Count of rules whose last-run time is in the past 7 days (`D-99`) |
| FAILED | Capsule | Count of rules whose health is `failed` (`All healthy` / `Needs action`) |

The capsules count every stored rule, while the table filters product rules by organization scope (`D-99`).

## 6. Cross-module journeys this module appears in

Global Automations react across the appointment, client/contact, process, task, invoice, and call lifecycles, cascading stage moves (`.entered_stage`), generating invoices and documents, emitting `task.created` / `task.updated` events, and dispatching template notifications.

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-08 | Should workflows and automation be merged, and should Automation be a sidebar item with a canvas page? | F-1.6 |
| D-17 | Which roles may edit workflows, automations and forms? | F-1.8 |
| D-99 | What do Runs this week, execution count, success rate and an audit log mean? | F-1.1, F-1.7 |
| D-110 | Which steps must execute with durable server workers vs browser simulation, and how should simulated steps be surfaced? | F-4.2, F-4.4 |
| D-113 | Must once-per-event be persistent, must check-in rules be allowed, and what should a draft rule do? | F-2.6, F-3.6 |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-02 | Added **Send App Notification** (`send-app-notification` / `app_notification`) node in Communication with Recipient (`Client (Companion App)`, `Assigned Team Member`, `All Care Team Members`) and token-enabled Notification Title & Message; added **Select Sender** (`Client` vs `Static Phone Number` for WhatsApp/SMS; `Client Email` vs `Literal Email` for Email) to communication nodes; upgraded **Create Task** section 8 from flat `Task studio deliverables` to **Checklists & Resources** with direct `Resources & Files` (`taskAttachments`) and multiple named checklists (`+ Add Checklist`, `+ Add Item`). |
| 2026-11-27 | Added **Task** triggers (`task.created`, `task.updated` emitted by `tasksStore.ts`, matched in `ruleEngine.ts` and `validateRuleEntityTarget`); updated `Create Task` so `Assignment Source` defaults to `Inherit from Previous Node` with `Inherit Assignee Type` (`Team Member` / `Contact`) alongside `Choose Responsible`, replaced `Mark Required` with `Mark as Important`, and renamed `Custom` observers to `Choose Observers`. |
| 2026-11-27 | Updated for Crystal Node Cards, locked Trigger navigation (`← Change Trigger`), double-click `StepDetailDrawer`, dot-branched Condition cards, `Create Contact` (replacing `Create Client`), `Duplicate Process`, `Create Task` full `TaskQuickCreateDrawer` parity, `Send Payment` / `Send Invoice`, Template-only `Send WhatsApp`/`SMS`/`Email`, `Assign Responsible` (`MultiSelectDropdown`, `Round Robin`/`Random`), `Update to stage` `End current process` switch, and `ruleEngine.ts` safeguards. |
| 2026-11-14 | Added every node and trigger of the rule builder in detail, as built. |
| 2026-11-14 | Rewritten to describe the prototype as built. Added status marks, roles, metrics, journeys and decisions. |
| 2026-11-10 | First version (generated stub). |
