"use client";

import { useEffect, useState } from "react";

function rainEmission(elapsed, start, target, duration) {
  // Uma primeira leva entra junta; as demais peças entram durante toda a chuva.
  const firstWave = (target - start) * 0.08;
  const remaining = target - start - firstWave;
  return start + firstWave + remaining * (elapsed / duration);
}

export default function Celebration() {
  const [Confetti, setConfetti] = useState(null);
  const [viewport, setViewport] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadConfetti() {
      try {
        const { default: Confetti } = await import("react-confetti");
        if (!cancelled) setConfetti(() => Confetti);
      } catch {
        // A página continua utilizável se a animação não carregar.
      }
    }

    if (document.readyState === "complete") {
      loadConfetti();
    } else {
      window.addEventListener("load", loadConfetti, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", loadConfetti);
    };
  }, []);

  useEffect(() => {
    if (!Confetti || finished) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function measureViewport() {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        reducedMotion: reducedMotion.matches,
      });
    }

    measureViewport();
    window.addEventListener("resize", measureViewport);
    return () => window.removeEventListener("resize", measureViewport);
  }, [Confetti, finished]);

  if (!Confetti || !viewport || finished) return null;

  const { width, height, reducedMotion } = viewport;
  const particleCount = Math.min(
    1000,
    Math.max(450, Math.round((width * height) / 1400)),
  );

  return (
    <Confetti
      width={width}
      height={height}
      aria-hidden="true"
      style={{ position: "fixed", pointerEvents: "none" }}
      confettiSource={{ x: 0, y: -16, w: width, h: 0 }}
      colors={[
        "#5eead4",
        "#60a5fa",
        "#fde047",
        "#fb7185",
        "#c4b5fd",
        "#ffffff",
      ]}
      initialVelocityY={{ min: 1, max: 4 }}
      initialVelocityX={reducedMotion ? 0.5 : 3}
      gravity={0.25}
      numberOfPieces={reducedMotion ? 80 : particleCount}
      recycle={false}
      tweenFunction={rainEmission}
      tweenDuration={3000}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
