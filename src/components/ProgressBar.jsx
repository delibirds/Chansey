import React, { useState, useEffect, useRef } from "react";

export default function ProgressBar({ sold, total, color }) {
  const pct = (sold / total) * 100;
  const prevSold = useRef(sold);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (sold > prevSold.current) {
      setFlash(true);
      const timeout = setTimeout(() => setFlash(false), 600);
      prevSold.current = sold;
      return () => clearTimeout(timeout);
    }
    prevSold.current = sold;
  }, [sold]);

  return (
    <div className={`progress-track ${flash ? "progress-flash" : ""}`}>
      <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}88)` }} />
      <span className="progress-label">{sold}/{total} spots</span>
    </div>
  );
}

