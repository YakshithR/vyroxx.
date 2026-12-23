
'use client';

import { useEffect, useRef } from 'react';

type Props = {
  onComplete: () => void;
};

type Star = {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

export default function CinematicIntro({ onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const callbackRef = useRef(onComplete);

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const duration = reducedMotion ? 1200 : 16000;

    let width = 0;
    let height = 0;
    let frame = 0;
    let start = 0;
    let finished = false;

    const stars: Star[] = Array.from({ length: 650 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.5 + 0.25,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.3 + 0.08,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const background = () => {
      const gradient = ctx.createLinearGradient(
        0,
        0,
        width,
        height
      );

      gradient.addColorStop(0, '#010208');
      gradient.addColorStop(0.5, '#080e19');
      gradient.addColorStop(1, '#020407');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStars = (time: number, intensity = 1) => {
      stars.forEach((star) => {
        const twinkle =
          0.75 + Math.sin(time * 0.001 * star.speed * 10) * 0.25;

        ctx.beginPath();
        ctx.arc(
          star.x * width,
          star.y * height,
          star.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(235,242,255,${
          star.alpha * twinkle * intensity
        })`;

        ctx.fill();
      });
    };

    const drawGalaxy = (time: number, progress: number) => {
      background();

      const cx = width * 0.5;
      const cy = height * 0.48;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24 + progress * 0.4);

      const glow = ctx.createRadialGradient(
        0,
        0,
        0,
        0,
        0,
        width * 0.55
      );

      glow.addColorStop(0, 'rgba(150,170,200,0.2)');
      glow.addColorStop(0.3, 'rgba(85,110,155,0.12)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = glow;
      ctx.fillRect(
        -width,
        -height,
        width * 2,
        height * 2
      );

      for (let arm = 0; arm < 3; arm++) {
        ctx.beginPath();

        for (let i = 0; i < 500; i++) {
          const t = i / 500;
          const radius = t * width * 0.48;
          const angle =
            t * 8 + arm * ((Math.PI * 2) / 3) + time * 0.000025;

          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.35;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = 'rgba(170,190,220,0.09)';
        ctx.lineWidth = 12;
        ctx.stroke();
      }

      ctx.restore();

      drawStars(time, 1);
    };

    const drawEarth = (progress: number) => {
      background();
      drawStars(performance.now(), 0.65);

      const cx = width * 0.5;
      const cy = height * 0.56;

      const size = Math.min(width, height) * (
        0.24 + ease(progress) * 1.25
      );

      const radius = size / 2;

      ctx.save();
      ctx.translate(cx, cy);

      const planet = ctx.createRadialGradient(
        -radius * 0.35,
        -radius * 0.4,
        radius * 0.03,
        0,
        0,
        radius * 1.1
      );

      planet.addColorStop(0, '#a9c5ce');
      planet.addColorStop(0.25, '#577f91');
      planet.addColorStop(0.58, '#244656');
      planet.addColorStop(0.88, '#07131e');
      planet.addColorStop(1, '#010309');

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = planet;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.clip();

      for (let i = 0; i < 20; i++) {
        const x = Math.sin(i * 2.8) * radius * 0.65;
        const y = Math.cos(i * 1.9) * radius * 0.55;

        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          radius * 0.13,
          radius * 0.055,
          i,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = 'rgba(130,157,120,0.28)';
        ctx.fill();
      }

      const shadow = ctx.createLinearGradient(
        -radius,
        -radius,
        radius,
        radius
      );

      shadow.addColorStop(0, 'rgba(0,0,0,0)');
      shadow.addColorStop(0.45, 'rgba(0,0,0,0.1)');
      shadow.addColorStop(1, 'rgba(0,0,0,0.9)');

      ctx.fillStyle = shadow;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, radius + 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148,205,230,0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.restore();
    };

    const drawCity = (progress: number, time: number) => {
      background();

      const sky = ctx.createLinearGradient(
        0,
        0,
        0,
        height
      );

      sky.addColorStop(0, '#07111d');
      sky.addColorStop(0.55, '#182b3a');
      sky.addColorStop(1, '#05080c');

      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Distant city glow
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.72,
        0,
        width * 0.5,
        height * 0.72,
        width * 0.6
      );

      glow.addColorStop(0, 'rgba(178,145,103,0.23)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Skyline
      const buildings = 35;

      for (let i = 0; i < buildings; i++) {
        const x = (i / buildings) * width;
        const buildingWidth = width / buildings + 3;
        const buildingHeight =
          height * (0.12 + ((i * 17) % 25) / 100);

        const y = height - buildingHeight;

        ctx.fillStyle = i % 3 === 0 ? '#111c25' : '#0a141c';

        ctx.fillRect(
          x,
          y,
          buildingWidth,
          buildingHeight
        );

        for (
          let wy = y + 12;
          wy < height - 10;
          wy += 15
        ) {
          for (
            let wx = x + 5;
            wx < x + buildingWidth - 4;
            wx += 10
          ) {
            const lit = (i * 7 + Math.floor(wy)) % 4 !== 0;

            if (lit) {
              ctx.fillStyle = 'rgba(224,192,135,0.55)';
              ctx.fillRect(wx, wy, 3, 4);
            }
          }
        }
      }

      // Main destination building
      const buildingWidth = width * (
        0.18 + ease(progress) * 0.5
      );

      const buildingHeight = height * (
        0.35 + ease(progress) * 0.65
      );

      const bx = (width - buildingWidth) / 2;
      const by = height - buildingHeight;

      ctx.fillStyle = '#101b24';
      ctx.fillRect(
        bx,
        by,
        buildingWidth,
        buildingHeight
      );

      ctx.fillStyle = 'rgba(165,190,197,0.2)';

      const columns = 8;
      const rows = 12;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const wx =
            bx + (col / columns) * buildingWidth + 6;

          const wy =
            by + (row / rows) * buildingHeight + 8;

          ctx.fillRect(
            wx,
            wy,
            buildingWidth / columns - 12,
            buildingHeight / rows - 12
          );
        }
      }

      ctx.fillStyle = 'rgba(210,178,125,0.12)';
      ctx.fillRect(
        width * 0.48,
        by,
        buildingWidth * 0.04,
        buildingHeight
      );

      // Camera zoom motion
      ctx.fillStyle = `rgba(0,0,0,${0.08 + progress * 0.2})`;
      ctx.fillRect(0, 0, width, height);
    };

    const drawOffice = (progress: number) => {
      background();

      const scale = 0.7 + ease(progress) * 0.45;

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(scale, scale);
      ctx.translate(-width / 2, -height / 2);

      // Room
      ctx.fillStyle = '#101416';
      ctx.fillRect(0, 0, width, height);

      // Large office window
      const wx = width * 0.12;
      const wy = height * 0.08;
      const ww = width * 0.76;
      const wh = height * 0.56;

      const windowGradient = ctx.createLinearGradient(
        wx,
        wy,
        wx + ww,
        wy + wh
      );

      windowGradient.addColorStop(0, '#152d3b');
      windowGradient.addColorStop(0.5, '#263b45');
      windowGradient.addColorStop(1, '#080e17');

      ctx.fillStyle = windowGradient;
      ctx.fillRect(wx, wy, ww, wh);

      // City outside window
      for (let i = 0; i < 25; i++) {
        const x = wx + (i / 25) * ww;
        const bh = wh * (0.1 + ((i * 13) % 30) / 100);

        ctx.fillStyle = '#101c26';
        ctx.fillRect(
          x,
          wy + wh - bh,
          ww / 25 + 2,
          bh
        );
      }

      // Window frame
      ctx.strokeStyle = '#344047';
      ctx.lineWidth = 12;

      ctx.strokeRect(wx, wy, ww, wh);

      ctx.beginPath();
      ctx.moveTo(width / 2, wy);
      ctx.lineTo(width / 2, wy + wh);
      ctx.stroke();

      // Desk
      ctx.fillStyle = '#24211d';
      ctx.fillRect(
        width * 0.1,
        height * 0.75,
        width * 0.8,
        height * 0.07
      );

      // Monitor
      const mx = width * 0.57;
      const my = height * 0.46;
      const mw = width * 0.25;
      const mh = height * 0.24;

      ctx.fillStyle = '#080a0a';
      ctx.fillRect(mx, my, mw, mh);

      ctx.fillStyle = '#182522';
      ctx.fillRect(
        mx + 5,
        my + 5,
        mw - 10,
        mh - 10
      );

      ctx.fillStyle = '#aab7ad';
      ctx.font = `500 ${Math.max(14, width * 0.025)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillText(
        'VYROXX',
        mx + mw / 2,
        my + mh / 2
      );

      ctx.fillStyle = '#55534a';
      ctx.fillRect(
        mx + mw * 0.42,
        my + mh,
        mw * 0.16,
        height * 0.05
      );

      // Person silhouette
      ctx.fillStyle = '#090c0d';

      ctx.beginPath();
      ctx.arc(
        width * 0.38,
        height * 0.48,
        height * 0.065,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(
        width * 0.38,
        height * 0.69,
        width * 0.1,
        height * 0.17,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Juice glass
      ctx.strokeStyle = 'rgba(220,225,216,0.7)';
      ctx.lineWidth = 2;

      ctx.strokeRect(
        width * 0.27,
        height * 0.68,
        width * 0.035,
        height * 0.065
      );

      ctx.fillStyle = 'rgba(197,145,72,0.8)';
      ctx.fillRect(
        width * 0.274,
        height * 0.71,
        width * 0.027,
        height * 0.04
      );

      ctx.restore();
    };

    const render = (time: number) => {
      if (!start) start = time;

      const elapsed = time - start;
      const progress = clamp(elapsed / duration);

      if (reducedMotion) {
        drawOffice(1);
      } else if (progress < 0.25) {
        drawGalaxy(time, progress / 0.25);
      } else if (progress < 0.48) {
        drawEarth((progress - 0.25) / 0.23);
      } else if (progress < 0.72) {
        drawCity((progress - 0.48) / 0.24, time);
      } else if (progress < 0.94) {
        drawOffice((progress - 0.72) / 0.22);
      } else {
        drawOffice(1);

        const fade = ease((progress - 0.94) / 0.06);

        ctx.fillStyle = `rgba(0,0,0,${fade})`;
        ctx.fillRect(0, 0, width, height);
      }

      if (progress >= 1 && !finished) {
        finished = true;
        cancelAnimationFrame(frame);
        callbackRef.current();
        return;
      }

      frame = requestAnimationFrame(render);
    };

    resize();

    window.addEventListener('resize', resize);

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="cinematic-intro">
      <canvas
        ref={canvasRef}
        className="cinematic-intro-canvas"
      />
    </div>
  );
}
