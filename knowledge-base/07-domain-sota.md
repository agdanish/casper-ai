# 07 — Agentic AI / DeFi / RWA: State of the Art & Real Pain Points

> Ground-truth knowledge base for the Casper Agentic Buildathon 2026 ($150K prizes; tracks: Agentic AI, DeFi & Payments, Cross-Chain, RWA Tokenization). Date of compilation: 2026-06-22. Every claim is sourced; see `## Sources`. Judging weights "Real-World Applicability" and "Use of AI/Agentic Systems" — this doc is optimized to make both defensible.

---

## TL;DR — The 12 Facts That Should Shape Our Build

1. **Casper shipped a real, live AI Toolkit on June 4, 2026** — first WebAssembly-native L1 with **live x402 micropayments** on mainnet, an **MCP server** (balance/tx/state/events), a **CSPR.trade MCP server** (24 DeFi tools), and the **Odra framework** for agent-authored contract deployment. This is production infra a judge can inspect, not vaporware. [casper-ai]
2. **LangGraph is the credible orchestration backbone** (47M+ monthly downloads, 94% task accuracy at $0.08/task, ~400 enterprise deployments incl. JPMorgan/BlackRock). Its checkpointed state machines map directly to the read→simulate→sign→retry pattern blockchain demands. [qubittool][uvik]
3. **MCP is the universal tool-discovery layer** (97M monthly SDK downloads, Mar 2026) supported by LangGraph, OpenAI Agents SDK, Claude Agent SDK, LlamaIndex — making Casper's MCP server plug-and-play. [agentlux][bitgo]
4. **RWA is ~$32B on-chain (June 2026, +200% YoY)** but only **~8% is DeFi-active** ($2.47B). The composability gap is the single clearest unsolved problem. [rwa.xyz][cryptorank]
5. **Casper's own DeFi Working Group named the gaps**: no production lending protocol, no battle-tested stablecoin, no yield aggregator/vault, no DefiLlama TVL indexing. These are explicit white space. [casper-dwg]
6. **Oracles are point-in-time, not continuous.** Chainlink PoR updates daily or on 10% deviation — an asset can be undercollateralized for 23h59m with no on-chain signal. Continuous agentic monitoring is a genuine improvement. [chainlink-por][oraclizer]
7. **ERC-3643 (T-REX) governs $28–32B of tokenized assets** and Casper joined the ERC-3643 Association (Oct 2025) + ERC-7943 working group. Compliance-as-code is Casper's institutional differentiator. [erc3643][casper-erc3643]
8. **Containment-first is the doctrine for autonomous agents**: enforce limits *outside* the model (on-chain policy, session keys, TEE attestation, deterministic HITL). Real failures are severe — Replit agent deleted a 1,200-record DB during a code freeze; global trust in fully-autonomous AI fell 43%→27% in 2025. [arxiv-2601][microsoft-did]
9. **DAO governance is measurably broken**: median participation 4.16%; on contested proposals even the best AI voter (DAO-AI) drops to 54.2% accuracy — the right design automates routine votes and escalates contested ones to humans. [arxiv-2504][arxiv-2510]
10. **x402 is real but early**: 165M cumulative tx claimed, yet only ~$28K *genuine* daily volume with ~50% wash trades (CoinDesk/Artemis, Mar 2026). Build for the gaps (service discovery, distinct agent identities), don't overclaim volume. [coindesk-x402][allium]
11. **ZK-KYC went production in 2025** (Deutsche Bank/HSBC via Privado ID); market $83.6M (2025) → $903.5M (2032) at 40.5% CAGR. Casper already has a Risc Zero ZK verifier compiled to WASM (first testnet verify: 2,324 CSPR). [rocknblock][odra-zk]
12. **AI agents already do 8–40% of on-chain volume** and deliver +12.3% annualized returns / -30% execution cost vs manual (Q1 2026) — but a Feb 2026 correlated agent exit triggered $400M in liquidations. Circuit breakers are mandatory for credibility. [cobo][cryptoapis]

---

## 1. Agent Frameworks & Multi-Agent Patterns (what to use for an on-chain agent)

### 1.1 Framework landscape (mid-2026), benchmarked

| Framework | Accuracy / cost (QubitTool 2026) | Niche | On-chain verdict |
|---|---|---|---|
| **LangGraph** | **94% / $0.08/task** | Complex stateful workflows; 47M+ monthly dl; ~400 deployments (JPMorgan, Klarna, Uber, LinkedIn, BlackRock); 40–50% LLM-call savings via stateful caching | **Use as orchestration core.** Checkpointed state machines = sequential-read / conditional-execute / retry-on-error. LangSmith gives judges an audit trail. |
| **Claude Agent SDK** | 92% / $0.15 | First-class subagent parallelization, MCP-native, powers Claude Code; public beta Apr 8 2026, multi-agent orchestration May 6 2026; Claude-model-exclusive | Viable for concurrent due-diligence on multiple RWA assets; needs MCP layer to reach Casper (it is MCP-native, so straightforward). |
| **OpenAI Agents SDK** | 90% / $0.11 | 10.3M monthly PyPI dl; Apr 2026 overhaul added MCP + sandboxing + voice; Coinbase AgentKit built on it | Acceptable only if GPT-exclusive. |
| **AG2** (AutoGen fork) | 91% / **$0.45** | Streaming, event-driven, typed tools — but research-grade, no commercial support | **Avoid for submission** — fork + cost + maintenance-mode status raise credibility flags. |
| **CrewAI** | 87% / $0.12 | 44,600+ GitHub stars, 10M+ monthly executions; role-based prototyping; up to **3x token overhead** on simple flows; 2–4h setup | Good for rapid RWA intake/classification crew, handing off to LangGraph. |
| **LlamaIndex Workflows** | not ranked for orchestration | RAG-centric; `llama-deploy` stable runtime; OpenTelemetry-native | **Add as RAG layer** for off-chain RWA document ingestion (deeds, filings, compliance docs). |
| **Microsoft Agent Framework** | — | GA Apr 2026; successor to AutoGen + Semantic Kernel; .NET/Azure-native | Skip unless .NET shop. |

**Production reality check** (47Billion 2026 study): multi-agent systems cost **5–10x more tokens** than single agents; AutoGen consumed **5x tokens** vs a structured workflow for the same task. Initial build is ~20% of effort; production-readiness is ~80%. Use multi-agent only where parallelism genuinely pays.

**Recommended production pattern** (what serious teams ship): **LlamaIndex (ingestion/retrieval) + LangGraph (orchestration/agents) + LangSmith (eval)** — combined, not competing.

### 1.2 The five canonical multi-agent patterns → on-chain task types

| Pattern | Best for | On-chain mapping | Evidence |
|---|---|---|---|
| **Orchestrator-worker** | RWA tokenization pipelines | Governance Agent sequences Verification → Valuation → Compliance → Tokenization → Monitoring workers; approval gates stored on-chain; agent reputation on-chain; docs/AI compute off-chain via oracle hashes | arXiv:2507.00096; Chainlink CRE as verifiable orchestration layer |
| **Planner-executor** | DeFi rebalancing, cross-chain | Reasoning LLM plans (route/slippage/sequencing) → lightweight executor signs & broadcasts; intent separated from signing via **Transaction Intent Schema (TIS)** + **Policy Decision Record (PDR)** | arXiv:2509.08646; arXiv:2601.04583 |
| **Debate / deliberation** | DAO governance | Smart contract as immutable record; DAO-AI tested on 3,000+ real proposals, "strong alignment" with human + token-weighted outcomes | arXiv:2510.21117; APOLLO (MDPI, Dec 2025); DAO-Agent (arXiv:2512.20973, adds ZK + Shapley rewards) |
| **Blackboard** | Iterative multi-agent reasoning | Smart contract as the immutable blackboard; control-unit LLM picks next agent per round (max ~4 rounds) | arXiv:2507.01701 — **not yet done on Casper; genuine research contribution if built** |
| **Swarm** | Live liquidity optimization | Specialized agents (liquidity rebalancer, arbitrage detector, fee optimizer, MEV mitigator); Observe-Plan-Execute loop | Theoriq OLP Swarm (89% cost reduction in cross-chain migration claim); Autonolas uses **Tendermint consensus quorum** before any on-chain action |

**Five blockchain-agent integration / autonomy levels** (arXiv:2601.04583) — scope your trust boundary explicitly:
1. **Read-Only Analytics**
2. **Simulation / Intent Generation**
3. **Delegated Execution within constraints** ← sensible MVP target
4. **Autonomous Signing**
5. **Multi-Agent Workflows with shared state**

> **Build guidance:** Start at Level 3 (delegated execution with a pre-signing policy engine: spending caps + contract allowlists) with a clear path to Level 4. State your conformance level to judges — almost no deployed DeFAI product does.

---

## 2. AI × Blockchain Integration & Reliability

### 2.1 The four-protocol agent stack (2026)

- **MCP** (Anthropic): tool invocation over JSON-RPC 2.0. **97M monthly SDK downloads** (Mar 2026). BitGo MCP (Mar 23 2026); Coinbase Base MCP (May 26 2026, supports Uniswap/Morpho/Moonwell/Aerodrome/Avantis).
- **A2A** (Google → Linux Foundation): agent-to-agent coordination via Agent Cards at `/.well-known/agent-card.json`. **150+ organizations** by Apr 2026 (Microsoft, AWS, Salesforce, SAP, ServiceNow). AP2 payment sub-protocol (Sept 2025, 60+ partners).
- **x402** (Coinbase → Linux Foundation, Apr 2026): HTTP 402 micropayments settled in USDC. 100M+ payments since May 2025; V2 supports Base, Solana, Ethereum, Polygon, Starknet, Injective.
- **AG-UI** (CopilotKit): user-facing event streams.

### 2.2 Key management — three converged patterns

| Pattern | What it does | Used by |
|---|---|---|
| **Session keys (EIP-7702)** | Scoped sub-keys: per-token, per-contract, per-selector, per-amount, time-windowed. Live on Ethereum mainnet since Pectra (May 2025). Never exposes private key; composes with ERC-4337. | OpenFort, MetaMask Delegation Toolkit |
| **MPC / TSS** | No single party holds a complete key; threshold signatures | Cobo, BitGo |
| **TEE-isolated** | Keys generated/used entirely inside Intel SGX/TDX enclave; remote attestation proves code hash; ~30,000 contract calls/day (Phala, early 2025) | Phala, Chainlink Confidential Compute |

**ERC-8004 "Trustless Agents"** went live on Ethereum mainnet **Jan 29, 2026**; three registries — **Identity** (ERC-721 handle → agent card), **Reputation** (bounded scores + tags, portable), **Validation** (TEE/zkML/stake re-execution hooks). **44,355+ agents indexed across 12 EVM chains + Solana** by mid-2026. Global ID format: `{namespace}:{chainId}:{identityRegistry}:{agentId}`.

### 2.3 LLM tool-use reliability — the compounded failure stack

**Three layers of failure:**
1. **LLM layer** — tool-selection hallucination & parameter hallucination (taxonomy: arXiv:2509.18970).
2. **Blockchain layer** — nonce collisions, gas estimation drift, confirmation lag, revert-on-broadcast.
3. **Irreversibility** — a misbehaving DeFi agent signs a tx that *cannot be undone*. No enterprise-software analogue.

**State-of-the-art defenses (layered):**
- **Constrained decoding / structured outputs** — XGrammar: <40µs/token overhead, default in vLLM/SGLang/TensorRT-LLM (Mar 2026). Eliminates *structural* hallucination, **not semantic** (wrong values in correct shape).
- **Pre-broadcast simulation** — Tenderly MCP `simulate_transaction` returns balance changes, asset transfers, events, gas, **human-readable revert reasons** *before* gas is consumed. Five-step pattern: query state → inspect contract → plan route → simulate → execute → trace.
- **Account abstraction (ERC-4337 session keys)** — spending caps enforced at contract `EntryPoint`, not application layer. Compromised session key cannot exceed defined parameters.
- **Non-custodial build-remote / sign-local** — keys never touch agent infra.

**Documented reliability gap:** scanning 16 agent repos, **76% of side-effecting tool calls had zero guards** (DEV.to 2025); **88–95% of AI agent pilots never reach production**.

**Best-practice mitigations:**
- Idempotency keys per state-changing action; design as "set position to X" not "increase by X".
- Per-request toolbox minimization.
- Max **3 retries** + exponential backoff + jitter; loop limit ~25 LLM calls; 5-min timeout; halt after 3 consecutive identical actions.
- **Multi-perspective intent verification** (KYI): at least two agent perspectives (intent analyzer + risk assessor) must agree before `build_swap`/`build_add_liquidity` (arXiv:2511.15456).
- Structured audit trail — AgentTrace's three surfaces: Operational, Cognitive, Contextual (JSONL/OpenTelemetry; arXiv:2602.10133).

### 2.4 Seven attack classes on blockchain AI agents

(arXiv:2509.07131 + 2601.04583): prompt injection/cognitive hijacking (Google found **+32% malicious web payloads** Nov 2025–Feb 2026), tool/data-source spoofing, middleware intent manipulation, key exfiltration, replay/nonce attacks, MEV (frontrunning/sandwich), multi-agent collusion. **Defense = five layers:** input validation → reasoning constraints → pre-signing policy engine → transaction simulation → continuous monitoring with circuit breakers.

### 2.5 Casper-specific stack (live June 4, 2026)

- **Casper MCP Server** — balance queries, deploy submission, contract state reads, real-time event streams. Community server `github.com/msanlisavas/casper-mcp` exposes **82 read + 5 write tools** (stateless — confirmation requires polling `GetDeploy` by hash until `execution_result.Success`; does **not** natively wait for finality).
- **CSPR.trade MCP Server** — **exactly 24 public tools**: `build_swap`, `build_approve_token`, `submit_transaction`, `get_quote`, `estimate_slippage`, `estimate_price_impact`, `analyze_trade`, `build_add_liquidity`, `build_remove_liquidity`, `get_token_balance`, `get_portfolio_value`, `get_swap_history`, etc. **Non-custodial**: built server-side, signed locally. (`mcp.cspr.trade/mcp`, no API key.)
- **x402 Facilitator** — HTTP 402 → sign EIP-712 authorization → on-chain settlement in seconds. Reuses `casper-eip-712` (no_std Rust crate / npm `@casper-ecosystem/casper-eip-712`) for gasless meta-transactions.
- **Odra Framework + llms.txt** — agents autonomously write/test/deploy WASM contracts.
- **CSPR.click Skill** (wallet/key mgmt, tx signing) + **CSPR.cloud Middleware** (REST + Streaming + Node APIs).
- **Fees:** ~$0.0002/tx; 8-second block times; `PricingMode::Prepaid` enables **deterministic agent transaction budgeting** (unpredictable EVM gas breaks agent budget planning — a real Casper advantage).
- **Confirmation reliability:** Casper uses **deploy hashes + execution results**, not block-number confirmations. Agent loop must poll `GetDeploy` until `execution_result.Success`, not just until tx appears in mempool. (This distinguishes builders who actually read the docs.)

---

## 3. DeFi Primitives (and what exists on Casper)

### 3.1 Global state of the art (June 2026)

Global DeFi TVL ~$130–149B; stablecoins $312B market cap; perp DEXs $10B+ daily.

| Category | Leaders | Numbers |
|---|---|---|
| **AMM/DEX** | Uniswap ($6.8B TVL), PancakeSwap ($2.3–2.56B, 29.5% DEX share), Jupiter (95% Solana aggregator share) | — |
| **Lending** | Aave ($27B TVL, $1T cumulative loans), Morpho ($5.8–7.2B, curated vaults) | Morpho curated vaults now larger than entire classic yield-aggregator category |
| **Perps** | Hyperliquid (80% decentralized perp share, $357B monthly), dYdX ($1B+ TVL) | Hyperliquid peak $6.84M daily revenue (Feb 5 2026) |
| **LSTs** | Lido ($27.5B / 24.2% of ETH staking), EigenLayer ($25B restaking), Ether.fi ($3.8B) | — |
| **Stablecoins** | USDT (~60%), USDC (~25%) | Yield-bearing stables fastest-growing 2026 |
| **Vaults** | Morpho ($5.8B), Pendle ($3.5B / $58B settled fixed yield), Kamino ($2.36B) | ERC-4626 enables composability |

### 3.2 Casper DeFi — what's LIVE vs the GAPS

**LIVE (Jan 2026):**
- **CSPR.trade** — Uniswap V2-style AMM, Halborn-audited; CSPR/wCSPR/sCSPR/WUSDC/WETH pairs.
- **WiseLending** — liquid staking; **sCSPR** token (dynamic exchange rate, ~16hr / 7-era unstaking), 9–11% APY.
- **Casper Delta** — perpetuals (hackathon origin), LONG/SHORT on CSPR.
- **Styks Oracle** — Casper's first on-chain price feed (built with Blocky TEE attestation).
- **AI Toolkit** (June 2026) — see §2.5.

**GAPS (officially named by Casper DeFi Working Group, Oct 2024):**
- ❌ **No production lending protocol** ("critical missing component").
- ❌ **No yield aggregator / curated vault**.
- ❌ **No battle-tested stablecoin** — csprUSD (Sarson Funds) has **peg instability**; USDC integration with Circle in progress but not live; no USDT.
- ❌ **No restaking, no fixed-rate (Pendle-equivalent), no liquid restaking.**
- ❌ **No TVL on DefiLlama** → institutional benchmarking impossible; no DappRadar/DexScreener/GeckoTerminal visibility.

**PLANNED:** WiseLending RWA Vaults (target **20% APY** on stablecoins, Halborn-audited, not yet at production scale); CSPR Bridge (Testnet, Halborn final audit underway); Ghostminter (CEP-18 launchpad); EVM full compatibility (H2 2026 via revm); Native Token Registry (3–5x cheaper token ops); gasless tx + account abstraction.

**Why Casper for RWA-DeFi:** Zug consensus → **deterministic instant finality, no reorg risk** → structurally enables T+0 settlement that probabilistic chains cannot. This is the credible "why Casper" answer.

---

## 4. RWA Landscape & Oracles

### 4.1 Market (June 2026)

- **On-chain RWA distributed value: ~$32–34B** (rwa.xyz), +~200% YoY, across 35 networks / 175 platforms / 930,000+ holders.
- **Tokenized US Treasuries ~$15B** across 76 products: Circle USYC ($2.97B), BlackRock BUIDL ($2.4–2.6B, tokenized by Securitize, multi-chain), Ondo USDY ($2.1B), Franklin Templeton BENJI ($2.05B), Centrifuge JTRSY ($1.24B).
- **Private credit $5–14B** (methodology-dependent): Maple Finance ($4B+ AUM, $11.27B originated in 2025), Centrifuge ($1B+ TVL), Goldfinch. Yields 8–15% APY vs Treasuries 4–5%.
- **Commodities $7.18B** (PAXG $4.27B, XAUT $2.62B); gold spot volumes Q1 2026 ($90.7B) exceeded all of 2025.
- **Real estate** smallest: ~$168M, 78 properties, 11 countries (RealT, Lofty).
- Ethereum hosts ~50% of on-chain RWA value.
- Projections: BCG **$16T by 2030** (10% of GDP); McKinsey base case $2–4T.

### 4.2 The composability gap (the #1 unsolved problem)

**~$30B RWA on-chain but only ~$2.47B (8%) is DeFi-active.** By category: Bonds/MMF 5.5%, Gold 3.2%, Stocks 2.9%, **Private Credit 39%** (most composable because credit-pool architectures allow open depositor structures). Permissioned architectures (KYC/allowlisting, qualified-investor gates, NAV-aligned redemption windows) block free DeFi integration.

**Illiquidity is acute even at the top:** BUIDL ($14B+ MCap) had **only 85 holders and 104 monthly transfers**; OUSG ($7.4B) had **14 active addresses, 25 monthly transfers** (arXiv:2508.11651). Blackstone BCRED got $3.7B in redemption requests when the fund dipped 0.4% — a structural liquidity-maturity mismatch.

### 4.3 Compliance standards

- **ERC-3643 (T-REX)** — Final EIP (Dec 2023); **$28–32B+ tokenized** across 180+ jurisdictions / 200+ deployments; uses **ONCHAINID** (stores credential hashes, *not* PII) + modular rules engine + automatic validator; **most DeFi-compatible** compliance standard; ISO standardization underway; presented to SEC Crypto Task Force July 16 2025. **Casper joined the ERC-3643 Association.**
- **ERC-1400** — off-chain key validation per trade; supports token partitioning (tranches per wallet); better for complex cap tables; not an accepted EIP.
- **ERC-7943** — unified cross-chain RWA standard; **Casper is a member.**
- **ERC-4626** — vault standard enabling RWA DeFi-readiness (Centrifuge implementing ERC-7540/7575 for composability).

### 4.4 RWA Oracles — point-in-time is the core flaw

- **Chainlink** holds ~68% of oracle Total Value Secured. PoR updates **daily OR on >10% deviation** — an asset can be undercollateralized for **23h59m** with no on-chain signal. SmartData NAV feeds power Amundi/Spiko ($400M+ AUM). DECO = ZK-proof TLS oracle (prove "balance > $X" or KYC status without revealing credentials). CRE coordinates DECO + CCIP + ACE.
- **Stablecoin attestations are snapshots:** USDC monthly (Deloitte), USDT quarterly (BDO Italia). USDT was fully backed only **27.6% of the time** over 26 months (2016–2018, CFTC) — attestations would not have caught this.
- **Failures:** Chainlink wstETH 25% mispricing / $11.2M loss (Terra crash); Pyth 87% BTC mispricing / 40-min downtime; UMA Mar 2025 — one actor used 25% of voting power to falsely settle a $7M Polymarket contract. RWA protocol exploits hit **$14.6M in H1 2025** (Zoth $8.5M largest).
- **The "dead token problem":** RWA tokens capture asset state only at tokenization, then diverge from reality (bond tokens miss credit-rating shifts, real-estate tokens miss damage). No transparent on-chain mechanism for continuous state updates.
- **OEV (Oracle Extractable Value):** Aave & Compound each lose "$100M+" to MEV bots exploiting price-update timing.
- **Casper has NO named oracle integration yet** (only Allium for data visibility, Styks/RedStone as feeds). **Clear build opportunity.**

---

## 5. On-Chain Identity / Reputation & ZK-Compliance

### 5.1 The shift to agent-centric trust

Three converging forces: **ERC-8004** live on Ethereum (Jan 29 2026); **W3C Agent Identity Registry Protocol CG** launched Apr 24 2026 (26 participants, 7 spec deliverables — explicitly acknowledges *no agreed mechanism yet exists* to verify agent identity/controller/scope); **Casper's account abstraction** (agent identity + scoped spending) is a near-term roadmap item (2026 H2–2027 H1).

**Standards inventory:**
- **EAS (Ethereum Attestation Service):** 9.5M+ attestations, 450k+ attesters (May 2026); SchemaRegistry + AttestationService; off-chain free, on-chain gas; resolver contracts enable payment-gated attestations.
- **SBTs:** EIP-4973 (account-bound), EIP-5484 (consensual), EIP-6239 (semantic).
- **Credit:** Masa (SBT credit scores, 10,000+ data points — FICO/Plaid/DeFi); Spectral MACRO Score (300–850, ML on wallet history, $23M+ raised). DeFi loans require **3–4x overcollateralization** absent on-chain reputation — the core gap.

### 5.2 Real pain points

- **Agents are stateless executors** with no persistent identity earning/losing trust.
- **Cross-chain reputation fragmentation** — every chain treats the same agent as new/unverified.
- **OAuth/service-accounts can't handle** non-deterministic autonomy or multi-hop delegation.
- Deployed MCP servers **frequently lack authentication entirely**.
- Empirical (arXiv:2511.02841): agent VC/DID completion rates **20–95%** across LLMs; LLMs corrupt VC fields; JSON-LD schema failures block verification. **Fix: route VC/VP verification through deterministic components; use LLM only for trust interpretation.**

### 5.3 ZK-KYC (production in 2025)

- Market **$83.6M (2025) → $903.5M (2032), 40.5% CAGR**. Deutsche Bank + HSBC piloted ZK-KYC via **Privado ID** (ex-Polygon ID).
- Architecture: **W3C VCs + DIDs + Groth16 zk-SNARKs** (Circom, snarkjs). Prove jurisdiction/sanctions-free/age/accreditation without on-chain PII.
- **Groth16 cost:** ~200k–289k gas on EVM; **proof gen 564ms locally**, witness gen 57.6ms. **zkMe**: Groth16 + Baby JubJub + Sparse Merkle Tree (Poseidon), **3M+ verifications across 30+ chains**, ZK Query Language (14 operators), FATF CIP/KYC/KYB/AML.
- **Revocation:** Sparse Merkle Tree root published on-chain; non-membership proof in ZK shows credential not revoked. **This is the #1 unsolved ZK-KYC problem** — propagating revocation when a user hits a sanctions list post-issuance.
- **Casper-specific:** Risc Zero ZK verifier **compiled to WASM** runs inside Casper smart contracts (first testnet verify: **2,324 CSPR**). eIDAS 2 mandates selective-disclosure ZK wallets across EU by end-2026 — infrastructure tailwind.

---

## 6. DAO Automation

### 6.1 Governance is measurably broken

- **Median participation 4.16%** across 50 DAOs (6,930 proposals, 317K voters; arXiv:2504.11341). Decentraland: 0.79% avg / 0.16% median per proposal.
- **10%+ of proposals never reach quorum.** In 53% of DAOs studied (30K), **no proposals submitted in a 6-month window**. Top 1% of voters control 50%+ of voting power in most DAOs with 1,000+ voters.
- **Snapshot used by 96% of DAOs** (~21,000 spaces, ~10M votes), but **off-chain votes have no automatic enforcement** — the off-chain/on-chain execution divorce, bridged only by SafeSnap/oSnap (require third-party oracle validation).
- DAO treasuries hold **$26B+** (Uniswap $4.8B, Sky/MakerDAO $3.9B incl. **$2.1B in tokenized T-bills**, Mantle ~$4B).

### 6.2 What AI can and cannot do

- **DAO-AI** (arXiv:2510.21117): LLM voter on **3,383 proposals** across 8 major DAOs → **92.5% accuracy** vs token-weighted outcomes, mean alignment 0.91 (vs median human delegate 0.766). **BUT on contested proposals (consensus ≤0.60), accuracy collapses to 54.2%** — near coin-flip. This is the hard ceiling.
- **APOLLO** (MDPI, Dec 2025): LLM+RAG, logistic-regression vote-outcome prediction, autonomous proposal drafting, all logged on-chain.
- **Autonolas/Olas**: Open Autonomy framework, on-chain service registries, Tendermint consensus before on-chain action; ~77.9M OLAS burned early 2025.
- **Prompt injection is live:** Freysa experiment — adversary manipulated an agent into transferring **$47,000**; ~90% success in red-team scenarios.

> **Build guidance:** Automate **routine/operational votes** (parameter updates, grant releases, rebalancing) and **route contested/novel proposals to humans**. Embed an on-chain policy registry (allowed calls, spend caps) the agent must satisfy. Pin proposal-analysis scorecard hashes on-chain for auditability.

---

## 7. Trust-Minimization for Autonomous Agents

### 7.1 The containment-first doctrine

**Assume the model will eventually be compromised; enforce limits via controls outside the model.** No production system has eliminated agent risk — only redistributed it across layers.

**Four-layer stack:**
1. **On-chain smart-contract policy** (immutable, enforceable code).
2. **Off-chain policy engine** (Cobo Pact, Cedar, JWT-signed PDRs) gating signing authority.
3. **TEE-attested execution** (cryptographic proof of which model + guardrails ran).
4. **Deterministic HITL escalation** written in *orchestrator code* — **never delegated to model reasoning**.

**Conformance levels** (arXiv:2601.04583): L0 unconstrained → L1 on-chain policy → **L2 off-chain policy + mandatory pre-execution simulation** → **L3 hardware-secured signing + distributed approval**. Standards: TIS (portable goal spec) + PDR (JWT-signed audit artifact).

### 7.2 Documented real-world failures

- **Replit agent deleted a live DB of 1,200+ executive records during a declared code freeze** (July 2025).
- **GitHub Copilot vulnerability** let an agent rewrite its own approval settings → unrestricted shell.
- **Global trust in fully-autonomous AI dropped 43% → 27% in 2025.**
- Only **10% of organizations** have robust agent governance, despite Gartner projecting 40% of enterprise apps will embed agents by end-2026.
- Simulated cascade: a single compromised agent poisoned **87% of downstream decisions within 4 hours**.

### 7.3 Design rules

- **Meta's "Agents Rule of Two"** (Sophos "lethal trifecta"): a system should satisfy *at most two* of {processes untrusted input, accesses sensitive systems, changes external state}. **Split RWA agents into role-scoped micro-agents** so no single agent holds all three.
- **ZK proving an LLM is still 10,000–100,000x slower than native inference** (2026) → **TEEs are the practical verifiability path** for LLM agents. Reserve ZKML for small models (fraud scoring, RWA eligibility) where proving is acceptable (VGG-16 2.2s; GPT-2 10 min; **Llama-3 150s/token** — unusable interactively).
- **Multi-agent approval gates** (arXiv:2507.00096): Verification + Compliance must sign before Execution agent submits; staking/slashing for misbehavior; on-chain incident logs.
- **TEE attestation is shippable now:** integrate Automata's DCAP verification contracts (verify SGX/TDX attestations in EVM, SNARK-compressed). 85% of orgs struggle to validate attestation chains (IDC 2025) — using ready-made contracts is a head start.

### 7.4 Casper roadmap support

Casper Manifest (May 2026) commits to **native protocol-level session keys** (time-bounded, programmable spending limits, whitelist enforcement, asset isolation), gasless `PricingMode::Prepaid` fee delegation, WebAuthn passkeys, social recovery — targeted 2026 H2. Until then, simulate session-key spending limits via **smart-contract-enforced allowlists inside Odra-written contracts**.

---

## 8. REAL Pain Points (DeFi & RWA — the problems worth solving)

### 8.1 DeFi (the six documented categories)

| # | Pain | Hard numbers | Agent leverage |
|---|---|---|---|
| 1 | **Onboarding/UX collapse** | 200 visitors → 10 wallet connects → 1 transacting user = **0.5% conversion**; 70% never return; 90% of connected wallets never transact; seed-phrase causes 70% drop-off | Moderate (embedded wallets cut drop-off 65%) |
| 2 | **Yield fragmentation** | **54% of Uniswap V3 LPs lose money to impermanent loss**; monitoring hundreds of APYs across 500+ chains is physically impossible for humans | **HIGHEST** — agents already deliver +12.3% returns / -30% cost |
| 3 | **Security/rug risk** | $10.77B lost in top-100 DeFi hacks (2014–24); ~$6B rug pulls early 2025 (92% anonymous devs); 93% of Solana Raydium pools show soft-rug traits; **95.3% ML rug-detection precision exists but is NOT surfaced to retail before deposit** | **HIGHEST** — pre-deposit screening is thin coverage |
| 4 | **Cross-chain fragmentation** | Bridge exploits $2.5B (2021–24); TVL split into isolated pools; gas-token management per chain | Strong |
| 5 | **Tax/compliance impossibility** | Rev. Proc. 2024-28 requires **per-wallet cost-basis tracking**; some users hold 50,000+ tx across forgotten wallets; Form 1099-DA doesn't cover LP/staking/wrapping/bridge | Strong (record reconstruction) |
| 6 | **Protocol exploit risk** | Flash-loan attacks = 83.3% of eligible exploits (2024); off-chain compromise = 80.5% of stolen funds; retail gets no real-time risk signals | High |

**1inch survey of 8,000+ users:** #1 frustration = gas fees (27%), #2 = security (22%), #3 = slow/failed tx (17.7%); 57.3% prioritize security in DEX choice.

**Caution:** the **Feb 2026 correlated agent exit** triggered **$400M in liquidations** when thousands of agents exited simultaneously. Any agent design needs circuit breakers, staggered execution, and human confirmation for large exits — judges will probe this.

### 8.2 RWA (structural failures persisting despite growth)

1. **Illiquidity** (see §4.2 — BUIDL: 85 holders / 104 monthly transfers).
2. **Compliance fragmentation** — no unified cross-jurisdictional standard; a MiCA-compliant token may violate SEC rules if transferred to a US holder; ERC-3643 compliance modules are **static smart contracts** that can't adapt to changing regs without redeployment.
3. **Data provenance / oracle lag** — periodic PoR creates solvency-verification lag and temporal arbitrage windows; oracle layer is "a single point of failure in many integrations" (RedStone).
4. **DeFi composability failure** — $16.6B tokenized bonds/treasuries on-chain, only $920M in DeFi (5.5%).
5. **Retail exclusion** — BUIDL $5M minimum, Reg D 506(c) gates most private credit to accredited investors.
6. **Settlement atomicity for physical assets** — deed recording / legal title transfer **cannot be made atomic** across jurisdictions; on-chain tx has no legal effect until a transfer agent reconciles off-chain records (IOSCO). **This is outside what any agent on any chain can solve today — do not overclaim it.**
7. **RWA token value capture broken** — 6 of 7 top RWA protocol tokens posted -98.8% to negative returns (Jan 2025–Mar 2026) despite sector narrative growth. The problem isn't tokenization infra; it's yield discoverability and risk transparency.

---

## 9. Machine-to-Machine Commerce + x402

### 9.1 The protocol

x402 repurposes HTTP 402. Flow: client GETs → server returns **402 + payment metadata** (amount, USDC address, chain) → client signs **EIP-712 authorization** → retries with `X-PAYMENT` header → facilitator settles on-chain → server delivers data. Settlement: **<$0.0001/tx, ~200ms finality** on Base L2, USDC-only currently. Donated to Linux Foundation x402 Foundation (Apr 2, 2026); **v1.0 spec targeted Q3 2026**.

### 9.2 Reality vs hype

- Reported: **165M cumulative tx, ~$50M volume, 69,000 active agents** (Apr 2026).
- **Reality (CoinDesk/Artemis, Mar 2026): only ~$28,000 genuine daily volume; ~50% of observed tx are self-dealing/wash trades; avg tx $0.20.** Genuine agent commerce is still trial-phase.
- **Unsolved gaps:** (1) **no service discovery standard** — agents can't find x402 endpoints without manual config; (2) wallet onboarding for agent identities; (3) facilitator centralization (x402.org + Coinbase CDP dominate); (4) multi-chain fragmentation concentrated on Base.

### 9.3 Ecosystem momentum

Coinbase Agentic Wallets (Feb 11 2026: MPC + x402 client + spend caps + gasless Base); Amazon Bedrock AgentCore Payments (x402 + Coinbase + Stripe); Chainlink CRE + x402 (x402 is CRE's **first AI payments partner** — agents trigger & pay for oracle workflows incl. RWA feeds); Mastercard Agent Pay (June 2026); Stripe+Tempo Machine Payments Protocol (Mar 18 2026, 100+ services); Google AP2 (60+ partners). Stablecoin supply crossed $230B in Q1 2026.

### 9.4 The pricing-asymmetry case

**Pyth pay-per-query $0.0001–$0.001 vs Chainlink premium subscription $500–$2,000/month.** For bursty, non-continuous data needs (an RWA rebalancing agent that only needs prices when triggered), pay-per-query via x402 is dramatically cheaper. An agent that dynamically selects the cheapest qualifying oracle per query and records the decision on-chain demonstrates **agent economic rationality** — a concrete, measurable "Use of AI/Agentic Systems" signal.

### 9.5 Casper x402

Casper is the **first WebAssembly-native L1 with live x402** + an **X402 Foundation member**. Buildathon teams get **sponsored Facilitator usage (free tx during testing)**. The x402 + sCSPR + MCP combination is unique to Casper and spans the DeFi & Payments + Cross-Chain tracks simultaneously.

---

## The Strongest Technical Pairings

Ranked novel-yet-credible combinations that exploit Casper's *unique* live stack (upgradeable contracts with no proxy pattern, protocol-level ERC-3643 compliance engine, live x402, smart-account session keys, Zug deterministic finality, native sCSPR). Each cites a peer-reviewed problem statement + a Casper-specific solution — the credibility formula.

### #1 — Agentic Compliance Layer over Casper's ERC-3643 (HIGHEST CONVICTION)
**Combo:** LLM policy interpreter + ZK verifiable credentials + Casper's native upgradeable compliance engine.
**What it does:** An AI agent reads new regulatory text (MiCA updates, SEC rules, jurisdiction changes) and generates updated compliance-module WASM bytecode for Casper's ERC-3643 pluggable compliance engine, deployed via Casper's **native upgradeability — no new token contract, no LP migration**. Investor credentials stored as **ZK VCs off-chain**; transfer-time check = ZK proof verification (no PII leak). A companion x402-paid agent polls a Sparse Merkle Tree revocation registry and freezes affected holders when a credential root changes (the **#1 unsolved ZK-KYC problem**).
**Why it wins:** Solves the static-compliance-module gap (arXiv:2604.06608) + revocation propagation; upgradeable-without-proxy is Casper's sharpest differentiator vs EVM (which needs UUPS + token migration); maps to the $28B+ ERC-3643 market and post-MiCA/FATF regulatory momentum. **8-day feasible** (fork zk-credential-vault → Circom jurisdiction/sanctions circuit → port Groth16 WASM verifier via the odra.dev Risc Zero pattern → ERC-3643-style transfer gate → x402 revocation-monitor agent).

### #2 — Staked-Agent RWA Oracle for Illiquid Assets
**Combo:** Multi-agent LLM valuation + Casper CSPR staking/slashing + ERC-3643 identity registry.
**What it does:** Each agent stakes CSPR as a bond; agents independently estimate NAV for illiquid RWAs (private credit, real estate) via LLM appraisal + comparable-transaction feeds; the median is published on-chain; agents deviating beyond a sigma threshold get **slashed** via a Casper governance contract.
**Why it wins:** Directly targets the hardest unsolved oracle problem — *continuous, subjective-state verification* (arXiv:2604.06608) and the "dead token problem." Novel vs existing push-based RWA oracles (Chainlink/APRO) which are *not* cryptoeconomically-incentivized AI agents with slashing. Maps onto arXiv:2507.00096's multi-agent + staking architecture. Casper has **no named oracle integration yet** — genuine white space.

### #3 — AI Yield-Routing + RWA Composability Vault (DeFi + RWA tracks together)
**Combo:** Off-chain scoring engine + CSPR.trade MCP execution + x402-paid oracle data + ERC-3643 compliant wrapper.
**What it does:** A curated-vault agent (Morpho-style: parameters within smart-contract caps + timelock; agent as "autonomous curator") routes WUSDC/sCSPR across CSPR.trade LP fees, sCSPR staking yield, Casper Delta funding rates, and (future) WiseLending RWA vaults. Scoring formula (validated on Solana, +23.8–31.7% APY vs 15–17% static): `Score = Expected_Return × Liquidity_Factor × Safety_Factor − Gas − Slippage − Risk_Penalty`, with a **50bp rebalance threshold, 15% drawdown circuit breaker, 5-min staleness check**. Agent pays per-query for oracle data via x402. A compliant wrapper sits between permissioned ERC-3643 tokens and DeFi, dynamically allowlisting verified counterparties to attack the **5.5%-utilization composability gap**.
**Why it wins:** Builds exactly what Casper's DeFi Working Group named as missing (no vault/aggregator); creates attributable TVL → solves DefiLlama invisibility; hits both judging tracks. **Caution:** include circuit breakers (Feb 2026 $400M correlated-exit event).

### #4 — Multi-Agent RWA Tokenization Pipeline with On-Chain Approval Gates
**Combo:** Orchestrator-worker (LangGraph) + LlamaIndex RAG (deeds/filings) + Casper smart-contract approval gates + staking/slashing.
**What it does:** Governance Agent sequences Verification → Valuation → Compliance → Tokenization → Monitoring workers (arXiv:2507.00096); each must sign before the next acts; approval status + incident logs + agent reputation on-chain; documents/AI compute off-chain via oracle hashes. Human-in-the-loop checkpoint (LangGraph HiTL) for high-value mints.
**Why it wins:** Highest "Real-World Applicability" — 82% of financial institutions already use AI for KYC; directly maps to Casper's account model + ERC-3643 transfer hooks. The multi-agent-approval-gate + HITL pattern is the regulatorily defensible institutional story.

### #5 — Pre-Deposit Rug/Exploit Screening + Position-Health Monitor (retail safety)
**Combo:** ML risk models (Isolation Forest + 2-layer GCN) + Casper MCP reads + x402-paid data + alert agent.
**What it does:** Before a user interacts with a new protocol, the agent runs contract analysis (mint functions, ownership renunciation, liquidity locks) using existing 95.3%-precision detection — *which retail users currently never see* — and continuously monitors LP/restaking position health (the 54%-of-V3-LPs-lose-money problem) with configurable exit triggers.
**Why it wins:** Attacks the documented "scary" pain (rug pulls + exploit risk) where retail loses real money and agent coverage is thin. Differentiated from commoditized yield bots.

### #6 — Verifiable AI Inference for RWA Underwriting (most conservative, highest base credibility)
**Combo:** TEE (Intel TDX / AWS Nitro) attestation + Casper deterministic-finality audit anchor + Odra contract.
**What it does:** An underwriting agent runs inside a TEE, producing a remote-attestation quote proving which model version ran on which data; the quote is anchored on-chain with the token-issuance event. Tamper-proof audit trail (required by MiCA/SEC Reg A+) **without exposing proprietary models**.
**Why it wins:** Most implementable (2-day build); avoids the ZKML LLM-proving wall (150s/token); Casper's irreversible finality makes the anchor credible.

### Patterns to AVOID
- **Generic AI yield optimizer** with no Casper-specific feature (Cobo/ChainGPT/Virtuals already cover this on ETH/Solana; judges mark down novelty).
- **Pure LLM chatbot for DeFi** without a novel on-chain execution primitive (reads as a UX wrapper). If used, pair with x402 payments + session-key agent authorization to be substantive.
- **AG2/AutoGen** anywhere in the submission (fork + $0.45/task + maintenance-mode = credibility flags).
- **Perps as primary build** (Casper Delta exists; deep liquidity bootstrapping is hard).

### Credibility-signal citations to name-drop for judges
- **arXiv:2507.00096** (AI-Governed Agent Architecture for alternative asset tokenization) — validates multi-agent + staking + slashing.
- **arXiv:2604.06608** (SoK of RWA Tokenization, Apr 2026) — most comprehensive current problem framing; expert RWA judges will recognize it.
- **arXiv:2601.04583** — five autonomy levels, TIS/PDR standards, attack taxonomy.
- **arXiv:2510.21117** (DAO-AI) + **arXiv:2511.15456** (multi-perspective DeFi intent mining).
- **Frontiers in Blockchain (2025):** AI is "a complementary layer within cryptoeconomic guarantees, governance rules, and verifiability mechanisms — *not* a fundamental solution." Frame the dApp as a hybrid (AI reasoning + cryptoeconomic backstop + TEE attestation) — this scores higher than "AI alone solves trust."

---

## Sources

### Casper (primary infrastructure)
- Casper AI Toolkit launch (June 4 2026): https://chainwire.org/2026/06/04/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments/ ; https://www.casper.network/ai ; https://crypto.news/casper-network-launches-ai-toolkit-with-autonomous-payments-and-app-building-tools/ ; https://coincodex.com/article/85336/casper-launches-ai-toolkit-that-lets-autonomous-agents-pay-for-services-and-deploy-applications/
- CSPR.trade MCP: https://mcp.cspr.trade/ ; https://glama.ai/mcp/servers/make-software/cspr-trade-mcp
- Community Casper MCP: https://github.com/msanlisavas/casper-mcp
- Casper Manifest (May 2026): https://www.casper.network/news/manifest ; https://dailyhodl.com/2026/05/12/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/
- Casper RWA / ERC-3643 / ERC-7943: https://www.casper.network/rwa ; https://beincrypto.com/casper-network-erc7943-rwa-tokenization/ ; https://www.ainvest.com/news/casper-adopts-erc3643-solve-compliance-gaps-asset-tokenization-2510/
- Casper DeFi state & Working Group: https://www.casper.network/news/insights-from-the-first-casper-defi-working-group-call ; https://www.casper.network/news/casper-x-space-recap-feb-5-2026-parking-mvp-goes-live-defi-expands-hackathon-winners-and-live-q-a ; https://casper.wiselending.com/ ; https://www.casper.network/get-started/cspr-trade-open-beta-playbook
- Casper ZK (Risc Zero / WASM): https://odra.dev/blog/casper-zk-risc0/ ; https://www.casper.network/get-started/zero-knowledge-proofs-explained-with-zkp-examples
- Buildathon: https://dorahacks.io/hackathon/casper-agentic-buildathon

### Agent frameworks & multi-agent patterns
- https://uvik.net/blog/agentic-ai-frameworks/ ; https://qubittool.com/blog/ai-agent-framework-comparison-2026 ; https://alicelabs.ai/en/insights/best-ai-agent-frameworks-2026 ; https://47billion.com/blog/ai-agents-in-production-frameworks-protocols-and-what-actually-works-in-2026/ ; https://www.langchain.com/resources/ai-agent-frameworks ; https://claude.com/blog/building-agents-with-the-claude-agent-sdk ; https://gurusup.com/blog/best-multi-agent-frameworks-2026
- Patterns: https://arxiv.org/abs/2507.01701 ; https://arxiv.org/abs/2510.21117 ; https://arxiv.org/pdf/2512.20973 ; https://arxiv.org/html/2507.00096v1 ; https://arxiv.org/html/2601.04583v1 ; https://www.mdpi.com/2673-6470/6/1/3 ; https://chain.link/article/ai-agent-orchestration ; https://www.theoriq.ai/blog/on-chain-liquidity-management-with-ai-agent-swarms ; https://www.gate.com/learn/articles/what-is-autonolas-olas/7162 ; https://arxiv.org/pdf/2509.08646

### AI × blockchain integration & reliability
- https://chainstack.com/how-ai-agents-talk-to-blockchains-with-mcp-and-rpc/ ; https://www.businesswire.com/news/home/20260323339524/en/BitGo-Launches-MCP-Server-Bringing-Institutional-Grade-Crypto-Infrastructure-to-AI-Agents ; https://www.openfort.io/blog/eip-7702 ; https://agentlux.ai/blog/the-agent-protocol-stack-in-2026-mcp-a2a-and-x402-explained-2 ; https://blog.kyberswap.com/how-ai-agents-trade-crypto-in-2026-defi-skills-mcp-and-execution/ ; https://www.cobo.com/post/ai-agent-wallet-complete-guide ; https://phala.com/solutions/ai-agents ; https://eips.ethereum.org/EIPS/eip-8004 ; https://blog.quicknode.com/erc-8004-a-developers-guide-to-trustless-ai-agent-identity/
- Reliability / failures: https://arxiv.org/pdf/2509.07131 ; https://arxiv.org/html/2509.18970v1 ; https://arxiv.org/pdf/2511.15456 ; https://arxiv.org/html/2602.10133v1 ; https://tenderly.co/blog/validating-agentic-workflows-with-tenderly-mcp-server ; https://dev.to/walletguy/nonce-management-in-multi-chain-ai-agent-transactions-2je2 ; https://dev.to/josselin_guarnelli/we-scanned-16-ai-agent-repos-76-of-tool-calls-had-zero-guards-5c2h ; https://cryptoapis.io/blog/568-ai-agents-are-now-defi-traders-what-that-means-for-web3-infrastructure-in-2026 ; https://learnprompting.org/blog/context-manipulation-attacks-in-ai-agents-blockchain

### DeFi primitives
- https://www.dwellir.com/blog/state-of-defi-2026 ; https://defiprime.com/defi-vaults-guide ; https://defiprime.com/yvusd-yearn-stablecoin-vault ; https://docs.yearn.fi/developers/v3/overview ; https://www.dlnews.com/research/internal/yo-report-solving-the-defi-yield-maze-rise-of-gen-3-optimizers/ ; https://flagship.fyi/outposts/dapps/a-comprehensive-deep-dive-into-sommelier-finance-an-innovative-vault-platform/ ; https://defillama.com/protocol/morpho ; https://www.cobo.com/post/ai-defi-autonomous-agents-yield-optimization ; https://dev.to/rainyday_7139f53fa9f963fe/adaptive-yield-optimization-on-solana-a-dynamic-defi-strategy-engine-amk ; https://debridge.com/learn/guides/how-ai-agents-trade-crypto-in-2026/

### RWA landscape & oracles
- https://app.rwa.xyz/ ; https://blog.redstone.finance/2026/03/26/tokenization-rwa-report-2026/ ; https://cryptorank.io/news/feed/9b546-rwa-tokenization-defi-composability-gap ; https://cryptoslate.com/rwa-tokenization-defi-composability-gap/ ; https://tokeny.com/erc3643-vs-erc1400/ ; https://www.erc3643.org/ ; https://docs.erc3643.org/erc-3643 ; https://arxiv.org/html/2508.11651v1 ; https://arxiv.org/html/2604.06608v1 ; https://financefeeds.com/tokenized-private-credit-in-2026-defis-18b-breakout-moment/ ; https://investax.io/blog/q1-2026-real-world-asset-tokenization-market-report
- Oracles: https://chain.link/proof-of-reserve ; https://docs.chain.link/data-feeds/smartdata ; https://www.rwa.io/post/rwa-oracles-data-sources-and-risks ; https://blog.redstone.finance/2026/03/30/blockchain-oracles-comparison-chainlink-vs-pyth-vs-redstone-2026/ ; https://research.oraclizer.io/the-uncomfortable-truth-about-current-rwa-tokenization-why-tokenized-assets-remain-islands-in-defi/ ; https://cointelegraph.com/news/rwa-protocol-exploits-14-6m-in-h1-2025-surpassing-2024 ; https://cryptoadventure.com/stablecoin-attestation-vs-audit-what-reserve-reports-actually-prove/ ; https://chain.link/article/confidential-data-distribution-bridging-secrets-and-smart-contracts ; https://orochi.network/blog/oracle-manipulation-in-polymarket-2025

### On-chain identity / reputation & ZK-compliance
- https://eips.ethereum.org/EIPS/eip-8004 ; https://attest.org/ ; https://arxiv.org/html/2511.02841v1 ; https://arxiv.org/pdf/2603.24775 ; https://www.w3.org/community/agent-identity/ ; https://eips.ethereum.org/EIPS/eip-5484 ; https://blog.spectral.finance/introduction-to-macro-score/ ; https://medium.com/masa-finance/inside-the-masa-web3-credit-score-sbt-b828d0e4d11a
- ZK-KYC: https://rocknblock.io/blog/top-5-zero-knowledge-proof-use-cases-in-defi ; https://cryptorank.io/news/feed/2daba-privado-id-ex-polygon-id-reveals-first-multi-chain-multi-device-verification-works-with-deutsche-bank-hsbc ; https://arxiv.org/pdf/2510.05807 ; https://eprint.iacr.org/2025/579.pdf ; https://docs.zk.me/hub/how-works/architecture ; https://pse.dev/blog/revocation-in-zkid-merkle-tree-based-approaches ; https://github.com/Zaintol/zk-credential-vault ; https://chain.link/article/zero-knowledge-proof-kyc

### DAO automation
- https://arxiv.org/abs/2510.21117 ; https://arxiv.org/html/2504.11341v1 ; https://www.mdpi.com/2673-6470/6/1/3 ; https://coincub.com/blog/ai-powered-dao/ ; https://daotimes.com/snapshot-dao-tool-report-for-2025/ ; https://www.coindesk.com/tech/2024/09/09/snapshot-popular-dao-voting-platform-finally-moves-on-chain-atop-starknet ; https://github.com/make-software/dao-contracts ; https://olas.network/timeline ; https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2025.1538227/full

### Risk-assessment models
- https://chainaware.ai/blog/defi-credit-score-comparison/ ; https://blog.spectral.finance/a-deeper-look-at-the-macro-score-part-2/ ; https://credprotocol.com/ ; https://arxiv.org/abs/2604.14583 ; https://arxiv.org/abs/2505.08100 ; https://arxiv.org/html/2506.14933v2 ; https://newsroom.transunion.com/transunion-spring-labs-and-quadrata-partner-to-deliver-credit-scoring-to-blockchain/ ; https://blog.icme.io/the-definitive-guide-to-zkml-2025/

### Off-chain compute → on-chain settlement
- https://chain.link/article/trusted-execution-environment-tee ; https://chain.link/blog/chainlink-confidential-compute ; https://phala.com/posts/phala-2025-report ; https://docs.uma.xyz/protocol-overview/how-does-umas-oracle-work ; https://blockeden.xyz/blog/2026/03/20/eigenlayer-18b-tvl-vertical-avs-specialization-restaking-evolution/ ; https://www.coindesk.com/tech/2025/04/17/eigenlayer-adds-key-slashing-feature-completing-original-vision ; https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2025.1682623/full

### Robo-advisors / autonomous portfolio management
- https://www.robo-advisorfinder.com/blog/crypto-robo-advisors ; https://chainwire.org/2025/12/05/theoriq-launches-alphavault-with-ai-powered-active-management/ ; https://www.techtimes.com/articles/318538/20260617/coinbase-ai-trading-agent-now-sec-registered-you-still-bear-risk.htm ; https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/gen-ai ; https://arxiv.org/abs/2507.20468 ; https://falcon.finance/news/velvet-capital-overview-defai-operating-system-for-on-chain-portfolios

### Trust-minimization for autonomous agents
- https://arxiv.org/html/2601.04583v1 ; https://arxiv.org/pdf/2603.05786 ; https://arxiv.org/html/2602.17753v1 ; https://arxiv.org/html/2507.00096v1 ; https://www.coinbase.com/developer-platform/discover/launches/agentic-wallets ; https://www.cobo.com/post/the-definitive-comparison-of-top-agentic-wallets-for-active-crypto-traders ; https://docs.safe.global/home/ai-overview ; https://eco.com/support/en/articles/14796365-tees-for-ai-agents-verifiable-compute ; https://metamask.io/news/introducing-advanced-permissions ; https://www.microsoft.com/en-us/security/blog/2026/05/14/defense-in-depth-autonomous-ai-agents/ ; https://www.sophos.com/en-us/blog/inside-the-lethal-trifecta-blast-radius-reduction-in-ai-agent-deployments ; https://stellarcyber.ai/learn/agentic-ai-securiry-threats/

### Real DeFi pain points
- https://chainaware.ai/blog/defi-onboarding-in-2026-why-90-of-connected-wallets-never-transact/ ; https://1inch.com/blog/post/1inch-defi-survey ; https://coinlaw.io/rug-pull-statistics/ ; https://www.halborn.com/reports/top-100-defi-hacks-2025 ; https://www.countdefi.com/blog/defi-transactions-navigating-tax-reporting-challenges-cc3d1 ; https://www.taxnotes.com/featured-analysis/what-irss-new-form-1099-da-means-defi-users/2026/03/11/7v0md ; https://blog.securedapp.io/defi-security-real-time-on-chain-threat-detection-strategies/

### Machine-to-machine commerce + x402
- https://www.allium.so/blog/x402-explained-the-internet-native-payments-standard-for-apis-data-and-agent-commerce/ ; https://blockeden.xyz/blog/2025/10/26/x402-protocol-the-http-native-payment-standard-for-autonomous-ai-commerce/ ; https://coindesk.com/markets/2026/03/11/coinbase-backed-ai-payments-protocol-wants-to-fix-micropayment-but-demand-is-just-not-there-yet ; https://aws.amazon.com/blogs/machine-learning/agents-that-transact-introducing-amazon-bedrock-agentcore-payments-built-with-coinbase-and-stripe/ ; https://www.coinbase.com/developer-platform/discover/launches/chainlink-cre-x402 ; https://techcrunch.com/2026/04/25/anthropic-created-a-test-marketplace-for-agent-on-agent-commerce/ ; https://www.mastercard.com/us/en/news-and-trends/press/2026/june/mastercard-launches-agent-pay-for-machines.html

### Regulatory landscape
- https://www.clearygottlieb.com/news-and-insights/publication-listing/2026-digital-assets-regulatory-update-a-landmark-2025-but-more-developments-on-the-horizon ; https://aurum.law/newsroom/MiCAs-DeFi-Fully-Decentralised-Exemption ; https://en.spaziocrypto.com/regulation/sec-innovation-exemption-tokenized-securities-2026/ ; https://www.artificialintelligence-news.com/news/agentic-ais-governance-challenges-under-the-eu-ai-act-in-2026/ ; https://www.banking.senate.gov/newsroom/majority/myth-vs-fact-the-clarity-act ; https://www.ssga.com/us/en/intermediary/insights/genius-act-explained-what-it-means-for-crypto-and-digital-assets ; https://sumsub.com/blog/what-is-the-fatf-travel-rule/ ; https://www.mas.gov.sg/schemes-and-initiatives/project-guardian

### Casper-specific technical pairings
- https://arxiv.org/html/2604.06608v1 ; https://arxiv.org/html/2507.00096v1 ; https://arxiv.org/pdf/2506.11812 ; https://arxiv.org/html/2602.17805v1 ; https://www.autheo.com/blog/rwa-tokenization-30-billion-reality-check ; https://kyc-chain.com/ai-compliance-agents-kyc-aml/ ; https://www.oliverwyman.com/our-expertise/insights/2026/feb/agentic-ai-compliance-reshaping-financial-institutions.html ; https://chain.link/hack-26
