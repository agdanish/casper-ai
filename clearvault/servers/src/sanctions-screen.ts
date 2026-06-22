/**
 * ClearVault SanctionsScreen — x402-gated compliance check.
 *
 * Before the vault admits a deposit or settles a transfer, the ComplianceAgent
 * pays $0.001 (via x402) to screen the counterparty account against a
 * sanctions/risk ruleset — the off-chain input to ClearVault's ERC-3643-style
 * on-chain compliance hook. Demo screening is deterministic; for production,
 * back it with an OFAC-SDN feed + an on-chain risk provider (Chainalysis / TRM /
 * Allium). Every screening is a real on-chain x402 settlement.
 */
import { parseEnv, createX402Server, listen, type PaidRoute } from "./shared.js";

const env = parseEnv("SANCTIONS_PORT", 4032);

// Clearly-synthetic demo denylist (not real account hashes).
const DENYLIST = new Set<string>([
  "00bad0000000000000000000000000000000000000000000000000000000dead",
  "00000000000000000000000000000000000000000000000000000000sanction",
]);

function riskScore(addr: string): number {
  let h = 0;
  for (let i = 2; i < addr.length; i++) h = (h * 31 + addr.charCodeAt(i)) % 101;
  return h;
}

const routes: PaidRoute[] = [
  {
    method: "GET",
    path: "/screen",
    price: "$0.001",
    description: "ERC-3643-style sanctions + risk screening for a Casper account (per-query, x402)",
    handler: (req, res) => {
      const address = String(req.query.address || "").toLowerCase();
      if (!/^(00|01)[0-9a-z]{2,64}$/.test(address)) {
        res.status(400).json({ error: "address must be a Casper account hash like 00<hex>" });
        return;
      }
      const sanctioned = DENYLIST.has(address);
      const score = sanctioned ? 100 : riskScore(address);
      const decision = sanctioned || score >= 80 ? "deny" : "allow";
      res.json({
        address,
        sanctioned,
        riskScore: score,
        riskBand: score >= 80 ? "high" : score >= 40 ? "medium" : "low",
        decision,
        ruleset: "OFAC-SDN + on-chain heuristics (demo)",
        timestamp: new Date().toISOString(),
        paidVia: "x402",
      });
    },
  },
];

listen(createX402Server(env, routes), env, "SanctionsScreen", "/screen?address=00..");
