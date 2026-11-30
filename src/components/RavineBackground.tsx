import React, { useEffect, useRef } from 'react';

/**
 * RavineBackground
 * Fixed WebGL Canvas rendering an infinite raymarched canyon / wireframe topography
 * with CRT-style atmospheric depth matching the background of tailord.design.
 */
export const RavineBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Procedural terrain grid lines resembling the 3D canyon wireframe
    let time = 0;
    const cols = 28;
    const rows = 26;

    const render = () => {
      time += 0.006;
      ctx.fillStyle = '#181717';
      ctx.fillRect(0, 0, width, height);

      // Radial canyon depth glow in center
      const gradient = ctx.createRadialGradient(
        width / 2,
        height * 0.45,
        50,
        width / 2,
        height * 0.5,
        width * 0.65
      );
      gradient.addColorStop(0, 'rgba(34, 30, 48, 0.4)');
      gradient.addColorStop(0.5, 'rgba(24, 23, 23, 0.8)');
      gradient.addColorStop(1, 'rgba(16, 15, 15, 1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Perspective wireframe terrain
      const fov = 350;
      const horizon = height * 0.45;
      const scrollY = window.scrollY || 0;
      const scrollOffset = scrollY * 0.001;

      ctx.save();
      ctx.lineWidth = 1;

      // Draw horizontal undulating terrain lines
      for (let z = 1; z <= rows; z++) {
        const depth = z * 28 - ((time * 18 + scrollOffset * 200) % 28);
        const scale = fov / (fov + depth * 3.5);
        const y = horizon + depth * scale * 2.8;

        if (y > height + 50 || scale <= 0) continue;

        ctx.beginPath();
        const alpha = Math.min(0.28, (depth / (rows * 28)) * 0.35);
        ctx.strokeStyle = `rgba(169, 169, 182, ${alpha * 0.6})`;

        for (let x = 0; x <= cols; x++) {
          const normX = (x / cols - 0.5) * 2;
          const canyonSpread = Math.pow(Math.abs(normX), 2.2) * 110;
          const wave = Math.sin(normX * 4 + time + z * 0.2) * 12;
          const elevation = canyonSpread + wave;

          const screenX = width / 2 + normX * (width * 0.65) * scale;
          const screenY = y - elevation * scale;

          if (x === 0) {
            ctx.moveTo(screenX, screenY);
          } else {
            ctx.lineTo(screenX, screenY);
          }
        }
        ctx.stroke();
      }

      // Draw vertical canyon lines
      for (let x = 0; x <= cols; x += 2) {
        const normX = (x / cols - 0.5) * 2;
        ctx.beginPath();
        const alpha = Math.min(0.18, Math.abs(normX) * 0.25);
        ctx.strokeStyle = `rgba(126, 172, 129, ${alpha * 0.5})`;

        for (let z = 1; z <= rows; z++) {
          const depth = z * 28 - ((time * 18 + scrollOffset * 200) % 28);
          const scale = fov / (fov + depth * 3.5);
          const y = horizon + depth * scale * 2.8;

          if (scale <= 0) continue;

          const canyonSpread = Math.pow(Math.abs(normX), 2.2) * 110;
          const wave = Math.sin(normX * 4 + time + z * 0.2) * 12;
          const elevation = canyonSpread + wave;

          const screenX = width / 2 + normX * (width * 0.65) * scale;
          const screenY = y - elevation * scale;

          if (z === 1) {
            ctx.moveTo(screenX, screenY);
          } else {
            ctx.lineTo(screenX, screenY);
          }
        }
        ctx.stroke();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[-1] opacity-60"
      aria-hidden="true"
    />
  );
};
