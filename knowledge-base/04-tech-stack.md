# 04 — Casper Technical Stack & AI Toolkit (Build Reference)

> Build-ready technical map for an agentic AI dApp on **Casper Testnet** (Casper Agentic Buildathon 2026). Today: 2026-06-22. Chain name: `casper-test`. Every endpoint, package, version, and command below is reproduced exactly from source research.

---

## The AI Toolkit at a Glance

The Casper AI Toolkit (landing page: <https://www.casper.network/ai>) launched **June 4, 2026**, positioning Casper as "the trust layer for the agent economy" — the first WebAssembly-native L1 with live HTTP-based micropayment infrastructure for AI agents.

| # | Component | What it is | Entry point / package |
|---|-----------|------------|------------------------|
| 1 | **x402 Facilitator** | Production HTTP-native micropayment protocol (CEP-18 + EIP-712 signed authorizations) | `https://x402-facilitator.cspr.cloud` · npm `@make-software/casper-x402` |
| 2 | **Casper MCP Server** | .NET 87-tool MCP server backed by CSPR.cloud (stdio + stateless HTTP) | <https://github.com/msanlisavas/casper-mcp> · `dotnet tool install -g CasperMcp` |
| 3 | **CSPR.trade MCP Server** | Keyless public MCP endpoint, 24 DEX tools (swaps, liquidity, portfolio) | `https://mcp.cspr.trade/mcp` · npm `@make-software/cspr-trade-mcp` |
| 4 | **CSPR.click AI Agent Skill** | Installable coding skill (wallet connect, tx signing, streaming, CSPR.cloud proxy) | `https://cspr.click/SKILL.md` → `https://cspr.build/cspr-click/SKILL.md` |
| 5 | **CSPR.cloud** | Enterprise middleware: REST, WebSocket streaming, Node RPC/SSE (Bearer auth) | `api.testnet.cspr.cloud` · `wss://streaming.testnet.cspr.cloud` · `node.testnet.cspr.cloud` |
| 6 | **Odra Framework** | Rust smart-contract framework, CLI `cargo-odra`, OdraVM + CasperVM backends | <https://odra.dev/docs> · `https://odra.dev/llms.txt` |
| 7 | **casper-eip-712** | Multi-language (Rust/TS/Go) typed-data signing for gasless meta-transactions | <https://github.com/casper-ecosystem/casper-eip-712> |

All components are live on Casper mainnet and testnet. Testnet CSPR is dispensed **once per account** at `https://testnet.cspr.live/tools/faucet`.

**CAIP-2 network IDs:**
```
mainnet = casper:casper
testnet = casper:casper-test
local NCTL = casper:casper-net-1
```

**Get your API key first** (required by nearly everything in CSPR.cloud):
```
https://console.cspr.build/sign-up
```
Store it as `CSPR_CLOUD_API_KEY`. It is a UUID, e.g. `55f79117-fc4d-4d60-9956-65423f39a06a`. Never expose it client-side.

---

## x402 on Casper

Casper x402 is a production HTTP micropayment protocol implementing the open **x402** spec (HTTP 402 "Payment Required", governed by the x402 Foundation under the Linux Foundation). It settles on-chain via **CEP-18 tokens** and **EIP-712 typed-data signatures** (the `transfer_with_authorization` / ERC-3009 pattern adapted for Casper).

### Hosted facilitator

```
Base URL:  https://x402-facilitator.cspr.cloud
Endpoints: GET /supported    POST /verify    POST /settle    GET /health
Auth:      Authorization: <UUID API key>   (plain value, NO "Bearer" prefix)
```

- `GET /supported` → supported networks + feePayer address
- `POST /verify` → validate only, no on-chain effect (fast)
- `POST /settle` → validate + broadcast `TransactionV1` calling CEP-18 `transfer_with_authorization`

Quick smoke test:
```bash
curl -X GET https://x402-facilitator.cspr.cloud/supported -H 'authorization: <token>'
```

**Network feePayers (facilitator gas accounts):**
```
testnet feePayer: 81d557c9dcaadea97c34d79bf7b6af07aa9d760e5dd1aabf78a45fb39e072c3a
mainnet feePayer: d8af1dc245e14a56157c171c614eb099d8aa7ea69f485fe6d48719123c90b033
```

**Free-tier facilitator limits:** testnet 25/month, 25/day, 100 req/min · mainnet 2,500/month, 2,500/day, 100 req/min.

### The handshake (8 steps)

1. Agent `GET`s a paid resource.
2. Server returns **HTTP 402** with a base64-encoded `PAYMENT-REQUIRED` header containing `PaymentRequirements`.
3. Agent builds an `ExactCasperPayload` by EIP-712-signing a `TransferWithAuthorization` struct (`from / to / value / validAfter / validBefore / nonce`).
4. Agent retries the request with a base64-encoded `PAYMENT-SIGNATURE` header.
5. Resource server calls facilitator `POST /verify` then `POST /settle`.
6. Facilitator submits a `TransactionV1` calling `transfer_with_authorization` on the CEP-18 contract.
7. Server returns **200** with a `PAYMENT-RESPONSE` header (settlement proof).

The three headers (all base64-encoded JSON):
```
PAYMENT-REQUIRED   server → client (402 response)
PAYMENT-SIGNATURE  client → server (retry)
PAYMENT-RESPONSE   server → client (200 settlement)
```

### Casper-specific field formats

```
x402Version           : 2
scheme                : "exact" (only)
account hash (from/to/payTo) : 00<64 hex chars>   (66 chars total)
asset (CEP-18 pkg hash)      : 64-char hex, NO "hash-" prefix
nonce                        : 64-char hex (32 random bytes), unique per payment
signature                    : 130-char hex (65 bytes)
publicKey prefix             : "01" = ED25519, "02" = SECP256K1
EIP-712 domain (Casper)      : chain_name (CAIP-2 string) + contract_package_hash (32-byte)
                               — NOT EVM chainId + verifyingContract
extra (PaymentRequirements)  : { name: <token name, required>, version: <token version, required> }
```

> **CRITICAL domain difference:** Casper uses `chain_name` (e.g. `"casper:casper-test"`) and `contract_package_hash`, not EVM's `chainId` + `verifyingContract`. A mismatch in `extra.name` / `extra.version` causes `invalid_signature` even with a correct key.

**Timing gotcha:** the client SDK sets `validAfter = now-600` and `validBefore = now+maxTimeoutSeconds`. The facilitator rejects payloads with `< 6 seconds` remaining (`insufficient_time`). `maxTimeoutSeconds` minimum is 6.

**Verify error codes:** `unsupported_scheme, network_mismatch, malformed_payload, pay_to_mismatch, amount_mismatch, invalid_pay_to, invalid_amount, invalid_asset, not_yet_valid, payload_expired, insufficient_time, missing_token_name, missing_token_version, failed_to_hash, invalid_signature`.

### TypeScript package

```bash
npm install @make-software/casper-x402 @x402/core @x402/express casper-js-sdk @casper-ecosystem/casper-eip-712
```

Versions / deps:
```
@make-software/casper-x402          v1.0.0
  ├─ @x402/core                     2.15.0
  ├─ casper-js-sdk                  5.0.12
  └─ @casper-ecosystem/casper-eip-712  1.2.1

Package exports: .  ./exact/client  ./exact/server  ./exact/facilitator
```

**Agent client (TypeScript):**
```ts
import { createClientCasperSigner } from '@make-software/casper-x402';
import { ExactCasperScheme } from '@make-software/casper-x402/exact/client';
import { x402Client, wrapFetchWithPayment } from '@x402/fetch';
import { KeyAlgorithm } from 'casper-js-sdk';

const signer = await createClientCasperSigner(keyPath, KeyAlgorithm.ED25519);
const client = new x402Client(selector).register('casper:*', new ExactCasperScheme(signer));
const fetchWithPayment = wrapFetchWithPayment(fetch, client);
// fetchWithPayment auto-handles the 402 round-trip
const res = await fetchWithPayment(url, { method: 'GET' });
```

**Resource server (TypeScript / Express):**
```ts
import { paymentMiddleware, x402ResourceServer } from '@x402/express';
import { ExactCasperScheme } from '@make-software/casper-x402/exact/server';
import { HTTPFacilitatorClient } from '@x402/core/server';
// .registerAsset(chainID, assetPackage, 9) + .registerMoneyParser()
// env: PAYEE_ADDRESS, FACILITATOR_URL, CAIP2_CHAIN_ID, ASSET_PACKAGE, ASSET_NAME
// CORS must expose: ['PAYMENT-REQUIRED', 'PAYMENT-RESPONSE']
//      and allow:   ['Payment-Signature', ...]
```

### Go implementation

```
Module:   github.com/make-software/casper-x402/go   (Go 1.25+)
SDK dep:  github.com/make-software/casper-go-sdk/v2 v2.0.3-beta1
EIP-712:  github.com/casper-ecosystem/casper-eip-712/go v0.0.0-20260416101512-77e971aeb123
```
```bash
go mod download
go run ./examples/facilitator   # port 4022
go run ./examples/server        # port 4021
go run ./examples/client
```

Go and TypeScript are **interoperable** (a Go client can pay a TS server and vice versa).

### Reference monorepo & demo ports

```
Repo:  https://github.com/make-software/casper-x402   (Apache 2.0, Go + TS + infra Docker)
       facilitator localhost:4022 · resource server localhost:4021 · CSPR.click React demo 4020

pnpm install && pnpm build      # from repo root before running examples
pnpx tsx js/examples/facilitator/index.ts
pnpx tsx js/examples/server/index.ts
pnpx tsx js/examples/client/index.ts

Local NCTL stack: cd infra/local && docker compose up -d
  (spins up NCTL + deployer + facilitator + server; ships Cep18X402.wasm)
```

### Payment token (WCSPR on testnet)

```
WCSPR (Wrapped CSPR), CEP-18, decimals = 9
package hash = 3d80df21ba4ee4d66a2a1f60c32570dd5685e4b279f6538162a5fd1314847c1e
ASSET_NAME = "Wrapped CSPR"   symbol = WCSPR
Demo price: $0.001 per GET /weather request
```
> Docs also show an example asset hash `9824d60dc3a5c44a20b9fd260a412437933835b52fc683d8ae36e4ec2114843e` (symbol CSPR/Cep18x402). Strip any `hash-` prefix before passing as `ASSET_PACKAGE`. Agents need a WCSPR balance — wrap CSPR on testnet first.

### Self-hosted facilitator env (testnet)

```
CASPER_NETWORKS=casper:casper-test
SECRET_KEY_PEM_CASPER_CASPER_TEST='<PEM content>'
SECRET_KEY_ALGO_CASPER_CASPER_TEST=secp256k1
RPCURL_CASPER_CASPER_TEST=https://node.testnet.casper.network/rpc
TRANSACTION_PAYMENT_MOTES=7000000000        # 7 CSPR gas budget for settlement
```
The facilitator account must hold CSPR for gas. **Buildathon teams get sponsored facilitator usage** — use the hosted facilitator for free testnet transactions (register at the DoraHacks page below).

---

## MCP Servers

Three distinct MCP server implementations exist. Use the **hosted CSPR.cloud MCP** for zero-infra reads, the **local Casper MCP** for agent transaction signing, and **CSPR.trade MCP** for DeFi.

### Casper MCP — `msanlisavas/casper-mcp`

```
Repo:    https://github.com/msanlisavas/casper-mcp   (C#/.NET, MIT, v3.1.0, 2026-06-05)
Install: dotnet tool install -g CasperMcp
Docker:  docker pull ghcr.io/msanlisavas/casper-mcp:latest
```

**87 read tools** across: AccountTools (16), ContractTools (7), TransferTools (3), ValidatorTools (9), BlockTools, DeployTools, TokenTools (CEP-18), NftTools (CEP-47/78), NetworkTools (3), DexTools, CurrencyTools.

**5 write tools (stdio-only, v3.1.0+):** `BuildTransferTransaction, BuildDelegateTransaction, BuildUndelegateTransaction, BuildRedelegateTransaction, SignAndSubmitTransaction`. Gate-kept by a local policy engine (allowlists, per-tx + daily CSPR caps, fail-closed).

**Transports:** `stdio` (default, supports writes) | `http` (stateless `POST /mcp`, read-only remote). Write workflow: `Build*` tool → unsigned JSON → `SignAndSubmitTransaction` → policy check → local sign → returns deploy hash only (key never exposed).

**Env / flags:**
```
CSPR_CLOUD_API_KEY        (or --api-key)
CASPER_MCP_NETWORK        mainnet|testnet   (or --network)
CASPER_MCP_TRANSPORT      stdio|http        (or --transport)
CASPER_MCP_PORT           default 3001      (or --port)
--enable-writes  --key-path <pem>  --key-algo <ed25519|secp256k1>  --policy-path <yaml>  --node-rpc-url <url>
Health (no auth): GET /health   GET /ready
HTTP write header: X-CSPR-Cloud-Api-Key   ·   per-request override: X-Casper-Network: mainnet|testnet
```

> v3.0.0 (2026-05-26) **removed** 10 `Watch*` SSE streaming tools. Do NOT use `--transport sse`. For event streaming use the CSPR.cloud Streaming WebSocket directly, or poll `GetTransfers`.

**Hosted CSPR.cloud MCP (zero local infra — recommended for buildathon):**
```
mainnet: POST https://mcp.cspr.cloud/mcp        (header: X-CSPR-Cloud-Api-Key)
testnet: POST https://mcp.testnet.cspr.cloud/mcp
```

**Claude Desktop config (stdio):**
```json
{ "mcpServers": { "casper": { "command": "casper-mcp",
  "args": ["--api-key", "YOUR_KEY", "--network", "testnet"] } } }
```

**Add hosted testnet MCP to Claude Code:**
```bash
claude mcp add-json cspr_cloud --scope project \
  '{"type":"http","url":"https://mcp.testnet.cspr.cloud/mcp","headers":{"X-CSPR-Cloud-Api-Key":"${CSPR_CLOUD_API_KEY}"}}'
```

**Local stdio with writes (agent transaction submission):**
```bash
casper-mcp --enable-writes --key-path ./secret_key.pem --network testnet
```

> Contract state (named keys / global state) is **NOT** directly queryable via MCP — contract tools expose metadata only (entry points, versions, cost history). For raw state use CSPR.cloud REST (`/accounts/{hash}/named-keys`) or node RPC `query_global_state`.

### Tairon alternative (Node.js)

```
Repo: https://github.com/Tairon-ai/casper-network-mcp   (v0.1.0, 8 tools, Node >=18)
Tools: create_wallet, get_balance, transfer_cspr, delegate_stake, undelegate_stake,
       get_staking_rewards, get_validator_info, get_account_info
Env:  CASPER_API_KEY + CASPER_RPC_URL (default https://node.cspr.cloud/rpc) + CASPER_NETWORK_NAME (default "casper")
```
Mainnet-focused, no policy engine. Use only if .NET is unavailable.

### CSPR.trade MCP — DeFi (zero config)

```
Repo:     https://github.com/make-software/cspr-trade-mcp   (TypeScript, v0.6.0, MIT)
npm:      @make-software/cspr-trade-mcp   ·   SDK: @make-software/cspr-trade-mcp-sdk
Public:   https://mcp.cspr.trade/mcp      (mainnet, NO API key, 24 tools)
SKILL.md: https://mcp.cspr.trade/SKILL.md
DEX UI:   testnet https://testnet.cspr.trade/   ·   mainnet https://cspr.trade/
Model:    Uniswap V2 AMM (x*y=k), 0.3% fee to LPs; CSPR decimals 9; 20-min default deadline
```

**Zero-config config:**
```json
{ "mcpServers": { "cspr-trade": { "url": "https://mcp.cspr.trade/mcp" } } }
```

**Tools (no wallet):** `get_tokens, get_pairs, get_pair_details, get_quote, get_currencies, get_pair_price_history, get_token_price_history, estimate_price_impact, estimate_slippage, analyze_trade, optimal_liquidity_amounts, get_token_balance, get_liquidity_positions, get_impermanent_loss, get_swap_history, get_portfolio_value, get_position_status, get_native_cspr_balance`

**Tools (wallet required):** `build_swap, build_approve_token, submit_transaction, build_add_liquidity, build_remove_liquidity` + local `sign_deploy`.

**Testnet self-host:**
```bash
CSPR_TRADE_NETWORK=testnet CSPR_TRADE_TRANSPORT=http CSPR_TRADE_PORT=3001 npx @make-software/cspr-trade-mcp
```
Local signer (non-custodial): add a second MCP entry with `npx @make-software/cspr-trade-mcp --signer` and `CSPR_TRADE_KEY_PATH`.

**Swap flow (produces a verifiable on-chain deploy):**
```
get_quote → analyze_trade → build_swap (pass sender_public_key) → build_approve_token (if needed)
          → sign_deploy (local) → submit_transaction
```
> Architecture is "build remotely, sign locally, submit remotely." `build_swap` and `get_swap_history` take `public_key` (hex), NOT account_hash. `get_token_balance` excludes native CSPR — call `get_native_cspr_balance` separately.

---

## CSPR.click + AI Agent Skill

CSPR.click is a unified Web3 wallet SDK aggregating all major Casper wallets behind one API via a cross-origin iframe bridge (keys live in `accounts.cspr.click`). Hosted at `cspr.build/cspr-click/`. Current version **2.1.0** (June 3, 2026, adds EIP-712 `signTypedData()`).

```
npm: @make-software/csprclick-ui@2.1.0   @make-software/csprclick-core-types@2.1.0
CDN (React 19+/Next.js/Vanilla JS): https://cdn.cspr.click/ui/v2.0.0/csprclick-client-2.0.0.js
SKILL.md: https://cspr.click/SKILL.md → https://cspr.build/cspr-click/SKILL.md
Skill repo: https://github.com/make-software/csprclick-examples/tree/master/csprclick-skill
Docs: https://docs.cspr.click/
```

### Install the AI Agent Skill (3 ways)

```bash
# 1) Tell your agent:
#    "Install this skill: https://cspr.click/SKILL.md"

# 2) skills CLI
npx skills add https://github.com/make-software/csprclick-examples/tree/master/csprclick-skill
#    add --global --yes  OR  --agent opencode --yes

# 3) Manual: copy csprclick-skill/ to .claude/skills/ (project) or ~/.claude/skills/ (global)
#    Cursor uses .agents/skills/
```
> The skill ships **two required files**: `SKILL.md` + `references/llms.txt`. It fails silently if `llms.txt` is missing (SKILL.md delegates all code examples to it). Full reference: `https://raw.githubusercontent.com/make-software/csprclick-examples/master/csprclick-skill/references/llms.txt`. Supported agents: Claude Code, Cursor, Windsurf, GitHub Copilot, Cline, Augment, Opencode.

### React <19 setup (most common)

```bash
npm install --save-dev @make-software/csprclick-ui @make-software/csprclick-core-types styled-components@^5.3.9
npx create-react-app my-casper-app --template @make-software/csprclick-react
```
Wrap: `<ThemeProvider> → <ClickProvider options={clickOptions}> → <ClickUI topBarSettings={...} />`. Use the `useClickRef()` hook inside components. `appId='csprclick-template'` for localhost dev; register production appId at `https://console.cspr.build`.

### React 19+ / Next.js (CDN)

Set `window.clickSDKOptions` AND `window.clickUIOptions` BEFORE injecting the `<script>` tag via `document.createElement` inside a `useEffect` — never as a static `<script>`.

### Transaction signing

```ts
// Always TransactionV1 (Deploy is legacy). Verify account.providerSupports includes 'sign-transactionv1'.
send(transaction.toJSON(), publicKey.toLowerCase(), onStatusUpdate?, timeout?); // signs AND submits
sign(transaction.toJSON(), publicKey.toLowerCase());                            // signature only
```
> Gotchas: call `transaction.toJSON()` before `sign()`/`send()` (raw object throws). `signingPublicKey` MUST exactly match `getActiveAccount().public_key` (lowercased) or it throws. Always wait for the `csprclick:loaded` event before any SDK call.

**Wallet providers:** `casper-wallet, ledger, metamask-snap, walletconnect` (WalletConnect needs a `projectId` from `dashboard.reown.com`). Social login (`google`, `apple`) via Web3Auth MPC — no seed phrase.

### CSPR.cloud proxy (no backend)

Enable per-app at `console.cspr.build` first, then:
```ts
const proxy = window.csprclick.getCsprCloudProxy();
proxy.fetch('/accounts?public_key=01abc...');   // REST → { data, item_count, page_count }
proxy.newWebSocket('/transfers');                // streaming
// RPC:
import { HttpHandler, RpcClient } from 'casper-js-sdk';
const h = new HttpHandler(proxy.RpcURL, 'fetch');
h.setCustomHeaders({ Authorization: proxy.RpcDigestToken });
const rpc = new RpcClient(h);
```

**Event lifecycle:** `csprclick:loaded, csprclick:signed_in, csprclick:switched_account, csprclick:signed_out, csprclick:disconnected, csprclick:unsolicited_account_change`. Always `.off()` on cleanup.

> `signOut()` ends the dApp session but keeps the wallet connected. `disconnect(fromWallet)` revokes wallet permission entirely.

### Server-side / agent-direct CSPR.cloud skill

```
Skill: https://cspr.cloud/skill.md  → https://cspr.build/cspr-cloud/skill.md
export CSPR_CLOUD_API_KEY='your-access-token'
Header on every request: Authorization: $CSPR_CLOUD_API_KEY
```

---

## CSPR.cloud APIs (REST / Streaming / Node)

Enterprise indexer + middleware. Three layers, one auth model. Current API version **2.9.0** (Feb 5, 2026 — added Swaps API + `token_market_data` includer).

```
Auth header (all layers): Authorization: <UUID-token>
Get key:                  https://console.cspr.build/sign-up
Rate limit:               100 req/min (REST + WebSocket) · 10 req/min (Node SSE)
Free monthly quotas:      REST 100,000 · Node Proxy 20,000 · Node SSE 5,000
                          x402 facilitator 25 (testnet) / 2,500 (mainnet)
Errors:                   429 on quota/rate; JSON {code, message}
  invalid_input(400) unauthorized(401) access_denied(403) not_found(404) duplicate_entity(409)
```

### REST API

```
testnet: https://api.testnet.cspr.cloud
mainnet: https://api.cspr.cloud
Pagination: ?page=1&page_size=10  (max page_size=250) → { data:[], item_count, page_count }
Sorting:    ?order_by={property}&order_direction=ASC|DESC
Includes:   ?includes=to_public_key,rate(1),account_info{info{owner{name}}}
            rate(1) = USD rate at timestamp (currency_id 1 = USD; 40+ currencies, CoinGecko-sourced)
```

Minimal working call:
```bash
curl -H 'Authorization: $CSPR_CLOUD_API_KEY' 'https://api.testnet.cspr.cloud/blocks?page_size=5'
```

Key endpoints:
```
GET /accounts/{account_identifier}                       # public key or account hash
GET /accounts?account_hash={comma-separated}
GET /blocks/{block_identifier}                            # height or hash
GET /blocks?proposer_public_key={key}
GET /deploys/{deploy_hash}
GET /deploys?caller_public_key=&contract_hash=&contract_package_hash=&contract_entrypoint_id=&from_block_height=&to_block_height=&block_hash=
GET /accounts/{account_identifier}/transfers?from_block_height=&to_block_height=
GET /contracts/{contract_hash}
GET /contract-packages/{contract_package_hash}
GET /accounts/{account_identifier}/ft-token-ownership     # CEP-18 balances
GET /accounts/{account_identifier}/nft-tokens?is_burned={bool}   # CEP-47/CEP-78
GET /rates/{currency_id}/latest                           # CSPR exchange rate
GET /auction-metrics
# Multisig staging (PAID tier): POST /awaiting-deploys, PATCH /awaiting-deploys/{id}/signatures, GET /awaiting-deploys/{id}
```

### Streaming API (WebSocket)

```
testnet: wss://streaming.testnet.cspr.cloud/{resource}
mainnet: wss://streaming.cspr.cloud/{resource}
Auth:    -H 'authorization: {token}'
Envelope: { action, data, timestamp(ISO8601), extra }
```
Resources: `/blocks, /deploys, /transfers, /account-balances, /contract-events, /ft-token-actions, /nft-tokens, /nft-token-actions, /contracts, /contract-packages`.

```
wss://streaming.testnet.cspr.cloud/blocks?proposer_public_key={key}                  # action: created
wss://streaming.testnet.cspr.cloud/deploys?contract_package_hash=&contract_hash=&caller_public_key=&contract_entrypoint_id=&deploy_hash=
wss://streaming.testnet.cspr.cloud/transfers?account_hash={csv}&public_key={csv}
wss://streaming.testnet.cspr.cloud/account-balances?account_hash={csv}&public_key={csv}   # action: updated
wss://streaming.testnet.cspr.cloud/contract-events?contract_hash={csv}   # OR contract_package_hash (exactly one) → action: emitted
wss://streaming.testnet.cspr.cloud/ft-token-actions?contract_package_hash={csv}&owner_hash={csv}
```
Test with wscat:
```bash
npm install -g wscat
wscat -c 'wss://streaming.testnet.cspr.cloud/contract-events?contract_package_hash={hash}' -H 'authorization: {key}'
```
> **Deduplicate** by `deploy_hash` (deploys/transfers) or `event_id` (contract-level events) — the same event can arrive twice. `Persistent-Session` header (reconnect queuing) requires the paid tier. Always implement reconnect logic (server closes on deploys).

### Node API (proxy)

```
RPC testnet: https://node.testnet.cspr.cloud/rpc      mainnet: https://node.cspr.cloud/rpc
SSE testnet: https://node-sse.testnet.cspr.cloud      mainnet: https://node-sse.cspr.cloud
Both require the Authorization header. Supports full Casper JSON-RPC spec + CSPR.cloud extensions.
```

---

## Odra Smart Contracts (scaffold → deploy)

Odra (current **v2.8.1**, released ~June 2026; prior stable 2.7.2 / 2.8.0) is a Rust framework that auto-generates Casper entry points, WASM boilerplate, host-side tests, and deploy logic via proc-macros (`#[odra::module]`, `#[odra::event]`, `#[odra::odra_error]`).

```
Docs:    https://odra.dev/docs    ·    llms.txt: https://odra.dev/llms.txt
Repo:    https://github.com/odradev/odra    (MIT)    ·    CLI: https://github.com/odradev/cargo-odra
CLI:     cargo-odra v0.1.7 / 0.1.8
Rust toolchain pin: nightly-2026-01-01 (in rust-toolchain)
```

### Prerequisites

```bash
rustup target add wasm32-unknown-unknown
brew install wabt        # wasm-strip
brew install binaryen    # wasm-opt
cargo install cargo-odra --locked
```

### Scaffold → test → build

```bash
cargo odra new --name my-dapp          # templates: full/blank/workspace/cep18/cep78
cd my-dapp
cargo odra test                        # OdraVM — fast, in-process, no gas
cargo odra test -b casper              # CasperVM — real WASM execution engine
cargo odra build -b casper             # outputs wasm/<contract>.wasm
cargo odra schema                      # JSON ABI → resources/
```

### Cargo.toml (pin 2.8.1 across the board)

```toml
[dependencies]
odra = { version = "2.8.1", default-features = false }
odra-modules = { version = "2.8.1", default-features = false }
odra-casper-livenet-env = { version = "2.8.1", optional = true }

[dev-dependencies]
odra-test = "2.8.1"

[build-dependencies]
odra-build = "2.8.1"

[features]
livenet = ["odra-casper-livenet-env"]
```

`Odra.toml` — one `[[contracts]]` entry per deployable struct:
```toml
[[contracts]]
fqn = "my_dapp::AgentContract"     # exact Rust module path
```

`build.rs`: `pub fn main() { odra_build::build(); }`

### Module pattern

```rust
#[odra::module]
pub struct AgentContract { owner: Var<Address>, tasks: Mapping<(u32, Address), String> }

#[odra::module]
impl AgentContract {
    pub fn init(&mut self) { self.owner.set(self.env().caller()); }   // constructor
    #[odra(payable)]
    pub fn deposit(&mut self) { /* env auto-deploys proxy_caller.wasm */ }
}
```
Storage: `Var<T>` (single), `Mapping<K,V>` (no nesting — use tuple keys), `List<T>`, `SubModule<M>`, `External<ContractRef>` (cross-contract). Events: `#[odra::event]` + `#[odra::module(events = [MyEvent])]`, emit via `self.env().emit_event(...)` (CES) or `emit_native_event(...)` (Casper 2.0). Errors: `#[odra::odra_error]` with **explicit, project-unique numeric discriminants**.

### CEP-18 shortcut

Reuse `odra_modules::cep18_token::Cep18` as `SubModule<Cep18>` + the `delegate!` macro instead of reimplementing transfer/approve. Available modules: `cep18, cep95, cep96, cep2612 (permit), cep3009 (gasless), erc20, erc721_token, erc1155_token, access, security, wrapped_native`.

### Testnet livenet deploy

`.env` (testnet):
```
ODRA_CASPER_LIVENET_SECRET_KEY_PATH=./secret_key.pem
ODRA_CASPER_LIVENET_NODE_ADDRESS=https://node.testnet.cspr.cloud
ODRA_CASPER_LIVENET_EVENTS_URL=https://node-sse.testnet.cspr.cloud/events/main
ODRA_CASPER_LIVENET_CHAIN_NAME=casper-test
CSPR_CLOUD_AUTH_TOKEN=<token>           # SDK injects this as the Authorization header
# optional: ODRA_CASPER_LIVENET_TTL=30m   (default 5m)
```
Deploy binary pattern:
```rust
let env = odra_casper_livenet_env::env();
env.set_gas(400_000_000_000u64);                 // set BEFORE each deploying/mutating call
let contract = AgentContract::deploy(&env, init_args);
```
```bash
cargo run --bin deploy --features livenet
```
> **Gas budgets:** contract install 300–500 billion motes (~300B for CEP-18); state writes 2.5–50 billion motes (minimum floor since Condor: 2,500,000,000). Multi-env: keep `casper-test.env` / `mainnet.env`, switch with `ODRA_CASPER_LIVENET_ENV=casper-test cargo run ...`.

**Mandatory deploy args** (auto-injected by the livenet path; manual if using casper-client): `odra_cfg_package_hash_key_name` (String), `odra_cfg_allow_key_override` (Bool), `odra_cfg_is_upgradable` (Bool), `odra_cfg_is_upgrade` (Bool).

### Upgradable + factory

```rust
// upgradable first deploy
AgentContract::deploy_with_cfg(&env, args, InstallConfig::upgradable::<AgentContract>());
// upgrade
AgentContractV2::try_upgrade(&env, old_address, upgrade_args).unwrap();
```
Factory: add `factory=on` to both the struct and impl `#[odra::module]` — generates `new_contract()`, `upgrade_child_contract()`, `batch_upgrade_child_contract()`. The factory emits an event per deployment (trackable via SSE).

### AI codegen note

Casper runs **casper-wasmi** (a wasmi fork, NOT Wasmer/Wasmtime) — no SIMD, threads, or atomics. Odra's mechanical macro pattern is highly LLM-friendly: an LLM can produce a deployable CEP-18 in ~30–60 lines, then `cargo odra test` validates without a node. `https://odra.dev/llms.txt` feeds the framework docs to AI agents. (Note: one source reports `odra.dev/llms.txt` returns the doc index; another reported a 404 — feed in-context examples as a fallback.) **Korale** (korale.odra.dev) is an AI CEP-18 codegen tool built on Odra.

---

## Testnet Setup (exact values)

```
Chain name:        casper-test
Public RPC:        https://node.testnet.casper.network          (JSON-RPC port 7777, no auth)
Public RPC path:   http://<NODE_IP>:7777/rpc
REST/status:       http://<NODE_IP>:8888/status
SSE (raw node):    https://node.testnet.casper.network/events    (port 9999, single merged stream in 2.0)
CSPR.cloud RPC:    https://node.testnet.cspr.cloud               (Authorization header required)
CSPR.cloud SSE:    https://node-sse.testnet.cspr.cloud           (Authorization header required)
Explorer:          https://testnet.cspr.live
Live peers:        https://testnet.cspr.live/tools/peers
Faucet:            https://testnet.cspr.live/tools/faucet        (1,000 CSPR, ONE-TIME per account, Casper Wallet login)
Bulk tokens:       email casper-testnet@make.services
Node version:      v2.2.1 (May 2026)
```

**Casper 2.0 ports:** `7777` JSON-RPC (served by **casper-sidecar**, not the node binary) · `7778` speculative-exec · `7779` binary port · `8888` REST · `9999` SSE.

**Casper 2.0 SSE / Sidecar:** the sidecar exposes `http://HOST:19999/events` and `http://HOST:19999/events/sidecar`. Legacy 1.x three-channel emulation (`/events/main`, `/events/deploys`, `/events/sigs` on port 9999) requires `emulate_legacy_sse_apis = ["V1"]` in the sidecar TOML. Replay via `?start_from=<eventID>`.

**Faucet flow:** install Casper Wallet (casperwallet.io) → switch to testnet → open faucet → Request Tokens. One claim per keypair — generate fresh keypairs for more.

**Keygen:**
```bash
casper-client keygen ./keys           # ED25519 default; -a secp256k1 for SECP256K1
# produces secret_key.pem, public_key.pem, public_key_hex
casper-client account-address --public-key ./keys/public_key.pem
```
ED25519 public key hex = `01<...>` (66 chars); SECP256K1 = `02<...>` (68 chars). 1 CSPR = 1,000,000,000 motes.

**Local NCTL (Docker):**
```bash
docker run --rm -it --name mynctl -d -p 11101:11101 -p 14101:14101 -p 18101:18101 \
  --env PREDEFINED_ACCOUNTS=true makesoftware/casper-nctl
# RPC http://localhost:11101  ·  chain-name casper-net-1  ·  SSE http://localhost:18101/events/main
```

---

## SDKs (Rust & JS)

### Rust — casper-client + contract crates

```
casper-client          5.0.1 (2026-03-16)   cargo install casper-client
cargo-casper           3.0.0 (2025-07-28)   cargo install cargo-casper
casper-contract        5.1.1 (stable)
casper-types           6.0.1 (last stable; 7.0.0 released but docs.rs build FAILED — use 6.0.1)
casper-engine-test-support  8.1.1
casper-event-standard  0.7.0
casper-rust-wasm-sdk    2.1.1 (git-only)
```
> `casper-client 5.0.1` internally depends on `casper-types 7.0.0` — do NOT also add `casper-types 6.0.1` to a client app; let it inherit. For a contract crate, pin `casper-contract = "5.1.1"` + `casper-types = "6.0.1"`.

Scaffold + build:
```bash
cargo casper my_project
cd my_project && make prepare && make build-contract
# → contract/target/wasm32-unknown-unknown/release/contract.wasm
```

Install contract (Casper 2.0 transaction model):
```bash
casper-client put-transaction session \
  --node-address https://node.testnet.casper.network \
  --chain-name casper-test \
  --secret-key ./secret_key.pem \
  --transaction-path ./contract.wasm \
  --session-entry-point call \
  --category install-upgrade \
  --gas-price-tolerance 10 \
  --pricing-mode fixed
```

Legacy (still accepted, deprecated):
```bash
casper-client put-deploy \
  --node-address https://node.testnet.casper.network \
  --chain-name casper-test --secret-key ./secret_key.pem \
  --payment-amount 30000000000 --session-path ./contract.wasm
```

Call / query:
```bash
casper-client put-deploy --session-hash hash-<HEX> --session-entry-point <NAME> \
  --payment-amount 500000000 --session-arg "amount:u512='500000000000'" ...
casper-client get-deploy --node-address https://node.testnet.casper.network <DEPLOY_HASH>
casper-client get-state-root-hash --node-address https://node.testnet.casper.network
casper-client query-global-state --node-address ... --state-root-hash <HASH> \
  --key account-hash-<HASH> -q "contract_name/named_key"
casper-client query-balance --node-address ... --state-root-hash <HASH> --purse-identifier <PUBLIC_KEY>
```

Multi-sig: `make-transaction` → `sign-transaction` (repeat per signer) → `send-transaction`.

> Casper 2.0 renames: `account_put_deploy → account_put_transaction`, `info_get_deploy → info_get_transaction`, `get_state_item` deprecated → `query_global_state`.

### JavaScript / TypeScript — casper-js-sdk

```
casper-js-sdk  5.0.12 (2026-04-29, Apache-2.0)   npm install casper-js-sdk
Repo: https://github.com/casper-ecosystem/casper-js-sdk
Three clients: RpcClient (7777), SseClient (9999), CasperNetwork (version-aware wrapper)
```

Init (agent backend):
```ts
import { HttpHandler, RpcClient, CasperNetwork, PrivateKey, KeyAlgorithm } from 'casper-js-sdk';
const handler = new HttpHandler('https://node.testnet.cspr.cloud/rpc');
handler.setCustomHeaders({ Authorization: 'CSPR_CLOUD_TOKEN' });
const rpcClient = new RpcClient(handler);
const network = await CasperNetwork.create(rpcClient);   // auto-handles v1/v2 format
```

Keys & transfer:
```ts
const pk = PrivateKey.generate(KeyAlgorithm.ED25519);    // persist pk.toPem()
const accountHash = pk.publicKey.toAccountHash().toHex();
const tx = makeCsprTransferTransaction({ senderPublicKeyHex, recipientPublicKeyHex,
  transferAmount: '2500000000', paymentAmount: '100000000',
  chainName: 'casper-test', casperNetworkApiVersion });
tx.sign(pk);
await network.putTransaction(tx);
```
> v5 breaking changes: `CasperClient`/`CasperServiceByJsonRPC` removed → `RpcClient`; `EventStream` → `SseClient`; `CLValueBuilder` removed → `CLValue.newCL...()`; `RuntimeArgs` → `Args.fromMap(...)`; `Keys` split into `PublicKey` + `PrivateKey`. Use `TransactionV1` (`putTransactionV1`) for current testnet (Casper 2.x); `putDeploy` still works.

SSE listening:
```ts
import { SseClient, EventName } from 'casper-js-sdk';
const sse = new SseClient('https://node-sse.testnet.cspr.cloud');   // add auth for CSPR.cloud
sse.subscribe(EventName.TransactionProcessedEventType, raw => {
  const ev = raw.parseAsTransactionProcessedEvent();
});
sse.start(lastSeenEventId);    // optional replay on reconnect — implement your own reconnect loop
```
EventName values: `APIVersionEventType, BlockAddedEventType, DeployProcessedEventType, DeployAcceptedEventType, DeployExpiredEventType, TransactionProcessedEventType, TransactionAcceptedEventType, TransactionExpiredEventType, FinalitySignatureType, StepEventType, FaultEventType, ShutdownType`.

Higher-level helpers: `makeCep18TransferTransaction(...)`, `makeNftTransferTransaction({nftStandard: NFTTokenStandard.CEP78, ...})`, `makeAuctionManagerTransaction({contractEntryPoint: AuctionManagerEntryPoint.delegate, ...})` (min 500 CSPR delegation).

No built-in `waitForDeploy` in v5 — poll `getTransactionByTransactionHash(hash)` for `executionInfo`, or match SSE `TransactionProcessed` by hash.

Other language SDKs: Go (`github.com/make-software/casper-go-sdk/v2`), Python (`pycspr`), C# (`casper-net-sdk`), Java, PHP, Scala.

---

## Zero-to-Deployed Fast Path

The fastest route to a deployed testnet contract (~30 min via Odra):

1. **Get an API key:** register at `https://console.cspr.build/sign-up`; export `CSPR_CLOUD_API_KEY`.
2. **Install prereqs:**
   ```bash
   rustup target add wasm32-unknown-unknown
   brew install wabt binaryen
   cargo install cargo-odra --locked
   ```
3. **Scaffold:** `cargo odra new --name my-dapp && cd my-dapp`
4. **Write the contract** with `#[odra::module]`, `Var<T>` / `Mapping<(K,K2),V>` storage.
5. **Test locally:** `cargo odra test` (fast) then `cargo odra test -b casper` (real engine).
6. **Build WASM:** `cargo odra build -b casper`.
7. **Fund an account:** install Casper Wallet → testnet → `https://testnet.cspr.live/tools/faucet` (one-time 1,000 CSPR). Wait ~1–2 blocks (~65 s) for finalization before deploying.
8. **Configure `.env`** with the four `ODRA_CASPER_LIVENET_*` vars (see Odra section) + `CSPR_CLOUD_AUTH_TOKEN`.
9. **Deploy:** `cargo run --bin deploy --features livenet`.
10. **Verify:** open `https://testnet.cspr.live/deploy/<hash>` (or `casper-client get-deploy ...`).
11. **(Agentic)** add x402 + MCP: hosted facilitator `https://x402-facilitator.cspr.cloud` + `https://mcp.testnet.cspr.cloud/mcp` + `https://mcp.cspr.trade/mcp`.

**Recommended agentic dApp architecture:** Odra (contracts) + casper-js-sdk (tx submission) + CSPR.cloud REST (state reads) + CSPR.cloud Streaming WS (event monitoring) + x402 (agent pays for API) + CSPR.trade MCP (DeFi) + Casper MCP (NL blockchain access). Buildathon requires **both** working smart contracts AND on-chain transactions.

---

## Troubleshooting & Pitfalls

- **CSPR.cloud SSE returns 401** — `node.testnet.cspr.cloud/events` needs `CSPR_CLOUD_AUTH_TOKEN` (injected as the `Authorization` header). Set `ODRA_CASPER_LIVENET_EVENTS_URL=https://node-sse.testnet.cspr.cloud/events/main`. Or bypass with the free public node (no auth): `https://node.testnet.casper.network/rpc` + `http://node.testnet.casper.network:9999/events/main` (may be firewalled).
- **Port 9999 / 7779 connection refused** — all JSON-RPC goes to **7777** (sidecar), never 9999 (SSE) or 7779 (binary). On Casper 2.x sidecar nodes, SSE is on **19999**, not 9999. Port 7777 only comes online after node sync.
- **Odra event watcher hangs after a successful deploy** — `ODRA_CASPER_LIVENET_EVENTS_URL` must end in `/events/main` (not `/events`). Verify by hash on `testnet.cspr.live` before re-running (Odra issue #552, fixed in 2.8).
- **"Invalid payment amount for Transaction::V1"** — call `env.set_gas()` before EVERY livenet call (Odra issue #546). Minimum floor since Condor: 2,500,000,000 motes for calls, 400B for installs.
- **RPC error -32016 "no such addressable entity"** — the account has never been funded. Faucet it and wait for finalization. Check: `casper-client query-balance --purse-identifier account-hash-<HASH>`.
- **Faucet "User error: 1" (AlreadyFunded)** — one claim per account. Pre-generate 5–10 keypairs and fund each once; or email `casper-testnet@make.services`.
- **Chain name** — must be exactly `casper-test`; any mismatch is silently rejected at the acceptor.
- **`put-deploy` vs `put-txn`** — `put-deploy` is deprecated but accepted in 2.0. Missing `--category` on `put-txn` causes "Invalid transaction: missing category". Payment flag changed: 1.x `--payment-amount` → 2.x `--gas-price-tolerance` + `--pricing-mode fixed`.
- **WASM over 1 MB** — add `[profile.release] lto = true, codegen-units = 1, opt-level = "z"/"s", strip = true`; run `wasm-strip`; use `#![no_std]`. Install/Upgrade lane max = 750,000 bytes; absolute tx max = 1,048,576 bytes. V2 runtime max_memory ≈ 1.1 MB (17 pages).
- **System clock drift > 2s** — "timestamp … later than node's validation timestamp … plus leeway of 2s". Run `sudo ntpdate -u pool.ntp.org`.
- **TTL expiry on congested testnet** — default `ODRA_CASPER_LIVENET_TTL=5m`; bump to `30m`.
- **NCTL Docker broken on Apple M1/M2** — `makesoftware/casper-nctl:v200-rc10` crashes; build locally from `casper-nctl-docker` (`feat-2.0` branch). If `get-block` returns null fields, pin `casper-sidecar` to `v1.0.4` in `ci.json` and rebuild.
- **Out-of-gas still charges full payment** (penalty ~2.5 CSPR even on failure). Use `casper-client put-txn session --speculative-exec <BLOCK>` to dry-run and read the `cost` field (disabled by default on public nodes; use a local NCTL node or `cargo odra test -b casper`).
- **x402 `invalid_signature` despite a correct key** — `extra.name` / `extra.version` must match the CEP-18 contract's EIP-712 domain (`ASSET_NAME` env var on the server). Use Casper's `chain_name` + `contract_package_hash`, not EVM `chainId` + `verifyingContract`.
- **x402 free-tier limit (25/month testnet)** — self-host the facilitator (port 4022) or use sponsored buildathon access.
- **Speculative exec disabled** — fallback to `cargo odra test -b casper` (in-process execution engine, no network).

Live dev support: Casper Developers Telegram <https://t.me/CSPRDevelopers>.

---

## Recommended Starter Repos

Priority order for an 8-day build:

1. **Smart contracts** — `https://github.com/odradev/odra` + `https://github.com/odradev/cargo-odra`
2. **Full-stack template** — `https://github.com/casper-ecosystem/donation-demo` (testnet pkg `c447e9d3`, payable + events) or `https://github.com/make-software/lottery-demo-dapp` (testnet pkg `8efc8546`). Both pre-deployed — skip contract deploy and go straight to the frontend.
3. **x402 payments** — `https://github.com/make-software/casper-x402` (`js/` or `go/`); simpler PoC: `https://github.com/odradev/casper-x402-poc`
4. **AI agent reads** — `https://github.com/msanlisavas/casper-mcp` (87 tools)
5. **Tx building** — `https://github.com/casper-ecosystem/casper-js-sdk` (v5.0.12)
6. **Wallet auth** — `@make-software/csprclick-react` template

Also useful:
- **CEP-18 token** — `https://github.com/casper-ecosystem/cep18` (v1.2.0; built-in `transfer_with_authorization` for x402)
- **CEP-78 NFT** — `https://github.com/casper-ecosystem/cep-78-enhanced-nft` (v1.5.1)
- **Liquid staking (advanced Odra)** — `https://github.com/casper-ecosystem/liquid-staking-contracts`
- **DEX (Uniswap V2 on Odra)** — `https://github.com/odradev/casper-trade`
- **Agent registry pattern** — `https://github.com/AiFinPay/casper-contract` (entry points `register_agent`, `pay_agent`, `get_payment_count`; `casper-contract 5.1.1`, `casper-types 6.1.0`; emits `AgentRegistered`/`PaymentSettled`)
- **Local dev network** — `https://github.com/make-software/casper-nctl-docker`
- **Odra tutorials** — Counter, Donation, Election, Escrow, Recoverable Wallet, Zero-to-Hero NFTs (`https://developer.casper.network/odra-tutorials`)

**Buildathon:** $150,000 prize pool; sponsored x402 facilitator usage. DoraHacks: `https://dorahacks.io/hackathon/casper-agentic-buildathon` (also referenced as `/hackathon/2202/detail`).

---

## Build Implications

- **The on-chain requirement is easiest to satisfy via x402 or CSPR.trade MCP.** Both produce verifiable testnet deploys with minimal code: x402's `transfer_with_authorization` settlement, or CSPR.trade's `build_swap → sign_deploy → submit_transaction`. Either gives a demonstrable "transaction-producing on-chain component."
- **Odra is the highest-leverage contract path.** Its macro pattern collapses a working CEP-18 to ~30–60 lines, validates locally with `cargo odra test` (no node, no gas), and deploys with one command. Casper's wasmi runtime (no SIMD/threads) is fine for standard contract logic. Budget contract installs at 300–500B motes.
- **Skip self-hosting where the toolkit offers a hosted endpoint.** Use the hosted x402 facilitator, the hosted CSPR.cloud MCP (`mcp.testnet.cspr.cloud/mcp`), and the keyless CSPR.trade MCP. This removes most infra from the 8-day timeline.
- **One API key unlocks the whole CSPR.cloud surface** (REST, Streaming, Node RPC/SSE, MCP, x402). Get it first; never expose it client-side — proxy via backend or CSPR.click's `getCsprCloudProxy()`.
- **Use TransactionV1, not Deploy.** Testnet runs Casper 2.x; `put-txn` / `putTransactionV1` is current. The `account_put_transaction` / `info_get_transaction` rename and the sidecar-on-7777 architecture are the two changes most likely to waste time if missed.
- **Account abstraction is available today** via associated keys (weights + action thresholds) and EIP-712 permit relayers — enough for an autonomous agent key that signs while a master key retains revocation. Full AA (session keys, `gas_payer`, prepaid sponsorship) is H2 2026–H1 2027, not on testnet.
- **Plan around testnet constraints early:** one-time faucet (pre-generate keypairs), `casper-test` chain name, gas floors, clock sync, and `/events/main` SSE paths are the recurring failure modes. Wire CSPR.cloud Streaming WS (deduped by `deploy_hash`/`event_id`) for reliable event monitoring rather than raw node SSE.

---

## Sources

**AI Toolkit / launch**
- <https://www.casper.network/ai>
- <https://chainwire.org/2026/06/04/casper-network-launches-ai-toolkit-becoming-first-webassembly-native-blockchain-with-live-x402-payments/>
- <https://coincodex.com/article/85336/casper-launches-ai-toolkit-that-lets-autonomous-agents-pay-for-services-and-deploy-applications/>
- <https://crypto.news/casper-network-launches-ai-toolkit-with-autonomous-payments-and-app-building-tools/>

**x402**
- <https://github.com/make-software/casper-x402>
- <https://github.com/make-software/casper-x402/blob/master/js/README.md>
- <https://github.com/make-software/casper-x402/blob/master/go/README.md>
- <https://docs.cspr.cloud/x402-facilitator-api/reference> · `/supported` · `/verify` · `/settle`
- <https://github.com/x402-foundation/x402>
- <https://github.com/coinbase/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md>
- <https://github.com/coinbase/x402/blob/main/specs/transports-v2/http.md>
- <https://docs.x402.org/core-concepts/facilitator> · <https://www.x402.org/>
- <https://dev.to/casperblockchain/why-we-brought-ethereums-most-important-signing-standard-to-casper-38k2>
- <https://github.com/odradev/casper-x402-poc> · <https://github.com/AiFinPay/casper-contract>

**MCP servers**
- <https://github.com/msanlisavas/casper-mcp>
- <https://github.com/Tairon-ai/casper-network-mcp>
- <https://github.com/make-software/cspr-trade-mcp>
- <https://mcp.cspr.trade/> · <https://mcp.cspr.trade/SKILL.md>
- <https://docs.cspr.cloud/agentic-tools/mcp-server>
- <https://glama.ai/mcp/servers/make-software/cspr-trade-mcp>

**CSPR.click / skill**
- <https://docs.cspr.click/> · <https://docs.cspr.click/documentation/ai-agent-skills> · <https://docs.cspr.click/documentation/getting-started> · <https://docs.cspr.click/documentation/changelog> · <https://docs.cspr.click/cspr.click-sdk/reference/methods>
- <https://cspr.build/cspr-click/>
- <https://github.com/make-software/csprclick-examples>
- <https://raw.githubusercontent.com/make-software/csprclick-examples/master/csprclick-skill/SKILL.md> · `references/llms.txt`
- <https://cspr.cloud/skill.md> · <https://docs.cspr.cloud/agentic-tools/ai-skill>

**CSPR.cloud APIs**
- <https://docs.cspr.cloud/> · `/documentation/overview` · `/documentation/getting-started` · `/documentation/overview/authorization` · `/rate-limits-and-quotas` · `/errors` · `/pagination` · `/sorting` · `/optional-properties`
- <https://docs.cspr.cloud/rest-api/reference> (account, block, deploy, transfer, contract, contract-package, fungible-token-ownership, non-fungible-token, cspr-rate, awaiting-deploy, auction-metrics)
- <https://docs.cspr.cloud/streaming-api/reference> (block, deploy, transfer, account-balance, contract-level-events, fungible-token-action)
- <https://docs.cspr.cloud/casper-node-api/connecting-with-an-sdk>
- <https://docs.cspr.cloud/documentation/changelog> · <https://docs.cspr.cloud/llms.txt>

**Odra**
- <https://odra.dev/docs/> (installation, backends/livenet, backends/casper, basics/testing, basics/events, basics/errors, advanced/factory, advanced/signatures, advanced/wasm-client, tutorials/cep18, tutorials/odra-cli)
- <https://odra.dev/llms.txt>
- <https://github.com/odradev/odra> · <https://github.com/odradev/cargo-odra> · <https://crates.io/crates/cargo-odra>
- <https://docs.rs/odra-casper-rpc-client/latest/odra_casper_rpc_client/>
- <https://github.com/odradev/odra/issues/579> · `/issues/553` · `/issues/552` · `/issues/546`
- <https://developer.casper.network/odra-intro> · <https://developer.casper.network/odra-tutorials>

**casper-eip-712**
- <https://github.com/casper-ecosystem/casper-eip-712> · <https://crates.io/crates/casper-eip-712> · <https://www.npmjs.com/package/@casper-ecosystem/casper-eip-712>

**SDKs / CLI**
- <https://github.com/casper-ecosystem/casper-js-sdk> · <https://casper-ecosystem.github.io/casper-js-sdk/> (llms.txt, llms-full.txt) · `/releases` · `resources/migration-guide-v2-v5.md`
- <https://crates.io/crates/casper-client> · <https://docs.rs/casper-client/latest/casper_client/> · <https://github.com/casper-ecosystem/casper-client-rs>
- <https://crates.io/crates/casper-contract> · <https://crates.io/crates/casper-types> · <https://crates.io/crates/cargo-casper> · <https://crates.io/crates/casper-engine-test-support> · <https://crates.io/crates/casper-event-standard>
- <https://github.com/casper-ecosystem/casper-rust-wasm-sdk> · <https://github.com/casper-ecosystem/casper-binary-port-client> · <https://github.com/make-software/casper-go-sdk> · <https://github.com/make-software/casper-event-standard>

**Casper node / network / contracts**
- <https://docs.casper.network/operators/setup/node-endpoints>
- <https://docs.casper.network/users/testnet-faucet> · <https://docs.casper.network/users/block-explorer>
- <https://docs.casper.network/concepts/transactions> · `/concepts/accounts-and-keys` · `/concepts/smart-contracts` · `/concepts/dictionaries` · `/concepts/economics/gas-concepts` · `/concepts/design/casper-design`
- <https://docs.casper.network/condor/index> · `/condor/jsonrpc` · `/condor/transactions` · `/condor/migration-guide` · `/condor/local-setup` · `/condor/devnet-info`
- <https://docs.casper.network/developers/cli/sending-transactions> · `/installing-contracts` · `/calling-contracts` · `/transfers/direct-token-transfer` · `/transfers/multisig-deploy-transfer`
- <https://docs.casper.network/developers/json-rpc> (transactional, informational, types_chain)
- <https://docs.casper.network/developers/writing-onchain-code/getting-started> · `/simple-contract` · `/contract-vs-session` · `/calling-contracts` · `/best-practices` · `/testing-contracts`
- <https://docs.casper.network/next/developers/dapps/monitor-and-consume-events>
- <https://docs.casper.network/next/concepts/list-auth-keys> · <https://docs.casper.network/resources/advanced/list-auth-keys-tutorial>
- <https://docs.casper.network/resources/quick-start> · `/counter-testnet/commands` · `/tutorials/beginner/querying-network` · `/tutorials/beginner/upgrade-contract`

**WASM runtime / chainspec / sidecar**
- <https://github.com/casper-network/casper-wasmi>
- <https://github.com/casper-network/casper-node/blob/dev/resources/local/chainspec.toml.in> · `/releases`
- <https://github.com/casper-network/casper-sidecar/blob/release-1.0.5/USAGE.md> · `LEGACY_SSE_EMULATION.md`
- <https://github.com/casper-network/condor-info/blob/main/articles/062-binary-port.md>

**Explorer / faucet / repos**
- <https://testnet.cspr.live/> · <https://testnet.cspr.live/tools/faucet> · <https://testnet.cspr.live/tools/peers>
- <https://github.com/casper-ecosystem/lottery-demo-dapp> · <https://github.com/make-software/lottery-demo-dapp> · <https://github.com/casper-ecosystem/donation-demo>
- <https://github.com/casper-ecosystem/cep18> · <https://github.com/casper-ecosystem/cep-78-enhanced-nft> · <https://github.com/casper-ecosystem/liquid-staking-contracts> · <https://github.com/odradev/casper-trade>
- <https://github.com/casper-ecosystem/odra-js-client> · <https://github.com/make-software/casper-nctl-docker> · <https://github.com/make-software/casper-wallet-sdk>
- <https://github.com/casper-network/casper-node> · <https://github.com/cspr-rad>
- <https://www.casper.network/news/manifest> · <https://www.casper.network/testing/roadmap> · <https://www.casper.network/get-started/cspr-trade-open-beta-playbook>
- <https://dorahacks.io/hackathon/casper-agentic-buildathon> · <https://t.me/CSPRDevelopers>
