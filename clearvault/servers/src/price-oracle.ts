/**
 * ClearVault PriceOracle — x402-gated price feed.
 *
 * The ClearVault DataAgent pays $0.001 in CEP-18 (via x402) for every mark it
 * reads to value the vault and decide rebalances. Every poll of the 60s loop is
 * therefore a real on-chain settlement. Demo marks are deterministic; for
 * mainnet, swap in a live feed (CSPR.trade TWAP for sCSPR, Ondo NAV for OUSG).
 */
import { parseEnv, createX402Server, listen, type PaidRoute } from "./shared.js";

const env = parseEnv("PRICE_ORACLE_PORT", 4031);

const MARKS: Record<string, { price: number; currency: string; source: string }> = {
  SCSPR: { price: 0.0192, currency: "USD", source: "CSPR.trade TWAP" },
  CSPR: { price: 0.019, currency: "USD", source: "aggregated CEX" },
  WCSPR: { price: 0.019, currency: "USD", source: "wrapped CSPR" },
  WUSDC: { price: 1.0, currency: "USD", source: "USD peg" },
  OUSG: { price: 109.84, currency: "USD", source: "Ondo OUSG NAV (tokenized T-bills)" },
  TBILL: { price: 100.12, currency: "USD", source: "RWA T-bill NAV" },
};

const routes: PaidRoute[] = [
  {
    method: "GET",
    path: "/price",
    price: "$0.001",
    description: "RWA/crypto mark price for ClearVault vault valuation & rebalancing",
    handler: (req, res) => {
      const asset = String(req.query.asset || "SCSPR").toUpperCase();
      const mark = MARKS[asset];
      if (!mark) {
        res.status(404).json({ error: `unknown asset '${asset}'`, supported: Object.keys(MARKS) });
        return;
      }
      // small deterministic jitter (±~0.35%) so repeated demo calls look live
      const jitter = ((Date.now() / 1000) % 7) / 1000 - 0.0035;
      const price = Number((mark.price * (1 + jitter)).toFixed(6));
      res.json({
        asset,
        price,
        currency: mark.currency,
        source: mark.source,
        timestamp: new Date().toISOString(),
        paidVia: "x402",
      });
    },
  },
];

listen(createX402Server(env, routes), env, "PriceOracle", "/price?asset=SCSPR");
