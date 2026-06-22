export const meta = {
  name: 'casper-wf10-gtm',
  description: 'WF10: Build the go-to-market, launch, socials, roadmap & long-term-impact package that maxes the two underrated "free-point" judging criteria and signals a REAL project',
  phases: [
    { title: 'GTM', detail: '19 agents each own one launch/GTM/impact deliverable' },
    { title: 'Synthesize', detail: 'Assemble the GTM & long-term-impact doc' },
  ],
}

const DELIV = {
  type: 'object',
  additionalProperties: false,
  required: ['deliverable', 'summary', 'concreteAssets', 'judgingValue'],
  properties: {
    deliverable: { type: 'string' },
    summary: { type: 'string', description: '3-6 sentence dense summary' },
    concreteAssets: { type: 'array', items: { type: 'string' }, description: 'Specific ready-to-execute assets/copy/steps (handles, post text, slide outline, roadmap rows, etc.)' },
    judgingValue: { type: 'array', items: { type: 'string' }, description: 'Which judging criterion / judge cohort / KPI this serves and how' },
  },
}

const BRIEF = `STRATEGIC BRIEF (from WF1-WF7 swarm):
- Casper Agentic Buildathon 2026, deadline 2026-06-30. Two judging criteria are easy "free points": "Long-Term Launch Plans" (real project with SOCIALS in place + actual deployment plans) and "Potential for Long-Term Impact" (Casper ecosystem growth). Most hackathon teams neglect these — we won't.
- Organizer KPIs: #1 x402 tx volume, #2 DeFiLlama TVL, dev onboarding, RWA, machine economy. Mirror language: "trust layer for the agent economy", "machine economy", "frictionless for users, trusted by institutions, native for machines".
- Jury includes Casper leadership, Halborn/Allium/NOWNodes reps, Web3 VCs, and MEDIA reps (engineer media appeal). Post-hackathon path: technical mentorship, marketing amplification, potential grant & incubation within Casper.
- Working project archetype: an autonomous AI agent managing an RWA-backed DeFi pool, settling via x402 on Casper.
- Casper socials: X @Casper_Network, Telegram CSPRDevelopers (https://t.me/CSPRDevelopers), CSPR.fans community. Grants/incubation via ecosystem@casper.network.
KB for depth: /Users/danish/casper/knowledge-base/02-organizer-strategy.md, 03-sponsors-partners.md, 05-x402-strategy.md, 01-hackathon-mechanics.md.`

const tasks = [
  ['socials', `Stand-up plan for project socials (X/Twitter, Telegram, optional Discord): handles, bios, profile/banner direction, pinned launch post, first-week posting cadence + sample posts. This directly satisfies "socials in place". Read KB 02.`],
  ['branding', `Branding: 3-5 product name options + the recommended one, tagline, visual identity direction, logo concept, domain to register. Mirror Casper's machine-economy language. Read KB 02.`],
  ['landing', `Landing-page plan + actual copy: hero headline/subhead, problem, how-it-works (3 steps), live-agent demo embed, social proof, waitlist/CTA, footer. One-page Next.js. Read KB 05.`],
  ['valuecapture', `Token/value-capture analysis: whether a token is warranted (usually NO for a hackathon) vs x402-fee / take-rate / SaaS value capture. Recommend the cleanest model. Read KB 05.`],
  ['gtm', `Go-to-market: ideal customer profile, the wedge use case, acquisition channels (Casper community, x402/agent dev community, RWA/DeFi users), and the first-100-users plan. Read KB 02.`],
  ['roadmap', `Post-hackathon roadmap: Now (testnet prototype) -> Q3 2026 (mainnet) -> Q4 2026 -> 2027, with concrete milestones tied to x402 volume & TVL. A credible "actual deployment plan". Read KB 02.`],
  ['grant-path', `The Casper grant/incubation application path: how winning converts into follow-on funding (ecosystem@casper.network), what the Association funds, and how to position our ask. Read KB 02.`],
  ['community', `Community-building plan: leverage CSPR.fans (custom task), Casper Telegram/Discord, ambassadors, and a contributor funnel. Tie to the vote campaign. Read KB 01.`],
  ['metrics', `The traction/metrics dashboard to show judges: x402 transactions settled, TVL, active agents, on-chain tx count, GitHub stars, waitlist signups. Which to instrument & display (Allium-aligned). Read KB 03.`],
  ['bd', `Business-development angles within the Casper ecosystem: integrations (CSPR.trade, CSPR.cloud, RWA issuers), co-marketing with sponsors, and named partnership targets. Read KB 03.`],
  ['content', `Demo-day & launch content plan: the announcement X thread, a short blog/Mirror post, and a press blurb. Provide actual draft copy mirroring Casper's narrative. Read KB 02.`],
  ['media', `Media-appeal engineering for the MEDIA judges: the newsworthy angle ("first autonomous agent doing X via x402 on a WASM-native L1"), a one-page press kit outline, quotable lines. Read KB 03.`],
  ['opensource', `Open-source community strategy: license choice, CONTRIBUTING/docs, good-first-issues, and how openness scores on transparency & long-term impact. Read KB 06.`],
  ['legal', `Legal/compliance posture for an RWA/agentic-DeFi project: disclaimers, "not financial advice", KYC/jurisdiction considerations, and how compliance-readiness signals a REAL long-term project (ERC-3643 angle). Read KB 02.`],
  ['vc-narrative', `The investability narrative for Web3 VC judges: market size (agentic commerce/RWA), wedge, moat, traction plan, and a crisp "the ask". Quotable TAM stats. Read KB 05.`],
  ['mainnet', `Concrete mainnet-deployment plan & timeline (testnet -> audit -> mainnet), incl. using the $100k x402 credits + Halborn audit as the runway. Read KB 05.`],
  ['businessmodel', `Sustainable business/revenue model: x402 fee take-rate, premium MCP tools, enterprise SaaS for RWA — with rough unit economics. Read KB 05.`],
  ['moat', `Long-term defensibility/moat: data network effects (Allium-style), agent reputation, integrations, first-mover on Casper x402. Positioning vs future competitors. Read KB 06.`],
  ['demoday', `Demo-day presentation structure: slide-by-slide outline (problem, solution, live demo, traction, roadmap, ask), timing, the live on-chain moment, and Q&A prep for tough judge questions. Read KB 01.`],
]

phase('GTM')
const items = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`We aim to WIN the Casper Agentic Buildathon 2026, including the underrated Long-Term Launch & Impact criteria.\n${BRIEF}\n\nYOUR DELIVERABLE (${key}): ${prompt}\n\nRead the cited KB file (Read tool) for ground truth, then produce concrete, ready-to-use assets/copy. No vague advice.`,
      { label: key, phase: 'GTM', schema: DELIV, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Assembling GTM & impact doc from ${items.length}/${tasks.length} deliverables`)
const md = await agent(
  `We aim to WIN the Casper Agentic Buildathon 2026.\n${BRIEF}\n\nBelow are ${items.length} structured GTM/launch/impact deliverables (JSON).\n\nDELIVERABLES:\n${JSON.stringify(items, null, 2)}\n\nWrite a COMPREHENSIVE, ready-to-execute doc in GitHub-flavored markdown titled "# 10 — Go-To-Market, Launch, Socials & Long-Term Impact". Sections: Brand & Socials (handles, bios, launch posts — the "socials in place" proof); Landing Page (copy ready to ship); Roadmap & Mainnet Plan (the "actual deployment plan"); Traction & Metrics To Show; Community & Vote Synergy; Media Kit & Press Angle; VC/Investability Narrative; Business Model & Moat; Grant/Incubation Path; Demo-Day Deck Outline. Provide actual draft copy where relevant. End with "## How This Wins the Launch-Plan & Long-Term-Impact Criteria" and "## Sources/References". Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/10-gtm-impact.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 10-gtm-impact.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { md, count: items.length, taskCount: tasks.length }
