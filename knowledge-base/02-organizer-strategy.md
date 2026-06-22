# 02 — Casper Association: Organizer Strategy & Motivation

> Ground-truth profile of the entity running the **Casper Agentic Buildathon 2026** ($150k pool, incl. $100k x402 credits; deadline **June 30, 2026**). Purpose: build exactly what the organizer strategically wants so we win. Every claim below is sourced. Today is **2026-06-22** — the token hit its all-time low ($0.001902) three days ago, which sharpens every incentive described here.

---

## Who Runs This & Why (Org, Leadership, Funding)

### The legal entity
- **Casper Association** is a **Swiss Verein** (nonprofit association under Swiss civil law), registered in **Zug, Switzerland**, UID **CHE-481.582.648**, incorporated **February 15, 2021**, at **Baarerstrasse 10, CH-6300 Zug**. Audited by **Grant Thornton AG**. Statutes modified July 15, 2022; board updated December 17, 2024.
- Stated purpose: develop and promote proof-of-stake blockchains — specifically **the Casper blockchain** — through community-led development.
- **It is NOT CasperLabs.** The original commercial builder, **CasperLabs Holdings AG** (UID CHE-456.783.617, founded Sept 9, 2019, Baarerstrasse 43, Zug), **rebranded to ProveAI AG on March 10, 2025** and **pivoted entirely to AI governance on Hedera** (CEO Mrinal Manohar). In April 2025 it merged CasperLabs Enterprise AG, CasperLabs International AG, and Nucleus Finance AG into itself. **Prove AI has fully exited the Casper ecosystem.** Do not conflate them.

### Governance — and why it matters to judges
- **General Assembly = independent validators** as formal members under Swiss law.
- A **Delegated Assembly Member (DAM)** on the board is **legally obligated to vote per on-chain validator majority** — giving on-chain outcomes binding legal weight inside a Swiss entity. (e.g., Vote #005 gas-fee burning passed 95%; Vote #006 minimum validator fee passed 92%.)
- Takeaway: the Association genuinely values **validator economics, staking, and on-chain governance integration**, not just smart-contract cleverness.

### Leadership (the people we must impress)
- **Michael Steuer** — **President of the Board & CTO**; the single dominant public voice and decision-maker. Co-founder of Casper Labs (2018); also co-owner/CTO of **MAKE** (the engineering firm now doing core protocol + ecosystem tooling). Personally authored the Casper Manifest and is the **sole spokesperson in all 2026 press**. X: **@mssteuer**.
- **Matt Schaffnit** — **CEO & Board Director** (promoted from CFO/COO). Leads exchange relationships; defining quote: *"2026 is set to be a defining year from a use case perspective."* Absent from 2026 press materials — Steuer is the face.
- **Pascal Schmid** — Board Director (minimal public profile).
- Supporting: **Tamara Wasserman** (Head of Ecosystem — operational gateway for the buildathon; brand/community background), **Ed Hastings** (Head of Engineering), **Skyler Willcockson** (Head of Finance & Ops), **Alizee Carli** (Director of Strategy & Ecosystem Dev — runs grant updates on bi-weekly X Spaces).
- Interim board installed late 2024 (no later than Dec 1, 2024), replacing the prior board (Patrick Storchenegger/Chairman, Daniel Biesuz, Ralf Kubli) amid community backlash including against ex-CEO Mrinal Manohar.

### Funding — the treasury behind the prizes
- **Nov 26, 2024: Prove AI AG transferred 425M CSPR to the Casper Association** (two on-chain txns), handing the nonprofit stewardship of the development treasury and decoupling it from the commercial entity. USD value at transfer was low (~$1.2M–$2.7M; CSPR ATL of $0.002756 set Nov 4, 2024).
- Genesis allocation to the Association: **14.3% of 10B = ~1.43B CSPR**; plus the 425M top-up; plus staking rewards.
- **At today's ~$0.0022, 425M CSPR ≈ $935k** — so the **$150k buildathon pool is a material USD commitment** relative to liquid reserves. The Association is betting Casper 2.0 + x402 drive appreciation.
- The **$25M Casper Accelerate Grant Program** is currently **suspended** (URL: `/suspended/accelerate-grant-program`) — meaning the **buildathon is effectively the only live funding pipeline** right now.
- **CVV008** (Feb 25, 2026, ~89% validator stake) authorized a one-time **4,763,091,158 CSPR issuance (~33% of supply)**, activated with v2.2.0 (March 23, 2026, era 21742); 1.299B released immediately, 433M quarterly through March 2028 — **first quarterly unlock June 23, 2026** (i.e., during the buildathon). Inflation reallocated to **6% validators / 2% Association ops**. The Association has fresh treasury capital and a mandate ("ecosystem expansion") to deploy it.

---

## The Casper Manifest (The Strategic Blueprint)

Published **May 12, 2026** by Michael Steuer at the **Digital Finance Forum, Hamilton, Bermuda** (a SALT/Penrose institutional-finance venue — deliberately TradFi, not crypto-retail). It is a **nine-initiative multi-year roadmap** built on Casper 2.0, organized across four pillars — **Universal Access (EVM), Frictionless Experience, Institutional Grade, Machine Economy Ready** — and tiered into three deployment phases.

**Master tagline (verbatim across all press): "frictionless for users, trusted by institutions, native for machines."**

### The nine initiatives (with status & tiers)

| # | Initiative | Tier / Timing | What it is |
|---|-----------|---------------|------------|
| 1 | **EVM Compatibility** | Tier 1 (2026 H2) | Third VM via **revm** (Rust EVM); Solidity runs against same global state as WASM; MetaMask/Foundry/Hardhat native, no bridge. Targets the 20M+ non-Solidity dev pool. |
| 2 | **Networking Layer Hardening** | Tier 1 (2026 H2) | Transport upgrades for larger txns (EVM, PQ signatures) and batch ops. |
| 3 | **Compliant Security Tokens (ERC-3643)** | Tier 1 (2026 H2) | Identity registries, pluggable compliance engine (country restrictions, transfer limits, accreditation, supply caps), trusted issuer registries, factory contracts. **Phase 1 buildable today with no protocol changes.** ERC-3643 governs **$28B** on Ethereum. |
| 4 | **X402 Micropayments** | Tier 1 — **LIVE June 4, 2026** | Full HTTP-402 flow on EIP-712. Agent calls paid endpoint → 402 + price → signs authorization → data in seconds. **First WASM-native L1 with live HTTP micropayments.** |
| 5 | **Native Token Registry** | Tier 2 (2026 H2–2027 H1) | Protocol-level system, **3–5x gas reduction** for CEP-18 tokens to CSPR parity; "currency zero"; cross-VM token unification. |
| 6 | **Gasless Transactions** | Tier 2 (2026 H2–2027 H1) | Phase 1: off-chain EIP-2612/EIP-3009 permits + relayers. Phase 2: protocol-level fee delegation (`gas_payer`, `PricingMode::Prepaid`). |
| 7 | **Batch Transactions** | Tier 2 (2027) | Multiple ops in one atomic txn (approve + swap + stake, one signature). |
| 8 | **Smart Accounts** | Tier 2 (2026/2027) | Protocol-native account abstraction; WebAuthn/passkey biometric auth; session keys with **scoped spending limits**; social recovery. **Explicitly designed for AI Agent accounts** (e.g., "$100/day, whitelisted contracts only"). |
| 9 | **Transaction Privacy + Quantum Safety** | Tier 3 (2027) | Stealth addresses → private contract execution; viewing keys for auditors; Proof of Innocence for sanctions screening; **ML-DSA-44 / FIPS 2026** hybrid post-quantum keys. Claims to be the only L1 co-designing compliance + privacy. |

**Market targets stated:** **$16 trillion** RWA tokenization; **$28B** already on ERC-3643; blockchain at ~6% global penetration. Memberships: **X402 Foundation** and **ERC-3643 Association** (joined Oct 2025); **ERC-7943** universal RWA standard working group (joined Dec 2025; reached Final status May 27, 2026).

**Steuer's framing quotes (mirror these):**
- *"No other Layer 1 gives AI agents both the ability to transact as economic actors and to autonomously build new applications — in production, on mainnet, today."*
- *"Machines need payment rails that don't require a human, while being bound to spending limits set by their owners on their smart accounts."*
- *"Few are building the infrastructure that will onboard the next billion users, the next trillion dollars in tokenized assets, or the first billion machines."*

---

## Casper 2.0 & The Tech They're Proud Of

**Casper 2.0 ("Condor") launched mainnet May 6, 2025; audited by Halborn.** The single largest upgrade in network history. Three major upgrades in ~11 months (2.0 → 2.1 → 2.2) signal a team willing to make disruptive pivots.

- **Zug consensus** (replaced Highway): proposal-echo-vote; **deterministic (not probabilistic) finality**; 67% quorum, BFT to 1/3 weight; each validator broadcasts only **2 tiny messages/round**; finality in **seconds**. → Enables **T+0 RWA settlement** where first confirmation is legally binding.
- **Predictable, chainspec-enforced gas:** native CSPR transfer = **exactly 0.1 CSPR**; delegation = **exactly 2.5 CSPR**. → Agents can do hard cost-budgeting instead of dynamic fee estimation (a differentiator vs EVM chains).
- **Natively upgradable smart contracts** with multi-sig, role-based access, no migration/downtime. → Compliance logic (jurisdiction rules, KYC hooks) can be encoded as **upgradable modules** that evolve with regulation. This is Casper's clearest architectural lead over Ethereum's immutable model.
- **Casper 2.1 (Dec 11, 2025):** block time cut 16s → 8s (≈4s effective finality); **100% transaction fee burning** (every txn is deflationary).
- **Casper 2.2.0 (Mar 23, 2026):** tokenomics/validator-economics governance (CVV006 + CVV008).
- Other: AddressableEntity (account/contract unification, not fully activated), CEP-88 contract-level events (reactive agents w/o polling), CEP-86 factory pattern, Binary Port API (lower latency than JSON-RPC).

### The AI Toolkit (launched June 4, 2026 — Manifest Initiative #1 complete, the buildathon's core)
Six live components — **use as many as possible**:
1. **x402 Facilitator** (live mainnet) — HTTP micropayments.
2. **Casper MCP Server** — agents query balances, submit txns, read contract state, monitor real-time events.
3. **CSPR.trade MCP Server** — natural-language DEX swaps, liquidity, portfolio mgmt ("agents as advanced DeFi users").
4. **CSPR.click AI Agent Skill** — wallet creation, key mgmt, transaction signing.
5. **CSPR.cloud middleware** — REST / Streaming / Node APIs.
6. **Odra Framework** with **llms.txt support** — AI coding agents autonomously read docs, generate, test, and deploy Casper contracts **with no human in the loop**. Plus **casper-eip-712** for gasless meta-transactions.

x402 measured flow: GET → HTTP 402 → EIP-712 authorization → settlement → data, **~400 ms** elapsed.

---

## The RWA + Machine-Economy Thesis

Casper has repositioned from a general-purpose L1 into **specialized infrastructure for (1) regulated RWA tokenization and (2) the machine-to-machine / agent economy** — the two markets the Manifest says are converging.

### RWA pillar
- **Five-pillar institutional claim** (Casper says no other chain delivers all five): **quantum resistance + on-chain compliance enforcement + transaction confidentiality + settlement finality + cost predictability.** Frame submissions against this checklist explicitly.
- **ERC-3643** (T-REX) is the flagship standard; Phase 1 (identity registry + compliance engine) is buildable today.
- Live/pipeline use cases: **Americorp/Parking Blox** ($144B US parking market, MVP live Q3 2025 / parking data on-chain Feb 2026, via **Stobox** which has tokenized $500M+); **Metacask** (whiskey cask NFTs); **WISeKey/Wise.art** (art/luxury twins); **IPwe** (patents); **Nucleus Finance/WM Datenservice** (TaaS for certificates/warrants/bonds); **ACTUS Foundation** (algorithmic financial-contract templates covering ~98% of financial contracts; DTCC T+0). Manifest's institutional exemplar: a **$50M commercial real-estate fund** with embedded compliance.
- Swiss domicile is positioned as a trust signal for pension funds / asset managers evaluating **decade-long** deployments.

### Machine-economy pillar
- Self-described as **"the trust layer for the agent economy"** (`casper.network/ai`).
- Core thesis: AI agents have **no native payment rails** — everything routes through human billing (subscriptions, API keys, cards). x402 fixes this; smart accounts give **bounded autonomy** (owner-set spending caps + whitelists).
- The proof-points Casper wants from builders: (1) **live x402 micropayment flows** (agent pays per request, no human); (2) **agent-to-agent commerce** with cryptographic verification; (3) **autonomous contract deployment via Odra/llms.txt**; (4) **MCP-connected agents** doing DeFi via CSPR.trade + monitoring events; (5) **on-chain verifiable AI outputs** (extending the Greyscale AI model — 20,000 data lots on mainnet, 280,000 planned).

---

## Why a Buildathon NOW (June 2026)

The timing is a **deliberate 7-month momentum campaign**, not coincidence:

1. **Nov 2024** — 425M CSPR transfer → Association treasury independence; clean break from Prove AI/Hedera.
2. **Mar 23, 2026** — v2.2.0 shifts mandate from "protocol readiness" → **"ecosystem expansion"**; 4.76B CSPR issuance for ecosystem dev; first quarterly unlock lands **June 23, 2026**.
3. **May 11–14, 2026** — Steuer unveils the Manifest at Bermuda to an **institutional audience**; flags x402 as shipping "within the next few weeks."
4. **June 2, 2026** — Buildathon kicks off with a **live x402 workshop at Istanbul Blockchain Week** (20,000+ attendees, dedicated **DeFAI Con** track, $200B Turkish on-chain volume).
5. **June 4, 2026** — AI Toolkit ships on mainnet, exactly **23 days** after Bermuda — **proving the Manifest is not vaporware** (Initiative #1 delivered on schedule).
6. Buildathon runs through **June 30 / July 1, 2026** on **DoraHacks** (250,000+ developer base).

What the Association is manufacturing: **(a)** proof the Manifest delivers on time, **(b)** a **technical first-mover claim on x402** before Ethereum L2s replicate it, **(c)** a developer flywheel generating demo-able dApps that the Bermuda institutional audience can evaluate, and **(d)** real on-chain x402 transaction volume. The **$100k in x402 credits turns every submission into a live mainnet stress test of the Facilitator.**

---

## The Organizer's Real KPIs — What a Winning Project Must Move (Ranked)

The Association publishes no explicit numeric targets, but the implicit hierarchy is clear from the Manifest, X Space recaps, and Steuer/Schaffnit statements. Judging is **hybrid**: community on-chain voting via **CSPR.fans** (Sybil-resistant via CSPR.vote; **1,500,000 CSPR voter reward pool**) **plus Association discretion to advance "high-impact teams whose ideas contribute to long-term growth."** → A project can win on strategic KPI alignment even with moderate community votes. **Build for the Association judges, not only the crowd.**

1. **x402 transaction volume (TOP priority).** Initiative #1, live, and $100k of the pool is x402 credits specifically to drive micropayments. Generate **real, measurable, high-frequency** x402 txns — an agent doing hundreds/thousands of autonomous payments — not a one-shot demo. This is the proof point the Association can cite publicly.
2. **DeFi/RWA TVL visible on DefiLlama.** Casper's **single most-cited missing metric** — it has **zero TVL on DefiLlama**, explicitly called "the 1 metric it's been missing." A project that locks even ~$100k of *visible* TVL (lending vault, DEX pool, RWA-backed instrument) is disproportionately valuable. The **Allium** integration (Q1 2026) exists precisely to surface this to institutional dashboards.
3. **Live dApps with real on-chain activity — on MAINNET, not testnet.** The prior hackathon required "fully functional prototypes generating on-chain activity." Mainnet deployment with real transaction history is the differentiator.
4. **Developer onboarding / friction reduction.** Verbatim buildathon goal: *"attract, onboard, and empower the next generation of Web3/AI developers."* The dev pool is tiny (~30k active monthly blockchain devs globally; Casper targets 20M+ via EVM). Starter kits, SDKs, MCP/Odra extensions score on the #1 structural goal.
5. **RWA tokenization in real addressable markets with compliance baked in.** Parking, real estate, bonds (ACTUS), with **ERC-3643 identity + transfer restrictions**. Maps to the $16T market and deepest exec buy-in.
6. **Media reach / ecosystem awareness.** Casper hit **100M transactions and "nobody noticed."** Winners get "visibility across the network's communication channels" + ongoing marketing — i.e., they're used as **PR assets**. A tweet-worthy, press-worthy narrative (autonomous agents paying each other; first RWA category on Casper) multiplies the Association's own budget.

**The single highest-leverage build** (combines #1 + #2): an **AI agent that autonomously manages an RWA-backed DeFi pool, paying for data/services via x402** — generating both x402 volume AND visible TVL simultaneously, with ERC-3643 compliance and smart-account spending limits.

---

## Their Language & Narrative (Phrases to Mirror in Our Pitch)

Use these **verbatim** — judges wrote them and will recognize alignment:

- **"frictionless for users, trusted by institutions, native for machines"** (the master three-audience tagline).
- **"the trust layer for the agent economy."**
- **"machine economy"** / **"machine-to-machine commerce"** — use as a noun: *"our project advances the machine economy."*
- **"AI agents as autonomous economic actors."**
- **"built for humans, not machines"** (the problem) → **"purpose-built for machine-to-machine commerce"** (the fix).
- **"agents that transact, not chatbots, not wrappers around LLM APIs. Agents that hold value, pay for services, operate within defined boundaries, and settle in Casper."** — Steuer's literal buildathon spec. **This is the north star.**
- **"pay per request in seconds with cryptographic proof… without any human in the loop."**
- **"the next billion users, the next trillion dollars in tokenized assets, the first billion machines."**
- **"$16 trillion RWA market"** as the scale anchor; **"$28B governed by ERC-3643"** as the compliance credibility anchor.
- **"first WebAssembly-native Layer 1 with live HTTP-based micropayment infrastructure"** — the marquee "first-in-class" hook. Build something genuinely describable as a **"first"** on the x402 + WASM stack.

**Framing rule:** don't say "we use Casper" — say "we **prove the machine economy** Casper is building." Frame impact in **institutional/regulated** terms, not retail speculation. Reference Steuer's quotes if there's any live Q&A/judging panel.

---

## Ecosystem, Partnerships & Post-Hackathon Path

### Live infrastructure to integrate (signals ecosystem depth)
- **DEX/DeFi:** **CSPR.trade** (Halborn-audited Uniswap-V2 AMM, live mainnet Jan 2026, has official **MCP server**); **WiseLending** (RWA vaults targeting ~20% APY from cell-tower infra + liquid staking **sCSPR**, mainnet Jan 2026); **Paradiso** (stCSPR bridge); **Router Protocol** (50+ chain bridge, Halborn-audited, live).
- **Custody/staking:** **BitGo** (full CSPR custody + staking — cite for institutional credibility); **Figment** (700+ institutional clients, ~8% reward rate).
- **Stablecoins:** **csprUSD** (Sarson Funds + Custodia Bank + BlockPass KYC, on testnet); **Circle/USDC** contracts prepared, under Circle review.
- **Oracles/data:** RedStone, Mobula, Fluidefi, Styks (live Feb 2026); **Allium** analytics (full integration Q1 2026).
- **Onramp:** Topper by Uphold (SEPA, Apple/Google Pay).
- **Standards bodies:** ERC-3643 Association, ERC-7943 working group, ACTUS Foundation, ISO 20022 compatible, MiCA-registered.
- **Buildathon sponsors:** **Halborn Security** (Gabi Urrutia, co-sponsor + auditor of Casper 2.0/CSPR.trade/Router — an audit-ready posture aligns you with the trusted stack), NowNodes, NodeOps, ChainGPT.

### Community / voting venues (win conditions, not just nice-to-have)
- **CSPR.fans** — official on-chain voting for the buildathon; **500,000+ cumulative participants**; **1.5M CSPR voter reward pool**. This is the electorate you must mobilize.
- **CSPR.vote** — validator governance (65% participation; passed CVV006/008/009).
- Channels: **X @Casper_Network ~215k**, **Telegram @casperblockchain ~49k** (+ dev channel), **Discord ~34k**, **YouTube ~84.7k**, **forum.casper.network** (low activity — a well-reasoned post stands out). Monthly **X Spaces** = direct line to leadership. Note: a 2024 **Discord security breach** makes the community **security-sensitive**.

### Post-hackathon funding pathway (deliberately soft, alignment > rank)
- Winners (and even non-top-vote projects deemed strategic) receive **Casper Association technical + marketing support** and **mainnet-deployment evaluation by Steuer's team**.
- **Accelerate Grant** ($0–$25k and $25k–$50k brackets + opt-in VC-network intro) is **suspended pending Casper 2.0 stabilization** — buildathon winners are first in line when it reopens. Frame the submission as **grant-ready from day one** and design for a **credible mainnet path** (the $100k x402 credits are meant to keep you on mainnet post-event).
- **DEVxDAO** (seeded 500M CSPR, up to 1.1B over 6 yrs) is a parallel community-governed path; status in 2026 unclear but a fast-follow option.
- Template winner: **CasPay** (1st place, Jan 2026 Hackathon) converted a working prototype into ecosystem pilot integrations ahead of mainnet launch. Prior hackathon: 450+ devs, 117 qualified, 45 finalists; winners CasPay / Shroud Protocol / CasperLink / BridgeX.

---

## Market / Reputation Context

**Why the Association is under acute pressure — and why that's our leverage:**
- **CSPR ≈ $0.0021–0.0027** (June 22, 2026); **all-time low $0.001902 set June 19, 2026 — three days ago.** Down **~99.8%** from the **$1.33–$1.36 ATH (May 2021)**.
- **Market cap ~$34–37M**, CoinGecko rank **~#542–583** — a thinly traded micro-cap. 24h volume ~$6.8–7.9M.
- **No max supply**, **~14% annual inflation** (~1.7B new CSPR/yr) diluting holders. Offset by 100% fee burning (so real txn volume directly fights dilution — a pitch hook).
- **73% staking rate** (~9.5B CSPR), ~8–14% APY, no slashing, **500 CSPR min delegation** (~$1.10), 7-era (~14h) unbonding, **345,151 holders**, ~5,000 daily active addresses.
- Reputational wounds the buildathon must heal: **Prove AI/CasperLabs defection to Hedera** (lost the enterprise pipeline → must prove **community-led** dev works); **July 2024 ~5-day network halt** after a security breach; **OKX/Bitunix perpetual-futures delistings** (2025) thinning derivatives liquidity; **zero DefiLlama TVL**; "100M txns, nobody noticed."

**Net:** the Association **urgently needs** positive narrative, real developer activity, on-chain x402 volume, and visible TVL. A project that delivers measurable on-chain results + a press-worthy story is worth far more to them than technical novelty alone.

---

## Strategic Implications — How To Build What The Organizer Wants

1. **Make x402 the load-bearing payment backbone, not a feature.** Demonstrate an agent autonomously calling paid HTTP endpoints, receiving 402s, signing EIP-712, and settling **on mainnet** — generating **high, measurable transaction counts**. This is KPI #1 and the marquee "first" claim.
2. **Hit the #1 + #2 KPI fusion in one project:** an AI agent that **manages an RWA-backed DeFi pool, paying for data/services via x402** — producing **both x402 volume and DefiLlama-visible TVL** simultaneously. Highest-leverage single build.
3. **Solve the DefiLlama TVL gap.** Lock real (even ~$100k) visible value; ensure it surfaces on DefiLlama/Allium dashboards. This fixes the Association's most-named missing metric and is a ready-made PR win.
4. **Build Steuer's exact spec:** an agent with its **own on-chain identity**, a **smart account with scoped spending limits + whitelists**, that **holds value, pays for services, operates within bounds, and settles in CSPR** — "agents that transact, not chatbots, not LLM wrappers."
5. **Use the full AI Toolkit, end-to-end:** MCP Server (discovery/queries) + x402 Facilitator (payments) + CSPR.trade MCP (DeFi) + Odra/llms.txt (autonomous deploy) + casper-eip-712 (gasless). Judges built these tools; depth of integration is visible and rewarded.
6. **Demonstrate autonomous contract deployment via Odra** — point an agent at `llms.txt`, have it generate and deploy a contract on-chain with no human review. This is the "no other L1 does this in production" claim Casper most wants validated.
7. **Build a working ERC-3643 Phase 1 flow** (identity registry + modular transfer restrictions + trusted issuer registry) — buildable today, no protocol changes, and exactly the institutional spec Steuer wrote (the $50M RE-fund exemplar is a literal blueprint).
8. **Exploit Casper-only architecture so the demo would NOT work the same on Base/Ethereum:** upgradable compliance modules, deterministic fixed-gas cost budgeting (0.1/2.5 CSPR), Zug instant finality as legally-binding settlement. Avoid generic "AI + wallet" or generic x402 demos — that's Base/Coinbase's turf (x402 V2, 50M+ txns, AgentKit).
9. **Land on mainnet, not testnet.** The $100k x402 credits + Steuer's "in production, on mainnet, today" framing mean mainnet deployment with real txn history is the differentiator and the path to post-event grants.
10. **Target the RWA + Agentic AI track intersection** (the four tracks: Agentic AI, DeFi/Payments, Cross-Chain, RWA). The RWA × Agentic sweet spot hits both Steuer's and Schaffnit's priorities at maximum depth.
11. **Mirror their language precisely** in the README, demo video, and pitch: "trust layer for the agent economy," "machine economy," "autonomous economic actors," "frictionless for users, trusted by institutions, native for machines," "$16T RWA." Frame as **"proving the machine economy,"** not "using Casper."
12. **Engineer the demo video as the primary judging artifact.** Show the full autonomous loop on mainnet — agent discovers a service → pays via x402 → uses the result → deploys a follow-on contract → all without human intervention. Make it tweet-worthy so @Casper_Network amplifies it (force multiplier on KPI #6).
13. **Mobilize CSPR.fans voters AND court Association discretion.** Win both halves of the hybrid judging: drive community votes via Telegram/Discord/X while ensuring the project demonstrably moves a Manifest KPI (x402 volume / TVL / live RWA pilot) so the Association advances it regardless of crowd rank.
14. **Adopt an audit-ready, security-conscious posture** (defense-in-depth, no known smart-contract vulns) and reference Halborn-style review — the community is breach-sensitive and Halborn co-sponsors.
15. **Frame for institutions and regulated markets, not retail speculation.** Bake in compliance (ERC-3643 identity/transfer restrictions, viewing-key/selective-disclosure concepts, post-quantum-ready key design rationale) and pitch impact at TradFi scale — matching the Bermuda audience Casper is selling to.

---

## Sources

- [Casper Association — Northdata (CHE-481.582.648)](https://www.northdata.com/Casper+Association,+Zug/CHE-481.582.648)
- [CasperLabs Holdings AG — Northdata (CHE-456.783.617)](https://www.northdata.com/CasperLabs+Holdings+AG,+Zug/CHE-456.783.617)
- [Casper Association — Yellowpages.swiss](https://yellowpages.swiss/location.cfm?key=2512685&company=Casper-Association&art=HRB)
- [Meet the Casper Association](https://casper.network/en-us/news/meet-the-casper-association/)
- [Casper Team](https://www.casper.network/team)
- [Board Transition](https://www.casper.network/news/board-transition)
- [Board Transition & New Community-Centered Vision](https://www.casper.network/news/casper-association-announces-board-transition-and-new-community-centered-vision)
- [New Leadership, Renewed Focus](https://www.casper.network/news/casper-association-announces-new-leadership-renewed-focus-on-innovation-community)
- [AMA with the New Casper Association CTO — Michael Steuer](https://www.casper.network/news/ama-with-the-new-casper-association-cto--michael-steuer)
- [AMA — Casper Association Board](https://www.casper.network/news/ama-casper-association-board)
- [Michael Steuer — SALT speaker profile](https://www.salt.org/speakers/michael-steuer)
- [425M CSPR Transfer & Casper 2.0 Release](https://www.casper.network/news/425m-cspr-transfer-and-casper-2-0-release)
- [Chainwire — Casper Association Secures 425M CSPR](https://chainwire.org/2024/11/26/casper-association-secures-425m-cspr-and-announces-feature-complete-casper-2-0-release/)
- [CryptoSlate — 425M CSPR / Casper 2.0](https://cryptoslate.com/press-releases/casper-association-secures-425m-cspr-and-announces-feature-complete-casper-2-0-release/)
- [Casper_Network X — 425M transfer](https://x.com/Casper_Network/status/1861413367748903371)
- [Update on Prove AI](https://www.casper.network/news/update-on-prove-ai)
- [Prove AI Launches on Hedera — GlobeNewswire](https://www.globenewswire.com/news-release/2024/10/22/2967268/0/en/Prove-AI-Launches-on-the-Hedera-Network-Bringing-New-Standard-in-AI-Governance.html)
- [Update on Circulating Supply](https://www.casper.network/news/update-on-circulating-supply)
- [Casper Association Staking Update](https://www.casper.network/news/casper-association-staking-update)
- [Update on Casper Protocol Development Grant](https://www.casper.network/news/update-on-casper-protocol-development-grant)
- [Casper Accelerate $25M Grant Program](https://www.casper.network/news/casper-association-launches-new-25m-casper-accelerate-grant-program)
- [Accelerate Grant Program (suspended)](https://www.casper.network/suspended/accelerate-grant-program)
- [PRNewswire — $25M Accelerate Grant](https://www.prnewswire.com/news-releases/casper-association-launches-new-25m-casper-accelerate-grant-program-301686243.html)
- [DEVxDAO Grants](https://www.devxdao.com/grants/)
- [The Casper Manifest](https://www.casper.network/news/manifest)
- [Chainwire — Casper Manifest](https://chainwire.org/2026/05/12/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/)
- [Benzinga — Casper Manifest](https://www.benzinga.com/pressreleases/26/05/52484974/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-ass)
- [Decrypt — Casper Manifest](https://decrypt.co/367550/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy)
- [Daily Hodl — Casper Manifest](https://dailyhodl.com/2026/05/12/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/)
- [ZyCrypto — Casper Manifest](https://zycrypto.com/casper-network-releases-the-casper-manifest-laying-out-its-path-to-regulated-rwas-and-the-machine-economy/)
- [CryptoPotato — Casper Manifest](https://cryptopotato.com/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/)
- [Blockchain Magazine — Casper Manifest](https://blockchainmagazine.net/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/)
- [mpost — Casper Manifest](https://mpost.io/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/)
- [Altcoin Buzz — Casper RWA/Machine Roadmap](https://www.altcoinbuzz.io/cryptocurrency-news/casper-just-dropped-a-huge-roadmap-for-rwas-and-the-machine-economy/)
- [Salt — Bermuda Digital Finance Forum 2026](https://www.salt.org/events/bermuda-digital-finance-forum-2026)
- [Chainwire — AI Toolkit / live x402](https://chainwire.org/2026/06/04/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments/)
- [Benzinga — AI Toolkit / live x402](https://www.benzinga.com/pressreleases/26/06/53002364/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-paym)
- [CoinCodex — Casper AI Toolkit](https://coincodex.com/article/85336/casper-launches-ai-toolkit-that-lets-autonomous-agents-pay-for-services-and-deploy-applications/)
- [crypto.news — AI Toolkit](https://crypto.news/casper-network-launches-ai-toolkit-with-autonomous-payments-and-app-building-tools/)
- [Casper AI page](https://www.casper.network/ai)
- [Casper RWA page](https://www.casper.network/rwa)
- [Casper Vision page](https://www.casper.network/vision)
- [Casper Roadmap](https://www.casper.network/testing/roadmap)
- [Casper 2.0 Live on Mainnet](https://www.casper.network/news/casper-2-0-live-on-mainnet)
- [Chainwire — Casper 2.0 Goes Live](https://chainwire.org/2025/05/06/casper-2-0-goes-live-on-mainnet-positioning-casper-network-for-the-real-world-asset-era/)
- [Casper 2.0 page](https://www.casper.network/casper-2-0)
- [Casper v2.0 Release Notes](https://www.casper.network/news/casper-v2-0-release-notes)
- [Zug Consensus (news)](https://www.casper.network/news/zug-consensus)
- [Zug Consensus (docs)](https://docs.casper.network/concepts/design/zug)
- [Enabling Real-World Impact with Instant Finality](https://www.casper.network/news/enabling-real-world-impact-with-instant-finality-deterministic-consensus)
- [Unboxing Casper 2.1](https://www.casper.network/unboxing-casper-2-1)
- [Casper 2.2.0 Goes Live on Mainnet](https://www.casper.network/news/casper-2-2-0-goes-live-on-mainnet)
- [Casper joins ERC-3643](https://www.casper.network/news/casper-network-joins-erc-3643)
- [CryptoPotato — ERC-3643 tokenization](https://cryptopotato.com/casper-network-advances-regulated-tokenization-with-erc-3643-standard/)
- [ERC-7943 Achieves Final Status — GlobeNewswire](https://www.globenewswire.com/news-release/2026/05/27/3301737/0/en/erc-7943-achieves-final-status-as-ethereum-s-standard-for-real-world-asset-tokenization.html)
- [Casper quantum-safe keys 2027 — Bitcoin.com](https://news.bitcoin.com/casper-network-plans-quantum-safe-keys-in-2027-to-protect-tokenized-assets/)
- [Stobox + Casper — $144B parking market](https://www.casper.network/news/stobox-supporting-caspers-goal-to-bring-the-144b-u-s-parking-market-onchain)
- [Stobox blog — Casper parking partnership](https://www.stobox.io/blog/casper-and-stobox-partner-to-bring-the-144b-u-s-parking-market-onchain)
- [Americorp — US Parking on-chain](https://www.casper.network/news/americorp-investments-us-parking-industry-on-chain-with-casper)
- [ACTUS Foundation x Casper Q&A](https://www.casper.network/news/actus-foundation-casper-association-q-a)
- [Greyscale AI on Casper](https://www.casper.network/news/greyscale-ai-relies-on-casper-blockchain-for-secure-ai-data-storage-retrieval-and-governance)
- [DoraHacks — Casper Agentic Buildathon](https://dorahacks.io/hackathon/casper-agentic-buildathon)
- [Casper Hackathon 2026 — Build, Vote, Shape](https://www.casper.network/news/casper-hackathon-2026-build-vote-shape-the-future-of-the-network)
- [Hackathon 2026 Announced — X Space Oct 30 2025](https://www.casper.network/news/casper-hackathon-2026-announced-live-casper-x-space-recap-october-30-2025)
- [X Space Recap — Feb 5 2026 (Parking MVP / Hackathon Winners)](https://www.casper.network/news/casper-x-space-recap-feb-5-2026-parking-mvp-goes-live-defi-expands-hackathon-winners-and-live-q-a)
- [X Space Recap — May 20 2026 (Manifest, RWAs, Buildathon)](https://www.casper.network/news/casper-x-space-recap-may-20-2026-casper-manifest-rwas-and-the-agentic-buildathon)
- [X Space Recap — April 28 2026 (Web3 Security w/ Steuer & Urrutia)](https://www.casper.network/news/april-28-2026-casper-x-space-recap-web3-security-with-michael-steuer-and-gabi-urrutia)
- [End-of-Year X Space Recap — 2025 in Review](https://www.casper.network/news/casper-end-of-year-x-space-recap-2025-in-review-new-dex-announced-live-and-the-path-forward)
- [Casper 2.0 Update — DeFi & the Road Ahead](https://www.casper.network/news/casper-2-0-update-defi-and-the-road-ahead)
- [BitGo Integrates CSPR](https://www.casper.network/news/bitgo-integrates-cspr)
- [BitGo Casper Docs](https://developers.bitgo.com/coins/casper)
- [Figment — Casper Staking](https://www.figment.io/staking/protocols/casper-network/)
- [Sarson Funds csprUSD on Testnet](https://www.casper.network/news/sarson-funds-csprusd-stablecoin-live-on-casper-network-testnet)
- [Casper x Allium — On-Chain Visibility](https://www.casper.network/news/casper-partners-with-allium-to-deliver-enhanced-on-chain-visibility)
- [WiseLending (Casper)](https://casper.wiselending.com/)
- [Halborn — Casper 2.0 Audit](https://www.halborn.com/audits/casper-association/casper-20-12a8fb)
- [SkyBridge / Al Maskari partner with Casper Labs — CoinDesk](https://www.coindesk.com/business/2023/03/02/skybridge-al-maskari-holding-partner-with-blockchain-firm-casper-labs)
- [CSPR.vote](https://cspr.vote/)
- [Casper Community](https://www.casper.network/community)
- [CSPR.fans (news)](https://www.casper.network/news/cspr-fans)
- [Casper Forum](https://forum.casper.network/)
- [Casper_Network on X](https://x.com/Casper_Network)
- [Michael Steuer on X (@mssteuer)](https://x.com/mssteuer)
- [CoinGecko — Casper Network](https://www.coingecko.com/en/coins/casper-network)
- [CoinMarketCap — Casper](https://coinmarketcap.com/currencies/casper/)
- [CoinMarketCap AI — Casper latest updates](https://coinmarketcap.com/cmc-ai/casper/latest-updates/)
- [Casper CSPR token page](https://www.casper.network/cspr)
- [Docs — Staking Economics](https://docs.casper.network/concepts/economics/staking)
- [Docs — Gas Concepts](https://docs.casper.network/concepts/economics/gas-concepts)
- [Casper Security Breach — Incident Contained](https://www.casper.network/news/casper-blockchain-security-update-incident-contained-and-recovery-efforts-underway)
- [CoinGape — Casper halts for security breach](https://coingape.com/crypto-hack-casper-network-halts-to-address-security-breach/)
- [BitcoinWorld — OKX delists perpetual futures](https://bitcoinworld.co.in/okx-delisting-perpetual-futures/)
- [Gate — How active is the CSPR ecosystem in 2025](https://web3.gate.com/en/crypto-wiki/article/how-active-is-the-cspr-casper-network-community-and-ecosystem-in-2025-20251224)
- [Casper Network — 100M Transactions / Enterprise Adoption](https://www.cryptonewsnavigator.com/academy/article/casper-network-100m-transactions-enterprise-adoption)
- [GitHub — casper-network](https://github.com/casper-network)
- [GitHub — casper-node](https://github.com/casper-network/casper-node)
- [GitHub — casper-ecosystem](https://github.com/casper-ecosystem)
- [Coinbase x402 — GitHub](https://github.com/coinbase/x402)
- [Coinbase Agentic Wallets](https://www.coinbase.com/developer-platform/discover/launches/agentic-wallets)
- [Istanbul Blockchain Week](https://istanbulblockchainweek.com/)
- [The Block — Casper 2.0 Goes Live (press release)](https://www.theblock.co/press-releases/353244/casper-2-0-goes-live-on-mainnet-positioning-casper-network-for-the-real-world-asset-era)
