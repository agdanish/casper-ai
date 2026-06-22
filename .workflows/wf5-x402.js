export const meta = {
  name: 'casper-wf5-x402',
  description: 'WF5: Deep research on x402 & agentic payments — the strategic center, since $100k of the prize is x402 ecosystem credits and Casper is betting its narrative on it',
  phases: [
    { title: 'Research', detail: '20 agents map x402 origin, mechanics, ecosystem, use cases & competitors' },
    { title: 'Synthesize', detail: 'Assemble x402 strategy knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'winningImplications', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense, specific summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete facts w/ specifics (who, when, numbers, mechanics, URLs).' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted' },
    winningImplications: { type: 'array', items: { type: 'string' }, description: 'How to exploit x402 to win this buildathon (the credits prize + judge appeal)' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — $100k of the $150k Casper Agentic Buildathon prize is "x402 ecosystem credits", and Casper is the first WASM-native L1 with a live x402 facilitator. x402 is clearly the strategic heart of this buildathon. We want to WIN, so we must deeply understand x402 and build something that showcases it brilliantly. Today 2026-06-22. Ground EVERY claim in real web sources.`

const tasks = [
  ['origin', `x402 origin story: Coinbase announced x402 (~May 2025) reviving the HTTP 402 "Payment Required" status for machine-native payments. Who built it, the motivation, the open standard, and timeline of adoption.`],
  ['mechanics', `x402 protocol mechanics in detail: client requests resource -> server returns 402 + payment requirements -> client signs a payment payload (e.g. EIP-3009 / stablecoin transfer authorization) -> facilitator verifies/settles -> resource returned. Document the full handshake & data structures.`],
  ['facilitator', `The "facilitator" role in x402: what it does (verify + settle payments), why a chain runs one, and what Casper's live facilitator provides. How sponsored facilitator usage works as a prize.`],
  ['casper-vs-coinbase', `Casper's x402 implementation vs Coinbase/Base's: what's the same, what's Casper-specific (WASM-native, predictable gas, CSPR/stablecoin settlement). Why is "first WASM-native L1 with live x402" a real differentiator?`],
  ['ecosystem', `The broader x402 ecosystem in 2026: who is building with x402 (Coinbase, Cloudflare?, AI-agent startups, API providers, MCP tools). Adoption signals & momentum.`],
  ['vs-standards', `x402 vs other agent-payment standards/initiatives: Google AP2 (Agent Payments Protocol), Skyfire, Nevermined, Lightning/L402 (Macaroons), Stripe agent tooling. Compare & position.`],
  ['usecases', `Canonical x402 use cases: pay-per-API-call, pay-per-inference, machine-to-machine commerce, agent data purchases, metered content, micro-tipping. Which are most compelling for a hackathon demo?`],
  ['x402-mcp', `x402 + MCP combined: how a paid MCP tool works (agent discovers tool, hits 402, pays, gets result). The 'monetized MCP' pattern. Is anyone doing this? Big opportunity?`],
  ['market', `Agentic commerce / machine economy market size & projections 2026-2030. How big is the 'agents paying for services' thesis, who's forecasting it, key numbers for our pitch.`],
  ['monetization', `Builder monetization models on x402: how a dev earns by exposing paid endpoints; pricing per request; settlement currency; revenue examples. How could OUR project make money via x402?`],
  ['demos', `Real x402 demo apps & case studies (Coinbase x402 demos, hackathon projects, the Casper IBW 'first x402 agent'). What do they look like; what can we beat?`],
  ['credits-econ', `The $100k 'x402 ecosystem credits' prize: what exactly are they, how redeemed, real cash value, and what behavior Casper is buying (seeded x402 transaction volume). Strategic read.`],
  ['why-credits', `Why award credits instead of cash for the bulk of the pool? What does it tell us about what Casper measures (x402 usage)? How do we design a project that NATURALLY generates lots of x402 transactions?`],
  ['security', `x402 security considerations: replay protection, authorization scope, double-spend, facilitator trust, agent key custody, rate-limit abuse. (Halborn-judge alignment.)`],
  ['rwa-x402', `x402 for RWA: paying for verified off-chain data feeds, oracle queries, compliance attestations, document verification. The RWA-oracle-via-x402 pattern (example direction 2).`],
  ['dx', `x402 developer experience: SDKs, middleware (e.g. express/next middleware), client libs, how hard to integrate a paid endpoint, time-to-first-payment. Practical build effort.`],
  ['competitors-agentpay', `Profile agent-payment competitors/projects (Skyfire, Nevermined, Payman, Catena, etc.) and what they got right/wrong — to differentiate our build.`],
  ['killer-apps', `Brainstorm + validate the most compelling x402 'killer apps' for autonomous agents on Casper that align with DeFi/RWA and would wow this jury. Rank by impressiveness x feasibility in 8 days.`],
  ['future', `The future of machine-to-machine / agent-to-agent payments and where x402 fits. Visionary framing & quotable stats for the 'long-term impact' judging criterion.`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively. Return dense, specific, ground-truth findings only.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} x402 findings`)
const markdown = await agent(
  `${CTX}\n\nBelow are ${findings.length} structured findings (JSON) on x402 & agentic payments.\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE ground-truth knowledge-base doc in GitHub-flavored markdown titled "# 05 — x402 & Agentic Payments: The Strategic Center". Sections: What x402 Is & Where It Came From; The Handshake (mechanics + diagram-in-words); Casper's x402 Facilitator (why 'first WASM-native L1' matters); The Ecosystem & Competing Standards (table); Killer Use Cases (ranked by wow x feasibility); The Monetized-MCP Pattern; The $100k Credits Prize Decoded (what Casper is really buying = x402 tx volume); Designing for Max x402 Transactions; Security (Halborn angle); x402 for RWA; Market Size & Quotables. End with "## Strategic Implications — How To Win With x402" (the single most important section: 12-15 bullets on building an x402-native winning project) and "## Sources". Be specific & quantitative. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/05-x402-strategy.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 05-x402-strategy.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
