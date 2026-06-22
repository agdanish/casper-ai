//! # SpendPolicy — on-chain bounded autonomy for the ClearVault agent.
//!
//! This is ClearVault's defensible moat. It enforces an autonomous agent's
//! spending limits **at the contract layer**, not in application code:
//! per-call cap, rolling 24h daily cap, and a payee whitelist. Only the
//! configured `controller` (the ClearVaultCore vault, acting for the agent) may
//! request authorizations; the contract reverts any spend that breaks policy.
//!
//! This is Casper's literal buildathon thesis — "agents that hold value, pay
//! for services, operate within defined boundaries, and settle in CSPR" —
//! expressed as enforceable on-chain state.
use odra::casper_types::U512;
use odra::prelude::*;

/// Length of the rolling spend window, in Casper block-time units (milliseconds).
const DAY: u64 = 86_400_000;

/// SpendPolicy contract.
#[odra::module(
    errors = Error,
    events = [SpendAuthorized, CapsUpdated, WhitelistUpdated, PolicyPaused, ControllerUpdated]
)]
pub struct SpendPolicy {
    owner: Var<Address>,
    /// The only account allowed to call `authorize_spend` (the vault).
    controller: Var<Address>,
    per_call_cap: Var<U512>,
    daily_cap: Var<U512>,
    spent_today: Var<U512>,
    window_start: Var<u64>,
    paused: Var<bool>,
    whitelist: Mapping<Address, bool>,
}

#[odra::module]
impl SpendPolicy {
    /// Initialize the policy. The deployer becomes `owner`.
    pub fn init(&mut self, controller: Address, per_call_cap: U512, daily_cap: U512) {
        self.owner.set(self.env().caller());
        self.controller.set(controller);
        self.per_call_cap.set(per_call_cap);
        self.daily_cap.set(daily_cap);
        self.spent_today.set(U512::zero());
        self.window_start.set(self.env().get_block_time());
        self.paused.set(false);
    }

    /// Authorize a spend of `amount` to `payee`. Callable **only** by the
    /// controller. Reverts unless not paused, the payee is whitelisted, the
    /// amount is within the per-call cap, and the rolling daily total stays
    /// within the daily cap. Returns `true` on success (otherwise it reverts).
    pub fn authorize_spend(&mut self, payee: Address, amount: U512) -> bool {
        self.assert_controller();
        if self.paused.get_or_default() {
            self.env().revert(Error::Paused);
        }
        if !self.whitelist.get_or_default(&payee) {
            self.env().revert(Error::PayeeNotWhitelisted);
        }
        if amount > self.per_call_cap.get_or_default() {
            self.env().revert(Error::ExceedsPerCallCap);
        }

        // Roll the 24h window forward if it has elapsed.
        let now = self.env().get_block_time();
        let mut spent = self.spent_today.get_or_default();
        if now.saturating_sub(self.window_start.get_or_default()) >= DAY {
            self.window_start.set(now);
            spent = U512::zero();
        }

        let new_spent = spent + amount;
        if new_spent > self.daily_cap.get_or_default() {
            self.env().revert(Error::ExceedsDailyCap);
        }
        self.spent_today.set(new_spent);

        self.env().emit_event(SpendAuthorized {
            payee,
            amount,
            spent_today: new_spent,
        });
        true
    }

    /// Owner: add/remove a payee from the whitelist.
    pub fn set_whitelist(&mut self, payee: Address, allowed: bool) {
        self.assert_owner();
        self.whitelist.set(&payee, allowed);
        self.env().emit_event(WhitelistUpdated { payee, allowed });
    }

    /// Owner: update the spending caps.
    pub fn set_caps(&mut self, per_call_cap: U512, daily_cap: U512) {
        self.assert_owner();
        self.per_call_cap.set(per_call_cap);
        self.daily_cap.set(daily_cap);
        self.env().emit_event(CapsUpdated {
            per_call_cap,
            daily_cap,
        });
    }

    /// Owner: set the controller (the vault address authorized to request spends).
    pub fn set_controller(&mut self, controller: Address) {
        self.assert_owner();
        self.controller.set(controller);
        self.env().emit_event(ControllerUpdated { controller });
    }

    /// Owner: emergency pause/unpause.
    pub fn set_paused(&mut self, paused: bool) {
        self.assert_owner();
        self.paused.set(paused);
        self.env().emit_event(PolicyPaused { paused });
    }

    /// Remaining spend allowance in the current (or freshly-reset) window.
    pub fn remaining_today(&self) -> U512 {
        let cap = self.daily_cap.get_or_default();
        let now = self.env().get_block_time();
        if now.saturating_sub(self.window_start.get_or_default()) >= DAY {
            return cap;
        }
        let spent = self.spent_today.get_or_default();
        if cap > spent {
            cap - spent
        } else {
            U512::zero()
        }
    }

    pub fn is_whitelisted(&self, payee: &Address) -> bool {
        self.whitelist.get_or_default(payee)
    }
    pub fn per_call_cap(&self) -> U512 {
        self.per_call_cap.get_or_default()
    }
    pub fn daily_cap(&self) -> U512 {
        self.daily_cap.get_or_default()
    }
    pub fn spent_today(&self) -> U512 {
        self.spent_today.get_or_default()
    }
    pub fn is_paused(&self) -> bool {
        self.paused.get_or_default()
    }
    pub fn get_owner(&self) -> Address {
        self.owner.get().unwrap()
    }
    pub fn get_controller(&self) -> Address {
        self.controller.get().unwrap()
    }

    fn assert_owner(&self) {
        if self.env().caller() != self.owner.get().unwrap() {
            self.env().revert(Error::NotOwner);
        }
    }
    fn assert_controller(&self) {
        if self.env().caller() != self.controller.get().unwrap() {
            self.env().revert(Error::NotController);
        }
    }
}

/// Errors emitted by SpendPolicy.
#[odra::odra_error]
pub enum Error {
    /// Caller is not the owner.
    NotOwner = 1,
    /// Caller is not the configured controller.
    NotController = 2,
    /// Policy is paused.
    Paused = 3,
    /// Payee is not on the whitelist.
    PayeeNotWhitelisted = 4,
    /// Amount exceeds the per-call cap.
    ExceedsPerCallCap = 5,
    /// Amount would exceed the daily cap.
    ExceedsDailyCap = 6,
}

/// Emitted when a spend is authorized.
#[odra::event]
pub struct SpendAuthorized {
    pub payee: Address,
    pub amount: U512,
    pub spent_today: U512,
}

/// Emitted when caps change.
#[odra::event]
pub struct CapsUpdated {
    pub per_call_cap: U512,
    pub daily_cap: U512,
}

/// Emitted when the whitelist changes.
#[odra::event]
pub struct WhitelistUpdated {
    pub payee: Address,
    pub allowed: bool,
}

/// Emitted on pause/unpause.
#[odra::event]
pub struct PolicyPaused {
    pub paused: bool,
}

/// Emitted when the controller changes.
#[odra::event]
pub struct ControllerUpdated {
    pub controller: Address,
}

#[cfg(test)]
mod tests {
    use super::*;
    use odra::host::{Deployer, HostRef};

    fn setup() -> (SpendPolicyHostRef, Address, Address, Address) {
        let env = odra_test::env();
        let owner = env.get_account(0);
        let controller = env.get_account(1);
        let payee = env.get_account(2);
        env.set_caller(owner);
        let policy = SpendPolicy::deploy(
            &env,
            SpendPolicyInitArgs {
                controller,
                per_call_cap: U512::from(1_000u64),
                daily_cap: U512::from(2_500u64),
            },
        );
        (policy, owner, controller, payee)
    }

    #[test]
    fn authorizes_within_caps() {
        let (mut policy, owner, controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(owner);
        policy.set_whitelist(payee, true);
        env.set_caller(controller);
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert_eq!(policy.spent_today(), U512::from(1_000u64));
        assert_eq!(policy.remaining_today(), U512::from(1_500u64));
    }

    #[test]
    fn rejects_non_whitelisted_payee() {
        let (mut policy, _owner, controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(controller);
        assert_eq!(
            policy
                .try_authorize_spend(payee, U512::from(10u64))
                .unwrap_err(),
            Error::PayeeNotWhitelisted.into()
        );
    }

    #[test]
    fn rejects_over_per_call_cap() {
        let (mut policy, owner, controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(owner);
        policy.set_whitelist(payee, true);
        env.set_caller(controller);
        assert_eq!(
            policy
                .try_authorize_spend(payee, U512::from(1_001u64))
                .unwrap_err(),
            Error::ExceedsPerCallCap.into()
        );
    }

    #[test]
    fn rejects_over_daily_cap() {
        let (mut policy, owner, controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(owner);
        policy.set_whitelist(payee, true);
        env.set_caller(controller);
        // 1000 + 1000 + 1000 = 3000 > daily cap 2500 → third call reverts.
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert_eq!(
            policy
                .try_authorize_spend(payee, U512::from(1_000u64))
                .unwrap_err(),
            Error::ExceedsDailyCap.into()
        );
    }

    #[test]
    fn rejects_non_controller() {
        let (mut policy, owner, _controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(owner);
        policy.set_whitelist(payee, true);
        // owner is not the controller → not authorized to spend.
        assert_eq!(
            policy
                .try_authorize_spend(payee, U512::from(10u64))
                .unwrap_err(),
            Error::NotController.into()
        );
    }

    #[test]
    fn daily_window_resets() {
        let (mut policy, owner, controller, payee) = setup();
        let env = policy.env().clone();
        env.set_caller(owner);
        policy.set_whitelist(payee, true);
        env.set_caller(controller);
        // Two within-per-call spends (1000 each) → 2000 of the 2500 daily cap.
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert_eq!(policy.spent_today(), U512::from(2_000u64));
        // Advance past the 24h window; the daily counter resets.
        env.advance_block_time(DAY + 1);
        assert_eq!(policy.remaining_today(), U512::from(2_500u64));
        assert!(policy.authorize_spend(payee, U512::from(1_000u64)));
        assert_eq!(policy.spent_today(), U512::from(1_000u64));
    }
}
