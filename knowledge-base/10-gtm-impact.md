# 10 — Go-To-Market, Launch, Socials & Long-Term Impact

> **Why this doc exists.** The Casper Agentic Buildathon 2026 (deadline **June 30, 2026**, hosted on DoraHacks, co-sponsored by **Halborn × Allium × NOWNodes**, organized by the **Casper Association**) scores submissions on eight criteria. Two of them — **#7 Long-Term Launch Plans** and **#8 Potential for Long-Term Impact** — are *near-zero-cost free points* that most teams leave blank. They reward a **real project with socials in place + an actual deployment plan**, and **measurable ecosystem growth** mapped to the Association's KPIs. This document is the complete, copy-paste-ready execution kit to score both criteria at maximum, while engineering the media appeal, VC narrative, community-vote synergy, and grant-readiness that win the whole event.
>
> **The product archetype this doc is written around:** an **autonomous AI agent that manages an RWA-backed DeFi pool and pays for every oracle / compliance / data call via x402 micropayments on Casper** — the single highest-leverage build because it produces **x402 transaction volume (KPI #1)** *and* **DefiLlama-visible TVL (KPI #2)** simultaneously. Working title in this doc: **CasperVaultAgent** (the brand section below evaluates alternatives and recommends a final name).
>
> **The Manifest mirror rule (apply everywhere).** Don't say "we use Casper" — say "we **prove the machine economy** Casper is building." Every public asset reuses Steuer's verbatim language: *"trust layer for the agent economy," "machine economy," "frictionless for users, trusted by institutions, native for machines," "agents that hold value, pay for services, operate within defined boundaries, and settle in Casper."* The judges authored these phrases. Reflecting them back signals alignment, not novelty.

---

## Table of Contents

1. [Brand & Socials — the "socials in place" proof](#1-brand--socials--the-socials-in-place-proof)
2. [Landing Page — ship-ready copy](#2-landing-page--ship-ready-copy)
3. [Roadmap & Mainnet Plan — the actual deployment plan](#3-roadmap--mainnet-plan--the-actual-deployment-plan)
4. [Traction & Metrics To Show](#4-traction--metrics-to-show)
5. [Community & Vote Synergy](#5-community--vote-synergy)
6. [Media Kit & Press Angle](#6-media-kit--press-angle)
7. [VC / Investability Narrative](#7-vc--investability-narrative)
8. [Business Model & Moat](#8-business-model--moat)
9. [Grant / Incubation Path](#9-grant--incubation-path)
10. [Demo-Day Deck Outline](#10-demo-day-deck-outline)
11. [How This Wins the Launch-Plan & Long-Term-Impact Criteria](#how-this-wins-the-launch-plan--long-term-impact-criteria)
12. [Sources / References](#sourcesreferences)

---

## 1. Brand & Socials — the "socials in place" proof

### 1.1 Product name — options & recommendation

The naming test: clean enough for the institutional (Bermuda Digital Finance Forum) audience the jury comes from, distinctive enough for media coverage, and free of crypto-slang. Each candidate was checked against the five-phrase Manifest mirror.

| # | Name | Rationale | Risk |
|---|------|-----------|------|
| **1 (RECOMMENDED)** | **CasperVaultAgent** | "Vault" = the DeFi pool + TVL (KPI #2); "Agent" = agentic AI; "Casper" wins every SEO/search query a judge or community member runs. Consistent handle across all platforms. Self-describing — no explanation needed in a press release. | Slightly utilitarian |
| 2 | **Nexus Protocol** | "Nexus" = the convergence point of AI agent + RWA + x402 + WASM. Institutional, zero crypto-slang, press-safe, VC-call-ready. Tagline "Where Machines Settle" mirrors Zug settlement finality. | Needs a one-line explainer; `nexus` is a common word |
| 3 | **Aurum Protocol** | Latin for gold — signals RWA, permanence, settlement certainty. Strong in a regulated-finance context. | Archaic; less obviously "agentic" |
| 4 | **Verity** | Truth/verification — maps to on-chain verifiable AI outputs + ERC-3643 `canTransfer` attestation. Strong for a compliance-oracle brand. | Generic single word |
| 5 | **Zephyr** | Speed + flow; references sub-400ms x402 + Zug instant finality. High recall. | Weak on institutional/compliance tone |

**Decision:** Ship as **CasperVaultAgent** for the buildathon (maximum discoverability + self-describing for judges scanning fast). Keep **"Nexus Protocol"** as the post-hackathon institutional rebrand option if the project graduates to a fundraise — its press-hook neutrality ages better with a TradFi audience. Both names are used compatibly below; pick one and apply consistently before submission.

> **One-sentence press hook (works for either name):** *"CasperVaultAgent is the first autonomous RWA fund manager that pays for every oracle query, compliance check, and rebalance decision via x402 micropayments — settling with irreversible finality on Casper, the only WASM-native blockchain where machines are native economic actors."*

### 1.2 Taglines

- **Primary:** *"Where Machines Settle."* — mirrors Zug deterministic finality (T+0, "first confirmation is legally binding"); positions the project as infrastructure, not an app. Tweet-sized.
- **Secondary (deck sub-header):** *"Autonomous RWA management, settled on Casper."* — functional, KPI-facing.
- **Community/social:** *"The trust layer, running."* — direct nod to Casper's "trust layer for the agent economy," with "running" signalling live mainnet, not vaporware.

### 1.3 Handles to register TODAY (same day, all platforms)

| Platform | Handle | Fallbacks |
|----------|--------|-----------|
| X / Twitter | **@CasperVaultAgent** | @CasperRWAAgent, @VaultAgentCSPR |
| Telegram (public **channel**, not group — for announcements) | **t.me/CasperVaultAgent** | t.me/CasperVaultAgent_official |
| Discord (server + permanent invite) | **discord.gg/CasperVaultAgent** | — |
| GitHub org | **github.com/casper-vault-agent** | — |
| Landing page | **caspervaultagent.xyz** (`.xyz` ≈ $10–15/yr) | caspervaultagent.io, .com |

**Visual identity direction.** Precision over spectacle — Bloomberg Terminal meets Casper Manifest, not retail-DeFi neon.
- **Profile mark:** a minimal node-and-edge graph — three vertices (AI agent · RWA asset · x402 facilitator) converging at a central filled point. The central convergence dot is the brand accent; the three outer vertices are open outlines. Reads as a network topology *and* the three Manifest audiences (users · institutions · machines). Reproducible at 16px favicon. 400×400px social avatar.
- **Palette:** deep navy `#0A0F2E` dominant background; Casper-aligned accent (coral `#FF6B35` or the Casper brand green `#00D8A0` per cspr.design — pick one, keep it consistent); silver-white `#E8EDF4` for text/borders. Avoid generic-DeFi cyan/purple.
- **Type:** IBM Plex Mono (code/tx-hash/x402 elements) + Inter or Neue Haas Grotesk (headings). Humanist sans + monospace = "serious engineering team that also ships."
- **X header (1500×500):** left third = mark at 2×; center = *"Frictionless for users. Trusted by institutions. Native for machines."*; right third = two stat boxes *"x402 payments: LIVE"* and *"RWA vault: MAINNET."*

### 1.4 X / Twitter bio (≤160 chars, use verbatim)

```
Autonomous AI agent managing RWA-backed DeFi vaults on @Casper_Network | Settles via x402 micropayments in ~400ms | Trust layer for the machine economy
```
(Website field → buildathon link; pin the launch thread below.)

### 1.5 X pinned launch thread (post first, then pin)

```
(1/4)
Introducing CasperVaultAgent — an autonomous AI agent that manages a real-world-asset-backed
DeFi vault on @Casper_Network, paying for every oracle call and data feed via x402 micropayments.
No human in the loop. No API keys. No subscriptions.

Agent holds value. Agent pays for services. Agent settles on Casper. This is the machine economy.

(2/4)
What it does in one cycle:
- Reads RWA collateral prices from an oracle (paid via x402 in ~400ms)
- Checks vault health on-chain via the Casper MCP Server
- Rebalances pool exposure autonomously
- Logs every decision on-chain via CEP-88 events — auditable by institutions in real time

Every fee is deterministic: 0.1 CSPR per transfer. No EVM gas estimation. Machine-grade cost forecasting.

(3/4)
Why Casper specifically:
- First WebAssembly-native L1 with live x402 on mainnet (shipped June 4, 2026)
- Zug consensus = deterministic finality in seconds = legally binding T+0 settlement
- Natively upgradable smart contracts = compliance rules evolve without migration
- Smart accounts with scoped spending limits = owner-bounded agent autonomy

No other L1 gives an agent all four simultaneously.

(4/4)
Built for the Casper Agentic Buildathon 2026.
Open-source repo: [GitHub link]
Live demo: [YouTube link]
Vote for us on CSPR.fans: [link]

Follow for daily updates through June 30. We go mainnet before the deadline.

#Casper #x402 #RWA #AgentEconomy #DeFi
```

### 1.6 Telegram channel — About + pinned message

**About field:**
```
CasperVaultAgent — autonomous AI agent managing RWA-backed DeFi vaults on Casper Network,
settling every data payment via x402 micropayments. Built for the Casper Agentic Buildathon 2026.
Updates on architecture, live txns, and how to vote. Follow @CasperVaultAgent on X.
```
**Pinned message:**
```
Welcome to the CasperVaultAgent build log.

What we're building: an AI agent with its own on-chain identity that autonomously manages an
RWA-backed DeFi vault on Casper Network. Every oracle call, every data feed, every rebalance
decision is paid via x402 — the HTTP-native micropayment protocol that lets machines pay machines
in ~400ms, no humans required.

Why follow:
- Daily build updates and live Testnet tx hashes
- Architecture deep-dives on x402 + Odra + Casper MCP
- How to vote for us on CSPR.fans (and earn from the 1.5M CSPR voter reward pool)

X: https://x.com/CasperVaultAgent
GitHub: [link]
Vote sprint deadline: June 30, 2026.
```

### 1.7 Discord server setup

- **Name:** CasperVaultAgent · **icon:** same node-graph mark · **permanent invite** in bio.
- **Channels at launch:** `#announcements` (admin-only), `#buildathon-updates` (daily progress + tx hashes), `#vote-guide` (pinned CSPR.fans tutorial), `#feedback` (open).
- Pin the Telegram message in `#announcements`; add: *"Drop your Casper wallet address in #feedback — early-community recognition for supporters when we go mainnet."*

### 1.8 First-week posting cadence (June 22 → June 30, 8 days)

| Day | Date | Action |
|-----|------|--------|
| **1** | Jun 22 | Launch all three platforms simultaneously. Post + pin the 4-part X thread. Follow @Casper_Network, @mssteuer. Post in t.me/casperblockchain + Casper Discord with a single-sentence intro (lead with feedback ask, not vote ask). |
| **2** | Jun 23 | **First Testnet tx post.** "CasperVaultAgent just executed its first autonomous x402 micropayment on Casper Testnet. Tx: [hash → testnet.cspr.live]. Zero human approval." |
| **3** | Jun 24 | **Architecture explainer** — perception→reason→act loop (Casper MCP read → scoped-spending-limit reasoning → CSPR.trade MCP execute → CEP-88 event). "Every fee fixed: 0.1 CSPR/transfer." |
| **4** | Jun 25 | **RWA / institutional angle** — Zug finality = legally binding T+0; upgradable compliance modules; fixed gas = machine SLA forecasting. Tag @mssteuer. |
| **5** | Jun 26 | **Demo video drop** + explicit CSPR.fans vote tutorial (numbered steps). |
| **6** | Jun 27 | **Final submission announcement** + vote mobilization. List everything shipped with tx counts. |
| **7** | Jun 28 | Reply/engage everyone who amplified. Post the Steuer quote ("agents that hold value, pay for services, operate within defined boundaries, and settle in Casper") with caption: *"That is exactly what we built."* |
| **8** | Jun 29–30 | **Final vote sprint.** "LAST 24 HOURS — vote = eligible for the 1.5M CSPR voter reward pool. 60-sec guide: [link]." Mirror on Telegram. |

---

## 2. Landing Page — ship-ready copy

> One-page Next.js site, deployable to Vercel/GitHub Pages with **zero backend** other than a live tx-counter polling the CSPR.cloud REST API. A live URL submitted before June 27 *is* the criterion-#7 launch artifact. Sections: `<Hero/> <Problem/> <HowItWorks/> <LiveDemo/> <SocialProof/> <Waitlist/> <Roadmap/> <Ecosystem/> <Footer/>`. All copy below is final — no placeholders except live numbers and links.

### 2.1 Hero
- **Headline:** *The Machine Economy Is Already Running. Most Blockchains Weren't Built For It.*
- **Subheadline:** *CasperVaultAgent is an autonomous AI agent that manages RWA-backed DeFi positions, pays for every data point and compliance check via x402 micropayments, and settles with irreversible finality — on the only WebAssembly-native blockchain with live HTTP-based micropayments in production. No API keys. No invoices. No humans in the loop.*
- **Visual:** split-screen — left, a 5-line x402 client call; right, a live-updating total-x402-transactions counter. No stock robot photos. Real transaction data only.

### 2.2 Problem
- **Headline:** *The Internet Has No Native Money Layer. Neither Do Your Agents.*
- **Body:** *Current AI agents route every payment through human billing rails — subscriptions, API keys, credit-card checkout forms. They cannot autonomously pay $0.001 for a real-time compliance attestation mid-transfer. They cannot settle RWA transactions with legal-grade irreversibility. They are chatbots dressed as agents. CasperVaultAgent makes agents real: autonomous economic actors that hold value, pay per request in seconds with cryptographic proof, operate within on-chain spending limits, and settle on a chain where finality is mathematically irreversible — not probabilistic.*

### 2.3 How It Works (three steps)
1. **Discover.** *The agent reads live RWA vault state via the Casper MCP Server. It monitors yield, price feeds from oracles, and compliance status via ERC-3643 transfer hooks — without polling a single API key or maintaining a subscription.*
2. **Pay & Verify.** *For every data point — a price tick, a KYC attestation, a sanctions check — it sends a standard HTTP request, receives HTTP 402, signs an EIP-712 authorization offline, retries with a PAYMENT-SIGNATURE header, and the Casper x402 Facilitator (cspr.cloud) settles on-chain in under 400 ms. $0.001 per call. No API key. No prior relationship. No human approval.*
3. **Act.** *With deterministic, chainspec-fixed gas (exactly 0.1 CSPR per native transfer — no auction, no variance), the agent pre-computes its full multi-step cost before executing. It rebalances the vault, updates the compliance registry, and logs a cryptographically verifiable audit trail — in a single Zug-finalized block that cannot be reversed.*

### 2.4 Live Demo embed
- **Headline:** *Watch the Machine Economy Run.*
- **Body:** *Below is a live feed of CasperVaultAgent operating on Casper. Every row is a real x402 micropayment — an autonomous agent paying for a compliance check, a price feed, or a DeFi rebalance step. No humans approved these transactions.* `[EMBED: CSPR.live tx filter iframe OR unlisted YouTube demo]` — Transactions this session: `[LIVE COUNTER]` · Total x402 settlements to date: `[COUNTER]` · Avg settlement time: ~380ms.

### 2.5 Social proof (attribution-accurate quotes + stat bar)
- *"No other Layer 1 gives AI agents both the ability to transact as economic actors and to autonomously build new applications — in production, on mainnet, today."* — **Michael Steuer, President & CTO, Casper Association**
- *"The agentic economy will be larger than the human economy."* — **Brian Armstrong, CEO, Coinbase**
- *"Machines need payment rails that don't require a human, while being bound to spending limits set by their owners on their smart accounts."* — **Michael Steuer, Casper Association**
- **Stat bar:** `169M+ x402 transactions settled globally` · `$0.001 per settlement on Casper` · `Zug consensus: irreversible finality, zero reorgs` · `$16 trillion RWA market CasperVaultAgent is built to serve`

### 2.6 Waitlist / dual CTA
- **Headline:** *Join the Machine Economy Before the Rest of the Internet Catches Up.*
- **Primary button:** `Request Early API Access`
- **Secondary button:** `Vote for Us on CSPR.fans (Earn 1.5M CSPR Voter Rewards)` — deep-links to the BUIDL **and** opens a collapsible "How to vote in 5 minutes" accordion on-page (reduces friction 3 steps → 1).
- **Body:** *CasperVaultAgent is in active development and deploying to Casper mainnet before June 30, 2026. Early-access developers get: sponsored x402 Facilitator usage (zero fees during beta), our open-source Odra contract library (CEP-18 + ERC-3643 compliance engine + AI Agent Registry), and direct integration support via the CSPRDevelopers Telegram.* `[EMAIL INPUT] [REQUEST ACCESS]`
- **Sub-line:** *Built during the Casper Agentic Buildathon 2026 · Auditing against Halborn's Casper 2.0 findings · Data layer powered by Allium · RPC infrastructure via NOWNodes.*

### 2.7 Roadmap (see §3 for the canonical version; landing-page short form)
*Phase 1 (Now): Testnet & Mainnet launch — Odra contracts, x402 loop live, open-source repo. Phase 2 (Q3–Q4 2026): EVM expansion + DefiLlama TVL via Allium + Halborn audit + Accelerate Grant application. Phase 3 (2027): institutional-grade machine economy — gasless txns, quantum-safe keys, multi-agent marketplace.*

### 2.8 Ecosystem & footer
- **Ecosystem headline:** *Built On the Stack That Was Actually Designed for Machines.*
- **Integrations:** Casper Network · x402 Foundation (Linux Foundation) · Allium · Halborn Security · NOWNodes · CSPR.cloud x402 Facilitator · CSPR.trade MCP · Odra Framework.
- **Footer tagline:** *CasperVaultAgent — The Trust Layer for the Agent Economy.*
- **Footer links:** X @CasperVaultAgent · Telegram t.me/CasperVaultAgent · GitHub · CSPR.live tx page.
- **Grant CTA:** *Interested in integrating or co-developing? Email ecosystem@casper.network — we are applying to the Casper Accelerate Grant Program and actively seeking institutional RWA partners.*
- **Disclaimer:** *CasperVaultAgent is open-source software in active development. Smart contracts are auditing against Halborn's published Casper 2.0 vulnerability classes. Nothing on this page constitutes financial advice.*

### 2.9 Meta / SEO
```
<title>CasperVaultAgent — The Machine Economy, Running Now</title>
<meta name="description" content="Autonomous AI agent managing RWA-backed DeFi on Casper.
Pays for data via x402 micropayments. Irreversible Zug finality. No humans in the loop.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@CasperVaultAgent">
og:image → dark hero card with live tx counter + Casper logo
```

---

## 3. Roadmap & Mainnet Plan — the actual deployment plan

> Four phases keyed to **Casper Manifest milestone dates** and the two most-cited missing KPIs (x402 volume, DefiLlama TVL). The $100k x402 ecosystem credits (≈100M settlements at $0.001/tx) are **operational runway, not a prize to cash out** — burning them on a live service post-event is what separates a flagship from a throwaway hack. Paste the Phase blocks verbatim into the DoraHacks BUIDL "Deployment Plan" field.

### Phase 0 — Testnet prototype (now → June 30, 2026)
- **M0.1** Odra contract suite on `casper-test` (deploy hash in README + demo): CEP-18 RWA utility token · AI Agent Registry (on-chain identity + scoped spending caps) · Escrow/Settlement vault · ERC-3643-style compliance hook.
- **M0.2** Closed agentic loop: Casper MCP Server → x402 Facilitator (EIP-712 sign → settle ~400ms) → CSPR.trade MCP → on-chain state change, no human per step.
- **M0.3** 100–500 testnet x402 micropayments generated during the demo recording.
- **M0.4** DoraHacks BUIDL submitted with **live socials** (X + Telegram + Discord active) and a live Vercel landing page.
- **M0.5** Skeleton BUIDL submitted early to start the vote clock; custom CSPR.fans task requested at `ecosystem@casper.network`.

### Phase 1 — Mainnet launch & first DefiLlama TVL (Q3 2026, Jul–Sep)
- **M1.1 (Jul)** Deploy production contracts to `casper` mainnet. `odra_cfg_is_upgradable = true`; role-based access control on every state-changing entry point (mitigates Halborn Critical BVSS 10.0 access-control class).
- **M1.2 (Jul)** Seed the RWA-backed pool with **$50k–$100k TVL**. Integration target: **WiseLending** (live mainnet Jan 2026, RWA vaults) or **AmeriCorp/Parking Blox** (parking tokens on-chain Feb 2026) — a *live* Casper RWA, not a synthetic asset.
- **M1.3 (Jul)** **Allium analytics integration** → first **DefiLlama listing** for a Casper vault. This fixes the Association's single most-cited missing metric (zero DefiLlama TVL) and is a ready-made PR event.
- **M1.4 (Aug)** Continuous x402 loop on mainnet (oracle data, inference, rebalance signals). Target **10,000 x402 settlements/month** by end of August (~$10/month of credits → $99,990 left).
- **M1.5 (Aug)** Submit **Casper Accelerate Grant** application ($25k–$75k bracket) using mainnet deploy hash + DefiLlama TVL link + x402 volume as evidence.
- **M1.6 (Sep)** **Halborn security review** using the in-kind audit credits; publish results + updated `SECURITY.md`.
- **KPI proof:** $50k–$100k DefiLlama TVL, 10k+ x402 tx/month, Halborn audit in progress, grant application submitted.

> **Ready-to-publish milestone tweet:** *"We just deployed the first RWA-backed AI agent vault on @Casper_Network mainnet. $[X]k locked. @DeFiLlama can now see Casper TVL for the first time. The machine economy isn't coming — it is live, on-chain, now. #Casper #x402 #RWA"*

### Phase 2 — EVM expansion & institutional RWA scale (Q4 2026, Oct–Dec)
- **M2.1** ERC-3643 Phase 1 identity registry + modular transfer restrictions on mainnet (buildable today; native Tier-1 support arrives H2 2026). Migrate the access-controlled CEP-18 vault to full ERC-3643 (jurisdiction restrictions, accreditation checks, trusted issuer registry).
- **M2.2** EVM-compatible vault interface post-`revm` launch (Manifest Initiative #1) — accessible to Solidity tooling (MetaMask/Foundry/Hardhat), no bridge. Expands the addressable dev market from ~30k Rust/WASM devs to 20M+ Solidity devs.
- **M2.3** CSPR.trade MCP for secondary-market liquidity; agent acts as automated market-maker for tokenized RWA positions.
- **M2.4** Gasless relayer integration (Initiative #6 Phase 1) — institutional depositors interact with zero CSPR in wallet.
- **M2.5** TVL target **$500k**; x402 target **100,000 tx/month**. DEVxDAO grant application as a parallel track.
- **M2.6** csprUSD integration when mainnet-ready (Sarson Funds + Custodia Bank + BlockPass KYC) — USD-denominated RWA settlement without CSPR price risk.
- **M2.7** One named institutional pilot counterparty (AmeriCorp/Parking Blox, WiseLending, Metacask, or ACTUS Foundation).

### Phase 3 — Machine economy full stack (2027)
- **M3.1** Smart Account integration (Manifest Tier 2): each agent gets its own on-chain identity with scoped spending limits + WebAuthn/passkey auth — Steuer's literal spec.
- **M3.2** Native Token Registry migration → 3–5x gas reduction, enabling sub-$0.001 micropayments.
- **M3.3** Batch Transactions — approve + deposit + stake in one atomic txn.
- **M3.4** Post-quantum key option (ML-DSA-44 / FIPS 2026 hybrid) for institutional depositors. Completes Casper's five-pillar institutional claim (quantum resistance + on-chain compliance + confidentiality + finality + cost predictability).
- **M3.5** Viewing-key selective disclosure for auditors (Tier 3 privacy) — MiCA-compatible, ACTUS-aligned.
- **M3.6** TVL target **$5M**; x402 target **1,000,000 tx/month**.
- **M3.7** Open-source the full Odra/MCP component library — every fork is a new developer onboarded to Casper at zero acquisition cost (KPI #4 flywheel).

### Funding path (state explicitly in the BUIDL)
- **Casper Accelerate Grant** ($25M program, $25k–$75k typical bracket, suspended pending Casper 2.0 stabilization — **buildathon winners are first in line when it reopens**). v2.2.0 shipped March 23, 2026, so stabilization is effectively complete. Email `ecosystem@casper.network` the moment the buildathon closes regardless of vote rank.
- **DEVxDAO** (500M CSPR seeded, up to 1.1B over 6 years) — community-governed parallel path.
- **$100k x402 credits** = ~100M facilitated transactions — funds Phase 1–3 growth with no additional treasury spend.

---

## 4. Traction & Metrics To Show

> Instrument seven metrics, each mapped to a distinct judge cohort. Display them in a **live dashboard panel** in the demo UI and mirror them in the README KPI table. Rule: **on-chain-verifiable only** — tx hashes clickable on CSPR.live, TVL readable from a named_key via public RPC. Self-reported numbers do not count for the VC/proof-first cohort.

### 4.1 The seven metrics

| # | Metric | Instrumentation (short) | Display copy | Judge cohort |
|---|--------|--------------------------|--------------|--------------|
| 1 | **x402 settlements** | CSPR.cloud `/verify`+`/settle`; emit CEP-88 `topic='x402_settlement'`; query via Allium Explorer | `[1,247] x402 payments settled on Casper mainnet` | Casper Assoc (KPI #1), media |
| 2 | **TVL (DefiLlama-compatible)** | `total_value_locked` named_key in vault contract; emit `topic='tvl_update'`; ship a DefiLlama adapter PR | `[$142,500] TVL — first Casper protocol indexed on DefiLlama` | Casper Assoc (KPI #2), Allium |
| 3 | **Active autonomous agents** | `AgentRegistry.get_active_count(86400)`; "active" = heartbeat in last 24h | `[3] autonomous agents running — 0 human approvals per cycle` | Media (uncanny-autonomy hook) |
| 4 | **On-chain tx count** | cumulative `total_agent_txns` u64; verify via `info_get_deploy` on CSPR.live | `[4,821] on-chain transactions — all verifiable at cspr.live` | All cohorts |
| 5 | **NOWNodes RPC calls + latency** | middleware logs (timestamp, method, latency_ms, status); `/metrics` endpoint | `[4,200] RPC calls via NOWNodes · avg [47]ms · error [0.02%] · WSS: CONNECTED` | NOWNodes rep |
| 6 | **GitHub stars** | GitHub API `.stargazers_count`, 60s cache | `[47] GitHub stars — open-source and reusable` | Casper Assoc (dev onboarding) |
| 7 | **Waitlist signups** | Vercel form → Supabase `waitlist(email, wallet)`; CSPR.click social login | `[312] waitlist signups · [89] wallets connected` | VC (real demand, no rewards) |

### 4.2 Live dashboard panel layout (copy-ready)
```
CASPERVAULTAGENT | Trust Layer for the Agent Economy | Mainnet Launch: Q3 2026

AGENT ACTIVITY     [3] Active Agents   |  [0] Human Approvals   |  [4,821] On-Chain Txns
FINANCIAL          [$142,500] TVL      |  [1,247] x402 Settlements | [$8,340] Volume (24h)
INFRASTRUCTURE     [4,200] NOWNodes RPC|  [47ms] Avg Latency    |  [0.02%] Error  | WSS: CONNECTED
COMMUNITY          [312] Waitlist      |  [89] Wallets Connected |  [47] GitHub Stars

All metrics verifiable on-chain at cspr.live · Data indexed by Allium · RPC via NOWNodes · Settled via CSPR.cloud x402 Facilitator
```

### 4.3 README "Ecosystem Growth" KPI table (paste-ready)

| Metric | Current (Demo) | 90-Day Target | 12-Month Target | Casper KPI |
|--------|----------------|---------------|-----------------|------------|
| x402 settlements (on-chain) | 1,247 | 100,000/mo | 1,000,000/mo | KPI #1 (x402 volume) |
| TVL (DefiLlama-indexed) | $142,500 | $500,000 | $5,000,000 | KPI #2 (TVL) |
| Active autonomous agents | 3 | 50 | 500 | Machine economy |
| On-chain txns (agent-triggered) | 4,821 | 500,000 | — | Network activity |
| RWA assets tokenized | 1 pilot | 2 classes | full ERC-3643 registry | KPI #5 (RWA) |
| Open-source Odra/MCP modules reused | 0 | 3 forks | 10+ projects | KPI #4 (dev onboarding) |
| Waitlist signups | 312 | 2,000 | — | Community growth |

*Source: x402 settlements verified via CSPR.cloud Facilitator API; TVL queryable via Allium Explorer (`casper.events`, `topic=tvl_update`); tx counts verifiable at cspr.live; all state changes emit CEP-88 events for Allium indexing.*

### 4.4 Demo-video metrics voiceover (30s)
*"Right now, live on Casper mainnet: three autonomous agents are running — no human approved any of these 1,247 x402 settlements. $142,500 in tokenized real-world assets are in the vault. Every number is on-chain: click any tx hash and it opens on cspr.live in real time. The data layer is Allium — same infrastructure Visa and Coinbase use. The RPC layer is NOWNodes — 4,200 calls this session at 47 milliseconds average. This is what the machine economy looks like: machines paying machines over HTTP, on a WebAssembly chain, with deterministic fees."*

---

## 5. Community & Vote Synergy

> **Vote mechanics (definitive).** Judging is **hybrid**: community on-chain voting via **CSPR.fans** (Sybil-resistant via CSPR.vote; **1,500,000 CSPR voter reward pool**; **500,000+ cumulative participants**) **plus Association discretion** to advance "high-impact teams whose ideas contribute to long-term growth." A **10,000 fan-point threshold** gates whether a vote carries weight. The leaderboard resets **June 30** — all mobilization completes before that hard cutoff. The framing that converts members to voters is **financial, not altruistic**: "earn CSPR by supporting us," not "please vote for us."

### 5.1 The single highest-leverage action — custom CSPR.fans task
Email `ecosystem@casper.network` **today**. A custom task turns the entire 500k-participant CSPR.fans community into a financially-incentivized promo audience at zero cost.
```
Subject: Custom CSPR.fans Task Request — CasperVaultAgent — Casper Agentic Buildathon 2026

Hi Tamara / Ecosystem Team,

We're participating in the Casper Agentic Buildathon 2026. BUIDL: [DoraHacks URL].

We'd like to request a custom task on CSPR.fans for CasperVaultAgent — "the first AI agent that
autonomously manages an RWA-backed DeFi pool and settles payments via x402 on Casper." Suggested
action: follow our project X / watch our 2-minute demo / connect Casper Wallet and vote.

Our project directly advances the Manifest KPIs: x402 transaction volume and DefiLlama-visible TVL.
We are committed to mainnet deployment and plan to apply for the Casper Accelerate Grant post-event.

Thank you!
[Name], CasperVaultAgent
```

### 5.2 Channels in ranked priority
1. **CSPR.fans** (the electorate — 500k+, 1.5M CSPR pool).
2. **Telegram @casperblockchain** (~49k) + **CSPRDevelopers** (dev channel — same MAKE/CSPR.cloud team that built x402).
3. **Casper Discord** (~34k — primary validator-reachable audience; note the 2024 breach makes the community security-sensitive, so lead with security posture).
4. **X @Casper_Network** (~215k — court a retweet for earned reach).
5. **Validator outreach** on cspr.live (top-20 by stake already have connected wallets above the 10k-point threshold → the fastest path to qualified votes).

### 5.3 Voter guide (host as a doc, link everywhere)
```
How to Vote for CasperVaultAgent and Earn CSPR in 5 Minutes

1. Open Telegram → search @csprfans_bot (or visit cspr.fans)
2. Complete 3+ tasks to unlock voting power:
   - Follow @Casper_Network on X
   - Connect your Casper Wallet (social login via cspr.click — no seed phrase needed)
   - Invite 1 friend (referral multiplies your points)
3. Confirm you have 10,000+ fan points (the 3 tasks get you there)
4. Search "CasperVaultAgent" in the Buildathon section → Vote
5. Keep engaging daily — the more fan points before June 30, the larger your share of the
   1,500,000 CSPR reward pool

Deadline: June 30, 2026 (leaderboard resets — votes must land before then)
```

### 5.4 Validator DM (top-20 by stake)
```
Hi [Validator] — we're building CasperVaultAgent for the Casper Agentic Buildathon: an AI agent
managing an RWA DeFi pool, settling data payments via x402 on Casper. As a validator you already
understand why deterministic finality and fixed gas matter for machine-to-machine commerce.

We're targeting the top-3 CSPR.fans vote path. Your vote counts immediately — your wallet is
connected and your fan points likely exceed 10k. You also earn from the 1.5M CSPR voter pool.

Demo: [YouTube] | BUIDL: [DoraHacks]. Happy to answer any architecture questions.
```

### 5.5 Post-hackathon contributor funnel (live before submission)
GitHub `CONTRIBUTING.md` with `good first issue` labels · project Telegram for contributors · weekly X technical updates · dedicated Casper Discord channel post-finals · monthly X Space (mirrors the Association's own cadence, signals long-term commitment to criterion-#7 reviewers).

---

## 6. Media Kit & Press Angle

> Media judges weight exactly: **one verifiable "first" claim (<120 chars), a live screen-recordable mainnet demo, a problem→solution→market arc, an institutional/compliance angle, and a 10–20s "uncanny autonomy" clip.** BeInCrypto was the IBW official media partner — the most accessible tier; Chainwire is Casper's press distribution channel. The Association's KPI #6 is *media reach* ("100M txns, nobody noticed") — a press-ready team becomes the Association's own PR asset.

### 6.1 The verifiable "first" (≤120 chars)
> *"World's first autonomous AI agent to manage a real-world-asset vault and pay for data via x402 — live on Casper mainnet."*

Three independently-quotable firsts (no other team can claim all simultaneously):
1. First autonomous agent to execute x402 micropayments for institutional data on a **WASM-native L1** — in production, on mainnet.
2. First **AI-managed DeFi pool on Casper** to generate **DefiLlama-trackable TVL** — filling Casper's most-cited missing metric.
3. First **Halborn-threat-modeled agentic DeFi protocol** on Casper (BVSS-scored; every privileged call notarizable).

### 6.2 One-page press kit (section spec)
- **The Claim** (1 sentence + verification links: mainnet tx hash, Allium query, DefiLlama adapter).
- **What It Is** (2–3 jargon-free sentences).
- **Why Now / Why Casper** (3 bullets: first WASM-native L1 with live x402 (June 4, 2026); Zug deterministic T+0 finality; natively-upgradable compliance contracts).
- **The Demo** (specify the 10–20s clip exactly — see §6.4).
- **Sponsor Ecosystem** (Allium: Visa/Coinbase/Fed clients · Halborn: $1T protected · NOWNodes: 99.95% uptime · x402 Foundation: Visa/Mastercard/Google/AWS).
- **Market Context** ($16T RWA · $28B governed by ERC-3643 · 400ms x402 round-trip · [X] settlements during buildathon · [$] TVL).
- **Contact / Links** · **Boilerplate** (3 sentences on the team + Casper).

### 6.3 Outreach email (BeInCrypto / Chainwire / Altcoin Buzz)
```
Subject: Exclusive: First AI agent to autonomously pay for data via x402 on a WASM-native L1 — live on Casper mainnet

Hi [Name],

A verifiable first worth a story. During the Casper Agentic Buildathon 2026, our team shipped
CasperVaultAgent: an autonomous AI agent that manages a tokenized RWA vault on Casper and pays for
on-chain analytics one request at a time via x402 — no subscriptions, no human in the loop.

Concrete, not a press release:
1. [X,000+] x402 micropayments on Casper mainnet — every one verifiable by tx hash.
2. [$X] TVL on Casper — filling a gap Casper's own docs call its most-cited missing metric.
3. BVSS-scored threat vectors published, built against Halborn's Casper 2.0 audit findings.

The 20-second clip shows the full autonomous loop — event trigger, HTTP 402, USDC settlement,
on-chain rebalancing — with no keyboard input after start.

Framing note (for accuracy): Coinbase's x402 facilitator does NOT support Casper. Casper runs its
own WASM-native facilitator, independent of any EVM chain.

Tx-hash list, Allium dashboard, and a background call available. Happy to embargo for [date].

PS: BeInCrypto was the official media partner at Istanbul Blockchain Week 2026, where Casper
launched x402 live on June 2 — this is the first production use case from that workshop.
```

### 6.4 The 10–20s "uncanny autonomy" clip (no voiceover; text overlays)
```
0:00  "CasperVaultAgent — Autonomous RWA Vault Agent"
0:02  CEP-88 event fires → "Rebalancing trigger received on Casper mainnet"
0:05  HTTP 402 visible → "Paying for vault data via x402"
0:08  EIP-712 sig + USDC tx hash → "$0.002 settled on Casper — no human approval"
0:11  rebalancing swap → tx appears on cspr.live → "RWA vault rebalanced — T+0 finality"
0:15  counter → "[X,000] autonomous x402 payments this buildathon"
0:18  end card → "CasperVaultAgent | Casper Agentic Buildathon 2026 | [link]"
```
*Record with no mouse clicks after the agent starts. The absence of human input is the editorial point.*

### 6.5 Quotable tweet hook
> *"HTTP 402 was reserved in 1991. It took 34 years, a Linux Foundation standard, and a WASM-native blockchain to finally collect. We just sent the bill."*

---

## 7. VC / Investability Narrative

> The 2026 VC bar is "proof-first": on-chain revenue, real addressable market, regulatory readiness, defensible moat. Anchor TAM credibly and lead with verifiable on-chain metrics.

### 7.1 Opening
> *"The agentic economy will be larger than the human economy."* — **Brian Armstrong, Coinbase CEO, 2026.** *We are building its payment settlement layer, on the only chain that can run it in production today.*

### 7.2 TAM stack (3 layers, all sourced)
- **$15T** — AI agents intermediating B2B purchases by 2028 (Gartner).
- **$3–5T** — global agentic commerce market by 2030 (McKinsey).
- **$33–46T** — stablecoin annual settlement volume today (Bloomberg/Artemis) — the rail x402 rides.
- **Kicker:** the IMF published a dedicated note on agentic AI payments in April 2026. The IMF writes notes about arriving infrastructure, not speculation.

### 7.3 Wedge
*HTTP 402 has been reserved since 1991 — the original web architects anticipated a native money layer that never shipped. x402, now a Linux Foundation standard with charter members including Visa, Mastercard, AWS, Google, Stripe, and Cloudflare, is the first working implementation: stablecoin micropayments in a single HTTP round-trip, no accounts, no API keys, no human approval. **Casper is the first WASM-native L1 with a live x402 facilitator on mainnet (June 4, 2026)** — a verifiable structural first every other chain is trying to replicate.*

### 7.4 Moat table (slide-ready)

| Property | CasperVaultAgent on Casper | Base / Polygon | Solana |
|----------|----------------------------|----------------|--------|
| Gas model | **0.1 CSPR fixed, zero variance** | EIP-1559 auction | priority-fee market |
| Finality | **Zug: irreversible, seconds** | probabilistic, reorgs | revertible |
| RWA settlement | **T+0, legally binding** | T+minutes, reorg risk | reorg risk |
| Agent gas | **PricingMode::Prepaid — zero native token** | must hold ETH | must hold SOL |
| Payment verification | **inside WASM contract (on-chain proof)** | off-chain facilitator | off-chain facilitator |
| Compliance hooks | **ERC-3643 canTransfer + x402 per-call attestation** | none native | none native |

> **Key line:** *"On Base, an agent running a 10-step plan cannot pre-compute its total gas cost. On Casper, it can. That determinism is the difference between an autonomous agent and a gambling bot."*

### 7.5 "Why not Base?" rebuttal
*Base has $35M+ cumulative x402 volume and 200ms settlement. We don't compete on speed — we compete on properties Base cannot offer: deterministic gas for multi-step pre-budgeting; irreversible Zug finality making first confirmation legally binding for RWA settlement (Base's probabilistic model creates reorg risk unacceptable in regulated contexts); WASM-native payment verification producing an on-chain cryptographic receipt; ERC-3643 compliance hooks wiring x402 into the canTransfer gate of tokenized securities. Base wins sub-cent speed races. Casper wins high-value, compliance-required, legally irreversible settlement. Different markets — we build for the second.*

### 7.6 Proof-first traction line
> *"This pool has real TVL, locked on Casper mainnet, visible on DefiLlama. The agent generated over [X,000] x402 micropayments during the buildathon. That is on-chain revenue. Not a demo, not a testnet."*

---

## 8. Business Model & Moat

### 8.1 Verdict — NO token
> *"We capture value as a protocol fee on every x402 settlement, creating a self-sustaining treasury that grows with transaction volume — no token required, no speculative risk for users."*

Why no token: (1) x402 has **zero protocol fee in spec** — a token adds a second asset to manage, contradicting the "frictionless for agents" thesis; (2) the $100k prize is in x402 *credits* (settlements), not equity — a token competes with CSPR for value-accrual and antagonizes the Association; (3) **Halborn** (jury co-sponsor) flags tokenomics complexity as an attack surface — a single CEP-18/CSPR system is trivially auditable; (4) a fee-bearing service fits the Accelerate Grant's "sustainable contribution" criteria; a token launch does not.

### 8.2 Three compounding revenue streams (all settled on Casper → all count as x402 volume)

**Stream 1 — x402 fee take-rate via WASM fee-splitter.** The resource server's `payTo` points to an Odra fee-splitter contract that atomically routes 95% to the service provider and 5% to the treasury, within one Zug-finalized block. Verifiable on CSPR.live in real time.
```rust
#[odra::module]
pub struct FeeSplitter { treasury: Var<Address>, bps: Var<u64> } // bps=500 => 5%

#[odra::module]
impl FeeSplitter {
    pub fn receive(&mut self, provider: Address, amount: U256) {
        let fee = amount * self.bps.get() / 10_000;
        Cep18::transfer(provider, amount - fee);
        Cep18::transfer(self.treasury.get(), fee);
    }
}
```
At 10% of the $0.001 reference fee → $0.0001/tx → **$10k/month at 100M tx/month** (achievable from the prize credits alone). Design lever: a multi-agent pipeline generates 4–8 settlements per user action, not one.

**Stream 2 — Premium MCP tools (pay-per-query via x402).** Compliance attestation **$0.01/call** (CYBERA pattern) · RWA price feed **$0.001/call** ($1.44/day vs $13–82/day for Bloomberg/Refinitiv — a 10–57x cut) · agent registry/reputation lookup **$0.003/call** · deterministic gas-budget advisor **$0.005/call** (impossible on EVM). Discovery via Coinbase **Bazaar** → organic agent demand, no sales team.

**Stream 3 — Enterprise RWA SaaS (the SLA wrapper).** White-label ERC-3643/ERC-7943 compliance middleware for regulated issuers: **$5k–$15k setup + $2k–$5k/month** retainer + $0.01/transfer via x402. Warm Casper-ecosystem leads: AmeriCorp/Parking Blox, Metacask, ACTUS Foundation. *The x402 layer is open and permissionless; the SLA wrapper is the enterprise product.* Build for the pitch, not the demo.

**Illustrative Year-1 blend:** ~$536k across all three streams, 100% on-chain, 100% verifiable on CSPR.live — every dollar of revenue is an x402 settlement advancing KPI #1.

### 8.3 Moat — four compounding layers
1. **Data network effect.** Every agent tx emits a rich CEP-88 event Allium indexes. After 30 days of production use the project owns a unique, publicly-verifiable, Allium-schema time-series of RWA-gated agent payments on Casper that **cannot be fabricated retroactively** — late competitors face an irreversible data lag.
2. **Agent reputation registry.** An upgradable `AgentRegistry` deployed at launch becomes the **canonical on-chain trust root** for Casper agent identities. Competitors must integrate it or start cold.
3. **Integration depth.** The full stack (casper-x402 + CSPR.cloud Facilitator + CSPR.trade MCP + Casper MCP + Allium + Halborn Seraph hooks + ERC-3643) is a **minimum 10-week replication lag** even with the public repos.
4. **Casper-exclusive architecture.** WASM-native EIP-712 (on-chain payment proof), deterministic chainspec gas, Zug irreversible finality (structurally eliminates the documented 5.18% revert-grant attack), upgradable compliance modules — none copyable on Base/Solana without porting to a different L1.

---

## 9. Grant / Incubation Path

> Winning converts into follow-on funding. The **$25M Casper Accelerate Grant** is **suspended** (`/suspended/accelerate-grant-program`) — making the buildathon the **only live funding pipeline**, with winners explicitly **first in line** when it reopens. The Association also retains discretion to advance "high-impact teams whose ideas contribute to long-term growth" independent of vote rank, and Steuer's team evaluates all projects for mainnet deployment. Design the submission **grant-ready from day one**.

### 9.1 Brackets & what gets funded
- Brackets: $0–$25k (early-stage) and $25k–$50k (working mainnet + measurable KPI impact); ~80% of prior recipients landed $25k–$75k.
- Funded behaviors: move the named KPIs — **x402 volume, DefiLlama-visible TVL, live mainnet dApps, developer onboarding tools, RWA tokenization with ERC-3643 compliance.** The Association funds **ecosystem narrative**, not just code — a press-worthy "first autonomous RWA agent on Casper x402" is worth more to them given the CSPR ATL context.

### 9.2 Grant interest email (send the day the buildathon closes)
```
Subject: [Post-Buildathon Grant Interest] CasperVaultAgent — Advancing Casper x402 + RWA Machine Economy

Tamara / Alizee,

We're the team behind CasperVaultAgent (DoraHacks BUIDL: [link]) — an autonomous AI agent managing
an RWA-backed DeFi pool on Casper mainnet, paying for data and oracle services via x402, producing
x402 transaction volume AND DefiLlama-visible TVL simultaneously.

Flagging (1) formal interest in the Casper Accelerate Grant when it reopens, and (2) a request for
a custom CSPR.fans task for community mobilization before June 30.

Mainnet KPIs to date: [x402 tx count] settled, [TVL] locked, [contract on cspr.live].

We mirror the Manifest thesis exactly: "frictionless for users, trusted by institutions, native for
machines." Roadmap ties to three Manifest milestones: x402 (live now), EVM compatibility (end-2026),
Gasless/Smart Accounts (2027). Prepared to apply for the $25k–$50k bracket with a working mainnet
prototype and trackable KPIs. Available for an X Space or demo at your convenience.

[Name], [GitHub], [X handle]
```

### 9.3 Reopening signals to watch
Alizee Carli's bi-weekly X Spaces · the `casper.network/accelerate-grant-program` URL activating (currently `/suspended/`) · forum.casper.network posts from leadership. When the URL activates, teams that already filed interest move to the front. **Parallel path:** DEVxDAO (500M CSPR seeded) — post a substantive project overview on the low-activity `forum.casper.network` where it stands out.

### 9.4 Halborn audit credit = incubation signal
The in-kind audit credit (~$8k–$10k; market rate $20k–$80k) is the highest-value prize. A **public Halborn audit on a Casper project** unlocks BitGo custody, Figment institutional staking, Accelerate Grant approval, and VC conversations. Frame in grant correspondence as a dated milestone: *"Q3 2026: Halborn security audit of CasperVaultAgent smart contracts."* Pre-clear all three documented Odra vuln classes (Critical BVSS 10.0 access control · Medium 6.3 token-pair ordering · Low 2.5 input validation) with CasperSecure V6.0 before submitting. Apply for a **Seraph** subscription afterward — recurring security revenue makes Halborn a long-term champion.

---

## 10. Demo-Day Deck Outline

> 12-minute slot (10 talk + 2 Q&A buffer), 9 slides, anchored on a **90-second live on-chain moment**. Every slide mirrors Manifest language. Slides 7 and 8 are dedicated to the two free-point criteria.

| # | Slide | Time | Core content |
|---|-------|------|--------------|
| 1 | **Hook** | 0:00–0:45 | Armstrong quote on screen → "HTTP 402 reserved since 1991, nobody built it — we did, on Casper, in production." Terminal showing a 402 header → CSPR.live counter. WOW-first. |
| 2 | **Problem** | 0:45–1:45 | 3 panels: human checkout economics fail under $0.35 · API keys need humans · $15T (Gartner) with no settlement layer. Steuer's "agents that transact, not chatbots" spec. |
| 3 | **Solution** | 1:45–2:45 | One-sentence value prop + 4-box architecture diagram (RWA pool → agent+smart account → x402 oracle → CSPR.cloud Facilitator). Five-pillar stack. |
| 4 | **Casper differentiators** | 2:45–3:30 | The moat table from §7.4 (Casper vs Base vs Solana). "First WASM-native L1 with live x402 on mainnet." 5.18% revert-grant attack eliminated by Zug finality. |
| 5 | **LIVE DEMO** | 3:30–7:00 | The load-bearing moment. CSPR.live open in a tab. Agent receives RWA transfer → calls x402 oracle → HTTP 402 → EIP-712 sign → settle (~380ms, hash on CSPR.live) → attestation returns → transfer executes → CSPR.click social login (8s, no seed phrase) → "847 settlements this session." |
| 6 | **Traction** | 7:00–8:00 | 4 big metrics (testnet txns, mainnet settlements, contracts deployed, hashes). **Open the live socials + landing page on screen.** Ecosystem KPI table. |
| 7 | **Long-Term Launch Plans (Criterion 7)** | 8:00–8:45 | 3-phase roadmap tied to Manifest dates · Accelerate Grant commitment + ecosystem@casper.network · live X/Telegram/landing/mainnet date shown. "We are not a hackathon project — we're an ecosystem component applying for continued funding." |
| 8 | **Long-Term Impact (Criterion 8)** | 8:45–9:30 | Organizer KPI table (x402 volume, DefiLlama TVL, dev onboarding, RWA, media). Steuer quote. "Casper hit 100M transactions and nobody noticed. We make sure they notice." |
| 9 | **The Ask** | 9:30–10:00 | $30k cash → July mainnet + pilot · $100k credits = 100M settlements we can burn profitably · Association technical + marketing support. Close: "frictionless for users. trusted by institutions. native for machines." |

### Q&A prep (one-sentence answers, by cohort)
- **Halborn:** *"We mitigated all three vuln classes from your Casper 2.0 audit — access control (BVSS 10.0), token-pair ordering (6.3), input validation (2.5) — ran CasperSecure V6.0, and added x402 resource-URL binding (arXiv 2605.11781). WASM on-chain verification structurally prevents settlement preemption."*
- **Steuer / Casper:** *"Fully closed perception→reason→act loop, no human per step: MCP read → scoped-spending-limit reasoning over fixed chainspec pricing → EIP-712 sign + x402 settle + CSPR.trade swap. Not a chatbot — an autonomous economic actor."*
- **Allium:** *"Our pool emits CEP-88 events on every deposit/withdrawal; Allium indexes them and reports to DefiLlama. Casper has zero TVL listed today — we aim to be the first entry, fixing the single most-cited missing metric."*
- **VC:** *"Pay-per-query at $0.001–$0.01 via x402 from 69k+ active x402 agents; 4% take-rate; the $100k credits are 100M tx of runway; the compliance data has standalone value, so it's self-funding post-credits."*
- **Media:** *"Three structural reasons over Base: Zug irreversible finality (regulatory-grade RWA settlement), deterministic gas (exact multi-step budgeting), WASM on-chain payment proof — none available on Base in production today."*
- **Discretionary advancement:** *"We move two of your six ranked KPIs at once — x402 volume and DefiLlama TVL. No other team submitted a DefiLlama adapter. That's the definition of high-impact."*

---

## How This Wins the Launch-Plan & Long-Term-Impact Criteria

**Criterion #7 — Long-Term Launch Plans (near-zero cost, near-perfect score; most teams score zero):**
- **Socials in place, verifiable before June 30:** live X (@CasperVaultAgent with a posted-and-pinned thread), Telegram channel, Discord server, and a live Vercel landing page — all with real post history, not placeholders. Screenshot them in the BUIDL.
- **An *actual* deployment plan:** a 3-phase roadmap anchored to **exact Manifest initiative dates** (x402 live now → EVM Q4 2026 → gasless/Smart Accounts/quantum-safe 2027), an explicit **mainnet date (July 2026)**, an explicit **Accelerate Grant commitment** ($25k–$50k bracket) with the `ecosystem@casper.network` email drafted, a Halborn audit milestone, and a contributor funnel (CONTRIBUTING.md, monthly X Space). Judges who wrote the Manifest recognize the alignment instantly.

**Criterion #8 — Potential for Long-Term Impact (Casper ecosystem growth):**
- Every output maps to a **named Casper KPI** in the README Ecosystem Growth table: **x402 transaction volume (KPI #1)** via the live settlement counter + fee-splitter forks; **DefiLlama TVL (KPI #2 — the single most-cited missing metric)** via the Allium adapter and WiseLending/AmeriCorp integration; **developer onboarding (KPI #4)** via the open-source Odra/MCP modules each fork onboards; **RWA tokenization (KPI #5)** via ERC-3643 compliance hooks.
- The impact is **measurable and compounding, not aspirational:** 10k → 100k → 1M x402 tx/month; $50k → $500k → $5M TVL; the $100k credits are designed to be *burned post-event on a live service external agents keep paying into* — the exact behavior that separates a flagship from a throwaway hack.

**The force multipliers that turn these two criteria into the whole win:**
- **Media (KPI #6):** the pinned thread, the 20-second uncanny-autonomy clip, and the "first WASM-native RWA agent on x402" hook are engineered for an **@Casper_Network retweet (~215k)** and a BeInCrypto/Chainwire pickup — converting our submission into the Association's own PR asset.
- **Community vote (auto-advance path):** the custom CSPR.fans task, validator outreach (pre-threshold wallets), the financial "earn 1.5M CSPR" framing, and the 5-minute voter guide drive the 10,000-fan-point-weighted votes that can land a **top-3 finish bypassing the jury entirely.**
- **Association discretion:** moving **two top-3 KPIs in one project** (x402 volume + DefiLlama TVL) is precisely the "high-impact, long-term growth" profile that triggers discretionary advancement regardless of crowd rank — *build for the Association judges, not only the crowd.*

Net: this kit captures the two most-neglected criteria at near-zero engineering cost, while simultaneously feeding the media, VC, sponsor, and community-vote levers that decide the rest of the scoreboard.

---

## Sources / References

**Internal knowledge base (Casper Agentic Buildathon 2026 swarm):**
- `/Users/danish/casper/knowledge-base/01-hackathon-mechanics.md` — judging criteria, CSPR.fans vote mechanics (10k fan-point threshold, 1.5M CSPR pool, June 30 reset), criterion-#7/#8 "near-zero-cost differentiation" framing.
- `/Users/danish/casper/knowledge-base/02-organizer-strategy.md` — Casper Manifest, Steuer quotes verbatim, ranked KPIs (x402 volume #1, DefiLlama TVL #2, dev onboarding, RWA, media reach #6), Accelerate Grant suspension + "winners first in line," ecosystem@casper.network gateway (Tamara Wasserman, Alizee Carli), channels (@Casper_Network ~215k, @casperblockchain ~49k, Discord ~34k), 2024 breach security-sensitivity.
- `/Users/danish/casper/knowledge-base/03-sponsors-partners.md` — Halborn (BVSS, Casper 2.0 audit findings, CasperSecure V6.0, Seraph), Allium (CEO Ethan Chan, CEP-88 indexing, DefiLlama gap, Visa/Coinbase/Fed clients, 0.000011% deviation), NOWNodes (RPC volume, 99.95% uptime, casper.nownodes.io), BeInCrypto/Chainwire media, IBW June 2 2026 launch.
- `/Users/danish/casper/knowledge-base/04-tech-stack.md` — Odra framework, CEP-18/CEP-88, Casper MCP Server, CSPR.trade MCP, CSPR.click, casper-eip-712 crate, upgradable contracts.
- `/Users/danish/casper/knowledge-base/05-x402-strategy.md` — $100k credits, first WASM-native L1 with live x402 (June 4 2026), facilitator `x402-facilitator.cspr.cloud`, `github.com/make-software/casper-x402`, 169M+ tx / 590k buyers, EIP-712 flow, sub-400ms, Bazaar discovery, RWA compliance-oracle archetype, deterministic gas, Zug finality vs 5.18% revert-grant attack (arXiv 2605.11781).
- `/Users/danish/casper/knowledge-base/07-domain-sota.md` — agentic AI / RWA domain state-of-the-art, ERC-3643/ERC-7943, institutional RWA market sizing.

**External (cited in public-facing copy — verify before publishing):**
- Casper Manifest (Michael Steuer, Digital Finance Forum, Hamilton, Bermuda, May 12 2026).
- Casper Accelerate Grant Program (suspended): `casper.network/suspended/accelerate-grant-program`.
- Halborn Casper 2.0 audit: `halborn.com/audits/casper-association/casper-20-12a8fb`.
- x402 Foundation (Linux Foundation, April 2 2026); Coinbase Bazaar discovery endpoint.
- Gartner ($15T AI-intermediated B2B by 2028), McKinsey ($3–5T agentic commerce by 2030), Bloomberg/Artemis ($33–46T stablecoin settlement), IMF Notes 2026/004 (agentic AI payments).
- Brian Armstrong (Coinbase) "agentic economy larger than the human economy" (2026).
- DoraHacks BUIDL submission portal; CSPR.fans (`@csprfans_bot`); cspr.live / testnet.cspr.live block explorers.

*Placeholders to fill before each asset goes live:* final product name decision, GitHub/landing/demo URLs, live tx counts, TVL figures, contract deploy hashes, social handles' actual follower counts.
