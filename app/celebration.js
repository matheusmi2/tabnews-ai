'use client';

import { useEffect, useRef, useState } from 'react';
import Confetti from 'react-confetti';

export default function Celebration() {
  const canvasRef = useRef(null);
  const [viewport, setViewport] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function measureViewport() {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        reducedMotion: reducedMotion.matches,
      });
    }

    measureViewport();
    window.addEventListener('resize', measureViewport);
    return () => window.removeEventListener('resize', measureViewport);
  }, [finished]);

  if (!viewport || finished) return null;

  const { width, height, reducedMotion } = viewport;
  const particleCount = Math.min(1000, Math.max(450, Math.round(width * height / 1400)));

  return (
    <Confetti
      ref={canvasRef}
      width={width}
      height={height}
      aria-hidden="true"
      style={{ position: 'fixed' }}
      confettiSource={{ x: 0, y: 0, w: width, h: height * 0.85 }}
      colors={['#5eead4', '#60a5fa', '#fde047', '#fb7185', '#c4b5fd', '#ffffff']}
      initialVelocityY={{ min: 1, max: 4 }}
      initialVelocityX={reducedMotion ? 0.5 : 3}
      gravity={0.25}
      numberOfPieces={reducedMotion ? 80 : particleCount}
      recycle={false}
      tweenDuration={reducedMotion ? 180 : 600}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
