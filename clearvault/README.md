# ClearVault

**An autonomous, compliance-gated DeFi vault on Casper whose AI agent pays for its own data — and can't overspend, because the limits are enforced on-chain.**

[![Casper Testnet](https://img.shields.io/badge/network-Casper%20testnet-00D8A0)](https://testnet.cspr.live)
[![x402](https://img.shields.io/badge/payments-x402-blue)](https://x402-facilitator.cspr.cloud)
[![Odra 2.8.1](https://img.shields.io/badge/contracts-Odra%202.8.1-orange)](https://odra.dev)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](#license)

> Submission for the **Casper Agentic Buildathon 2026** (deadline 2026-06-30).
> Demo video: _TBD_ · DoraHacks BUIDL: _TBD_ · Live dashboard: _TBD_

ClearVault doesn't *use* Casper — it **proves the machine economy Casper is building**: an agent that holds value, pays for services, operates within defined boundaries, and settles in CSPR.

---

## The problem

The agent economy needs a trust layer. Two things are missing today:

1. **Machines can't pay for data the way humans can.** Subscription oracles and KYC/AML feeds cost \$500–\$30k/yr and require an account, an API key, and a human to sign the contract. An AI agent that wants one price tick can't open a Stripe account.
2. **Nobody trusts an unbounded autonomous agent with a vault.** "The AI manages the money" is a non-starter for regulated capital unless the agent's spending authority is provably bounded — and bounded *at the settlement layer*, not in application code that an exploit can bypass.

Casper is purpose-built for exactly this: a WASM-native L1 with live **x402** HTTP micropayments and irreversible **Zug finality**. ClearVault is the loop that ties it together.

---

## How ClearVault works

A single autonomous process runs a continuous **observe → pay → decide → act** loop with two cooperating agent roles. Nothing in the loop requires a human approval.

- **ComplianceAgent** — for each pending depositor, it pays the x402 **SanctionsScreen** server \$0.001 per query, reads the sanctions/risk verdict, and writes the result on-chain to the **IdentityRegistry** (`register` / `revoke`).
- **DataAgent** — it pays the x402 **PriceOracle** server \$0.001 per query for the mark price used to value the vault and decide rebalances, then authorizes the data spend through the vault's on-chain **SpendPolicy** gate.

Every external read is a paid x402 call, and every x402 call is a real on-chain CEP-18 `transfer_with_authorization` settled by the Casper facilitator — so the loop continuously produces the two metrics the Casper Association is measuring at once: **real TVL** (the vault) and **x402 transaction volume** (every data call).

The defensible piece is **SpendPolicy**. Before the vault can move value on the agent's behalf, the call passes through an on-chain contract that enforces a per-call cap, a rolling 24-hour daily cap, and a payee whitelist. Any violation reverts the whole transaction. The vault literally cannot be drained by a runaway agent, and the agent can only ever pay pre-approved payees. This is Michael Steuer's verbatim buildathon spec — "agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR" — expressed as enforceable on-chain state.

### Architecture

```mermaid
flowchart TB
    subgraph offchain["Off-chain (TypeScript)"]
        AGENT["ClearVault Agent<br/>(60s loop)<br/>DataAgent + ComplianceAgent"]
        PO["PriceOracle server<br/>GET /price · $0.001"]
        SS["SanctionsScreen server<br/>GET /screen · $0.001"]
        DASH["React Dashboard<br/>live x402 counter · SpendPolicy gauge"]
    end

    subgraph facil["Casper x402"]
        FAC["x402 Facilitator<br/>x402-facilitator.cspr.cloud<br/>verify · settle"]
    end

    subgraph chain["Casper Testnet (Odra contracts)"]
        CORE["ClearVaultCore<br/>compliance-gated CSPR vault<br/>deposit · withdraw · agent_pay_data"]
        SP["SpendPolicy 🛡️<br/>per-call cap · daily cap · whitelist"]
        IR["IdentityRegistry<br/>ERC-3643-style allowlist<br/>register · revoke · is_verified"]
        WCSPR["CEP-18 (WCSPR)<br/>transfer_with_authorization"]
    end

    AGENT -- "GET (pays $0.001 x402)" --> PO
    AGENT -- "GET (pays $0.001 x402)" --> SS
    PO -- "402 → verify/settle" --> FAC
    SS -- "402 → verify/settle" --> FAC
    FAC -- "broadcast settlement" --> WCSPR

    AGENT -- "register / revoke verdict" --> IR
    AGENT -- "agent_pay_data(payee, amount)" --> CORE
    CORE -- "authorize_spend (reverts if over policy)" --> SP
    CORE -- "is_verified() compliance hook" --> IR

    DASH -. "reads events / counters" .-> CORE
    DASH -. "reads tx" .-> WCSPR

    classDef moat fill:#00D8A0,stroke:#0A0F2E,color:#0A0F2E;
    class SP moat;
```

A full one-minute cycle:

1. ComplianceAgent pays SanctionsScreen via x402 → `register`/`revoke` on IdentityRegistry.
2. DataAgent pays PriceOracle via x402 → reads the mark → decides if a rebalance is warranted.
3. If so, it calls `ClearVaultCore.agent_pay_data(payee, amount)`, which calls `SpendPolicy.authorize_spend` — and **reverts** if the spend breaks the per-call/daily/whitelist policy.
4. A user deposit into `ClearVaultCore` is gated by the `IdentityRegistry.is_verified` hook: non-compliant deposits revert and emit `ComplianceRejected`.
5. Sleep 60s; loop.

---

## Repository layout

```
clearvault/
├── contracts/      # Odra 2.8.1 (Rust) — the three smart contracts + build/schema bins
│   └── src/
│       ├── spend_policy.rs        # SpendPolicy — the on-chain bounded-autonomy moat
│       ├── identity_registry.rs   # IdentityRegistry — ERC-3643-style compliance allowlist
│       ├── clearvault_core.rs     # ClearVaultCore — compliance-gated CSPR vault + agent_pay_data
│       └── lib.rs
├── servers/        # Two x402-gated data servers (Express + @make-software/casper-x402)
│   └── src/
│       ├── price-oracle.ts        # GET /price  — RWA/crypto mark, $0.001/call
│       ├── sanctions-screen.ts    # GET /screen — sanctions/risk screen, $0.001/call
│       └── shared.ts              # reusable Casper x402 resource-server scaffolding
├── agent/          # The autonomous DataAgent + ComplianceAgent loop
│   └── src/
│       ├── orchestrator.ts        # the observe→pay→decide→act loop
│       ├── x402.ts                # paying-fetch client (auto-pays HTTP 402)
│       ├── actuators.ts           # on-chain write surface (LogActuator demo / CasperActuator live)
│       ├── types.ts               # shared agent types + events
│       └── index.ts               # entrypoint + session settlement counter
├── frontend/       # React dashboard — live x402 counter + SpendPolicy gauge (built)
├── docs/           # demo script, BUIDL copy, socials, landing copy
├── docs/           # DEMO-SCRIPT.md · BUIDL.md · socials.md · landing-copy.md
└── ACCOUNT-SETUP.md  # deploy & demo runbook (the "homework" — wallet, keys, deploy)
```

---

## How it maps to the 8 judging criteria

| # | Criterion | ClearVault |
|---|-----------|------------|
| 1 | **Technical Execution** | 3 Odra contracts (unit-tested, `cargo test --lib` passes) + 2 live x402 Express servers + an autonomous TypeScript agent loop, all integrated. Built on the official Casper x402 stack (`@make-software/casper-x402`, `@x402/express`, `@x402/fetch`). |
| 2 | **Innovation** | On-chain **SpendPolicy** for bounded agent autonomy (per-call/daily caps + payee whitelist enforced in WASM), fused with a compliance-gated vault and a multi-server x402 data marketplace consumed by an AI agent. |
| 3 | **Use of AI / Agentic** | A full **observe → pay → decide → act** loop with two cooperating roles (DataAgent + ComplianceAgent), zero human approval per step. The agent pays for its own data and the contract enforces its budget — an autonomous economic actor, not a chatbot. |
| 4 | **Real-World Applicability (DeFi / RWA)** | ERC-3643-style identity gating on a real ERC-4626-style vault; pay-per-query compliance/data at \$0.001 vs \$500–\$30k/yr subscriptions. Targets the \$16T RWA / \$28B ERC-3643 opportunity. |
| 5 | **UX / Design** | Dashboard surfaces the agent as a live, legible artifact: an x402 settlement counter, an agent activity log with CSPR.live deep-links, and a SpendPolicy gauge showing remaining allowance (dashboard built — see `frontend/`). |
| 6 | **Working Smart Contracts** | Three deployable Odra contracts with caller-checked authorization, zero-amount/non-compliant rejection, CEP-88 events on every state change, and unit tests for the compliance hook + every SpendPolicy guard. Deploy runbook in `ACCOUNT-SETUP.md`. |
| 7 | **Long-Term Launch Plans** | Post-buildathon credit-burn loop (external agents pay the live x402 servers); DefiLlama TVL adapter; mainnet path; socials + landing copy shipped in `docs/`. |
| 8 | **Long-Term Impact** | Moves both of Casper's headline KPIs at once — TVL (the vault) and x402 volume (every data call) — and the SpendPolicy pattern is reusable by any Casper agent project. |

---

## Quickstart

The code is written and unit-tested. Getting it live on testnet needs *your* wallet, a little test CSPR, and a CSPR.cloud API key. The full runbook is **[`ACCOUNT-SETUP.md`](./ACCOUNT-SETUP.md)** — start there. The short version:

```bash
# 1. Verify the contracts locally (no keys needed)
cd contracts && cargo test --lib            # → test result: ok

# 2. Run the two x402 data servers
cd ../servers && npm install
cp .env.template .env                        # set FACILITATOR_URL, ASSET_PACKAGE, PAYEE_ADDRESS, ...
npm run dev                                  # PriceOracle :4031 · SanctionsScreen :4032

# 3. Run the autonomous agent (pays the servers per query)
cd ../agent && npm install
cp .env.template .env                        # set CLIENT_PRIVATE_KEY_PATH, PAYEE_ADDRESS, ...
npm start                                    # DataAgent + ComplianceAgent loop
```

With a funded CEP-18 token + the hosted facilitator (`https://x402-facilitator.cspr.cloud`, needs a CSPR.cloud API key), each agent data call becomes a **real on-chain settlement** you can open on [testnet.cspr.live](https://testnet.cspr.live). Deploy the contracts (deploy order and constructor wiring are in `ACCOUNT-SETUP.md`) and the agent transitions from demo logging to live on-chain writes.

---

## What's built vs. roadmap

We are explicit about what runs today versus what is designed-but-not-built. Judges should be able to verify every claim.

**Built and verified**
- **SpendPolicy** Odra contract — per-call cap, rolling 24h daily cap, payee whitelist, controller/owner authorization, pause; unit tests cover every guard (over per-call cap, over daily cap, non-whitelisted payee, non-controller, window reset).
- **IdentityRegistry** Odra contract — ERC-3643-style verified/risk/country allowlist with agent-or-owner authorization; unit-tested register/revoke/update-risk.
- **ClearVaultCore** Odra contract — compliance-gated deposits (reverts non-verified via the `is_verified` hook + emits `ComplianceRejected`), proportional share mint/burn, and `agent_pay_data` gated by SpendPolicy; integration tests cover compliant deposit/withdraw, non-compliant revert, and policy-gated agent payment.
- **Two x402 data servers** (PriceOracle, SanctionsScreen) on the official Casper x402 stack — unpaid request → HTTP 402; valid `exact` Casper payment → settled by the facilitator → 200.
- **Autonomous agent loop** — real x402 paying-fetch (auto-pays 402 and extracts the settlement receipt), two-role orchestration, and a session settlement counter. Runs end-to-end today via the `LogActuator` (real x402 payments, logged on-chain writes); the `CasperActuator` swaps in real deploys once contracts are live.
- **React dashboard** (`frontend/`) — Vite + React + TypeScript; production build passes clean. Live x402 settlement counter, vault TVL panel, compliance feed, agent activity log with CSPR.live deep-links, SpendPolicy gauge, and CSPR.click connect (with a demo fallback). Reads live data when the agent/contracts are wired; mock feeds otherwise.
- **Stress harness** (`agent/src/stress.ts`, `npm run stress`) — fires N price + N screening x402 calls to produce the 100+ inspectable settlements for the demo.

**Roadmap (designed, not yet built — stated honestly)**
- **ZK compliance.** The MVP uses an **attestation-based compliance hook**: the off-chain ComplianceAgent screens via the x402 SanctionsScreen server and writes the verdict into the on-chain IdentityRegistry. **Zero-knowledge KYC/credential proofs are explicitly a roadmap item, not in this build.**
- **yield routing** — the vault holds native CSPR and mints shares today; routing idle assets to a lending market for sCSPR yield is future work.
- **DefiLlama TVL adapter** and **live `CasperActuator` on-chain writes** — planned for the launch phase (the agent runs today in demo mode with real x402 payments).
- **mainnet deployment** — current target is Casper **testnet**; mainnet is the post-buildathon launch step.

---

## Tech stack

- **Contracts:** Odra **2.8.1** (Rust, `nightly-2026-01-01`), Casper testnet (`casper-test`).
- **x402:** `@make-software/casper-x402`, `@x402/express`, `@x402/fetch`, `@x402/core`; `exact` scheme; facilitator `https://x402-facilitator.cspr.cloud` (CSPR.cloud API key); WCSPR (CEP-18, 9 decimals) settlement.
- **Agent:** TypeScript / Node ≥ 20, `casper-js-sdk`.

---

## License

MIT. See [`LICENSE`](./LICENSE).
