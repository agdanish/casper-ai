#![doc = "ClearVault — Casper smart contracts (Odra 2.8.1)."]
//!
//! - [`spend_policy`] — on-chain bounded autonomy for the agent (the moat).
//! - [`identity_registry`] — ERC-3643-style compliance allowlist.
//! - [`clearvault_core`] — compliance-gated CSPR vault + agent data payments.
#![no_std]
#![allow(missing_docs)]
extern crate alloc;

pub mod clearvault_core;
pub mod identity_registry;
pub mod spend_policy;
