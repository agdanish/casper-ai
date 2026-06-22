# ClearVault — Demo Video Script (≤ 3 minutes)

> **Target:** 2:45–3:00. **Production:** OBS at 1080p, external mic, **no AI/TTS narration** (a small verbal stumble reads as authentic; a synthetic voice reads as a wrapper). Every on-screen overlay holds **≥ 3 seconds**. Upload **Unlisted**, then verify it plays in an incognito window before submitting.
>
> **The one rule:** do **not** speed up or cut the live x402 settlement moment (Shot 3). The real-time ~400ms latency landing as a real hash on CSPR.live *is* the proof. Cutting it forfeits the demo.

## Before you hit record (checklist)

- [ ] Both x402 servers running and returning live 402s (`servers/`, ports 4031 / 4032).
- [ ] Agent loop ready to start (`agent/`), key funded with the CEP-18 settlement token.
- [ ] SpendPolicy deployed on testnet; its CSPR.live contract page pinned in a browser tab.
- [ ] `spent_today` on SpendPolicy is **non-zero** before recording (run a couple of cycles first), so the "remaining allowance" gauge looks live.
- [ ] An over-limit amount ready to paste for the rejection shot (e.g. an amount above the per-call cap).
- [ ] CSPR.live deploy page open and ready to paste a hash into.
- [ ] Record one full backup take before the real take.

---

## Shot-by-shot

### Shot 1 — Cold open: the agent gets a bill (0:00–0:20)

- **On screen:** full-screen terminal. The agent fires a `GET /price` and the response is a stark `HTTP 402 Payment Required`.
- **On-screen text:** `HTTP 402 — Payment Required`
- **Narration:** *"An AI agent just tried to buy real-world-asset data. The server said: pay first. No API key. No account. No human in the loop. Watch what it does next."*

### Shot 2 — The on-chain guard rail (0:20–0:40)

- **On screen:** split view. Left: the `SpendPolicy` Rust struct (`per_call_cap`, `daily_cap`, `whitelist`). Right: the deployed SpendPolicy contract on **testnet.cspr.live**.
- **On-screen text:** `SpendPolicy — bounded autonomy, enforced in WASM`
- **Narration:** *"Before this agent can spend a single CSPR, it has to pass SpendPolicy — a deployed Odra contract that enforces a per-call cap, a rolling daily cap, and a payee whitelist. This is Michael Steuer's exact spec: an agent that operates within defined boundaries — on-chain, not in app code."*

### Shot 3 — THE HERO MOMENT: live x402 settlement, uncut (0:40–1:20)

- **On screen:** three panels — (1) the agent loop terminal, (2) the x402 facilitator response, (3) CSPR.live ready and empty.
- **Beat-by-beat, real time, no cuts:**
  1. Agent re-requests `GET /price` → this time it **pays**: signs the `exact` Casper payment, retries with the payment header.
  2. The facilitator settles and returns a **transaction hash** (`💸 x402 tx …` shows in the agent log) in a few hundred milliseconds.
  3. **Paste that exact hash into CSPR.live live, on camera.** The block loads showing the CEP-18 `transfer_with_authorization` and **Success / finalized**.
- **On-screen text:** `One real on-chain settlement — $0.001 — no human approved it`
- **Narration:** *"There it is. The agent signed an EIP-712 authorization, the Casper facilitator settled it on-chain in about four hundred milliseconds, and the price data came back. That's a real CEP-18 transfer — here's the hash, here it is on CSPR.live, finalized with Zug finality. Every poll of this loop is a payment exactly like this one."*

### Shot 4 — The SpendPolicy gate REJECTS an over-limit spend (1:20–1:45)

> This is the second hero beat — proof that the boundary is real, not decorative.

- **On screen:** the agent attempts `agent_pay_data(payee, amount)` with an amount **above the per-call cap**.
- **Beat:** the contract call **reverts** — `ExceedsPerCallCap` (SpendPolicy error 5) propagates up through `ClearVaultCore`; the transaction fails on-chain. Show the failed call / the revert reason.
- **On-screen text:** `Over the cap → reverted on-chain. The vault cannot be drained.`
- **Narration:** *"Now watch what happens when the agent tries to overspend. The amount is over the per-call cap — so SpendPolicy reverts the entire transaction. The agent is autonomous, but it is not unbounded. A runaway agent cannot drain this vault, because the limit lives in the contract."*

### Shot 5 — The compliance gate in action (1:45–2:15)

- **On screen:** the ComplianceAgent pays the x402 **SanctionsScreen** server for an account; the verdict comes back; the agent writes it to **IdentityRegistry** (`register` for `allow`).
- **Beat:** then a **non-compliant deposit** into `ClearVaultCore` from an unverified account — it **reverts** (`NotCompliant`) and emits `ComplianceRejected`.
- **On-screen text:** `Compliant deposits mint shares · non-compliant deposits revert`
- **Narration:** *"Same pattern on compliance. The agent pays a sanctions server per query, writes the verdict on-chain, and the vault's deposit hook checks it. A compliant depositor mints shares. A non-compliant one is rejected by the contract — and that rejection is a permanent, inspectable on-chain event. Institutions get a live audit trail without phoning a compliance officer."*

### Shot 6 — The fusion: TVL + x402 volume (2:15–2:40)

- **On screen:** the dashboard (or, until the frontend ships, the agent's session counter + the vault's `total_assets` on CSPR.live). Show the running **x402 settlement count** and **TVL** climbing.
- **On-screen text:** `Real TVL (the vault) + x402 volume (every data call) — Casper's two headline KPIs, one loop`
- **Narration:** *"Every cycle does two things Casper is measuring at once: it adds verifiable x402 transaction volume, and the vault holds real, attributable TVL. One loop, both KPIs."*

### Shot 7 — Close (2:40–2:55)

- **On screen:** ClearVault wordmark over the three contract names + the five pillars (Odra · CSPR.cloud x402 · facilitator · CEP-18 · Casper testnet).
- **On-screen text:** `ClearVault — the trust layer for the agent economy, running.`
- **Narration:** *"ClearVault. An agent that holds value, pays for its data, and operates within boundaries enforced on-chain. We didn't just use Casper — we built the machine economy Casper is describing. Mainnet next. The trust layer is running."*

---

## Narration script (clean copy, for the teleprompter)

> An AI agent just tried to buy real-world-asset data. The server said: pay first. No API key. No account. No human in the loop. Watch what it does next.
>
> Before this agent can spend a single CSPR, it has to pass SpendPolicy — a deployed Odra contract that enforces a per-call cap, a rolling daily cap, and a payee whitelist. This is Michael Steuer's exact spec: an agent that operates within defined boundaries — on-chain, not in app code.
>
> There it is. The agent signed the payment, the Casper facilitator settled it on-chain in about four hundred milliseconds, and the data came back. That's a real CEP-18 transfer — here's the hash on CSPR.live, finalized. Every poll of this loop is a payment exactly like this one.
>
> Now watch what happens when the agent tries to overspend. The amount is over the per-call cap — so SpendPolicy reverts the entire transaction. The agent is autonomous, but it is not unbounded. A runaway agent cannot drain this vault.
>
> Same pattern on compliance. The agent pays a sanctions server per query, writes the verdict on-chain, and the vault's deposit hook checks it. A compliant depositor mints shares. A non-compliant one is rejected by the contract.
>
> Every cycle does two things Casper is measuring at once: verifiable x402 transaction volume, and the vault holds real, attributable TVL. One loop, both KPIs.
>
> ClearVault. An agent that holds value, pays for its data, and operates within boundaries enforced on-chain. We didn't just use Casper — we built the machine economy Casper is describing. Mainnet next. The trust layer is running.

---

## Demo-day slide outline (≈ 8 slides)

> Palette: deep navy `#0A0F2E`, Casper green `#00D8A0`. Code/hashes in a mono face (IBM Plex Mono), body in Inter.

1. **Title / hook** — "ClearVault — the trust layer for the agent economy." Subhead: *an autonomous vault whose AI agent pays for its own data and can't overspend, because the limits are on-chain.* Live x402 counter in the corner.
2. **Problem** — Machines can't open API accounts; nobody trusts an unbounded agent with a vault. \$16T RWA with no machine settlement layer. Steuer quote: *"agents that hold value, pay for services, operate within defined boundaries, and settle in CSPR."*
3. **Solution** — one-sentence value prop + the 4-box architecture diagram (agent ↔ x402 servers ↔ facilitator ↔ contracts) + the pillar row.
4. **The moat: SpendPolicy** — the struct, the three guards, and the line: *"the agent is autonomous, but the boundary is in the contract — so a runaway agent cannot drain the vault."*
5. **LIVE DEMO** *(load-bearing, ~2 min)* — run Shots 3, 4, 5 live; narrate the hash as it lands on CSPR.live; show the over-cap revert.
6. **KPI fusion** — one slide: real TVL (the vault) + x402 volume (every data call), with the live counter and the vault's `total_assets`.
7. **What's built vs. roadmap** — be explicit: 3 contracts + 2 x402 servers + agent loop built; ZK compliance, dashboard, DefiLlama adapter, and mainnet are roadmap. Honesty is a feature in front of a security-minded jury.
8. **The ask & launch plan** — mainnet timeline, DefiLlama adapter PR, the \$100k x402 credit-burn loop (external agents pay our live servers), socials live. Close on: *"We didn't use Casper. We built the machine economy Casper is describing."*
