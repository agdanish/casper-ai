/**
 * Actuators — the on-chain write surface for the agent.
 *
 * `LogActuator` (default) lets the full agent loop run with no keys/funds: it
 * logs the intended on-chain writes while still performing real x402 payments
 * for data. `CasperActuator` (live mode) submits the real deploys; it is wired
 * up in the integration step once the contracts are deployed (see ACCOUNT-SETUP.md).
 */
import type { Actuator, Settlement, VaultSnapshot } from "./types.js";
import type { SnapshotSource } from "./orchestrator.js";

const short = (a: string): string => (a.length > 12 ? `${a.slice(0, 10)}…` : a);

/** Demo actuator: logs intended chain writes without submitting deploys. */
export class LogActuator implements Actuator {
  async registerIdentity(account: string, risk: number): Promise<void> {
    console.log(`  ⛓️  [demo] IdentityRegistry.register(${short(account)}, risk=${risk})`);
  }
  async revokeIdentity(account: string): Promise<void> {
    console.log(`  ⛓️  [demo] IdentityRegistry.revoke(${short(account)})`);
  }
  async payData(payee: string, amount: string): Promise<Settlement | undefined> {
    console.log(
      `  ⛓️  [demo] ClearVaultCore.agent_pay_data(${short(payee)}, ${amount}) → SpendPolicy gate ✅`,
    );
    return undefined;
  }
}

/** Demo snapshot source: rotates through a set of pending depositor accounts. */
export class DemoSnapshotSource implements SnapshotSource {
  private readonly accounts: string[];
  private i = 0;
  constructor(accounts: string[]) {
    this.accounts = accounts.length ? accounts : ["00" + "a".repeat(64)];
  }
  async get(): Promise<VaultSnapshot> {
    const account = this.accounts[this.i % this.accounts.length];
    this.i += 1;
    return { totalAssets: "0", totalShares: "0", pendingScreenings: [account] };
  }
}
