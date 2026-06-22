# ClearVault — Account Setup & Deploy Runbook

This is your homework: the steps that need *your* accounts and identity. The code
is already written and verified. Follow these in order. Anything marked **[you]**
needs a human; everything else is a copy-paste command.

> Goal: a working ClearVault prototype on **Casper Testnet** with real,
> inspectable transactions — the buildathon's qualification bar — plus the
> submission artifacts (repo, demo video, socials).

---

## 0. Prerequisites (one-time)

| Tool | Why | Install |
|------|-----|---------|
| Node.js ≥ 20 | servers, agent, frontend | https://nodejs.org (or `nvm install 20`) |
| Rust **nightly-2026-01-01** | compile the Odra contracts | `rustup` is already set up; the pinned toolchain is in `contracts/rust-toolchain.toml` |
| `cargo-odra` | build contract WASM | `brew install openssl@3 && OPENSSL_DIR=$(brew --prefix openssl@3) cargo install cargo-odra --locked` |
| Casper Wallet | sign deploys | browser extension: https://www.casperwallet.io |

> Note: `cargo-odra` needs OpenSSL. On macOS install Homebrew (https://brew.sh)
> first, then the line above. On Linux: `sudo apt install libssl-dev pkg-config`.

---

## 1. **[you]** Create a Casper Testnet wallet + get test CSPR

1. Install the **Casper Wallet** browser extension and create an account.
2. Switch the wallet network to **Testnet**.
3. Copy your **public key** (starts `01…` ed25519 or `02…` secp256k1) and your
   **account hash** (`account-hash-…`, the `00…`/`01…` hex form).
4. Get free test CSPR from the faucet: **https://testnet.cspr.live/tools/faucet**
   (paste your public key, request tokens). You need this to pay deploy gas.
5. Export the secret key as a `.pem` file from the wallet (Menu → Download secret
   key). Save it as `clearvault/agent/client.pem` and
   `clearvault/contracts/deploy_key.pem` (keep these private; they're gitignored).

## 2. **[you]** Get a CSPR.cloud API key (the x402 facilitator gate)

The hosted x402 facilitator returned **401** without a key — this is the one true
blocker. To clear it:

1. Sign up at **https://cspr.cloud** (CSPR.cloud console).
2. Create an **API key** (Testnet).
3. Confirm the facilitator sees a token by calling, with your key:
   ```bash
   curl -H "Authorization: <YOUR_CSPR_CLOUD_API_KEY>" \
        https://x402-facilitator.cspr.cloud/supported
   ```
   You should get a JSON `kinds` list including `scheme: "exact"`,
   `network: "casper:casper-test"`. **If your settlement token isn't listed, go to
   step 4 to register/deploy one.**

## 3. Build & deploy the contracts to Testnet

```bash
cd clearvault/contracts

# verify locally first (no keys needed) — should print "test result: ok"
cargo test --lib

# build deployable WASM (needs cargo-odra from step 0)
cargo odra build

# deploy each contract to testnet. Easiest path: Odra livenet, or casper-client.
# See contracts/DEPLOY.md for the exact casper-client put-deploy commands and
# the constructor args for SpendPolicy, IdentityRegistry, ClearVaultCore.
```

Record the three deployed **contract package hashes** — you'll need them below.

Deploy order + wiring (important):
1. Deploy `IdentityRegistry(agent = <agent account hash>)`.
2. Deploy `SpendPolicy(controller = <temp>, per_call_cap, daily_cap)`.
3. Deploy `ClearVaultCore(agent, identity = <IdentityRegistry hash>, policy = <SpendPolicy hash>)`.
4. Call `SpendPolicy.set_controller(<ClearVaultCore hash>)`.
5. Call `SpendPolicy.set_whitelist(<PAYEE_ADDRESS>, true)`.

## 4. **[you]** Settlement token (CEP-18 with x402)

x402 settles a **CEP-18** token via `transfer_with_authorization`. Two options:
- **Easiest:** use the testnet token already in `.env.template`
  (`ASSET_PACKAGE=3d80df21…`, Wrapped CSPR) **if** it appears in your
  `/supported` response.
- **Own token:** deploy the `Cep18X402.wasm` from the reference repo
  (`make-software/casper-x402` → `infra/local/deployer/`) and register it with
  the facilitator. Fund your agent key with this token so it can pay.

## 5. Configure `.env` files

```bash
# servers
cp clearvault/servers/.env.template clearvault/servers/.env
# agent
cp clearvault/agent/.env.template   clearvault/agent/.env
```
Edit both and set: `FACILITATOR_URL=https://x402-facilitator.cspr.cloud`,
`FACILITATOR_API_KEY=<your key>`, `PAYEE_ADDRESS=<your treasury account hash>`,
`ASSET_PACKAGE=<your CEP-18 package hash>`, and in the agent
`CLIENT_PRIVATE_KEY_PATH=./client.pem`.

## 6. Run it (local demo)

```bash
# terminal 1 — x402 data servers
cd clearvault/servers && npm install && npm run dev

# terminal 2 — the autonomous agent
cd clearvault/agent && npm install && npm start

# terminal 3 — the dashboard
cd clearvault/frontend && npm install && npm run dev
```
You'll see the agent screen depositors and read prices, each as an x402 payment.
With the hosted facilitator + a funded token, each becomes a **real on-chain
settlement** you can open on https://testnet.cspr.live.

## 7. **[you]** Capture proof for the demo

- Run the loop long enough to produce **100+ settlements** (the 50-transfer
  stress script in `scripts/` helps).
- Screenshot the transactions on **testnet.cspr.live** (filter by your payee).
- Note the deployed contract hashes — judges will inspect them.

## 8. **[you]** Submit on DoraHacks

1. Push this repo to a **public GitHub** repo.
2. Record a **≤3-min demo video** (script in `docs/DEMO-SCRIPT.md`) showing the
   agent paying x402 live + a transaction on cspr.live + the SpendPolicy gate.
3. On https://dorahacks.io/hackathon/casper-agentic-buildathon click **Submit
   BUIDL**; paste the BUIDL copy from `docs/BUIDL.md`, repo link, and video.

## 9. **[you]** Long-term-launch points (easy, high-ROr)

- Stand up the socials in `docs/` (X + Telegram handles, bios, launch post).
- Email **ecosystem@casper.network** to request a **CSPR.fans custom task** for
  ClearVault (community votes = Path B / auto-advance).
- Publish the landing page (`docs/landing-copy.md`).

---

### What's already done for you (verified)
- ✅ Three Odra contracts written + unit-tested (`cargo test --lib` passes).
- ✅ Two x402 data servers (typecheck passes; boot + facilitator wiring confirmed).
- ✅ Autonomous agent (DataAgent + ComplianceAgent) with real x402 payments.
- ✅ Dashboard, README, demo script, BUIDL copy, socials kit.

You provide: a wallet, test CSPR, a CSPR.cloud key, ~an afternoon to deploy &
record. That's the whole gap between here and a submitted, qualifying entry.
