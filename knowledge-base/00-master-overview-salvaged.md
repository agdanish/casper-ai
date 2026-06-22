---
title: Unknown domain
slug: unknown
last_researched: 2026-06-21
status: complete
---

# Unknown domain

> Scope note: despite the "Unknown domain" label, all 28 research bundles concern a single coherent topic — the **Casper Agentic Buildathon 2026** and the Casper Network agentic/RWA/DeFi technology stack (x402, MCP servers, Odra, CSPR.click/CSPR.cloud, token standards, RWA ecosystem). This document is the consolidated reference for winning that buildathon.

## TL;DR — Why this matters for winning

- **The buildathon is one unified "Casper Innovation Track"** at the convergence of Agentic AI + DeFi + RWA. Prize pool is **$150K = $30K cash + $100K x402 ecosystem credits + $20K in-kind**. Qualification Round June 1–30, 2026; Final Round July 6–19; winners late July.
- **Two paths to the finals.** (1) Finish **top-3 by community vote on CSPR.fans** → auto-advance with NO judging. (2) Everyone else advances via the **Builder Merit Path** if they pass a binary eligibility gate: a working prototype on Casper **Testnet** with a transaction-producing on-chain component, an open-source GitHub repo + README, and a demo video. Run a votes-mobilization campaign in parallel with building — it bypasses jury risk entirely.
- **The Final Round rubric is a FLAT, UNWEIGHTED list of 8 criteria** (no published percentages): Technical Execution; Innovation & Originality; Use of AI / Agentic Systems; Real-World Applicability (esp. DeFi & RWA); UX & Design; Working Smart Contracts (deployed on Testnet); Long-Term Launch Plans; Potential for Long-Term Impact. Treat all 8 as equal; most teams neglect the soft ones (launch plan, UX, long-term impact) — cheap differentiation lives there.
- **Build "agents that transact, not chatbots."** Casper president/CTO Michael Steuer's explicit directive: agents that "hold value, pay for services, operate within defined boundaries, and settle in Casper." An LLM wrapper with no real signed on-chain transaction **fails eligibility outright.**
- **The toolkit is pre-built and sponsor-blessed.** Use the official rails: **x402 Facilitator** (`x402-facilitator.cspr.cloud`), **Casper MCP server** (`mcp.cspr.cloud/mcp`), **CSPR.trade DEX MCP** (`mcp.cspr.trade/mcp`, no key), **CSPR.click/CSPR.cloud Agent Skills**, and **Odra** (Rust→WASM, llms.txt-discoverable). $100K of sponsored x402 transactions means gas-free settlement for top projects.
- **The full agentic loop in one demo wins maximum impact:** agent pays via x402 (402 → EIP-712 sign → retry) → reads chain state via Casper MCP → executes a swap via CSPR.trade MCP. Complete machine-to-machine commerce cycle on one chain.
- **Architecture pattern that judges love: build-remotely / sign-locally / submit-remotely.** Private keys never leave the machine; hosted MCP endpoints are read-only; signing happens via a stdio-only signer. This is the #1 hackathon failure-mode mitigation (leaked keys) and a strong non-custodial safety story.
- **RWA is the under-contested high-ground.** Competitors cluster on generic yield/price-watcher rebalancer agents. The gap: compliance-native tokens (ERC-3643 / ERC-7943 uRWA semantics in Odra), Proof-Layer/Parking-Blox verifiable-revenue oracles, and autonomous KYC/compliance enforcement — 2 of the 4 official example directions are RWA-specific.
- **Submit early.** The DoraHacks banner shows "Deadline 2026/07/01 00:00" while prose says "June 30." No explicit timezone; DoraHacks renders local time and has a documented banner-vs-text TZ inconsistency. Treat the cutoff as **2026-06-30 00:00 UTC** and submit 24–48h early. The organizer must also **approve** your BUIDL before it appears — that lag is a separate gate.
- **Map your README and demo video line-by-line to the 8 rubric criteria** so judges can score every item without hunting. Embed the Testnet deploy/transaction hash + cspr.live explorer link prominently — it is the single load-bearing proof for the eligibility gate.

## Key Findings

### Buildathon: rules, tracks, prizes, timeline

- **Host & platform:** DoraHacks (`dorahacks.io/hackathon/casper-agentic-buildathon`, internal id **2202**), organized by the **Casper Association**. Part of the **Casper AI Toolkit** launched **June 4, 2026**.
- **Prize pool: $150,000** = **$30K cash + $100K x402 ecosystem credits + $20K in-kind**. The $30K cash split by placement is **not published** (the $10K/$7K/$3K split that surfaces online is for a *different* event — see below).
- **Single unified track:** "Casper Innovation Track" — Agentic AI + DeFi + RWA. Open globally to solo or any-size teams, no team-size limit. **Code must be original and newly built**; plagiarism/CoC breaches → disqualification.
- **Timeline:** Qualification Round **June 1–30, 2026** (submission opens 2026/06/01 00:00); finalist selection/evaluations **July 1–5**; **Final Round July 6–19** (2 weeks, professional jury); demo day + winner announcements **late July 2026**.
- **Four official example build directions** (per Chainwire/detail page — note these are sometimes phrased as "four conflicting focus areas" in the June 4 Chainwire release): include **RWA Oracle Agents with Verifiable On-Chain Identity** (scrape off-chain data, run risk model, post via x402, build a reputation score) and **AI-Driven Compliance & KYC via Zero-Knowledge** (issue/revoke compliance tokens on upgradable contracts). Two of four are RWA-specific.
- **DO NOT CONFLATE** with the separate, smaller **"Casper Hackathon 2026"** ($25K pool, co-sponsored by **Halborn**, Eventbrite/Nov 14 listing, prize tiers $10K/$7K/$3K). Different event.

### Judging criteria (Final Round)

The Final Round jury rubric is **exactly 8 unweighted criteria with no published percentages or point values**:

1. **Technical Execution** (code quality, architecture, completeness)
2. **Innovation & Originality**
3. **Use of AI / Agentic Systems** (meaningful integration of AI agents/autonomous systems)
4. **Real-World Applicability** (usefulness, esp. DeFi & RWA)
5. **User Experience & Design**
6. **Working Smart Contracts** (functional, deployed on Casper **Testnet**)
7. **Long-Term Launch Plans** (real project with socials + deployment plans)
8. **Potential for Long-Term Impact** (Casper ecosystem growth)

- **No public source publishes weights, point allocations, or a vote/jury blending formula.** The DoraHacks Q&A page is empty of scoring clarifications.
- **"Casper AI Toolkit usage" and "demo quality" are NOT named line-items.** Demo video is a *mandatory submission requirement*; Toolkit usage maps indirectly to "Use of AI / Agentic Systems" and "Working Smart Contracts."
- **Jury panel:** Casper Association leadership + technical experts, partner-org representatives, Web3 investors, ecosystem leaders, and media. The Final Round applies the rubric; the Qualification Round does NOT (it's vote + binary eligibility gate).
- **Community votes are an advancement gate, not a weighted jury score.** Top-3 CSPR.fans vote-getters bypass judging. (Open question: whether the Association's discretion to advance additional "high-impact" teams or any vote re-application carries into final ranking.)

### Submission requirements

Exactly **three mandatory deliverables**:

1. A **working prototype deployed on Casper Testnet** with a transaction-producing on-chain component.
2. An **open-source GitHub/GitLab/Bitbucket repo** that **MUST include a README** with documentation and usage/setup instructions.
3. A **public demo video** explaining the project, features, and a walkthrough.

- **No demo-video length/duration spec** anywhere. Platform only flags "Demo Video Required" and "GitHub/Gitlab/Bitbucket Link Required." Don't optimize length; make the on-chain transaction visible live.
- **Submission flow:** create DoraHacks account (GitHub login recommended) → "Submit BUIDL" → fill form with GitHub URL + demo URLs (http(s):// prefixed). You can submit early and **keep editing until the deadline**, BUT (a) the **organizer must approve** the BUIDL before it appears in the gallery, and (b) **answers to the organizer's custom submission questions cannot be edited after submission** — draft those carefully in advance. Email verification codes expire 10 minutes after request.
- **Deadline ambiguity:** banner "2026/07/01 00:00" vs prose "June 30, 2026" with no TZ label; DoraHacks renders local/converted time and has a documented banner-vs-text TZ conflict (cf. the Tether Galactica hackathon). **Safe interpretation: submit well before 2026-06-30 00:00 UTC.**
- Make the on-chain proof unmissable: embed the **Testnet deploy/transaction hash + cspr.live explorer link** in README and BUIDL description.

### CSPR.fans community voting

- **CSPR.fans** is Casper's Telegram mini-app (built by **MAKE**, bot `@csprfans_bot`, web entry `cspr.fans/#/app`). For the buildathon it runs **Season 5** (live **June 12, 2026**) with a **1,500,000 $CSPR** reward pool.
- **Dual leaderboard** (confirmed by Casper's official X post June 16, 2026): (1) **VOTES** rank Buildathon projects and gate finalist selection; (2) **fan-POINTS activity** determines each user's share of the 1.5M CSPR. These are separate from the DoraHacks $150K project prize pool.
- **Top-3 most-voted projects auto-advance** to the Final Round with no judging. Others advance via the Builder Merit Path (technical eligibility). Casper Association retains discretion to advance additional "high-impact" teams.
- **Votes are recorded on-chain.** `cspr.vote/cspr-fans-results/casper-agentic-buildathon-2026` hosts the voting contract — a **Casper Mainnet CEP-18 token, symbol CAB26** ("Casper Agentic Buildathon 2026"), whose token-holder balances = vote tallies. Monitor live to know if you're inside the top-3 cutoff.
- **Season 5 reward qualification (personal):** complete ≥5 tasks, accumulate ≥10,000 fan points, cast ≥3 votes, keep a Casper Wallet connected. Top 200 split 1.5M CSPR: **1st 37,500; 2nd 33,000; 3rd 28,500; 4th 27,000; 5th 24,000; 6th–20th 20,000 each; 21st–200th 5,833 each.**
- **Fan points** earned via daily tasks, friend invites, fortune wheel, the **FANtom Run** game. Voting requires a connected Casper Wallet (raises cost of fake votes; plan for authentic reach, not cheap sybil farming).
- **Unknown:** exact points-per-vote mechanic, per-project vote caps, anti-sybil rules, weighting by fan points/CSPR holdings ("voting power" is mentioned), and the precise vote-close timestamp — all live inside the gated mini-app.

### x402 protocol specification (general)

- **x402** is an open, HTTP-native payment standard authored by **Coinbase** (first announced May 2025), reviving HTTP **402 Payment Required**. **Current Protocol Version: 2.**
- **Three independent layers:** Types (transport/network-agnostic data: PaymentRequirements, PaymentPayload, SettlementResponse, VerifyResponse), Logic (payment schemes per network, e.g. "exact" on EVM/SVM), Representation (transports: HTTP, MCP, A2A).
- **Canonical HTTP flow (all info in Base64-JSON headers, not bodies):** client requests resource → server returns **402** with a Base64 PaymentRequired object in the **`PAYMENT-REQUIRED`** header (carries `accepts[]` of scheme/network/amount/asset/payTo options) → client builds a signed PaymentPayload, resends with **`PAYMENT-SIGNATURE`** → server verifies (locally or via facilitator `/verify`) and settles (on-chain or via `/settle`) → **200 OK** with Base64 SettlementResponse in **`PAYMENT-RESPONSE`**.
- **PaymentRequirements fields:** scheme, network (CAIP-2), amount (atomic units, string), asset (token contract address or ISO-4217 code), payTo, maxTimeoutSeconds, optional extra. PaymentRequired wraps `{x402Version:2, error, resource{url,description,mimeType}, accepts:[...], extensions}`.
- **"exact" scheme on EVM:** EIP-3009 `transferWithAuthorization` (gasless, USDC/EURC, recommended), **Permit2** as universal fallback for any ERC-20 (via `x402ExactPermit2Proxy`), or **ERC-7710** for smart accounts. Default priority: eip3009 → permit2. Facilitator pays gas but **cannot alter amount or destination** — it's only the broadcaster.
- **Facilitator REST endpoints:** `POST /verify` (`{isValid, invalidReason?, payer?}`, no broadcast), `POST /settle` (broadcasts; `{success, payer, transaction, network, errorReason?}`), `GET /supported` (`kinds[]` of `{x402Version, scheme, network}`, extensions, signers map). `/verify` and `/settle` take `{x402Version, paymentPayload, paymentRequirements}`.
- **CAIP-2 network IDs:** `eip155:8453` Base, `eip155:84532` Base Sepolia, `eip155:137` Polygon, `eip155:42161` Arbitrum, `eip155:480` World; Solana `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp...`.
- **Coinbase CDP facilitator** mainnet endpoint `https://api.cdp.coinbase.com/platform/v2/x402` (needs CDP keys), supports Base/Polygon/Arbitrum/World/Solana, schemes exact/upto/batch-settlement; **1,000 free tx/month then $0.001/tx** (gas separate). No-auth testnet facilitator at `https://x402.org/facilitator` (Base Sepolia + Solana Devnet). **USDC: Base Sepolia `0x036CbD53842c5426634e7929541eC2318f3dCF7e`; Base mainnet `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`.**
- **SDKs** under `@x402/*` npm scope (`@x402/core`, `@x402/evm`, `@x402/svm`, adapters `@x402/express`, `@x402/hono`, `@x402/next`, `@x402/fetch`, `@x402/axios`); official TS, Go (`github.com/x402-foundation/x402/go`), Python.
- **Governance:** moved from `coinbase/x402` to the **x402 Foundation** (`x402-foundation/x402`); on **2026-04-02** the Linux Foundation began hosting it (founding members Coinbase, Cloudflare, Stripe). Cloudflare proposed a **"deferred" scheme** (HTTP Message Signatures, no on-chain tx at request time, batch/subscription settlement) for agentic pay-per-crawl.
- **Standard error codes:** insufficient_funds, invalid_exact_evm_payload_authorization_valid_after/valid_before/value_mismatch, invalid_exact_evm_payload_signature, invalid_exact_evm_payload_recipient_mismatch, invalid_network, invalid_payload, invalid_scheme, unsupported_scheme, invalid_x402_version, invalid_transaction_state, unexpected_verify_error, unexpected_settle_error. HTTP mapping: Payment Required/Failed → 402, Invalid Payment → 400, Server Error → 500, Success → 200.

### Casper x402 Facilitator (the one you'll actually use)

- **Hosted CSPR.cloud service at `https://x402-facilitator.cspr.cloud`** — a **single host serving both Mainnet and Testnet**. Implements only the **"exact" scheme** over CAIP-2 **`casper:*`** family: `casper:casper` (Mainnet), `casper:casper-test` (Testnet), `casper:casper-net-1` (local NCTL).
- **Core divergence from EVM:** uses **CEP-18 tokens authorized via EIP-712 typed-data signatures** (not ERC-3009). Settlement calls the CEP-18 **`transfer_with_authorization`** entry point.
- **Three endpoints** (all require an **`Authorization`** header with a CSPR.cloud access token): `GET /supported` (returns kinds with `x402Version=2`, scheme "exact", network, and `extra.feePayer` = facilitator account hash that pays gas), `POST /verify` (off-chain validation → isValid/payer/invalidReason), `POST /settle` (validates then submits the on-chain CEP-18 deploy; **always returns HTTP 200** with `success` + a 64-hex transaction deploy hash).
- **Signed authorization** = EIP-712 **`TransferAuthorization`** typed-data: `from, to, value, validAfter, validBefore, nonce` (32-byte hex). Payload carries a **65-byte EIP-712 signature (130 hex chars)** plus a Casper `publicKey` hex with an **algorithm prefix: `01` = ED25519, `02` = SECP256K1**. `maxTimeoutSeconds` minimum **6**. Verify error codes: invalid_signature, payload_expired, amount_mismatch, pay_to_mismatch, missing_token_name/version, failed_to_hash.
- **Reference implementation (Apache-2.0):** **`github.com/make-software/casper-x402`** — parallel **Go** and **TypeScript** monorepo. Go demo ports: **facilitator :4022, resource server :4021, CSPR.click React app :4020.** TS package **`@make-software/casper-x402` v1.0.0** (published ~June 18, 2026; entry points `/exact/client`, `/exact/server`, `/exact/facilitator`). Backed by **`@casper-ecosystem/casper-eip-712` v1.2.1** (npm) — multi-language (Rust no_std + TS + Go); the `casper-native` feature (v1.2.0+) adds Casper PublicKey verification + `TransferAuthorization`/`BatchTransferAuthorization` structs. EIP-712 domain `chain_name` recommended as CAIP-2 form `casper:<chainspec_name>`.
- **Reference facilitator config:** per-network signing key (`SECRET_KEY_PEM_<NET>`, `SECRET_KEY_ALGO ed25519|secp256k1`, `RPCURL_<NET>`); default settlement gas budget **`TRANSACTION_PAYMENT_MOTES=7000000000` (7 CSPR)**. Resource servers/clients reach the hosted facilitator via **`FACILITATOR_API_KEY`** sent as the `Authorization` header on `/verify`, `/settle`, `/supported` — "Required when the facilitator enforces per-organization quotas; omit for local development."
- **Sponsorship:** Casper Association committed **up to $100,000 of sponsored x402 transactions** (= the $100K "x402 Ecosystem Credits" in the pool) so winning/participating teams pay no gas. Production facilitator went live on Casper **mainnet June 4, 2026.**
- **Proven dual-mode pattern (from live submission "Casper DeFi Agent," DoraHacks buidl 44571):** `X402_FACILITATOR_MODE=local` produces real EIP-712/secp256k1 signatures with full crypto verification but **no settlement** (zero on-chain cost, no quota burn); `remote` settles on-chain via the CSPR.cloud facilitator token + CEP-18 balance. Switchable purely via `.env`. Sends a `PAYMENT-SIGNATURE` header (or `x_payment` arg over MCP).

### Casper MCP server (`casper-mcp`)

- **`casper-mcp`** by **msanlisavas** — a **.NET 10** MCP server (CSPR.Cloud.Net), **v3.0.0**, exposing **82 read tools** + **5 stdio-only write/signing tools** (down from 92 in v2.x).
- **Transports:** stdio (local default) and **stateless Streamable HTTP** at `POST /mcp` (replacing the old SSE `/sse` endpoint). The **10 Watch WebSocket streaming tools were removed in v3.0.0** → clients poll `GetDeploy`.
- **Hosted endpoints:** `https://mcp.cspr.cloud/mcp` (Mainnet), `https://mcp.testnet.cspr.cloud/mcp` (Testnet). Each request carries **`X-CSPR-Cloud-Api-Key`** header + optional **`X-Casper-Network`** override. **Hosted server is read-only / never signs.** HTTP auth modes: none, apikey, jwt (OAuth 2.1).
- **Read tools** include: `GetAccountBalance` (liquid/staked/delegated), `GetDeploy`, `GetContract`, `GetContractEntryPoints`, `GetTransfers`, `GetNetworkStatus`, `ResolveCsprName`, `GetDexes`, `GetSwaps`.
- **Writes are stdio-only:** `Build*Transaction` tools return UNSIGNED transactions; `SignAndSubmitTransaction` signs locally — gated by `--enable-writes`, a local PEM key, and a fail-closed policy file + audit log. **Keys never leave the local machine.**
- Emits **OpenTelemetry** traces/metrics (`casper_mcp.tool.calls`, `casper_mcp.tool.duration`) + per-agent tenant fingerprints — cheap "production-ready/auditable" differentiation.
- Part of the AI Toolkit launched June 4, 2026.

### CSPR.trade DEX + MCP

- **CSPR.trade** is the leading native DEX on Casper: a **Uniswap V2 fork** (constant-product AMM `x*y=k`, **0.3% swap fee**) live on **mainnet**. Upgradable **Router package hash `1dbac65585475fec53e5b1f9110923c8d232921702097e83105b36751d682186`**, deployed **Jan 27, 2026**, owned by "CA Contracts", ~**16,091 tx/30 days**.
- **MCP server `https://mcp.cspr.trade/mcp`** — Streamable HTTP, **no API key**, **24 public tools** across 5 categories:
  - **Market Data (7):** get_tokens, get_pairs, get_pair_details, get_quote, get_currencies, get_pair_price_history, get_token_price_history.
  - **Trading (3):** build_swap, build_approve_token, submit_transaction.
  - **Liquidity (2):** build_add_liquidity, build_remove_liquidity.
  - **Trade Analysis (4):** estimate_price_impact, estimate_slippage, analyze_trade, optimal_liquidity_amounts.
  - **Account/Portfolio (7):** get_token_balance, get_liquidity_positions, get_impermanent_loss, get_swap_history, get_portfolio_value, get_position_status, get_native_cspr_balance.
  - Optional **`sign_deploy`** tool only in a separate local `--signer` instance.
- **Strictly non-custodial:** `build_*` return unsigned deploy JSON → sign locally → `submit_transaction` broadcasts. Canonical workflow: **build_swap → sign_deploy (or external sign) → submit_transaction**; recommended quote → analyze → build pattern.
- **`analyze_trade`** returns proceed/caution/high_risk/not_recommended with price-impact severity bands: **low <1%, medium 1–5%, high 5–15%, very_high >15%.**
- **Defaults:** 3% (300 bps) slippage, 20-minute deadline, **CSPR 9 decimals**. **Fixed gas:** swap 30 CSPR, approval 5 CSPR, add-liquidity 50 CSPR (500 for new pools), remove 30 CSPR.
- **Core tokens:** native CSPR, **WCSPR (`hash-8df5d26790e18cf0404502c62ce5dc9025800ad6975c97466e20506c39c505b6`)**, liquid-staking **sCSPR (`hash-a4f6d5e6ce046b7e8e32356b1395b69573ba2481fc86b85f9183f149366b60f1`)**. Live CSPR↔sCSPR swaps observable on-chain; canonical agent example: `get_quote` CSPR→sCSPR returns route **"CSPR → WCSPR → sCSPR".**
- **Package:** npm **`@make-software/cspr-trade-mcp` v0.6.0** + SDK **`@make-software/cspr-trade-mcp-sdk`**, **MIT**. Env: `CSPR_TRADE_NETWORK` (mainnet/testnet), `CSPR_TRADE_TRANSPORT`, `CSPR_TRADE_PORT` (default 3000), rate limit default 60 req/60000ms, `/health` endpoint. OpenClaw skill installs via `npx clawhub@latest install cspr-trade-mcp`.
- **Note:** perpetual swaps (long/short CSPR) are a **separate protocol, Casper Delta** — NOT CSPR.trade.
- **Tool-count discrepancy:** website/npm/GitHub/llms.txt say 24; SKILL.md says 22 public + optional sign_deploy (the newer `get_native_cspr_balance` accounts for the move). Enumerate live via `tools/list` at build time.

### Odra smart-contract framework

- **Odra** = high-level **Rust** smart-contract framework for Casper. Latest **v2.8.1** (published **Jun 11, 2026**; **MIT**); docs render "2.8.0"; lib.rs lists v2.8.1; llms.txt references migration guides up to v2.6.0 (version drift — confirm canonical). Maintained by odra.dev.
- **Core abstraction = the module:** a struct annotated `#[odra::module]` whose fields are **storage proxies**: `Var<T>` (single-key value), `Mapping<K,V>` (key-value), `List<T>` (= `Mapping<u32,T>` + `Var<u32>` index), `SubModule<T>` (compose modules into keyspaces). Custom types: `#[odra::odra_type]` (serialization + schema), events `#[odra::event]`, errors `#[odra::odra_error]`. The `#[odra::module]` impl attr auto-generates entrypoints + codegen types `{Module}HostRef`, `{Module}InitArgs`, a `Deployer` impl.
- **Three swappable backends behind one API:** **OdraVM** (default, instant in-memory mock, IDE-debuggable unit tests), **Casper** (compiles to `wasm32-unknown-unknown` WASM, runs against the real Casper Execution Engine; test env exposes **20 prefunded accounts each with 100_000_000_000_000_000 motes**), **Livenet** (deploys/calls real testnet/mainnet; non-mutating reads run **offline for free**, mutating calls ~10–15s). Switch: `cargo odra test -b casper`.
- **Toolchain `cargo-odra`:** `cargo odra new/build/test/schema`, e.g. `cargo odra build -b casper -c erc721_token`. Tests are plain `#[test]` fns: `let env = odra_test::env();` → `Module::deploy(&env, InitArgs|NoArgs)` → `{Module}HostRef`. HostEnv: `set_caller`, `balance_of`, `block_time`/`advance_block_time`, `get_account(n)`, `emitted_event`.
- **Casper deployment passes 4 required session args to every Odra contract:** `odra_cfg_package_hash_key_name` (String), `odra_cfg_allow_key_override` (Bool), `odra_cfg_is_upgradable` (Bool), `odra_cfg_is_upgrade` (Bool) — via **casper-client 5.0.0 `put-transaction`** (example ERC721 `--payment-amount 300000000000` on `casper-test`). The Livenet env auto-handles these (`Erc20::deploy(env, init_args)` with `env.set_gas(450_000_000_000u64)`).
- **`odra-cli` library** (`odra-cli = "2"`) turns contract code into a CLI: deploy / contract (per-method subcommands) / scenario / print-events / whoami; persists package hashes to `resources/contracts.toml`; mutable entrypoints need `--gas` (min **2_500_000_000 motes = 2.5 CSPR**). Deploy scripts implement `DeployScript` (`try_deploy` / `load_or_deploy` / `try_deploy_with_cfg(InstallConfig::upgradable::<T>())`).
- **Casper Contract Schema (CCS):** `cargo odra schema` → `resources/*.json` (`casper_contract_schema_version 1`) — machine-readable ABI (entry_points, errors, custom types, events, call/init args). Co-designed with the Casper Association as an ecosystem standard. An agent can generate a contract, emit CCS, and auto-build an MCP tool / odra-cli wrapper around it.
- **AI Toolkit pitch:** `casper.network/ai` markets "AI agents can read the docs and generate working Casper contracts autonomously" using **Odra + `https://odra.dev/llms.txt`**. Demo flow: point agent at llms.txt → ask for an ERC-20 → it generates `token_contract.rs` and runs tests (4/4 passed). Existing entrants already use Odra: **PharmaGuard Trust** (attestations on Testnet), **Agent Casper** (Odra 2.7.2).
- Roadmap ("Odra in 2026"): WASM-based JS client; a self-built host-communication layer cut gas ~50% vs `casper-contract`.

### Casper on-chain dev model (Casper 2.0 "Condor" / 2.1 / 2.2)

- **Casper 2.0 replaces Deploys with Transactions** (native host-side types + WASM contract/session types); Deploys deprecated but still accepted. Contracts install via `casper-client put-transaction session` with **fixed pricing mode**, session entry-point call, **category install-upgrade** → creates an additive **Package** + an entity-contract **AddressableEntity** with protocol version 2.0.0. Wrong category or legacy `put-deploy` shapes are the top "compiles-but-won't-install" causes.
- **Gas:** fixed at **1 mote per unit** (1 CSPR = 10⁹ motes) × a dynamic current gas price set each switch block, **charged even on failed transactions** → set gas-price tolerance high.
- **Session vs contract code:** session runs in the signing account's context with one `call` entry point; contracts have their own context and many entry points. Upgrades are additive package versions.
- **Casper 2.1** (mainnet **Dec 11, 2025**): block time **16s → 8s** (~4s finality), **protocol-level fee burning** (burns all fees). **Casper 2.2** (Mar 2026): tokenomics optimization. Deterministic single-block finality (Zug consensus, introduced 2.0 May 2025) → positioned for **T+0 settlement**.
- Exploit **~4s finality + CEP-88/CES events** for live demos.

### Casper token standards & RWA compliance

- **CEP-18** (ERC-20 equivalent; repo `casper-ecosystem/cep18` → `cep18.wasm`): entry points `transfer`, `approve`, `transfer_from`, `increase_allowance`/`decrease_allowance`, `mint`, `burn`, and **`change_security`** exposing a **5-tier role model** (strength order: **None** > Admin > MintAndBurn > Burner > Minter). U256 amounts. Maps onto fractional/security tokens.
- **CEP-78 "Enhanced NFT"** (`casper-ecosystem/cep-78-enhanced-nft`, ~v1.5): install-time **modalities** — OwnershipMode, MintingMode, **NFTKind (Physical/Digital/Virtual)**, WhitelistMode + ACL whitelist, BurnMode, MetadataMutability, OwnerReverseLookupMode, and critically a **Transfer Filter Hook** (a contract-package-hash called on every transfer that can deny it; error codes **156 InvalidTransferFilterContract, 157 MissingTransferFilterContract, 158 TransferFilterContractDenied**). This is the on-chain mechanism for permissioned/regulated RWA NFTs — **available on current mainnet/testnet today.** NFTKind=Physical + transfer filter → real estate/art with KYC gating.
- **CEP-95** (proposed, CEPs PR #95): ERC-721-aligned NFT API meant to replace CEP-47 (no operator approval) and over-configurable CEP-78. Adds `safe_transfer_from`/`on_cep95_received`, operator approvals (`approve_for_all`/`is_approved_for_all`), U256 token_ids, CES events, hybrid on/off-chain metadata. Cites real estate/art/debt instruments as targets. **Status: draft PR — CEP-78 is the safer NFT choice today.**
- **Compliance roadmap (EVM/standards):**
  - **ERC-3643 (T-REX):** Casper joined the **ERC-3643 Association Oct 8, 2025** (created by Tokeny, ~$28B tokenized). Components: Token, Identity Registry, Identity Registry Storage, modular Compliance (`canTransfer`), Trusted Issuers Registry, Claim Topics Registry, ONCHAINID; agent functions `forcedTransfer`, freeze/`setAddressFrozen`, `recoveryAddress`, mint, burn, pause.
  - **ERC-7943 (uRWA, "Universal RWA Interface"):** minimal, base-token-agnostic; `forcedTransfer`, `setFrozenTokens`, views `canSend`/`canReceive`/`canTransfer`/`getFrozenTokens`; interfaceIds **0x3edbb4c4 (fungible), 0xbf1ef5fe (NFT), 0x41c4fbad (multi-token)**. Casper + Stobox co-develop in the working group (announced ~Dec 2, 2025).
- **Casper Manifest roadmap (May 2026):** full **EVM execution engine on `revm`** as a third VM (production target **end of 2026**), executing Solidity bytecode against the **same global state** as WASM (so a deployed ERC-20 and existing CEP-18 resolve to the same protocol-level token state, no bridge); **"Compliant Security Tokens"** = full ERC-3643 equivalent (identity registries, modular compliance engine, trusted issuer registries, factory contracts), with **ERC-3643 Phase 1 buildable today with no protocol changes**; **Native Token Registry** (protocol-level compliance hooks, cuts CEP-18 gas 3–5×); gasless transactions; unified account/contract model.

### RWA ecosystem targets (partner-backed)

- **Parking Blox** (flagship RWA): production pipeline **live on mainnet since early 2026**, built on Casper's **"Proof Layer"** (TEE-based verifiable data via **AWS Nitro Enclaves** → Merkle proofs anchored on Casper). Brings the **$144B US parking industry** on-chain. Three uses: multi-party trust, tax-audit simplification, **"RWA cash flow infrastructure"** (proven cash flows tokenized via ERC-3643, made private, exposed to agents via x402 oracles).
  - **Americorp Investments partnership** (May 14, 2025): targets US parking ($144B projected by 2030; independent lots/garages ~$11B/yr); Americorp holds **52 issued + 25 pending parking patents** (174 patents across Americorp/Arrow Gaming), works with Ocra Inc; CEO Jordan Simons co-owns WallyPark.
  - **Stobox** (licensed tokenizer, 7 yrs, **$500M+ tokenized for 100+ clients**; products Stobox 4, Stobox DID, STV3 Protocol) partnered **Dec 16, 2025** to fractionalize parking properties and route revenue to token holders. Both Casper + Stobox are ERC-7943 working-group members.
- **WiseLending** (Peter Girr): Casper's native **liquid staking** (stake CSPR → **sCSPR**, fully on-chain via Casper 2.0 contract-staking APIs, no custodians/wrappers, **Halborn-audited**, beta live mainnet **Sep 30, 2025**). Plus **RWA Vaults** targeting **up to 20% APY** on stablecoin deposits sourced from off-chain assets (originally a telecom deal, **no Chainlink/oracle dependency**) — the most concrete native RWA-yield source for an agent to route into.
- **EquityBrix:** Casper-exclusive fractional real estate.
- **Competitor clustering:** generic yield-routing/price-watcher agents dominate — e.g. **"Agent Casper"** (Claude agent monitoring PAXG gold / 10Y Treasury / WTI oil every 60s, rebalances a YieldVault via MCP + x402, Odra 2.7.2) and **"Arbit"** (AI grant/funding payouts). **Under-contested:** compliance-native (ERC-3643/uRWA) flows, Proof-Layer-integrated parking/revenue tokenization, autonomous compliance enforcement.

### CSPR.click / CSPR.cloud Agent Skills

- **CSPR.build (by MAKE) ships TWO official Agent Skills** (markdown SKILL.md packages, Anthropic "Agent Skills" pattern):
  1. **CSPR.click Web SDK skill** (`name: csprclick-sdk-integration`, `allowed-tools: Read, Grep, Glob, Edit, Write, Bash`, `user-invocable: true`): teaches integrating the CSPR.click Web3 auth/wallet SDK — wallet connect/aggregation, transaction signing (**TransactionV1** via `casper-js-sdk`), message sign/encrypt, account events, theming, CSPR.cloud API proxy, **Buy CSPR fiat on-ramp** — across React <19 (npm), React 19+, Next.js, Vanilla JS (CDN `https://cdn.cspr.click/ui/v2.0.0/csprclick-client-2.0.0.js`). **2-file package** (`SKILL.md` + `references/llms.txt`). SDK packages: `@make-software/csprclick-core-client` + `@make-software/csprclick-ui`, types `@make-software/csprclick-core-types`.
  2. **CSPR.cloud API skill** (`name: cspr-cloud`): compact context for REST API, WebSocket Streaming, Node RPC/SSE proxy — pagination, includes, filtering, error codes, auth via `CSPR_CLOUD_API_KEY`. **Single-file** `cspr-cloud/SKILL.md`. Encodes: responses wrapped in `data`, pagination `page`/`page_size` (default 10, **max 250**) + `item_count`/`page_count`, `order_by`/`order_direction`, `includes`; error codes invalid_input(400), unauthorized(401), access_denied(403), not_found(404), duplicate_entity(409).
- **Install 3 ways:** (a) tell the agent `Install this skill: https://cspr.click/SKILL.md` (CSPR.cloud: `https://cspr.cloud/skill.md`); (b) Vercel-Labs `skills` CLI `npx skills add https://github.com/make-software/csprclick-examples/tree/master/csprclick-skill` (auto-detects Claude Code, Cursor, Windsurf, Copilot, Cline, Augment, opencode, Warp; `--global`/`--yes`/`--agent` flags); (c) manual copy into skill dirs (Claude Code project `.claude/skills/`, global `~/.claude/skills/`; Cursor `.agents/skills/` or `~/.cursor/skills/`).
- **`getCsprCloudProxy()`** returns an `ICsprCloudProxy`: `fetch(path)` (window.fetch signature, auth headers injected server-side), `newWebSocket(path)`, `RpcURL` + `RpcDigestToken` (build a casper-js-sdk `RpcClient` via `HttpHandler`). **Proxy disabled by default — enable per-method in the CSPR.click app config at `console.cspr.build`** so API keys never hit frontend code. Lets you build a backend-less, key-less data-rich dApp UI.
- **Integration gotchas the skill bakes in** (avoid hours of debugging): define `window.clickSDKOptions`/`clickUIOptions` BEFORE injecting the CDN; inject the CDN dynamically (not a static `<script>`); `await csprclick:loaded` before any SDK call; use TransactionV1 + `.toJSON()`; **lowercase the public_key** for sign/send; `.off()` cleanup in useEffect.

### CSPR.cloud APIs (the indexing/middleware layer)

- **CSPR.cloud V2** exposes five Mainnet planes (testnet mirrors under `testnet.cspr.cloud`): **REST `api.cspr.cloud`**, **Streaming `streaming.cspr.cloud`** (`wss://streaming.cspr.cloud`), **Node RPC `node.cspr.cloud`**, **Node SSE `node-sse.cspr.cloud`**, **x402 `x402-facilitator.cspr.cloud`**.
- **Auth:** one access token in the `Authorization` header, server-side only.
- **Free-tier Mainnet quotas:** CSPR.Cloud API **100,000/month, 6,000/day, 100/min**; Node **20,000/month**; SSE **5,000/month**; x402 **2,500/month**. Over-limit → **HTTP 429**. Premium reaches ~10,000,000/month. **Add 429 backoff-retry and request an elevated tier before the event.**
- **Streaming API:** WebSocket-based, **10 subscription streams** — account balance, block, contract, contract package, contract-level CES events, deploy, fungible-token action, NFT, NFT action, transfer. Persistent sessions are **beta, not on Free tier**.
- **Writes:** Node RPC proxy via casper-js-sdk / casper-go-sdk pointed at `node.cspr.cloud` with the `Authorization` header. **AwaitingDeploy** stores unsubmitted deploys to collect multisig signatures (not on Free tier).
- **Hosted MCP server** at `mcp.cspr.cloud` / `mcp.testnet.cspr.cloud`, auth via `X-CSPR-Cloud-Api-Key`, based on community `casper-mcp` (82 read tools + 5 stdio-only write tools; remote endpoint read-only).

### Agent frameworks integration

Casper's agent stack is **entirely MCP + x402**, so any MCP-speaking framework integrates with zero custom glue.

- **Three Casper MCP servers:** Casper MCP (`mcp.cspr.cloud/mcp` mainnet, `mcp.testnet.cspr.cloud/mcp` testnet, `X-CSPR-Cloud-Api-Key`); CSPR.trade DEX MCP (`mcp.cspr.trade/mcp`, no key, 24 tools); plus x402 via the facilitator.
- **Framework wiring:**
  - **Claude Agent SDK:** `mcpServers` option with `{type:'http', url, headers}`; tools allowed via `allowedTools` wildcards `mcp__<server>__<tool>` (e.g. `mcp__casper__*`). In `.mcp.json`, `'streamable-http'` is accepted as an alias for `'http'`; the programmatic option accepts only `'http'`. `allowedTools` preferred over `permissionMode` for auto-approving MCP tools.
  - **OpenAI Agents SDK:** verified snippet `agents.mcp.MCPServerStreamableHttp` pointed at `/mcp` with the API-key header (`pip install openai-agents mcp`).
  - **LangChain/LangGraph:** `langchain-mcp-adapters` over streamable HTTP (recommended since May 2025).
  - **CrewAI:** `crewai_tools.MCPServerAdapter` with `server_params {url, transport:'streamable-http'}`.
  - **ElizaOS:** `fleek-platform/eliza-plugin-mcp` (verify it supports per-request HTTP headers for the keyed casper-mcp).
- **Canonical autonomous-agent architecture: build-remotely / sign-locally / submit-remotely.** Read + transaction-build tools run on the hosted (read-only) MCP endpoint; private keys never leave the machine; signing via a stdio-only signer (`casper-mcp --enable-writes` fail-closed, or cspr-trade `sign_deploy`); pay-per-call data via the x402 402→sign→retry handshake.
- Reference repos to fork: `github.com/make-software/casper-x402` (Go + TS, Apache-2.0), `github.com/make-software/cspr-trade-mcp` (MIT). Interoperable across implementations (a TS client works against a Go facilitator).

### Contradictions & open items (cross-bundle)

- **Deadline:** banner "2026/07/01 00:00" vs prose "June 30, 2026," no TZ → resolved here as "submit before 2026-06-30 00:00 UTC."
- **Buildathon focus areas:** the June 4 Chainwire release lists "four conflicting focus areas" while the detail page presents one unified track with four example directions → treat as one track, four examples.
- **Odra version:** v2.8.1 (lib.rs) vs "2.8.0" (docs) vs migration guides up to v2.6.0 (llms.txt) — unresolved; verify canonical at build time.
- **CSPR.trade tool count:** 24 (web/npm/GitHub/llms.txt) vs 22+1 optional (SKILL.md) — enumerate live.
- **Cash prize split:** $10K/$7K/$3K is the *other* (Halborn $25K) hackathon, not the $30K Agentic Buildathon — the Agentic split is unpublished.

## Ground-Truth Facts & Sources

| # | Claim | Source URL | Confidence |
|---|---|---|---|
| 1 | Prize pool $150K = $30K cash + $100K x402 credits + $20K in-kind; single "Casper Innovation Track" (Agentic AI + DeFi + RWA). | https://dorahacks.io/hackathon/casper-agentic-buildathon/detail | high |
| 2 | Qualification Round Jun 1–30 2026; finalist selection Jul 1–5; Final Round Jul 6–19; winners late July. | https://www.hackathons.space/hackathons/casper-agentic-buildathon-2026-qualification-round | high |
| 3 | Final Round rubric = 8 unweighted criteria, no published percentages or point values. | https://dorahacks.io/hackathon/casper-agentic-buildathon/detail | high |
| 4 | Top-3 CSPR.fans vote-getters auto-advance with no judging; others via Builder Merit Path (binary Testnet on-chain eligibility gate). | https://dorahacks.io/hackathon/casper-agentic-buildathon/detail | high |
| 5 | Three mandatory deliverables: Testnet prototype w/ tx-producing on-chain component, open-source repo + README, public demo video. No video length spec. | https://dorahacks.io/hackathon/casper-agentic-buildathon/detail | high |
| 6 | DoraHacks banner "Deadline 2026/07/01 00:00" vs prose "June 30, 2026" with no TZ label; platform renders local time, has banner-vs-text TZ conflict history. | https://dorahacks.io/hackathon/casper-agentic-buildathon/detail | high |
| 7 | Steuer: "agents that transact, not chatbots… hold value, pay for services, operate within defined boundaries, and settle in Casper." Up to $100K sponsored x402 tx for top mainnet projects. | https://www.casper.network/news/casper-x-space-recap-may-20-2026-casper-manifest-rwas-and-the-agentic-buildathon | high |
| 8 | CSPR.fans Season 5 (live Jun 12 2026): votes shape Buildathon rankings; activity earns a share of 1,500,000 $CSPR (top-200 split, 1st=37,500). | https://x.com/Casper_Network/status/2066889800230048156 | high |
| 9 | Buildathon votes recorded on-chain as Mainnet CEP-18 token CAB26; tallies = token-holder balances. | https://cspr.vote/cspr-fans-results/casper-agentic-buildathon-2026 | high |
| 10 | x402 Protocol v2: 402 → PAYMENT-REQUIRED header → PAYMENT-SIGNATURE → PAYMENT-RESPONSE, all Base64-JSON in headers. | https://github.com/coinbase/x402/blob/main/specs/transports-v2/http.md | high |
| 11 | Coinbase CDP facilitator https://api.cdp.coinbase.com/platform/v2/x402; 1,000 free tx/mo then $0.001/tx; testnet facilitator https://x402.org/facilitator. USDC Base Sepolia 0x036CbD…CF7e. | https://docs.cdp.coinbase.com/x402/network-support | high |
| 12 | x402 Foundation hosted by the Linux Foundation as of 2026-04-02 (founding members Coinbase, Cloudflare, Stripe). | https://blog.cloudflare.com/x402/ | high |
| 13 | Casper x402 facilitator https://x402-facilitator.cspr.cloud (Mainnet+Testnet); "exact" scheme on casper:casper / casper:casper-test; CEP-18 via EIP-712; Authorization header required. | https://docs.cspr.cloud/x402-facilitator-api/reference | high |
| 14 | Facilitator endpoints GET /supported, POST /verify, POST /settle; /settle submits CEP-18 transfer_with_authorization deploy, always returns HTTP 200 + 64-hex deploy hash. | https://docs.cspr.cloud/x402-facilitator-api/settle | high |
| 15 | EIP-712 TransferAuthorization (from,to,value,validAfter,validBefore,nonce); 130-hex signature; publicKey prefix 01=ED25519, 02=SECP256K1; maxTimeoutSeconds min 6. | https://docs.cspr.cloud/x402-facilitator-api/verify | high |
| 16 | make-software/casper-x402 (Apache-2.0) Go+TS; TS pkg @make-software/casper-x402 v1.0.0 (/exact/client,/server,/facilitator); Go demo ports 4022/4021/4020. | https://www.npmjs.com/package/@make-software/casper-x402 | high |
| 17 | Reference facilitator default TRANSACTION_PAYMENT_MOTES=7000000000 (7 CSPR); FACILITATOR_API_KEY sent as Authorization header, omit for local. | https://github.com/make-software/casper-x402/blob/master/go/docs/user-guide.md | high |
| 18 | Live buidl 44571 dual-mode: X402_FACILITATOR_MODE local (real sigs, no settlement) vs remote (on-chain CEP-18 via CSPR.cloud), switch via .env. | https://dorahacks.io/buidl/44571 | high |
| 19 | casper-mcp v3.0.0 .NET 10; 82 read + 5 stdio-only write tools; stateless Streamable HTTP POST /mcp; hosted mcp.cspr.cloud / mcp.testnet.cspr.cloud, X-CSPR-Cloud-Api-Key; read-only remote. | https://github.com/msanlisavas/casper-mcp | high |
| 20 | CSPR.trade MCP mcp.cspr.trade/mcp, no key, 24 public tools; Uniswap V2 fork, 0.3% fee; defaults 3% slippage / 20-min deadline / 9 decimals; fixed gas (swap 30 CSPR). | https://mcp.cspr.trade/llms.txt | high |
| 21 | CSPR.trade Router package hash 1dbac65585475fec53e5b1f9110923c8d232921702097e83105b36751d682186, deployed Jan 27 2026; WCSPR & sCSPR hashes (see body). | https://cspr.live/contract-package/1dbac65585475fec53e5b1f9110923c8d232921702097e83105b36751d682186 | high |
| 22 | Odra v2.8.1 (Jun 11 2026, MIT); module storage proxies Var/Mapping/List/SubModule; backends OdraVM/Casper/Livenet; llms.txt at odra.dev/llms.txt. | https://lib.rs/crates/odra | high |
| 23 | Odra Casper deploy passes 4 odra_cfg_* session args via casper-client 5.0.0 put-transaction; ERC721 example --payment-amount 300000000000 on casper-test. | https://odra.dev/docs/backends/livenet | high |
| 24 | casper.network/ai: Odra + llms.txt lets AI agents generate/test/deploy Casper contracts autonomously; CSPR.trade MCP for autonomous DeFi agents. | https://www.casper.network/ai | high |
| 25 | Casper 2.0 Transactions replace Deploys; install via put-transaction session, fixed pricing, category install-upgrade → additive Package + AddressableEntity v2.0.0. | https://docs.casper.network/developers/cli/installing-contracts | high |
| 26 | Casper 2.1 (mainnet Dec 11 2025) cut block time 16s→8s (~4s finality) + fee burning. AI Toolkit + $150K Agentic Buildathon launched Jun 4 2026. | https://markets.businessinsider.com/news/currencies/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments-1036225552 | high |
| 27 | CEP-18 change_security 5-tier roles (None>Admin>MintAndBurn>Burner>Minter); core entry points transfer/approve/transfer_from/mint/burn, U256. | https://docs.casper.network/resources/tokens/cep18/transfer | high |
| 28 | CEP-78 Transfer Filter Hook (per-transfer compliance gate, error codes 156/157/158) + NFTKind Physical/Digital/Virtual — on-chain RWA gating available today. | https://github.com/casper-ecosystem/cep-78-enhanced-nft/blob/dev/README.md | high |
| 29 | Casper joined ERC-3643 (T-REX) Association Oct 8 2025 (Tokeny, ~$28B tokenized). | https://www.casper.network/news/casper-network-joins-erc-3643 | high |
| 30 | ERC-7943 uRWA: forcedTransfer/setFrozenTokens/canSend/canReceive/canTransfer; interfaceIds 0x3edbb4c4/0xbf1ef5fe/0x41c4fbad; Casper plans native ERC-3643 H2 2026. | https://eips.ethereum.org/EIPS/eip-7943 | high |
| 31 | Casper Manifest (May 2026): full EVM engine on revm (3rd VM, end-2026 target) sharing global state; Compliant Security Tokens (ERC-3643 equiv, Phase 1 buildable today); Native Token Registry. | https://www.casper.network/news/manifest | high |
| 32 | Parking Blox: Proof Layer (AWS Nitro Enclave → Merkle proofs on Casper), MVP live on mainnet early 2026; tokenize cash flows via ERC-3643, expose to agents via x402 oracles. | https://www.casper.network/news/casper-x-space-recap-may-20-2026-casper-manifest-rwas-and-the-agentic-buildathon | high |
| 33 | Americorp partnership (May 14 2025): US parking ($144B by 2030); 52 issued + 25 pending patents; CEO Jordan Simons co-owns WallyPark. | https://www.casper.network/news/americorp-investments-us-parking-industry-on-chain-with-casper | high |
| 34 | WiseLending native liquid staking (CSPR→sCSPR, Halborn-audited, beta mainnet Sep 30 2025) + RWA Vaults up to 20% APY on stablecoins, no oracle. | https://www.casper.network/news/casper-community-x-space-recap-september-30-2025 | high |
| 35 | Stobox partnered Dec 16 2025 ($500M+ tokenized, 100+ clients) to fractionalize parking; both Casper & Stobox in ERC-7943 working group. | https://www.stobox.io/blog/casper-and-stobox-partner-to-bring-the-144b-u-s-parking-market-onchain | high |
| 36 | CSPR.click skill (csprclick-sdk-integration) + CSPR.cloud skill (cspr-cloud); install via "Install this skill: https://cspr.click/SKILL.md" or skills CLI. | https://docs.cspr.click/documentation/ai-agent-skills | high |
| 37 | CSPR.cloud V2 five planes (REST/Streaming/Node RPC/Node SSE/x402); free tier 100k/mo API, 100/min, x402 2,500/mo; 429 over-limit; 10 streaming subscriptions. | https://docs.cspr.cloud/documentation/overview/rate-limits-and-quotas | high |
| 38 | Claude Agent SDK mcpServers {type:'http',url,headers}; allowedTools wildcards mcp__<server>__<tool>; 'streamable-http' alias in .mcp.json. | https://code.claude.com/docs/en/agent-sdk/mcp | high |
| 39 | casper-eip-712 multi-language (Rust no_std + TS + Go); casper-native feature adds PublicKey verification + TransferAuthorization/BatchTransferAuthorization; npm @casper-ecosystem/casper-eip-712 v1.2.1. | https://github.com/casper-ecosystem/casper-eip-712 | high |
| 40 | Separate "Casper Hackathon 2026" ($25K, Halborn co-sponsor, Nov 14) is a DIFFERENT event — do not conflate. | https://www.casper.network/news/casper-hackathon-2026-build-vote-shape-the-future-of-the-network | high |

## Winning Implications

**On the two-path advancement (highest leverage):**
- Run a **parallel CSPR.fans votes-mobilization campaign** (Telegram/X/Discord) from day one of June. Top-3 by vote = guaranteed finals, zero jury risk. Direct supporters to install CSPR.fans, connect a Casper Wallet, earn fan points, and cast ≥3 votes for your BUIDL before June 30. Monitor the on-chain CAB26 tally daily and re-mobilize if a competitor surges.
- Simultaneously **guarantee Builder Merit Path eligibility** so you advance regardless of votes: deploy a working Testnet prototype with a real transaction-producing on-chain component, ship the repo + README, publish the demo video. The eligibility gate is binary — make the **Testnet deploy/tx hash + cspr.live link** clickable in README and BUIDL.
- Have team members also grind the **personal fan-points leaderboard** (5+ tasks, 10k+ points, FANtom Run, referrals) — top-20 personal payouts are 20,000–37,500 CSPR each.

**On the 8-criterion rubric:**
- Treat all 8 as equal. **Cheaply lock down the soft criteria most teams skip:** live X/Twitter + landing page + roadmap (Long-Term Launch Plans), polished UI (UX & Design), explicit ecosystem-growth narrative (Long-Term Impact). High-leverage differentiation against technically strong but launch-naive competitors.
- **Map your README and demo video section-by-section onto the 8 named criteria** so judges score every line without hunting.
- **Working Smart Contracts + Use of AI/Agentic Systems** both require a real signed on-chain transaction — a chatbot/LLM-wrapper fails outright. Show the agent autonomously signing and settling a transaction live in the video (no separate "demo quality" score to hedge a weak video).

**On the technical build (fastest, judge-aligned path):**
- **Fork `github.com/make-software/casper-x402`** (Go or TS @make-software/casper-x402 v1.0.0) — facilitator/server/client + CSPR.click signing app are pre-wired; just point `.env` at the hosted facilitator + your token.
- Use the **dual-mode pattern (buidl 44571):** develop/demo with `X402_FACILITATOR_MODE=local` (real sigs, zero cost, no quota burn), then flip to `remote` (`x402-facilitator.cspr.cloud` + `FACILITATOR_API_KEY`) to satisfy the on-chain requirement. Request the buildathon facilitator API key early (support@cspr.cloud / official channels) to draw on the $100K sponsored credits.
- **Use the official rails to hit eligibility fast:** `mcp.cspr.cloud/mcp` (free key) + `mcp.cspr.trade/mcp` (no key) + the x402 facilitator. Build the **full machine-to-machine loop** (pay via x402 → read via Casper MCP → swap via CSPR.trade MCP) for maximum "autonomous economic agent" impact — exactly Steuer's framing.
- Adopt **build-remotely / sign-locally / submit-remotely** and say so in the pitch — strong non-custodial security story, mitigates the #1 demo failure mode (leaked keys).
- For **autonomous DeFi** demos, lean on `analyze_trade` severity bands (split large trades on high_risk/not_recommended, auto-tune slippage), liquid-staking sCSPR↔CSPR arbitrage/rebalancing with `get_impermanent_loss`, and WiseLending RWA Vaults (up to 20% APY) as a real native yield source.
- For **smart-contract generation**, demo an agent reading `odra.dev/llms.txt` → generating a `#[odra::module]` contract → `cargo odra test` (OdraVM instant feedback, show "4/4 passed") → `cargo odra build -b casper` → deploy via Livenet/odra-cli → free offline read-back verify. Hits "Use of AI" + "Working Smart Contracts" in one loop.

**On RWA (the under-contested high ground):**
- **Anchor to Parking Blox / Proof Layer** rather than inventing an asset class: an agent that consumes Casper's already-live attested parking-revenue data → turns it into a machine-queryable, x402-priced RWA oracle, or an autonomous receivable-factoring/vault agent. Explicitly named buildathon example.
- **Make tokens compliance-native** by implementing **ERC-7943 (uRWA) / ERC-3643 semantics in Odra** (`canSend`/`canReceive`/`canTransfer`/`setFrozenTokens`, `forcedTransfer`) — or use **CEP-78's Transfer Filter Hook** pointed at a custom compliance contract for a fully on-chain KYC/AML gate available on today's testnet. Pitch forward-compatibility to the Manifest "Compliant Security Tokens" initiative.
- Use **CEP-18's `change_security` roles** to demo issuer controls (mint on subscription, burn on redemption, freeze via role removal) — reads as institution-grade and maps onto ERC-3643 agent functions.
- Narrative spine for a regulated-asset jury: deterministic single-block finality (T+0, no reversal risk), upgradeable contracts (compliance evolves without migration), native role permissions, predictable fixed gas — the exact institutional checklist.

## Open Questions / To Verify Later

- Exact absolute submission cutoff instant + timezone (banner 07/01 00:00 vs prose June 30, no TZ) — confirm via DoraHacks Q&A/Discord/Telegram.
- $30K cash split by placement/track; whether separate prizes are tied to community votes vs jury scores (the $10K/$7K/$3K split is the *other* hackathon).
- Whether the Final Round is purely jury-decided or re-blends community votes; scope of the Association's discretion to advance "high-impact" teams in final ranking.
- Undisclosed internal numeric weights/point system for the rubric (none published).
- Whether explicit AI-Toolkit usage (x402/MCP/CSPR.click skill/Odra) is a scored differentiator within "Use of AI" or merely encouraged.
- Exact CSPR.fans voting mechanics: points-per-vote cost, per-project vote caps, vote weighting by fan points/CSPR holdings ("voting power"), anti-sybil rules, precise vote-close timestamp, whether voting freezes during July 1–5.
- Whether the 1.5M CSPR pool is strictly the personal-activity leaderboard reward or any portion also reaches winning project teams (appears separate from the $150K DoraHacks pool).
- Per-team free-tx quota / credit cap on a buildathon `FACILITATOR_API_KEY`, how it's tracked/refilled, and the precise request process/URL (cspr.cloud token vs DoraHacks/Discord vs support@cspr.cloud; Mainnet-only or also Testnet).
- Which specific CEP-18 token(s) the hosted facilitator accepts (WCSPR vs a Cep18x402 demo token), its contract package hash + decimals, and the `casper-eip-712` domain name/version values expected (to avoid missing_token_name/version errors).
- Whether the hosted casper-mcp exposes multi-sig awaiting-deploy tools or only the 82 read tools; CSPR.cloud key rate limits through the hosted MCP.
- Canonical Odra version (v2.8.1 vs 2.8.0 vs 2.6.0 migration refs) and API stability (odra-cli="2", InstallConfig) in 2.8.x; whether Casper 2.0's new VM is live on the buildathon testnet and whether the Odra Casper backend / casper-client 5.0.0 fully targets it.
- Whether a production-grade ERC-3643/uRWA reference implementation in Odra/Rust already exists to fork, or must be built from scratch on CEP-18/CEP-78; CEP-95 merge status; whether CEP-18 has a built-in per-transfer compliance hook analogous to CEP-78's.
- Public API shape/endpoints/schema of Proof Layer & Parking Blox feeds — queryable MCP tool today, or only on-chain Merkle roots?
- Current Casper DeFi TVL, live CSPR.trade pairs/aggregate TVL (pull via `get_pairs` at runtime), testnet stablecoin availability, and WiseLending RWA Vault production status/terms.
- Whether the canonical x402 repo for citation is `coinbase/x402` (now a fork) or `x402-foundation/x402` (authoritative under Linux Foundation); ratified status of the "deferred"/"upto"/"batch-settlement" schemes; x402ExactPermit2Proxy CREATE2 addresses.
- Whether DoraHacks awards bonus points/a dedicated track for using official skills/MCP, or it's only an implicit judge signal; whether Cursor natively executes SKILL.md skills; current SKILL.md/CDN version state (pins csprclick-client-2.0.0.js).
- Whether there is a separate Final-Round (July 6–19) deliverable/deadline (updated repo, live demo-day pitch, deck) distinct from Qualification deliverables.

## Sources

- [DoraHacks — Casper Agentic Buildathon detail](https://dorahacks.io/hackathon/casper-agentic-buildathon/detail)
- [DoraHacks — Casper Agentic Buildathon tracks](https://dorahacks.io/hackathon/casper-agentic-buildathon/tracks)
- [DoraHacks — Casper Agentic Buildathon Q&A](https://dorahacks.io/hackathon/casper-agentic-buildathon/qa)
- [DoraHacks — hackathon 2202 detail](https://dorahacks.io/hackathon/2202/detail)
- [DoraHacks — Galactica WDK Q&A (TZ inconsistency precedent)](https://dorahacks.io/hackathon/hackathon-galactica-wdk-2026-01/qa)
- [DoraHacks — Core Gaming Hackathon submission flow](https://dorahacks.io/hackathon/core-gaming-hackathon/submission)
- [DoraHacks — buidl 44571 (Casper DeFi Agent, dual-mode x402)](https://dorahacks.io/buidl/44571)
- [DoraHacks — buidl 44340 (Agent Casper)](https://dorahacks.io/buidl/44340)
- [DoraHacks — buidl 44571 facilitator pattern](https://dorahacks.io/buidl/44571)
- [hackathons.space — Casper Agentic Buildathon Qualification Round](https://www.hackathons.space/hackathons/casper-agentic-buildathon-2026-qualification-round)
- [Chainwire — Casper launches AI Toolkit / live x402 payments](https://chainwire.org/2026/06/04/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments/)
- [Business Insider — Casper Network launches AI Toolkit](https://markets.businessinsider.com/news/currencies/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments-1036225552)
- [Casper Network — X Space recap May 20 2026 (Manifest, RWAs, Buildathon)](https://www.casper.network/news/casper-x-space-recap-may-20-2026-casper-manifest-rwas-and-the-agentic-buildathon)
- [Casper Network — CSPR.fans](https://www.casper.network/news/cspr-fans)
- [Casper Network — Casper Hackathon 2026 (separate $25K event)](https://www.casper.network/news/casper-hackathon-2026-build-vote-shape-the-future-of-the-network)
- [Casper Network — joins ERC-3643](https://www.casper.network/news/casper-network-joins-erc-3643)
- [Casper Network — Manifest roadmap](https://www.casper.network/news/manifest)
- [Casper Network — Americorp / US parking on-chain](https://www.casper.network/news/americorp-investments-us-parking-industry-on-chain-with-casper)
- [Casper Network — Community X Space recap Sep 30 2025 (WiseLending)](https://www.casper.network/news/casper-community-x-space-recap-september-30-2025)
- [Casper Network — AI Toolkit](https://www.casper.network/ai)
- [Casper Network on X — Season 5 dual leaderboard (Jun 16 2026)](https://x.com/Casper_Network/status/2066889800230048156)
- [Reddit — CSPR.fans Season 5 (1.5M CSPR)](https://www.reddit.com/r/CasperCSPR/comments/1u0aqi5/csprfans_season_5_is_live_with_a_1500000_cspr/)
- [airdrops.io — CSPR.fans](https://airdrops.io/cspr-fans/)
- [CSPR.vote — Buildathon voting results (CAB26)](https://cspr.vote/cspr-fans-results/casper-agentic-buildathon-2026)
- [GitHub — coinbase/x402 HTTP transport spec](https://github.com/coinbase/x402/blob/main/specs/transports-v2/http.md)
- [GitHub — coinbase/x402 specification v2](https://github.com/coinbase/x402/blob/main/specs/x402-specification-v2.md)
- [GitHub — coinbase/x402 exact-EVM scheme](https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md)
- [Coinbase CDP — x402 network support](https://docs.cdp.coinbase.com/x402/network-support)
- [Cloudflare blog — x402](https://blog.cloudflare.com/x402/)
- [CSPR.cloud docs — x402 facilitator reference](https://docs.cspr.cloud/x402-facilitator-api/reference)
- [CSPR.cloud docs — x402 facilitator settle](https://docs.cspr.cloud/x402-facilitator-api/settle)
- [CSPR.cloud docs — x402 facilitator verify](https://docs.cspr.cloud/x402-facilitator-api/verify)
- [npm — @make-software/casper-x402](https://www.npmjs.com/package/@make-software/casper-x402)
- [GitHub — make-software/casper-x402 Go user guide](https://github.com/make-software/casper-x402/blob/master/go/docs/user-guide.md)
- [GitHub — make-software/casper-x402 JS README](https://github.com/make-software/casper-x402/blob/master/js/README.md)
- [GitHub — casper-ecosystem/casper-eip-712](https://github.com/casper-ecosystem/casper-eip-712)
- [GitHub — msanlisavas/casper-mcp](https://github.com/msanlisavas/casper-mcp)
- [CSPR.cloud docs — MCP server](https://docs.cspr.cloud/agentic-tools/mcp-server)
- [CSPR.cloud docs — overview](https://docs.cspr.cloud/documentation/overview)
- [CSPR.cloud docs — rate limits & quotas](https://docs.cspr.cloud/documentation/overview/rate-limits-and-quotas)
- [CSPR.cloud docs — Streaming API reference](https://docs.cspr.cloud/streaming-api/reference)
- [CSPR.cloud docs — connecting with an SDK](https://docs.cspr.cloud/casper-node-api/connecting-with-an-sdk)
- [CSPR.trade MCP — llms.txt](https://mcp.cspr.trade/llms.txt)
- [CSPR.trade MCP — SKILL.md](https://mcp.cspr.trade/SKILL.md)
- [CSPR.trade MCP — SDK docs](https://mcp.cspr.trade/docs/sdk)
- [npm — @make-software/cspr-trade-mcp](https://www.npmjs.com/package/@make-software/cspr-trade-mcp)
- [GitHub — make-software/cspr-trade-mcp](https://github.com/make-software/cspr-trade-mcp)
- [cspr.live — CSPR.trade Router contract package](https://cspr.live/contract-package/1dbac65585475fec53e5b1f9110923c8d232921702097e83105b36751d682186)
- [lib.rs — odra crate](https://lib.rs/crates/odra)
- [Odra docs — storage interaction](https://odra.dev/docs/basics/storage-interaction)
- [Odra docs — Casper backend](https://odra.dev/docs/backends/casper)
- [Odra docs — testing](https://odra.dev/docs/basics/testing)
- [Odra docs — Livenet backend](https://odra.dev/docs/backends/livenet)
- [Odra docs — Casper Contract Schema](https://odra.dev/docs/basics/casper-contract-schema)
- [Odra docs — odra-cli tutorial](https://odra.dev/docs/tutorials/odra-cli)
- [Odra docs — installation (2.5.0)](https://odra.dev/docs/2.5.0/getting-started/installation)
- [HackMD — Odra in 2026 roadmap](https://hackmd.io/UXi3ioU9Tla6klP1wLuvWQ)
- [Casper docs — installing contracts](https://docs.casper.network/developers/cli/installing-contracts)
- [Casper docs — gas concepts](https://docs.casper.network/next/concepts/economics/gas-concepts)
- [Casper docs — CEP-18 transfer](https://docs.casper.network/resources/tokens/cep18/transfer)
- [GitHub — casper-ecosystem/cep-78-enhanced-nft README](https://github.com/casper-ecosystem/cep-78-enhanced-nft/blob/dev/README.md)
- [GitHub — casper-network/ceps CEP-95 NFT standard](https://raw.githubusercontent.com/casper-network/ceps/master/text/0095-nft-standard.md)
- [Ethereum — EIP-3643 (T-REX)](https://eips.ethereum.org/EIPS/eip-3643)
- [Ethereum — EIP-7943 (uRWA)](https://eips.ethereum.org/EIPS/eip-7943)
- [Bitget — Casper joins ERC-7943](https://www.bitget.com/news/detail/12560605093544)
- [The Defiant — Casper 2.1 upgrade](https://thedefiant.io/news/blockchains/casper-activates-protocol-upgrade-2-1-doubling-block-speed-and-introducing-fee-burning-to)
- [Stobox blog — Casper × Stobox parking partnership](https://www.stobox.io/blog/casper-and-stobox-partner-to-bring-the-144b-u-s-parking-market-onchain)
- [CSPR.click docs — AI agent skills](https://docs.cspr.click/documentation/ai-agent-skills)
- [CSPR.click skill — SKILL.md (raw)](https://raw.githubusercontent.com/make-software/csprclick-examples/master/csprclick-skill/SKILL.md)
- [CSPR.click docs — cloud proxies reference](https://docs.cspr.click/cspr.click-sdk/reference/cloud-proxies.md)
- [CSPR.cloud — skill.md](https://cspr.cloud/skill.md)
- [Claude Agent SDK docs — MCP](https://code.claude.com/docs/en/agent-sdk/mcp)
- [CrewAI docs — MCP streamable HTTP](https://docs.crewai.com/v1.14.0/en/mcp/streamable-http)
- [GitHub — fleek-platform/eliza-plugin-mcp](https://github.com/fleek-platform/eliza-plugin-mcp)
- [Poloniex feed — Casper agentic tools / buildathon](https://www.poloniex.com/feed/article/in-depth/423418)
