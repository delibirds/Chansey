import React from "react";
import HeroCanvas from "./HeroCanvas";

export default function HeroBanner({ onCreateAuction }) {
  return (
    <div className="hero">
      <div className="hero-bg-pattern" />
      <div className="hero-split">
        <div className="hero-content">
          <div className="hero-tag">CHANSEY · POKÉMON NFT AUCTIONS</div>
          <h1 className="hero-title">Choose your<br/>eggs wisely.</h1>
          <p className="hero-desc">99-egg roulette for real onchain trading cards from MagicEden, Phygital & CollectorCrypt. Pick your eggs, hatch a winner.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById("auctions")?.scrollIntoView({ behavior: "smooth" })}>
              Browse Cards ↓
            </button>
            <div className="cta-wrap">
              <button className="btn-secondary" onClick={onCreateAuction} style={{ whiteSpace: "nowrap" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Create Auction
              </button>
              <div className="cta-callout">
                <svg className="cta-arrow" viewBox="0 0 44 20" width="40" height="18">
                  <polygon points="0,10 8,4 8,16" fill="var(--accent)" />
                  <path d="M8 10 C18 10, 28 6, 42 4" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3,3" />
                </svg>
                <span className="cta-callout-text">Create an Auction and get<br/>more than market value!</span>
              </div>
            </div>
          </div>
          <div className="hero-stats">
            <div><strong>2,847</strong><span>Auctions Run</span></div>
            <div><strong>$1.2M+</strong><span>Total Volume</span></div>
            <div><strong>18,400</strong><span>Winners</span></div>
          </div>
        </div>
        <div className="hero-graphic">
          <HeroCanvas />
        </div>
      </div>
    </div>
  );
}

