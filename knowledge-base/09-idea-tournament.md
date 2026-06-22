# 09 — Idea Tournament: The Winning Project Decision

> **Head of Strategy — Final Call.** This document picks the single project we build for the Casper Agentic Buildathon 2026 (deadline 2026-06-30, ~8 days from 2026-06-22). It is decisive by design. We are not surveying; we are committing.

---

## Tournament Summary

16 candidates were scored on the 8 official jury criteria plus 4 strategic axes (feasibility, differentiation, voteability, sponsor-fit). Weighted totals, sorted descending. Note the cluster of near-identical-named "ClearVault" / "ClearPass" entries — these are independent design variants and are scored separately.

| Rank | Candidate | Weighted | Verdict | Core lane | Feas. | Diff. | Vote | Sponsor |
|------|-----------|---------:|---------|-----------|------:|------:|-----:|--------:|
| 1 | **ClearVault** (RWA vault + 4× x402 marketplace) | **83** | strong | Compliant yield vault + x402 data marketplace | 7 | 9 | 6 | 9 |
| 2 | **CasperComply** | **81** | strong | x402-in-canTransfer + ZK compliance | 7 | 8 | 7 | 9 |
| 3 | **ClearLend** | **79** | finalist | RWA-collateral lending + ZK underwriting | 6 | 9 | 6 | 9 |
| 4 | **ClearPath** | **78** | strong | Agentic RWA compliance layer | 6 | 7 | 6 | 9 |
| 5 | **VaultGuard** | **77** | strong | Compliant RWA vault + ZK attestation | 7 | 8 | 6 | 9 |
| 6 | **CasperShield** | **76** | strong | Parametric DeFi insurance | 7 | 8 | 8 | 9 |
| 7 | **PropVault** | **75** | strong | Fractional real-estate rental distribution | 7 | 8 | 8 | 8 |
| 7 | **YieldKey** | **75** | strong | Consumer ZK-KYC yield vault | 6 | 8 | 7 | 8 |
| 9 | **ClearPass** (enforcement variant) | **74** | strong | canTransfer enforcement gate | 7 | 8 | 6 | 8 |
| 9 | **FlowDesk** | **74** | strong | Autonomous invoice financing | 6 | 6 | 6 | 8 |
| 11 | **APEX** | **73** | strong | Autonomous LP manager + compliance | 6 | 7 | 6 | 8 |
| 12 | **VeritasDAO** | **71** | strong | AI-governed compliance-gated treasury DAO | 5 | 8 | 6 | 8 |
| 12 | **AgentMarket** | **71** | strong | x402 agent-to-agent service marketplace | 6 | 6 | 6 | 8 |
| 14 | **ClearVault** (ZK-credential variant) | **70** | strong | ZK-credential vault | 5 | 8 | 5 | 9 |
| 15 | **ClearPass** (self-upgrading variant) | **67** | strong | Self-upgrading ZK compliance | 6 | 8 | 6 | 8 |
| 15 | **AgentCred** | **67** | strong | Agent identity & compliance oracle | 6 | 7 | 5 | 8 |

**Read of the field:** The top of the board is dominated by one architectural pattern — *an autonomous agent operating a compliant RWA/DeFi vault, paying for compliance/data via x402*. This is exactly the emerging thesis from the brief, and the field validates it: the six highest-scoring distinct concepts all orbit it. The differentiation war is therefore won not on *concept* but on *execution density* and *KPI fusion*: which single build most credibly hits x402 volume **and** DefiLlama TVL **and** Halborn/Allium delight **and** ships clean on-chain proof in 8 days.

---

## The Finalists & Their Stress-Tests

Six finalists went through adversarial stress-testing. **All six survived** — but the stress-tests exposed a clear feasibility/credibility hierarchy.

### 1. ClearVault (RWA vault + 4× x402 marketplace) — 83
- **Hardest blocker:** Groth16 ZK circuit integration; the honest mitigation (off-chain proof, on-chain hash anchor) reduces the ZK claim to a trusted attestation oracle.
- **Verdict:** Survives. The de-risk plan is decisive: **cut ZK to roadmap, lead with the SpendPolicy on-chain bounded-autonomy contract and the 4-server x402 marketplace.** Reframed, feasibility rises to 8/10 and it still owns the compliance lane with no direct competitor. This is the most KPI-complete survivor.

### 2. CasperComply — 81
- **Hardest blocker:** Risc Zero WASM circuit has no working implementation; the ECDSA fallback collapses differentiation toward CasperGuard.
- **Verdict:** Survives, but only by cutting to a 2-contract single-agent core. Its strongest genuine first — *x402 payment embedded in a transfer gate* — is real and unclaimed, but it shares this primitive with ClearVault's compliance hook and several others, so the moat is the same as the field's.

### 3. ClearLend — 79
- **Hardest blocker:** **No reliable stablecoin on Casper Testnet.** The lending-disbursement loop — the centerpiece — breaks unless re-denominated to CSPR. This is structurally worse than a ZK fallback because it breaks the core value transfer, not a novelty.
- **Verdict:** Survives only with a forced pivot to CSPR-denominated loans. The "first lending pool" claim is hollow until the stablecoin problem is solved. Higher inherent risk than the vault pattern.

### 4. ClearPath — 78
- **Hardest blocker:** On-chain EIP-712 signature verification inside the WASM `canTransfer` hook, plus the unproven "smart-contract-as-x402-client" pattern (the casper-x402 monorepo only documents client→server, not contract-originated payment flows).
- **Verdict:** Survives by cutting the autonomous code-gen agent and focusing on one visceral block-a-sanctioned-transfer loop. But the architectural centerpiece has no documented precedent — the single highest unflagged integration risk among finalists.

### 5. VaultGuard — 77
- **Hardest blocker:** Risc Zero on-chain verify costs ~2,324 CSPR (~$4.65–$7) — making "$0.001 per attestation" impossible if ZK runs on-chain. The honesty gap between "ZK attestation per transfer" (marketing) and "local snarkjs stub" (reality) is a Halborn-judge landmine.
- **Verdict:** Survives by renaming to "signed compliance attestation," front-loading the revocation monitor for real volume, and submitting a DefiLlama adapter PR Day 1. Sound, but carries a credibility-framing risk in front of exactly the sponsor we most want to impress.

### 6. CasperShield — 76
- **Hardest blocker:** Genuine white space (parametric insurance, zero overlap), strongest community narrative (CSPR at all-time-low → "DeFi finally gets insurance"), but weakest UX (no human-facing UI) and the RWA extension is speculative at hackathon timescale.
- **Verdict:** Survives. The **only finalist with a top-3 community-vote path as a primary route.** This makes it our designated runner-up.

---

## THE DECISION

# 🏆 WINNER: **ClearVault** — Autonomous Compliant RWA Vault + x402 Data Marketplace

**Build this. Reframed and scoped per the de-risk plan below.**

### The one-line product
*The first autonomous, compliance-gated DeFi vault on Casper — an AI agent operates a WUSDC/sCSPR vault, gates every deposit/transfer through an ERC-3643-style on-chain compliance hook, pays for every data feed and compliance check per-query via x402, and operates strictly inside an on-chain spending policy. Zero human in the loop.*

### Why ClearVault beats every runner-up

**It is the only single build that simultaneously moves BOTH of the organizer's top-2 KPIs by construction.** KB-02 names x402 transaction volume (#1) and DefiLlama TVL (#2) as the two metrics Casper is most publicly missing. ClearVault:
- **x402 volume:** 4 distinct x402-gated MCP resource servers (PriceOracle, SanctionsScreen, CreditScore, ZKCredential) + a 60-second monitoring loop = 3–5 settlements per cycle, ~4,320–7,200 settlements/day in a pre-submission run. This is the *highest structurally-guaranteed* x402 density of any finalist where the volume is not artificial wash-trading — every settlement buys a real data input the agent consumes.
- **TVL:** A real ERC-4626-style vault locking WUSDC/sCSPR produces DefiLlama-attributable TVL via the Allium CEP-88 event stream. No other top finalist creates *both* a real vault AND multi-stream x402 volume in one coherent loop.

**Versus CasperComply (81) and the canTransfer-enforcement variants:** Those projects are *compliance primitives* — they gate a transfer, but they do not create TVL. ClearVault contains the compliance hook *and* the vault *and* the agent that earns/spends. On the flat 8-criterion rubric, "Real-World Applicability (DeFi/RWA)" and "Working Smart Contracts" reward the full economic loop over a single primitive.

**Versus ClearLend (79):** ClearLend's lending loop dies on the missing-stablecoin problem unless pivoted to CSPR. ClearVault's vault loop works *today* with sCSPR staking via WiseLending (live on testnet) as the irreducible yield destination — no stablecoin dependency on the critical path. ClearVault's feasibility floor is structurally higher.

**Versus ClearPath (78):** ClearPath's centerpiece (smart-contract-as-x402-client + on-chain EIP-712 verify in WASM) has *no documented precedent* in the casper-x402 repo. ClearVault correctly puts the x402 payment *off-chain in the agent* and uses the contract only to check a fresh attestation — architecturally honest and shippable. ClearVault avoids the exact landmine that nearly sinks ClearPath.

**Versus VaultGuard (77):** Same vault-pattern lane, but VaultGuard ships the same compliance idea with a more fragile ZK-honesty framing. ClearVault's de-risked reframe (ZK explicitly to roadmap, lead with SpendPolicy) is cleaner in front of a Halborn judge.

**Versus CasperShield (76):** Better community narrative, but no TVL-and-x402 fusion and a missing UI. We keep it as the vote-path backup, not the build.

### The unique, defensible moat: the SpendPolicy contract
ClearVault's genuinely uncontested ground — buried in its own brief and which we now promote to the headline — is the **on-chain `SpendPolicy` contract enforcing per-call/per-day/whitelisted-contract spending caps for the agent.** This is *Michael Steuer's literal buildathon spec*: "agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR." No other finalist ships bounded autonomy enforced at the contract layer rather than the application layer. This is the line we say to the jury, and it is true.

### Incorporated De-Risk Plan (binding scope decisions)

These are not options. This is the build plan.

1. **Cut ZK to roadmap, Day 0.** Remove `CredentialRegistry` ZK proving and the `ZKCredential` MCP from the MVP. Reframe honestly as: *"ERC-3643-inspired on-chain compliance hook backed by a SanctionsScreen attestation MCP."* Include a clearly-labeled ZK roadmap section + a Groth16 circuit-design notebook so judges see intent without being misled. This single cut raises feasibility from 7→8.
2. **sCSPR-only yield routing.** Drop CSPR.trade LP cross-contract routing from the MVP (the ABI-compatibility risk). Use WiseLending sCSPR staking as the sole yield destination — live, Halborn-audited, no cross-contract surprise. Still produces real DefiLlama-visible TVL.
3. **Day-1 hard validations before any app code:**
   - Call `GET /supported` on `https://x402-facilitator.cspr.cloud`. Confirm our CEP-18 token is on the supported list. If not, register it immediately (24–48h lead time). **This is the single hardest blocker and must be cleared first.**
   - Deploy a minimal CEP-18 token with a one-line `canTransfer` hook and fire one successful transfer. Proves the cross-contract calling convention before we build the full ComplianceModule.
4. **Two live x402 servers minimum** (PriceOracle + SanctionsScreen), each ~100–150 LOC Express from the casper-x402 template. CreditScore is a stretch; ZKCredential is roadmap.
5. **Reduce to two agents:** DataAgent + ComplianceAgent in a LangGraph orchestrator; fold rebalancing into a deterministic script (not a third LLM node) to shrink the agent-loop failure surface.
6. **Irreducible MVP that must work end-to-end by Day 6:** `ClearVaultCore` (ERC-4626 vault + compliance hook) + `SpendPolicy` (the moat) + `IdentityRegistry` + 2 x402 servers + 2-agent LangGraph loop + a **50-transfer stress test producing 100+ visible settlements on CSPR.live.**
7. **Use `exact` x402 scheme throughout.** Drop `upto` to a roadmap line (facilitator support unconfirmed).
8. **Ship a minimal React vault dashboard (Day 8)** with CSPR.click social login (the single highest-ROI UX move — kills 68% wallet abandonment, ~2h work) and a live x402 counter. This lifts the UX criterion, ClearVault's weakest.
9. **Submit a DefiLlama adapter PR by Day 7** even pending — judges credit the attempt; show the Allium dashboard as the demo-day TVL proof.

**Net effect:** feasibility 7→8, the demo cannot be run without generating x402 volume (volume is structural, not bolted on), the moat is promoted to the headline, and the ZK-honesty trap that snares VaultGuard/ClearPath is sidestepped.

---

## Runner-Up & Pivot Option

**Primary backup — CasperShield (parametric DeFi insurance, 76).**
If ClearVault hits a hard blocker that cannot be de-risked — specifically, if the Day-1 x402 facilitator/CEP-18 validation fails and a CEP-18 token cannot be onboarded in time — **pivot to CasperShield.** Rationale:
- It is the **only finalist with a primary top-3 community-vote path** (CSPR.fans auto-advance), which is a *different win mechanism* from ClearVault's jury-merit path — diversifying our two strategic risks.
- Zero competition in the field (genuine white space; no other parametric insurance entry).
- The CSPR-at-all-time-low narrative ("your LP can be wiped out — CasperShield pays you automatically, no claim form") is the most viscerally shareable hook in the entire field.
- Its premiums can be denominated in microCSPR, sidestepping the stablecoin dependency that endangers the lending entries.
- **Required fixes if we pivot:** add a minimal human-facing UI (its 5/10 UX is the gap), explicitly scope the ERC-3643/RWA extension as post-launch roadmap, and ship the threshold-rule circuit breaker (not the Pearson-correlation version) for the demo.

**Secondary pivot — strip ClearVault to "ComplianceVault + SpendPolicy."**
If the *agent orchestration* (LangGraph) proves the bottleneck rather than the contracts, collapse to a single deterministic agent driving the vault, keep the SpendPolicy moat and the 2 x402 servers, and ship fewer-but-cleaner on-chain transactions. Prior winners (CasperLink, solo, 3 clean tx hashes) prove that on-chain proof density beats feature breadth. This is the "scope-floor" version of the same project and remains a credible jury submission.

---

## Why We Will Win With This

### Mapped to the 8 jury criteria

| # | Criterion | How ClearVault scores |
|---|-----------|-----------------------|
| 1 | **Technical Execution** | 4 contracts (ClearVaultCore, SpendPolicy, IdentityRegistry, ComplianceModule) + 2 x402 servers + LangGraph loop, all integrated. De-risked scope means it ships complete, not stubbed. |
| 2 | **Innovation** | First autonomous compliance-gated vault on Casper; first on-chain `SpendPolicy` bounded-autonomy contract; first 4-stream x402 data marketplace consumed by an agent. |
| 3 | **Use of AI / Agentic** | Full observe→pay→decide→execute→attest loop, two concurrent agents, on-chain spending caps, deterministic HITL escalation (arXiv:2601.04583 L3). Steuer's spec, verbatim. |
| 4 | **Real-World Applicability (DeFi/RWA)** | Attacks the documented 92% RWA illiquidity gap; pay-per-query compliance is a 10–100× cost cut vs $500–$30k/yr subscription oracles; real WUSDC/sCSPR TVL. |
| 5 | **UX / Design** | CSPR.click social login (kills 68% wallet abandonment), live CSPR.live x402 counter, vault dashboard. The de-risk plan specifically funds this, ClearVault's weakest axis. |
| 6 | **Working Smart Contracts** | Irreducible MVP requires verifiable testnet tx hashes by Day 6; 50-transfer stress test = 100+ on-chain settlements judges can independently inspect. |
| 7 | **Long-Term Launch Plans** | Post-buildathon credit-burn loop: external agents pay the live x402 servers; Accelerate Grant path; mainnet timeline + DefiLlama adapter PR documented. |
| 8 | **Long-Term Impact** | Moves both top KPIs at once; advances the ERC-3643 compliance engine and the Smart-Account roadmap (Manifest Initiative 8); rides MiCA/FATF/eIDAS-2 tailwinds. |

### Mapped to BOTH win-paths

- **Path A — Jury merit → Association discretion (PRIMARY).** ClearVault is the single submission with direct, demonstrable alignment to KPI #1 (x402 volume) *and* KPI #2 (DefiLlama TVL) in one coherent product. Even without top-3 community votes, this is the strongest possible Association-discretion argument: "the build that put Casper on DefiLlama and generated thousands of x402 settlements." Sponsor fit (9/9/Halborn-Allium-NOWNodes) reinforces this — Halborn gets the SpendPolicy + arXiv-cited x402 mitigations, Allium gets the dense CEP-88 TVL event stream, NOWNodes gets the sustained 60s polling RPC load.
- **Path B — Community vote (UPSIDE).** Plain-language hook: *"An AI agent manages a Casper DeFi pool, checks every depositor is compliant, and pays for its own data in real time — watch it happen live on CSPR.live."* The live ticking x402 counter is the shareable artifact. We open vote mobilization Day 1 (Telegram ~49k, Discord ~34k, validator DMs), not Day 7. If votes consolidate elsewhere, Path A still wins — and that is the point of choosing the KPI-fusion build over the pure-narrative one.

**Strategic bottom line:** We are not betting on the most exciting demo or the cleverest cryptography. We are betting on the one project whose *every demo action is a KPI the organizer is paying $100k to generate*, whose moat (`SpendPolicy`) is the literal language of the buildathon spec, and whose de-risked scope ships clean on-chain proof in 8 days. That is how we win.
