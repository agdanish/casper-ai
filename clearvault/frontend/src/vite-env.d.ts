/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CASPER_NETWORK?: string;
  readonly VITE_EXPLORER_BASE?: string;
  readonly VITE_STATS_URL?: string;
  readonly VITE_STATS_POLL_MS?: string;
  readonly VITE_COMPLIANCE_URL?: string;
  readonly VITE_ACTIVITY_URL?: string;
  readonly VITE_VAULT_API_URL?: string;
  readonly VITE_CSPRCLICK_APP_ID?: string;
  readonly VITE_CSPRCLICK_SCRIPT?: string;
  readonly VITE_VAULT_CONTRACT_HASH?: string;
  readonly VITE_IDENTITY_REGISTRY_HASH?: string;
  readonly VITE_SPEND_POLICY_HASH?: string;
  readonly VITE_SPEND_PER_CALL_CAP?: string;
  readonly VITE_SPEND_DAILY_CAP?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// CSPR.click SDK is injected on window by the CDN client script.
interface CsprClickAccount {
  public_key: string;
  account_hash?: string;
  [key: string]: unknown;
}

interface CsprClickSDK {
  on?: (event: string, handler: (evt: { account?: CsprClickAccount }) => void) => void;
  off?: (event: string, handler: (evt: { account?: CsprClickAccount }) => void) => void;
  signIn?: () => void;
  signInWithAccount?: (account: CsprClickAccount) => void;
  disconnect?: () => void;
  appSettings?: Record<string, unknown>;
  [key: string]: unknown;
}

interface Window {
  csprclick?: CsprClickSDK;
}
