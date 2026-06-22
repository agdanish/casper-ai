export const meta = {
  name: 'casper-wf11-synthesis',
  description: 'WF11: Master synthesis — distill all 10 KB docs, produce ClearVault build artifacts, and assemble index.md + CLAUDE.md + the winning thesis',
  phases: [
    { title: 'Distill', detail: '10 agents distill each KB doc; 8 agents produce ClearVault build artifacts' },
    { title: 'Assemble', detail: '3 agents write index.md, CLAUDE.md, and the master winning-thesis doc' },
  ],
}

const KB = '/Users/danish/casper/knowledge-base'

const WINNER = `WINNING PROJECT (decided by WF9 tournament, score 83/100):
**ClearVault — Autonomous Compliant RWA Vault + x402 Data Marketplace.**
One-liner: The first autonomous, compliance-gated DeFi vault on Casper — an AI agent operates a WUSDC/sCSPR vault, gates every deposit/transfer through an ERC-3643-style on-chain compliance hook, pays for every data feed & compliance check per-query via x402, and operates strictly inside an on-chain SpendPolicy. Zero human in the loop.
THE MOAT: the on-chain **SpendPolicy** contract enforcing per-call/per-day/whitelisted-contract spending caps for the agent — literally Michael Steuer's spec ("agents that hold value, pay for services, operate within defined boundaries, settle in CSPR").
KPI FUSION: moves Casper's top-2 missing KPIs at once — x402 volume (4 x402-gated MCP servers + 60s monitor loop => thousands of settlements/day) AND DefiLlama TVL (real ERC-4626 vault, sCSPR via WiseLending which is live + Halborn-audited on testnet).
BINDING DE-RISK SCOPE: cut ZK to roadmap; sCSPR-only yield (drop CSPR.trade LP routing); Day-1 hard validations (GET /supported on https://x402-facilitator.cspr.cloud + minimal CEP-18 canTransfer transfer); 2 x402 servers min (PriceOracle + SanctionsScreen); 2 agents (DataAgent + ComplianceAgent in LangGraph), rebalancing deterministic; irreducible MVP by Day 6 = ClearVaultCore (ERC-4626 + compliance hook) + SpendPolicy + IdentityRegistry + 2 x402 servers + 2-agent loop + 50-transfer stress test (100+ visible settlements on CSPR.live); use x402 'exact' scheme; React dashboard + CSPR.click social login Day 8; DefiLlama adapter PR Day 7.
WIN-PATHS: Path A (PRIMARY) jury-merit + Association discretion (KPI-fusion argument); Path B (UPSIDE) CSPR.fans community vote (live x402 counter as the shareable hook). RUNNER-UP / PIVOT: CasperShield (parametric DeFi insurance) if Day-1 x402/CEP-18 validation fails — it's the only finalist with a primary community-vote path.
KEY GROUND-TRUTH: deadline 2026-07-01 00:00 UTC (~8 days from 2026-06-22); testnet SSE https://node.testnet.casper.network/events; Odra (Rust) contracts; CSPR.cloud APIs; Casper + CSPR.trade MCP; x402 ~$0.001/tx ~400ms; field 52 BUIDLs/~314 hackers; $150k = $30k cash + $100k x402 credits + $20k in-kind (Halborn/Allium/NOWNodes); CSPR.fans Telegram mini-app, custom task via ecosystem@casper.network, 10k fan-point threshold, voter pool resets Jun 30.`

const DISTILL = {
  type: 'object', additionalProperties: false,
  required: ['doc', 'indexLine', 'takeaways', 'claudeFacts'],
  properties: {
    doc: { type: 'string' },
    indexLine: { type: 'string', description: 'One-line description for the master index (what this doc contains + why it matters)' },
    takeaways: { type: 'array', items: { type: 'string' }, description: '3-6 highest-leverage takeaways from this doc' },
    claudeFacts: { type: 'array', items: { type: 'string' }, description: '3-6 ground-truth facts worth surfacing in CLAUDE.md (endpoints, rules, numbers)' },
  },
}
const ARTIFACT = {
  type: 'object', additionalProperties: false,
  required: ['key', 'title', 'body'],
  properties: {
    key: { type: 'string' },
    title: { type: 'string' },
    body: { type: 'string', description: 'A complete, polished markdown section (use ## headings, tables, code blocks, checklists). Specific & actionable.' },
  },
}

const docs = [
  ['01-hackathon-mechanics.md', 'rules, prizes, voting, judging mechanics'],
  ['02-organizer-strategy.md', 'Casper Association strategy, Manifest, KPIs'],
  ['03-sponsors-partners.md', 'sponsors/judges motivation & alignment'],
  ['04-tech-stack.md', 'Casper technical build reference'],
  ['05-x402-strategy.md', 'x402 & agentic payments strategy'],
  ['06-competitive-landscape.md', 'competitors & white space'],
  ['07-domain-sota.md', 'agentic/DeFi/RWA state of the art'],
  ['08-winning-playbook.md', 'score-max playbook'],
  ['09-idea-tournament.md', 'idea tournament & the ClearVault decision'],
  ['10-gtm-impact.md', 'go-to-market, socials, long-term impact'],
]

const artifacts = [
  ['exec-thesis', `Write the EXECUTIVE WINNING THESIS for our ClearVault buildathon entry: the crisp argument for why we win, mapped to all 8 jury criteria and BOTH win-paths, in the organizer's language. Read ${KB}/09-idea-tournament.md and ${KB}/02-organizer-strategy.md.`],
  ['clearvault-spec', `Write the ClearVault PRODUCT & ARCHITECTURE SPEC: the 4 contracts (ClearVaultCore ERC-4626+compliance hook, SpendPolicy, IdentityRegistry, ComplianceModule), 2 x402 MCP servers (PriceOracle, SanctionsScreen), the 2-agent LangGraph loop (DataAgent+ComplianceAgent), and the end-to-end data/value flow. Read ${KB}/04-tech-stack.md and ${KB}/09-idea-tournament.md.`],
  ['tech-blueprint', `Write the TECHNICAL IMPLEMENTATION BLUEPRINT: exact stack, repos/templates to clone (casper-x402, Odra), how to scaffold+deploy Odra contracts to testnet, build an x402 server from the Express template, wire the MCP servers, CSPR.click social login, exact endpoints (x402 facilitator GET /supported, SSE, CSPR.cloud). Include commands. Read ${KB}/04-tech-stack.md and ${KB}/05-x402-strategy.md.`],
  ['build-plan', `Write the 8-DAY BUILD PLAN (Jun 22 -> Jun 30) as a daily milestone table, front-loading the Day-1 hard validations (x402 /supported + CEP-18 canTransfer transfer) and ensuring the irreducible MVP works end-to-end by Day 6, dashboard Day 8, DefiLlama PR Day 7. Read ${KB}/08-winning-playbook.md and ${KB}/09-idea-tournament.md.`],
  ['demo-pitch', `Write the DEMO VIDEO SCRIPT + DEMO-DAY DECK OUTLINE for ClearVault: shot-by-shot, the live on-chain x402 settlement moment, the SpendPolicy moat line, narration, and the slide outline + tough-question prep. Read ${KB}/08-winning-playbook.md and ${KB}/10-gtm-impact.md.`],
  ['vote-plan', `Write the CSPR.fans COMMUNITY-VOTE CAMPAIGN for ClearVault: request a custom task (ecosystem@casper.network), the 10k fan-point onboarding, day-by-day mobilization to Jun 30, the plain-language shareable hook (live x402 counter). Read ${KB}/01-hackathon-mechanics.md and ${KB}/10-gtm-impact.md.`],
  ['kpi-instrumentation', `Write the KPI INSTRUMENTATION & PROOF plan: how to measure and visibly DISPLAY x402 settlement volume + DefiLlama-attributable TVL for judges (Allium CEP-88 event stream, CSPR.live tx links, the 50-transfer stress test producing 100+ settlements, DefiLlama adapter). Read ${KB}/03-sponsors-partners.md and ${KB}/05-x402-strategy.md.`],
  ['risk-pivot', `Write the RISK REGISTER & CONTINGENCY plan: ClearVault's top risks + mitigations, the Day-1 go/no-go gate, the CasperShield pivot (if x402/CEP-18 validation fails), and the scope-floor "ComplianceVault + SpendPolicy" fallback. Read ${KB}/09-idea-tournament.md and ${KB}/06-competitive-landscape.md.`],
]

phase('Distill')
const [distillations, builtArtifacts] = await Promise.all([
  parallel(docs.map(([file, hint]) => () =>
    agent(`Distill the knowledge-base doc for our Casper Agentic Buildathon win plan. Read ${KB}/${file} (it covers: ${hint}) with the Read tool, then return its index line, top takeaways, and CLAUDE.md-worthy ground-truth facts.\n${WINNER}`,
      { label: `distill:${file}`, phase: 'Distill', schema: DISTILL, model: 'sonnet' })
  )),
  parallel(artifacts.map(([key, prompt]) => () =>
    agent(`We are building ClearVault to WIN the Casper Agentic Buildathon 2026.\n${WINNER}\n\nDELIVERABLE (${key}): ${prompt}\n\nProduce a complete, polished, specific markdown section. Return the structured artifact.`,
      { label: `artifact:${key}`, phase: 'Distill', schema: ARTIFACT, model: 'sonnet' })
  )),
])
const dist = distillations.filter(Boolean)
const arts = builtArtifacts.filter(Boolean)
log(`Distilled ${dist.length}/${docs.length} docs; built ${arts.length}/${artifacts.length} artifacts`)

phase('Assemble')
const assemblers = [
  ['index', `/Users/danish/casper/knowledge-base/index.md`, `Write the MASTER INDEX for the knowledge-base/ folder. Title "# Casper Agentic Buildathon 2026 — Knowledge Base Index". Include: a 2-3 sentence purpose; a prominent callout of the WINNING PROJECT (ClearVault, one-liner + why); a table of all docs (00 salvaged overview, 01-10, 11 winning thesis) with the one-line description for each from the distillations; a "How To Use This KB" note (don't re-research; cite these docs); and a "Top 10 Decisive Facts" list pulled from the distillations. Use relative links like ./01-hackathon-mechanics.md.`],
  ['claude', `/Users/danish/casper/CLAUDE.md`, `Write CLAUDE.md for this repo (loaded into context every session). Title "# CLAUDE.md". Include: what this project is (winning the Casper Agentic Buildathon 2026 by building ClearVault); the ClearVault one-liner + binding scope; a "Ground-Truth Facts" section (deadline, win-paths, KPIs, key endpoints, prize structure) drawn from claudeFacts; a "Knowledge Base" section pointing to knowledge-base/index.md and listing each doc with its one-liner (relative links); a "When Building" note (read 04-tech-stack + the winning thesis first; cut ZK to roadmap; Day-1 validations); and a "Conventions" note. Keep it focused and skimmable but complete.`],
  ['thesis', `/Users/danish/casper/knowledge-base/11-winning-thesis.md`, `Write the MASTER WINNING THESIS, the capstone doc, titled "# 11 — The Winning Thesis: ClearVault (Master Synthesis)". Weave the provided ClearVault artifacts into ONE coherent, polished, non-redundant document with sections: Executive Thesis; The Product (ClearVault spec); Technical Blueprint; 8-Day Build Plan; KPI Instrumentation & Proof; Demo & Pitch; Community-Vote Campaign; Risk Register & Pivots. Open with a tight 1-paragraph "why we win" and a quick-facts box. Use the artifact bodies as authoritative source material — organize and tighten, don't pad.`],
]

const results = await parallel(assemblers.map(([key, path, instr]) => () =>
  agent(`We are assembling the final knowledge base to WIN the Casper Agentic Buildathon 2026 with ClearVault.\n${WINNER}\n\nDISTILLATIONS (per KB doc):\n${JSON.stringify(dist, null, 2)}\n\nCLEARVAULT ARTIFACTS (markdown bodies):\n${JSON.stringify(arts, null, 2)}\n\nTASK: ${instr}\n\nUse the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: ${path} — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE ${path} (<charcount> chars)".`,
  { label: `assemble:${key}`, phase: 'Assemble' })
))

return { assembled: results.filter(Boolean), distillations: dist.length, artifacts: arts.length }
