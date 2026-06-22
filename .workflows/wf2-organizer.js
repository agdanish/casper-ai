export const meta = {
  name: 'casper-wf2-organizer',
  description: 'WF2: Decode the Casper Association (organizer) strategy, funding, Manifest & KPIs to understand exactly what a winning project must deliver for THEM',
  phases: [
    { title: 'Research', detail: '22 agents profile the organizer: who they are, why they run this, what they want' },
    { title: 'Synthesize', detail: 'Assemble organizer-strategy knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'winningImplications', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense, specific, ground-truth summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete facts w/ specifics (numbers, dates, names, URLs). No filler.' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted' },
    winningImplications: { type: 'array', items: { type: 'string' }, description: 'How this informs winning the buildathon / aligning with the organizer' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — We are competitors aiming to WIN the Casper Agentic Buildathon 2026 (organized by the Casper Association; $150k pool incl. $100k x402 credits; Agentic AI + DeFi + RWA on Casper; deadline 2026-06-30). To win we must build what the ORGANIZER strategically wants. Today is 2026-06-22. Ground EVERY claim in real web sources. No dummy research.`
const SEEDS = `Seed URLs: https://www.casper.network ; https://www.casper.network/news ; https://www.casper.network/ai ; https://docs.casper.network ; https://messari.io/project/casper ; https://coinmarketcap.com/cmc-ai/casper/latest-updates/ ; search "Casper Manifest", "Casper 2.0", "Casper Association", "Michael Steuer Casper", "Prove AI AG 425M CSPR".`

const tasks = [
  ['org-structure', `Casper Association: legal structure, jurisdiction (Switzerland?), mission, governance, and its relationship to CasperLabs and Prove AI AG (formerly CasperLabs Holdings AG). Who controls the network now?`],
  ['leadership', `Identify Casper Association leadership & key public figures (e.g. Michael Steuer and others — CEO/president, CTO, BD/marketing leads). Summarize their public statements and priorities.`],
  ['funding', `The 425M CSPR transfer from Prove AI AG to the Casper Association — when, why, and what it means for the Association's treasury/runway and its ability to fund a $150k buildathon.`],
  ['manifest', `The Casper Manifest (published ~May 2026): read it in depth. Enumerate ALL initiatives (reported as ~9) targeting regulated RWA and the machine/agent economy, with specifics and timelines.`],
  ['casper2', `Casper 2.0 capabilities: Zug consensus, instant/deterministic finality, account abstraction, predictable gas, upgradable contracts. What does this enable for agentic/RWA apps?`],
  ['tokenomics', `CSPR token: supply, staking/delegation, inflation, governance, utility, current market cap & price context. How does network value accrue?`],
  ['rwa-strategy', `Casper's RWA strategy: ERC-3643 compliant security tokens, regulated assets, real estate/commodities tokenization, institutional partnerships. What RWA use cases do they champion?`],
  ['agent-economy', `Casper's "trust layer for the agent economy" / machine economy thesis. What is their vision for autonomous agents transacting on-chain, and what proof-points do they want from builders?`],
  ['competitive-l1', `Casper vs competing L1s/infra for RWA + AI agents (Ethereum, Avalanche, Polygon, Chainlink, Coinbase/Base, Solana). Where does Casper claim differentiation, and where is it behind?`],
  ['dev-ecosystem', `State of the Casper developer ecosystem: number of devs, dApps, TVL, on-chain activity, github activity. Evidence of why "onboard developers at scale" is their stated buildathon goal.`],
  ['history', `Casper history: CasperLabs founding, 2021 mainnet, Highway->Zug, major pivots, partnerships, and notable criticisms/setbacks. Context for current strategy.`],
  ['compliance', `Casper's regulatory/compliance positioning: quantum-safe cryptography, ERC-3643 security-token standard, institutional/compliant DeFi. Why does compliance matter to their RWA thesis?`],
  ['news-2026', `Recent Casper announcements Jan-Jun 2026 (AI Toolkit launch, x402 facilitator, Manifest, partnerships, listings). Build a timeline of 2026 moves.`],
  ['pr-priorities', `What does Casper amplify in PR/marketing? Identify recurring narrative themes (machine economy, RWA, x402-first, WASM-native, compliance). What press do they chase?`],
  ['why-now', `Why run this buildathon NOW (June 2026)? Tie timing to the Manifest rollout, the just-launched x402 facilitator & AI Toolkit, and IBW. What momentum are they trying to manufacture?`],
  ['kpis', `What concrete KPIs does a winning project serve for the Association: developer onboarding, x402 transaction volume, # of live dApps, RWA/DeFi TVL, media reach, ecosystem awareness? Rank likely priorities.`],
  ['ai-statements', `Casper leadership's specific public statements on AI / autonomous agents / x402 / agentic DeFi (interviews, X/Twitter, blog). Quote their language so we can mirror it in our pitch.`],
  ['partnerships', `Casper ecosystem partnerships: exchanges, custodians, infra providers, enterprises, RWA issuers. Which integrations could our project plug into for credibility?`],
  ['socials', `Casper social channels & community: X/Twitter (@Casper_Network), Discord, Telegram (CSPRDevelopers), follower counts, engagement level, CSPR.fans. Where is the votable community?`],
  ['grants', `Casper grant & incubation programs and the post-hackathon path for winners (grants, incubation, mainnet support). How does winning convert into ongoing funding?`],
  ['market', `CSPR market context: price history, exchange listings, market cap, investor sentiment 2025-2026. How healthy/under-pressure is the project financially & reputationally?`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n${SEEDS}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively. Return dense, specific, ground-truth findings only.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} organizer findings`)
const markdown = await agent(
  `${CTX}\n\nBelow are ${findings.length} structured findings (JSON) profiling the Casper Association as buildathon organizer.\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE ground-truth knowledge-base doc in GitHub-flavored markdown titled "# 02 — Casper Association: Organizer Strategy & Motivation". Sections: Who Runs This & Why (org, leadership, funding); The Casper Manifest (the strategic blueprint, all initiatives); Casper 2.0 & The Tech They're Proud Of; The RWA + Machine-Economy Thesis; Why a Buildathon NOW; The Organizer's Real KPIs (what a winning project must move for THEM — ranked); Their Language & Narrative (phrases to mirror in our pitch); Ecosystem, Partnerships & Post-Hackathon Path; Market/Reputation Context. End with "## Strategic Implications — How To Build What The Organizer Wants" (12-15 high-leverage bullets) and "## Sources" (dedup URLs as markdown links). Be specific & quantitative. Return ONLY the markdown.`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
