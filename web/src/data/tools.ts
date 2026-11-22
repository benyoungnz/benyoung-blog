// The /tools/ catalogue. Each internal tool gets a page at /tools/<slug>/ from pages/tools/[slug].astro.
// Explainers are components in src/components/explainers/, so posts can show the same one inline.
import type { ToolCategory } from './types';

export const toolCategories: ToolCategory[] = [
  {
    id: 'explainers',
    title: 'Veeam Intelligent ResOps explainers',
    blurb: 'Animated walkthroughs of Veeam Intelligent ResOps for Microsoft 365. AI agents, ROT and classification.',
    icon: 'play',
    tone: 'violet',
    tools: [
      {
        slug: 'iresops-ai-agents',
        title: 'Safe AI agents with Veeam Intelligent ResOps for Microsoft 365',
        description:
          'An animated walkthrough of finding every AI agent in your Microsoft 365 tenant, keeping the data they read accurate and safe, and undoing what they get wrong.',
        icon: 'bot',
        badge: 'Explainer',
        footnote: '3 parts, 23 chapters',
        href: '/tools/iresops-ai-agents/',
        tags: ['iresops', 'microsoft365', 'ai'],
        explainer: 'iresops-ai-agents',
        post: 'ai-agents-microsoft-365-iresops',
        about: [
          'AI agents are already in most Microsoft 365 tenants. Copilot, agents built in Copilot Studio, SharePoint and Dynamics 365, and external agents like Claude Desktop that users connect themselves. They read whatever they can reach and change data at machine speed.',
          'This explainer walks through the three things you need before you scale them. See every agent and what it can reach. Trust the context it answers from. Undo exactly what it changed when something goes wrong.',
          'Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting. The agent inventory and activity numbers come from a demo tenant. Northwind Group is a fictional company.',
        ],
        parts: [
          { label: 'Discover the agents', text: 'Copilot, custom and external agents, and what each one can reach.' },
          { label: 'When agents change data', text: "Isolate one agent's changes and undo only those, from an independent backup." },
          { label: 'Trusted context', text: 'Clean up ROT and label sensitive data so agents answer from the right files.' },
        ],
      },
      {
        slug: 'iresops-rot',
        title: 'Finding and quarantining ROT with Veeam Intelligent ResOps for Microsoft 365',
        description:
          'An animated walkthrough of how redundant, obsolete and trivial data piles up in Microsoft 365, what it exposes you to, and how iResOps finds it and stages it out of reach.',
        icon: 'archive',
        badge: 'Explainer',
        footnote: '4 parts, 19 chapters',
        href: '/tools/iresops-rot/',
        tags: ['iresops', 'microsoft365', 'rot'],
        explainer: 'iresops-rot',
        post: 'rot-data-is-a-risk-four-ways-you-can-lose',
        about: [
          'Every Microsoft 365 tenant collects redundant, obsolete and trivial data (ROT). Copies, old versions, drafts and clutter that nobody opens any more but everybody can still reach.',
          "This explainer walks through why that matters beyond storage. Old files can be stolen, encrypted, pulled into a data request or quoted back by an AI agent. Then it shows how iResOps finds ROT with context, and how quarantine and your own retention policies take it out of reach.",
          'Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting. Northwind Group is a fictional company, and the file counts and dates are illustrative.',
        ],
        parts: [
          { label: 'How ROT piles up', text: 'One file becomes eight, and years later most of it is never touched again.' },
          { label: 'Data you can lose', text: 'Stolen, encrypted, in scope for requests and surfaced by AI agents.' },
          { label: 'Find it with context', text: 'Redundant, obsolete and trivial, plus where it lives, who can reach it and what is inside.' },
          { label: 'Quarantine, not delete', text: 'Review, stage it out of reach, and let your retention policies do the deletion.' },
        ],
      },
      {
        slug: 'iresops-classification',
        title: 'Scanning and classifying data with Veeam Intelligent ResOps for Microsoft 365',
        description:
          'An animated walkthrough of how iResOps finds sensitive data across Microsoft 365, works out what it is with context rather than patterns, and turns that into labels Purview can enforce.',
        icon: 'search',
        badge: 'Explainer',
        footnote: '4 parts, 18 chapters',
        href: '/tools/iresops-classification/',
        tags: ['iresops', 'microsoft365', 'ai'],
        explainer: 'iresops-classification',
        post: 'labels-you-can-trust-classification',
        about: [
          'Sensitivity labels are only useful when people trust them, and that comes down to the classification behind them. AI agents raise the stakes. Miss a sensitive file and an agent reads it anyway. Over-label and people stop trusting the labels.',
          'This explainer walks through how iResOps scans Microsoft 365, why patterns on their own produce false positives and false negatives, how data elements, exact data profiles, document types and content profiles build up a classification, and how policy and Purview DLP act on it.',
          'Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting. Northwind Group is a fictional company, and the people, numbers and file counts are illustrative.',
        ],
        parts: [
          { label: 'Where is it', text: 'Scan SharePoint, OneDrive and Teams to find where sensitive data lives.' },
          { label: 'What is it', text: 'One number, three meanings. Why patterns fail and context decides.' },
          { label: 'How it decides', text: 'Data elements, exact data profiles and document types, combined by rules.' },
          { label: 'Why it matters', text: 'Toxic combinations, policy, and labels Purview DLP can enforce on agents.' },
        ],
      },
    ],
  },
  {
    id: 'ai-explainers',
    title: 'AI explainers',
    blurb: 'Animated walkthroughs of how AI agents work, the protocols they use and what I have built with them in my lab.',
    icon: 'sparkles',
    tone: 'sky',
    tools: [
      {
        slug: 'ag-ui',
        title: 'How AG-UI works',
        description:
          'An animated walkthrough of AG-UI, the open protocol between an agent and the application a person is looking at. Where it sits next to MCP and A2A, the event stream, how a client renders tool calls, shared state and human in the loop.',
        icon: 'code',
        badge: 'Explainer',
        footnote: '5 parts, 25 chapters',
        href: '/tools/ag-ui/',
        tags: ['ag-ui', 'ai', 'mcp'],
        explainer: 'ag-ui',
        post: 'ag-ui-the-layer-mcp-doesnt-cover',
        about: [
          'MCP connects an agent to tools and data. It has nothing to say about the person in front of it. AG-UI is the open protocol for that joint, an event stream that carries text, tool calls, shared state and pauses for a decision between an agent and the application someone is using.',
          'This explainer covers the protocol. Why request and response breaks for agents, what a client posts and what streams back, how a client renders its own components from tool calls, how shared state travels beside the messages, and how a pause for a person is expressed as a tool call.',
          'The examples come from the Veeam Agent Terminal, a lab build against Veeam Backup & Replication that is not a Veeam product. What I built on top of the protocol has its own explainer, Building a better agent interface.',
        ],
        parts: [
          { label: 'Where it sits', text: 'MCP, A2A and AG-UI, three protocols at three different joints.' },
          { label: 'Why request and response breaks', text: 'Agents run long, take steps, return structure and stop to ask.' },
          { label: 'The communication path', text: 'RunAgentInput in, typed events out, over any transport, with middleware for existing frameworks.' },
          { label: 'How UI gets rendered', text: 'Tool calls as structured events, keyed by name, with client and backend tools.' },
          { label: 'State and human in the loop', text: 'Snapshots and JSON Patch deltas, and a pause expressed as a tool call.' },
        ],
      },
      {
        slug: 'agent-interface',
        title: 'Building a better agent interface',
        description:
          'An animated walkthrough of the Veeam Agent Terminal, a lab build on AG-UI. Tools designed for the agent, my own components, just-in-time access, approvals through a gateway, latency, and the honesty fixes the interface needed.',
        icon: 'terminal',
        badge: 'Explainer',
        footnote: '7 parts, 31 chapters',
        href: '/tools/agent-interface/',
        tags: ['ag-ui', 'ai', 'mcp'],
        explainer: 'agent-interface',
        post: 'building-agent-tools-not-an-api-wrapper',
        about: [
          'I did not want the model inventing a UI. I wanted my UI, driven by the agent. The Veeam Agent Terminal is a lab build against the Veeam Backup & Replication REST API and a Veeam Data Cloud technical preview surface. It is not a Veeam product.',
          'This explainer walks through what I built on AG-UI and why. Composite tools instead of an API wrapper, a renderer map and receipts, quick actions that write prompts rather than calls, grants taken just in time, approvals that go to a gateway rather than the agent, model tiering, and the places the interface had to be made honest.',
          'Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting. Capability names are real. Job names, counts and dashboard values are illustrative. Framework findings are stamped Agno 2.9, ag-ui-protocol 0.1.20 and @ag-ui/client 0.0.57, and may be fixed upstream. One approval case was still open at the time of writing. When a specialist calls a privileged capability directly, the run pauses but no card renders.',
        ],
        parts: [
          { label: 'Tools for the agent', text: 'Composites instead of a tool per endpoint, and risk set in the tool.' },
          { label: 'Your components', text: 'Declared output shapes, one renderer map, receipts and history replay.' },
          { label: 'Quick actions', text: 'Menus that write prompts, generated from what the product allows.' },
          { label: 'Just-in-time access', text: 'A grant list that records what the agent touched, not what it might.' },
          { label: 'Approvals', text: 'A privileged call pauses, and the decision goes to the gateway.' },
          { label: 'Latency is interface', text: 'Model tiers, measured waits, and a counter so a wait reads as progress.' },
          { label: 'Honest interfaces', text: 'Silent failures, echoed receipts and other comfortable untruths, fixed.' },
        ],
      },
    ],
  },
  {
    id: 'identity-explainers',
    title: 'Identity attack explainers',
    blurb: 'Animated walkthroughs of real identity attacks across Active Directory, Entra ID and the cloud. How each one worked, step by step, and what it left behind.',
    icon: 'shield',
    tone: 'coral',
    tools: [
      {
        slug: 'storm-0501',
        title: 'How Storm-0501 moved from AD into Entra ID',
        description:
          'An animated walkthrough of the Storm-0501 attack Microsoft reported in August 2025. Domain Admin on-prem, the Entra Connect server as the bridge, a synced Global Admin with no MFA, a federated backdoor, and the deletion of Azure backups.',
        icon: 'shield',
        badge: 'Explainer',
        footnote: '6 parts, 25 chapters',
        href: '/tools/storm-0501/',
        tags: ['identity', 'entra-id', 'active-directory'],
        explainer: 'storm-0501',
        about: [
          'Storm-0501 never deployed ransomware in Azure. It got an identity, crossed from on-prem Active Directory into Entra ID through the sync infrastructure, gave itself Owner on every subscription, and used those rights to delete the backups and encrypt what was left.',
          'This explainer follows the attack chain step by step, from the first blind spots in Defender coverage to the ransom demand over Microsoft Teams. Then it shows what a password reset and session revoke would leave behind. The MFA method, the federated domain, the role assignments and the deleted backups all survive containment.',
          'Every step comes from Microsoft Threat Intelligence\'s report, "Storm-0501\'s evolving techniques lead to cloud-based ransomware" (27 August 2025). Where Microsoft says "we assess", the explainer says so. Domain and tenant names are placeholders. Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting.',
        ],
        parts: [
          { label: 'The estate', text: 'Several AD domains and Entra tenants, and the gaps in Defender coverage.' },
          { label: 'Into the first tenant', text: 'The Entra Connect server, DCSync, the Directory Sync Account and AzureHound.' },
          { label: 'The way in', text: 'A synced Global Admin with no MFA, reset on-prem and synced up.' },
          { label: 'Making it stick', text: 'A federated backdoor, then Owner on every Azure subscription.' },
          { label: 'Removing recovery', text: 'Data out, backups deleted, locks removed, and encryption with their own key.' },
          { label: 'What a reset leaves', text: 'Reset and revoke fix one account. Everything else stays.' },
        ],
      },
      {
        slug: 'scattered-spider',
        title: 'How Scattered Spider gets in through the help desk',
        description:
          'An animated walkthrough of the help desk social engineering attributed to Scattered Spider. A call as the CFO, a reset, Entra ID mapped, a domain controller copied out of sight, and what was publicly reported about the 2025 Marks & Spencer attack.',
        icon: 'user',
        badge: 'Explainer',
        footnote: '5 parts, 24 chapters',
        href: '/tools/scattered-spider/',
        tags: ['identity', 'entra-id', 'active-directory'],
        explainer: 'scattered-spider',
        about: [
          'Scattered Spider rarely needs an exploit. It gathers what anyone can find about an executive, calls the help desk as that person, and gets the password and registered device reset. From there it is an ordinary sign-in.',
          'This explainer follows a 2025 case ReliaQuest attributed to the group, from that call to Entra ID, virtual desktops, a domain controller shut down so NTDS.dit could be copied, and over 1,400 secrets taken from a CyberArk vault. Then it lays out what has been made public about the Marks & Spencer attack, with each step marked as reported or as said by M&S, and ends on the help desk as a security control.',
          'Sources are ReliaQuest\'s case as reported by CSO Online (July 2025), BleepingComputer\'s reporting (April 2025), and evidence M&S gave to the UK Business and Trade Committee (July 2025). Attribution of the M&S attack to Scattered Spider is reported, not confirmed. The caller\'s line is illustrative. Play it end to end, or turn on "Pause at each chapter" and click through it in a meeting.',
        ],
        parts: [
          { label: 'The call', text: 'Public and breached data, a call as the CFO, and identity checks that pass.' },
          { label: 'Into the directory', text: 'Entra ID mapped, SharePoint searched, then virtual desktops, more accounts and VPN.' },
          { label: 'Taking the directory', text: 'A hidden VM, a domain controller powered off, NTDS.dit, vault secrets and admin roles.' },
          { label: 'M&S, as reported', text: 'What was reported, what M&S said, and the gap nobody has explained.' },
          { label: 'The help desk is a control', text: 'What a reset leaves behind, and what to change at the help desk.' },
        ],
      },
      {
        slug: 'midnight-blizzard',
        title: "How Midnight Blizzard used OAuth apps to read Microsoft's email",
        description:
          "An animated walkthrough of the Midnight Blizzard attack Microsoft disclosed in January 2024. A password spray against a legacy test tenant, an old OAuth app with corporate access, new apps granted full_access_as_app, and the mailboxes they read.",
        icon: 'mail',
        badge: 'Explainer',
        footnote: '5 parts, 20 chapters',
        href: '/tools/midnight-blizzard/',
        tags: ['identity', 'entra-id', 'microsoft365'],
        explainer: 'midnight-blizzard',
        about: [
          'Midnight Blizzard got into Microsoft through a forgotten door. A legacy, non-production test tenant had an account with no MFA, and a test OAuth app in that tenant still had elevated access to the corporate environment. From there the attackers stopped acting as a person and started acting as an app.',
          "This explainer follows the chain from a low and slow password spray through residential proxies, to the test app, to new OAuth apps granted the Exchange Online full_access_as_app role, to the senior leadership, cybersecurity and legal mailboxes they read. Then it shows what a password reset would leave behind, and what Microsoft and Wiz suggest checking.",
          "Sources are Microsoft's MSRC post (19 January 2024), Microsoft Threat Intelligence's guidance for responders (25 January 2024) and Wiz's analysis (8 February 2024). Where a step is Wiz's reconstruction rather than Microsoft's account, the explainer says so. Play it end to end, or turn on \"Pause at each chapter\" and click through it in a meeting.",
        ],
        parts: [
          { label: 'A forgotten test tenant', text: 'An account with no MFA, and a password spray through residential proxies.' },
          { label: 'An app with a way in', text: 'An old test OAuth app with elevated access to the corporate environment.' },
          { label: 'More apps, more access', text: 'New OAuth apps, a user to grant consent, and full_access_as_app.' },
          { label: 'Reading the email', text: 'Senior leadership, cybersecurity and legal mailboxes, and what they were after.' },
          { label: 'What a reset leaves', text: 'Apps, secrets and grants outlive the password, and what to check.' },
        ],
      },
    ],
  },
];

export const allTools = toolCategories.flatMap((category) => category.tools.map((tool) => ({ tool, category })));
