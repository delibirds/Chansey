// Utility functions
// --- UTILITIES ---
export function formatTime(ms) {
  if (ms <= 0) return "ENDED";
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function formatETH(usd) { return (usd / 3200).toFixed(4); }
export function spotPrice(cardPrice) { return ((cardPrice * 1.25) / 99).toFixed(2); }
export function truncAddr(addr) { return addr; }

