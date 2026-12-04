export type ProductId = "client" | "admin" | "companion" | "ai-receptionist";

export interface SubModuleDefinition {
  id: string;
  name: string;
  channel: string;
  description: string;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  category: string;
  iconName?: string;
  description: string;
  availableIn: Record<ProductId, boolean>;
  submodulesByProduct?: Partial<Record<ProductId, SubModuleDefinition[]>>;
  submodules?: SubModuleDefinition[];
}

export interface ProductConfig {
  id: ProductId;
  name: string;
  badge: string;
  description: string;
}

export const PRODUCTS: ProductConfig[] = [
  {
    id: "client",
    name: "Client",
    badge: "Clinical Console",
    description: "The primary MantraAssist workspace for healthcare providers, doctors, receptionists, and practice coordinators.",
  },
  {
    id: "admin",
    name: "Admin",
    badge: "Platform Control",
    description: "The superadmin console for platform configurations, industry blueprints, AI voice models, billing plans, and organizational policies.",
  },
  {
    id: "companion",
    name: "Companion",
    badge: "Patient Portal",
    description: "The patient-facing portal and AI health companion providing visit tracking, doctor messaging, intake forms, billing, and care groups.",
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist",
    badge: "Kiosk & Voice Surface",
    description: "The on-premise voice avatar and touch kiosk console for patient check-in, wayfinding, walk-in registration, and queue ticketing.",
  },
];

// Tabs of the shared "Reference" module (the same pages appear under every product)
const REFERENCE_TABS: SubModuleDefinition[] = [
  {
    id: "journeys",
    name: "Journeys",
    channel: "journeys",
    description: "The four end-to-end journeys as built, step by step, with every hand-off between modules.",
  },
  {
    id: "roles-and-access",
    name: "Roles and access",
    channel: "roles-and-access",
    description: "Which roles exist, how the active role is set, and what each screen checks, as built.",
  },
  {
    id: "glossary",
    name: "Glossary and naming",
    channel: "glossary",
    description: "Names as shown on screen today, where the screens and the old PRD disagree, and the decisions pending.",
  },
  {
    id: "open-decisions",
    name: "Open decisions",
    channel: "open-decisions",
    description: "Every open product decision grouped by theme, P0 first, with the PRD pages each one affects.",
  },
  {
    id: "build-status",
    name: "Build status board",
    channel: "build-status",
    description: "Every PRD page with its count of Works, Simulated and Not built rows.",
  },
];

export const ALL_MODULES: ModuleDefinition[] = [
  // ── Client Modules ──
  {
    id: "overview",
    name: "Overview Dashboard",
    category: "WORKSPACE",
    description: "Central dashboard with daily visit agendas, real-time clinical activity feed, and conversion funnel metrics.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "clients",
    name: "Contact / Patients",
    category: "WORKSPACE",
    description: "Comprehensive EHR patient chart, demographic directory, clinical intake histories, and encounter logs.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "call-logs",
    name: "Call Logs & Telephony",
    category: "WORKSPACE",
    description: "VoIP and SIP dialer hub with call recordings, transcriptions, voicemail triage, and telecom performance.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "chat",
    name: "Chats & Care Groups",
    category: "WORKSPACE",
    description: "Unified omnichannel inbox across WhatsApp, SMS, Website, Email, and Companion channels plus multi-party Care Groups.",
    availableIn: { client: true, admin: false, companion: true, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "chat",
          name: "Inbox & Care Groups",
          channel: "chat",
          description: "Unified inbox across channels, staff care groups, replies, attachments, and delivery receipts.",
        },
        {
          id: "whatsapp",
          name: "WhatsApp",
          channel: "whatsapp",
          description: "WhatsApp Business API, Meta 24-hour window tracker, and approved HSM templates.",
        },
        {
          id: "sms",
          name: "SMS",
          channel: "sms",
          description: "Carrier SMS text messaging, 10DLC compliance, and character segment calculator.",
        },
        {
          id: "website",
          name: "Website",
          channel: "website",
          description: "Live website chat widget, Process-Driven AI First Responder, and 5-section Widget Settings drawer.",
        },
        {
          id: "companion",
          name: "Companion",
          channel: "companion",
          description: "Patient portal channel, Multi-Party Care Groups (exclusive New Group CTA), and Process-Driven Care Bot.",
        },
      ],
    },
  },
  {
    id: "processes",
    name: "Process & Deals",
    category: "WORKSPACE",
    description: "Kanban and list-based clinical workflows (Client Intake, Care Protocols, Discharge Follow-ups).",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "kanban",
          name: "Kanban Board",
          channel: "kanban",
          description: "Drag-and-drop visual pipeline stages, deal values, and bottleneck diagnostics.",
        },
        {
          id: "list",
          name: "Instances List",
          channel: "list",
          description: "Filterable tabular workflow view with stage duration, responsible filters, and SLA indicators.",
        },
        {
          id: "detail-drawer",
          name: "Process Detail Drawer",
          channel: "detail-drawer",
          description: "The detail drawer opened from the Process List: fields, stage moves, history and activity.",
        },
      ],
    },
  },
  {
    id: "tasks",
    name: "Tasks Queue",
    category: "WORKSPACE",
    description: "Cross-product task delegation across Admin (org/role scoping), Client (My Tasks vs Tasks by me), and Patient Companion (deliverables & live sync).",
    availableIn: { client: true, admin: true, companion: true, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "my-tasks",
          name: "My Tasks",
          channel: "my-tasks",
          description: "Focused work inbox for tasks assigned to you by clinic teammates or top-down Admin role delegations.",
        },
        {
          id: "tasks-by-me",
          name: "Tasks by me",
          channel: "tasks-by-me",
          description: "Delegation workspace for Team Member & Client Contact (Companion) tasks, Workflow stages, Task Studio, and Sharing.",
        },
      ],
    },
  },
  {
    id: "appointments",
    name: "Appointments & Visits",
    category: "WORKSPACE",
    description: "Multi-provider clinical schedule calendar, room assignments, visit reasons, and waitlist management.",
    availableIn: { client: true, admin: false, companion: true, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "calendar",
          name: "Calendar Schedule",
          channel: "calendar",
          description: "Provider Day, Week, and Month calendar with room allocations and slot booking.",
        },
        {
          id: "list",
          name: "Appointments List",
          channel: "list",
          description: "Filterable appointments table with status badges, search, and bulk operations.",
        },
        {
          id: "availability",
          name: "Working Hours & Buffer",
          channel: "availability",
          description: "Weekly recurring availability rules, buffer intervals, and exception days-off.",
        },
        {
          id: "booking",
          name: "Booking Drawer & Lifecycle",
          channel: "booking",
          description: "Schedule Appointment drawer, rescheduling, cancelling, status changes and the detail drawer.",
        },
      ],
    },
  },
  {
    id: "scribe",
    name: "AI Clinical Scribe",
    category: "WORKSPACE",
    description: "Ambient listening and voice consultation transcription generating structured SOAP clinical notes.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "services",
    name: "Product & Services",
    category: "REVENUE & INSIGHTS",
    description: "Catalog of billable clinical consultations, procedures, lab panels, and wellness care packages.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "invoices",
    name: "Invoices & Billing",
    category: "REVENUE & INSIGHTS",
    description: "Patient billing ledger, copay checkout, automated recurring invoices, and payment tracking.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "claims",
    name: "Insurance & Claims",
    category: "REVENUE & INSIGHTS",
    description: "EDI claim generation, clearinghouse integration, electronic remittance (ERA), and prior authorization.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    category: "REVENUE & INSIGHTS",
    description: "Executive revenue cycle, clinician productivity, patient appointment attendance, and retention KPIs.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "workflows",
    name: "Workflow Designer",
    category: "CUSTOMIZATIONS",
    description: "Visual node-based canvas to author automated trigger-condition-action clinical pipelines.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "automation",
    name: "Global Automation",
    category: "CUSTOMIZATIONS",
    description: "Visual flow-based rule engine connecting lifecycle triggers to Logic, CRM Entity, Task, Billing, Template Messaging, Assignment, and Webhook nodes.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "knowledge-base",
    name: "Knowledge Base",
    category: "CUSTOMIZATIONS",
    description: "Clinic medical protocol repository, triage FAQ documents, and practice operational guides.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "web-forms",
    name: "Webforms & Intake",
    category: "CUSTOMIZATIONS",
    description: "Embeddable patient intake form builder with customizable fields, signature collection, and CRM sync.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
  },
  {
    id: "settings",
    name: "Settings & Team",
    category: "SETTINGS",
    description: "Practice details, provider credentials, operating hours, notification preferences, and team roles.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": true },
    submodulesByProduct: {
      client: [
        {
          id: "organization",
          name: "Organization",
          channel: "organization",
          description: "Practice profile, clinic branding, operating timezone, and multi-location addresses.",
        },
        {
          id: "team",
          name: "Team & Roles",
          channel: "team",
          description: "Staff roster, provider invitations, credential verification, and permission assignment.",
        },
        {
          id: "billing",
          name: "Billing & Plans",
          channel: "billing",
          description: "Practice subscription tier, payment methods, credit replenishment, and invoice history.",
        },
        {
          id: "voices",
          name: "AI Voices / Models",
          channel: "voices",
          description: "LLM endpoint bindings, prompt parameters, and ElevenLabs speech synthesis profiles.",
        },
        {
          id: "custom-fields",
          name: "Custom Fields",
          channel: "custom-fields",
          description: "Entity custom attributes, layout drag-and-drop, and mandatory data requirements.",
        },
        {
          id: "integrations",
          name: "Integrations",
          channel: "integrations",
          description: "Third-party APIs: Twilio SIP telephony, Stripe checkout, Meta WhatsApp Cloud, webhooks.",
        },
        {
          id: "audit-logs",
          name: "Audit Logs",
          channel: "audit-logs",
          description: "HIPAA-compliant system audit trail tracking user authentication, data access, and edits.",
        },
        {
          id: "security",
          name: "Security & MFA",
          channel: "security",
          description: "Two-factor authentication, session inactivity timeouts, and password complexity enforcement.",
        },
        {
          id: "reception",
          name: "AI Receptionist",
          channel: "reception",
          description: "Full-width horizontal clinic persona, kiosk features, queue & onboarding rules, multi-terminal launching, and unified clinic rooms (Products & Services + standalone).",
        },
        {
          id: "numbers",
          name: "Numbers",
          channel: "numbers",
          description: "Phone numbers, routing and the Add Number options.",
        },
        {
          id: "notifications",
          name: "Notifications",
          channel: "notifications",
          description: "Module switches, desktop push and channels.",
        },
      ],
      "ai-receptionist": [
        {
          id: "stations",
          name: "Stations & Stage Guidance",
          channel: "stations",
          description: "Managing Clinic Rooms & Desks alongside Stage Portal & Reception Settings card design and dynamic fields.",
        },
        {
          id: "queue",
          name: "Queue Rules & Intake Defaults",
          channel: "queue",
          description: "Token prefix taxonomy (D-, P-, L-, B-, R-), late arrival grace window, anti-starvation aging cap, and default onboarding track.",
        },
        {
          id: "architecture",
          name: "Live Sync, Duplicate Safety & Reliability",
          channel: "architecture",
          description: "Real-time kiosk and front-desk synchronization, 24-hour double-tap protection, ordered ticket progress, and 60s privacy reset.",
        },
      ],
    },
  },

  // ── Admin Modules ──
  {
    id: "organizations",
    name: "Organizations & Clinics",
    category: "ORGANIZATION MANAGEMENT",
    description: "Multi-tenant practice provisioner, clinic branding, storage allocation, and subscription status.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "industry-category",
    name: "Industry & Categories",
    category: "BLUEPRINTS & AUTOMATION",
    description: "Pre-configured vertical clinical blueprints (Dental, Dermatology, Mental Health, General Practice).",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      admin: [
        {
          id: "categories",
          name: "Industry Categories",
          channel: "categories",
          description: "Top-level clinical taxonomy classifications and vertical grouping structures.",
        },
        {
          id: "industries",
          name: "Vertical Industries",
          channel: "industries",
          description: "Specialized clinical specialty profiles: Dental, Dermatology, Therapy, Cardiology.",
        },
      ],
    },
  },
  {
    id: "document-templates",
    name: "Document Templates",
    category: "BLUEPRINTS & AUTOMATION",
    description: "System master templates for referral letters, discharge summaries, and clinical consent docs.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "custom-fields",
    name: "Custom Fields Master",
    category: "BLUEPRINTS & AUTOMATION",
    description: "Global clinical data dictionary, entity field configuration, and validation formulas.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      admin: [
        {
          id: "fields",
          name: "Fields Master",
          channel: "fields",
          description: "Global field definitions, data types (Text, Number, Date, Select), and validation formulas.",
        },
        {
          id: "sections",
          name: "Sections & Layout",
          channel: "sections",
          description: "Grouped layout containers, accordion headers, and role-based field visibility rules.",
        },
      ],
    },
  },
  {
    id: "sidebar-config",
    name: "Sidebar Configuration",
    category: "PLATFORM CONTROL",
    description: "Granular menu layout editor, feature flag toggles, and role-based navigation permissions.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "roles",
    name: "Roles & Permissions",
    category: "PLATFORM CONTROL",
    description: "RBAC matrix managing access rights for Doctors, Nurses, Coordinators, and Billing Agents.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "ai-voices-models",
    name: "AI Voice & Models",
    category: "AI ENGINE & AGENTS",
    description: "LLM endpoint bindings, prompt engineering parameters, and speech synthesis voice models.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "plans",
    name: "Billing Plans & Addons",
    category: "COMMERCE & BILLING",
    description: "Practice subscription tier pricing, add-on credit limits (AI voice, SMS), and feature gates.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      admin: [
        {
          id: "plans",
          name: "Industry Plans",
          channel: "plans",
          description: "Master subscription tiers (Starter, Growth, Enterprise) with quotas and feature access gates.",
        },
        {
          id: "categories",
          name: "Plan Categories",
          channel: "categories",
          description: "Commercial tier groupings and packaging display categories.",
        },
        {
          id: "pricing",
          name: "Packed Pricing",
          channel: "pricing",
          description: "Credit bundles, team member seat packs, and country-specific telephony pricing.",
        },
        {
          id: "actions",
          name: "Credit Actions",
          channel: "actions",
          description: "Credit consumption deduction rules per minute of AI voice, SMS segment, or transcription.",
        },
      ],
    },
  },
  {
    id: "users",
    name: "Platform Users",
    category: "SECURITY & USERS",
    description: "Global admin user directory, SSO identity providers, MFA policies, and session revoking.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "how-it-works",
    name: "How It Works",
    category: "CMS",
    description: "Page-level How It Works help modals, tutorial video URLs, bullet highlights, written guide links, and admin scoping.",
    availableIn: { client: true, admin: true, companion: false, "ai-receptionist": false },
  },

  // ── Companion Modules ──
  {
    id: "today",
    name: "Today's Visit Agenda",
    category: "PATIENT COMPANION",
    description: "Patient daily appointment dashboard, live queue status, check-in card, and doctor ETA tracker.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": false },
  },
  {
    id: "documents",
    name: "Health Records & Files",
    category: "PATIENT COMPANION",
    description: "Patient lab reports, medical chart history, consultation summaries, and secure file downloads.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": false },
  },
  {
    id: "forms",
    name: "Intake Forms & History",
    category: "PATIENT COMPANION",
    description: "Pre-visit questionnaires, medical history intake, dynamic form submissions, and digital signature.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": false },
  },
  {
    id: "billing",
    name: "Billing & Invoices",
    category: "PATIENT COMPANION",
    description: "Patient copay ledger, itemized invoices, digital payment gateway checkout, and receipt history.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": true },
    submodulesByProduct: {
      "ai-receptionist": [
        {
          id: "invoices",
          name: "Billing Lookup & Ledger",
          channel: "invoices",
          description: "Phone and OTP verified invoice lookup, USD balance summaries, partial payments, and settled receipts.",
        },
        {
          id: "qr-pay",
          name: "Touchless QR Checkout",
          channel: "qr-pay",
          description: "Scannable Touchless QR Settlement card with wallet chips, copy-link shortcut, live billing sync, and payment confirmation.",
        },
      ],
    },
  },
  {
    id: "pharmacy",
    name: "Prescriptions & Meds",
    category: "PATIENT COMPANION",
    description: "Active medication schedule, refill requests, pharmacy locator, and dosage instructions.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": false },
  },

  // ── AI Receptionist Modules ──
  {
    id: "checkin",
    name: "Check-In & Booking",
    category: "AI RECEPTIONIST KIOSK",
    description: "Biometric face scan, Phone/OTP & family disambiguation, scheduled check-in, and walk-in registration & booking.",
    availableIn: { client: false, admin: false, companion: false, "ai-receptionist": true },
    submodulesByProduct: {
      "ai-receptionist": [
        {
          id: "identity-biometrics",
          name: "Identity Gate & Biometrics",
          channel: "identity-biometrics",
          description: "Camera face-scan oval, 3-2-1 capture countdown, silent profile matching, and first-name confirmation gate.",
        },
        {
          id: "phone-otp",
          name: "Phone, OTP & Family Picker",
          channel: "phone-otp",
          description: "12-key touch and voice keypad, 4-digit OTP verification, formatted number lookup, and shared-phone family picker.",
        },
        {
          id: "scheduled",
          name: "Scheduled Check-In",
          channel: "scheduled",
          description: "3-card verification summary (patient, appointment, room), arrival confirmation, staff sync, and live queue token issuance.",
        },
        {
          id: "walk-in",
          name: "Walk-In Registration & Booking",
          channel: "walk-in",
          description: "Voice-assisted onboarding form, automatic under-18 biometric skip, 3-angle face capture, and Service -> Doctor booking.",
        },
      ],
    },
  },
  {
    id: "directions",
    name: "Wayfinding & Directions",
    category: "AI RECEPTIONIST KIOSK",
    description: "Interactive 3-zone clinic directory synced with Reception Settings, spoken room lookup, and step-by-step hallway guidance.",
    availableIn: { client: false, admin: false, companion: false, "ai-receptionist": true },
    submodulesByProduct: {
      "ai-receptionist": [
        {
          id: "departments",
          name: "Department Directory & Sync",
          channel: "departments",
          description: "3-zone clinic directory dynamically synced with active Reception stations and clinic room settings.",
        },
        {
          id: "rooms",
          name: "Room Routes & Voice Deep-Link",
          channel: "rooms",
          description: "Room detail cards, bilingual spoken room matching, Direct Match highlight, wing guidance, and context-aware Back return.",
        },
      ],
    },
  },
  {
    id: "my-visit",
    name: "My Visit & Process Guidance",
    category: "AI RECEPTIONIST KIOSK",
    description: "Live queue ticket tracking, dynamic Process Stage next-step guidance, and biometric consent governance.",
    availableIn: { client: false, admin: false, companion: false, "ai-receptionist": true },
    submodulesByProduct: {
      "ai-receptionist": [
        {
          id: "tracker",
          name: "Active Visit & Queue Tracker",
          channel: "tracker",
          description: "Live ticket prioritization (In Service, Waiting, Completed), People Ahead wait estimate, and real-time nurse call progression.",
        },
        {
          id: "next-step",
          name: "Process Stage Next Steps",
          channel: "next-step",
          description: "Voice- and menu-driven stage cards with personalized care instructions configured in Process Reception Settings.",
        },
        {
          id: "biometric-consent",
          name: "Biometric Consent & Governance",
          channel: "biometric-consent",
          description: "Camera privacy rules, first-name identity gate, under-18 exclusion, audit trail visibility, and self-service or staff removal.",
        },
      ],
    },
  },
  {
    id: "avatar",
    name: "Aria Ambient, Voice & Kiosk Shell",
    category: "AI RECEPTIONIST KIOSK",
    description: "Walk-up ambient greeting, lifelike Aria speaking avatar, bilingual voice recognition, intent routing, and split kiosk shell.",
    availableIn: { client: false, admin: false, companion: false, "ai-receptionist": true },
    submodulesByProduct: {
      "ai-receptionist": [
        {
          id: "ambient-presence",
          name: "Ambient Presence & Wake Flow",
          channel: "ambient-presence",
          description: "Passive lobby approach detection, dormant -> engaged -> greeting -> listening -> routing sequence, and responsive home screen.",
        },
        {
          id: "aria-stage-speech",
          name: "Aria Stage, Voice & Intents",
          channel: "aria-stage-speech",
          description: "Smooth animated Aria portrait, 6 status halo states, bilingual English/Hindi speech capture with fallback, and smart intent routing.",
        },
        {
          id: "kiosk-shell",
          name: "Split Kiosk Shell, Dock & Alerts",
          channel: "kiosk-shell",
          description: "50/50 split stage, step dots, Floating Right Dock, EN/HI switcher, 60s privacy reset countdown, Call Staff alert, and feedback prompt.",
        },
      ],
    },
  },

  // ── Pages for built screens that had no PRD (as-built rewrite) ──
  {
    id: "auth",
    name: "Sign-in & Onboarding",
    category: "GETTING STARTED",
    description: "Sign-in, sign-up, invite, onboarding, pricing and payment, as built.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "access",
          name: "Sign-in, Sign-up & Invite",
          channel: "access",
          description: "Login, verification, sign-up, invite acceptance and the route guards.",
        },
        {
          id: "onboarding",
          name: "Onboarding",
          channel: "onboarding",
          description: "The onboarding wizard and what its answers configure.",
        },
        {
          id: "pricing-payment",
          name: "Pricing & Payment",
          channel: "pricing-payment",
          description: "The public pricing page and the simulated payment step.",
        },
      ],
    },
  },
  {
    id: "account",
    name: "Profile & Refer and Earn",
    category: "GETTING STARTED",
    description: "The profile page, notification redirect, 404 page and the Refer and Earn screen.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "profile",
          name: "Profile",
          channel: "profile",
          description: "Profile, the notifications redirect and the not-found page.",
        },
        {
          id: "refer-and-earn",
          name: "Refer and Earn",
          channel: "refer-and-earn",
          description: "Referral totals and rows (hardcoded sample data).",
        },
      ],
    },
  },
  {
    id: "help",
    name: "Guide",
    category: "GETTING STARTED",
    description: "The in-app guide pages.",
    availableIn: { client: true, admin: false, companion: false, "ai-receptionist": false },
    submodulesByProduct: {
      client: [
        {
          id: "guide",
          name: "Guide",
          channel: "guide",
          description: "The guide index and article pages.",
        },
      ],
    },
  },
  {
    id: "access",
    name: "Sign-in & Profile",
    category: "PATIENT COMPANION",
    description: "Patient sign-in, registration step, session handling, shell and profile, as built.",
    availableIn: { client: false, admin: false, companion: true, "ai-receptionist": false },
  },
  {
    id: "products-services",
    name: "Product / Services (Admin)",
    category: "TEMPLATES & CONTENT",
    description: "The Product / Services screen inside the admin shell.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "admin-workflows",
    name: "Workflows (Admin)",
    category: "TEMPLATES & CONTENT",
    description: "The admin Workflows screen that edits tenants' workflows directly.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "automations",
    name: "Automations (Admin)",
    category: "TEMPLATES & CONTENT",
    description: "The admin Automations screen and its shared rule store.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "form-templates",
    name: "Form Templates (Admin)",
    category: "TEMPLATES & CONTENT",
    description: "The admin Forms screen and its shared web-forms store.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "admin-knowledge-base",
    name: "Knowledge Base (Admin)",
    category: "TEMPLATES & CONTENT",
    description: "The admin Knowledge Base screen.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "workspace-billing",
    name: "Workspace Billing, Orders & Subscriptions",
    category: "COMMERCE & BILLING",
    description: "Workspace billing, orders and subscriptions in the admin shell, and their disconnected datasets.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "product-analytics",
    name: "Product Analytics",
    category: "ANALYTICS",
    description: "The five admin analytics pages: overview, voice calls, organisation usage, process movement, revenue and invoices.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "telephony",
    name: "Telephony",
    category: "TELEPHONY",
    description: "Telephony, phone numbers and providers in the admin shell.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },
  {
    id: "audit-logs",
    name: "Audit Logs (Admin)",
    category: "SECURITY & USERS",
    description: "The platform-wide audit log.",
    availableIn: { client: false, admin: true, companion: false, "ai-receptionist": false },
  },

  // ── Reference (shared across all four products) ──
  {
    id: "reference",
    name: "Reference",
    category: "REFERENCE",
    description: "Journeys, roles and access, naming, open decisions and the build status board for the whole prototype.",
    availableIn: { client: true, admin: true, companion: true, "ai-receptionist": true },
    submodulesByProduct: {
      client: REFERENCE_TABS,
      admin: REFERENCE_TABS,
      companion: REFERENCE_TABS,
      "ai-receptionist": REFERENCE_TABS,
    },
  },
];

export function getModulesForProduct(product: ProductId): ModuleDefinition[] {
  const mods = ALL_MODULES
    .filter((mod) => mod.availableIn[product])
    .map((mod) => {
      const subs = mod.submodulesByProduct?.[product];
      let cat = mod.category;
      if (product === "ai-receptionist") {
        cat = mod.id === "reference" ? mod.category : mod.id === "settings" ? "KIOSK SETTINGS" : "AI RECEPTIONIST KIOSK";
      }
      return {
        ...mod,
        category: cat,
        submodules: subs || undefined,
      };
    });

  if (product === "companion") {
    const order = ["today", "appointments", "tasks", "documents", "forms", "billing", "pharmacy", "chat"];
    mods.sort((a, b) => {
      const idxA = order.indexOf(a.id);
      const idxB = order.indexOf(b.id);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }

  if (product === "ai-receptionist") {
    const order = ["checkin", "directions", "my-visit", "avatar", "billing", "settings"];
    mods.sort((a, b) => {
      const idxA = order.indexOf(a.id);
      const idxB = order.indexOf(b.id);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }

  return mods;
}

export function getModuleById(id: string): ModuleDefinition | undefined {
  return ALL_MODULES.find((mod) => mod.id === id);
}

export function getProductLink(targetProductId: ProductId, currentModuleId?: string): string {
  const targetModules = getModulesForProduct(targetProductId);
  if (!targetModules || targetModules.length === 0) return `/${targetProductId}`;

  if (currentModuleId) {
    const match = targetModules.find((m) => m.id === currentModuleId);
    if (match) {
      if (match.submodules && match.submodules.length > 0) {
        return `/${targetProductId}/${match.id}/${match.submodules[0].id}`;
      }
      return `/${targetProductId}/${match.id}`;
    }
  }

  // Fallback to first module of target product
  const firstMod = targetModules[0];
  if (firstMod.submodules && firstMod.submodules.length > 0) {
    return `/${targetProductId}/${firstMod.id}/${firstMod.submodules[0].id}`;
  }
  return `/${targetProductId}/${firstMod.id}`;
}

export interface AdjacentPage {
  title: string;
  category: string;
  href: string;
}

export function getAdjacentPages(
  product: ProductId,
  currentModuleId: string,
  currentChannelId?: string
): { prev: AdjacentPage | null; next: AdjacentPage | null } {
  const modules = getModulesForProduct(product);
  const flatPages: AdjacentPage[] = [];

  modules.forEach((mod) => {
    if (mod.submodules && mod.submodules.length > 0) {
      mod.submodules.forEach((sub) => {
        flatPages.push({
          title: `${mod.name} — ${sub.name}`,
          category: mod.category || "GENERAL",
          href: `/${product}/${mod.id}/${sub.id}`,
        });
      });
    } else {
      flatPages.push({
        title: mod.name,
        category: mod.category || "GENERAL",
        href: `/${product}/${mod.id}`,
      });
    }
  });

  const currentHref = currentChannelId
    ? `/${product}/${currentModuleId}/${currentChannelId}`
    : `/${product}/${currentModuleId}`;

  const currentIndex = flatPages.findIndex((p) => p.href === currentHref);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: currentIndex > 0 ? flatPages[currentIndex - 1] : null,
    next: currentIndex < flatPages.length - 1 ? flatPages[currentIndex + 1] : null,
  };
}
