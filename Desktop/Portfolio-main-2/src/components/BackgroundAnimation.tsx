import { useEffect, useRef } from "react";

// World-Class Black Velvet Premium Particle Network
export default function BackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let time = 0;

    // Grain overlay (ultra faint)
    const noiseCanvas = document.createElement("canvas");
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const nctx = noiseCanvas.getContext("2d")!;
    const imageData = nctx.createImageData(128, 128);
    for (let i = 0; i < imageData.data.length; i += 4) {
      const val = Math.floor(Math.random() * 11) + 229;
      imageData.data[i] = val;
      imageData.data[i + 1] = val;
      imageData.data[i + 2] = val;
      imageData.data[i + 3] = Math.random() * 13;
    }
    nctx.putImageData(imageData, 0, 0);

    // Color palette: gold, platinum, sapphire, copper, champagne
    const palette = [
      "#f9d65a",   // Gold
      "#dedfe7",   // Platinum/Ivory
      "#5175a4",   // Deep Sapphire
      "#b4692e",   // Copper
      "#eed9b6"    // Champagne
    ];

    // Particle setup
    const particleCount = 30;
    const particles = Array.from({ length: particleCount }).map((_, i) => ({
      baseAngle: (Math.PI * 2 * i) / particleCount,
      orbit: i % 7 === 0 ? 130 + Math.random() * 60 : null,
      center: {
        x: width / 2 + Math.random() * 100 - 50,
        y: height / 2 + Math.random() * 60 - 30,
      },
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      r: 2.4 + Math.random() * 2,
      color: palette[i % palette.length],
      ring: i % 5 === 0,
      diamond: i % 13 === 0,
      alpha: 0.62 + Math.random() * 0.3,
    }));

    function draw() {
      // 1. Black velvet matte background
      ctx.fillStyle = "#151415"; // ultra-dark, nearly black
      ctx.fillRect(0, 0, width, height);

      // 2. Very subtle vignette (gray, not gold)
      const vignette = ctx.createRadialGradient(
        width / 2, height / 2, Math.min(width, height) * 0.45,
        width / 2, height / 2, Math.max(width, height) * 0.97
      );
      vignette.addColorStop(0, "rgba(30,29,36,0.06)");
      vignette.addColorStop(1, "rgba(10,8,14,0.98)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      // 3. Platinum grid (barely visible)
      ctx.save();
      ctx.globalAlpha = 0.037;
      ctx.strokeStyle = "rgba(220,221,229,0.7)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 98) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 77) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Animate particles
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        if (p.orbit) {
          const a = p.baseAngle + (time / (290 + i * 17));
          p.x = p.center.x + Math.cos(a) * p.orbit;
          p.y = p.center.y + Math.sin(a) * p.orbit * 0.7;
        } else {
          p.x += p.vx * 0.69 + Math.sin(time / 230 + i) * 0.04;
          p.y += p.vy * 0.69 + Math.cos(time / 250 + i) * 0.04;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
      }

      // Connections: gold/platinum/copper, only close ones strong
      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            ctx.save();
            ctx.globalAlpha = 0.09 + 0.18 * (1 - dist / 115);
            if (dist < 40) {
              ctx.strokeStyle = "rgba(249,214,90,0.88)"; // gold
              ctx.lineWidth = 2;
              ctx.shadowColor = "rgba(249,214,90,0.18)";
              ctx.shadowBlur = 8;
              ctx.setLineDash([]);
            } else if (dist < 80) {
              ctx.strokeStyle = "rgba(220,221,229,0.62)"; // platinum
              ctx.lineWidth = 1.15;
              ctx.shadowBlur = 0;
              ctx.setLineDash([2, 7]);
            } else {
              ctx.strokeStyle = "rgba(180,105,46,0.28)"; // copper
              ctx.lineWidth = 1.05;
              ctx.setLineDash([2, 12]);
              ctx.shadowBlur = 0;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }
        }
      }

      // Particles: dots, rings, diamonds (all sharp, with soft glows)
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        // Subtle soft glow under some particles (just for luxury)
        if (i % 7 === 0) {
          ctx.save();
          ctx.globalAlpha = 0.14;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0
            ? "rgba(249,214,90,0.18)"
            : "rgba(220,221,229,0.11)";
          ctx.shadowColor = "rgba(253,231,95,0.17)";
          ctx.shadowBlur = 17;
          ctx.fill();
          ctx.restore();
        }

        // Main particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 0;
        if (p.diamond) {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.PI / 4);
          ctx.beginPath();
          ctx.moveTo(0, -p.r);
          ctx.lineTo(p.r, 0);
          ctx.lineTo(0, p.r);
          ctx.lineTo(-p.r, 0);
          ctx.closePath();
          ctx.strokeStyle = "#f9d65a";
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.rotate(-Math.PI / 4);
          ctx.translate(-p.x, -p.y);
        } else if (p.ring) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r + 1.4, 0, Math.PI * 2);
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = p.color;
          ctx.shadowColor = "rgba(249,214,90,0.11)";
          ctx.shadowBlur = 3;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = "rgba(253,231,95,0.13)";
          ctx.shadowBlur = 2;
          ctx.fill();
        }
        ctx.restore();
      }

      // Grain overlay (adds that tactile luxury)
      ctx.globalAlpha = 0.10;
      for (let y = 0; y < height; y += 128) {
        for (let x = 0; x < width; x += 128) {
          ctx.drawImage(noiseCanvas, x, y);
        }
      }
      ctx.globalAlpha = 1.0;

      time += 1.04;
      requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      for (let i = 0; i < particleCount; i++) {
        particles[i].center = {
          x: width / 2 + Math.random() * 100 - 50,
          y: height / 2 + Math.random() * 60 - 30,
        };
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ background: "#151415" }}
    />
  );
}
