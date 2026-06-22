# 11 — The Winning Thesis: ClearVault (Master Synthesis)

> The capstone document. Everything below is the authoritative, de-duplicated plan to win the Casper Agentic Buildathon 2026 with ClearVault. It synthesizes the executive thesis, product spec, technical blueprint, 8-day plan, KPI instrumentation, demo/pitch, vote campaign, and risk register into one coherent reference.

---

## Why We Win

ClearVault is the only submission in a 52-BUIDL field whose *every demo action* is a KPI the Casper Association is paying $100,000 to generate, and whose architectural moat — the on-chain `SpendPolicy` contract — is the literal language of Michael Steuer's buildathon spec ("agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR"). An autonomous two-agent LangGraph orchestrator operates a real ERC-4626 WUSDC/sCSPR vault, gates every deposit and transfer through an ERC-3643-style on-chain compliance hook, pays per-query for data and compliance via x402, and is permanently bounded by an on-chain spending policy — zero human in the loop. By construction it moves both of the Association's top-2 publicly missing metrics at once: x402 transaction volume (structural, thousands of settlements/day) and DefiLlama TVL (real, Allium-attributable). The win is engineered to land on the Association-discretion half of the hybrid jury by design, with the community vote as upside, not foundation.

### Quick Facts

| Field | Value |
|---|---|
| **Project** | ClearVault — Autonomous Compliant RWA Vault + x402 Data Marketplace |
| **Tournament result** | Won the WF9 idea tournament, 83/100 (runner-up CasperComply 81; pivot CasperShield 76) |
| **The moat** | On-chain `SpendPolicy` — per-call / per-day / whitelisted-contract spending caps for the agent (Steuer's verbatim spec) |
| **KPI fusion** | x402 volume (4 x402-gated MCP servers + 60s loop → 4,320–7,200 settlements/day) + DefiLlama TVL (ERC-4626 vault on sCSPR/WiseLending) |
| **Deadline** | 2026-07-01 00:00 UTC (~8 days from 2026-06-22); final BUIDL submit target Jun 27; vote sprint Jun 28–30 |
| **Chain / stack** | `casper-test`; Odra 2.8.1 (Rust) contracts; CSPR.cloud APIs; LangGraph 2-agent loop; React + CSPR.click |
| **x402** | `exact` scheme, `x402Version: 2`, WCSPR on `casper:casper-test`; facilitator `https://x402-facilitator.cspr.cloud` |
| **Win-paths** | Path A (PRIMARY): jury merit + Association discretion via KPI-fusion. Path B (UPSIDE): top-3 CSPR.fans community vote via live x402 counter |
| **Pivot** | CasperShield (parametric DeFi insurance) ONLY if Day-1 x402/CEP-18 validation fails and cannot be resolved in time |
| **Prize pool** | $150k = $30k cash + $100k x402 facilitator credits + $20k in-kind (Halborn/Allium/NOWNodes) |

---

## 1. Executive Thesis

### 1.1 The Core Claim

The Casper Association's judging is hybrid: community votes on CSPR.fans plus Association discretion to advance "high-impact teams whose ideas contribute to long-term growth." That discretion clause exists for exactly one reason — to surface the project that most credibly moves the Manifest's institutional KPIs even if crowd votes scatter. ClearVault is engineered to win on both halves simultaneously, but it wins on the Association-discretion half by design. The Association's two most publicly cited missing metrics are (1) x402 transaction volume and (2) DefiLlama TVL. No other finalist creates both in a single coherent loop. ClearVault does — structurally, not as a bolt-on.

### 1.2 The KPI Fusion Argument

| Organizer KPI | ClearVault Mechanism | Volume / Visibility |
|---|---|---|
| **x402 volume (KPI #1)** | x402-gated MCP servers (PriceOracle, SanctionsScreen; +CreditScore, ZKCredential on roadmap) consumed by a 60-second agent loop | 3–5 settlements/cycle = 4,320–7,200 settlements/day in a pre-submission stress run; every settlement buys a real data input the agent consumes — zero wash-trading |
| **DefiLlama TVL (KPI #2)** | Real ERC-4626-style vault locking WUSDC/sCSPR; sCSPR yield via WiseLending (live on testnet, Halborn-audited) | TVL surfaces on DefiLlama via Allium CEP-88 event stream; adapter PR submitted Day 7 |
| **Live on-chain proof** | 50-transfer stress test by Day 6 = 100+ independently inspectable settlements on CSPR.live | Verifiable tx hashes; no "trust our screenshot" demos |
| **ERC-3643 / RWA compliance** | On-chain ComplianceModule with `canTransfer` hook, IdentityRegistry, SanctionsScreen attestation MCP | Phase 1 buildable today, no protocol changes; maps to the $28B ERC-3643 market |
| **Media / narrative** | Live ticking x402 counter in React dashboard; CSPR.click social login (kills 68% wallet abandonment) | Single shareable artifact for @Casper_Network amplification |

The runner-ups lose on exactly this axis: CasperComply (81) gates a transfer but creates no TVL; ClearLend (79) breaks on the missing-stablecoin problem; ClearPath (78) has no documented precedent for smart-contract-as-x402-client; VaultGuard (77) ships the same vault pattern with a ZK-honesty framing that is a landmine in front of a Halborn judge (on-chain Groth16 verify costs ~2,324 CSPR, making the "$0.001/attestation" claim indefensible). None create both KPIs simultaneously. ClearVault does, at higher feasibility than any of them.

### 1.3 The Moat: SpendPolicy

ClearVault's genuinely uncontested ground is the **on-chain `SpendPolicy` contract** enforcing per-call, per-day, and whitelisted-contract spending caps for the autonomous agent. This is Steuer's literal buildathon spec, verbatim. No other finalist ships bounded autonomy enforced at the *contract* layer rather than the application layer. The SpendPolicy is Manifest Initiative #8 (Smart Accounts with scoped spending limits) instantiated today, in Odra/WASM, demonstrably on-chain. It transforms a black-box agent into an auditable economic actor — the single property that makes institutional RWA vaults viable with AI operators.

### 1.4 Mapped to All 8 Jury Criteria

| # | Criterion | ClearVault's Position |
|---|---|---|
| 1 | **Technical Execution** | 4 Odra contracts + 2 live x402 Express servers + LangGraph 2-agent loop, all integrated and stress-tested. De-risked scope ships complete, not stubbed. |
| 2 | **Innovation** | Three verifiable Casper firsts: (a) first autonomous compliance-gated ERC-4626 vault; (b) first on-chain `SpendPolicy` bounded-autonomy contract; (c) first multi-stream x402 data marketplace consumed by an AI agent. |
| 3 | **Use of AI / Agentic** | Full observe-pay-decide-execute-attest loop, zero human approval per step. Two concurrent LangGraph agents; SpendPolicy enforces caps on-chain so the agent literally cannot exceed its mandate. Deterministic HITL escalation cited to arXiv:2601.04583 L3. Steuer's "agents that transact, not chatbots" delivered exactly. |
| 4 | **Real-World Applicability (DeFi/RWA)** | Attacks the documented ~92% RWA illiquidity gap. Pay-per-query compliance via x402 = 10–100x cost reduction vs $500–$30k/yr subscription oracles. Real WUSDC/sCSPR TVL is DefiLlama-attributable. Maps to $16T RWA / $28B ERC-3643. |
| 5 | **UX / Design** | CSPR.click social login (~2h work) kills the 68% wallet-abandonment rate — highest UX ROI per hour. Live x402 counter is the shareable artifact. Weakest axis; the de-risk plan specifically funds it. |
| 6 | **Working Smart Contracts** | Verifiable testnet tx hashes by Day 6; 50-transfer stress test produces 100+ on-chain settlements judges independently inspect on CSPR.live. Audit-ready Halborn-style posture (no known WASM vulns). |
| 7 | **Long-Term Launch Plans** | Post-buildathon credit-burn loop (external agents pay live x402 servers with $100k credits); Accelerate Grant path documented; mainnet timeline + DefiLlama adapter PR = institutional continuity signal. |
| 8 | **Long-Term Impact** | Moves both top KPIs at once; advances Manifest Initiatives #3 (ERC-3643) and #8 (Smart Accounts) simultaneously; rides MiCA/FATF/eIDAS-2 tailwinds; SpendPolicy pattern is reusable by any Casper agent project. |

### 1.5 Mapped to Both Win-Paths

**Path A — Jury Merit + Association Discretion (PRIMARY).** The Association can advance projects on strategic KPI alignment regardless of vote rank. ClearVault's argument is unambiguous: it is the single submission that demonstrably puts Casper on DefiLlama and generates thousands of verifiable x402 settlements. Sponsor fit reinforces this — Halborn gets the SpendPolicy + arXiv-cited mitigations + audit-ready Odra; Allium gets a dense CEP-88 TVL event stream; NOWNodes gets sustained 60-second polling RPC load.

**Path B — Community Vote (UPSIDE).** The plain-language hook: *"An AI agent manages a Casper DeFi pool, checks every depositor is compliant, and pays for its own data in real time — watch it happen live on CSPR.live."* The ticking x402 counter is the shareable artifact; mobilization begins Day 1. Critically: if community votes consolidate elsewhere, Path A still wins. That is the strategic point of choosing the KPI-fusion build over the pure-narrative CasperShield.

### 1.6 The Strategic Bottom Line

We are not betting on the most exciting demo or the cleverest cryptography. We are betting on the one project whose every demo action is a KPI the organizer is paying $100,000 to generate, whose moat is the literal language of the buildathon spec, and whose de-risked scope ships clean on-chain proof in 8 days. In Steuer's framing: ClearVault does not *use* Casper — it *proves the machine economy* Casper is building.

---

## 2. The Product (ClearVault Spec)

### 2.1 System Overview

ClearVault is a fully autonomous DeFi vault in which a two-agent LangGraph orchestrator operates the vault, funds its own decision-making by paying for data and compliance checks per-query via x402, and is permanently bounded by an on-chain `SpendPolicy`. No human approves individual transactions. The compliance gate is enforced at the smart-contract layer, not the application layer. Every agent action produces a verifiable on-chain transaction hash.

### 2.2 Product Loop (one 60-second cycle)

```
[DataAgent]
    │  1. fetchWithPayment → PriceOracle MCP (x402 ~$0.001 WCSPR)
    │  2. fetchWithPayment → SanctionsScreen MCP (x402 ~$0.001 WCSPR)
    ▼
[ComplianceAgent]
    │  3. Evaluates price + sanctions result
    │  4. Calls IdentityRegistry.is_verified(depositor)
    │  5. Calls ComplianceModule.can_transfer(from, to, amount)
    ▼
[Deterministic Rebalancer (script, not LLM)]
    │  6. If ratio off-target: ClearVaultCore.rebalance()
    │     → vault calls sCSPR (WiseLending) stake/unstake
    ▼
[SpendPolicy — on-chain gate, checked before every value-moving call]
    │  7. Enforces per-call cap, daily cap, whitelisted contracts only
    ▼
[CSPR.live / DefiLlama]
    │  8. Every transfer, stake, and x402 settlement lands on-chain
    │     → 100+ CSPR.live tx hashes after the 50-transfer stress test
```

### 2.3 On-Chain Contracts (Odra 2.8.1, Rust, `casper-test`)

Four contracts, each `#[odra::module]`, `odra_cfg_is_upgradable = true`, with CEP-88 events on every state-changing entry point and unique error-discriminant ranges (Registry 1–9, Token 10–19, Compliance 20–29, SpendPolicy 30–39). Tested via `cargo odra test` (OdraVM) then `cargo odra test -b casper` (real WASM engine). Install gas budget 400–500B motes; `env.set_gas()` before every livenet call.

**1. ClearVaultCore** — ERC-4626-style vault. Holds WUSDC/sCSPR, mints/burns CVT shares, routes idle assets to WiseLending for sCSPR yield, and enforces the compliance hook on every `deposit`/`withdraw`/`transfer`. `canTransfer` is a cross-contract call into ComplianceModule; revert is atomic. `rebalance` checks SpendPolicy before every WiseLending interaction (agent-only). Events: `Deposit`, `Withdraw`, `Rebalance`, `ComplianceBlocked`.

**2. SpendPolicy (the moat)** — On-chain per-call cap, per-day cap (rolling 24h via `block_time / 86_400_000`), and whitelisted-contract allowlist for the agent's key. Every agent-initiated value-moving call passes `check_and_record` first; any violation reverts the entire transaction — the vault cannot be drained by a runaway agent. Second defense layer: even within caps, the agent can only call pre-approved contracts. Events: `SpendRecorded`, `CapViolation`, `ContractWhitelisted`.

**3. IdentityRegistry** — Tracks which account hashes passed off-chain KYC/AML. The ComplianceAgent is the only writer. `register_identity`, `revoke_identity`, `is_verified` (returns `verified && !revoked`), `get_country`. Events: `IdentityRegistered`, `IdentityRevoked`.

**4. ComplianceModule** — The ERC-3643-inspired transfer gate, called synchronously by ClearVaultCore. `can_transfer(from, to, amount)` returns `(bool, reason)`: requires `IdentityRegistry.is_verified(from)`, a fresh sanctions attestation (`sanctions_attestation[from] + ttl ≥ now`), non-blocked jurisdiction, and `amount ≤ max_transfer_amount`. `record_sanctions_clear` (compliance-agent-only) timestamps a clean screen. Events: `SanctionsClearRecorded`, `TransferBlocked`.

### 2.4 x402 MCP Resource Servers

Both are TypeScript/Express using `@make-software/casper-x402` + `@x402/express`. Both use `scheme: "exact"`, `x402Version: 2`, WCSPR on `casper:casper-test`. CORS exposes `PAYMENT-REQUIRED` / `PAYMENT-RESPONSE` and accepts `Payment-Signature`.

- **PriceOracle (port 4001/4021):** Serves WUSDC/CSPR and sCSPR/WCSPR price + vault NAV. DataAgent calls every cycle. ~0.001 WCSPR/call. Generates 2 settlements/cycle (WCSPR/USD + sCSPR/WCSPR).
- **SanctionsScreen (port 4002/4022):** ComplianceAgent calls before writing `record_sanctions_clear`. Fetches account transfer history from CSPR.cloud REST, checks a hard-coded OFAC-format blocklist, returns a server-signed clean/flagged attestation. Target latency <1s including ~400ms x402 settlement.

The x402 settlement path per request: agent `GET`s → receives 402 + `PAYMENT-REQUIRED` → EIP-712-signs a `TransferWithAuthorization` for the amount → retries with `PAYMENT-SIGNATURE` → server `POST`s `/verify` then `/settle` → facilitator broadcasts `TransactionV1` calling WCSPR `transfer_with_authorization` → server returns 200 + `PAYMENT-RESPONSE` + body.

### 2.5 Two-Agent LangGraph Orchestrator

Python 3.12, LangGraph 0.2.x, `anthropic` SDK, `casper-js-sdk` (via subprocess shim) for tx building, `@make-software/casper-x402` for the x402 client. A single process runs a 60-second tick loop. **Rebalancing is deterministic (a pure Python function), not a third LLM node** — LLM reasoning is reserved for anomaly detection and compliance narratives.

Graph: `START → DataAgent (x402 price fetches) → ComplianceAgent (x402 sanctions screen + on-chain attestations) → Rebalancer (deterministic; SpendPolicy.check_and_record then ClearVaultCore.rebalance) → Monitor (CSPR.cloud WS contract-events, dedup by event_id, enqueue new depositors) → END → sleep 60s → loop`.

**HITL escalation (arXiv:2601.04583 L3):** the agent auto-executes within SpendPolicy caps and escalates (pauses vault + Telegram alert) on: price deviation >10% in one cycle; daily-cap utilization >80%; two consecutive `can_transfer` failures for the same account; or any `check_and_record` revert (hard stop — vault already paused).

### 2.6 Data & Value Flow (deposit path)

User (CSPR.click social login) → `ClearVaultCore.deposit` → cross-contract `ComplianceModule.can_transfer` → `IdentityRegistry.is_verified` + fresh sanctions check → if compliant, transfer WUSDC + mint CVT + emit `Deposit` → CSPR.cloud Streaming WS picks up the event → Monitor enqueues the depositor for next-cycle re-screen. Every stake updates vault TVL → Allium CEP-88 stream → DefiLlama.

**Transaction density per 50-transfer stress test:** 50 deposits × (compliance check + identity register) = 100 vault txs; 50 cycles × 3 x402 settlements = 150 x402 txs; 50 rebalances × 2 txs = 100 rebalancer txs. **Minimum 350 verifiable on-chain tx hashes on CSPR.live.**

### 2.7 React Dashboard

React 19 + Vite, CSPR.click v2.1.0 social login (Google/Apple via Web3Auth MPC — no seed phrase), WebSocket to CSPR.cloud Streaming. Panels: Vault Stats (assets, shares, NAV/share, sCSPR %); **Live x402 Counter** (the shareable hook); Agent Activity Log (every action with a CSPR.live deep-link); SpendPolicy Gauge (per-call / daily / remaining — visual proof of bounded autonomy); Compliance Queue.

---

## 3. Technical Blueprint

### 3.1 Repo Layout

```
clearvault/
├── contracts/          # Odra (Rust) — 4 contracts + bin/deploy.rs (livenet)
├── x402-servers/       # price-oracle/ + sanctions-screen/ (Express + casper-x402)
├── agent/              # LangGraph graph.py + nodes/ + x402_client.ts + casper_tx.ts
├── dashboard/          # React 19 + Vite + CSPR.click
├── scripts/            # stress_test.py + defillama-adapter
└── .env.casper-test    # ODRA_CASPER_LIVENET_* + CSPR_CLOUD_API_KEY
```

### 3.2 Toolchain & Prerequisites

```bash
rustup target add wasm32-unknown-unknown
brew install wabt binaryen           # wasm-strip, wasm-opt
cargo install cargo-odra --locked
cargo install casper-client          # v5.0.1
casper-client keygen ./keys          # pre-generate 5–10 keypairs (faucet is one-shot)
export CSPR_CLOUD_API_KEY="<uuid>"   # one key unlocks REST, WS, MCP, facilitator auth
```

### 3.3 Pinned Dependency Versions

| Dependency | Version | Notes |
|---|---|---|
| Odra | 2.8.1 | pin across all sub-crates |
| Rust toolchain | nightly-2026-01-01 | `rust-toolchain` file |
| casper-types | 6.0.1 | do NOT mix with client crate's 7.x |
| casper-js-sdk | 5.0.12 | use `RpcClient`/`SseClient`; `TransactionV1`/`putTransactionV1`; no `waitForDeploy` |
| @make-software/casper-x402 | 1.0.0 | x402 client + server |
| @x402/core | 2.15.0 | transitive |
| @casper-ecosystem/casper-eip-712 | 1.2.1 | WASM-compatible EIP-712 |
| @make-software/csprclick-ui | 2.1.0 | React wallet/social login |
| LangGraph | 0.2.x | agent orchestrator |

`[profile.release]`: `lto = true`, `codegen-units = 1`, `opt-level = "z"`, `strip = true` — then `wasm-strip` + `wasm-opt -Oz` to keep each contract under the 750,000-byte install lane max.

### 3.4 Contract Build, Test, Deploy

```bash
cargo odra test            # OdraVM fast path (no node, no gas)
cargo odra test -b casper   # real WASM engine
cargo odra build -b casper  # → wasm/*.wasm
wasm-strip wasm/*.wasm
cargo run --bin deploy --features livenet   # deploy order: IdentityRegistry → ComplianceHook → SpendPolicy → ClearVaultCore
```

Deploy `.env`: `ODRA_CASPER_LIVENET_NODE_ADDRESS=https://node.testnet.cspr.cloud`, `ODRA_CASPER_LIVENET_EVENTS_URL=https://node-sse.testnet.cspr.cloud/events/main` (must end in `/events/main` or the watcher hangs), `ODRA_CASPER_LIVENET_CHAIN_NAME=casper-test`. Gas floors: install 300–500B motes; state writes ≥2,500,000,000 motes (Condor floor); `env.set_gas()` before every livenet call (Odra issue #546, still required in 2.8.1).

### 3.5 x402 Server Configuration

Shared env: `FACILITATOR_URL=https://x402-facilitator.cspr.cloud`, `CAIP2_CHAIN_ID=casper:casper-test`, `ASSET_PACKAGE=3d80df21ba4ee4d66a2a1f60c32570dd5685e4b279f6538162a5fd1314847c1e` (WCSPR, 64-char hex, NO `hash-` prefix, decimals 9), `ASSET_NAME=Wrapped CSPR`, `PAYEE_ADDRESS=00<64-hex>`. Express middleware registers the asset, sets `payTo`/`amount`/`maxTimeoutSeconds`, and passes `extra.name`/`extra.version` matching the CEP-18 EIP-712 domain exactly.

**Casper-specific x402 field formats (must be exact):** `x402Version: 2`; `scheme: "exact"`; `network: "casper:casper-test"`; `from/to/payTo` = `00` + 64-char account hash (66 chars); `nonce` = 64-char hex (32 random bytes, unique per payment); `signature` = 130-char hex; `extra.name = "Wrapped CSPR"`; `extra.version = "1"`; `validAfter = now - 600`; `validBefore = now + maxTimeoutSeconds`. **The Casper EIP-712 domain uses `chain_name` + `contract_package_hash`, NOT EVM `chainId` + `verifyingContract`** — a mismatch returns `invalid_signature`.

### 3.6 MCP Wiring

```bash
claude mcp add-json cspr_cloud --scope project \
  '{"type":"http","url":"https://mcp.testnet.cspr.cloud/mcp","headers":{"X-CSPR-Cloud-Api-Key":"${CSPR_CLOUD_API_KEY}"}}'
claude mcp add-json cspr_trade --scope project \
  '{"type":"http","url":"https://mcp.cspr.trade/mcp"}'   # keyless, 24 DeFi tools
```

For agent write ops, run the local stdio Casper MCP with a fail-closed `policy.yaml` mirroring the on-chain SpendPolicy (allowlist + `per_transaction_limit_cspr` + `daily_limit_cspr`). Do NOT use `--transport sse` (removed in v3.0.0); contract named keys are not queryable via MCP.

### 3.7 Key Endpoints

| Endpoint | Auth | Purpose |
|---|---|---|
| `https://x402-facilitator.cspr.cloud/supported` | `Authorization: <UUID>` (no "Bearer") | Day-1 validation: confirm WCSPR is supported |
| `…/verify` · `…/settle` · `…/health` | same | validate / broadcast / uptime |
| `https://api.testnet.cspr.cloud/rates/1/latest` | same | CSPR/USD price feed |
| `wss://streaming.testnet.cspr.cloud/contract-events?contract_package_hash={hash}` | same | live vault events (dedup by `deploy_hash`/`event_id`) |
| `https://node.testnet.casper.network/rpc` | none | public node (port 7777 via sidecar) |
| `https://node-sse.testnet.cspr.cloud/events/main` | `Authorization` | reliable SSE |
| `https://testnet.cspr.live` | — | explorer; faucet at `/tools/faucet` (1,000 CSPR, one-shot) |

Testnet feePayer: `81d557c9dcaadea97c34d79bf7b6af07aa9d760e5dd1aabf78a45fb39e072c3a`.

### 3.8 Critical Pitfalls

- `invalid_signature` → `extra.name`/`extra.version` must match the CEP-18 EIP-712 domain; Casper uses `chain_name` + `contract_package_hash`.
- `env.set_gas()` before every Odra livenet call (state writes ≥2.5B motes, installs 400B).
- SSE URL must end in `/events/main`, not `/events`.
- Chain name must be exactly `casper-test` (mismatch silently rejected at the acceptor).
- Faucet is one-shot per account — pre-generate 5–10 keypairs or email `casper-testnet@make.services`.
- x402 free tier is only 25/month testnet — use sponsored buildathon facilitator access.
- WASM >750KB install lane max — apply LTO + `opt-level="z"` + `wasm-strip` + `wasm-opt -Oz`.
- Use `TransactionV1` / `put-transaction`, not the deprecated Deploy model.

---

## 4. 8-Day Build Plan (Jun 22 → Jun 30)

**North star:** the first autonomous, compliance-gated DeFi vault on Casper, zero human in the loop. **Deadline:** 2026-07-01 00:00 UTC. **Final BUIDL submit:** Jun 27. **Vote sprint:** Jun 28–30.

| Day | Theme | Build Milestones | Vote / Submission Gates | Pass/Fail Gate |
|-----|-------|-----------------|------------------------|----------------|
| **D1 (Jun 22)** | Lock eligibility + validate blockers | (1) Deploy 30-line Odra counter → capture hash → README (hour 1, before anything else). (2) `GET /supported` → confirm WCSPR listed; register if not (24–48h SLA). (3) Deploy minimal CEP-18 + one-line `canTransfer` hook; fire one successful transfer. (4) Scaffold repo (first commit ≥ Jun 1). | Submit skeleton BUIDL (starts 24–48h approval clock). Email `ecosystem@casper.network` for custom CSPR.fans task. Create X + Telegram; onboard 5–10 supporters through 10k-fan-point tasks. | **Builder-Merit LOCKED** (deploy hash exists); x402 CEP-18 support confirmed OR registration submitted. |
| **D2 (Jun 23)** | Architecture freeze + scaffolding | Freeze 4-contract system; scaffold all four with error discriminants + CEP-88 event stubs; `is_upgradable = true`. Wire Node backend (`casper-js-sdk@5.0.12` behind a proxy). Bootstrap 2 x402 server stubs from the casper-x402 template (resource-URL binding in the EIP-712 struct). | DM top-20 validators (already wallet-connected, likely >10k points). One post each in Casper Discord + Telegram. Frame every ask as "earn CSPR." | Scope frozen in writing; no new features after this. |
| **D3 (Jun 24)** | Deploy contracts + wire x402 | Deploy all 4 via `TransactionV1` (`env.set_gas()` each). `cargo odra schema` → commit ABI. Both x402 servers return real 402 + valid EIP-712 header. Complete one full facilitator handshake round-trip; record the settlement hash. | Confirm custom task live; activate referral chains; first call-to-vote with BUIDL link. | All 4 contracts live with explorer links; one captured x402 settlement hash. |
| **D4 (Jun 25)** | Close the autonomous loop | LangGraph DataAgent + ComplianceAgent; rebalancing deterministic. Loop closed: perceive → pay (x402) → reason → act → verify (`GetTransaction` until `execution_result.Success`) → loop. SpendPolicy enforcement on every call. Halborn hardening: caller-check AuthZ on every entry point, zero-address/zero-amount rejection, idempotency lock on `pay_id`, PayTo allowlist, nonce dedup. Run CasperSecure V6.0; write SECURITY.md (BVSS for CSPR-021/022/023/027). ≥8 unit tests; add `cargo audit` + `clippy -D warnings` to CI. | Referral chains active. Post first autonomous-loop clip tagging @Casper_Network + @mssteuer. | Loop runs ≥60s with no human intervention; ≥50 settlements on CSPR.live. |
| **D5 (Jun 26)** | Stress test + WASM opt + UX | Run the 50-transfer stress test (10-keypair harness) → **100+ visible settlements on CSPR.live**. WASM opt pass (<750KB each). Frontend (≤4h): CSPR.click social login, live x402 counter, Action Audit Log (hyperlinked hashes), Intent Preview, SpendPolicy gauge; gate "Confirmed" on a real `TransactionProcessed` WS event (never `setTimeout`). Deploy real-domain landing page. Allium: emit rich CEP-88 events; wire Allium TVL dashboard with a visible Explorer query URL. | Post 30s demo teaser (live counter ticking). Second validator DM pass. | 100+ settlements on CSPR.live; frontend deployed. |
| **D6 (Jun 27)** | Demo video + final submission | Record demo (2:45–3:00, OBS 1080p, external mic, NO AI/TTS). Centerpiece uncut 0:35–1:10. Upload **Unlisted**, verify in incognito. README hardening (Deployed Contracts table, KPI table, SECURITY.md, 3-phase roadmap, 15–20+ commits). DoraHacks BUIDL: dual-audience copy + per-sponsor H2 sections (Halborn/Allium/NOWNodes each with screenshot + snippet + link). | **Submit FINAL BUIDL.** Announce across all channels. Frees D7–D8 for votes. | Final BUIDL submitted; demo live + verified; README complete with all 4 deploy hashes. |
| **D7 (Jun 28)** | DefiLlama PR + vote sprint 1 | Submit DefiLlama TVL adapter PR (work email, not Gmail). Generate +100 txns (bug fixes only). Route remaining RPC through `casper.nownodes.io`; add live RPC metrics panel. | 2 posts/day (9am + 8pm UTC); Twitter Space / Telegram voice demo; ask 3–5 ecosystem accounts to RT. | DefiLlama PR submitted (URL captured). |
| **D8 (Jun 29–30)** | Freeze + final push | Build frozen; no BUIDL edits after 22:00 UTC Jun 30; buffer only for critical regressions. | Leaderboard-reset urgency messaging; DM everyone who engaged but hasn't voted; 3 timed posts Jun 30. | **Hard stop: 2026-07-01 00:00 UTC.** |

**Irreducible MVP (must work end-to-end by Day 6):** ClearVaultCore + SpendPolicy + IdentityRegistry + 2 live x402 servers + 2-agent LangGraph loop (≥60s autonomous) + 50-transfer stress test producing ≥100 CSPR.live settlements.

**Effort allocation:** D1 validations 10% · D2–D3 contracts + x402 25% · D4–D5 agent loop + stress + UX 35% · D6 demo + README + submit 20% · D7–D8 DefiLlama + votes 10%.

---

## 5. KPI Instrumentation & Proof

**Objective:** make x402 settlement volume and DefiLlama-attributable TVL impossible for judges to miss. Every number on-chain, verifiable by link, visible without login. The forcing function: a judge who has not read the README must be able to independently confirm every core claim.

### 5.1 x402 Settlement Volume

Every settlement produces a `transferWithAuthorization` deploy on the CEP-18 contract via the facilitator, with a unique hash at `cspr.live/deploy/<hash>`. Emit a `X402Settlement` CEP-88 event inside SpendPolicy on every approved spend, carrying `pay_id`, `payer`, `payee`, `amount_motes`, `service_tag` (`PriceOracle`/`SanctionsScreen`/`AlliumFeed`/`ComplianceAgent`), `deploy_hash`, `timestamp`, `daily_total_after`, `cap_remaining`. This is the canonical ledger; Allium indexes it.

**Allium verification query** (include the Explorer URL in the BUIDL page under "Allium Data Integration"):

```sql
SELECT date_trunc('hour', timestamp) AS hour, service_tag,
       COUNT(*) AS settlements, SUM(amount_motes)/1e6 AS usdc_volume,
       COUNT(DISTINCT payer) AS unique_payers
FROM casper.events
WHERE topic = 'X402Settlement' AND contract_hash = '<SpendPolicy_hash>'
GROUP BY 1,2 ORDER BY 1 DESC;
```

**Stress test** (`scripts/stress_test.py`): 50 cycles, each producing PriceOracle + SanctionsScreen (+AlliumFeed + canTransfer) settlements = 200+ x402 settlements minimum. Output `stress_test_results.json` (run_id, network, cycles, settlement count, total paid, array of `cspr.live` links, Allium query URL, NOWNodes RPC call count, settlements/min) — linked from the BUIDL page as a static proof artifact. 2s between calls stays within the 100 req/min facilitator limit.

**Live dashboard counter** updates every 10s via WS, broken down by service tag, with a "view latest tx" `cspr.live` deep-link — the "uncanny autonomy" clip.

**Day-6 thresholds:** ≥100 settlements (target 500+); 2 servers operational; CEP-88 events confirmed indexed by Allium.

### 5.2 DefiLlama TVL

**Attributable TVL** = WUSDC deposited into ClearVaultCore (ERC-4626 `totalAssets()`) + fair-value of sCSPR positions at spot. Emit `VaultStateUpdate` CEP-88 events on every deposit/withdraw/rebalance (`total_assets_wusdc`, `scspr_balance`, `scspr_price_wusdc`, `tvl_usd_e6`, `shares_outstanding`, `nav_per_share`, `block_height`, `timestamp`).

**DefiLlama adapter** (`projects/clearvault/index.js`, PR to `DefiLlama/DefiLlama-Adapters` by Day 7): `casper.tvl` reads `totalAssets` + sCSPR holdings × oracle spot price, methodology documented. This directly resolves Allium's documented note that "Casper TVL was not calculable on DefiLlama" — a partnership-ROI proof point for Allium's BD team.

**Public Allium Explorer dashboard** (URL in BUIDL page): TVL over time, deposit/withdraw flows, NAV/share (yield accrual), x402 cost-per-rebalance, active depositor count.

**Day-7 thresholds:** adapter PR submitted; testnet TVL ≥$10 (target $100+); `VaultStateUpdate` events confirmed indexed; NAV/share >1.0 after 24h yield; Allium dashboard public.

### 5.3 NOWNodes RPC Instrumentation

Display session call count, avg latency (<80ms target), WSS uptime, error rate in the dashboard. Each loop logs `nownodes_calls += 1` per chain read; 50 cycles × ~17 calls ≈ 850 calls, matching the proof log. Screenshot to `/proofs/nownodes_metrics.png`.

### 5.4 Proof Artifacts (all linked from BUIDL page)

`stress_test_results.json`; CSPR.live SpendPolicy contract page; a README table of 100 deploy links; Allium `X402Settlement` query; Allium TVL dashboard; DefiLlama adapter PR; NOWNodes metrics screenshot; live dashboard URL. The goal: proof so dense and cross-referenced that skepticism requires more effort than acceptance.

### 5.5 KPI Gate Schedule

| Day | Gate | Blocking? |
|---|---|---|
| D1 | `GET /supported` returns 200 + CEP-18 listed | Yes — else pivot |
| D3 | First live testnet settlement, hash on CSPR.live | Yes — else descope to 1 server |
| D5 | ClearVaultCore deployed, first `VaultStateUpdate` event | Yes — else TVL KPI fails |
| D6 | Stress test: 100+ settlements in proof JSON | Yes — else x402 KPI fails |
| D7 | DefiLlama PR + Allium dashboard live | Soft |
| D8 | Dashboard live (counter + TVL + CSPR.click) | Soft — static proof suffices |

---

## 6. Demo & Pitch

### 6.1 Demo Video (target 2:45–3:00)

**Production:** OBS 1080p, external mic, no AI/TTS (a verbal stumble reads as authentic). Pre-fund 5–10 keypairs to 500+ CSPR. Record a backup run first. Upload **Unlisted** and verify in incognito (Private = 403 = auto-zero). Every overlay holds ≥3s. **Do not speed up or cut the 0:35–1:10 settlement moment** — the real-time latency is the proof.

1. **Hook (0:00–0:20)** — Cold open on a terminal showing `HTTP 402 Payment Required`. *"An AI agent just tried to buy real-world asset data. The server said: pay first. No API key. No account. No human. Watch what happens next."*
2. **Identity & spend gate (0:20–0:35)** — Split-screen: SpendPolicy struct (per-call/daily/whitelist) + the contract on CSPR.live. *"Before the agent can spend a single CSPR, it must pass SpendPolicy — a deployed Odra contract … This is what Michael Steuer described: agents that operate within defined boundaries, on-chain."*
3. **The x402 settlement (0:35–1:10), UNCUT centerpiece** — Three live panels: agent loop terminal, facilitator response, CSPR.live ready. Agent calls PriceOracle → 402 → SpendPolicy check passes (show `per_call_remaining`) → EIP-712 sign → `/settle` returns a hash in ~387ms → paste the exact hash into CSPR.live live → block loads showing Success + Zug irreversible finality. *"Four hundred milliseconds … Base blocks take three to four seconds. This is 387 milliseconds with irreversible Zug finality. First confirmation is legally binding."*
4. **Compliance gate executes (1:10–1:40)** — ComplianceAgent pays SanctionsScreen via x402 → compliant → `canTransfer → true` → ERC-4626 deposit into sCSPR yield fires. Zero humans, on-chain proof at every step.
5. **Non-compliant case (1:40–1:55)** — Sanctioned address → hook reverts the transfer → CEP-88 `compliance_block` event emitted → Allium indexes it. *"Institutions get a live, verifiable audit trail without calling a compliance officer."*
6. **Dashboard & counters (1:55–2:20)** — CSPR.click "signed in via Google — no seed phrase"; live counters: 847 settlements this session, $8,240 TVL, SpendPolicy spend meter against cap.
7. **Five IBW pillars (2:20–2:35)** — Odra · CSPR.click · CSPR.cloud x402 · Casper MCP · x402, each load-bearing.
8. **Close (2:35–2:55)** — *"ClearVault. The first autonomous, compliance-gated DeFi vault on Casper … $16 trillion in real-world assets need a machine economy. This is it. Mainnet July 2026. The trust layer is running."*

### 6.2 Demo-Day Deck (9 slides, 12-min slot)

Palette: deep navy `#0A0F2E`, Casper green `#00D8A0`. Fonts: IBM Plex Mono (code/hashes) + Inter.

1. **Hook** — Armstrong "agentic economy larger than human economy" + "HTTP 402 reserved 1991, we built it" + live counter.
2. **Problem** — Human checkout fails under $0.35; API keys need humans; $16T RWA with no machine settlement layer. Steuer quote.
3. **Solution** — One-sentence value prop + 4-box architecture diagram + five-pillar badge row.
4. **The Moat** — SpendPolicy callout + Casper vs Base vs Solana comparison table. Key line: *"On Base, an agent running a 10-step plan cannot pre-compute its total gas cost. On Casper, it can."*
5. **LIVE DEMO (3:30–7:00)** — load-bearing; follow video shots 3–6 live; narrate the hash as it loads.
6. **Traction** — 4 metric boxes + live socials + landing page + ecosystem KPI table.
7. **Criterion 7 (Launch Plans)** — 3-phase roadmap tied to Manifest dates + Accelerate Grant + explicit mainnet date (Jul 14, 2026) + Halborn audit Q3 2026.
8. **Criterion 8 (Impact)** — "100M x402 tx and nobody noticed" + impact KPI table (demo / 90-day / 12-month) + Steuer mirror line.
9. **The Ask** — $30k cash → July mainnet + first institutional pilot; $100k credits → 100M settlements; Association co-marketing + Accelerate Grant. Close on the Manifest tagline.

### 6.3 Tough Q&A (one-line answers by cohort)

- **Halborn:** "We mitigated all three Casper 2.0 vuln classes — BVSS 10.0 access control via caller-check on every entry point, input validation via zero-amount/zero-address rejection — ran CasperSecure V6.0, and added x402 resource-URL binding per arXiv 2605.11781. Architecture is audit-ready; next step is a Halborn review."
- **Steuer / Association:** "Fully closed perceive→reason→act loop — MCP reads state, SpendPolicy enforces the budget on-chain, EIP-712 signs the x402 payment, the Facilitator settles in <400ms, CEP-88 event emitted — no human in any step. Not a chatbot. An autonomous economic actor. Exactly your spec."
- **Allium:** "Every state change emits a rich CEP-88 event Allium indexes in real time. We shipped a DefiLlama adapter PR — Casper has zero TVL listed today; ClearVault will be the first, which is your most-cited missing metric."
- **VC / moat:** "Pay-per-query $0.001–$0.01 via x402; 5% fee-splitter take-rate baked into the Odra contract; $100k credits = 100M tx of runway; SpendPolicy + IdentityRegistry are the canonical on-chain trust root — late competitors inherit a data lag that cannot be fabricated retroactively."
- **"Why not Base?"** "Base wins cent-scale speed races. We compete on three properties Base structurally cannot offer: deterministic 0.1 CSPR gas for exact multi-step pre-budgeting, irreversible Zug finality making first confirmation legally binding for regulated RWA, and WASM-native EIP-712 producing an on-chain cryptographic proof rather than an off-chain facilitator assertion. Different markets."
- **Discretionary advancement:** "ClearVault moves two of your top-three KPIs simultaneously — x402 volume via a live 60-second loop and DefiLlama TVL via a submitted adapter — and no other submission ships a SpendPolicy contract implementing your verbatim machine-economy spec."

### 6.4 Production Checklist

Pre-fund all demo keypairs (Day 5) · record a backup run before recording day · all 4 deploy hashes + CSPR.live links in README before recording · both x402 servers returning live 402s · SpendPolicy showing non-zero `spent_today` before the demo starts · CSPR.click login under 10s · counter on a WebSocket not `setTimeout` · CSPR.live pinned open · video Unlisted and incognito-verified · all 5 IBW pillar badges visible on-screen.

---

## 7. Community-Vote Campaign

**Goal:** land top-3 on CSPR.fans by Jun 30 23:59 UTC (top-3 auto-advance, bypassing the jury). Highest-variance, lowest-technical-effort path. Runs in parallel with the build, not instead of it.

### 7.1 The Shareable Hook

A live, auto-refreshing x402 settlement counter on the landing page and dashboard. Copy: *"[LIVE] x402 payments settled by the ClearVault agent — no human approved any of them."* It works because it is on-chain verifiable (click any hash on CSPR.live), non-static (every screenshot shows a higher number), and translates "agentic AI" into a concrete counting artifact non-technical voters understand and share.

### 7.2 Step 1 — Custom CSPR.fans Task (do this Jun 22)

Email `ecosystem@casper.network` (Tamara Wasserman / Alizee Carli) *before anything else*. A custom task turns the 500k+ participant base into a financially incentivized promo audience at zero cost — every completion earns fan points (voting power) and a larger share of the 1.5M CSPR voter reward pool. Requested task: follow @ClearVaultCSPR + watch the 2-min demo + connect a Casper Wallet via CSPR.click, then vote. Follow up Jun 24 if no reply; also post in `t.me/CSPRDevelopers` (same team operates the CSPR.fans infrastructure).

### 7.3 Step 2 — Onboard Past the 10,000-Point Threshold

Votes below 10,000 fan points carry zero weight; budget 24–48h per voter. Fastest path: open `@csprfans_bot` → follow @Casper_Network → connect a wallet via CSPR.click social login (the single highest-friction step, eliminated by Google/Apple sign-in) → watch the demo → invite one friend (multiplies referrer points) → spin the daily wheel. Host a "Vote in 5 minutes" guide and link it in every post.

### 7.4 Day-by-Day Mobilization

- **Jun 22:** launch X/Telegram/Discord; pin the 4-part launch thread; submit skeleton BUIDL; email for custom task; soft feedback-ask intro post in `t.me/casperblockchain`.
- **Jun 23:** post first x402 settlement hash; begin top-10 validator DM outreach (already above threshold = fastest qualified votes); post the voter guide.
- **Jun 24:** SpendPolicy explainer thread; agent-loop screen recording; follow validator DMs; share custom-task link if approved.
- **Jun 25:** compliance-hook RWA thread; tag @mssteuer with the "defined boundaries" quote captioned "That is ClearVault."
- **Jun 26:** drop the public YouTube demo; blast all channels with the counter screenshot; DM Day-1–4 engagers.
- **Jun 27:** final submission announcement; second validator pass; substantive post on `forum.casper.network`.
- **Jun 28:** amplification sprint; request @Casper_Network RT; post current counter number standalone.
- **Jun 29:** final 24-hour push (12:00 + 20:00 UTC); DM everyone who completed the guide but hasn't confirmed a vote.
- **Jun 30:** posts at 18:00 / 21:00 / 22:30 UTC; nothing after 23:30 (reads as desperate); screenshot final count at 23:55.

### 7.5 Framing Rule & Channel Priority

Never "please vote for us." Always lead with voter self-interest: *"Voting on CSPR.fans earns you CSPR from the 1.5M reward pool — here's how in 5 minutes, and why ClearVault is worth it: [demo]."* Never offer CSPR directly for votes (bribery = disqualification). Channel priority: CSPR.fans (`@csprfans_bot`, 500k+) → Telegram `casperblockchain` (~49k) + `CSPRDevelopers` → Discord (~34k) → X `@Casper_Network` (~215k) → `forum.casper.network` → top-20 validators by stake (pre-threshold wallets = immediate qualified votes).

### 7.6 Pivot Trigger

If by Jun 26 the custom task is unapproved AND vote count is below 50, shift 80% of mobilization to Discord validator channels + direct Telegram outreach. Builder-merit is already secured by the working prototype — the vote path is upside, not the floor.

---

## 8. Risk Register & Pivots

### 8.1 Day-1 Go / No-Go Gate

The build rests on two validations executed before any application code. Both must be green before Day 1 ends.

| Gate | Action | Pass | Fail action |
|---|---|---|---|
| **G1 — x402 facilitator + CEP-18** | `GET /supported` | HTTP 200; WUSDC token in supported list | Submit onboarding request; if no response within 36h → PIVOT |
| **G2 — CEP-18 `canTransfer` cross-contract** | Deploy minimal CEP-18 + hook; fire one transfer | Transfer succeeds, hook fires, hash on CSPR.live | Escalate to Discord #dev; if unresolved within 24h → PIVOT |

### 8.2 Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Status |
|----|------|-----------|--------|------------|--------|
| **R1** | x402 facilitator doesn't support WUSDC/CEP-18 | Medium | Critical | Contact ecosystem@ + Discord Day 1 with token address; fallback to microCSPR-denominated payments (TVL angle weakens but demo still generates thousands of settlements); hard fallback → CasperShield | Gate G1 |
| **R2** | CEP-18 `canTransfer` cross-contract convention breaks | Medium | High | Use the exact convention from Odra integration tests + WiseLending as reference; if unfixable Day 1, replace on-chain hook with off-chain signed-attestation pattern (compliance still real; field precedent exists in CasperGuard) | Gate G2 |
| **R3** | WiseLending sCSPR staking fails on testnet | Low-Med | High | Confirm WiseLending testnet address + test 10-CSPR deposit Day 1; fallback to deterministic stub yield (4% APY) — TVL KPI is vault deposit balance, independent of yield routing; document honestly | Day 1 smoke test |
| **R4** | LangGraph loop becomes the bottleneck | Medium | Medium | Rebalancing already a deterministic script (not a 3rd LLM node); if the 2-agent loop is unstable by Day 4, collapse to a single agent calling both servers sequentially (same settlement count); pre-record a clean 10-min backup run | Day 4 checkpoint |
| **R5** | Competitor matches the KPI-fusion claim | Low | Medium | SpendPolicy moat is uncopyable in 8 days; CasperRWA-Agent has no compliance hook/SpendPolicy; Phoenix Zero is an oracle with zero TVL. ClearVault is the only entry moving both KPIs | Monitor field |
| **R6** | DefiLlama PR not accepted before demo day | Medium | Low-Med | Submit by Day 7 regardless (judges credit pending PRs); substitute the Allium CEP-88 dashboard as demo-day TVL proof; ping a DefiLlama contributor for expedited review | Submit Day 7 |
| **R7** | CSPR.fans vote mobilization falls short | Medium | Low | Outreach starts Day 1; live counter is the shareable hook; target validators/delegators who already hold fan points; if <50 voters by Day 5, accept Path A (jury) as primary and double down on tx-hash density + @Casper_Network amplification | Path B only |
| **R8** | Dashboard / CSPR.click not ready by Day 8 | Low-Med | Low | Time-box UI to 2 days; CSPR.click login is ~2h work; fallback to a read-only status panel (TVL + counter + last compliance check); never delay a working on-chain demo to polish UI | Time-boxed Day 8 |

### 8.3 Scope Floor: "ComplianceVault + SpendPolicy" (internal fallback)

If LangGraph orchestration is the bottleneck and the full two-agent loop can't stabilize by Day 5: drop the separate agent nodes, replace with a single deterministic script calling PriceOracle every 60s and SanctionsScreen on every deposit. **Keep (non-negotiable):** ClearVaultCore, SpendPolicy, IdentityRegistry, 2 x402 servers, the 50-transfer stress test (100+ settlements). This still wins — prior solo winner CasperLink (3 clean tx hashes) proves on-chain proof density beats feature breadth. The SpendPolicy is still unique in the field; settlement density is structural; the KPI-fusion argument holds. Jury framing: *"We shipped the first on-chain SpendPolicy for autonomous agents on Casper — Michael Steuer's exact spec. Here are 100+ settlement hashes and a live vault with verifiable TVL."*

### 8.4 CasperShield Pivot (if Day-1 Go/No-Go fails)

**Trigger:** G1 cannot be confirmed AND the microCSPR fallback is ruled insufficient — specifically, `GET /supported` errors or shows no CEP-18 support AND the facilitator team doesn't respond by Day 2 morning. Pivot only if x402/CEP-18 is confirmed blocked; do not hedge by doing both.

**What it is:** parametric DeFi insurance — contracts monitor Casper DeFi conditions (depeg, pool drain, slashing) and trigger automatic microCSPR payouts when conditions are met; no claim form, no human adjudicator. **Why it's the correct pivot:** zero competition in the field; its strongest route is the community vote (the "your LP can be wiped out; CasperShield pays you automatically" narrative is the most viscerally shareable hook), diversifying the win mechanism; microCSPR premiums sidestep the stablecoin dependency that triggered the pivot; tournament score 76/100 with 8/10 voteability (vs ClearVault's 6/10). **Pivot-day actions:** scope to the threshold-rule circuit breaker (not Pearson-correlation); build a minimal policy UI; scope ERC-3643/RWA to post-launch; pay each parametric-trigger query per-query via x402 (preserves the x402 volume argument); begin CSPR.fans mobilization immediately. **What it lacks:** DefiLlama TVL, the SpendPolicy moat, and the KPI-fusion argument — it wins on a different (community-vote) axis.

### 8.5 Net Risk Posture

The two Day-1 gates eliminate the two critical-path unknowns before any application code is written. Every other risk has a pre-defined fallback that preserves the core on-chain proof. The CasperShield pivot is a complete, scored, ready-to-execute alternative — not an improvised escape hatch.

---

## The One-Line Summary

Lock Builder-Merit in hour one. Build the SpendPolicy moat and the two-agent x402 compliance loop. Keep sCSPR-only yield. Hit 100+ on-chain settlements by Day 5. Submit final by Day 6. Vote-sprint Days 7–8. Mirror the Manifest verbatim. This is the only 8-day build that simultaneously moves both of Casper's top-2 missing KPIs by construction — and whose moat is the literal language of the buildathon spec. That is how we win.
