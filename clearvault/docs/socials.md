# ClearVault — Launch Socials Kit

> Powers the **Long-Term Launch Plans** judging criterion: a real, public presence with a launch thread, community blurbs, and a press line — ready to publish on day one. House rule, applied everywhere: **don't say "we use Casper" — say "we prove the machine economy Casper is building."** Reuse the Association's own language: *"trust layer for the agent economy," "machine economy," "autonomous economic actor," "agents that transact, not chatbots."*

---

## X / Twitter

**Handle suggestions** (pick the first that's available):

1. `@ClearVaultCSPR`
2. `@ClearVault_AI`
3. `@ClearVaultHQ`
4. `@getclearvault`

**Display name:** `ClearVault`

**Bio (160 chars):**
> Autonomous compliance-gated DeFi vault on @Casper_Network. Our AI agent pays for its own data via x402 (~400ms) — and can't overspend, because the limits are on-chain.

**Alt bio (shorter):**
> The trust layer for the agent economy. An AI agent that holds value, pays for services via x402, and operates within on-chain bounds. Built on @Casper_Network.

**Location:** The machine economy · **Link:** landing page URL

---

### Pinned launch thread (7 tweets)

**1/ (the hook)**
> For 30 years HTTP 402 — "Payment Required" — sat reserved and empty.
>
> We built an AI agent that gets a 402, pays it, and settles on @Casper_Network in ~400ms. No API key. No account. No human.
>
> Meet ClearVault. 🧵

**2/ (the problem)**
> An AI agent can't open a Stripe account. So today it can't buy the one price tick or sanctions check it needs.
>
> Subscription oracles cost \$500–\$30k/yr and need a human to sign. That's not a machine economy. That's a paywall with extra steps.

**3/ (x402)**
> ClearVault's agent pays per query. \$0.001 per call, over x402.
>
> GET → HTTP 402 → it signs an authorization → the Casper facilitator settles on-chain → the data comes back. Every poll of the loop is a real CEP-18 settlement you can open on cspr.live.

**4/ (the moat — SpendPolicy)**
> "But would you let an AI manage a vault?"
>
> You would if it *couldn't* overspend. ClearVault's SpendPolicy is an on-chain Odra contract: per-call cap, rolling daily cap, payee whitelist. Break the policy → the transaction reverts.
>
> The boundary lives in the contract, not in app code. 🛡️

**5/ (compliance)**
> Every depositor is screened. The agent pays a sanctions server via x402, writes the verdict to an on-chain IdentityRegistry (ERC-3643-style), and the vault's deposit hook checks it.
>
> Compliant → mints shares. Non-compliant → reverts, on-chain, forever. A live audit trail with no compliance officer in the loop.

**6/ (KPI fusion)**
> One loop, two of @Casper_Network's headline metrics at once:
> • real TVL — the vault holds value
> • x402 volume — every data call is a settlement
>
> No wash-trading. Every settlement buys a real input the agent actually consumes.

**7/ (the close + CTA)**
> This is Michael Steuer's spec, verbatim: *"agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR."*
>
> We didn't use Casper. We built the machine economy Casper is describing.
>
> Watch it run 👉 [demo link] · Repo 👉 [repo link] · #Casper #x402 #RWA

---

### Reusable standalone posts

- *"Our agent just settled its Nth x402 payment on @Casper_Network testnet — no human approved any of them. Watch the counter tick: [link]"*
- *"Agent holds value. Agent pays for services. Agent settles on Casper. This is the machine economy — running, not slideware. [link]"*
- *Reply-quote @mssteuer's "operate within defined boundaries" line with:* "That's not a metaphor for us — it's a deployed Odra contract. SpendPolicy. On-chain. [link]"

---

## Telegram / Discord blurb

> **ClearVault — the trust layer for the agent economy, on Casper.**
> ClearVault is a fully autonomous, compliance-gated DeFi vault. Its AI agent pays for its own data and compliance checks per query over x402 (~\$0.001/call, settled on Casper in ~400ms) and operates within an on-chain SpendPolicy — a per-call cap, a rolling daily cap, and a payee whitelist enforced in WASM, so the agent literally can't overspend or pay anyone off-whitelist. Every depositor is screened against an on-chain ERC-3643-style IdentityRegistry. One loop produces both of Casper's headline KPIs: real TVL (the vault) and x402 volume (every data call). Built on Odra 2.8.1 + the official Casper x402 stack. **Watch it run:** [demo] · **Code:** [repo] · **Vote / follow along:** [links]

**One-liner (for a channel pin or intro):**
> ClearVault: an AI agent that runs a Casper vault, pays for its own data via x402, and can't overspend — because the limits are on-chain. 🛡️

---

## Press blurb (one paragraph)

> **ClearVault** is an autonomous, compliance-gated DeFi vault built on Casper for the Casper Agentic Buildathon 2026. A two-role AI agent operates the vault end-to-end with no human in the loop: it pays for market data and sanctions screening per query over the x402 micropayment protocol — roughly \$0.001 per call, settled on Casper in about 400 milliseconds — and writes compliance verdicts to an on-chain, ERC-3643-style identity registry that gates every deposit. Critically, the agent's spending authority is bounded *at the contract layer* by ClearVault's on-chain SpendPolicy, which enforces a per-call cap, a rolling daily cap, and a payee whitelist and reverts any transaction that breaks policy — so a runaway agent cannot drain the vault. By design, a single loop advances both of Casper's headline ecosystem metrics at once: real total value locked in the vault, and x402 transaction volume from every data call. ClearVault is the trust layer for the agent economy, instantiating Casper President & CTO Michael Steuer's machine-economy spec — "agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR" — as live, verifiable on-chain code.

---

## Launch-week cadence (lightweight)

| Day | Action |
|-----|--------|
| Launch | Create handles; publish + pin the 7-tweet thread; follow @Casper_Network and @mssteuer; post the Telegram/Discord blurb in the Casper channels (lead with the demo, not a vote ask). |
| +1 | Post the first real x402 settlement hash with a CSPR.live link. |
| +2 | SpendPolicy explainer post (the struct + "the boundary is in the contract"). |
| +3 | Compliance / RWA angle: Zug finality = legally meaningful T+0; on-chain audit trail. Tag @mssteuer. |
| +4 | Drop the public demo video; blast all channels with the live counter screenshot. |
| +5 | Quote-reply the Steuer "defined boundaries" line: "That is exactly what we built." |
| ongoing | Reply to and re-thank everyone who amplifies; keep the counter screenshots fresh (every screenshot shows a higher number). |
