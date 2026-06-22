export const meta = {
  name: 'casper-wf4-techstack',
  description: 'WF4: Master the Casper technical stack & AI Toolkit (x402, MCP, CSPR.click/cloud, Odra, Testnet, SDKs) so we can build a working agentic dApp fast and correctly',
  phases: [
    { title: 'Research', detail: '21 agents each map one technical component with build-ready detail' },
    { title: 'Synthesize', detail: 'Assemble a technical-reference knowledge-base doc' },
  ],
}

const FINDING = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'summary', 'keyFacts', 'sources', 'buildNotes', 'confidence'],
  properties: {
    topic: { type: 'string' },
    summary: { type: 'string', description: '4-8 sentence dense technical summary' },
    keyFacts: { type: 'array', items: { type: 'string' }, description: 'Concrete technical facts: endpoints, package names/versions, function signatures, install commands, URLs.' },
    sources: { type: 'array', items: { type: 'string' }, description: 'URLs actually consulted (docs, github, casper.network)' },
    buildNotes: { type: 'array', items: { type: 'string' }, description: 'Actionable build-ready notes: how to actually use this, gotchas, code-level guidance' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
  },
}

const CTX = `CONTEXT — We will BUILD an agentic AI dApp on Casper Testnet in ~8 days for the Casper Agentic Buildathon 2026 (must have transaction-producing on-chain component + working smart contracts). We need a precise, build-ready technical map of Casper's stack. Today 2026-06-22. Ground EVERYTHING in real docs/github. Capture exact endpoints, package names, versions, commands.`
const SEEDS = `Seed URLs: https://www.casper.network/ai ; https://docs.casper.network ; https://github.com/casper-network ; https://github.com/casper-ecosystem ; https://odra.dev ; https://github.com/odradev/odra ; https://cspr.cloud ; https://cspr.click ; https://cspr.trade ; https://docs.cspr.cloud ; Testnet SSE: https://node.testnet.casper.network/events ; RPC docs. Known: odra-casper-rpc-client 2.7.2; Casper Developers Telegram https://t.me/CSPRDevelopers.`

const tasks = [
  ['ai-toolkit', `Fully map the Casper AI Toolkit (casper.network/ai): every listed component (x402 micropayments, MCP servers, CSPR.click AI Agent Skill, CSPR.cloud APIs, Odra). Capture what each does and links.`],
  ['x402-facilitator', `Casper's x402 Facilitator: how it works on Casper, endpoints, how an agent calls a paid endpoint, signs authorization, the 402 handshake on Casper specifically. Any SDK/example.`],
  ['x402-spec', `x402 protocol spec deep dive: HTTP 402 Payment Required flow, payment payload, signature scheme, settlement, headers. Reference Coinbase x402 spec + Casper's implementation.`],
  ['mcp-casper', `Casper MCP Server: repo, capabilities (query balances, submit tx, read contract state, monitor transfers via SSE), install/config, how an LLM uses it. Find the github + docs.`],
  ['mcp-csprtrade', `CSPR.trade MCP Server: DeFi operations via natural language (swap, provide liquidity, manage portfolio). Capabilities, install, what DEX it targets.`],
  ['csprclick', `CSPR.click: wallet SDK + the "AI Agent Skill" (installable coding skill for wallet creation, tx signing, CSPR.cloud API access). How to install & use it; what it automates.`],
  ['csprcloud', `CSPR.cloud APIs: REST, Streaming, and Node API layers. Auth (API keys), base URLs, key endpoints, rate limits, streaming/SSE. How to query chain state at scale.`],
  ['odra', `Odra framework: developer-friendly Casper smart-contract framework (Rust), llms.txt support for AI codegen, modules, testing, deploy. How to scaffold + deploy a contract.`],
  ['testnet', `Casper Testnet: RPC endpoints, the correct SSE events URL (https://node.testnet.casper.network/events), faucet for test CSPR, network name, chainspec. How to deploy & get test tokens.`],
  ['sdk-rust', `Casper Rust SDK / casper-client: deploy contracts, send deploys/transactions, sign with keys. Key crates and usage.`],
  ['sdk-js', `Casper JS/TS SDK (casper-js-sdk): connect, build & sign deploys, query, listen to events. How an agent backend in Node uses it.`],
  ['contract-arch', `Casper smart-contract architecture: WASM contracts, session code vs stored contracts, entry points, named keys, dictionaries, upgradable contracts, gas. What an agent contract looks like.`],
  ['account-abstraction', `Casper account abstraction + predictable gas + multi-sig/associated keys. How this helps agents sign/pay autonomously.`],
  ['events-sse', `Casper event streaming (SSE): the /events endpoint, event types (DeployProcessed, FinalitySignature, etc.), how an agent watches on-chain state in real time. Address the known 401/SSE-URL pitfall.`],
  ['repos', `Survey key Casper GitHub repos & example apps: casper-network, casper-ecosystem, odra examples, x402 examples, MCP server repos, sample dApps. List the most useful starting points.`],
  ['docs-map', `Map docs.casper.network: key tutorials (writing a contract, deploying to testnet, using SDKs, Odra quickstart). Provide the fastest path from zero to a deployed testnet contract.`],
  ['agent-skill-install', `The CSPR.click AI Agent Skill specifically: exact install steps, what tools/skills it exposes to a coding agent, and how it signs transactions & accesses CSPR.cloud.`],
  ['x402-examples', `Find real x402-on-Casper example apps/demos/tutorials (from the toolkit launch, IBW workshop, or Casper github). What did the reference 'first x402 agent' look like?`],
  ['pitfalls', `Common Casper testnet deployment pitfalls & fixes (SSE URL 401, odra-casper-rpc-client 2.7.2 event watcher, RPC connection refused on ports 9999/19999, key management, gas estimation). Compile a troubleshooting list.`],
  ['explorer-tooling', `Casper testnet explorer (cspr.live / testnet.cspr.live), block explorer APIs, and dev tooling for verifying transactions & contracts during the demo.`],
  ['wasm-codegen', `Casper WASM/Wasmer specifics + Odra llms.txt: how well can an AI agent autonomously generate & deploy a working Casper contract? Practical assessment for our 'agentic' narrative.`],
]

phase('Research')
const findings = (await parallel(
  tasks.map(([key, prompt]) => () =>
    agent(`${CTX}\n${SEEDS}\n\nYOUR TASK (${key}): ${prompt}\n\nUse WebSearch + WebFetch aggressively, including fetching docs & github. Return dense, build-ready, ground-truth findings with exact endpoints/commands.`,
      { label: key, phase: 'Research', schema: FINDING, model: 'sonnet' })
  )
)).filter(Boolean)

phase('Synthesize')
log(`Synthesizing ${findings.length}/${tasks.length} tech findings`)
const markdown = await agent(
  `${CTX}\n\nBelow are ${findings.length} structured technical findings (JSON) mapping Casper's stack.\n\nFINDINGS:\n${JSON.stringify(findings, null, 2)}\n\nWrite a COMPREHENSIVE, build-ready technical-reference doc in GitHub-flavored markdown titled "# 04 — Casper Technical Stack & AI Toolkit (Build Reference)". Sections: The AI Toolkit at a Glance (component table w/ links); x402 on Casper (the handshake, how to call/serve a paid endpoint); MCP Servers (Casper MCP + CSPR.trade — install & capabilities); CSPR.click + AI Agent Skill; CSPR.cloud APIs (REST/Streaming/Node — endpoints & auth); Odra Smart Contracts (scaffold->deploy); Testnet Setup (RPC, SSE, faucet — exact values); SDKs (Rust & JS); Zero-to-Deployed Fast Path (numbered); Troubleshooting & Pitfalls; Recommended Starter Repos. Use code blocks for commands/endpoints. End with "## Build Implications" and "## Sources". Preserve every exact endpoint/package/command. Use the Write tool to save the COMPLETE markdown to EXACTLY this absolute path: /Users/danish/casper/knowledge-base/04-tech-stack.md — write nothing else to disk and do NOT include the markdown body in your reply. After writing, reply with one line only: "WROTE 04-tech-stack.md (<charcount> chars)".`,
  { label: 'synthesize-kb', phase: 'Synthesize' }
)

return { markdown, findingCount: findings.length, taskCount: tasks.length }
