export interface Metric {
  label: string;
  value: string;
  delta?: string;
}

export interface PortfolioItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "case-study" | "project" | "initiative";
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: Metric[];
  tags: string[];
  featured: boolean;
}

export const portfolio: PortfolioItem[] = [
  {
    id: "connected-scope",
    role: "Product Manager — Connected Scope",
    company: "Buildertrend",
    period: "2024 – Present",
    type: "case-study",
    summary:
      "Explored a foundational workflow problem in residential construction: scope goes stale. Plans, specs, estimates, schedules, POs, selections, and change orders all reference the same work — but none of them stay connected when something changes.",
    problem:
      "When a change happens on a construction project, the same update needs to ripple across plans, specs, estimates, schedules, POs, and change orders. Without connected records, each handoff is a manual process — and every gap is a missed update, a lost-trust moment, or a costly mistake in the field.",
    approach:
      "Started from first principles: what does scope actually mean in a construction workflow, and where does it break down? Conducted customer interviews, mapped cross-functional workflows, and built an opportunity map of where context breaks down between records. Identified downstream impact surfacing and smart suggestions as the highest-value product direction, and explored POC options to validate the approach before committing to a build.",
    outcome:
      "Developed a clear problem statement, opportunity map, and product direction for connected scope — turning a vague, cross-functional problem space into a focused strategic bet with defined success metrics.",
    metrics: [
      { label: "Workflow touchpoints mapped across scope records", value: "7+" },
      { label: "Customer interviews conducted", value: "[ add # ]" },
      { label: "Downstream impact surfaces identified", value: "[ add # ]" },
    ],
    tags: ["Product Strategy", "Connected Records", "Discovery", "Construction Tech"],
    featured: true,
  },
  {
    id: "specifications-adoption",
    role: "Product Manager — Specifications",
    company: "Buildertrend",
    period: "2023 – 2024",
    type: "case-study",
    summary:
      "Moved specifications from an isolated, near-unused job-level tool to a reusable, shareable scope record — driving a 4× increase in weekly creators and 3× growth in consumers.",
    problem:
      "Specifications existed in Buildertrend but had near-zero adoption. The feature was isolated at the job level, lacked the usability and integration needed to fit real construction workflows, and provided no path toward reuse across estimates, bids, POs, or change orders. Users managed specs in spreadsheets and email instead.",
    approach:
      "Audited the existing feature end-to-end and identified the gaps killing adoption. Rebuilt the experience around the real workflow: draft/publish states, table of contents, continuous scroll, full-text search, QR/link sharing, versioning, and bid integration. Sequenced delivery to balance usability, migration needs, and technical refactoring — and laid the plumbing for a global account-level spec catalog as the long-term foundation.",
    outcome:
      "Transformed a dormant feature into an actively used platform capability. Weekly spec creators grew from ~150 to 600+. 60-day consumers grew from ~800 to 2,600. Specifications are now a foundation for connected-scope workflows.",
    metrics: [
      { label: "Weekly spec creators", value: "4×", delta: "~150 → 600+" },
      { label: "60-day spec consumers", value: "3×", delta: "~800 → 2,600" },
      { label: "Features shipped in phased rollout", value: "8+" },
    ],
    tags: ["Product Growth", "Feature Revival", "Construction Tech", "Adoption"],
    featured: true,
  },
  {
    id: "signature-experience",
    role: "Product Manager — PO & Proposal Signing",
    company: "Buildertrend",
    period: "2024",
    type: "case-study",
    summary:
      "Modernized a legacy manual approval workflow for purchase orders and proposals, reducing friction for both senders and signers — and saving an estimated 188+ hours of manual approval effort.",
    problem:
      "The existing signing experience required users to manually mark approvals in a way that was ambiguous, slow, and prone to error. Over 63% of users were completing signing in under 6 seconds — a clear signal of mechanical clicking, not meaningful review — while the countersign and PDF experience left signers confused about status.",
    approach:
      "Redesigned the approval flow around a new split-button approval component, a clearer signed PDF viewer, and a countersign experience that reflected real approval intent. Partnered with design and engineering to ship the new pattern as a reusable component that could be extended to other signing surfaces through the Atalasoft → Nutrient.io platform migration.",
    outcome:
      "Shifted user behavior meaningfully — the percentage of users signing in under 6 seconds dropped from 63.23% to 1.97%, indicating users were now engaging with the document before approving. Estimated 188 hours of manual approval effort saved, rising to 430+ hours if applied retroactively to January 1.",
    metrics: [
      { label: "Users signing in < 6 sec (before → after)", value: "63% → 2%" },
      { label: "Estimated manual approval hours saved", value: "188 hrs" },
      { label: "Hours saved (retroactive to Jan 1)", value: "430+ hrs" },
    ],
    tags: ["E-Signature", "Platform Migration", "Document Tech", "Measurable Impact"],
    featured: true,
  },
  {
    id: "global-specifications",
    role: "Product Manager — Global Spec Catalog",
    company: "Buildertrend",
    period: "2024",
    type: "initiative",
    summary:
      "Refactored job-level specifications into a reusable account-level catalog, laying the infrastructure for specs to support estimating, bidding, purchase orders, change orders, and future connected-scope workflows.",
    problem:
      "With specifications adoption growing, the next constraint was clear: specs created at the job level couldn't be reused. Every new project started from scratch. There was no foundation for scope reuse across the platform — and without it, connected-scope workflows couldn't scale.",
    approach:
      "Sequenced the work from foundational plumbing to user-facing flows: data model migration first, then a simple add flow, then attachments and list view (AG Grid), then the full global catalog experience. Balanced migration constraints, technical refactoring, and phased delivery to minimize risk and maintain momentum.",
    outcome:
      "Delivered the account-level spec catalog foundation, enabling reusable scope records across projects and positioning specifications as a key pillar of the connected-scope strategy.",
    metrics: [
      { label: "Delivery phases sequenced", value: "4" },
      { label: "Migration scope (job-level → account-level)", value: "[ add # records ]" },
      { label: "Downstream features unblocked", value: "[ add # ]" },
    ],
    tags: ["Platform Thinking", "Construction Tech", "Architecture", "Delivery Sequencing"],
    featured: false,
  },
  {
    id: "plan-viewer",
    role: "Product Manager — Plan Viewing Experience",
    company: "Buildertrend",
    period: "2024",
    type: "case-study",
    summary:
      "Designed and shipped a dedicated blueprint viewing canvas inside Buildertrend, giving construction teams a purpose-built workspace for reviewing, navigating, and collaborating on construction plans.",
    problem:
      "Construction teams were trying to work with complex, multi-page blueprints inside a general-purpose UI that wasn't designed for them. Zooming, annotating, and navigating large plans was cumbersome — causing field teams to fall back to external tools and breaking the workflow continuity Buildertrend was designed to provide.",
    approach:
      "Ran discovery with field users and project managers to understand how blueprints were used on active jobs. Defined a focused MVP around the highest-friction moments — sheet navigation, annotation, and plan organization — and partnered with design and engineering to ship a dedicated canvas that felt native to the construction context.",
    outcome:
      "Delivered a purpose-built plan viewing experience that reduced reliance on external tools and improved the speed and clarity with which teams could locate and act on plan information during live projects.",
    metrics: [
      { label: "Reduction in external tool dependency for plans", value: "[ add % ]" },
      { label: "Plan-related support tickets", value: "[ add % decrease ]" },
      { label: "Feature adoption (30-day post-launch)", value: "[ add % ]" },
    ],
    tags: ["Blueprint", "Canvas", "Discovery", "Construction Tech"],
    featured: false,
  },
  {
    id: "paycheck-by-paycheck",
    role: "Founder & Product Manager",
    company: "Personal Project",
    period: "2024 – Present",
    type: "case-study",
    summary:
      "Built a personal finance app from scratch — handling discovery, UX, positioning, monetization, onboarding, and launch — designed around how people actually live: paycheck to paycheck, not month to month.",
    problem:
      "Most budgeting apps are built around a monthly model, but most people don't live that way. Bills hit on different days, paychecks land on different schedules, and the gap between income and outflow is felt in real time — not at month-end. Existing tools forced users into a mismatch between how they budget and how they actually live.",
    approach:
      "Designed the core model around paychecks as the primary financial unit: paychecks, bills, envelopes, goals, and actual expenses. Built progressive onboarding to reduce friction at activation, integrated Plaid for automatic account linking with a manual fallback, and established envelope rules to give users control without complexity. Priced at a 14-day free trial, then $9.99/month.",
    outcome:
      "End-to-end product ownership from zero — concept, discovery, UX decisions, monetization model, App Store positioning, and launch preparation. A live example of how I work when the problem is mine to define.",
    metrics: [
      { label: "Core model objects designed", value: "5" },
      { label: "Onboarding steps to first value", value: "[ add # ]" },
      { label: "App Store rating", value: "[ add once live ]" },
    ],
    tags: ["Personal Project", "FinTech", "Founder", "End-to-end PM"],
    featured: false,
  },
  {
    id: "email-domain-migration",
    role: "Product Manager — Platform Reliability",
    company: "Buildertrend",
    period: "2023",
    type: "initiative",
    summary:
      "Drove a site-wide email domain migration to resolve systemic spam filtering and quarantine issues preventing critical product emails from reaching customers.",
    problem:
      "Buildertrend's outbound emails — notifications, invitations, project updates — were being flagged as spam or quarantined at a rate that impacted customer trust and workflow reliability. Root cause traced to the existing sending domain configuration.",
    approach:
      "Scoped the full set of affected email flows across the product, coordinated with engineering and infrastructure on domain migration, and managed communication to customer success teams during rollout.",
    outcome:
      "Successfully migrated all email flows to the new sending domain, significantly improving deliverability and reducing customer-reported email issues.",
    metrics: [
      { label: "Reduction in spam / quarantine rate", value: "[ add % ]" },
      { label: "Email deliverability rate post-migration", value: "[ add % ]" },
      { label: "Customer-reported email issues", value: "[ add % decrease ]" },
    ],
    tags: ["Platform Reliability", "Email", "Infrastructure", "Cross-functional"],
    featured: false,
  },
];
