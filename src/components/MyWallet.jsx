import React, { useState } from "react";

const MOCK_WALLET_NFTS = [
  { id: "w1", name: "Charizard Base Set", set: "Base Set", rarity: "Rare Holo", grade: "PSA 9", grader: "PSA", cert: "48291034", source: "Phygital", image: "🔥", value: 420, tokenAddress: "7xKN...4fDq" },
  { id: "w2", name: "Pikachu SV Promo #001", set: "Scarlet & Violet", rarity: "Promo", grade: "BGS 10", grader: "Beckett", cert: "0019080877", source: "CollectorCrypt", image: "⚡", value: 85, tokenAddress: "3mPx...9aWr" },
  { id: "w3", name: "Blastoise 1st Ed", set: "Base Set", rarity: "Rare Holo", grade: "PSA 8", grader: "PSA", cert: "63201847", source: "Courtyard", image: "🐢", value: 380, tokenAddress: "9dLz...2bKp" },
  { id: "w4", name: "Gengar Holo", set: "Fossil", rarity: "Rare Holo", grade: "CGC 9.5", grader: "CGC", cert: "4012009811", source: "Phygital", image: "👻", value: 120, tokenAddress: "5rHq...7cNm" },
  { id: "w5", name: "Umbreon VMAX Alt", set: "Evolving Skies", rarity: "Alt Art", grade: "PSA 10", grader: "PSA", cert: "71948201", source: "CollectorCrypt", image: "🌙", value: 650, tokenAddress: "2wYx...8eTg" },
];

export default function MyWallet({ wallet, onConnect, onCreateAuction }) {
  const [filter, setFilter] = useState("All");
  const sources = ["All", ...new Set(MOCK_WALLET_NFTS.map(n => n.source))];

  if (!wallet) {
    return (
      <div className="wallet-view">
        <h1 className="wallet-title">My Wallet</h1>
        <div className="connect-prompt" style={{ marginTop: 40 }}>
          <p>Connect your wallet to view your NFT cards</p>
          <button className="wallet-btn" onClick={onConnect}>Connect Wallet</button>
        </div>
      </div>
    );
  }

  const filtered = filter === "All" ? MOCK_WALLET_NFTS : MOCK_WALLET_NFTS.filter(n => n.source === filter);
  const totalValue = MOCK_WALLET_NFTS.reduce((sum, n) => sum + n.value, 0);

  return (
    <div className="wallet-view">
      <div className="wallet-header">
        <div>
          <h1 className="wallet-title">My Wallet</h1>
          <p className="wallet-address">{wallet}</p>
        </div>
        <div className="wallet-summary">
          <div className="wallet-stat">
            <span className="wallet-stat-label">Cards</span>
            <strong>{MOCK_WALLET_NFTS.length}</strong>
          </div>
          <div className="wallet-stat">
            <span className="wallet-stat-label">Est. Value</span>
            <strong>${totalValue.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      <div className="wallet-filters">
        {sources.map(s => (
          <button key={s} className={`filter-btn ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      <div className="wallet-grid">
        {filtered.map(nft => (
          <div key={nft.id} className="wallet-card">
            <div className="wallet-card-image">
              {nft.image.length > 4 ? <img src={nft.image} alt={nft.name} className="wallet-card-img" /> : <span className="wallet-card-emoji">{nft.image}</span>}
            </div>
            <div className="wallet-card-info">
              <h3>{nft.name}</h3>
              <p className="wallet-card-set">{nft.set}</p>
              <div className="wallet-card-meta">
                <span className="wallet-grade-badge">{nft.grade}</span>
                <span className="wallet-source-badge">{nft.source}</span>
              </div>
              <div className="wallet-card-details">
                <div className="wallet-detail-row">
                  <span>Grader</span><strong>{nft.grader}</strong>
                </div>
                <div className="wallet-detail-row">
                  <span>Cert #</span><strong className="mono-sm">{nft.cert}</strong>
                </div>
                <div className="wallet-detail-row">
                  <span>Est. Value</span><strong>${nft.value}</strong>
                </div>
                <div className="wallet-detail-row">
                  <span>Token</span><strong className="mono-sm">{nft.tokenAddress}</strong>
                </div>
              </div>
              <button className="btn-auction-card" onClick={onCreateAuction}>
                🥚 Auction This Card
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="wallet-empty">
          <p>No cards found for this source.</p>
        </div>
      )}
    </div>
  );
}

