import React, { useEffect, useRef, useState } from "react";

interface SwarmProps {
  shapes?: string[];
  className?: string;
  vfxEnabled?: boolean;
}

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  hue: string;
}

export const Swarm: React.FC<SwarmProps> = ({
  shapes = ["INTERACTUP", "SPEAK FREE", "6,000+", "45+ CAMPUSES"],
  className = "",
  vfxEnabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = 1280;
    const pointer = { x: -9999, y: -9999 };
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, rect.width * dpr);
      canvas.height = Math.max(240, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const dots: Dot[] = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: 0,
      vy: 0,
      tx: canvas.clientWidth / 2,
      ty: canvas.clientHeight / 2,
      hue: i % 5 === 0 ? "#CEFC38" : i % 3 === 0 ? "#60A5FA" : "#2248FC",
    }));

    const sampleText = (label: string) => {
      const w = Math.max(320, canvas.clientWidth);
      const h = Math.max(240, canvas.clientHeight);
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;
      const fontSize = Math.min(w * 0.145, 72);
      octx.fillStyle = "#fff";
      octx.font = `800 ${fontSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(label, w / 2, h / 2);
      const img = octx.getImageData(0, 0, w, h).data;
      const pts: Array<[number, number]> = [];
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          if (img[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
        }
      }
      if (!pts.length) return;
      dots.forEach((d, idx) => {
        const [px, py] = pts[idx % pts.length];
        d.tx = px + (Math.random() - 0.5) * 2;
        d.ty = py + (Math.random() - 0.5) * 2;
      });
    };

    sampleText(shapes[activeIndex] || "INTERACTUP");

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = "#080C1C";
      ctx.fillRect(0, 0, w, h);

      for (const d of dots) {
        if (vfxEnabled) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 76 && dist > 0.1) {
            const force = (76 - dist) / 76;
            d.vx += (dx / dist) * force * 4.2;
            d.vy += (dy / dist) * force * 4.2;
          }
          d.vx = (d.vx + (d.tx - d.x) * 0.085) * 0.78;
          d.vy = (d.vy + (d.ty - d.y) * 0.085) * 0.78;
          d.x += d.vx;
          d.y += d.vy;
        } else {
          d.x = d.tx;
          d.y = d.ty;
        }
        ctx.fillStyle = d.hue;
        ctx.fillRect(d.x, d.y, 2.6, 2.6);
      }
      if (vfxEnabled) rafId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [activeIndex, shapes, vfxEnabled]);

  return (
    <div className={`relative rounded-[26px] overflow-hidden bg-[#080C1C] border border-white/10 shadow-xl ${className}`}>
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[11px] text-slate-200">
          Swarm · Move cursor to brush particles
        </span>
        <span className="px-3 py-1 rounded-full bg-[#CEFC38] text-[#0B1023] font-mono text-[11px] font-semibold">
          1,280 dots
        </span>
      </div>
      <canvas ref={canvasRef} className="w-full h-[340px] sm:h-[380px] block cursor-crosshair" />
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap gap-2">
        {shapes.map((s, idx) => (
          <button
            key={s}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors ${
              idx === activeIndex
                ? "bg-[#CEFC38] text-[#0B1023] font-semibold"
                : "bg-white/10 text-slate-200 hover:bg-white/20"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};
