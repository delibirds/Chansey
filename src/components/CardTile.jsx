import React from "react";
import CountdownBadge from "./CountdownBadge";
import ProgressBar from "./ProgressBar";
import { spotPrice, truncAddr } from "../utils/helpers";

export default function CardTile({ card, onClick }) {
  const sp = spotPrice(card.price);
  return (
    <div className="card-tile" onClick={() => onClick(card)} style={{ "--card-accent": card.color }}>
      <div className="card-tile-top">
        <div className="card-tile-source">{card.source}</div>
        <CountdownBadge endsAt={card.endsAt} spotsSold={card.spotsSold} spotsTotal={card.spotsTotal} />
      </div>
      <div className="card-tile-image">
        {card.image.length > 4 ? <img src={card.image} alt={card.name} className="card-tile-img" /> : card.image}
      </div>
      <div className="card-tile-info">
        <h3>{card.name}</h3>
        <p className="card-set">{card.set} · {card.rarity}</p>
        <ProgressBar sold={card.spotsSold} total={card.spotsTotal} color={card.color} />
        <div className="card-tile-footer">
          <div>
            <span className="label">Card Value</span>
            <span className="value">${card.price}</span>
          </div>
          <div>
            <span className="label">Per Egg</span>
            <span className="value spot-price">${sp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

