import React, { useEffect, useRef } from 'react';
/**
 * Dimensional background.
 * A field of points distributed in 3D space that drift toward the camera with
 * true perspective projection, producing a deep, parallax "flying through space"
 * effect. Nearby points are linked with faint lines to form a living network.
 * Tinted with the neon green / blue palette and subtly reactive to the cursor.
 */
type Point = {
  x: number;
  y: number;
  z: number;
};
const NUM_POINTS = 140;
const DEPTH = 1600; // how far the field extends into the screen
const SPEED = 1.6; // how fast points travel toward the viewer
const LINK_DIST = 130; // max screen distance to draw a connecting line
export const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const focal = 400; // focal length for perspective
    // Cursor-driven parallax (eased)
    const mouse = {
      x: 0,
      y: 0
    };
    const cam = {
      x: 0,
      y: 0
    };
    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    const points: Point[] = Array.from(
      {
        length: NUM_POINTS
      },
      () => ({
        x: rand(-width, width),
        y: rand(-height, height),
        z: rand(1, DEPTH)
      })
    );
    type Projected = {
      sx: number;
      sy: number;
      scale: number;
      z: number;
    };
    const project = (p: Point): Projected => {
      const scale = focal / (focal + p.z);
      return {
        sx: width / 2 + (p.x - cam.x) * scale,
        sy: height / 2 + (p.y - cam.y) * scale,
        scale,
        z: p.z
      };
    };
    let raf = 0;
    const draw = () => {
      // Ease camera toward cursor offset for gentle parallax
      cam.x += (mouse.x - cam.x) * 0.04;
      cam.y += (mouse.y - cam.y) * 0.04;
      // Trailing fade for a sense of motion/depth
      ctx.fillStyle = 'rgba(10, 10, 10, 0.35)';
      ctx.fillRect(0, 0, width, height);
      const projected: Projected[] = [];
      for (const p of points) {
        if (!prefersReducedMotion) {
          p.z -= SPEED;
          if (p.z < 1) {
            // recycle to the far plane
            p.x = rand(-width, width);
            p.y = rand(-height, height);
            p.z = DEPTH;
          }
        }
        const pr = project(p);
        projected.push(pr);
        // Points closer to the camera are larger and brighter
        const depthRatio = 1 - pr.z / DEPTH;
        const radius = Math.max(0.4, pr.scale * 2.4);
        const alpha = 0.15 + depthRatio * 0.65;
        // blend green -> blue with depth
        const g = Math.round(255 * depthRatio);
        const b = Math.round(159 + (255 - 159) * (1 - depthRatio));
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, ${g}, ${b}, ${alpha})`;
        ctx.arc(pr.sx, pr.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      // Connect nearby projected points into a depth network
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const closeness = 1 - dist / LINK_DIST;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 191, 255, ${closeness * 0.18})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouse = (e: MouseEvent) => {
      // map cursor to a small camera offset
      mouse.x = (e.clientX - width / 2) * 0.25;
      mouse.y = (e.clientY - height / 2) * 0.25;
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouse);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 opacity-40 pointer-events-none" />);


};