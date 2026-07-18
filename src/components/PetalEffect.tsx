'use client';

import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  horizontalSpeed: number;
  verticalSpeed: number;
  opacity: number;
}

export default function PetalEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const petals: Petal[] = [];
    const maxPetals = 25;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const createPetal = (isInitial = false): Petal => {
      const size = Math.random() * 6 + 4;
      return {
        x: Math.random() * canvas.width,
        y: isInitial ? Math.random() * canvas.height : -20,
        size,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        horizontalSpeed: Math.random() * 0.5 - 0.1,
        verticalSpeed: Math.random() * 0.8 + 0.5,
        opacity: Math.random() * 0.4 + 0.3,
      };
    };

    // Initialize petals
    for (let i = 0; i < maxPetals; i++) {
      petals.push(createPetal(true));
    }

    const drawPetal = (p: Petal) => {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.beginPath();
      
      // Draw organic petal shape (cherry blossom petal shape - soft curve)
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size, p.size / 3, 0, p.size);
      ctx.bezierCurveTo(p.size, p.size / 3, p.size / 2, -p.size / 2, 0, 0);
      
      // Soft luxury pink color
      ctx.fillStyle = `rgba(242, 222, 222, ${p.opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((p, index) => {
        // Move
        p.y += p.verticalSpeed;
        p.x += p.horizontalSpeed;
        p.rotation += p.rotationSpeed;

        // Reset if out of bounds or opacity fades
        if (p.y > canvas.height + 20 || p.x > canvas.width + 20 || p.x < -20) {
          petals[index] = createPetal();
        }

        drawPetal(p);
      });

      animationId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}
