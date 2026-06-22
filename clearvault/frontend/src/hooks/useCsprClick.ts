import { useCallback, useEffect, useState } from 'react';
import { config } from '../config';

// CSPR.click integration. Mirrors the reference csprclick-x402 example:
// the CDN client script is injected, and we subscribe to the same
// `csprclick:*` window events. If the SDK never loads (offline / no app id),
// we fall back to a clearly-labelled demo connect so the UX still works.

export interface WalletState {
  publicKey: string | null;
  connected: boolean;
  sdkReady: boolean; // true once the CSPR.click CDN client has loaded
  demo: boolean; // true if connected via the local demo fallback
  connect: () => void;
  disconnect: () => void;
}

const DEMO_KEY = '0202ee5f2dc62d3e6b4f...demo';

export function useCsprClick(): WalletState {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    const scriptId = 'csprclick-script';

    const onSignedIn = (evt: { account?: { public_key: string } }) => {
      if (evt.account?.public_key) {
        setPublicKey(evt.account.public_key);
        setDemo(false);
      }
    };
    const onSwitched = (evt: { account?: { public_key: string } }) => {
      if (evt.account?.public_key) setPublicKey(evt.account.public_key);
    };
    const onSignedOut = () => setPublicKey(null);

    const addListeners = () => {
      window.csprclick?.on?.('csprclick:signed_in', onSignedIn);
      window.csprclick?.on?.('csprclick:switched_account', onSwitched);
      window.csprclick?.on?.('csprclick:signed_out', onSignedOut);
      window.csprclick?.on?.('csprclick:disconnected', onSignedOut);
      setSdkReady(true);
    };

    const onLoaded = () => addListeners();

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = config.csprclickScript;
      script.defer = true;
      script.setAttribute('data-csprclick-app-id', config.csprclickAppId);
      script.onerror = () => setSdkReady(false);
      document.head.appendChild(script);
    } else if (window.csprclick) {
      addListeners();
    }

    window.addEventListener('csprclick:loaded', onLoaded);

    return () => {
      window.removeEventListener('csprclick:loaded', onLoaded);
      window.csprclick?.off?.('csprclick:signed_in', onSignedIn);
      window.csprclick?.off?.('csprclick:switched_account', onSwitched);
      window.csprclick?.off?.('csprclick:signed_out', onSignedOut);
      window.csprclick?.off?.('csprclick:disconnected', onSignedOut);
    };
  }, []);

  const connect = useCallback(() => {
    if (window.csprclick?.signIn) {
      window.csprclick.signIn();
      return;
    }
    // SDK unavailable — demo connect so the dashboard remains fully usable.
    setDemo(true);
    setPublicKey(DEMO_KEY);
  }, []);

  const disconnect = useCallback(() => {
    if (window.csprclick?.disconnect && !demo) {
      window.csprclick.disconnect();
    }
    setPublicKey(null);
    setDemo(false);
  }, [demo]);

  return {
    publicKey,
    connected: publicKey !== null,
    sdkReady,
    demo,
    connect,
    disconnect,
  };
}
