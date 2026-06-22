# ClearVault — DoraHacks BUIDL Submission

> Paste this into the DoraHacks BUIDL page for the **Casper Agentic Buildathon 2026**. Repo link, demo video, and deployed contract hashes go in the marked placeholders.

---

## Title

**ClearVault — the trust layer for the agent economy: an autonomous, compliance-gated DeFi vault whose AI agent pays for its own data and can't overspend, because the limits are on-chain.**

## Tagline

An AI agent that holds value, pays for services, operates within defined boundaries, and settles in CSPR — Casper's machine-economy spec, shipped.

---

## The problem

The agent economy needs a trust layer, and two pieces are missing:

1. **Machines can't pay for data like humans do.** Subscription oracles and KYC/sanctions feeds cost \$500–\$30k/yr and require an account, an API key, and a human to sign. An autonomous agent that needs one price tick or one sanctions check has no way to transact.
2. **Nobody trusts an unbounded agent with a vault.** "Let the AI manage the money" is a non-starter for regulated capital unless the agent's spending authority is provably bounded — and bounded at the *settlement* layer, where no application bug can bypass it.

Casper is built for exactly this: a WASM-native L1 with live **x402** HTTP micropayments and irreversible **Zug finality**. ClearVault is the loop that closes it.

## The solution

ClearVault is a fully autonomous DeFi vault on Casper. A single process runs a continuous **observe → pay → decide → act** loop with two cooperating agent roles — no human approves any step:

- **DataAgent** pays the x402 **PriceOracle** server \$0.001 per query for the mark price it uses to value the vault and decide rebalances, then authorizes that spend through the vault's on-chain **SpendPolicy** gate.
- **ComplianceAgent** pays the x402 **SanctionsScreen** server \$0.001 per query, reads the verdict, and writes it to the on-chain **IdentityRegistry** (`register` / `revoke`).

Every external read is a paid x402 call, and every x402 call is a real on-chain CEP-18 `transfer_with_authorization`. So the loop generates Casper's two headline KPIs simultaneously: **real TVL** (the vault) and **x402 transaction volume** (every data call). And the agent's autonomy is bounded **in the contract**: the on-chain SpendPolicy enforces a per-call cap, a rolling 24-hour daily cap, and a payee whitelist, reverting any spend that breaks policy. The vault cannot be drained by a runaway agent, and the agent can only ever pay pre-approved payees.

## What we built

Three integrated layers, all in this repo.

**1. Smart contracts — Odra 2.8.1 (Rust), Casper testnet** *(unit-tested: `cargo test --lib` passes)*

- **`SpendPolicy`** *(the moat)* — on-chain bounded autonomy for the agent. `authorize_spend(payee, amount)` is callable only by the controller (the vault) and reverts unless the policy isn't paused, the payee is whitelisted, the amount is within the per-call cap, and the rolling 24h total stays within the daily cap. Emits `SpendAuthorized`, `CapsUpdated`, `WhitelistUpdated`, `PolicyPaused`, `ControllerUpdated`. Unit tests cover within-caps success, over-per-call-cap, over-daily-cap, non-whitelisted payee, non-controller caller, and the 24h window reset.
- **`IdentityRegistry`** — ERC-3643-style compliance allowlist. Tracks verified / risk-score / country per account; only the compliance agent (or owner) may `register` / `revoke` / `update_risk`; the vault reads `is_verified` as a deposit hook. Emits `IdentityRegistered`, `IdentityRevoked`, `RiskUpdated`, `AgentUpdated`.
- **`ClearVaultCore`** — a compliance-gated, ERC-4626-style CSPR vault. `deposit` is gated by the `IdentityRegistry.is_verified` hook (non-compliant deposits revert and emit `ComplianceRejected`) and mints proportional shares; `withdraw` burns shares and returns proportional CSPR; `agent_pay_data(payee, amount)` is the agent-only action that delegates to SpendPolicy and propagates its revert. Emits `Deposited`, `Withdrawn`, `DataPaid`, `ComplianceRejected`, `Paused`.

**2. x402 data servers — TypeScript / Express on the official Casper x402 stack** *(`@make-software/casper-x402` + `@x402/express`, `exact` scheme)*

- **`PriceOracle`** — `GET /price` (\$0.001/call): RWA/crypto mark price for vault valuation and rebalancing.
- **`SanctionsScreen`** — `GET /screen` (\$0.001/call): ERC-3643-style sanctions + risk screening for a Casper account.
- Both behave exactly like the audited reference seller: an unpaid request returns **HTTP 402** with payment requirements; a request carrying a valid `exact` Casper payment is settled by the facilitator and returns 200. Each settlement is a real on-chain CEP-18 `transfer_with_authorization`.

**3. The autonomous agent — TypeScript / Node** *(end-to-end runnable today)*

- A paying-fetch client (`@x402/fetch` + `@make-software/casper-x402`) that auto-pays any HTTP 402 with an `exact` Casper payment and extracts the on-chain settlement receipt.
- The two-role orchestrator loop (DataAgent + ComplianceAgent) with a deterministic rebalance decision and a live session settlement counter.
- An actuator interface that runs identically in demo mode (`LogActuator` — real x402 payments, logged on-chain writes, no keys/funds needed) and live mode (`CasperActuator` — real deploys once contracts are deployed).

## Tech stack

| Layer | Tech |
|-------|------|
| Contracts | Odra **2.8.1** (Rust, toolchain `nightly-2026-01-01`), Casper testnet (`casper-test`) |
| x402 | `@make-software/casper-x402`, `@x402/express`, `@x402/fetch`, `@x402/core`; `exact` scheme; WCSPR (CEP-18, 9 decimals) |
| Facilitator | `https://x402-facilitator.cspr.cloud` (CSPR.cloud API key) |
| Agent | TypeScript / Node ≥ 20, `casper-js-sdk` |
| Settlement | CEP-18 `transfer_with_authorization`, settled on-chain → inspectable on testnet.cspr.live |

## How it uses Casper & x402

- **x402, as the agent's payment rail.** Every data and compliance read is a paid x402 call. The agent never holds an API key — it pays per query, settling on Casper in ~400ms via the cspr.cloud facilitator. This is x402 used as designed: machine-to-machine settlement with no human and no prior relationship.
- **Casper smart accounts / bounded autonomy.** SpendPolicy is the Manifest's "smart account with scoped spending limits + whitelist" instantiated today in Odra/WASM — the agent's economic boundary lives in the contract, not in app code.
- **Casper's institutional properties.** Irreversible Zug finality makes the first confirmation legally meaningful for regulated RWA; deterministic gas lets an agent pre-budget a multi-step plan; WASM-native EIP-712 yields an on-chain cryptographic receipt, not an off-chain facilitator assertion.
- **KPI fusion.** One loop moves both of Casper's headline metrics: real TVL (the vault) and x402 transaction volume (every data call) — no wash-trading, because every settlement buys a real input the agent consumes.

## What's next

- **ZK compliance.** Today's MVP uses an **attestation-based** compliance hook (the ComplianceAgent screens via x402 and writes the verdict on-chain). Zero-knowledge KYC/credential proofs are the next milestone — *explicitly a roadmap item, not in this build.*
- **React dashboard** — a live x402 settlement counter, an agent activity log with CSPR.live deep-links, and a SpendPolicy allowance gauge.
- **DefiLlama TVL adapter** — make ClearVault's TVL visible on DefiLlama (Casper's most-cited missing metric).
- **Yield routing** — route idle vault assets to a lending market for sCSPR yield.
- **Mainnet** — deploy the full loop to Casper mainnet and stand up the \$100k x402 credit-burn loop where external agents pay the live ClearVault servers.

## Deployed contracts (testnet)

| Contract | Package hash | Explorer |
|----------|--------------|----------|
| SpendPolicy | `<TBD>` | `https://testnet.cspr.live/contract-package/<TBD>` |
| IdentityRegistry | `<TBD>` | `https://testnet.cspr.live/contract-package/<TBD>` |
| ClearVaultCore | `<TBD>` | `https://testnet.cspr.live/contract-package/<TBD>` |

## Links

- **Repo:** `<TBD — public GitHub URL>`
- **Demo video (≤ 3 min):** `<TBD>`
- **Sample x402 settlement on CSPR.live:** `<TBD>`

## Team

`<TBD — names / handles / roles>` · Contact: `<TBD>`

---

*ClearVault doesn't use Casper — it proves the machine economy Casper is building.*
