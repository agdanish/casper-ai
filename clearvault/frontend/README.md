# ClearVault — Dashboard

The frontend for **ClearVault**, the first autonomous, compliance-gated DeFi vault on Casper.
Built for the Casper Agentic Buildathon 2026.

> The autonomous, compliant RWA vault — every decision settles on-chain via x402.

An AI agent operates a CSPR vault, gates deposits through an on-chain ERC-3643-style compliance
hook (`IdentityRegistry`), pays per-query for data/compliance via the **x402** protocol, and operates
within an on-chain `SpendPolicy` (per-call / daily spend caps).

## Stack

- Vite + React 18 + TypeScript
- Zero heavy UI deps — hand-rolled dark theme (`src/index.css`)
- CSPR.click wallet connect via the CDN client script (same pattern as the
  `casper-x402` reference), with a demo fallback if the SDK is unavailable

## Run

```bash
cp .env.template .env   # optional — sensible demo defaults are built in
npm install
npm run dev             # http://localhost:5173
npm run build           # production build → dist/
```

## What it shows

| Panel | Source | Notes |
| --- | --- | --- |
| **x402 settlements** (hero) | polls `VITE_STATS_URL` (default `http://localhost:4031/health`) | animated live counter — the demo's hero metric; mock feed when offline |
| **Vault** | `mockVault` + `VITE_VAULT_API_URL` | TVL, shares, balance, deposit/withdraw (simulated until vault API is set) |
| **Compliance** | mock / `VITE_COMPLIANCE_URL` | allow/deny screening decisions + risk score |
| **Activity** | mock / `VITE_ACTIVITY_URL` | on-chain actions, links to `testnet.cspr.live/transaction/<hash>` |
| **SpendPolicy** | mock / `VITE_SPEND_*` | per-call cap, daily cap, remaining today |

All mock panels are clearly labelled in the UI and switch to live data the moment the matching
`VITE_*` endpoint is configured.

## Config

See `.env.template` for every `VITE_*` variable, including contract-hash placeholders
(`VITE_VAULT_CONTRACT_HASH`, `VITE_IDENTITY_REGISTRY_HASH`, `VITE_SPEND_POLICY_HASH`) to be filled
in after deploying the ClearVault contracts to Testnet.
