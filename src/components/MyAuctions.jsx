import React, { useState, useEffect } from "react";
import { formatTime } from "../utils/helpers";

export default function MyAuctions({ myAuctions, cards, wallet, onConnect, onViewCard, onClaim }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  if (!wallet) {
    return (
      <div className="my-auctions-view">
        <h1 className="my-title">My Eggs</h1>
        <div className="connect-prompt" style={{ marginTop: 40 }}>
          <p>Connect your wallet to see your auctions</p>
          <button className="wallet-btn" onClick={onConnect}>Connect Wallet</button>
        </div>
      </div>
    );
  }

  if (myAuctions.length === 0) {
    return (
      <div className="my-auctions-view">
        <h1 className="my-title">My Eggs</h1>
        <div className="my-empty">
          <div className="my-empty-icon">🥚</div>
          <p>You haven't entered any auctions yet.</p>
          <p className="my-empty-sub">Browse live auctions and pick your eggs to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-auctions-view">
      <h1 className="my-title">My Eggs</h1>
      <p className="my-subtitle">{myAuctions.length} auction{myAuctions.length !== 1 ? "s" : ""} entered</p>
      <div className="my-list">
        {myAuctions.map(auction => {
          const card = cards.find(c => c.id === auction.cardId);
          if (!card) return null;
          const timeLeft = card.endsAt - now;
          const isEnded = timeLeft <= 0 || card.spotsSold >= card.spotsTotal;
          const isFull = card.spotsSold >= card.spotsTotal;
          // Simulate a winner for demo
          const winnerSpot = isEnded ? (card.id * 7 + 3) % 99 + 1 : null;
          const didWin = winnerSpot && auction.spots.includes(winnerSpot);
          const totalSold = card.spotsSold + auction.spots.length;
          const currentOdds = ((auction.spots.length / totalSold) * 100).toFixed(2);
          const guaranteedOdds = ((auction.spots.length / 99) * 100).toFixed(2);
          const sp = ((card.price * 1.25) / 99).toFixed(2);

          let status, statusClass;
          if (auction.claimed) {
            status = "Claimed";
            statusClass = "status-claimed";
          } else if (didWin) {
            status = "You Won!";
            statusClass = "status-won";
          } else if (isEnded) {
            status = "Ended";
            statusClass = "status-ended";
          } else if (isFull) {
            status = "Drawing...";
            statusClass = "status-drawing";
          } else {
            status = "Live";
            statusClass = "status-live";
          }

          return (
            <div key={card.id} className="my-auction-card" style={{ "--card-accent": card.color }}>
              <div className="my-card-left">
                <div className="my-card-image">
                  {card.image.length > 4 ? <img src={card.image} alt={card.name} className="my-card-img" /> : <span className="my-card-emoji">{card.image}</span>}
                </div>
                <div className="my-card-info">
                  <div className="my-card-header">
                    <h3>{card.name}</h3>
                    <span className={`my-status ${statusClass}`}>{status}</span>
                  </div>
                  <p className="my-card-set">{card.set} · {card.rarity}</p>
                  <div className="my-card-details">
                    <span>Your eggs: <strong>{auction.spots.length}</strong> (#{auction.spots.sort((a,b)=>a-b).join(", #")})</span>
                    <span>Spent: <strong>${(auction.spots.length * parseFloat(sp)).toFixed(2)}</strong></span>
                  </div>
                  <div className="my-card-odds">
                    <div><span className="my-odds-label">Current</span><strong>{currentOdds}%</strong></div>
                    <div><span className="my-odds-label">Guaranteed</span><strong>{guaranteedOdds}%</strong></div>
                    <div><span className="my-odds-label">Card Value</span><strong>${card.price}</strong></div>
                  </div>
                  {!isEnded && (
                    <div className="my-card-timer">
                      Ends in {formatTime(timeLeft)}
                    </div>
                  )}
                  {isEnded && winnerSpot && (
                    <div className="my-winner-info">
                      Winning egg: <strong>#{winnerSpot}</strong>
                      {didWin && !auction.claimed && (
                        <button className="btn-claim" onClick={() => onClaim(card.id)}>
                          🎉 Claim Prize
                        </button>
                      )}
                      {auction.claimed && <span className="claimed-tag">✓ Prize claimed</span>}
                      {!didWin && <span className="my-lost">Better luck next time</span>}
                    </div>
                  )}
                </div>
              </div>
              <button className="my-view-btn" onClick={() => onViewCard(card)}>View →</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

