# CLAUDE.md

## What this project is

This repo exists to **win the Casper Agentic Buildathon 2026** (DoraHacks, June 1 – June 30, 2026) by building and submitting **ClearVault**. ClearVault was selected over 15 other candidates in a head-of-strategy idea tournament (score 83/100; see `knowledge-base/09-idea-tournament.md`). Everything here — the knowledge base, the build plan, the GTM kit — is in service of that single goal.

**ClearVault one-liner:** The first autonomous, compliance-gated DeFi vault on Casper — an AI agent operates a WUSDC/sCSPR vault, gates every deposit/transfer through an ERC-3643-style on-chain compliance hook, pays for every data feed and compliance check per-query via x402, and operates strictly inside an on-chain `SpendPolicy`. Zero human in the loop.

**The moat:** the on-chain `SpendPolicy` contract enforcing per-call / per-day / whitelisted-contract spending caps for the agent — literally Michael Steuer's spec: *"agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR."*

**KPI fusion (why it wins):** ClearVault moves Casper's top-2 missing KPIs simultaneously — **x402 volume** (4 x402-gated MCP servers + 60s monitor loop → thousands of settlements/day) AND **DefiLlama TVL** (real ERC-4626 vault; sCSPR yield via WiseLending, live + Halborn-audited on testnet). No other finalist creates both in one loop.

### Binding scope (de-risked — do not deviate without re-reading 09-idea-tournament.md)

- Cut ZK to roadmap (Day 0). Reframe as ERC-3643-inspired compliance hook + SanctionsScreen attestation MCP; ship a Groth16 circuit-design notebook only to show intent.
- sCSPR-only yield via WiseLending; drop CSPR.trade LP routing.
- Day-1 hard validations before any app code (see "When Building").
- 2 x402 servers minimum: **PriceOracle + SanctionsScreen** (~100–150 LOC Express each).
- 2 agents only: **DataAgent + ComplianceAgent** in LangGraph; rebalancing is a deterministic script, not a third LLM node.
- Use x402 `exact` scheme throughout (`upto` is roadmap — facilitator support unconfirmed).
- **Irreducible MVP by Day 6:** ClearVaultCore (ERC-4626 + compliance hook) + SpendPolicy + IdentityRegistry + 2 x402 servers + 2-agent loop + 50-transfer stress test producing 100+ visible settlements on CSPR.live.
- React dashboard + CSPR.click social login Day 8; DefiLlama adapter PR Day 7.
- **Pivot trigger (and ONLY this):** if Day-1 x402 facilitator / CEP-18 validation fails and cannot be resolved in time → pivot to **CasperShield** (parametric DeFi insurance, runner-up, community-vote path).

## Ground-Truth Facts

**Deadline:** 2026-07-01 00:00 UTC (June 30 working date; ~8 days from 2026-06-22). Submit FINAL BUIDL by **Jun 27** to free Days 7–8 for vote sprint. Do NOT edit BUIDL after 22:00 UTC Jun 30. CSPR.fans leaderboard resets Jun 30.

**Field:** 52 BUIDLs, ~314 hackers — small, beatable. Winners announced ~July 3.

**Two win-paths (pursue BOTH):**
- **Path A (PRIMARY) — Builder-Merit + Association discretion.** Builder-Merit = ≥1 verifiable testnet tx (deploy hash on testnet.cspr.live). The Association can advance high-KPI projects on discretion regardless of vote rank. ClearVault's KPI-fusion argument is the strongest discretion case. Lock Builder-Merit in **hour one of Day 1**.
- **Path B (UPSIDE) — top-3 CSPR.fans community vote** auto-advances, bypassing the jury. Voter eligibility: ≥10,000 fan points + connected Casper wallet (+ ≥3 tasks). Shareable hook = the live ticking x402 counter. Email `ecosystem@casper.network` Day 1 for a custom CSPR.fans task. Vote framing: "earn CSPR by voting", never "vote for us"; offering CSPR for votes = disqualification.

**Prize pool ($150k):** $30k cash + $100k x402 Facilitator credits (NOT cash; ~100M txns at $0.001/tx — operational runway) + $20k in-kind (Halborn audit / Allium data / NOWNodes RPC).

**Top-2 KPIs:** (1) x402 transaction volume — $100k of the pool is x402 credits specifically to drive it; (2) DefiLlama TVL — Casper has zero today, so even ~$100k visible TVL is disproportionately valuable.

**8 judging criteria (nominal equal weight; effective weight differs):** Technical Execution, Use of AI/Agentic Systems, Working Smart Contracts, Real-World Applicability (DeFi/RWA), Innovation & Originality, UX & Design, Long-Term Launch Plans, Long-Term Impact. C3 (closed agentic loop) + C6 (deployed Odra contracts) are **hard binary gates**. C7 + C8 are **free points** (~10% of score; <3 of 52 teams do them seriously).

**Key endpoints (testnet `casper-test`):**
- x402 facilitator: `https://x402-facilitator.cspr.cloud` — `GET /supported`, `POST /verify`, `POST /settle`, `GET /health`. Auth header `Authorization: <UUID>` (NO "Bearer"). Testnet feePayer `81d557c9dcaadea97c34d79bf7b6af07aa9d760e5dd1aabf78a45fb39e072c3a`. Scheme `exact` only; `x402Version: 2`. EIP-712 domain uses `chain_name='casper:casper-test'` + `contract_package_hash` (NOT EVM chainId) — mismatch → `invalid_signature`.
- WCSPR testnet package hash `3d80df21ba4ee4d66a2a1f60c32570dd5685e4b279f6538162a5fd1314847c1e`, `ASSET_NAME="Wrapped CSPR"`, decimals 9.
- RPC (no auth): `https://node.testnet.casper.network` (port 7777). CSPR.cloud RPC (auth): `https://node.testnet.cspr.cloud`. SSE: `https://node-sse.testnet.cspr.cloud/events/main` (must end `/events/main`). REST: `https://api.testnet.cspr.cloud`. Streaming WS: `wss://streaming.testnet.cspr.cloud/contract-events`.
- MCP: Casper hosted `https://mcp.testnet.cspr.cloud/mcp` (header `X-CSPR-Cloud-Api-Key`); CSPR.trade keyless `https://mcp.cspr.trade/mcp`.
- Explorer `https://testnet.cspr.live`; faucet `https://testnet.cspr.live/tools/faucet` (1,000 CSPR, one-time per account — pre-generate 5–10 keypairs; bulk via `casper-testnet@make.services`).

**Pinned versions:** Odra 2.8.1, Rust toolchain `nightly-2026-01-01`, `casper-js-sdk@5.0.12` (use `RpcClient`/`SseClient`, NOT removed `CasperClient`/`EventStream`; `TransactionV1`/`putTransactionV1`, not deprecated `put-deploy`), `@make-software/casper-x402@1.0.0`, `casper-eip-712@1.2.1`, `@make-software/csprclick-ui@2.1.0`, LangGraph 0.2.x. Call `env.set_gas()` before EVERY livenet call (install 300–500B motes; state writes floor ≥2.5B motes). WASM target <750 KB (`lto=true, codegen-units=1, opt-level='z', strip=true` + `wasm-strip` + `wasm-opt -Oz`).

**Originality (disqualifying if breached):** all code original and newly developed for the Buildathon — first commit on/after June 1, preserve git history, 15–20+ incremental commits (single-commit dump flagged as fraud). Submit on DoraHacks only (parallel submission is FATAL).

## Knowledge Base

Master index: [`knowledge-base/index.md`](knowledge-base/index.md). Each doc below is a distilled, sourced reference.

- [`00-master-overview-salvaged.md`](knowledge-base/00-master-overview-salvaged.md) — Salvaged master overview / cross-cutting context.
- [`01-hackathon-mechanics.md`](knowledge-base/01-hackathon-mechanics.md) — Rules, prizes ($150k breakdown), dual advancement paths, 8 judging criteria, submission requirements, 8-day pacing — the answer key for winning.
- [`02-organizer-strategy.md`](knowledge-base/02-organizer-strategy.md) — Casper Association org profile, Manifest nine-initiative roadmap, ranked KPIs — what the organizer wants, who decides, how to frame ClearVault.
- [`03-sponsors-partners.md`](knowledge-base/03-sponsors-partners.md) — Sponsor/judge motivation map (Halborn, Allium, NOWNodes, Association, VC/media), BVSS requirements, CEP-88 event strategy, in-kind prize paths.
- [`04-tech-stack.md`](knowledge-base/04-tech-stack.md) — Complete build-reference: x402 facilitator, MCP servers, Odra contracts, CSPR.cloud APIs, casper-js-sdk v5, testnet endpoints. **Read this first when coding.**
- [`05-x402-strategy.md`](knowledge-base/05-x402-strategy.md) — x402 protocol mechanics, Casper facilitator, transaction-volume strategy, security attack classes, RWA x402 economics.
- [`06-competitive-landscape.md`](knowledge-base/06-competitive-landscape.md) — 52 BUIDLs by saturation, 4 frontrunners + weaknesses, white-space map, cross-hackathon win patterns, demo-video formula, 12 failure modes.
- [`07-domain-sota.md`](knowledge-base/07-domain-sota.md) — State of the art for agentic AI / DeFi / RWA: benchmarks, failure data, Casper gap analysis, six ranked build pairings.
- [`08-winning-playbook.md`](knowledge-base/08-winning-playbook.md) — Score-max playbook: effective-weight scoring, dual-path strategy, per-criterion checklists, 4 gold-standard artifacts, 8-day battle plan, risk register.
- [`09-idea-tournament.md`](knowledge-base/09-idea-tournament.md) — Idea tournament results + final ClearVault decision: 16-candidate scoring, finalist stress-tests, binding de-risk scope, pivot plan.
- [`10-gtm-impact.md`](knowledge-base/10-gtm-impact.md) — GTM execution kit: brand/socials, 8-day posting cadence, landing page copy, roadmap, on-chain metrics, vote strategy, media kit, VC narrative — for criteria #7 and #8.

ClearVault build artifacts (specs, blueprints, scripts) referenced by the strategy live alongside the knowledge base; the canonical product spec and technical blueprint mirror `04-tech-stack.md` and `09-idea-tournament.md`.

## When Building

1. **Read first:** `knowledge-base/04-tech-stack.md` (the implementation layer — every endpoint, version, command) and the ClearVault winning thesis / `knowledge-base/09-idea-tournament.md` (why we win, what the binding scope is). Skim `08-winning-playbook.md` for per-criterion targets.
2. **Hour 1, Day 1 — lock Builder-Merit:** deploy a 30-line Odra counter to testnet, capture the deploy hash, paste it in the README. Nothing else starts until this hash exists. Submit a skeleton BUIDL same day (approval latency 24–48h).
3. **Day-1 hard validations (before any application code):**
   - `GET /supported` on `https://x402-facilitator.cspr.cloud` — confirm the CEP-18/WCSPR token is on the supported list. This is the single hardest blocker; 24–48h onboarding lead time if missing.
   - Deploy a minimal CEP-18 token with a one-line `canTransfer` hook and fire one successful `transfer_with_authorization` settlement — proves the cross-contract calling convention + x402 round-trip.
   - If either fails past the resolution window → execute the CasperShield pivot (see binding scope).
4. **Cut ZK to roadmap.** Never claim ZK as a current feature in the demo (it is a Halborn-judge credibility landmine — see VaultGuard's elimination). Ship the ERC-3643-inspired SanctionsScreen attestation instead.
5. **x402 must be load-bearing**, not decorative — the agent must be unable to function if payment does not settle. Maximize visible settlements on CSPR.live.
6. **Closed agentic loop, no human per step** (C3 hard gate). Poll `GetTransaction` until `execution_result.Success`, not mempool appearance.
7. **All 5 IBW pillars present:** Odra + CSPR.click + CSPR.cloud + MCP + x402. Missing any signals you skipped the curriculum.

## Conventions

- **Paths:** always use absolute paths; the repo root is `/Users/danish/casper`.
- **Chain string:** exactly `casper-test` — any mismatch is silently rejected.
- **Git:** first commit on/after June 1; commit incrementally (15–20+ commits), never a single dump. Branch before committing on a default branch; commit/push only when asked.
- **Security dialect:** use **BVSS** (not CVSS); mitigate Casper patterns CSPR-021/022/023/027; AuthZ check `self.env().caller() == owner` on every state-changing entry point.
- **Events:** emit rich CEP-88 native events on every state change (feeds Allium + DefiLlama + the live dashboard counter).
- **Manifest mirror:** never say "we use Casper" — say "we prove the machine economy Casper is building." Reuse Steuer's verbatim phrases ("frictionless for users, trusted by institutions, native for machines"; "agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR").
- **x402 hygiene:** `exact` scheme, `x402Version: 2`, `Authorization: <UUID>` (no "Bearer"), `extra.name="Wrapped CSPR"` matching the CEP-18 EIP-712 domain, account hash format `00<64 hex>`, asset = 64-char hex with NO `hash-` prefix.
- **Reports:** do not scatter summary/findings `.md` files — return findings directly. The knowledge base is the single source of truth; update the relevant numbered doc rather than creating new ones.
- **Sponsors named in README/demo:** Halborn (audit-ready, next step a Halborn review), Allium (CEP-88 stream + DefiLlama adapter), NOWNodes (route all RPC through `casper.nownodes.io` + live metrics panel).
