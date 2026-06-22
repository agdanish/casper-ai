//! # IdentityRegistry — ERC-3643-style on-chain compliance allowlist.
//!
//! Tracks which Casper accounts are verified (KYC/sanctions-cleared) and their
//! risk score. ClearVaultCore queries `is_verified` as a deposit/transfer
//! compliance hook. The off-chain ComplianceAgent — after paying the x402
//! SanctionsScreen server — writes verification results here via `register`,
//! `revoke`, and `update_risk`. This is the on-chain trust layer that makes a
//! regulated RWA vault possible.
use odra::prelude::*;

/// IdentityRegistry contract.
#[odra::module(
    errors = Error,
    events = [IdentityRegistered, IdentityRevoked, RiskUpdated, AgentUpdated]
)]
pub struct IdentityRegistry {
    owner: Var<Address>,
    /// The ComplianceAgent allowed to register/revoke identities.
    agent: Var<Address>,
    verified: Mapping<Address, bool>,
    risk: Mapping<Address, u32>,
    country: Mapping<Address, u32>,
    count: Var<u32>,
}

#[odra::module]
impl IdentityRegistry {
    /// Initialize. Deployer becomes `owner`; `agent` is the compliance updater.
    pub fn init(&mut self, agent: Address) {
        self.owner.set(self.env().caller());
        self.agent.set(agent);
        self.count.set(0);
    }

    /// Mark `account` verified with a `country` code and `risk` score (0-100).
    pub fn register(&mut self, account: Address, country: u32, risk: u32) {
        self.assert_agent_or_owner();
        if !self.verified.get_or_default(&account) {
            self.count.set(self.count.get_or_default() + 1);
        }
        self.verified.set(&account, true);
        self.country.set(&account, country);
        self.risk.set(&account, risk);
        self.env().emit_event(IdentityRegistered {
            account,
            country,
            risk,
        });
    }

    /// Revoke `account`'s verification (e.g. it became sanctioned).
    pub fn revoke(&mut self, account: Address) {
        self.assert_agent_or_owner();
        if self.verified.get_or_default(&account) {
            let c = self.count.get_or_default();
            if c > 0 {
                self.count.set(c - 1);
            }
        }
        self.verified.set(&account, false);
        self.env().emit_event(IdentityRevoked { account });
    }

    /// Update the risk score for an already-verified account.
    pub fn update_risk(&mut self, account: Address, risk: u32) {
        self.assert_agent_or_owner();
        if !self.verified.get_or_default(&account) {
            self.env().revert(Error::NotRegistered);
        }
        self.risk.set(&account, risk);
        self.env().emit_event(RiskUpdated { account, risk });
    }

    /// Owner: rotate the compliance agent.
    pub fn set_agent(&mut self, agent: Address) {
        self.assert_owner();
        self.agent.set(agent);
        self.env().emit_event(AgentUpdated { agent });
    }

    pub fn is_verified(&self, account: &Address) -> bool {
        self.verified.get_or_default(account)
    }
    pub fn get_risk(&self, account: &Address) -> u32 {
        self.risk.get_or_default(account)
    }
    pub fn get_country(&self, account: &Address) -> u32 {
        self.country.get_or_default(account)
    }
    pub fn verified_count(&self) -> u32 {
        self.count.get_or_default()
    }
    pub fn get_owner(&self) -> Address {
        self.owner.get().unwrap()
    }
    pub fn get_agent(&self) -> Address {
        self.agent.get().unwrap()
    }

    fn assert_owner(&self) {
        if self.env().caller() != self.owner.get().unwrap() {
            self.env().revert(Error::NotAuthorized);
        }
    }
    fn assert_agent_or_owner(&self) {
        let caller = self.env().caller();
        if caller != self.agent.get().unwrap() && caller != self.owner.get().unwrap() {
            self.env().revert(Error::NotAuthorized);
        }
    }
}

/// Errors emitted by IdentityRegistry.
#[odra::odra_error]
pub enum Error {
    /// Caller is neither the agent nor the owner.
    NotAuthorized = 1,
    /// Account is not registered.
    NotRegistered = 2,
}

/// Emitted when an identity is registered/updated.
#[odra::event]
pub struct IdentityRegistered {
    pub account: Address,
    pub country: u32,
    pub risk: u32,
}

/// Emitted when an identity is revoked.
#[odra::event]
pub struct IdentityRevoked {
    pub account: Address,
}

/// Emitted when a risk score is updated.
#[odra::event]
pub struct RiskUpdated {
    pub account: Address,
    pub risk: u32,
}

/// Emitted when the compliance agent is rotated.
#[odra::event]
pub struct AgentUpdated {
    pub agent: Address,
}

#[cfg(test)]
mod tests {
    use super::*;
    use odra::host::{Deployer, HostRef};

    fn setup() -> (IdentityRegistryHostRef, Address, Address, Address) {
        let env = odra_test::env();
        let owner = env.get_account(0);
        let agent = env.get_account(1);
        let user = env.get_account(2);
        env.set_caller(owner);
        let registry = IdentityRegistry::deploy(&env, IdentityRegistryInitArgs { agent });
        (registry, owner, agent, user)
    }

    #[test]
    fn agent_can_register_and_revoke() {
        let (mut registry, _owner, agent, user) = setup();
        let env = registry.env().clone();
        env.set_caller(agent);
        assert!(!registry.is_verified(&user));
        registry.register(user, 840, 12);
        assert!(registry.is_verified(&user));
        assert_eq!(registry.get_risk(&user), 12);
        assert_eq!(registry.verified_count(), 1);
        registry.revoke(user);
        assert!(!registry.is_verified(&user));
        assert_eq!(registry.verified_count(), 0);
    }

    #[test]
    fn non_agent_cannot_register() {
        let (mut registry, _owner, _agent, user) = setup();
        let env = registry.env().clone();
        env.set_caller(user); // a random account
        assert_eq!(
            registry.try_register(user, 840, 5).unwrap_err(),
            Error::NotAuthorized.into()
        );
    }

    #[test]
    fn update_risk_requires_registration() {
        let (mut registry, _owner, agent, user) = setup();
        let env = registry.env().clone();
        env.set_caller(agent);
        assert_eq!(
            registry.try_update_risk(user, 90).unwrap_err(),
            Error::NotRegistered.into()
        );
        registry.register(user, 840, 10);
        registry.update_risk(user, 90);
        assert_eq!(registry.get_risk(&user), 90);
    }
}
