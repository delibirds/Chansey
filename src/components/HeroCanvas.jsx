import React, { useRef, useEffect, useState } from "react";
import { IMG_HERO_PIKA, IMG_HERO_TYRA, IMG_HERO_CHAR } from "../data/images";

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const imgsRef = useRef([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load 3 card images
    const srcs = [IMG_HERO_PIKA, IMG_HERO_TYRA, IMG_HERO_CHAR];
    let count = 0;
    srcs.forEach((src, i) => {
      const img = new window.Image();
      img.onload = () => {
        imgsRef.current[i] = img;
        count++;
        if (count === 3) setLoaded(true);
      };
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const W = 400, H = 480;
    canvas.width = W * 2;
    canvas.height = H * 2;
    ctx.scale(2, 2);

    const cx = W / 2, cy = H / 2;
    const ROUND = 14000; // 14s per round
    const TOTAL_LOOP = ROUND * 3; // 3 rounds then restart

    const cols = 11, rows = 9;
    const eggW = 24, eggH = 28, gapX = 2, gapY = 2;
    const gridW = cols * (eggW + gapX) - gapX;
    const gridH = rows * (eggH + gapY) - gapY;
    const gridX = cx - gridW / 2;
    const gridY = cy - gridH / 2 - 15;

    // 3 different winners for 3 rounds
    const winners = [7, 42, 85];

    function buildEggs(winnerIdx) {
      const eggs = [];
      for (let i = 0; i < 99; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        eggs.push({
          x: gridX + col * (eggW + gapX) + eggW / 2,
          y: gridY + row * (eggH + gapY) + eggH / 2,
          origX: gridX + col * (eggW + gapX) + eggW / 2,
          origY: gridY + row * (eggH + gapY) + eggH / 2,
          isWinner: i === winnerIdx,
          eliminated: false,
          elimTime: 0,
          shakeAmt: 0,
          fallVy: 0,
          fallVx: (Math.random() - 0.5) * 5,
          rotation: 0,
          rotSpeed: (Math.random() - 0.5) * 12,
          opacity: 1,
          scale: 1,
          glowing: false,
          num: i + 1,
        });
      }
      const nonW = eggs.filter(e => !e.isWinner);
      const times = nonW.map((_, i) => 0.8 + (i / nonW.length) * 6.2);
      for (let i = times.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [times[i], times[j]] = [times[j], times[i]];
      }
      nonW.forEach((e, i) => { e.elimTime = times[i]; });
      return eggs;
    }

    const allRounds = winners.map(w => buildEggs(w));

    const confetti = Array.from({ length: 120 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0,
      gravity: 0.10 + Math.random() * 0.08,
      rotation: 0,
      rotSpeed: (Math.random() - 0.5) * 15,
      width: 5 + Math.random() * 7,
      height: 3 + Math.random() * 4,
      color: ["#161886","#4f83c5","#ff6b8a","#ffd740","#2ee86a","#c6cdd4","#ff6b8a","#ffd740"][Math.floor(Math.random() * 8)],
      opacity: 1,
    }));

    const sparkles = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      dist: 50 + Math.random() * 30,
      speed: 0.3 + Math.random() * 0.8,
      size: 1 + Math.random() * 2,
      color: ["#4f83c5","#161886","#ffd740","#2ee86a"][Math.floor(Math.random() * 4)],
    }));

    const drawEgg = (egg) => {
      ctx.save();
      ctx.translate(egg.x, egg.y);
      ctx.rotate(egg.rotation * Math.PI / 180);
      ctx.scale(egg.scale, egg.scale);
      ctx.globalAlpha = egg.opacity;
      const w = eggW / 2 - 1, h = eggH / 2 - 1;
      const grad = ctx.createLinearGradient(0, -h, 0, h);
      if (egg.glowing) {
        grad.addColorStop(0, "#d0d8f8");
        grad.addColorStop(0.4, "#4f83c5");
        grad.addColorStop(1, "#161886");
      } else {
        grad.addColorStop(0, "#e6ebfa");
        grad.addColorStop(0.5, "#c6cdd4");
        grad.addColorStop(1, "#9aadd6");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = egg.glowing ? "#161886" : "#b0b8c4";
      ctx.lineWidth = egg.glowing ? 1.8 : 0.8;
      ctx.stroke();
      if (egg.glowing) {
        ctx.strokeStyle = "rgba(79,131,197,0.35)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, w + 3, h + 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.beginPath();
      ctx.ellipse(-3, -5, 4, 3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      if (egg.eliminated && egg.shakeAmt > 0) {
        ctx.strokeStyle = "rgba(0,0,0,0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-1, -h + 3);
        ctx.lineTo(1, -2);
        ctx.lineTo(-3, 3);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawCardImage = (cardImg, x, y, scale, alpha, t) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      const aspect = cardImg.height / cardImg.width;
      const cw = 180;
      const ch = cw * aspect;
      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.15)";
      ctx.beginPath();
      ctx.roundRect(-cw/2 + 4, -ch/2 + 5, cw, ch, 8);
      ctx.fill();
      // Card image
      ctx.beginPath();
      ctx.roundRect(-cw/2, -ch/2, cw, ch, 8);
      ctx.clip();
      ctx.drawImage(cardImg, -cw/2, -ch/2, cw, ch);
      ctx.restore();
      // Border
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-cw/2, -ch/2, cw, ch, 8);
      ctx.stroke();
      ctx.restore();
    };

    let startTime = null;
    let lastRound = -1;

    const animate = (now) => {
      if (!startTime) startTime = now;
      const totalElapsed = (now - startTime) % TOTAL_LOOP;
      const roundIdx = Math.floor(totalElapsed / ROUND);
      const t = (totalElapsed % ROUND) / 1000;

      const eggs = allRounds[roundIdx];
      const cardImg = imgsRef.current[roundIdx];
      const winNum = winners[roundIdx] + 1;

      ctx.clearRect(0, 0, W, H);

      const elimEnd = 7.5;
      const glowEnd = 8.5;
      const revealEnd = 9.5;

      // Reset eggs at round start
      if (t < 0.05) {
        eggs.forEach(egg => {
          egg.x = egg.origX;
          egg.y = egg.origY;
          egg.eliminated = false;
          egg.opacity = 1;
          egg.rotation = 0;
          egg.fallVy = 0;
          egg.scale = 1;
          egg.shakeAmt = 0;
          egg.glowing = false;
        });
      }

      // Update eggs
      eggs.forEach(egg => {
        if (!egg.isWinner && !egg.eliminated && t > egg.elimTime) {
          egg.eliminated = true;
          egg.shakeAmt = 6;
        }
        if (egg.eliminated && !egg.isWinner) {
          if (egg.shakeAmt > 0) {
            egg.shakeAmt -= 0.2;
            egg.x = egg.origX + (Math.random() - 0.5) * egg.shakeAmt * 1.5;
            egg.y = egg.origY + (Math.random() - 0.5) * egg.shakeAmt;
          } else {
            egg.fallVy += 0.7;
            egg.y += egg.fallVy;
            egg.x += egg.fallVx;
            egg.rotation += egg.rotSpeed;
            egg.opacity = Math.max(0, egg.opacity - 0.025);
          }
        }
        if (egg.isWinner) {
          if (t > elimEnd && t < glowEnd) {
            egg.glowing = true;
            egg.x = egg.origX + Math.sin(t * 25) * 2;
            egg.scale = 1 + Math.sin(t * 6) * 0.05;
          } else if (t >= glowEnd) {
            egg.glowing = true;
            egg.x += (cx - egg.x) * 0.06;
            egg.y += ((cy - 40) - egg.y) * 0.06;
            const p = Math.min((t - glowEnd) / 0.8, 1);
            egg.scale = 1 + p * 0.8;
            if (t > glowEnd + 0.5) {
              egg.opacity = Math.max(0, 1 - (t - glowEnd - 0.5) / 0.5);
            }
          }
        }
      });

      // Draw eggs
      eggs.forEach(egg => {
        if (egg.opacity > 0.01 && !(egg.isWinner && t > revealEnd)) {
          drawEgg(egg);
        }
      });

      // Card reveal
      if (t > glowEnd + 0.3 && cardImg) {
        const cardP = Math.min((t - glowEnd - 0.3) / 1.0, 1);
        const ease = 1 - Math.pow(1 - cardP, 3);
        const cardScale = 0.2 + ease * 0.8;
        const cardAlpha = Math.min(cardP * 2.5, 1);
        const cardCenterY = cy - 40;
        const cardY = cardCenterY + (1 - ease) * 20;
        const floatY = t > revealEnd ? Math.sin(t * 2) * 3 : 0;

        // Confetti behind
        if (t > revealEnd) {
          const age = t - revealEnd;
          confetti.forEach(c => {
            if (age < 0.05) {
              c.x = cx + (Math.random() - 0.5) * 120;
              c.y = cardY + floatY + (Math.random() - 0.5) * 40;
              c.vx = (Math.random() - 0.5) * 9;
              c.vy = -1 - Math.random() * 3;
              c.opacity = 1;
              c.rotation = Math.random() * 360;
            }
            c.vy += c.gravity;
            c.y += c.vy;
            c.x += c.vx;
            c.vx *= 0.99;
            c.rotation += c.rotSpeed;
            c.opacity = Math.max(0, 1 - age / 4.5);
            if (c.opacity > 0.01) {
              ctx.save();
              ctx.translate(c.x, c.y);
              ctx.rotate(c.rotation * Math.PI / 180);
              ctx.globalAlpha = c.opacity;
              ctx.fillStyle = c.color;
              ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
              ctx.restore();
            }
          });
          ctx.globalAlpha = 1;
        }

        // Sparkles behind
        if (cardP > 0.6) {
          const sA = (cardP - 0.6) * 2.5;
          sparkles.forEach((s, i) => {
            const a = s.angle + t * s.speed;
            const d = s.dist + Math.sin(t * 1.5 + i) * 8;
            ctx.globalAlpha = Math.min(sA, 1) * (0.25 + Math.sin(t * 3 + i * 1.3) * 0.25);
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * d, (cardY + floatY) + Math.sin(a) * d, s.size, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1;
        }

        // Warm yellow glow behind card
        if (cardAlpha > 0.1) {
          const aspect = cardImg.height / cardImg.width;
          const gcw = 180 * cardScale;
          const gch = 180 * aspect * cardScale;
          const pad = 12;
          ctx.save();
          ctx.globalAlpha = cardAlpha * 0.7;
          ctx.shadowColor = "rgba(255,200,50,0.6)";
          ctx.shadowBlur = 25;
          ctx.fillStyle = "rgba(255,215,80,0.2)";
          ctx.beginPath();
          ctx.roundRect(cx - gcw/2 - pad, cardY + floatY - gch/2 - pad, gcw + pad*2, gch + pad*2, 14);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.restore();
        }

        // Card image on top
        drawCardImage(cardImg, cx, cardY + floatY, cardScale, cardAlpha, t);

        // Text below
        if (cardP > 0.8) {
          const tA = Math.min((cardP - 0.8) / 0.2, 1);
          const aspect = cardImg.height / cardImg.width;
          const cardBottom = cardY + floatY + (180 * aspect * cardScale) / 2;
          ctx.globalAlpha = tA;
          ctx.fillStyle = "#161886";
          ctx.font = "bold 16px 'Anybody', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Winner!", cx, cardBottom + 18);
          ctx.font = "11px 'Quicksand', sans-serif";
          ctx.fillStyle = "#7a8494";
          ctx.fillText("Egg #" + winNum, cx, cardBottom + 34);
          ctx.globalAlpha = 1;
        }
      }

      // Counter during elimination
      if (t < elimEnd) {
        const rem = eggs.filter(e => !e.eliminated || e.isWinner).length;
        ctx.fillStyle = "#7a8494";
        ctx.font = "10px 'Quicksand', sans-serif";
        ctx.textAlign = "center";
        ctx.globalAlpha = 0.6;
        ctx.fillText(rem + " eggs remaining...", cx, H - 18);
        ctx.globalAlpha = 1;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [loaded]);

  return <canvas ref={canvasRef} className="hero-canvas" />;
}





