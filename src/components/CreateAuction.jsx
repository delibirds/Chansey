import React, { useState } from "react";
import { spotPrice } from "../utils/helpers";

export default function CreateAuction({ wallet, onConnect, onClose }) {
  const [form, setForm] = useState({ name: "", set: "", rarity: "", price: "", source: "Phygital", nftAddress: "" });
  const [step, setStep] = useState(1);

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <div className="create-auction-view">
      <button className="back-btn" onClick={onClose}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        Back
      </button>
      <h1 className="create-title">Create Auction</h1>
      <p className="create-sub">List your Pokémon NFT card for a 99-spot grid auction</p>

      {!wallet ? (
        <div className="connect-prompt" style={{ marginTop: 40 }}>
          <p>Connect your wallet to create an auction</p>
          <button className="wallet-btn" onClick={onConnect}>Connect Wallet</button>
        </div>
      ) : (
        <div className="create-form">
          <div className="form-steps">
            <div className={`form-step-indicator ${step >= 1 ? "active" : ""}`}><span>1</span> Card Info</div>
            <div className="form-step-line" />
            <div className={`form-step-indicator ${step >= 2 ? "active" : ""}`}><span>2</span> NFT Details</div>
            <div className="form-step-line" />
            <div className={`form-step-indicator ${step >= 3 ? "active" : ""}`}><span>3</span> Review</div>
          </div>

          {step === 1 && (
            <div className="form-section">
              <div className="form-group">
                <label>Card Name</label>
                <input placeholder="e.g. Charizard VMAX" value={form.name} onChange={e => update("name", e.target.value)} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Set</label>
                  <input placeholder="e.g. Champions Path" value={form.set} onChange={e => update("set", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Rarity</label>
                  <input placeholder="e.g. Secret Rare" value={form.rarity} onChange={e => update("rarity", e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label>Card Value (USD)</label>
                <input type="number" placeholder="450" value={form.price} onChange={e => update("price", e.target.value)} />
                {form.price && (
                  <div className="price-calc">
                    <span>Total pot (125%): <strong>${(form.price * 1.25).toFixed(0)}</strong></span>
                    <span>Per spot: <strong>${spotPrice(parseFloat(form.price))}</strong></span>
                  </div>
                )}
              </div>
              <button className="btn-next" onClick={() => setStep(2)} disabled={!form.name || !form.price}>Next →</button>
            </div>
          )}

          {step === 2 && (
            <div className="form-section">
              <div className="form-group">
                <label>NFT Source</label>
                <div className="source-select">
                  {["Phygital", "CollectorCrypt", "Courtyard"].map(s => (
                    <button key={s} className={`source-opt ${form.source === s ? "selected" : ""}`} onClick={() => update("source", s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>NFT Contract / Token Address</label>
                <input placeholder="0x..." value={form.nftAddress} onChange={e => update("nftAddress", e.target.value)} className="mono-input" />
              </div>
              <div className="form-nav">
                <button className="btn-back-form" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-next" onClick={() => setStep(3)} disabled={!form.nftAddress}>Review →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-section">
              <div className="review-card">
                <h3>Auction Summary</h3>
                <div className="review-rows">
                  <div className="review-row"><span>Card</span><strong>{form.name}</strong></div>
                  <div className="review-row"><span>Set / Rarity</span><strong>{form.set} · {form.rarity}</strong></div>
                  <div className="review-row"><span>Card Value</span><strong>${form.price}</strong></div>
                  <div className="review-row"><span>Total Pot (125%)</span><strong>${(form.price * 1.25).toFixed(0)}</strong></div>
                  <div className="review-row"><span>Per Egg Price</span><strong>${spotPrice(parseFloat(form.price || 0))}</strong></div>
                  <div className="review-row"><span>Source</span><strong>{form.source}</strong></div>
                  <div className="review-row"><span>Spots</span><strong>99</strong></div>
                  <div className="review-row"><span>Duration</span><strong>24 hours (or instant if sold out)</strong></div>
                </div>
              </div>
              <div className="form-nav">
                <button className="btn-back-form" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-confirm" onClick={() => alert("Auction created! (This is a demo — would submit to smart contract)")}>
                  🚀 List Auction
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- HERO CANVAS ---
