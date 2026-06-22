# Deploying the ClearVault contracts to Casper Testnet

Prereqs: `cargo-odra` installed (see ../ACCOUNT-SETUP.md §0), a funded testnet key
(`deploy_key.pem`), and `casper-client` (`cargo install casper-client`).

## 1. Build the WASM

```bash
cd clearvault/contracts
cargo odra build
# → produces wasm/SpendPolicy.wasm, wasm/IdentityRegistry.wasm, wasm/ClearVaultCore.wasm
```

## 2. Deploy (order matters)

Use the Odra livenet flow (recommended) or `casper-client put-deploy`. Constructor
arg names match each `init(...)`:

- **IdentityRegistry** — `init(agent: Address)`
- **SpendPolicy** — `init(controller: Address, per_call_cap: U512, daily_cap: U512)`
- **ClearVaultCore** — `init(agent: Address, identity: Address, policy: Address)`

Example with `casper-client` (repeat per contract, substituting args):

```bash
NODE=https://node.testnet.casper.network/rpc
CHAIN=casper-test

casper-client put-deploy \
  --node-address $NODE --chain-name $CHAIN \
  --secret-key ./deploy_key.pem \
  --payment-amount 300000000000 \
  --session-path wasm/IdentityRegistry.wasm \
  --session-arg "agent:key='account-hash-<AGENT_HASH>'" \
  --session-arg "odra_cfg_package_hash_key_name:string='identity_registry_package'" \
  --session-arg "odra_cfg_allow_key_override:bool='true'" \
  --session-arg "odra_cfg_is_upgradable:bool='true'"
```

> Tip: the smoothest path is Odra's **livenet** deployer (add a `bin/*_on_livenet.rs`
> like the Odra examples, set `ODRA_CASPER_LIVENET_*` env vars, run with the
> `livenet` feature). See https://odra.dev/docs for the current livenet guide.

## 3. Wire the contracts (one-time, after deploy)

```text
SpendPolicy.set_controller(<ClearVaultCore package hash>)
SpendPolicy.set_whitelist(<PAYEE_ADDRESS>, true)
# IdentityRegistry.agent and ClearVaultCore.agent are set at init.
```

## 4. Record the package hashes

Put the three deployed package hashes into `servers/.env`, `agent/.env`, and
`frontend/.env` (see ../ACCOUNT-SETUP.md §5). The agent and dashboard read them
to call and display on-chain state.

## 5. Verify on-chain

Open each contract on https://testnet.cspr.live and confirm the entry points.
Run a deposit (compliant account) and a withdraw, then the agent loop, and watch
the `SpendAuthorized` / `Deposited` / `DataPaid` events appear.
