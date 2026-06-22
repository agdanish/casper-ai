# 03 — Sponsors, Partners & Judges: Motivation & Alignment

> **Purpose:** Ground-truth map of *who funds the Casper Agentic Buildathon 2026, why, and what each will reward.* The buildathon ($150K prize pool + ~$20K in-kind, deadline July 1 2026, hosted on DoraHacks, launched at Istanbul Blockchain Week June 2 2026) is co-sponsored by **Halborn × Allium × NOWNodes**, organized by the **Casper Association**, with **Istanbul Blockchain Week** as event partner and **DoraHacks** as host platform. Every sponsor here is an *active, paid Casper ecosystem partner* — not an incidental logo. Win by serving their commercial interests.

---

## 1. The Money Map — Who Funds This & Why

Four tracks: **Agentic AI · DeFi & Payments · Cross-Chain · RWA Tokenization.** All four generate audit-ready codebases (Halborn pipeline), on-chain data surfaces (Allium showcase), and RPC traffic (NOWNodes funnel). The sponsorship is a coordinated business play, not philanthropy.

### Co-Sponsor: Halborn (Security)

| Dimension | Detail |
|---|---|
| **Who** | Premium blockchain security & audit firm. Founded 2019 by Rob Behnke (Exec Chairman) + Steve Walbroehl (CTO/CISO); CEO Jacques Boschung (ex-Kudelski Security). $90M Series A (Jul 2022, Summit Partners). 100+ credentialed practitioners. ISO 27001:2022 + SOC2 Type II. Claims $1T protected, 3,000+ assessments, 800+ clients. |
| **Business model** | Smart-contract audits ($20K–$80K/engagement), pen testing, red teaming, AI security assessments, CISO-as-a-Service, and recurring **Seraph** on-chain security notary (Security-as-a-Service pivot). |
| **Why they sponsor** | They are **Casper's auditor-of-record** (5+ public Casper audits). Every project that goes to mainnet is a prospective paid audit or Seraph subscriber. The buildathon is a live pipeline of 30–100+ future clients AND a showcase for their new 2025 AI-security service line (prompt injection, key mgmt, x402 threats, AP2 mandate fraud). |
| **What they want to see** | Security-first architecture: threat models, access control, input validation, BVSS-scored findings, x402 hardening, AI-agent key management, audit-ready code framed as "next step: Halborn audit." Quantum-readiness mentions earn bonus points. |

### Co-Sponsor: Allium (Data)

| Dimension | Detail |
|---|---|
| **Who** | NYC-based enterprise blockchain data infrastructure. Founded late 2021 by Ethan Chan (CEO, ex-Primer ML) + Cheng Han Lee (CTO, ex-Meta payments). $21.5M raised ($16.5M Series A Jul 2024, Theory Ventures + Kleiner Perkins + a16z + Amplify). 150+ chains, 10,000+ protocols, 4+ PB data. SOC 1 & 2 Type I & II. **0.000011% data deviation** (vs 7%+ community alternatives). |
| **Business model** | B2B SaaS: Allium Terminal, Developer APIs (50–100ms, 100K+ RPS), Datastreams (Kafka/Kinesis/PubSub, 1–3s latency), Explorer (SQL), Datashares (Snowflake/Databricks/BigQuery), Allium MCP + x402 machine-payment layer. Clients: Visa, Stripe, Coinbase, Phantom, MetaMask, Uniswap, Grayscale, BCG, Federal Reserve. |
| **Why they sponsor** | **Formal Casper data partner (announced Nov 24 2025).** Casper is a freshly-indexed L1 in their directory (Historical Data tier as of June 2026 — *not yet* real-time/enriched). They need showcase projects proving Casper ecosystem value to institutional clients and validating the partnership ROI. |
| **What they want to see** | Projects that consume Allium's Casper data via MCP/Developer API/Explorer; rich CEP-88 event emission; analytics dashboards (staking/DeFi/RWA vault); x402-paid data queries; RWA provenance trails; one of their 5 named agent workflows (Portfolio Analyst, Due Diligence Agent, Protocol Growth Analyst, DeFi Risk Analyst, Stablecoin Treasury Monitor). |

### Co-Sponsor: NOWNodes (Infrastructure)

| Dimension | Detail |
|---|---|
| **Who** | Blockchain-as-a-Service / RPC-as-a-Service. Founded 2019, part of NOW Group / ChangeNOW ecosystem. Operated by Tech Castle OÜ (Estonia) + Tech Crest Ltd (HK). ~10 employees, bootstrapped. 120+ chains, 99.95% uptime SLA, US cluster (Apr 2026) cutting NA latency to <25ms. Clients: Trust Wallet, Exodus, Tangem, Bitpanda, Crypto.com, The Block, Elliptic. |
| **Business model** | API-key-gated node access. Free Start (100k req/mo) → Pro €20 → Business €200 (30M req) → Enterprise €500 (100M req). Dedicated nodes (project-priced, setup fees removed Apr 2026). Also WSS, webhooks, Market Data API (9,000+ cryptos), Trace/Debug API. |
| **Why they sponsor** | Drive **RPC call volume** on their Casper node infra. Casper is explicitly supported (nownodes.io/nodes/casper-cspr) and NOWNodes is named in Casper's official "How to Choose a Casper RPC Provider" guide. Agentic apps generate **50–200 RPC calls per reasoning cycle** — high-value dedicated-node customers. Convert hackathon builders into subscribers. |
| **What they want to see** | All Casper RPC routed through their endpoints (call it out in README + demo); high logged RPC volume; WSS subscriptions; webhooks; multi-chain single-API-key usage; a "production scaling" slide (shared → dedicated node ladder); live metrics panel showing call counts/latency. |

### Organizer & Partners (non-prize stakeholders)

| Entity | Role | What they want |
|---|---|---|
| **Casper Association** | Organizer; effective jury principals (Michael Steuer President/CTO; Matt Schaffnit CEO; Pascal Schmid Board). | Production-ready apps validating the **Casper Manifest** (regulated RWA + machine economy), full use of the June 2026 AI Toolkit (x402, MCP, Odra), ecosystem-expanding utility. |
| **DoraHacks** | Host platform (724+ hackathons, 312K builders, $92M distributed; Google Cloud partner). | Complete BUIDL pages, active milestones, social verification; projects worthy of becoming DoraHacks marketing/case studies or DoraHacks Ventures targets. |
| **Istanbul Blockchain Week** | Event partner (EAK Digital; Hilton Bomonti, Jun 2–3 2026; Turkey = world's #4 crypto market, ~$200B on-chain). | Institutional / RWA / compliance / payments narratives; Turkey/MENA market angles; co-marketing-worthy builds (200+ media, 1,700+ KOLs). |

---

## 2. Halborn (Security) Alignment Playbook

**Core thesis:** Halborn judges pattern-match for the *same vulnerability classes they found in Casper's own code*, scored in *their own language (BVSS)*, hardened against *threats they've published research on (x402, AI agents, MCP)*.

### What Halborn already audited on Casper (cite these — it signals you did your homework)
- **Casper 2.0 protocol** (Dec 23 2024 – Mar 14 2025): 49–58 files, execution engine + storage. **4 CRITICAL** (BVSS 9.4–10.0), 14 total findings, all remediated. → [audit report](https://www.halborn.com/audits/casper-association/casper-20-12a8fb)
- **Casper Trade DEX** (Nov 6–14 2025): Uniswap-V2-style AMM in Rust/Odra 2.4.1. **1 critical** = missing access control on fee receiver enabling fee theft (BVSS 10.0). 9 findings, all fixed.
- **Odra Liquid Staking (sCSPR)** (Apr 21–28 2025): 10 findings (1 medium).
- **Casper–Allbridge bridge + ERC20** (Jun 17–Jul 17 2024): 9 findings (cross-chain track relevance).
- **Casper Wallet** (Feb 20 2023).

### The BVSS lever (speak their dialect)
Halborn invented the **Blockchain Vulnerability Scoring System** (12-dimension, blockchain-specific extension of CVSS; calculator at halborn.com/bvss, repo github.com/hknio/bvss). Hard rules:
- Any **token/crypto-theft** path **must score >8.0**.
- **Fund-locking** vulnerabilities baseline at **6.0**.
- CIA value params can elevate any finding to Critical.
- **Action:** publish BVSS vectors for each finding in your submission, not generic CVSS.

### Casper-specific critical patterns to guard (from CasperSecure V6.0 / audit findings)
- **CSPR-022 (CRITICAL):** unprotected `init` callable multiple times → guard with a one-time flag.
- **CSPR-027 (CRITICAL):** missing caller validation → validate caller identity on every privileged entry point.
- **CSPR-023 (CRITICAL):** purse in dictionary → ForgedReference error.
- **CSPR-021 (HIGH):** URef access rights bypass — motivated by the **July 2024 $6.7M URef breach**.
- Protocol constraints that become bugs: call-stack depth limit of 10 contracts; 128-byte dictionary key limits.

### x402 hardening (no major firm has audited x402 — be first)
Five documented attack classes (arxiv 2605.11781) + four prescribed mitigations (HardenedX402Client, arxiv 2604.11430):
1. **Settlement-path inconsistency / reorg** → require k-confirmation finality before granting service.
2. **Replay / idempotency** (one payment → many HTTP grants) → atomically mark `pay_id` consumed before releasing resource; HMAC-SHA256 fingerprinting + TTL dedup (Redis-backed) = **ReplayGuard**.
3. **HTTP/proxy confusion / cache leakage** → `Cache-Control: no-store/private` on all paid endpoints.
4. **Server-selection Sybil** → validate facilitator identity in on-chain settlement.
5. **PII leakage in plaintext metadata** (resource_url/description/reason) → **PIIFilter** (Microsoft Presidio NLP, micro-F1 0.894, min_score 0.4) scrubbing before transmission.
Plus **PolicyEngine** (per-call/daily/per-host caps) and HMAC-chained tamper-evident **AuditLog**.

### AI-agent key management (Halborn's de facto checklist)
HD wallet derivation · HSM/TEE-backed signing (never raw keys in env vars) · MPC threshold signatures / multi-sig for high-value ops · per-period spending limits *in code* · automated key rotation + revocation propagation · orphaned-wallet cleanup for decommissioned agents · HMAC-chained payment logs.

### MCP threat surface (SAFE-MCP framework, 14 MITRE ATT&CK categories)
Map your MCP tools against the 9 initial-access (tool poisoning, server impersonation, OAuth phishing), 10 execution (prompt/command injection, fake tool invocation), 8 persistence techniques. Prompt injection is the **#1 agentic threat of 2026** (340% YoY rise; indirect injection now >55% of cases).

### Halborn three-control framework (structure your security section this way)
1. **Governance controls** — who authorizes agent actions; on-chain multi-sig.
2. **Prevention controls** — input validation, PII scrubbing, access control, spending limits.
3. **Resilience controls** — audit logs, key revocation, incident runbook.

> **Seraph hook:** design critical functions (fund transfers, fee distribution, liquidity ops) to be notarizable by a 3rd-party security oracle — ~5 lines of code per protected function enforcing multi-party authorization before execution. Even if not deployed, showing the hook points signals recurring-revenue production intent.

**Quick wins:** run CasperSecure V6.0 (30 detectors derived from Halborn's own Casper 2.0 findings) and include before/after output · CI/CD security gates (`cargo audit`, `clippy`, CasperSecure badge) · cite the Casper 2.0 audit URL · frame project as "audit-ready, next step Halborn review."

---

## 3. Allium (Data) Alignment Playbook

**Core thesis:** Allium just signed Casper (Nov 2025) and only has **Historical Data** coverage so far — there is a *visible gap* you can fill. Make your project a live reference demo their BD team can show Visa/Coinbase/a16z. Mission = *"the system of record for onchain finance."*

### Emit rich CEP-88 events for every state change
Allium indexes Casper via its event stream. Casper's native standard is **CEP-88** (Casper 2.0): one-way contract→event-stream messages with emitting-contract identity, topic, index, payload, on-chain proofs. (Older CES by MAKE/Odra also supported.)
- Every contract action (deposit, withdrawal, swap, RWA mint, transfer, liquidation, staking delegation) must emit a **structured, typed** CEP-88 event — not a success/fail flag.
- Include: entity identity, topic, timestamp, amount, asset type, counterparty address.
- **Richer events = richer indexed data = direct demonstration of data value.**

### Build the dashboard Allium promised
The partnership explicitly promised public dashboards for **staking performance, DeFi liquidity, RWA vault performance**. Build it: query Allium Explorer's Casper tables; visualize TVL, active addresses, DEX volume, staking yield, RWA vault NAV in real time.

### Fill the DeFiLlama TVL gap
Casper TVL was **not calculable on DeFiLlama** as of late 2025 (Allium integration targeted Q1 2026). Ship either (a) the TVL adapter connecting Casper DeFi protocols to Allium's chain-metrics schema, or (b) a DeFi protocol proving end-to-end TVL tracking through Allium. *Solving a documented gap beats a demo.*

### Allium MCP + Casper x402 — close the loop
Allium MCP lets agents query 150+ chains via natural language (Claude, Cursor, VS Code, 10+ frameworks). **Allium for Agents** + x402 lets agents pay per request in USDC without API keys. Casper's x402 Facilitator is live on mainnet. Build: agent receives NL query → pays Allium per request via Casper x402/USDC → executes via Allium MCP → returns verified answer. **This single demo closes both sponsors' stacks.**

### Target one of Allium's 5 named agent workflows
Portfolio Analyst (wallet PnL) · Onchain Due Diligence Agent · Protocol Growth Analyst (retention/metrics) · DeFi Risk Analyst (lending/staking exposure) · Stablecoin Treasury Monitor (flows). Build one for Casper.

### Use their differentiators as credibility signals
- **Adjusted Volume Methodology** (5-layer wash-trade/spam filter; removes noise that inflates raw volume 5x+) — emit metadata enabling these filters; add an "organic volume" / "data quality score" metric.
- **Wallet 360 / Identity** (300M+ labeled wallets) — enrich UX ("this deposit came from a Coinbase-labeled wallet").
- **Datashares** — demo Casper event data landing in Snowflake/BigQuery in Allium-compatible schema (institutional RWA audit trails).
- Cite the **0.000011% deviation** stat and reference Allium Explorer queries by URL in your pitch; Big Four use Allium for digital-asset audits — position as audit-ready.

**Strategic quotes to mirror:** Ethan Chan (CEO): *"Casper is building for real-world use cases — RWAs, institutional DeFi, applications that need to work at scale."* Matt Schaffnit (Casper CEO): *"Transparency is a core pillar of enterprise adoption…open, verifiable, and actionable."*

---

## 4. NOWNodes (Infrastructure) Alignment Playbook

**Core thesis:** NOWNodes wins when their infra *visibly holds under load*. CBDO Mohammad Zahwy: *"the difference between works in a demo and holds under stress."* Agentic AI is their highest-RPC-volume use case (their own blog cites **3–7 RPC calls per reasoning step**; cross-chain treasury agents run 20–50 steps/execution = up to 50–200 calls/cycle).

### Direct, low-cost wins
- **Route ALL Casper RPC through NOWNodes** (`casper.nownodes.io` / Casper Ark API): `chain_get_block`, `info_get_peers`, `account_put_deploy`, balances, tx submission. Name it explicitly in README + demo. Free tier (100k req/mo) covers all hackathon usage.
- **Instrument and display RPC volume**: "4,200 RPC calls processed this session via NOWNodes." Proves scale for their enterprise sales story.
- **Live metrics panel** in the demo UI: session uptime, avg latency (target <80ms / <25ms US cluster), WSS connection state, total request count, error rate.

### Use multiple product layers (depth of integration)
- **WebSockets (WSS, 30+ chains):** real-time agent triggers (block notifications, address activity) instead of polling.
- **Webhooks:** fire agent actions on balance changes (retries until HTTP 200).
- **Casper native SSE bridge:** Casper Sidecar emits SSE at `:19999/events/` and `/events/sidecar/` (replay via `?start_from=ID`, consumable via casper-js-sdk EventStream / pycspr). Pipe SSE → agent decision loop → NOWNodes RPC verification before acting. Showcases both Casper streaming + NOWNodes RPC in tandem.
- **Trace/Debug API** (dedicated nodes only): if touching an EVM chain, call `debug_traceTransaction` for an on-chain explainability feature.
- **Multi-chain single API key:** query Casper + ≥1 EVM chain (ETH/BNB) with the *same* key — validates their core "one key, 120+ chains" claim (cross-chain arbitrage/bridge-monitor/portfolio agent).

### Production-ladder narrative
Include a "Production Scaling" slide: shared node (dev) → dedicated node (€800–1,000+/mo) as traffic grows. Quantify self-hosting cost avoided (hardware + DevOps + monitoring). Reference the **April 2026 US server cluster** (<25ms) for latency-sensitive features. Frame as a `for-foundations` partnership candidate. This is the direct customer-acquisition story their sponsor rep can champion.

---

## 5. DoraHacks Platform Tactics

The BUIDL page is read by **human judges AND the BUIDL AI Reviewer** (scores 10+ criteria; threshold ~60 auto-approves; FAH mode runs AI judging on submission close). As of research date: **52 BUIDLs, 315 hackers** submitted.

### BUIDL page = optimize for AI + human readers
- **100% completeness:** fill *every* optional field, not just mandatory. Missing fields = "unserious team" to AI + judges.
- **Structure with 3W1H headers:** `Problem (What/Why/Who)` · `Solution (How)` · `Technical Architecture` · `Casper Integration` · `Halborn Security Integration` · `Allium Data Integration` · `NOWNodes Integration` · `Demo / Live Link`. AI reads text directly — structured prose beats marketing walls.
- **Dedicated named section per sponsor** with screenshots + code snippets + docs. Sponsors judge their own tracks — don't make them hunt for evidence.
- **Mandatory fields (missing = disqualification):** public GitHub/GitLab repo, demo video (~90s: 60s pitch + 30s walkthrough), live demo URL, social URL, team profiles. Verify all links work without login *before* submitting.
- **Tag correctly:** Agentic AI, x402, MCP, Odra, DeFi, RWA, Cross-Chain — drives gallery discoverability + AI track-fit scoring.

### Engagement levers
- **Submit early** → top of chronological gallery + time to accumulate votes/milestones.
- **Post 2–3 Milestone updates** during the event → re-triggers AI screening, signals active development, keeps you in the community feed. *Winners update; losers submit once and go silent.*
- **Connect GitHub + Twitter/X** to your hacker profile → trust score for AI reviewer + community.

### Community voting (separate ladder to finals)
Casper uses **CSPR.fans** (Telegram mini-app): users earn fan points via social tasks (follow Casper X, watch YouTube, connect Casper Wallet, invite friends) → convert to **on-chain votes** (Sybil-resistant via DoraID + CSPR.vote). **Top 5 community-voted projects advance to finals regardless of prototype completeness.** Quadratic mechanics: unique-voter count > total votes (10 votes from 10 voters beats 10 from 1). Mobilize your network (tasks take ~5 min).

### Past Casper Hackathon 2026 winner patterns (Jan 2026, $25K, 117 qualified, 45 finalists)
**CasPay** (1st, recurring/subscription payments) · **Shroud Protocol** (2nd, ZK privacy mixer) · **CasperLink** (3rd, intent-based cross-chain NL swaps, *solo dev*) · **BridgeX** (Interoperability, EVM→Casper bridge). Common thread: **working testnet prototype + deep Casper-tool integration (Odra, CSPR.trade, CSPR.click) + concrete infra-gap-filling + real-world utility.** Avoid "revolutionary" claims; "detects X, verifies Y, reports Z in real-time" beats "paradigm-shifting." Request post-hackathon support explicitly (winners got Casper Association technical/marketing support + grants).

> **Bonus:** DoraHacks curates success stories (AWS, Taiko) into blog/marketing; its Google Cloud partnership ($350K credits) rewards cloud-native AI-first builds; DoraHacks Ventures is an active investor arm — a standout BUIDL doubles as an investor pitch.

---

## 6. Istanbul Blockchain Week & the x402 / Coinbase Angle

### IBW as event partner
IBW 2026 (5th edition, Jun 2–3, Hilton Bomonti; EAK Digital / Erhan Korhaliller) was the **public launch venue** — Casper ran the June 2 hands-on workshop where devs built their first x402 agents live on mainnet, simultaneously announcing the buildathon and AI Toolkit. Turkey context: **~$200B annual on-chain volume (4x UAE), ~30% population in crypto, world's #4 market.** IBW 2026 added the **Istanbul Institutional Markets Summit (IISM)** (closed-door, custody/compliance/tokenization/settlement) — same day as the Casper workshop.
- **Alignment moves:** continue the IBW narrative (live mainnet, real tx, workshop lineage); bridge agentic AI ↔ institutional use cases (compliance/custody/RWA) to hit both IISM and DeFAI Con themes; lean on Turkey/MENA payment-rail angles; extend the **Prove AI** lineage (Casper × IBM, showcased IBW 2024) for AI governance/provenance builds.

### x402 / Coinbase — get the relationship RIGHT
- x402 was created by **Coinbase Developer Platform** (whitepaper May 6 2025, reviving HTTP 402), now governed by the neutral **x402 Foundation** (co-founded with Cloudflare, Sep 2025; TSC governance). Premier members: Coinbase, Cloudflare, Google, Visa, Mastercard, Amex, AWS, Circle, Shopify, Stripe, Solana, Adyen.
- **Coinbase is NOT a stakeholder in Casper's buildathon or x402 deployment.** Casper runs its **own independent Facilitator** (CSPR.cloud x402 Facilitator API). Coinbase's hosted facilitator supports Base/Solana/Polygon/Arbitrum/Stellar — **NOT Casper**.
- **Do:** use CSPR.cloud's x402 Facilitator (not Coinbase CDP); use Casper's `casper-eip-712` crate for payment authorization; pay Allium for data via x402 (sponsor synergy); leverage the buildathon's **sponsored free x402 Facilitator usage** for live mainnet tx in your demo.
- **Don't:** claim "built on Coinbase infrastructure" or conflate Casper x402 with Base — it signals poor technical due diligence to judges.
- **Frame:** validate Casper's *"first WebAssembly-native L1 with live x402 micropayments in production"* claim — the **first shipped item from the Casper Manifest**. Position as contributing to an open standard (aligns with Casper's open-infra ethos).

---

## 7. The Jury Decoded — What Each Cohort Weights

> No individual judges named publicly as of June 22 2026. Cohort inferred from governance docs + sponsor roles. Casper Association retains **discretionary advancement** beyond community votes (same model as Jan 2026).

| Cohort | Principals / Reps | Weights most | Tactical move |
|---|---|---|---|
| **Casper leadership** | Michael Steuer (Pres/CTO, "blockchain should be invisible," production-ready, Manifest author); Matt Schaffnit (CEO, ex-Deloitte auditor, finance/compliance, exchange-listing focus); Pascal Schmid (Board). | Strategic ecosystem fit (RWA + machine economy), production-readiness, full AI Toolkit usage, long-term network growth. | Ship a deployable product (not PoC); use x402 + MCP + Odra natively; mirror Manifest language ("machines pay each other over HTTP in stablecoins without subscriptions, invoices, or human intermediaries"); align with **ERC-3643** compliant security tokens. |
| **Halborn rep** | Security firm; BVSS methodology (exploitability + impact + reversibility + scope). | Smart-contract security, absence of criticals, code audit quality, AI-security awareness. | Threat model + BVSS-scored findings + reentrancy/arithmetic safety + upgrade governance + static analysis. |
| **Allium rep** | Ethan Chan (CEO). | On-chain data transparency, measurable DeFi/RWA metrics, integration readiness. | Live Allium-powered dashboard surfacing Casper metrics — gives BD a clip for enterprise clients. |
| **NOWNodes rep** | Mohammad Zahwy (CBDO). | Developer infra adoption, reliable RPC under load. | Explicit NOWNodes RPC usage + live reliability metrics + scaling narrative. |
| **Web3 VCs** | Investor judges (per buildathon framing). | "Proof-first era": on-chain revenue, real user retention, regulatory readiness, defensible moat, sane token design. | Live mainnet tx (verifiable); anchor to $16–30T RWA TAM; "real demand without rewards" test; KYA/compliance signals; moat as time-to-replicate (18–36 mo); milestone-linked use-of-funds + exit clarity. |
| **Media** | BeInCrypto (IBW official media partner), Crypto Daily, Chainwire, Altcoin Buzz; CoinDesk/Decrypt/The Block harder. | One verifiable "first" claim (<120 chars), live screen-recordable mainnet demo, problem-solution-market arc, institutional/compliance angle. | Engineer a 10–20s "uncanny autonomy" clip (agent pays/deploys with no human in loop); quantify in sponsor metrics; pitch BeInCrypto with compliance lead. |
| **IBW / ecosystem leaders** | EAK Digital + 200+ media, 1,700+ KOLs, 5,000+ projects. | Market potential, institutional readiness, regulated-RWA & machine-economy narrative, Turkey/MENA angle. | Cross-border payments, RWA in emerging markets (Turkey CMB active), institutional adoption story. |

**VC reality check (2026):** total crypto VC $18.9B/2025 but deal count collapsed ~60% to ~1,200 (bigger checks, fewer winners). Narrative value fell 80%→20%. Infra + RWA captured ~70% of capital. Rejected: "AI-washing," API wrappers, fake/farmed traction, high-FDV low-float tokens, vague use-of-funds.

---

## 8. The ~$20K In-Kind Prize Strategy

Stated combined in-kind value **$20,000**, not publicly split. Estimates from commercial pricing + the Jan 2026 precedent (NodeOps gave $5K credits, ChainGPT gave $10K API grants):

| Sponsor | Likely in-kind award | Est. value | How to qualify |
|---|---|---|---|
| **Halborn** | Smart-contract **audit credit/voucher** (market rate $20K–$80K/engagement). | ~$8K–$10K (lightweight single-contract review). **Most valuable post-hackathon asset** for fundraising. | Deploy real auditable contracts; document codebase (public GitHub, structured README); production intent; frame "next step: Halborn audit." |
| **Allium** | **Enhanced API credits** above free tier (free = 100 Explorer Units + 20,000 Developer Units, non-expiring; **work email required, no Gmail**). | ~$3K–$7K. | Integrate Developer API / Explorer to pull Casper data; build analytics surfacing the partnership's value. |
| **NOWNodes** | Extended **RPC/node plan** (Business €200/mo → Enterprise €500/mo; 12-mo Business ≈ $2,600, Enterprise ≈ $6,500). | ~$3K–$7K in subscription credits. | Use Casper RPC endpoint for all chain interactions; name it in README/demo. |

**Strategy:** A single project that uses **NOWNodes for RPC + Allium for data analytics + Halborn-audit-ready contracts** hits all three checkboxes simultaneously — the highest-leverage path to the full in-kind pool. Frame the pitch dual: *"this project is audit-ready"* (Halborn) + *"this project needs Allium data at scale to work"* (Allium).

---

## 9. Sponsor-Delight Plan — Which 1–2 to Deliberately Win

**Don't split effort three ways.** NOWNodes has **no documented sponsor-specific prize bounty or special judging criteria** and its interest is generic infrastructure — use it as plumbing (free tier, named in README) but don't optimize for it. Concentrate on the two sponsors with the highest motivation to *actively champion* you:

### Priority #1 — HALBORN (security)
Casper's own auditor, explicitly named as "strengthening the event's focus on smart contract security," pivoting to AI-security advisory. A security-instrumented project makes Halborn's judges look good for sponsoring it AND is a prospective audit client. Their in-kind = a free audit (max post-hackathon value).

### Priority #2 — ALLIUM (data)
Fresh Casper partner (Nov 2025) with only Historical-Data coverage — hungry for showcase projects to prove ROI to Visa/Coinbase/a16z. A live Allium-powered Casper demo becomes their marketing asset → judges predisposed to recognize you. Generates a quotable "first app to consume Allium Casper data feeds in production."

### Optimal project archetype (delights both + Casper + community)
An **autonomous DeFi-RWA rebalancing agent on Casper** that:
1. Receives x402-gated data queries and **pays Allium for Casper DeFi/price feeds** via micropayments.
2. Makes rebalancing decisions autonomously via **MCP + Odra-deployed contracts** (moves liquidity between RWA vault and lending pool).
3. Wraps all high-value contract calls in **Seraph-style notary authorization** (Halborn) + BVSS-documented threat model.
4. Renders an **Allium-powered live dashboard** (TVL, APY, agent tx history, security event log) — all RPC through **NOWNodes**.

Naturally generates a Halborn quote ("first agentic protocol on Casper with on-chain security notary") AND an Allium quote ("first to consume Allium Casper data in production") — both feed sponsor press pipelines.

**Submission framing language:** *"Security layer audited against Halborn's Casper 2.0 findings; data layer powered by Allium's Casper integration; RPC via NOWNodes."* Link Halborn's Casper 2.0 audit report + the Casper-Allium announcement to prove you studied their business — a rare move that stands out.

---

## Strategic Implications — Sponsor-Alignment Scorecard

| Build feature | Halborn | Allium | NOWNodes | Casper | VCs | Media |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Live x402 micropayment on mainnet (CSPR.cloud Facilitator) | ✅ harden | ✅ pay-for-data | ✅ RPC vol | ✅✅ Manifest #1 | ✅ proof | ✅✅ "first" clip |
| BVSS-scored threat model + CasperSecure run | ✅✅ | – | – | ✅ | ✅ readiness | ✅ security cred |
| Seraph-style notary on critical functions | ✅✅ recurring | – | – | ✅ | ✅ moat | ✅ |
| Rich CEP-88 event emission on every state change | ✅ auditability | ✅✅ indexable | – | ✅ | – | – |
| Allium-powered live Casper dashboard | – | ✅✅ showcase | – | ✅ transparency | ✅ traction | ✅✅ visual artifact |
| Fill DeFiLlama TVL gap via Allium adapter | – | ✅✅ gap-fill | – | ✅ | ✅ | ✅ |
| All RPC routed through NOWNodes + live metrics | – | – | ✅✅ | ✅ | ✅ prod-ready | ✅ |
| WSS / SSE / webhook event-driven architecture | ✅ resilience | – | ✅✅ depth | ✅ | – | ✅ real-time clip |
| AI-agent key mgmt (HSM/TEE, MPC, rotation, caps) | ✅✅ | – | – | ✅ | ✅ KYA | – |
| MCP + Odra autonomous agent (NL → on-chain) | ✅ MCP threats | ✅ MCP query | ✅ RPC | ✅✅ AI Toolkit | ✅✅ agent thesis | ✅✅ autonomy meme |
| ERC-3643 compliant RWA tokenization | ✅ compliance | ✅ RWA data | – | ✅✅ Manifest | ✅✅ TAM | ✅ institutional |
| "Uncanny autonomy" 10–20s demo clip | – | – | – | ✅ | ✅ | ✅✅ |
| 100% complete BUIDL page + per-sponsor sections | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| CSPR.fans community vote mobilization | – | – | – | ✅✅ top-5 finals | – | ✅ |

**Highest-leverage single build:** autonomous DeFi-RWA rebalancing agent — x402-paid Allium data (Allium) + Seraph-notarized BVSS-audited Odra contracts (Halborn) + NOWNodes RPC + ERC-3643 RWA compliance (Casper/VC/IBW) + a no-human-in-the-loop demo clip (media). Submit to **Agentic AI** (primary), cross-listed to **RWA Tokenization**.

---

## Sources

**Halborn**
- https://www.halborn.com/ · /about/who-we-are · /about/who-trusts-us · /bvss
- https://www.halborn.com/audits/casper-association/casper-20-12a8fb
- https://www.halborn.com/audits/casper-association/odradevcasper--trade-af1b5a
- https://www.halborn.com/audits/casper-association/odra---liquid-staking-231379
- https://www.halborn.com/audits/casper-association/casper---allbridge-fa8c33
- https://www.casperwallet.io/blog/halborn-completes-security-audit-of-casper-wallet
- https://www.halborn.com/solutions/ai-security-assessment · /ai-red-teaming · /smart-contract-audits · /smart-contract-assessment
- https://www.halborn.com/blog/post/ai-agent-wallet-key-management-best-practices
- https://www.halborn.com/blog/post/ap2-mandates-under-attack-preventing-agent-payment-fraud
- https://www.halborn.com/blog/post/automated-spend-controls-for-ai-agent-micropayments
- https://www.halborn.com/blog/post/x402-explained-security-risks-and-controls-for-http-402-micropayments
- https://www.halborn.com/blog/post/the-ai-blockchain-convergence-a-new-era-for-decentralized-security
- https://www.halborn.com/blog/post/secure-by-design-a-mandate-for-institutional-crypto
- https://www.halborn.com/blog/post/threat-modeling-for-canton-based-applications
- https://www.globenewswire.com/en/news-release/2022/07/20/2482710/0/en/Blockchain-Security-Firm-Halborn-Raises-90M-Series-A-Led-by-Summit-Partners.html
- https://github.com/hknio/bvss · https://www.seraph.co/

**Allium**
- https://www.allium.so · /about-us · /partners · /ecosystems · /product/allium-developer · /product/real-time-streaming
- https://www.allium.so/team/stablecoin · /reports/allium-tokenized-equities-report-q1-2026 · /compare/allium-vs-rwa
- https://www.allium.so/blog/5-workflows-you-can-build-with-allium-mcp-today/
- https://www.allium.so/blog/ai-ready-onchain-data-why-raw-blockchain-data-breaks-agents-and-how-allium-fixes-it/
- https://www.allium.so/blog/x402-explained-the-internet-native-payments-standard-for-apis-data-and-agent-commerce/
- https://docs.allium.so/ai/mcp/overview · /ai/machine-payments/x402 · /historical-data/overview · /historical-data/chain-metrics
- https://www.casper.network/news/casper-partners-with-allium-to-deliver-enhanced-on-chain-visibility
- https://www.theblock.co/press-releases/380147/casper-partners-with-allium-to-deliver-enhanced-on-chain-visibility
- https://www.businesswire.com/news/home/20240718440194/en/Allium-Raises-$16.5-Million-Series-A-Led-by-Theory-Ventures
- https://www.kleinerperkins.com/perspectives/allium-series-a/ · https://tomtunguz.com/allium/
- https://privy.io/blog/building-the-agent-native-stack-with-privy-allium-and-x402
- https://medium.com/snowflake/how-allium-delivers-petabyte-scale-blockchain-data-with-snowflake-secure-data-sharing-ddfb32fccfda
- https://app.allium.so/join

**NOWNodes**
- https://nownodes.io/ · /nodes/casper-cspr · /pricing · /nodes · /for-developers · /for-foundations · /for-web3-analytics · /wss · /dedicated-nodes · /debug-trace-api
- https://nownodes.gitbook.io/cspr-casper
- https://www.casper.network/news/how-to-choose-a-casper-rpc-provider
- https://nownodes.io/blog/ai-agents-architecture-in-blockchain-smart-contracts-rpc-and-web3/
- https://nownodes.io/blog/blockchain-webhooks/ · /blog/dedicated-nodes-just-got-cheaper-and-easier-to-order/ · /blog/best-rpc-providers-for-blockchain-apps-in-2025/
- https://www.einpresswire.com/article/906947458/nownodes-launches-new-us-server-cluster-for-faster-blockchain-access
- https://changenow-io.medium.com/changenow-and-nownodes-collaborating-to-shape-the-future-of-blockchain-infrastructure-8b9e8dc25224
- https://crypto.news/in-conversation-with-mohammad-zahwy-why-nownodes-is-leading-the-api-game/
- https://chainstack.com/blockchain-rpc-for-ai-agents/

**DoraHacks**
- https://dorahacks.io/hackathon/casper-agentic-buildathon · /buidl/38146 · /buidl-ai · /dora
- https://dorahacks.io/blog/news/buidl-ai-4-0/ · /why-run-hackathons-2026/ · /fah-dorahacks-product-update/ · /hacker-success-guide · /good-hackathon-submission · /buidl-ai-2-5/
- https://dorahacks.io/blog/guides/hackathon-judging-plan · /hackathon-judge/
- https://dev.to/dorahacks/what-does-a-good-hackathon-submission-look-like-5398 · /how-to-design-a-hackathon-judging-plan-olf
- https://hidorahacks.medium.com/what-is-quadratic-voting-funding-how-did-we-improve-it-70989e813cf9
- https://research.dorahacks.io/2025/08/03/master-plan-II/
- https://www.crunchbase.com/organization/dorahacks

**Casper / x402 / Manifest / Toolkit**
- https://chainwire.org/2026/06/04/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments/
- https://www.benzinga.com/pressreleases/26/06/53002364/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-paym
- https://www.casper.network/news/manifest · /ai · /rwa · /team · /board-transition
- https://www.casper.network/news/casper-hackathon-2026-build-vote-shape-the-future-of-the-network
- https://www.casper.network/news/casper-x-space-recap-feb-5-2026-parking-mvp-goes-live-defi-expands-hackathon-winners-and-live-q-a
- https://www.casper.network/news/cspr-fans · /halborn-ama-unboxing-casper-2-0
- https://chainwire.org/2026/05/12/casper-network-publishes-the-casper-manifest-a-multi-year-roadmap-to-power-regulated-real-world-assets-and-the-machine-economy/
- https://decrypt.co/367550/casper-network-publishes-the-casper-manifest
- https://www.x402.org/ecosystem · https://docs.cdp.coinbase.com/x402/welcome · https://github.com/x402-foundation/x402 · https://blog.cloudflare.com/x402/ · https://docs.x402.org/core-concepts/facilitator
- https://docs.casper.network/next/developers/dapps/monitor-and-consume-events
- https://medium.com/casperblockchain/empowering-casper-a-toolkit-for-event-driven-architectures-362c211bf015
- https://coincodex.com/article/85336/casper-launches-ai-toolkit-that-lets-autonomous-agents-pay-for-services-and-deploy-applications/
- https://crypto.news/casper-network-launches-ai-toolkit-with-autonomous-payments-and-app-building-tools/

**Istanbul Blockchain Week**
- https://istanbulblockchainweek.com/
- https://news.bitcoin.com/istanbul-blockchain-week-returns-in-june-2026-amid-surging-crypto-adoption-in-turkiye/
- https://beincrypto.com/istanbul-blockchain-week-2026-institutions-have-arrived-and-the-conversation-moved-to-infrastructure/
- https://cryptodaily.co.uk/2026/05/outset-pr-heads-to-istanbul-blockchain-week-2026-as-official-sponsor
- https://en.spaziocrypto.com/press-release/istanbul-blockchain-week-institutional-markets-summit-2026/
- https://www.casper.network/news/a-recap-from-istanbul-blockchain-week-2024
- https://events.coinpedia.org/istanbul-blockchain-week-2026-7908/

**Security research / frameworks**
- https://arxiv.org/html/2605.11781v1 · https://arxiv.org/html/2604.11430v1
- https://github.com/le-stagiaire-ag2r/CasperSecure · https://github.com/safe-agentic-framework/safe-mcp
- https://witness.ai/blog/agentic-ai-threat-modeling/ · https://www.helpnetsecurity.com/2026/06/11/owasp-prompt-injection-ai-security-failures/

**VC / market context**
- https://www.theblock.co/post/384209/top-crypto-vcs-share-2026-funding-and-token-sales-outlook
- https://cryptorank.io/news/feed/3a54f-a16z-crypto-proof-first-era
- https://a16zcrypto.com/posts/article/trends-ai-agents-automation-crypto/ · /trends-stablecoins-rwa-tokenization-payments-finance/
- https://blockchainreporter.net/a16z-outlines-17-crypto-priorities-for-2026-from-stablecoin-rails-to-privacy/
- https://medium.com/@gate_ventures/before-the-breakout-how-capital-repriced-crypto-for-2026
- https://www.coindesk.com/markets/2025/12/17/grayscale-outlines-top-crypto-investing-themes-for-2026
- https://www.coindesk.com/tech/2026/05/05/ai-agents-are-breaking-web-economics-but-cloudflare-says-x402-can-help

**Sponsor relationships / events**
- https://luma.com/pbw26 · https://x.com/Casper_Network/status/1940365229273059591
- https://www.halborn.com/audits/nodeops/nodeops-smart-contracts
- https://consensus.coindesk.com/agenda/sponsor/-nownodes
- https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026
