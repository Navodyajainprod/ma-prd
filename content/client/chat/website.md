---
title: "Chats: Website Channel"
product: "client"
module: "chat"
channel: "website"
route: "/chats?channel=website"
status: "In Review"
build_status: "Partly simulated"
created_date: "2026-11-10"
last_updated: "2026-12-02"
---

| Product | CLIENT |
| :--- | :--- |
| Module | CHATS: WEBSITE CHANNEL |
| Route | `/chats?channel=website` |
| Status | In Review |
| Build status | Partly simulated |
| Created | 2026-11-10 |
| Last updated | 2026-12-02 |

## At a glance

| | |
| :--- | :--- |
| **What it is** | Multi-channel **Website** workspace inside **Chats** with a top-bar **Website Channel switcher** (`+ Add channel` / edit), three sub-modes (**Inbox**, **Agent**, **Templates**), a 7-section **Website Channel** setup drawer with an interactive **Widget and Launcher** live preview, single-channel **Website Agent** rules with channel-scoped handoffs, and dedicated **Website Templates**. |
| **Who uses it** | Care Coordinator (reads website threads and uses quick-reply templates). Practice Admin and Practice Manager (create/edit Website Channels, team member avatars, pre-chat rules, and Website Agent rules). No role is checked. |
| **Where you start it** | **Chats** in the sidebar, then **Website** in the channel picker. Pick or create a channel from the **Website Channel dropdown**, or switch between **Inbox**, **Agent**, and **Templates**. |
| **Where the result goes** | Website channel configs (`mantra_website_channels_v1`), Website Agent rules (`mantra_website_agent_rules_v1`), and Website quick-reply templates (`mantra_website_templates`) persist in browser `localStorage`. Inbox conversations use the shared inbox store and simulator. |
| **How real is it** | 1 feature works, 3 are partly simulated, 0 are not built. See the legend below. |

**Build-status legend used on every row of this PRD**

| Mark | Meaning |
| :--- | :--- |
| ● Works | Behaves as described in the prototype. |
| ◐ Simulated | Looks live on screen but uses preset or placeholder data, or only shows a confirmation. |
| ○ Not built | Described so the intent is not lost. Nothing happens in the prototype. |

## Cross-product Summary

| Related product | Feature / change | How it shows up in this product | Link |
| :--- | :--- | :--- | :--- |
| Client (Clients) | Visitor becomes a contact | The simulator finds a client by phone, email or name alone, or creates a session contact (`CL-SIM-<time>`). | [View Clients](/client/clients) |
| Client (Settings / Team) | Channel team members & avatars | **5. Team Members** reads active team members from `teamStore` filtered by active organization, and stores per-channel custom avatars in `customProfiles`. | [View Team Settings](/client/settings/team) |
| Client (Workflows) | Requirement to workflow & stage | Pre-chat requirements and Website Agent rules can reference workflows/stages. Visitor enrollment is not automatic in live runtime. | [View Workflows](/client/workflows) |
| Client (Chats) | Shared inbox & sub-modes | Website uses the shared inbox plus dedicated **Website Channel**, **Website Agent**, and **Website Templates** views. | [View Chats Inbox](/client/chat/chat) |

## 1. Module Summary

### The story in one minute

Priya Nair switches the Chats channel picker to **Website**. In the top bar she sees the active **Website Channel dropdown** (`Main Clinic Website`, `Patient Intake Portal`, plus **+ Add channel**) alongside **Inbox**, **Agent**, and **Templates**. She opens **Edit Website Channel** and walks through the 7 vertically stacked sections while watching the sticky **Live Preview** (**Widget** and **Launcher** modes): she sets the channel name and headline, uploads a chatbot profile picture (which appears in the gradient chat header and the minimized Auto Welcome callout while the launcher button stays an icon), chooses bottom-right position, sets the Pre-chat Form to show after the customer's first message, assigns team members (each auto-assigned one of 2 default portrait avatars with optional custom upload/reset and a **Display name** public alias to hide internal staff names) and turns on **Show available online team members**, configures the **Auto Welcome Message** delay, and restricts **Allowed website** to 1 domain (`0/1` or `1/1`). In **Agent**, every Website Agent rule binds to a single Website Channel and its handoff assignee picker lists only team members added to that channel. In **Templates**, she creates reusable slash-shortcut quick replies (`/welcome`, `/book`) in the dedicated **Website Template** drawer.

### What is real and what is not

- **Real in the prototype (`localStorage`):** Multiple Website Channels (`useWebsiteChannels`), 7-section channel configuration (`Name`, `Appearance & Chatbot Profile`, `Position`, `Pre-chat Form & Routing`, `Team Members`, `Auto Welcome Message`, `Installation & Embed Script`), 1-website restriction per channel, team member assignment with 2 default preset portrait avatars + custom base64 upload/reset + **Display name** public alias, `"Our team is ready to help"` online members preview card, redesigned `308px` rounded Widget/Launcher live preview (gradient header, speech-tail welcome bubble, pill composer footer), single-channel Website Agent rules, channel-scoped handoff member lists, and Website Templates with merge variable picker.
- **Simulated:** Embedded `<script data-key="wk_...">` loading on external sites, visitor presence/IP telemetry, automatic delayed pop-up timing on a live storefront, and live AI/human handoff execution.
- **Not built:** Live hosted CDN widget runtime, real-time visitor co-browsing/IP geo lookup, and server-side webhook delivery.

### Journey position

```
Website Channel (+ Add / Edit) ─▶ 7-Section Config & Live Preview ─┬─▶ Inbox (Visitor Threads)
                                                                   ├─▶ Agent (Single-Channel Rules + Channel Team Handoffs)
                                                                   └─▶ Templates (Slash Quick Replies)
```

## 2. Feature Requests

### F-1: Multi-channel switcher and Inbox threads

#### 1. What it does
Website supports multiple configured channels via a top-bar **Channel Dropdown** (before **Inbox**, **Agent**, and **Templates**) with a **+ Add channel** CTA and per-channel edit action. Selecting **Inbox** shows visitor threads for Website chat.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-1.1: Website Channel dropdown | Dropdown | Switches active Website channel, opens edit drawer, or launches **+ Add channel** | ● Works | Clean single-line items with `+ Add channel` CTA |
| F-1.2: Sub-mode switcher | Segmented | Switches between **Inbox**, **Agent**, and **Templates** | ● Works | Separate views and top-bar actions per mode |
| F-1.3: Website thread list | List | Lists website visitor threads with unread badge | ◐ Simulated | Uses stored/simulator threads |
| F-1.4: Live session card and presence | Card | Show live visitor online status, page URL, and duration | ○ Not built | No hosted widget telemetry |
| F-1.5: Human takeover & resolve | Controls | Pause bot on staff reply and resolve/archive thread | ○ Not built | Stored thread controls only |

#### 3. Worked example
Priya manages two website channels and switches to Inbox.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Website is selected in the channel picker | Opens the channel dropdown and clicks **+ Add channel** | **The 7-section Website Channel drawer opens** |
| 2 | She wants to view visitor chats | Selects **Inbox** in the segmented tabs | **Website visitor threads appear in the inbox** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-1-J1 | Care Coordinator | When visitors message from different clinic sites, I want to switch Website channels cleanly, so that I review the right conversations. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-1-1 | **Given** the Website channel view, **then** the top bar shows the Website Channel dropdown with `+ Add channel` and the `Inbox / Agent / Templates` tabs. |
| F-1-2 | **Given** a website thread, **when** a staff member opens it, **then** the unread count clears. |

### F-2: Website Channel drawer (7-section setup and Live Preview)

#### 1. What it does
Creating or editing a Website Channel opens **WebsiteChannelDrawer** with 7 vertically stacked bordered accordion sections on the left and a sticky **Live Preview** (**Widget** and **Launcher** views) on the right.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-2.1: **1. Name** | Fields | Channel/bot name (`botName`) and headline (`botSubtitle`, e.g. `Online · Ready to help`) | ● Works | Name is shared as chatbot display name; headline shows below name in preview |
| F-2.2: **2. Appearance & Chatbot Profile** | Controls | Chatbot profile image upload (falls back to initials), Primary color presets + hex picker, Theme mode (`Light`/`Dark`), Launcher icon rich library dropdown, and `Hide MantraAssist signature` | ● Works | Launcher button always displays the chosen launcher icon; uploaded bot photo renders in chat header & auto-welcome callout |
| F-2.3: **3. Position** | Grid | Six screen anchor presets (`top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`) | ● Works | Anchors both Widget card and Launcher button in Live Preview |
| F-2.4: **4. Pre-chat Form & Routing** | Form + Select | Toggle `Collect visitor details before chat`, fields (`Full Name`, `Email`, `Phone`, `Requirement`), **`Show form`** timing (`Wait for customer's first message` / `Before the chat starts`), and **`First responder`** (`AI Agent` / `Human Team Member`) | ● Works | Live Preview reflects form timing (`after_first_message` vs `before_chat`) |
| F-2.5: **5. Team Members** | Multi-select + Cards | Assign org team members (`agentQueue`, dropdown shows name + role/email without inline avatars); per-member cards provide **2 default preset portrait avatars** (auto-assigned round-robin), **Upload / Change** custom photo, **Reset** to default avatar, **Display name** input (`Public alias (default: <realName>)` to mask real staff names), and **`Show available online team members`** toggle | ● Works | When enabled and `agentQueue.length > 0`, Widget preview renders `"Our team is ready to help"` with up to 4 circular avatars, emerald online dots, and public display name (full alias if set, or first name) |
| F-2.6: **6. Auto Welcome Message** | Textarea + Select | Editable **Welcome message** and **Show delay** (`Show immediately`, `After 3s`, `After 5s`, `After 10s`, `After 30s`) | ● Works | Displayed in minimized **Launcher** preview as a speech-callout bubble with bot photo, name, and text pointing to the launcher icon |
| F-2.7: **7. Installation & Embed Script** | Snippet + Input | Copyable `<script>` embed snippet (`wk_...`) and **Allowed website** restriction capped at **1 website per channel** (`0/1` or `1/1`) | ◐ Simulated | Enforces max 1 website URL in UI and store; no live hosted script server |
| F-2.8: **Live Preview** | Viewport | **Widget and Launcher** toggle; redesigned `308px` `rounded-[22px]` Widget card (`Light`/`Dark`) with `themeColor` gradient header + radial highlight + online status dot on bot avatar + stacked header avatars (up to 3) + circular close button, subtle gradient body, speech-tail bot welcome bubble, `rounded-2xl` pre-chat form card, and pinned **pill-shaped (`rounded-full`) composer footer** (`"Write a message..."` + circular Send button + `"Powered by MantraAssist"`) | ● Works | Constrained scrollable widget body (`4px` `.scrollbar-thin-clean` scrollbar); fallback header subtitle `"Online · Typically replies in minutes"` |

#### 3. Worked example
Priya configures a new Website Channel.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Section 5 Team Members | Selects 2 team members, picks a preset or uploads a custom avatar, sets a public **Display name** alias (e.g. `"Care Desk"`), and enables **Show available online team members** | **Live Preview shows `"Our team is ready to help"` with their circular portraits, online dots, and public display aliases instead of internal names** |
| 2 | Section 7 Installation | Adds `https://clinic.com` to **Allowed website** | **Counter shows `1/1` and adding a second website is blocked until removed** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-2-J1 | Practice Admin | When setting up a Website Channel, I want to configure branding, preset/custom team avatars, public display aliases, welcome delay, and the allowed website in one drawer with live preview, so that the widget matches our site and protects staff privacy. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-2-1 | **Given** `WebsiteChannelDrawer`, **then** it displays 7 vertically stacked sections (`Name`, `Appearance & Chatbot Profile`, `Position`, `Pre-chat Form & Routing`, `Team Members`, `Auto Welcome Message`, `Installation & Embed Script`). |
| F-2-2 | **Given** 1 website is already added under **Allowed website**, **then** the user cannot add a second website without removing the existing one (`1/1`). |
| F-2-3 | **Given** the minimized **Launcher** preview, **then** the launcher button shows only the selected icon while the adjacent welcome bubble displays the uploaded chatbot image, channel name, and welcome message. |
| F-2-4 | **Given** team members added in **5. Team Members**, **when** no custom photo is uploaded, **then** one of the 2 default preset portrait avatars is used (with `Reset` available for custom uploads), and setting a **Display name** alias replaces the member's real name in the redesigned Widget Live Preview. |

### F-3: Website Agent rules (single-channel and channel-scoped handoffs)

#### 1. What it does
Under **Website → Agent**, admins manage Website AI Agent rules in a plain-text table and create/edit them in **WebsiteAgentDrawer**.

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-3.1: Plain-text Rules Table | Table | Plain-text rows (`NAME`, `WEBSITE CHANNEL`, `TRIGGER`, `REPLY MODE`, `HANDOFF CONDITIONS`, `RESOLVE`) with search and `+ New Rule` | ● Works | Uses `TableComponent` with smooth horizontal chevron scroll |
| F-3.2: Single-channel binding | Select | **Connected Website Channel** requires selecting a single Website Channel (`All Website Channels` option removed) | ● Works | Rules, requirements, and team members scope strictly to that channel |
| F-3.3: Channel-scoped Handoff assignees | Multi-select | **User level** handoff assignee picker lists only team members assigned to that rule's Website Channel (`ch.agentQueue`) | ● Works | Changing the connected channel automatically prunes non-member assignees; shows empty-state hint if no members are assigned yet |
| F-3.4: Triggers, Replies & Resolve | Sections | Triggers (`new_message`, `requirement_selected`, `page_url`), Reply (`ai_prompt` / `canned_message`), Resolve rules | ◐ Simulated | Saved in `websiteAgentStore`; live AI runtime not connected |

#### 3. Worked example
Priya creates a Website Agent rule for `Main Clinic Website`.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | Section 1 Connected Channel | Opens **Connected Website Channel** dropdown | **Only individual Website Channels are listed; "All Website Channels" is not an option** |
| 2 | Section 4 Hand off | Opens **Assign responsible** at User level | **Only team members added to `Main Clinic Website` appear in the picker** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-3-J1 | Practice Manager | When configuring Website Agent handoff rules, I want only team members assigned to that Website Channel to be selectable, so that escalations never route to the wrong staff. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-3-1 | **Given** `WebsiteAgentDrawer`, **then** `Connected Website Channel` requires selecting a single Website Channel (`All Website Channels` is absent). |
| F-3-2 | **Given** a selected Website Channel with assigned team members, **when** opening the User-level handoff picker, **then** only team members assigned to that channel are listed. |

### F-4: Website Templates (quick-reply canned responses)

#### 1. What it does
Under **Website → Templates**, staff manage reusable live-chat quick replies with slash shortcuts in a dedicated plain-text table and **WebsiteTemplateDrawer** (completely separate from WhatsApp Templates).

#### 2. What it includes
| Item | Type | What it does (as built) | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| F-4.1: Website Templates Table | Table | Plain-text columns (`NAME`, `SHORTCUT`, `CATEGORY`, `CHANNEL`, `MESSAGE`, `LAST MODIFIED`) with bulk delete & search | ● Works | Filtered by active Website channel + search query |
| F-4.2: **WebsiteTemplateDrawer** | Drawer | Name, Slash Shortcut (`/welcome`, `/book`), Category, Channel scope (`All Website Channels` or specific channel), Message Body with `{ } Insert Variable`, and live Website chat widget preview | ● Works | Uses `DocumentSelectFieldsModal`; never opens WhatsApp Template approval/Meta fields |

#### 3. Worked example
Priya creates a reusable booking link reply for Website chat.

| # | Situation | What the user does | Result |
| :--- | :--- | :--- | :--- |
| 1 | On **Website → Templates** | Clicks **+ New Template** | **`WebsiteTemplateDrawer` opens instead of the WhatsApp Template drawer** |
| 2 | Fills Name, `/book`, and body with `{{portal_url}}` | Clicks **Save Template** | **The template appears in the Website Templates table and previews in the Website widget card** |

#### 4. Jobs to be done
| # | User | Job to be done |
| :--- | :--- | :--- |
| F-4-J1 | Care Coordinator | When replying in Website live chat, I want dedicated Website Templates with slash shortcuts, so that I do not see WhatsApp Meta approval fields. |

#### 5. Acceptance criteria
| # | Criteria |
| :--- | :--- |
| F-4-1 | **Given** **Website → Templates**, **when** clicking `+ New Template` or a template row, **then** `WebsiteTemplateDrawer` opens (never the WhatsApp Template drawer). |

## 3. Comprehensive Summary

### 3.1 Feature Request Summary
| ID | Feature | Sub-features | Build status | One-line summary |
| :--- | :--- | :--- | :--- | :--- |
| F-1 | Multi-channel & Inbox | F-1.1 – F-1.5 | ● / ◐ / ○ | Channel dropdown + Inbox/Agent/Templates modes; live visitor telemetry not built. |
| F-2 | Website Channel Drawer | F-2.1 – F-2.8 | ● / ◐ | 7-section setup (Name, Appearance, Position, Pre-chat, Team Members with preset/custom avatars & public Display name aliases, Auto Welcome, Script + 1 Allowed website) with redesigned gradient-header & pill-composer Widget/Launcher preview. |
| F-3 | Website Agent Rules | F-3.1 – F-3.4 | ● / ◐ | Single-channel rules with handoff user pickers restricted to channel-assigned team members. |
| F-4 | Website Templates | F-4.1 – F-4.2 | ● Works | Dedicated plain-text table and `WebsiteTemplateDrawer` with slash shortcuts and widget preview. |

### 3.2 Jobs to be Done
| # | User | Job to be done | Feature(s) |
| :--- | :--- | :--- | :--- |
| 1 | Care Coordinator | Switch Website channels and view visitor conversations in Inbox | F-1 |
| 2 | Practice Admin | Configure Website Channel appearance, preset/custom team avatars, public display aliases, welcome delay, and 1 allowed website | F-2 |
| 3 | Practice Manager | Bind Website Agent rules to a single channel with channel-scoped handoff members | F-3 |
| 4 | Care Coordinator | Create and reuse Website quick-reply templates with slash shortcuts | F-4 |

## 4. Roles and access (as built)

| Who | Can do | Is blocked from |
| :--- | :--- | :--- |
| Any signed-in user | Read website threads, create/edit Website Channels, configure Website Agent rules, manage Website Templates | Nothing |
| Signed-out visitor | Nothing (sent to sign-in) | Everything |

Decision needed: D-18.

## 5. Metrics and definitions

The unread badge counts unread inbound messages on the thread and clears on open. No other metric is shown.

## 6. Cross-module journeys this module appears in

| Journey | Step | What happens as built |
| :--- | :--- | :--- |
| Website Channel → Team → Agent | Admin adds team members in Channel **5. Team Members** | Only those added team members appear in **Website Agent → Handoff Conditions** for that channel and in the widget's **Our team is ready to help** strip (using their public **Display name** alias if configured). |
| Website Chat → Client → Process | Visitor chats via simulator | Matches or creates a session contact (`CL-SIM-<time>`); no live appointment or workflow enrollment is created. |

## 7. Open decisions

| ID | Decision | Affects |
| :--- | :--- | :--- |
| D-140 | Where does Resolve live and does status apply to every channel? | F-1.5 |
| D-133 | What is the runtime for First Responder and AI-to-human handoff? | F-2.4, F-3.3 |
| D-22 | What single rule matches a visitor to a client on live chat? | F-1, Cross-module |
| D-18 | Which roles may edit Website Channel and Website Agent settings? | Roles |

## 8. Change log

| Date | Change |
| :--- | :--- |
| 2026-12-02 | Updated for **Website Widget redesign** in `WebsiteChannelDrawer`: `308px` rounded-`22px` card with `themeColor` gradient header, bot online dot, circular minimize button, `"Our team is ready to help"` online team strip, speech-tail welcome bubble, `rounded-2xl` pre-chat card, and pinned pill-shaped (`rounded-full`) composer footer (`"Write a message..."`); added **2 default preset portrait avatars** (round-robin default + `Reset` for custom uploads) and **Display name** public alias per team member to hide internal names in the widget. |
| 2026-11-28 | Updated PRD for multi-channel Website dropdown, **Inbox / Agent / Templates** tabs, 7-section **WebsiteChannelDrawer** (Name & Headline, Appearance & Profile Photo, Position, Pre-chat timing, standalone **Team Members** with custom avatars & online strip, standalone **Auto Welcome Message** with delay & Launcher callout, and 1-website-only **Allowed website** restriction), single-channel **Website Agent** rules with channel-scoped handoff members, and dedicated **Website Templates**. |
| 2026-11-14 | Rewritten to describe the prototype as built. Added status marks, roles, metrics, journeys and decisions. |
| 2026-11-12 | Added Process Entity, Workflow Name and Stage mapping and Contact Category. |
| 2026-11-10 | First version. |
