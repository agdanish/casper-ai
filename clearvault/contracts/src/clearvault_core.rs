//! # ClearVaultCore — compliance-gated CSPR vault with agent bounded autonomy.
//!
//! An ERC-4626-style vault denominated in native CSPR:
//! - **Deposit** is gated by the IdentityRegistry compliance hook — only
//!   verified accounts may deposit. Depositors receive proportional shares.
//! - **Withdraw** burns shares and returns the proportional CSPR.
//! - **agent_pay_data** is the autonomous-agent action: it asks the SpendPolicy
//!   contract to authorize an off-chain x402 data payment. The call reverts if
//!   the spend breaks policy (per-call / daily caps / whitelist), so the agent's
//!   autonomy is bounded **on-chain**.
//!
//! This single contract produces the on-chain transactions the buildathon
//! requires and fuses Casper's two headline KPIs: real TVL (the vault) and
//! agent-driven x402 volume (every authorized data payment).
use odra::casper_types::U512;
use odra::prelude::*;

/// Compliance hook interface (implemented by IdentityRegistry).
#[odra::external_contract]
pub trait Compliance {
    fn is_verified(&self, account: &Address) -> bool;
}

/// Spend-authorization interface (implemented by SpendPolicy).
#[odra::external_contract]
pub trait SpendGate {
    fn authorize_spend(&mut self, payee: Address, amount: U512) -> bool;
}

/// ClearVaultCore contract.
#[odra::module(
    errors = Error,
    events = [Deposited, Withdrawn, DataPaid, ComplianceRejected, Paused]
)]
pub struct ClearVaultCore {
    owner: Var<Address>,
    /// The off-chain agent account permitted to trigger data payments.
    agent: Var<Address>,
    identity: External<ComplianceContractRef>,
    policy: External<SpendGateContractRef>,
    shares: Mapping<Address, U512>,
    total_shares: Var<U512>,
    total_assets: Var<U512>,
    paused: Var<bool>,
}

#[odra::module]
impl ClearVaultCore {
    /// Initialize with the agent account and the addresses of the already-deployed
    /// IdentityRegistry (compliance) and SpendPolicy (spend gate) contracts.
    pub fn init(&mut self, agent: Address, identity: Address, policy: Address) {
        self.owner.set(self.env().caller());
        self.agent.set(agent);
        self.identity.set(identity);
        self.policy.set(policy);
        self.total_shares.set(U512::zero());
        self.total_assets.set(U512::zero());
        self.paused.set(false);
    }

    /// Deposit native CSPR (attach via `with_tokens`). Reverts if the caller is
    /// not compliance-verified. Mints proportional shares.
    #[odra(payable)]
    pub fn deposit(&mut self) {
        if self.paused.get_or_default() {
            self.env().revert(Error::Paused);
        }
        let caller = self.env().caller();
        let amount = self.env().attached_value();
        if amount.is_zero() {
            self.env().revert(Error::ZeroAmount);
        }

        // --- Compliance hook (ERC-3643-style) ---
        if !self.identity.is_verified(&caller) {
            self.env().emit_event(ComplianceRejected {
                account: caller,
                amount,
            });
            self.env().revert(Error::NotCompliant);
        }

        let ts = self.total_shares.get_or_default();
        let ta = self.total_assets.get_or_default();
        let minted = if ts.is_zero() || ta.is_zero() {
            amount
        } else {
            amount * ts / ta
        };

        let cur = self.shares.get_or_default(&caller);
        self.shares.set(&caller, cur + minted);
        self.total_shares.set(ts + minted);
        self.total_assets.set(ta + amount);

        self.env().emit_event(Deposited {
            account: caller,
            assets: amount,
            shares: minted,
        });
    }

    /// Burn `share_amount` shares and withdraw the proportional CSPR.
    pub fn withdraw(&mut self, share_amount: U512) {
        if self.paused.get_or_default() {
            self.env().revert(Error::Paused);
        }
        let caller = self.env().caller();
        let bal = self.shares.get_or_default(&caller);
        if share_amount.is_zero() || share_amount > bal {
            self.env().revert(Error::InsufficientShares);
        }

        let ts = self.total_shares.get_or_default();
        let ta = self.total_assets.get_or_default();
        let assets_out = share_amount * ta / ts;

        self.shares.set(&caller, bal - share_amount);
        self.total_shares.set(ts - share_amount);
        self.total_assets.set(ta - assets_out);

        self.env().transfer_tokens(&caller, &assets_out);
        self.env().emit_event(Withdrawn {
            account: caller,
            assets: assets_out,
            shares: share_amount,
        });
    }

    /// Agent action: authorize an off-chain x402 data payment of `amount` to
    /// `payee`. Delegates to SpendPolicy, which reverts if the spend breaks the
    /// on-chain bounded-autonomy rules. This is the contract-layer guard rail
    /// around the autonomous agent.
    pub fn agent_pay_data(&mut self, payee: Address, amount: U512) {
        if self.env().caller() != self.agent.get().unwrap() {
            self.env().revert(Error::NotAgent);
        }
        // Reverts here (propagating SpendPolicy's error) if the spend is not allowed.
        self.policy.authorize_spend(payee, amount);
        self.env().emit_event(DataPaid { payee, amount });
    }

    /// Owner: emergency pause/unpause of deposits & withdrawals.
    pub fn set_paused(&mut self, paused: bool) {
        if self.env().caller() != self.owner.get().unwrap() {
            self.env().revert(Error::NotOwner);
        }
        self.paused.set(paused);
        self.env().emit_event(Paused { paused });
    }

    // --- ERC-4626-style views ---
    pub fn balance_of(&self, account: &Address) -> U512 {
        self.shares.get_or_default(account)
    }
    pub fn total_assets(&self) -> U512 {
        self.total_assets.get_or_default()
    }
    pub fn total_shares(&self) -> U512 {
        self.total_shares.get_or_default()
    }
    /// Assets redeemable for `share_amount` at the current exchange rate.
    pub fn convert_to_assets(&self, share_amount: U512) -> U512 {
        let ts = self.total_shares.get_or_default();
        if ts.is_zero() {
            return U512::zero();
        }
        share_amount * self.total_assets.get_or_default() / ts
    }
    pub fn is_paused(&self) -> bool {
        self.paused.get_or_default()
    }
    pub fn get_owner(&self) -> Address {
        self.owner.get().unwrap()
    }
    pub fn get_agent(&self) -> Address {
        self.agent.get().unwrap()
    }
}

/// Errors emitted by ClearVaultCore.
#[odra::odra_error]
pub enum Error {
    /// Caller is not the owner.
    NotOwner = 1,
    /// Caller is not the agent.
    NotAgent = 2,
    /// Vault is paused.
    Paused = 3,
    /// Deposit amount is zero.
    ZeroAmount = 4,
    /// Depositor is not compliance-verified.
    NotCompliant = 5,
    /// Caller does not hold enough shares.
    InsufficientShares = 6,
}

/// Emitted on a successful deposit.
#[odra::event]
pub struct Deposited {
    pub account: Address,
    pub assets: U512,
    pub shares: U512,
}

/// Emitted on a withdrawal.
#[odra::event]
pub struct Withdrawn {
    pub account: Address,
    pub assets: U512,
    pub shares: U512,
}

/// Emitted when the agent's data payment is authorized on-chain.
#[odra::event]
pub struct DataPaid {
    pub payee: Address,
    pub amount: U512,
}

/// Emitted when a non-compliant deposit is rejected.
#[odra::event]
pub struct ComplianceRejected {
    pub account: Address,
    pub amount: U512,
}

/// Emitted on pause/unpause.
#[odra::event]
pub struct Paused {
    pub paused: bool,
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::identity_registry::{IdentityRegistry, IdentityRegistryHostRef, IdentityRegistryInitArgs};
    use crate::spend_policy::{SpendPolicy, SpendPolicyHostRef, SpendPolicyInitArgs};
    use odra::host::{Deployer, HostRef};

    struct World {
        vault: ClearVaultCoreHostRef,
        registry: IdentityRegistryHostRef,
        policy: SpendPolicyHostRef,
        owner: Address,
        agent: Address,
        user: Address,
        payee: Address,
    }

    fn setup() -> World {
        let env = odra_test::env();
        let owner = env.get_account(0);
        let agent = env.get_account(1);
        let user = env.get_account(2);
        let payee = env.get_account(3);
        env.set_caller(owner);

        let registry = IdentityRegistry::deploy(&env, IdentityRegistryInitArgs { agent });
        // controller is set to the vault after deploy; start with owner as placeholder.
        let policy = SpendPolicy::deploy(
            &env,
            SpendPolicyInitArgs {
                controller: owner,
                per_call_cap: U512::from(1_000u64),
                daily_cap: U512::from(2_000u64),
            },
        );
        let vault = ClearVaultCore::deploy(
            &env,
            ClearVaultCoreInitArgs {
                agent,
                identity: registry.address(),
                policy: policy.address(),
            },
        );
        World {
            vault,
            registry,
            policy,
            owner,
            agent,
            user,
            payee,
        }
    }

    #[test]
    fn compliant_deposit_and_withdraw() {
        let mut w = setup();
        let env = w.vault.env().clone();

        // Agent verifies the user in the registry.
        env.set_caller(w.agent);
        w.registry.register(w.user, 840, 10);

        // User deposits 1000 CSPR.
        env.set_caller(w.user);
        w.vault.with_tokens(U512::from(1_000u64)).deposit();
        assert_eq!(w.vault.total_assets(), U512::from(1_000u64));
        assert_eq!(w.vault.balance_of(&w.user), U512::from(1_000u64));

        // User withdraws 400 shares.
        w.vault.withdraw(U512::from(400u64));
        assert_eq!(w.vault.balance_of(&w.user), U512::from(600u64));
        assert_eq!(w.vault.total_assets(), U512::from(600u64));
    }

    #[test]
    fn non_compliant_deposit_reverts() {
        let w = setup();
        let env = w.vault.env().clone();
        env.set_caller(w.user); // never registered
        assert_eq!(
            w.vault
                .with_tokens(U512::from(500u64))
                .try_deposit()
                .unwrap_err(),
            Error::NotCompliant.into()
        );
    }

    #[test]
    fn agent_pay_data_is_policy_gated() {
        let mut w = setup();
        let env = w.vault.env().clone();

        // Wire the policy: controller = vault, whitelist the data payee.
        env.set_caller(w.owner);
        w.policy.set_controller(w.vault.address());
        w.policy.set_whitelist(w.payee, true);

        // Agent authorizes a within-cap data payment.
        env.set_caller(w.agent);
        w.vault.agent_pay_data(w.payee, U512::from(1_000u64));
        assert_eq!(w.policy.spent_today(), U512::from(1_000u64));

        // A non-agent cannot trigger payments.
        env.set_caller(w.user);
        assert_eq!(
            w.vault
                .try_agent_pay_data(w.payee, U512::from(1u64))
                .unwrap_err(),
            Error::NotAgent.into()
        );

        // Over the per-call cap → SpendPolicy reverts, propagating up.
        env.set_caller(w.agent);
        assert!(w
            .vault
            .try_agent_pay_data(w.payee, U512::from(5_000u64))
            .is_err());
    }
}
