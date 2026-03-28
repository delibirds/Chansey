import React, { useMemo } from "react";

export default function AuctionGrid({ card, boughtSpots, selectedSpots, onToggleSpot, wallet }) {
  const gridRef = useRef(null);
  const [hoveredSpot, setHoveredSpot] = useState(null);
  // Stable random delays per spot (seeded by index)
  const twinkleDelays = useRef(Array.from({length: 99}, () => (Math.random() * 6).toFixed(2)));
  const twinkleDurations = useRef(Array.from({length: 99}, () => (2 + Math.random() * 4).toFixed(2)));
  const spots = [];
  for (let i = 1; i <= 99; i++) {
    const isSold = i <= card.spotsSold || boughtSpots.includes(i);
    const isMine = boughtSpots.includes(i);
    const isSelected = selectedSpots.includes(i);
    const canSelect = !isSold && !isMine && wallet;
    const isOpen = !isSold && !isMine && !isSelected;
    spots.push(
      <button
        key={i}
        className={`grid-spot ${isSold && !isMine ? "sold" : ""} ${isMine ? "mine" : ""} ${isSelected ? "selected" : ""} ${canSelect ? "open" : ""} ${isOpen ? "twinkle" : ""} ${hoveredSpot === i ? "hovered" : ""}`}
        style={{ "--card-accent": card.color, "--twinkle-delay": `${twinkleDelays.current[i-1]}s`, "--twinkle-dur": `${twinkleDurations.current[i-1]}s` }}
        disabled={isSold && !isMine}
        onMouseEnter={() => canSelect && setHoveredSpot(i)}
        onMouseLeave={() => setHoveredSpot(null)}
        onClick={() => canSelect && onToggleSpot(i)}
      >
        <svg className="egg-shape" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="20" cy="27" rx="18" ry="22" className="egg-bg" />
          <ellipse cx="14" cy="18" rx="4" ry="3" className="egg-shine" />
        </svg>
        <span className="egg-label">{i}</span>
      </button>
    );
  }
  return (
    <div className="auction-grid-wrap">
      <div className="auction-grid" ref={gridRef}>
        {spots}
      </div>
      <div className="grid-legend">
        <span><span className="legend-dot open" /> Available</span>
        <span><span className="legend-dot selected" /> Selected</span>
        <span><span className="legend-dot mine" /> Yours</span>
        <span><span className="legend-dot sold" /> Taken</span>
      </div>
    </div>
  );
}

