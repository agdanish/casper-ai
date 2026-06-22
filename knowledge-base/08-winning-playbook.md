# 08 — The Winning Playbook (Score-Max Reverse-Engineering)

> **Mission:** Win the Casper Agentic Buildathon 2026. Deadline **2026-07-01 00:00 UTC** (~8 days from 2026-06-22). Field: 52 BUIDLs, ~314 hackers — beatable. Prize: $150k ($30k cash + $100k x402 ecosystem credits + $20k in-kind).
>
> **One-sentence thesis:** Build an **autonomous AI compliance agent for a Casper RWA pool** that pays per-attestation via **x402**, gates **ERC-3643-style** transfers on-chain, and surfaces **DefiLlama TVL** — hitting the organizer's top two KPIs (x402 volume + TVL) in a single closed perception-reason-act loop. Working title: **CasperGuard Prime / CasperRWA Agent**.
>
> **The mantra, said verbatim everywhere:** *"frictionless for users, trusted by institutions, native for machines."* Never *"we use Casper"* — always *"we prove the machine economy Casper is building."*

---

## 1. The Score Model — Where to Over-Invest & The Free Points

The 8 criteria are *nominally* equal (12.5% each) but carry **dramatically unequal effective weight** because of sponsor stakes (Halborn, Allium), organizer KPIs (x402 volume, TVL), and competitive saturation. Here is the effort-adjusted ROI map. Allocate against **effective weight ÷ saturation**, not the nominal split.

| # | Criterion | Nominal | **Effective** | Saturation (of 52) | Target | Leverage (why) |
|---|-----------|---------|---------------|--------------------|--------|----------------|
| 1 | Technical Execution | 12.5% | **18%** | High | 9/10 | Halborn co-sponsor amplifies; hard gatekeeper |
| 2 | Innovation & Originality | 12.5% | **14%** | RED in payments/oracles/yield | 8/10 | Pick uncontested white-space lane |
| 3 | Use of AI/Agentic Systems | 12.5% | **17%** | Medium | 9/10 | Literal theme; "agent-washing" red flag |
| 4 | Real-World Applicability (DeFi & RWA) | 12.5% | **15%** | Medium | 8/10 | Allium amplifies; "zero DefiLlama TVL" pain |
| 5 | UX & Design | 12.5% | **10%** | LOW (most skip) | 7/10 | Don't over-invest; CSPR.click login is the 2h win |
| 6 | Working Smart Contracts | 12.5% | **16%** | Medium | 9/10 | **Hard binary gate** — no contract = no Builder-Merit |
| 7 | Long-Term Launch Plans | 12.5% | **5%** | **<3 of 52** | **10/10** | **FREE POINTS** — 4–6h for near-perfect |
| 8 | Long-Term Impact | 12.5% | **5%** | **<3 of 52** | **10/10** | **FREE POINTS** — 2h KPI table |

**The two highest-leverage insights:**
1. **Criteria 7 + 8 are free.** Fewer than 3 of 52 BUIDLs do these seriously. A landing page + 3 tweets + a Manifest-tied roadmap + a KPI table = ~6 hours for ~10% of the score most competitors leave at zero.
2. **Criteria 3 + 6 are the hard gates.** A closed autonomous loop (3) and deployed Odra contracts (6) are non-negotiable. Slip here and overall rank dies regardless of everything else.

**The 8-day effort split:**
- **30%** — closed agentic loop + x402 volume (C3 + C1)
- **25%** — RWA DeFi contracts (C6 + C4)
- **20%** — demo video (all 8 criteria in <3 min)
- **15%** — vote mobilization (bypasses jury entirely)
- **10%** — UX + the two free-point criteria (C5 + C7 + C8)

---

## 2. The Dual-Path Decision — Votes vs Merit — Our Call

Two advancement paths exist, and they are **complementary, not competing**:
- **(a) CSPR.fans Top-3 community vote** → auto-advance, bypasses jury entirely. Voters need ≥10k fan points + connected wallet. 1.5M CSPR voter pool. Leaderboard resets Jun 30.
- **(b) Builder-Merit** → working prototype on Casper Testnet with a transaction-producing on-chain component → jury evaluation against the 8 criteria. **PLUS** Casper Association *discretionary* advancement for "high-impact teams whose ideas contribute to long-term growth."

**OUR CALL: 65% build / 35% vote mobilization. Build is the floor; votes are upside.**

Rationale:
- The **jury/discretion path has TWO win conditions** (top-3 vote OR Association discretion for high-KPI projects). The vote path has ONE. Expected value favors build quality.
- A strong demo video is the **single artifact that serves both paths** — it wins jury points AND is the shareable asset that drives votes.
- Vote mobilization is **mostly async** (posting, DMs, email) and does not block coding. Run it in parallel from Day 1.
- **Never sacrifice build quality to chase votes.** A submission scoring 7/8 criteria beats a 3/8 vote-winner in expected value because the Association can advance the former on discretion even at moderate vote rank.

**Hard rule:** Lock Builder-Merit eligibility (1 verifiable testnet tx) in the **first hour of Day 1**, before anything else.

---

## 3. The CSPR.fans Vote Campaign — Day-by-Day

**Framing rule:** Lead every ask with *"earn CSPR by voting"* (the 1.5M CSPR voter pool rewards eligible voters), NOT *"vote for us"*. This converts a favor into rational self-interest and ~60% reduces friction. **Never offer CSPR for votes** — that is bribery and a disqualification + ban.

**Eligibility gate:** Voters must complete ≥3 tasks, hold **≥10,000 fan points**, AND connect a Casper Wallet. Below 10k = zero weight. Budget **24–48h per voter** for setup. This is why early mobilization (Day 1–2) is the ONLY meaningful vote window.

| Day | Vote actions |
|-----|--------------|
| **Jun 22 (D1)** | Email `ecosystem@casper.network` requesting a **custom CSPR.fans task** (subject: "Custom CSPR.fans Task Request — [Project] — Casper Agentic Buildathon"). Submit skeleton BUIDL on DoraHacks to start vote clock. Create project X/Twitter + Telegram channel. Pin "How to vote in 5 steps" guide. Onboard team + 5–10 core supporters through the 10k-point tasks. |
| **Jun 23 (D2)** | DM **top 20 validators** from cspr.live (already wallet-connected, motivated by pool). Post once in Casper Discord (#general, #developers, discord.gg/casperblockchain ~34k) + Telegram (t.me/casperblockchain ~49k) + t.me/CSPRDevelopers. One post per channel, no spam. |
| **Jun 24 (D3)** | Confirm custom task is live; announce it. Activate **referral chains** — each referral multiplies the referrer's voting weight. Target: 5 core supporters × 3 friends = ~20 eligible voters. |
| **Jun 25–26 (D5–6)** | Post **demo video** across all channels. Tag `@Casper_Network` and `@mssteuer`. Frame: "Our agent autonomously settled N x402 payments on Casper testnet — watch + earn from the 1.5M CSPR pool." |
| **Jun 27 (D6)** | Submit **FINAL BUIDL** (replace skeleton). Post "we just submitted" with DoraHacks + voting links. Frees D7–8 entirely for voting. |
| **Jun 28 (D7)** | 100% vote sprint. 2 posts/day (9am + 8pm UTC). Twitter Spaces / Telegram voice demo + Q&A. Ask 3–5 ecosystem accounts to RT. Second validator DM pass. |
| **Jun 29 (D8a)** | Leaderboard-reset urgency: "24h left, points + rewards expire Jun 30." DM everyone who engaged but hasn't confirmed a vote. |
| **Jun 30 (D8b)** | 3 timed posts (morning / afternoon / 2h-warning at ~21:00 UTC). Screenshot vote count for social proof. Post-midnight thank-you regardless of outcome (builds goodwill for jury round). |

---

## 4. Per-Criterion Score-Max Tactics

### C1 — Technical Execution (target 9/10)
- [ ] Deploy **3–4 Odra contracts** using Casper 2.0 **TransactionV1** model (NOT deprecated Deploy)
- [ ] Set `odra_cfg_is_upgradable = true` on all contracts
- [ ] Emit **CEP-88 native events** for every state change (`self.env().emit_event(...)`)
- [ ] WASM-optimize: `[profile.release] lto=true, codegen-units=1, opt-level='z', strip=true` + `wasm-strip` + `wasm-opt -Oz` → **under 750KB** per contract
- [ ] Run **CasperSecure V6.0**, paste before/after output in README
- [ ] Ship **SECURITY.md** citing mitigated patterns CSPR-021/022/023/027 with **BVSS** vectors (not CVSS)
- [ ] CI gates: `cargo audit` + `cargo clippy -- -D warnings`
- [ ] 3-tier tests: `cargo odra test` (OdraVM) + `cargo odra test -b casper` (CasperVM) + e2e; display test count in README
- [ ] All Casper RPC behind a **Node.js backend proxy** (nodes enforce CORS)
- [ ] Pin: `casper-js-sdk@5.0.12` (use `RpcClient`/`SseClient`, NOT removed `CasperClient`/`EventStream`), `casper-eip-712@1.2.1`
- [ ] `env.set_gas()` before **every** livenet call (install 300–500B motes; state writes ≥2.5B floor)

### C2 — Innovation & Originality (target 8/10)
- [ ] Build in **uncontested white-space**: AI-driven ZK-KYC / ERC-3643 compliance enforcement (zero competitors per KB06) — NOT a payment primitive (15+ clones), RWA oracle (5+), or yield router (6+)
- [ ] Name a verifiable **"first"**: *"First autonomous agent to gate an ERC-3643 RWA vault via x402 micropayments on a WASM-native L1."*
- [ ] Avoid all exhausted prior-winner archetypes: CasPay (subscriptions), Shroud (ZK mixer), CasperLink (intent swaps), BridgeX (bridge)
- [ ] State Casper-exclusive differentiation in the first README sentence (upgradeable compliance modules, fixed gas, Zug finality)
- [ ] In README, name closest competitors and your distinction: *"CasperGuard advises; this contract enforces."*

### C3 — Use of AI/Agentic Systems (target 9/10)
- [ ] **Closed perception-reason-act loop, ZERO human approval per step** (not a chatbot/wrapper)
- [ ] Perceive: read state via **Casper MCP** (87 tools) + **CSPR.cloud Streaming WS** (dedup by `event_id`)
- [ ] Reason: logged economic decision (e.g., compare two oracle prices, pick cheaper, record rationale JSON)
- [ ] Act: **x402 micropayment** + contract call → testnet tx hash → loop
- [ ] **Multi-agent** orchestrator-worker (≥3, ideally 5: KYC / Oracle / Risk / Exec / Monitor) — each inter-agent hop is its own x402 settlement
- [ ] Non-custodial signing via **CSPR.trade MCP** (build remote, sign local, submit remote)
- [ ] On-chain agent identity (AgentRegistry) with scoped spending caps
- [ ] Session-persistent memory + OpenTelemetry/LangSmith trace; **LangGraph** orchestration (NOT AutoGen/AG2)
- [ ] Poll `GetTransaction` until `execution_result.Success` (NOT mempool appearance) before next step
- [ ] Demo shows the loop running autonomously **60+ seconds** with live hashes hitting testnet.cspr.live

### C4 — Real-World Applicability / DeFi & RWA (target 8/10)
- [ ] Lock visible value in a vault/pool ($500–$5,000 testnet value), structured for **Allium → DefiLlama** indexing
- [ ] Frame the **composability gap**: $30B+ RWA on-chain, only ~8% DeFi-active
- [ ] Cite **BlackRock BUIDL liquidity gap** ($1.8B AUM, 85 holders, 104 monthly transfers)
- [ ] ERC-3643 `canTransfer` hook (use access-controlled CEP-18 as the Phase-1 substitute — native ERC-3643 is H2 2026)
- [ ] Anchor: **$16T RWA TAM**, **$28B ERC-3643-governed**, verbatim in README + demo
- [ ] Name post-hackathon targets: WiseLending (~20% APY vaults), Sarson Funds csprUSD, AmeriCorp parking, ACTUS
- [ ] Use Styks oracle (`styks.odra.dev`) for CSPRUSD price feeds
- [ ] Do NOT overclaim physical-asset settlement atomicity (IOSCO: legal title can't be atomic across jurisdictions)

### C5 — UX & Design (target 7/10 — do NOT over-invest)
- [ ] **CSPR.click social login** (Google/Apple/email, no seed phrase) — eliminates 68% wallet-abandon. This is the #1 ROI UX move (~2h)
- [ ] `@make-software/cspr-design` + shadcn/ui dashboard
- [ ] **Intent Preview** — agent shows planned actions before executing, user can cancel
- [ ] **Action Audit Log** — every tx hash hyperlinked to testnet.cspr.live, with status (4-color state system)
- [ ] **USD equivalent** next to every CSPR amount; never raw hex in primary flow
- [ ] Live **x402 settlement counter** on dashboard
- [ ] Gate "Confirmed" state on a real `TransactionProcessed` WS event — never a `setTimeout`
- [ ] Casper-primitive badge overlays (x402 / Odra / CEP-18 / EIP-712) — become demo video text overlays
- [ ] **Budget: 4 hours after the backend loop works**

### C6 — Working Smart Contracts (target 9/10 — hard gate)
- [ ] **4-contract Odra system**: (1) CEP-18 utility token (access-controlled mint), (2) AgentRegistry (identity + spending caps), (3) ComplianceOracle (attestation store + x402 settlement-hash proof), (4) Escrow/Settlement (atomic pay-then-execute)
- [ ] Every state-changing entry point: AuthZ check `self.env().caller() == owner` (Halborn Critical BVSS 10.0 mitigation)
- [ ] Input validation: reject zero-address, zero-amount, duplicate registrations; canonical token-pair ordering
- [ ] Tuple keys `Mapping<(Address,u64),V>` — NEVER nested `Mapping<K,Mapping<K2,V>>` (runtime panic)
- [ ] Unique error discriminants across whole project (Registry 1–9, Token 10–19, Oracle 20–29, Escrow 30–39)
- [ ] Entry points actually **called by the agent** producing verifiable hashes; ≥8 unit tests
- [ ] **Deploy by Day 3–4** so 3 days of testnet tx history accumulate; target **100+ txns** before submission
- [ ] `cargo odra schema` → commit JSON ABI to `/contracts/resources/`
- [ ] All deploy hashes + `testnet.cspr.live/deploy/[HASH]` links pasted in README

### C7 — Long-Term Launch Plans (target 10/10 — FREE POINTS)
- [ ] Live **landing page** (Vercel/GitHub Pages, real domain ~$10, not `*.vercel.app`)
- [ ] Project **X/Twitter** with ≥3 posts tagging `@Casper_Network`
- [ ] Project **Telegram/Discord** with at least the team
- [ ] **3-phase roadmap** tied to Manifest dates: x402 now → EVM compatibility end-2026 → gasless + quantum-safe (ML-DSA-44) 2027
- [ ] **Explicit mainnet date** (e.g., "Mainnet July 14 2026, within the $100k credit window")
- [ ] Commit to **Casper Accelerate Grant** ($25M fund, suspended — winners first in line); name Halborn audit + Allium analytics as milestones
- [ ] Name brand without "Casper"/"CSPR" in the handle (Association owns that namespace)

### C8 — Long-Term Impact (target 10/10 — FREE POINTS)
- [ ] **Ecosystem Growth KPI table** in README — 4+ rows mapping outputs to Association KPIs:

| Casper KPI | Our Contribution | Measurable Signal |
|---|---|---|
| x402 tx volume (#1) | ~10k testnet settlements; ~10M/mo at scale (funded by $100k credits @ $0.001/tx) | CSPR.cloud Facilitator logs + Allium |
| DefiLlama TVL (#2) | First Casper RWA vault visible on DefiLlama | Allium → DefiLlama adapter |
| Developer onboarding | Open-source Odra AgentRegistry/ComplianceOracle templates | GitHub forks/stars |
| RWA adoption | ERC-3643 `canTransfer` hooks for tokenized assets | On-chain compliance tx count |

- [ ] Cite **$16T RWA TAM**, **$28B ERC-3643**, **500k+ CSPR.fans participants** as distribution
- [ ] CSPR **100% fee burn** = every agent tx is deflationary (net positive for all holders)
- [ ] Frame: *"proving the machine economy Casper is building,"* not *"using Casper"*

---

## 5. The 4 Artifacts That Win — Gold Standard

### Artifact 1 — Working dApp
- 3-layer stack: **Odra (Rust) contracts** → **Node.js backend** (x402 resource server + agent orchestration) → **React/TS frontend** (CSPR.click).
- All **5 IBW workshop pillars** present: Odra + CSPR.click + CSPR.cloud + MCP + x402. Missing any one signals you missed the curriculum.
- **Deployed on testnet (and mainnet if possible)** with 100+ verifiable txns. Mainnet x402 flow during the pitch is Steuer's literal benchmark: "in production, on mainnet, today."
- x402 is **load-bearing**: the agent cannot function if the payment doesn't settle. NOT decorative.

### Artifact 2 — Demo Video (gold standard: 2:45–3:00, never <2:30 or >3:00)
- **OBS, 1080p, external mic** (no AI/TTS — banned by ETHGlobal, detected by DoraHacks judges). A verbal stumble reads as authentic.
- **First 20s = THE HOOK.** No title card, no intro. First frame = terminal showing `HTTP 402 Payment Required`. Narration: *"An AI agent just tried to buy real-world asset data. The server said: pay first. No API key. No account. No human. Watch what happens next."*
- **Centerpiece (0:35–1:10, uncut, NOT sped up):** agent calls paid endpoint → 402 arrives (zoom on `PAYMENT-REQUIRED` + amount) → signs EIP-712 → settles via `x402-facilitator.cspr.cloud` → switch to testnet.cspr.live, paste the exact hash, hit Enter, block loads. The 400ms real-time latency IS the proof vs Base's 3–4s blocks.
- Show the agent **act on the data it paid for** (compliance check → compliant transfer executes / non-compliant reverts).
- **On-screen overlays** (persist 3s+): tx hashes, contract package hashes, "Casper Testnet — LIVE," primitive badges.
- Narrate all 8 criteria. Close on roadmap + mainnet date + Accelerate Grant + live socials. End on the last narrated word — no music fade, no thank-you slide.
- **Upload as Unlisted** (verify in incognito — Private = 403 = auto-zero). Record a backup run first; pre-fund 500+ CSPR for multiple takes.

### Artifact 3 — README / Repo (gold standard: ~15 sections, CasperLink pattern)
- Header: name + Manifest tagline + badges (Testnet, x402, Odra, License) + live demo / video / explorer / BUIDL links.
- Problem → Solution (Manifest language) → **Architecture diagram** (ASCII/Mermaid) → Key Features table → **Deployed Contracts table** (package hash, deploy hash, explorer link for all 4) → Sample x402 Settlements table → Quickstart → Tech Stack table → Roadmap → Why It Matters (3 audiences) → **SECURITY.md** → Ecosystem Growth KPI table → `.env.example` (no secrets) → LICENSE (MIT).
- **Git history starts on/after June 1**, incremental commits (15–20+). A single-commit dump is flagged as fraud.
- Repo layout: `/contracts /backend /frontend /tests /scripts /infra ARCHITECTURE.md SECURITY.md .env.example README.md`.

### Artifact 4 — Launch / Socials
- Live landing page + active X + Telegram/Discord **before submission**.
- DoraHacks BUIDL: dual-audience copy (plain-English voter paragraph + technical judge paragraph), all `https://` links, team LinkedIn/GitHub, all deploy hashes.
- Dedicated per-sponsor H2 sections: **Halborn Security Integration / Allium Data Integration / NOWNodes Infrastructure** — each with a screenshot + code snippet + link (the DoraHacks AI reviewer scans for these).

---

## 6. Sponsor-Delight Integration

**Halborn (security; in-kind audit):**
- Cite their Casper 2.0 audit URL in README; speak **BVSS not CVSS**; run **CasperSecure V6.0** (paste output).
- Mitigate the 4 named criticals: CSPR-022 (init guard), CSPR-027 (caller validation), CSPR-023 (purse-in-dict), CSPR-021 (URef).
- Implement x402 hardening: **resource-URL binding** in the EIP-712 struct (patches cross-resource substitution, arXiv 2605.11781), **idempotency lock** on `pay_id`, **PayTo allowlist**, nonce dedup.
- Frame closing line: *"Architecture is audit-ready; next step is a Halborn review."* (recurring-revenue signal).

**Allium (data; in-kind API credits):**
- Emit **rich CEP-88 events** (entity, topic, timestamp, amount, asset_type, counterparty) on every state change.
- Build an Allium-powered **dashboard** (TVL, volume, NAV) with a visible Allium Explorer query URL (their BD collateral for Visa/Coinbase/a16z).
- Close the **x402 loop**: agent pays Allium per query → "first app to pay Allium for Casper data via x402."
- Ship a **DefiLlama TVL adapter** — fixes Casper's most-cited missing metric. Register with a **work email** (not Gmail).

**NOWNodes (infra; no formal bounty — easiest win):**
- Route **all** Casper RPC through `casper.nownodes.io`; name it in README first paragraph.
- Live **RPC metrics panel** (session call count, latency <80ms, WSS state). Use WSS subscriptions + webhooks for event-driven triggers. One EVM call on the same key (validates "120+ chains").
- **Production scaling slide** (free → Business €200/mo → dedicated node) quantifying avoided self-hosting cost.

---

## 7. The 8-Day Battle Plan (Jun 22–30)

| Day | Build milestone | Vote / submission | Gate |
|-----|-----------------|-------------------|------|
| **Jun 22 (D1)** | Deploy trivial Odra counter to testnet → capture deploy hash | Submit **skeleton BUIDL**; email `ecosystem@casper.network` for custom task; create socials; onboard core voters | **Builder-Merit LOCKED** |
| **Jun 23 (D2)** | Architecture freeze; scaffold 4 Odra contracts; wire Node backend + MCP servers | Validator DMs; Discord/Telegram posts | Scope frozen |
| **Jun 24 (D3)** | Deploy all 4 contracts to testnet; wire x402 resource server + facilitator handshake | First call-to-vote; confirm custom task | Contracts live + verified |
| **Jun 25 (D4)** | Close the autonomous agent loop (perceive→reason→act); Halborn hardening + SECURITY.md; 50+ txns | Referral chains active | Loop runs autonomously |
| **Jun 26 (D5)** | Frontend (CSPR.click login, Intent Preview, Audit Log); landing page; **mainnet deploy** | Post demo teaser | UX done; 100+ txns |
| **Jun 27 (D6)** | README hardening; KPI table; record + upload demo video | **Submit FINAL BUIDL** | Submission complete |
| **Jun 28 (D7)** | Generate 100+ txns via 10-keypair harness; bug-fix only | Vote sprint day 1; Spaces/voice demo | — |
| **Jun 29–30 (D8)** | Freeze. Buffer for issues. Do not edit BUIDL after 22:00 UTC Jun 30 | Vote sprint day 2; timed reminders; final push | **Hard stop 00:00 UTC Jul 1** |

---

## 8. Risk Register

| Risk | Severity | Mitigation |
|------|----------|------------|
| No verifiable testnet tx on Day 1 | **FATAL** | Deploy 30-line counter contract in hour 1, paste hash in README |
| BUIDL submitted late (approval latency 24–48h) | **FATAL** | Submit skeleton Day 1; edit until deadline |
| Pre-June-1 code in repo (originality rule) | **FATAL** | First commit ≥ Jun 1; document AI-assisted code; rewrite copied code |
| Parallel submission to another platform | **FATAL** | Sole-portal — submit only to DoraHacks |
| Vote bribery (offering CSPR) | **FATAL** | Frame as "earn from the 1.5M pool"; never offer CSPR directly |
| Building a saturated clone (payments/oracle/yield) | High | Build uncontested ZK-KYC/ERC-3643 compliance lane |
| Chatbot/LLM-wrapper called "agentic" | High | Closed loop, no human per step, 60s autonomous demo |
| Skipping CSPR.click social login | High | 2h implementation; eliminates 68% abandon |
| Missing any of 5 IBW pillars | High | Audit codebase Day 5; each pillar named on screen in demo |
| Treating C7/C8 as optional | High | 6h for ~10% of score most leave at zero — do it |
| Single-commit repo dump | Med | 15–20+ incremental commits from Jun 1 |
| Deprecated Deploy model instead of TransactionV1 | Med | Use `put-txn`/TransactionV1 + `--category install-upgrade` |
| Missing `env.set_gas()` before livenet calls | Med | Add before every call (Odra #546); 400B installs, ≥2.5B writes |
| x402 EIP-712 domain set to EVM chainId | Med | Use `chain_name='casper:casper-test'` + `contract_package_hash` |
| `ODRA_..._EVENTS_URL` ends in `/events` | Med | Must end in `/events/main` (Odra #552) — watcher hangs otherwise |
| WASM >750KB | Med | `lto=true, opt-level='z'` + `wasm-strip` + `wasm-opt -Oz` |
| API key client-side | Med | Proxy CSPR.cloud through backend / `getCsprCloudProxy()` |
| Demo shows slides/sim data | Med | Lead with live agent + real hash on testnet.cspr.live |
| Missing deploy hashes in README | Med | Table with explorer links for all 4 contracts |
| Faucet exhausted at demo time | Med | Pre-fund 5–10 keypairs; backup run Jun 25; NOWNodes RPC fallback |
| Vote outreach starts too late | Med | Voters need 24–48h to reach 10k points — start Day 1 |
| Final submit on Jun 30 not Jun 27 | Med | Submit final Jun 27; freeze build; vote sprint D7–8 |
| Conflating Casper x402 with Coinbase CDP | Low | Coinbase facilitator does NOT support Casper — always say CSPR.cloud |
| EVM vocabulary instead of Casper | Low | "Odra contracts," "Zug finality," "CSPR.click," Manifest phrases |
| Demo would work identically on Base | Low | Show fixed gas + Zug finality + WASM-verifiable receipts |

---

## 9. Pitch Narrative & Taglines

**Master tagline (everywhere):** *"frictionless for users, trusted by institutions, native for machines."*

**Supporting phrases (verbatim — judges wrote these):** "trust layer for the agent economy" · "machine economy" · "autonomous economic actor" · "agents that transact, not chatbots" · "first WASM-native L1 with live HTTP micropayments."

**5-beat arc:**
1. **Open:** *"For 30 years, HTTP 402 sat reserved but empty. On the only WASM-native L1 with live x402 payments, we completed it."*
2. **Problem (30s):** *"Every AI agent today is a financial dependent — it can't pay for a compliance check without a human credit card. That's not an agent, it's an expensive chatbot."*
3. **Solution (90s):** the agent holds an RWA position, fires a `canTransfer` hook, pays $0.001 via x402 (EIP-712, <400ms), gets a signed attestation, transfer executes in one irreversible Zug block. *"No human approved this. No human was in the loop."*
4. **Why Casper:** deterministic fixed gas (0.1 CSPR, pre-budgetable) · Zug irreversible finality (legally-binding T+0, no 5.18% revert-grant attack) · WASM-verifiable payment receipt. *"This loop runs in production on no other chain today."*
5. **Impact:** live x402 settlement counter + DefiLlama TVL + $16T RWA TAM. *"We're not building a fintech app — we're proving the machine economy Casper is building, on mainnet, today."*

---

## 10. Judge-by-Cohort Messaging

| Cohort | What makes them champion you | Lead with |
|--------|------------------------------|-----------|
| **Casper Leadership** (Steuer/Schaffnit) | Prove KPI #1 (x402 volume) + KPI #2 (DefiLlama TVL) in one demo; mainnet; full AI Toolkit; ERC-3643 | "We prove the machine economy" + cite live mainnet x402 count + visible TVL |
| **Halborn** | Their own audit findings addressed; BVSS dialect; CasperSecure output; resource-URL binding | Cite Casper 2.0 audit URL; "audit-ready, next step Halborn review" |
| **Allium** (Ethan Chan) | A live dashboard = their BD collateral for Visa/Coinbase/a16z; fills DefiLlama gap | "First app to pay Allium for Casper data via x402"; rich CEP-88 events |
| **NOWNodes** (M. Zahwy) | Visible RPC volume + production-scaling story | "All RPC routed through NOWNodes"; live metrics panel + scaling slide |
| **Web3 VCs** | On-chain revenue proof (no AI-washing); compliance signal; 18–36mo moat | Verifiable tx hashes; $16T RWA TAM; CSPR fee-burn deflation; defensible Casper-only stack |
| **Media** (BeInCrypto/IBW partner) | One screenrecordable <20s "uncanny autonomy" clip + one verifiable "first" under 120 chars | The mute-friendly clip + "first ERC-3643 RWA agent w/ x402 on a WASM L1" |
| **IBW / Ecosystem** | Regulated RWA / cross-border angle for the Istanbul institutional audience | ERC-3643 compliance + custody/finality/cost institutional criteria; optional Turkey/MENA corridor slide |

---

> **The one-line summary if you read nothing else:** Lock Builder-Merit in hour one. Build ONE deep autonomous x402-RWA-compliance loop (not five shallow features). Make x402 load-bearing and visible on testnet.cspr.live in real time. Spend 6 free hours on C7+C8. Submit final by Jun 27. Vote-sprint Jun 28–30. Mirror the Manifest verbatim. Win.
