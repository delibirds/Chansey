import React, { useRef, useEffect, useState } from "react";

export default function WinnerDraw({ card, totalSold, boughtSpots, onComplete }) {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState("cracking"); // cracking | winner
  const [winnerSpot, setWinnerSpot] = useState(null);
  const [winnerRevealed, setWinnerRevealed] = useState(false);
  const eggsRef = useRef([]);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    // Determine all participating spots and pick a winner
    const allSpots = [];
    for (let i = 1; i <= totalSold; i++) allSpots.push(i);
    boughtSpots.forEach(s => { if (!allSpots.includes(s)) allSpots.push(s); });
    const winner = allSpots[Math.floor(Math.random() * allSpots.length)];
    setWinnerSpot(winner);

    // Create egg objects in a grid layout
    const cols = 11;
    const rows = Math.ceil(allSpots.length / cols);
    const eggW = 48, eggH = 56;
    const gridW = cols * eggW;
    const gridH = rows * eggH;
    const offsetX = (window.innerWidth - gridW) / 2;
    const offsetY = (window.innerHeight - gridH) / 2;

    const eggs = allSpots.map((spot, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        spot,
        x: offsetX + col * eggW + eggW / 2,
        y: offsetY + row * eggH + eggH / 2,
        origX: offsetX + col * eggW + eggW / 2,
        origY: offsetY + row * eggH + eggH / 2,
        isWinner: spot === winner,
        isMine: boughtSpots.includes(spot),
        cracked: false,
        crackTime: 0.5 + Math.random() * 5.5, // crack between 0.5s and 6s
        fallVy: 0,
        fallVx: (Math.random() - 0.5) * 3,
        rotation: 0,
        rotSpeed: (Math.random() - 0.5) * 8,
        opacity: 1,
        scale: 1,
        crackOffset: Math.random() * 6 - 3,
        shake: 0,
      };
    });
    // Make sure winner cracks last — set its crack time beyond 6s
    eggs.forEach(e => { if (e.isWinner) e.crackTime = 999; });
    eggsRef.current = eggs;

    // Animation loop
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    startTimeRef.current = performance.now();

    const CRACK_DURATION = 6200; // eggs crack over 6.2s
    const WINNER_REVEAL = 6500;

    const drawEgg = (ctx, egg, t) => {
      ctx.save();
      ctx.translate(egg.x, egg.y);
      ctx.rotate(egg.rotation * Math.PI / 180);
      ctx.scale(egg.scale, egg.scale);
      ctx.globalAlpha = egg.opacity;

      // Egg body
      ctx.beginPath();
      ctx.ellipse(0, 4, 16, 20, 0, 0, Math.PI * 2);
      if (egg.isWinner && t > WINNER_REVEAL) {
        // Winner glow
        const glowIntensity = Math.min((t - WINNER_REVEAL) / 800, 1);
        const grad = ctx.createRadialGradient(0, 0, 5, 0, 0, 30 + glowIntensity * 20);
        grad.addColorStop(0, "rgba(79,131,197," + glowIntensity + ")");
        grad.addColorStop(0.5, "rgba(79,131,197," + (glowIntensity * 0.3) + ")");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(0, 4, 16, 20, 0, 0, Math.PI * 2);
        const eggGrad = ctx.createLinearGradient(-16, -16, 16, 24);
        eggGrad.addColorStop(0, "#fffaf0");
        eggGrad.addColorStop(0.4, "#4f83c5");
        eggGrad.addColorStop(1, "#0099cc");
        ctx.fillStyle = eggGrad;
        ctx.fill();
        ctx.strokeStyle = "#4f83c5";
        ctx.lineWidth = 2;
        ctx.shadowColor = "rgba(79,131,197,0.8)";
        ctx.shadowBlur = 15 + glowIntensity * 15;
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else if (egg.isMine) {
        ctx.fillStyle = "rgba(79,131,197,0.25)";
        ctx.fill();
        ctx.strokeStyle = "rgba(79,131,197,0.7)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Shine
      ctx.beginPath();
      ctx.ellipse(-5, -6, 4, 3, -0.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.fill();

      // Crack lines (pre-fall)
      if (egg.cracked && !egg.isWinner) {
        ctx.strokeStyle = "rgba(255,255,255,0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2 + egg.crackOffset, -12);
        ctx.lineTo(3 + egg.crackOffset, -3);
        ctx.lineTo(-4 + egg.crackOffset, 4);
        ctx.lineTo(1 + egg.crackOffset, 10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(3 + egg.crackOffset, -3);
        ctx.lineTo(8 + egg.crackOffset, 0);
        ctx.stroke();
      }

      // Number
      ctx.fillStyle = egg.isWinner && t > WINNER_REVEAL ? "#1a1a26" : egg.isMine ? "rgba(79,131,197,0.9)" : "rgba(255,255,255,0.7)";
      ctx.font = "bold 9px 'Space Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(egg.spot, 0, 5);

      ctx.restore();
    };

    const animate = (now) => {
      const t = now - startTimeRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Dark overlay
      ctx.fillStyle = "rgba(10,10,15,0.95)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Title
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.font = "bold 24px 'Quicksand', sans-serif";
      ctx.textAlign = "center";
      if (t < WINNER_REVEAL) {
        ctx.fillText("Drawing winner...", canvas.width / 2, 50);
      } else {
        ctx.fillStyle = "#4f83c5";
        ctx.font = "bold 28px 'Quicksand', sans-serif";
        ctx.fillText("Winner!", canvas.width / 2, 50);
      }

      // Card name
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.font = "14px 'Quicksand', sans-serif";
      ctx.fillText(card.name, canvas.width / 2, 78);

      // Update & draw eggs
      eggsRef.current.forEach(egg => {
        if (!egg.isWinner && !egg.cracked && t / 1000 > egg.crackTime) {
          egg.cracked = true;
          egg.shake = 8;
        }

        if (egg.cracked && !egg.isWinner) {
          // Pre-shake then fall
          if (egg.shake > 0) {
            egg.shake -= 0.3;
            egg.x = egg.origX + (Math.random() - 0.5) * egg.shake * 2;
            egg.y = egg.origY + (Math.random() - 0.5) * egg.shake;
          } else {
            egg.fallVy += 0.5;
            egg.y += egg.fallVy;
            egg.x += egg.fallVx;
            egg.rotation += egg.rotSpeed;
            egg.opacity = Math.max(0, egg.opacity - 0.015);
          }
        }

        // Winner floats to center after reveal
        if (egg.isWinner && t > WINNER_REVEAL) {
          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2 - 50;
          egg.x += (centerX - egg.x) * 0.04;
          egg.y += (centerY - egg.y) * 0.04;
          egg.scale = Math.min(egg.scale + 0.02, 3);
        }

        if (egg.opacity > 0.01) drawEgg(ctx, egg, t);
      });

      // Sparkles around winner after reveal
      if (t > WINNER_REVEAL) {
        const winner = eggsRef.current.find(e => e.isWinner);
        if (winner) {
          for (let s = 0; s < 6; s++) {
            const angle = (t / 300 + s * 60) * Math.PI / 180 * (s % 2 === 0 ? 1 : -1);
            const dist = 50 + Math.sin(t / 200 + s) * 20;
            const sx = winner.x + Math.cos(angle * (s + 1)) * dist;
            const sy = winner.y + Math.sin(angle * (s + 1)) * dist;
            const sparkAlpha = 0.3 + Math.sin(t / 150 + s * 2) * 0.3;
            ctx.beginPath();
            ctx.arc(sx, sy, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(79,131,197,${sparkAlpha})`;
            ctx.fill();
          }
        }
      }

      // Winner spot number large
      if (t > WINNER_REVEAL + 500) {
        const winner = eggsRef.current.find(e => e.isWinner);
        if (winner) {
          const revealAlpha = Math.min((t - WINNER_REVEAL - 500) / 1000, 1);
          ctx.fillStyle = `rgba(79,131,197,${revealAlpha})`;
          ctx.font = `bold 16px 'Space Mono', monospace`;
          ctx.textAlign = "center";
          ctx.fillText(`Egg #${winner.spot}`, canvas.width / 2, canvas.height / 2 + 40);

          const isYours = boughtSpots.includes(winner.spot);
          if (revealAlpha > 0.5) {
            ctx.fillStyle = isYours ? "rgba(46,232,106,0.9)" : "rgba(255,255,255,0.5)";
            ctx.font = `bold 14px 'Quicksand', sans-serif`;
            ctx.fillText(isYours ? "That's your egg!" : "Better luck next time", canvas.width / 2, canvas.height / 2 + 65);
          }
        }
      }

      if (t < 9000) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    // Auto-close after 9s
    const timeout = setTimeout(() => {
      if (onComplete) onComplete(winner);
    }, 9500);

    return () => {
      cancelAnimationFrame(frameRef.current);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="draw-overlay" onClick={() => {}}>
      <canvas ref={canvasRef} className="draw-canvas" />
      <button className="draw-close" onClick={() => onComplete && onComplete(winnerSpot)}>
        Skip →
      </button>
    </div>
  );
}

