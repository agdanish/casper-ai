export const meta = {
  name: 'casper-wf3-sponsors',
  description: 'WF3: Decode why each sponsor/partner (Halborn, Allium, NOWNodes, DoraHacks, IBW, x402) funds this buildathon and how to align our build to win their favor & in-kind prizes',
  phases: [
    { title: 'Research', detail: '20 agents profile each sponsor/partner + judge persona and how to appeal' },
    { title: 'Synthesize', detail: 'Assemble sponsor-alignment knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'winningImplications', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense, specific, ground-truth summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete facts w/ specifics (services, clients, business model, numbers, URLs).' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted' },
    winningImplications: { type: 'array', items: { type: 'string' }, description: 'How to align our build to this sponsor/judge to win favor & in-kind prizes' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — We aim to WIN the Casper Agentic Buildathon 2026. Sponsors spend money for strategic reasons; if our build serves a sponsor's business interest we gain judge favor + $20k in-kind prizes + recognition. Co-sponsors: Halborn x Allium x NOWNodes. Organizer: Casper Association. Platform: DoraHacks. Event partner: Istanbul Blockchain Week. Jury includes Casper leadership, partner reps, Web3 investors, ecosystem leaders, media. Today 2026-06-22. Ground EVERY claim in real web sources.`

const tasks = [
  ['halborn-what', `Halborn: blockchain security & audit firm. Services (smart-contract audits, pentesting, advisory), notable clients, size, reputation. Fetch halborn.com.`],
  ['halborn-why', `Why would Halborn co-sponsor a Casper agentic buildathon? Their commercial interest (audit pipeline, agent-security narrative, x402 security). What do they want builders to demonstrate?`],
  ['allium-what', `Allium: blockchain data/analytics platform. Products (enterprise on-chain data, wallet/transaction analytics), customers, business model. Fetch allium.so.`],
  ['allium-why', `Why would Allium co-sponsor? Their interest in agentic/x402 transaction data, RWA analytics. What build would showcase value to them?`],
  ['nownodes-what', `NOWNodes: blockchain node infrastructure / RPC-as-a-service provider (part of ChangeNOW ecosystem). Services, supported chains, business model. Fetch nownodes.io.`],
  ['nownodes-why', `Why would NOWNodes co-sponsor? Their interest in driving RPC/node usage on Casper. How can our build use/showcase their infra to win favor?`],
  ['dorahacks-what', `DoraHacks: hackathon & grant platform. BUIDL, quadratic funding, governance, ecosystem reach. Business model and scale. Fetch dorahacks.io.`],
  ['dorahacks-win', `How to stand out & win on DoraHacks specifically: BUIDL page best practices, how voting/curation works on-platform, what gets amplified. Search past DoraHacks winners.`],
  ['ibw', `Istanbul Blockchain Week: what it is, audience, scale, why Casper made it the event partner, and the June 2 workshop's role. Fetch istanbulblockchainweek.com.`],
  ['x402-origin', `x402 protocol origin: created by Coinbase (~May 2025) as an HTTP-402 agent-payment standard. Why did Casper adopt/implement it natively, and what's the relationship to Coinbase/Base? Is Coinbase a stakeholder here?`],
  ['appeal-security', `Concrete ways to make our build appeal to Halborn (security judge): audit-ready contracts, threat modeling, secure x402 auth, safe agent autonomy guardrails. What earns security credibility?`],
  ['appeal-data', `Concrete ways to appeal to Allium (data judge): emit rich on-chain events, analytics dashboards, verifiable data feeds, RWA data provenance. What showcases data value?`],
  ['appeal-infra', `Concrete ways to appeal to NOWNodes (infra judge): heavy/efficient RPC usage, streaming/SSE, demonstrate scale, multi-chain. What showcases infra value?`],
  ['inkind', `The $20k in-kind co-sponsor rewards: estimate what Halborn (audit credits?), Allium (data API credits?), NOWNodes (node/RPC credits?) likely each offer, and how to qualify for them.`],
  ['judges-profile', `Profile the jury composition: Casper Association leadership + technical experts, partner-org reps, Web3 investors, ecosystem leaders, media. What does each cohort weight most?`],
  ['judges-vc', `Web3 investors as judges: what do crypto VCs look for in agentic AI / DeFi / RWA projects in 2026 (market size, moat, traction, team)? How to signal investability in a hackathon demo.`],
  ['judges-media', `Media judges: what makes a project newsworthy/coverable (first-of-kind, bold narrative, demo-able wow, meme-ability)? How to engineer media appeal.`],
  ['sponsor-overlap', `Which sponsors already integrate with Casper or each other (Halborn audited Casper? Allium indexes Casper? NOWNodes supports Casper RPC?). Cross-promotion & credibility angles.`],
  ['cosponsor-strategy', `Synthesize a strategy to win sponsor-special recognition & in-kind prizes even though there is one unified track: which 1-2 sponsors should we deliberately delight, and how?`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively. Return dense, specific, ground-truth findings only.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} sponsor findings`)
const markdown = await agent(
  `${CTX}\n\nBelow are ${findings.length} structured findings (JSON) profiling the buildathon's sponsors, partners, and judge personas.\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE ground-truth knowledge-base doc in GitHub-flavored markdown titled "# 03 — Sponsors, Partners & Judges: Motivation & Alignment". Sections: The Money Map (who funds this & why — table per sponsor: who / business model / why they sponsor / what they want to see); Halborn (security) Alignment Playbook; Allium (data) Alignment Playbook; NOWNodes (infra) Alignment Playbook; DoraHacks Platform Tactics; Istanbul Blockchain Week & x402/Coinbase Angle; The Jury Decoded (Casper / partners / VCs / media — what each weights); The $20k In-Kind Prize Strategy; Sponsor-Delight Plan (which 1-2 to deliberately win). End with "## Strategic Implications — Sponsor-Alignment Scorecard" (concrete build features mapped to sponsor wins) and "## Sources". Be specific. Return ONLY the markdown.`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
