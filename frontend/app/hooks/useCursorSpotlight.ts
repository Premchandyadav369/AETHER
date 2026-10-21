'use client';

import { useState, useEffect, useRef } from 'react';

export const SPOTLIGHT_R = 260;

export function useCursorSpotlight() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [maskDataUrl, setMaskDataUrl] = useState<string>('');
  const [isPointerInside, setIsPointerInside] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);

  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    // Detect touch device
    if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
      setIsTouchDevice(true);
    }

    // Set initial center coordinates
    const initialX = typeof window !== 'undefined' ? window.innerWidth / 2 : 600;
    const initialY = typeof window !== 'undefined' ? window.innerHeight / 2 : 400;
    mouse.current = { x: initialX, y: initialY };
    smooth.current = { x: initialX, y: initialY };

    const updateCanvasSize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const handlePointerMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!isPointerInside) setIsPointerInside(true);
    };

    const handlePointerLeave = () => {
      setIsPointerInside(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    // Eased interpolation loop (smooth += (mouse - smooth) * 0.1)
    const animate = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;

      setCursorPos({
        x: smooth.current.x,
        y: smooth.current.y
      });

      // Update Canvas Radial Mask
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width || window.innerWidth;
          const h = canvas.height || window.innerHeight;
          ctx.clearRect(0, 0, w, h);

          const cx = smooth.current.x;
          const cy = smooth.current.y;

          if (cx > -SPOTLIGHT_R && cy > -SPOTLIGHT_R && cx < w + SPOTLIGHT_R && cy < h + SPOTLIGHT_R) {
            const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, SPOTLIGHT_R);
            gradient.addColorStop(0, 'rgba(255,255,255,1)');
            gradient.addColorStop(0.4, 'rgba(255,255,255,1)');
            gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)');
            gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)');
            gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)');
            gradient.addColorStop(1, 'rgba(255,255,255,0)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(cx, cy, SPOTLIGHT_R, 0, Math.PI * 2);
            ctx.fill();
          }

          setMaskDataUrl(canvas.toDataURL());
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPointerInside]);

  return {
    canvasRef,
    cursorPos,
    maskDataUrl,
    isPointerInside,
    isTouchDevice,
    spotlightRadius: SPOTLIGHT_R
  };
}
