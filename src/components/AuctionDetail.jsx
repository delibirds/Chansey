import React, { useState, useRef, useEffect } from "react";
import AuctionGrid from "./AuctionGrid";
import WinnerDraw from "./WinnerDraw";
import CountdownBadge from "./CountdownBadge";
import ProgressBar from "./ProgressBar";
import { formatETH, spotPrice, formatTime, truncAddr } from "../utils/helpers";

export default function AuctionDetail({ card, onBack, wallet, onConnect, onTrack }) {
  const [boughtSpots, setBoughtSpots] = useState([]);
  const [selectedSpots, setSelectedSpots] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showDraw, setShowDraw] = useState(false);
  const [drawResult, setDrawResult] = useState(null);
  const [imageZoomed, setImageZoomed] = useState(false);
  const [now, setNow] = useState(Date.now());
  const sp = parseFloat(spotPrice(card.price));
  const spDisplay = spotPrice(card.price);

  // Tick for countdown
  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  const totalSold = card.spotsSold + boughtSpots.length;
  const isFull = totalSold >= card.spotsTotal;
  const isExpired = card.endsAt - now <= 0;
  const auctionComplete = isFull || isExpired;
  const myTotal = boughtSpots.length + selectedSpots.length;

  // Current odds: your tickets / (already sold + your bought tickets)
  // This is what your odds are RIGHT NOW with currently sold spots
  const currentOddsBase = boughtSpots.length > 0 ? ((boughtSpots.length / totalSold) * 100) : 0;
  const currentOddsWithSelected = myTotal > 0 ? ((myTotal / (totalSold + selectedSpots.length)) * 100) : 0;

  // Guaranteed odds: your tickets / 99 (worst case, all spots sell)
  const guaranteedOdds = myTotal > 0 ? ((myTotal / 99) * 100) : 0;

  const toggleSpot = (spotNum) => {
    setSelectedSpots(prev =>
      prev.includes(spotNum) ? prev.filter(s => s !== spotNum) : [...prev, spotNum]
    );
  };

  const clearSelection = () => setSelectedSpots([]);

  const pickRandom = () => {
    if (!wallet) return;
    const taken = new Set([...Array.from({length: card.spotsSold}, (_, i) => i + 1), ...boughtSpots, ...selectedSpots]);
    const available = [];
    for (let i = 1; i <= 99; i++) { if (!taken.has(i)) available.push(i); }
    if (available.length === 0) return;
    const pick = available[Math.floor(Math.random() * available.length)];
    setSelectedSpots(prev => [...prev, pick]);
  };

  const confirmBuy = () => {
    setBoughtSpots(prev => [...prev, ...selectedSpots]);
    if (onTrack) onTrack(card.id, [...selectedSpots]);
    setSelectedSpots([]);
    setShowConfirm(false);
  };

  const totalCost = (selectedSpots.length * sp).toFixed(2);

  return (
    <div className="detail-view">
      <button className="back-btn" onClick={onBack}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        Back to Auctions
      </button>
      <div className="detail-layout">
        <div className="detail-left">
          <div className="detail-card-display" style={{ "--card-accent": card.color }} onClick={() => card.image.length > 4 && setImageZoomed(true)}>
            <div className="detail-card-emoji">
              {card.image.length > 4 ? <img src={card.image} alt={card.name} className="detail-card-img" /> : card.image}
            </div>
            <div className="detail-card-glow" />
            {card.image.length > 4 && <div className="zoom-hint">🔍 Click to zoom</div>}
          </div>
          <div className="detail-meta">
            <h1>{card.name}</h1>
            <p>{card.set} · {card.rarity}</p>
            <div className="detail-stats">
              <div className="stat-block">
                <span className="stat-label">Card Value</span>
                <span className="stat-value">${card.price}</span>
                <span className="stat-sub">{formatETH(card.price)} ETH</span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Per Egg</span>
                <span className="stat-value">${spDisplay}</span>
                <span className="stat-sub">{formatETH(sp)} ETH</span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Pot</span>
                <span className="stat-value">${(totalSold * sp).toFixed(0)}</span>
                <span className="stat-sub">{((totalSold * sp / card.price) * 100).toFixed(0)}% of card value</span>
              </div>
            </div>
            <div className="detail-info-row">
              <span className="label">Source</span>
              <span className="source-badge">{card.source}</span>
            </div>
            <div className="detail-info-row">
              <span className="label">Seller</span>
              <span className="mono">{truncAddr(card.seller)}</span>
            </div>
            <div className="detail-info-row">
              <span className="label">Time Left</span>
              <CountdownBadge endsAt={card.endsAt} spotsSold={totalSold} spotsTotal={card.spotsTotal} />
            </div>
            <ProgressBar sold={totalSold} total={card.spotsTotal} color={card.color} />
          </div>
        </div>
        <div className="detail-right">
          <div className="detail-right-inner">
            <div className="grid-column">
              <div className="grid-header">
                <h2>Select Spots</h2>
                <div className="spots-sold-info">{totalSold} / 99 sold</div>
              </div>
              <div className="grid-area-wrap">
                <div className={`grid-area ${!wallet ? "grid-blurred" : ""}`}>
                  <AuctionGrid card={card} boughtSpots={boughtSpots} selectedSpots={selectedSpots} onToggleSpot={toggleSpot} wallet={wallet} />
                </div>
                {!wallet && (
                  <div className="grid-connect-overlay">
                    <div className="grid-connect-box">
                      <p>Connect your wallet to buy eggs</p>
                      <button className="wallet-btn" onClick={onConnect}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/><circle cx="18" cy="15" r="1"/></svg>
                        Connect Wallet
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className="how-it-works">
                <h3>How It Works</h3>
                <div className="how-steps">
                  <div className="how-step"><span className="step-num">1</span><span>Select one or more of the 99 spots on the grid</span></div>
                  <div className="how-step"><span className="step-num">2</span><span>If all 99 spots fill — instant auction draw</span></div>
                  <div className="how-step"><span className="step-num">3</span><span>24hr countdown runs — if time expires, auction draws with current buyers</span></div>
                  <div className="how-step"><span className="step-num">4</span><span>Fewer spots sold = better odds for each ticket holder</span></div>
                </div>
              </div>
            </div>

            {/* STICKY PURCHASE PANEL */}
            <div className="purchase-panel-wrap">
              {wallet && (
                <button className="btn-random" onClick={pickRandom} style={{ "--card-accent": card.color }}>
                  🎲 Random Egg
                </button>
              )}
              <div className="purchase-panel" style={{ "--card-accent": card.color }}>
                <div className="panel-card-tag">
                  <span className="panel-emoji">
                    {card.image.length > 4 ? <img src={card.image} alt="" className="panel-card-img" /> : card.image}
                  </span>
                  <div>
                    <div className="panel-card-name">{card.name}</div>
                    <div className="panel-card-sub">${spDisplay} per egg</div>
                  </div>
                </div>

                <div className="panel-odds">
                  <div className="panel-odds-block">
                    <span className="panel-odds-label">Current</span>
                    <span className="panel-odds-value current">{myTotal > 0 ? currentOddsWithSelected.toFixed(2) : "0.00"}%</span>
                    <span className="panel-odds-sub">{totalSold + selectedSpots.length} sold</span>
                  </div>
                  <div className="panel-odds-divider" />
                  <div className="panel-odds-block">
                    <span className="panel-odds-label">Guaranteed</span>
                    <span className="panel-odds-value guaranteed">{guaranteedOdds.toFixed(2)}%</span>
                    <span className="panel-odds-sub">{myTotal} / 99</span>
                  </div>
                </div>

                {selectedSpots.length > 0 && (
                  <div className="panel-selection">
                    <div className="panel-sel-header">
                      <span>{selectedSpots.length} spot{selectedSpots.length !== 1 ? "s" : ""} selected</span>
                      <button className="btn-clear-sm" onClick={clearSelection}>Clear</button>
                    </div>
                    <div className="panel-sel-spots">#{[...selectedSpots].sort((a,b)=>a-b).join(", #")}</div>
                    <div className="panel-sel-total">
                      <span className="panel-total-price">${totalCost}</span>
                      <span className="panel-total-eth">{formatETH(parseFloat(totalCost))} ETH</span>
                    </div>
                    <button className="btn-confirm panel-buy" style={{ background: card.color }} onClick={() => setShowConfirm(true)}>
                      Buy {selectedSpots.length} Spot{selectedSpots.length !== 1 ? "s" : ""} — ${totalCost}
                    </button>
                  </div>
                )}

                {boughtSpots.length > 0 && selectedSpots.length === 0 && (
                  <div className="panel-bought">
                    You own <strong>{boughtSpots.length}</strong> spot{boughtSpots.length !== 1 ? "s" : ""}
                    {auctionComplete && !drawResult && (
                      <button className="btn-draw" onClick={() => setShowDraw(true)}>
                        🥚 See Draw Results
                      </button>
                    )}
                    {!auctionComplete && (
                      <div className="panel-waiting">
                        {isFull ? "All spots filled — drawing soon..." : `Auction ends in ${formatTime(card.endsAt - now)}`}
                      </div>
                    )}
                    {drawResult && (
                      <div className="panel-result">
                        Winner: <strong>#{drawResult}</strong> {boughtSpots.includes(drawResult) ? "— That's you! 🎉" : ""}
                      </div>
                    )}
                  </div>
                )}

                {selectedSpots.length === 0 && boughtSpots.length === 0 && wallet && (
                  <div className="panel-empty">Click eggs on the grid to select spots</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay" onClick={() => setShowConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Confirm Purchase</h3>
            <p>You are buying <strong>{selectedSpots.length} spot{selectedSpots.length !== 1 ? "s" : ""}</strong></p>
            <div className="modal-spot-list">#{selectedSpots.sort((a,b)=>a-b).join(", #")}</div>
            <div className="modal-price">${totalCost} <span className="modal-eth">({formatETH(parseFloat(totalCost))} ETH)</span></div>
            <p className="modal-card">{card.name}</p>
            <div className="modal-odds-row">
              <div><span className="modal-odds-label">Current Odds</span><span className="modal-odds-val current">{currentOddsWithSelected.toFixed(2)}%</span></div>
              <div><span className="modal-odds-label">Guaranteed Odds</span><span className="modal-odds-val guaranteed">{guaranteedOdds.toFixed(2)}%</span></div>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowConfirm(false)}>Cancel</button>
              <button className="btn-confirm" style={{ background: card.color }} onClick={confirmBuy}>Confirm & Pay</button>
            </div>
          </div>
        </div>
      )}

      {showDraw && (
        <WinnerDraw
          card={card}
          totalSold={card.spotsSold + boughtSpots.length}
          boughtSpots={boughtSpots}
          onComplete={(winner) => { setShowDraw(false); setDrawResult(winner); }}
        />
      )}

      {drawResult && !showDraw && (
        <div className="modal-overlay" onClick={() => setDrawResult(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{boughtSpots.includes(drawResult) ? "🎉" : "🥚"}</div>
            <h3>{boughtSpots.includes(drawResult) ? "You Won!" : "Not this time"}</h3>
            <p>Winning egg: <strong style={{ color: "#4f83c5", fontFamily: "'Space Mono', monospace" }}>#{drawResult}</strong></p>
            <p style={{ marginTop: 8 }}>{boughtSpots.includes(drawResult) ? `You won the ${card.name}!` : "Better luck on the next auction"}</p>
            <div className="modal-actions" style={{ marginTop: 20 }}>
              <button className="btn-confirm" style={{ background: card.color }} onClick={() => setDrawResult(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
      {imageZoomed && card.image.length > 4 && (
        <div className="zoom-overlay" onClick={() => setImageZoomed(false)}>
          <img src={card.image} alt={card.name} className="zoom-img" />
          <div className="zoom-caption">{card.name} · {card.grade || card.rarity}</div>
          <button className="zoom-close" onClick={() => setImageZoomed(false)}>✕</button>
        </div>
      )}
    </div>
  );
}

