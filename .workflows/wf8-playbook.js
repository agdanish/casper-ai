export const meta = {
  name: 'casper-wf8-playbook',
  description: 'WF8: Reverse-engineer the judging rubric into a concrete score-maximization PLAYBOOK — each agent owns one winning deliverable, grounded in KB 01-07',
  phases: [
    { title: 'Playbook', detail: '20 agents each own one winning deliverable/tactic, grounded in the knowledge base' },
    { title: 'Synthesize', detail: 'Assemble the winning playbook doc' },
  ],
}

const DELIV = {
  type: 'object',
  additionalProperties: false,
  required: ['deliverable', 'summary', 'concreteSteps', 'criteriaMaximized', 'pitfalls'],
  properties: {
    deliverable: { type: 'string' },
    summary: { type: 'string', description: '3-6 sentence dense summary of the tactic/deliverable' },
    concreteSteps: { type: 'array', items: { type: 'string' }, description: 'Specific, actionable steps/checklist items — not vague advice' },
    criteriaMaximized: { type: 'array', items: { type: 'string' }, description: 'Which of the 8 judging criteria (or sponsor/vote goals) this maximizes and how' },
    pitfalls: { type: 'array', items: { type: 'string' }, description: 'What loses points / common mistakes to avoid' },
  },
}

const BRIEF = `STRATEGIC BRIEF (from WF1-WF7 swarm, all web-grounded):
- Buildathon: Casper Agentic Buildathon 2026, deadline 2026-06-30 (~8 days left from 2026-06-22). $150k = $30k cash (prior event paid 1st $10k/2nd $7k/3rd $3k) + $100k x402 ecosystem credits (sponsored facilitator usage = Casper buying x402 tx volume) + $20k in-kind (Halborn audit / Allium data / NOWNodes RPC credits). Field: 52 BUIDLs, ~314 hackers — beatable.
- Two advancement paths: (a) TOP-3 community vote on CSPR.fans (Telegram mini-app @csprfans_bot) auto-advance, bypass jury; voters need >=10k fan points to count; custom project task requestable via ecosystem@casper.network; 1.5M CSPR voter pool; leaderboard resets Jun 30. (b) Builder Merit = working prototype on Casper Testnet with a transaction-producing on-chain component.
- 8 final criteria: Technical Execution, Innovation & Originality, Use of AI/Agentic Systems, Real-World Applicability (DeFi & RWA), UX & Design, Working Smart Contracts (deployed on Testnet), Long-Term Launch Plans (real socials + deployment plans), Potential for Long-Term Impact (Casper ecosystem growth).
- Organizer KPIs (ranked): #1 x402 transaction volume, #2 DeFiLlama-visible TVL, dev onboarding, RWA adoption, machine-economy narrative. Mirror their language: "trust layer for the agent economy", "machine economy", "frictionless for users, trusted by institutions, native for machines". CSPR at all-time low (~$0.0019) — incentives are sharp.
- Sponsors: Halborn (security; reward audit-ready secure contracts + x402 hardening), Allium (data; reward rich on-chain events + analytics dashboards + DeFiLlama TVL), NOWNodes (infra; reward RPC usage; no formal bounty). Jury: Casper leadership + partner reps + Web3 VCs + media.
- Tech stack: Odra (Rust) contracts; CSPR.cloud REST/Streaming/Node APIs; Casper + CSPR.trade MCP servers; CSPR.click AI Agent Skill; testnet SSE = https://node.testnet.casper.network/events; x402 facilitator (verify/settle/supported) ~$0.001/tx, ~400ms.
- Prior Casper hackathon winners: CasPay (recurring payments), Shroud (ZK privacy), CasperLink (intent cross-chain NL swaps).
- Emerging winning archetype: an AUTONOMOUS AI AGENT that manages an RWA-backed DeFi pool, settling via x402 — hits x402 volume + TVL + Halborn + Allium simultaneously.
KB files for depth (read what you need): /Users/danish/casper/knowledge-base/01-hackathon-mechanics.md, 02-organizer-strategy.md, 03-sponsors-partners.md, 04-tech-stack.md, 05-x402-strategy.md, 06-competitive-landscape.md, 07-domain-sota.md (06 & 07 may finish moments after you start; read whichever exist).`

const tasks = [
  ['score-model', `Build a weighted score-maximization MODEL across the 8 judging criteria: estimate relative weight/leverage of each, identify the highest-ROI criteria for an 8-day build, and where 'free points' live (e.g. Long-Term Launch Plans). Read KB 01.`],
  ['demo-video', `Produce the WINNING demo-video plan: target length, shot-by-shot script, the hook, showing a REAL on-chain x402 transaction live, narration beats, and what judges must see in the first 20 seconds. Read KB 06.`],
  ['readme', `Produce the WINNING GitHub README + repo-layout spec: sections, architecture diagram, quickstart, screenshots, testnet contract addresses, demo links. What DoraHacks + technical judges reward. Read KB 06.`],
  ['dual-path', `Design the DUAL-PATH strategy: how to simultaneously pursue the top-3 CSPR.fans community vote AND builder-merit + jury excellence without splitting focus. Decide how much effort goes to votes vs build. Read KB 01.`],
  ['vote-campaign', `Produce the CSPR.fans VOTE-GENERATION campaign: request a custom project task (ecosystem@casper.network), onboard supporters past the 10k fan-point threshold, day-by-day timeline to Jun 30, content/social cadence, leveraging the 1.5M CSPR voter pool. Read KB 01.`],
  ['tech-exec', `Technical-Execution excellence checklist: architecture patterns, code quality signals, test coverage, completeness markers that score high for an agentic Casper dApp. Read KB 04.`],
  ['innovation', `Innovation/Originality differentiation tactics: how to be genuinely novel vs the 52 BUIDLs and the 4 official example directions (which are derivative/risky). Read KB 06 and 05.`],
  ['agentic-depth', `Maximize the 'Use of AI/Agentic Systems' score: what makes agentic integration read as MEANINGFUL (real autonomy, planning, multi-agent, MCP tool-use, x402 self-payment) vs a thin LLM wrapper. Read KB 05 and 07.`],
  ['defi-rwa-framing', `Real-World Applicability framing: how to make the project read as genuinely useful in DeFi/RWA with a credible real problem & user. Read KB 07 and 02.`],
  ['ux-plan', `UX & Design plan achievable in 8 days yet impressive: stack (Next.js + CSPR.click), key screens, the 'agent doing something live' moment, polish tactics. Read KB 06 and 04.`],
  ['contract-scope', `Smart-Contract scope on Casper that is impressive yet deployable in 8 days with Odra: what entry points/state, how to show a transaction-producing on-chain component, testnet deploy plan. Read KB 04.`],
  ['launch-plan', `Long-Term Launch Plan artifacts to maximize that criterion (an easy-to-win one): socials to stand up (X, Telegram, site), brand, roadmap, mainnet/deployment plan, what 'real project' signals to show. Read KB 02 and 03.`],
  ['impact-narrative', `Long-Term Impact narrative tied to Casper's real KPIs (x402 volume, TVL, dev onboarding, RWA, machine economy). Craft the ecosystem-growth story judges reward. Read KB 02.`],
  ['sponsor-integration', `Concrete sponsor-alignment build features that win Halborn (security), Allium (data/dashboards), NOWNodes (RPC) favor + in-kind prizes. Read KB 03.`],
  ['risk-register', `Risk register: everything that could disqualify (non-original code, no working contract, missing demo) or lose points (overscope, vaporware, weak narrative) + mitigations. Read KB 01 and 06.`],
  ['time-budget', `Detailed 8-day execution schedule (Jun 22 -> Jun 30) with daily milestones across build, contracts, agent, UX, demo video, README, and vote campaign — sequenced for a small team. Read KB 01 and 04.`],
  ['team-plan', `Execution/resourcing plan: how a solo builder or small team covers build + contracts + design + video + vote campaign in 8 days; what to cut, what to AI-accelerate. Read KB 01.`],
  ['pitch-narrative', `The pitch/story arc for demo day & BUIDL page: problem -> agentic solution -> why Casper/x402 -> traction -> impact. Provide the actual narrative spine + taglines mirroring Casper's language. Read KB 02 and 05.`],
  ['judge-psych', `Judge psychology: for each judge cohort (Casper leadership, Halborn, Allium, Web3 VCs, media), what specifically makes them champion a project. Map message-to-cohort. Read KB 03.`],
]

phase('Playbook')
const items = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`We are competitors aiming to WIN the Casper Agentic Buildathon 2026.\n${BRIEF}\n\nYOUR DELIVERABLE (${key}): ${prompt}\n\nRead the cited KB files (use the Read tool on the absolute paths) for ground truth, then produce a concrete, specific, immediately-usable deliverable. No vague advice.`,
      { label: key, phase: 'Playbook', schema: DELIV, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Assembling winning playbook from ${items.length}/${tasks.length} deliverables`)
const md = await agent(
  `We are competitors aiming to WIN the Casper Agentic Buildathon 2026.\n${BRIEF}\n\nBelow are ${items.length} structured winning-deliverables (JSON) from the strategy swarm.\n\nDELIVERABLES:\n${JSON.stringify(items, null, 2)}\n\nWrite a COMPREHENSIVE, ruthless, immediately-actionable winning PLAYBOOK in GitHub-flavored markdown titled "# 08 — The Winning Playbook (Score-Max Reverse-Engineering)". Sections: The Score Model (which criteria to over-invest in & the free points); The Dual-Path Decision (votes vs merit — our call); The CSPR.fans Vote Campaign (day-by-day); Per-Criterion Score-Max Tactics (one subsection per criterion w/ checklist); The 4 Artifacts That Win (working dApp, demo video, README/repo, launch/socials) — gold standard for each; Sponsor-Delight Integration; The 8-Day Battle Plan (daily milestone table Jun 22-30); Risk Register (table: risk -> mitigation); Pitch Narrative & Taglines; Judge-by-Cohort Messaging. Be specific, prescriptive, and quantitative. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/08-winning-playbook.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 08-winning-playbook.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { md, count: items.length, taskCount: tasks.length }
