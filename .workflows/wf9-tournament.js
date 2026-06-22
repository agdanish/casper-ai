export const meta = {
  name: 'casper-wf9-tournament',
  description: 'WF9: Generate 16 candidate projects from distinct angles, score each against the full rubric, adversarially stress-test the finalists, and pick THE winning project',
  phases: [
    { title: 'Generate', detail: '16 agents each propose one differentiated, buildable winning project' },
    { title: 'Score', detail: 'Each candidate scored against the 8 criteria + feasibility + differentiation + vote-ability' },
    { title: 'StressTest', detail: 'Adversarial feasibility/kill-shot review of the top finalists' },
    { title: 'Decide', detail: 'Rank, pick the winner + runners-up, write the decision doc' },
  ],
}

const IDEA = {
  type: 'object',
  additionalProperties: false,
  required: ['name', 'tagline', 'problem', 'howItWorks', 'agenticMechanism', 'x402Usage', 'defiRwaAngle', 'casperContracts', 'novelty', 'feasibility8day', 'sponsorAlignment', 'voteAppeal', 'risks'],
  properties: {
    name: { type: 'string', description: 'Memorable product name' },
    tagline: { type: 'string', description: 'One-line positioning' },
    problem: { type: 'string', description: 'The real-world problem solved (DeFi/RWA)' },
    howItWorks: { type: 'string', description: 'End-to-end how it works' },
    agenticMechanism: { type: 'string', description: 'The MEANINGFUL agentic/autonomous AI part (planning, multi-agent, MCP tool-use) — not a wrapper' },
    x402Usage: { type: 'string', description: 'How it uses x402 and generates ongoing x402 transaction volume' },
    defiRwaAngle: { type: 'string', description: 'The DeFi and/or RWA value' },
    casperContracts: { type: 'string', description: 'What Casper smart contracts (Odra) get deployed on Testnet; the tx-producing on-chain component' },
    novelty: { type: 'string', description: 'Why this is novel vs the 52 BUIDLs and the 4 official examples' },
    feasibility8day: { type: 'string', description: 'Honest assessment of building a working prototype in ~8 days' },
    sponsorAlignment: { type: 'string', description: 'How it delights Halborn / Allium / NOWNodes' },
    voteAppeal: { type: 'string', description: 'Why the community would vote for it on CSPR.fans' },
    risks: { type: 'array', items: { type: 'string' } },
  },
}

const SCORE = {
  type: 'object',
  additionalProperties: false,
  required: ['ideaName', 'scores', 'feasibility', 'differentiation', 'voteability', 'sponsorFit', 'weightedTotal', 'verdict', 'rationale'],
  properties: {
    ideaName: { type: 'string' },
    scores: {
      type: 'object', additionalProperties: false,
      required: ['technicalExecution', 'innovation', 'agenticUse', 'realWorld', 'uxDesign', 'workingContracts', 'launchPlan', 'longTermImpact'],
      properties: {
        technicalExecution: { type: 'number' }, innovation: { type: 'number' }, agenticUse: { type: 'number' },
        realWorld: { type: 'number' }, uxDesign: { type: 'number' }, workingContracts: { type: 'number' },
        launchPlan: { type: 'number' }, longTermImpact: { type: 'number' },
      },
      description: 'Each scored 0-10 against the official criterion',
    },
    feasibility: { type: 'number', description: '0-10: can a small team ship a working Testnet prototype in 8 days' },
    differentiation: { type: 'number', description: '0-10: white-space vs the field' },
    voteability: { type: 'number', description: '0-10: CSPR.fans community-vote appeal' },
    sponsorFit: { type: 'number', description: '0-10: Halborn+Allium+NOWNodes alignment' },
    weightedTotal: { type: 'number', description: 'Your overall weighted score 0-100' },
    verdict: { type: 'string', enum: ['finalist', 'strong', 'weak', 'kill'] },
    rationale: { type: 'string' },
  },
}

const BRIEF = `STRATEGIC BRIEF (from WF1-WF7 swarm, web-grounded):
- Casper Agentic Buildathon 2026, deadline 2026-06-30 (~8 days from 2026-06-22). $150k = $30k cash + $100k x402 credits (Casper is BUYING x402 tx volume) + $20k in-kind. Field: 52 BUIDLs, ~314 hackers.
- MUST: Agentic AI + DeFi and/or RWA, on Casper. Required to qualify: working prototype on Casper Testnet with a transaction-producing on-chain component + open-source repo + demo video.
- Win paths: top-3 CSPR.fans community vote (auto-advance) OR builder-merit -> jury on 8 criteria (Technical Execution, Innovation, Use of AI/Agentic, Real-World Applicability DeFi/RWA, UX/Design, Working Smart Contracts, Long-Term Launch Plans, Long-Term Impact).
- Organizer KPIs: #1 x402 tx volume, #2 DeFiLlama TVL, dev onboarding, RWA, machine economy. Language: "trust layer for the agent economy", "machine economy".
- Sponsors to delight: Halborn (secure/audit-ready contracts + x402 hardening), Allium (rich on-chain events + analytics + TVL), NOWNodes (RPC usage).
- Tech: Odra (Rust) contracts on Testnet; CSPR.cloud APIs; Casper + CSPR.trade MCP servers; CSPR.click AI Agent Skill; x402 facilitator (~$0.001/tx, ~400ms); SSE https://node.testnet.casper.network/events.
- 4 OFFICIAL example directions (likely OVER-built by competitors, treat as derivative/risky baselines to BEAT, not copy): (1) yield-routing MCP agent, (2) RWA oracle agent w/ on-chain identity/reputation, (3) multi-agent DAO governance, (4) ZK-KYC compliance agent.
- Prior winners: CasPay (recurring payments), Shroud (ZK privacy), CasperLink (intent cross-chain swaps).
- Emerging thesis: autonomous AI agent managing an RWA-backed DeFi pool, settling via x402 = hits x402 volume + TVL + Halborn + Allium at once. Pressure-test this AND find something even better.
KB for depth: /Users/danish/casper/knowledge-base/{01..07}-*.md — read 05 (x402), 06 (white-space/competition), 07 (domain), 02 (organizer KPIs) especially.`

// distinct generation angles — each agent must produce a DIFFERENTIATED, buildable winner
const angles = [
  ['yield-evolved', 'Evolve the yield-routing agent (example 1) into something clearly novel & defensible — not the template. Differentiate hard.'],
  ['rwa-oracle-evolved', 'Evolve the RWA-oracle-with-on-chain-identity agent (example 2) into a sharp, non-obvious product. Differentiate hard.'],
  ['dao-swarm-evolved', 'Evolve multi-agent DAO governance (example 3) into a genuinely useful, demoable product. Differentiate hard.'],
  ['zk-kyc-evolved', 'Evolve ZK-KYC compliance (example 4) into something feasible-yet-novel in 8 days. Differentiate hard.'],
  ['x402-marketplace', 'An x402-native marketplace/exchange where autonomous agents BUY & SELL data/compute/services from each other (machine economy). Maximize x402 tx volume.'],
  ['monetized-mcp', 'A "monetized MCP" platform: paid MCP tools that agents discover and pay-per-call via x402 on Casper. Novel infrastructure play.'],
  ['rwa-credit-agent', 'An autonomous RWA-backed lending/credit underwriting agent (real-world asset collateral, AI risk model, on-chain settlement).'],
  ['treasury-manager', 'An autonomous treasury/portfolio manager for DAOs/funds blending RWA (tokenized T-bills) + DeFi, with x402-paid data feeds.'],
  ['defi-insurance', 'An agentic DeFi insurance / risk-cover product with autonomous claims/risk assessment and on-chain payouts.'],
  ['rwa-realestate', 'A real-estate or commodity RWA tokenization + autonomous management/rental-income-distribution agent on Casper.'],
  ['arb-liquidity', 'An autonomous cross-protocol liquidity/arbitrage/market-making agent that generates heavy on-chain + x402 activity.'],
  ['agent-reputation', 'Trust-minimized agent IDENTITY & REPUTATION infrastructure (verifiable on-chain agent reputation) that other builders plug into — an ecosystem primitive.'],
  ['consumer-app', 'A consumer-facing, mass-appeal "agent that does X for you" app engineered for CSPR.fans VOTES + real DeFi/RWA utility.'],
  ['compliance-audit', 'An institutional compliance/audit-trail agent (Halborn+Allium-aligned) producing verifiable, analytics-rich on-chain records for regulated RWA.'],
  ['data-feed-x402', 'An agentic verifiable data-feed / oracle network monetized entirely via x402 pay-per-query (RWA price/risk data).'],
  ['invoice-payments', 'An autonomous invoice/subscription/payments-and-treasury agent for businesses (RWA cashflows) settling via x402 — evolve CasPay (prior winner) into agentic+RWA.'],
]

phase('Generate')
const generated = (await parallel(
  angles.map(([key, prompt]) => () =>
    agent(`We must WIN the Casper Agentic Buildathon 2026 with ONE killer project.\n${BRIEF}\n\nYOUR ANGLE (${key}): ${prompt}\n\nRead KB files 05/06/07/02 (Read tool) for ground truth. Then propose ONE concrete, differentiated, BUILDABLE-in-8-days winning project. Be specific and realistic — it must have a working Casper Testnet contract producing transactions, meaningful agentic autonomy, and x402 usage. Return the structured idea.`,
      { label: `gen:${key}`, phase: 'Generate', schema: IDEA, model: 'sonnet' })
  )
)).filter(Boolean)
log(`Generated ${generated.length} candidate projects`)

phase('Score')
const scored = (await parallel(
  generated.map((idea) => () =>
    agent(`We must WIN the Casper Agentic Buildathon 2026.\n${BRIEF}\n\nScore this candidate project HONESTLY and skeptically against the official rubric + feasibility + differentiation + vote-ability + sponsor fit. Penalize over-scoped or derivative ideas. Reward novel-yet-feasible projects that maximize x402 volume + TVL + working-contract + agentic depth.\n\nCANDIDATE:\n${JSON.stringify(idea, null, 2)}\n\nReturn the structured score.`,
      { label: `score:${idea.name}`.slice(0, 40), phase: 'Score', schema: SCORE, model: 'sonnet' })
  )
)).filter(Boolean)

// rank by weightedTotal, take top 5 finalists for adversarial stress-test
const ranked = scored.slice().sort((a, b) => (b.weightedTotal || 0) - (a.weightedTotal || 0))
const finalistNames = ranked.slice(0, 5).map((s) => s.ideaName)
const finalists = generated.filter((g) => finalistNames.includes(g.name))
log(`Top finalists: ${finalistNames.join(' | ')}`)

phase('StressTest')
const stress = (await parallel(
  finalists.map((idea) => () =>
    agent(`Adversarially STRESS-TEST this finalist for the Casper Agentic Buildathon (8 days to a working Testnet prototype + demo). Try to KILL it: what is the hardest technical blocker, the 8-day feasibility risk, the part most likely to be vaporware in the demo, the differentiation weakness, and the single biggest reason a jury or the community would NOT pick it? Then state what it would take to de-risk it and whether it survives.\n${BRIEF}\n\nFINALIST:\n${JSON.stringify(idea, null, 2)}\n\nReturn a JSON object.`,
      { label: `stress:${idea.name}`.slice(0, 40), phase: 'StressTest',
        schema: { type: 'object', additionalProperties: false, required: ['ideaName', 'hardestBlocker', 'feasibilityRisk', 'vaporwareRisk', 'differentiationWeakness', 'biggestRejectionReason', 'deRiskPlan', 'survives'], properties: { ideaName: { type: 'string' }, hardestBlocker: { type: 'string' }, feasibilityRisk: { type: 'string' }, vaporwareRisk: { type: 'string' }, differentiationWeakness: { type: 'string' }, biggestRejectionReason: { type: 'string' }, deRiskPlan: { type: 'string' }, survives: { type: 'boolean' } } },
        model: 'sonnet' })
  )
)).filter(Boolean)

phase('Decide')
log('Selecting the winning project')
const md = await agent(
  `We must WIN the Casper Agentic Buildathon 2026. You are the head of strategy making the FINAL CALL on which single project we build.\n${BRIEF}\n\nALL ${generated.length} CANDIDATES:\n${JSON.stringify(generated, null, 2)}\n\nSCORES:\n${JSON.stringify(ranked, null, 2)}\n\nADVERSARIAL STRESS-TESTS OF FINALISTS:\n${JSON.stringify(stress, null, 2)}\n\nWrite a decisive markdown document titled "# 09 — Idea Tournament: The Winning Project Decision". Sections: Tournament Summary (table of all candidates with weighted scores, sorted); The Finalists & Their Stress-Tests; THE DECISION (pick ONE winner — name it, justify why it beats every runner-up on the rubric + feasibility + x402-volume + votes + sponsor fit, and incorporate the de-risk plan); Runner-Up & Pivot Option (1-2 backups if the winner hits a blocker); Why We Will Win With This (map the winner to each of the 8 criteria + both win-paths). Be decisive and specific — a real recommendation, not a survey. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/09-idea-tournament.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 09-idea-tournament.md (<charcount> chars)" plus the chosen winner's name.`,
  { label: 'decide-winner', phase: 'Decide' }
)

return { md, generated: generated.length, finalists: finalistNames }
