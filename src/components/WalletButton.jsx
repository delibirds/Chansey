import React from "react";

export default function WalletButton({ wallet, onConnect, onDisconnect }) {
  return wallet ? (
    <button onClick={onDisconnect} className="wallet-btn connected">
      <span className="wallet-dot" />
      {wallet}
      <span className="wallet-disconnect">×</span>
    </button>
  ) : (
    <button onClick={onConnect} className="wallet-btn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/><circle cx="18" cy="15" r="1"/></svg>
      Connect Wallet
    </button>
  );
}

