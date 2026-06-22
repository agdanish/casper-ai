# ClearVault — Landing Page Copy

> Drop-in copy for the marketing site. Palette: deep navy `#0A0F2E`, Casper green `#00D8A0`. Tone: institutional, confident, machine-native. House rule: *prove the machine economy Casper is building* — don't merely "use Casper."

---

## Meta

- **Page title:** `ClearVault — The Trust Layer for the Agent Economy`
- **Meta description:** `An autonomous, compliance-gated DeFi vault on Casper. Our AI agent pays for its own data via x402 — and can't overspend, because the limits are enforced on-chain.`

---

## Hero

**Eyebrow:** Built on Casper · Powered by x402

**Headline:**
# The machine economy is already running. Most blockchains weren't built for it.

**Subhead:**
ClearVault is an autonomous DeFi vault whose AI agent pays for its own data and compliance checks — settling on Casper in ~400ms via x402 — and operates within spending limits enforced on-chain. It holds value, pays for services, and stays inside its boundaries. No API keys. No humans in the loop.

**Primary CTA:** `Watch it run →`  *(links to the demo video)*
**Secondary CTA:** `Read the code →`  *(links to the repo)*

**Hero stat strip:**
- `~400ms` settlement finality (Zug)
- `$0.001` per data call (x402)
- `0` humans in the loop
- `on-chain` spending limits

---

## How it works (3 steps)

**1. Observe & Pay.**
The agent reads the market and screens depositors — but it doesn't get the data for free. For every price tick and every sanctions check it sends a normal HTTP request, receives **HTTP 402 — Payment Required**, signs an authorization, and the Casper x402 facilitator settles it on-chain in under half a second. \$0.001 per call. No account, no API key, no prior relationship.

**2. Decide & Stay in Bounds.**
Before the vault moves any value for the agent, the call passes through **SpendPolicy** — a deployed Odra contract enforcing a per-call cap, a rolling daily cap, and a payee whitelist. Break the policy and the whole transaction reverts. The agent is autonomous, but it is not unbounded — the boundary lives in the contract, where no application bug can bypass it.

**3. Act & Prove.**
Compliant depositors are screened on-chain (ERC-3643-style) and mint vault shares; non-compliant deposits revert and leave a permanent, inspectable event. Every data payment and every vault action lands on Casper as a real transaction you can open on cspr.live. One loop produces both real TVL and verifiable x402 volume.

---

## Features

- **🛡️ Bounded autonomy, enforced on-chain.** SpendPolicy caps per-call and daily spend and whitelists payees in WASM. A runaway agent cannot drain the vault.
- **💸 Pay-per-query data via x402.** No subscriptions, no API keys. The agent settles \$0.001 micropayments on Casper for the exact data it consumes — 10–100× cheaper than legacy oracle subscriptions.
- **✅ Compliance at the contract layer.** An ERC-3643-style IdentityRegistry gates every deposit. The agent screens via x402 and writes the verdict on-chain. Live audit trail, no compliance officer in the loop.
- **🤖 A real autonomous agent, not a chatbot.** A two-role observe → pay → decide → act loop (DataAgent + ComplianceAgent) runs with zero human approval per step — an economic actor that transacts.
- **📊 KPI fusion.** Real TVL (the vault) + x402 transaction volume (every data call), from one loop. No wash-trading — every settlement buys a real input.
- **⚡ Casper-native.** Irreversible Zug finality for legally meaningful settlement, deterministic gas for multi-step pre-budgeting, and WASM-native EIP-712 receipts you can verify on-chain.

---

## Closing CTA

**Headline:** The trust layer for the agent economy. Running.

**Body:** ClearVault proves what Casper is building: agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR. See it for yourself.

**Buttons:** `Watch the demo` · `Explore the repo` · `Follow on X`

---

## FAQ

**Is this live?**
The three Odra smart contracts (SpendPolicy, IdentityRegistry, ClearVaultCore), the two x402 data servers, and the autonomous agent loop are built and unit-tested, and the agent performs real x402 payments. Deployment targets Casper **testnet** today; mainnet is the next launch step. The React dashboard, ZK compliance, and DefiLlama adapter are on the roadmap (we say so explicitly — see the repo's "What's built vs. roadmap").

**What is x402?**
x402 is the long-reserved HTTP 402 "Payment Required" status, made real. A server can demand payment for a response; a client (here, our agent) signs an authorization and the Casper facilitator settles it on-chain in ~400ms. It lets machines pay machines with no account and no human.

**How can an AI agent be safe to run a vault?**
Because its spending authority is enforced on-chain, not in code it could be tricked into bypassing. SpendPolicy reverts any spend over the per-call or daily cap or to a non-whitelisted payee. The agent is autonomous within hard, contract-level limits.

**Is the compliance check zero-knowledge?**
Not yet — and we're upfront about it. The MVP uses an **attestation-based** hook: the agent screens via the x402 sanctions server and writes the verdict to the on-chain IdentityRegistry. Zero-knowledge KYC/credential proofs are an explicit roadmap item.

**Why Casper instead of an EVM L2?**
Three properties an L2 structurally can't match for regulated capital: irreversible Zug finality (the first confirmation is meaningful), deterministic gas (an agent can pre-budget a multi-step plan exactly), and WASM-native EIP-712 producing an on-chain cryptographic receipt rather than an off-chain facilitator assertion.

**What does it cost the agent to operate?**
\$0.001 per data or compliance call over x402 — versus \$500–\$30k/yr for legacy oracle and KYC subscriptions. The agent pays only for what it actually reads.

**Is it open source?**
Yes — MIT-licensed. The contracts, x402 servers, and agent are all in the public repo.
