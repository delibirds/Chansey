import React, { useState, useEffect } from "react";
import { formatTime } from "../utils/helpers";

export default function CountdownBadge({ endsAt, spotsSold, spotsTotal }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);
  const remaining = endsAt - now;
  const isFull = spotsSold >= spotsTotal;
  const isUrgent = remaining < 3600000 && remaining > 0;

  if (isFull) return <span className="badge badge-full">FULL — AUCTIONING NOW</span>;
  if (remaining <= 0) return <span className="badge badge-ended">AUCTION ENDED</span>;
  return (
    <span className={`badge badge-timer ${isUrgent ? "urgent" : ""}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      {formatTime(remaining)}
    </span>
  );
}

