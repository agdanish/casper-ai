export const meta = {
  name: 'casper-wf6-competitive',
  description: 'WF6: Map the competitive field — the 52 existing BUIDLs, prior Casper hackathon winners, and what wins agentic/DeFi/RWA hackathons — to find white space we can dominate',
  phases: [
    { title: 'Research', detail: '21 agents scout competitors, past winners, winning patterns, white space' },
    { title: 'Synthesize', detail: 'Assemble competitive-landscape + white-space knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'winningImplications', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense, specific summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete facts: project names, what they built, vote counts, winners, patterns, URLs.' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted' },
    winningImplications: { type: 'array', items: { type: 'string' }, description: 'What to copy, avoid, or beat; where the white space is' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — We aim to WIN the Casper Agentic Buildathon 2026. 52 BUIDLs are already submitted and ~314 hackers registered. We must understand what competitors are building, what won past Casper/agentic/DeFi/RWA hackathons, and where the WHITE SPACE is so we differentiate. Today 2026-06-22 (deadline Jun 30). Ground EVERY claim in real web sources.`
const SEEDS = `Seed URLs: https://dorahacks.io/hackathon/casper-agentic-buildathon/buidl ; https://dorahacks.io/hackathon/casper-agentic-buildathon ; the EARLIER Casper Hackathon 2026 (Nov 2025-Jan 2026, $25k) on DoraHacks & casper.network/news ; https://dorahacks.io/buidl ; search "Casper hackathon winners", "ETHGlobal agentic winners", "Coinbase x402 hackathon".`

const tasks = [
  ['buidl-list', `Fetch the Casper Agentic Buildathon BUIDLs list (52 projects). Enumerate as many submitted project names + one-line descriptions as possible. Categorize them.`],
  ['buidl-cluster1', `Analyze the submitted BUIDLs for DeFi/yield/trading-agent projects: what are people building, how good, how saturated is this lane?`],
  ['buidl-cluster2', `Analyze submitted BUIDLs for RWA / oracle / identity / compliance projects: saturation & quality.`],
  ['buidl-cluster3', `Analyze submitted BUIDLs for DAO/governance, multi-agent, payments/x402, and 'other' categories: saturation & quality.`],
  ['buidl-leaders', `Identify the current standout/leading BUIDLs (most polished, most votes, most complete). What makes them strong? Who do we have to beat?`],
  ['prior-hackathon', `The EARLIER Casper Hackathon 2026 (Qualification Round, ~Nov 2025-Jan 2026, $25k, DeFi/NFTs/liquid-staking/cross-chain). Find its winners & notable projects. What won and why?`],
  ['casper-grants-past', `Past Casper-funded projects / grant recipients / ecosystem dApps. What kinds of projects does Casper reward with follow-on support?`],
  ['dorahacks-winners', `Patterns among recent DoraHacks hackathon winners across ecosystems: what do winning BUIDLs have in common (polish, narrative, demo, votes)?`],
  ['agentic-winners', `What wins AGENTIC-AI hackathons in 2025-2026 (ETHGlobal agent tracks, Coinbase/Base agent hackathons, AI x crypto events)? Concrete winning projects & patterns.`],
  ['defi-winners', `What wins DeFi hackathons: which primitives/UX/novelty judges reward. Concrete examples.`],
  ['rwa-winners', `What wins RWA hackathons/tracks: tokenization, oracles, compliance, real asset integration. Concrete examples.`],
  ['x402-hackathons', `Any other current/recent x402 or agent-payment hackathons (Coinbase x402 buildathons) and their winning projects. What's already been built with x402 we should leapfrog?`],
  ['failure-modes', `Common hackathon FAILURE modes that lose: vaporware demos, no working contract, thin AI wrapper, overscoped, bad README, no narrative. Compile a 'do-not' list.`],
  ['demo-video', `Demo-video best practices for winning hackathons (length, structure, hook, showing real on-chain tx). Examples of great hackathon demo videos.`],
  ['readme-repo', `Winning README/repo patterns: structure, docs, architecture diagram, setup, screenshots. What judges & DoraHacks reward.`],
  ['vote-tactics', `Legitimate tactics to win community votes on DoraHacks/CSPR.fans (mobilize community, clear pitch, social campaign, voter education). How did top-vote projects historically win?`],
  ['csprfans-dynamics', `CSPR.fans community dynamics: who uses it, how many voters, how voting power (CSPR staking) concentrates. Is the top-3 community path realistically winnable for a newcomer?`],
  ['saturation', `Across the 4 official example directions (yield-routing MCP agent, RWA oracle w/ on-chain identity, multi-agent DAO governance, ZK-KYC compliance), assess which are OVER-built by competitors & official-template-derivative (risky) vs under-explored.`],
  ['whitespace', `Synthesize the WHITE SPACE: agentic+DeFi/RWA-on-Casper ideas that are compelling, on-theme, sponsor-aligned, feasible in 8 days, and NOT crowded by the 52 existing BUIDLs or official examples.`],
  ['differentiation', `What single factors most differentiate a winning hackathon project from the pack (genuine working demo + novel angle + narrative + polish + votes)? Rank by impact.`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n${SEEDS}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively (fetch the BUIDL pages). Return dense, specific, ground-truth findings only.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} competitive findings`)
const markdown = await agent(
  `${CTX}\n\nHere are ${findings.length} structured findings (JSON) on the competitive field (synthesis retry).\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE ground-truth knowledge-base doc in GitHub-flavored markdown titled "# 06 — Competitive Landscape & White-Space Map". Sections: The Field (52 BUIDLs categorized — table); The Frontrunners We Must Beat; Prior Casper Hackathon Winners (what won); What Wins Agentic/DeFi/RWA Hackathons (patterns); Saturation Heat-Map of the 4 Official Example Directions; Failure Modes To Avoid (do-not list); Demo-Video + README Winning Patterns; Community-Vote Reality Check (is top-3 CSPR.fans path winnable?). End with "## The White Space — Where We Can Win" (a ranked list of differentiated opportunity zones) and "## Sources". Be specific, name names. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/06-competitive-landscape.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 06-competitive-landscape.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
