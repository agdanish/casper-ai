export const meta = {
  name: 'casper-wf7-domain',
  description: 'WF7: Survey the state-of-the-art in Agentic AI, DeFi, and RWA + real-world pain points, so our idea solves a genuine problem with credible technique',
  phases: [
    { title: 'Research', detail: '21 agents survey agent frameworks, DeFi/RWA primitives, and real pain points' },
    { title: 'Synthesize', detail: 'Assemble domain state-of-the-art knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'winningImplications', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense, specific summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete facts: frameworks, protocols, numbers, techniques, URLs.' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted' },
    winningImplications: { type: 'array', items: { type: 'string' }, description: 'How this informs a winning, credible, real-world-useful build' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — We will build an Agentic-AI + DeFi/RWA dApp on Casper for the buildathon. We need command of the domain state-of-the-art and REAL pain points so our idea is credible & genuinely useful (judging weights 'Real-World Applicability' and 'Use of AI/Agentic Systems'). Today 2026-06-22. Ground EVERY claim in real web sources.`

const tasks = [
  ['agent-frameworks', `Agentic-AI frameworks in 2026: LangGraph, CrewAI, AutoGen/AG2, OpenAI Agents SDK, Claude Agent SDK, LlamaIndex agents. Strengths, when to use which for an on-chain agent backend.`],
  ['multiagent-patterns', `Multi-agent system patterns: orchestrator-worker, planner-executor, debate/deliberation, blackboard, swarm. Which map cleanly to on-chain tasks (e.g. DAO deliberation)?`],
  ['agent-blockchain', `AI agents + blockchain integration patterns in 2026: agents that sign/send tx, read state, use tools/MCP, manage keys/wallets. Best practices & risks of autonomous on-chain agents.`],
  ['tool-use', `LLM tool-use / function-calling / MCP for blockchain actions: how agents reliably call contracts, handle failures, confirm tx, avoid hallucinated calls. Reliability techniques.`],
  ['defi-primitives', `DeFi primitives landscape 2026: AMMs/DEXs, lending, vaults, yield aggregators, perps, LSTs, stablecoins. Which exist on Casper vs would need building?`],
  ['yield-routing', `Yield-routing / auto-rebalancing agents (example direction 1): how vaults/robo-advisors/yield optimizers work (Yearn, Beefy, Sommelier). What an agentic version adds.`],
  ['rwa-landscape', `RWA tokenization landscape 2026: market size, leaders (Ondo, Centrifuge, Maple, BlackRock BUIDL, Securitize), asset classes (treasuries, credit, real estate), standards (ERC-3643/-1400).`],
  ['rwa-oracles', `RWA oracles & off-chain data verification (example direction 2): Chainlink, proof-of-reserve, attestations, how off-chain asset data gets trustworthily on-chain. Pain points.`],
  ['onchain-identity', `On-chain identity, reputation & attestation systems: EAS, verifiable credentials, soulbound tokens, agent reputation scores. How to give an agent a verifiable identity/reputation.`],
  ['zk-compliance', `ZK + compliance/KYC (example direction 4): zero-knowledge KYC/AML, privacy-preserving credentials, compliance tokens. Tools (zk frameworks) & feasibility in 8 days.`],
  ['dao-automation', `DAO governance automation (example direction 3): autonomous proposal analysis, treasury management agents, execution. Existing tools (Aragon, Tally, Colony) & the agentic gap.`],
  ['risk-models', `AI risk-assessment models for DeFi/RWA: credit scoring, liquidation risk, fraud/anomaly detection, portfolio risk. Lightweight models usable in an agent demo.`],
  ['offchain-onchain', `Patterns for off-chain compute -> on-chain settlement (oracles, keepers, verifiable compute, TEEs, optimistic/zk proofs). How an agent posts trustworthy results on-chain.`],
  ['portfolio-mgmt', `Autonomous portfolio management / robo-advisors in crypto: what works, regulatory gray areas, what a compelling agentic-portfolio demo shows.`],
  ['agent-trust', `Trust-minimization for autonomous agents: spending limits, policy guardrails, human-in-the-loop vs full autonomy, verifiable agent actions. How to make 'autonomous' safe & credible.`],
  ['defi-painpoints', `REAL DeFi pain points users actually have in 2026 (gas/UX, yield discovery, risk, fragmentation, rug risk, tax/reporting). Which could an agent genuinely solve?`],
  ['rwa-painpoints', `REAL RWA pain points (illiquidity, verification, compliance cost, fractional access, data provenance, settlement). Which could an agent on Casper genuinely solve?`],
  ['m2m-commerce', `Machine-to-machine commerce & agent-to-agent economies: agents buying data/compute/APIs from each other. Concrete near-term use cases that pair with x402.`],
  ['regulation', `Regulatory landscape for agentic DeFi/RWA 2026 (MiCA, US, security tokens, AI regulation). Constraints & opportunities that shape a credible 'long-term' project.`],
  ['credible-technique', `Synthesize: what combination of AI technique + DeFi/RWA primitive + Casper feature reads as both NOVEL and CREDIBLE (not a toy) to expert judges? Identify the strongest technical pairings.`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively. Return dense, specific, ground-truth findings only.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} domain findings`)
const markdown = await agent(
  `${CTX}\n\nBelow are ${findings.length} structured findings (JSON) on the agentic-AI / DeFi / RWA domain.\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE ground-truth knowledge-base doc in GitHub-flavored markdown titled "# 07 — Agentic AI / DeFi / RWA: State of the Art & Real Pain Points". Sections: Agent Frameworks & Multi-Agent Patterns (what to use for an on-chain agent); AI x Blockchain Integration & Reliability; DeFi Primitives (and what exists on Casper); RWA Landscape & Oracles; On-Chain Identity/Reputation & ZK-Compliance; DAO Automation; Trust-Minimization for Autonomous Agents; REAL Pain Points (DeFi & RWA — the problems worth solving); Machine-to-Machine Commerce + x402. End with "## The Strongest Technical Pairings" (novel-yet-credible AI+DeFi/RWA+Casper combinations, ranked) and "## Sources". Be specific & quantitative. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/07-domain-sota.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 07-domain-sota.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
