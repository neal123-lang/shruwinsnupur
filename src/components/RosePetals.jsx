
"use client";

import { useState } from "react";

const ROSE_COUNT = 36;

const randomBetween = (min, max) =>
  Math.random() * (max - min) + min;

const createRose = (index) => {
  const fromLeft = index % 2 === 0;

  return {
    id: index,
    side: fromLeft ? "left" : "right",
    top: randomBetween(15, 85),
    size: randomBetween(12, 22),
    duration: randomBetween(2.5, 4.5),
    delay: randomBetween(0, 0.8),
    travel: randomBetween(250, 650),
    fall: randomBetween(-180, 220),
    rotate: randomBetween(-180, 180),
    opacity: randomBetween(0.8, 1),
    flower: Math.random() > 0.5 ? "🌹" : "🌸",
  };
};

export default function RosePetals() {
  // Generate roses once when the component mounts
  const [roses] = useState(() =>
    Array.from({ length: ROSE_COUNT }, (_, i) => createRose(i))
  );

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
        {roses.map((rose) => (
          <div
            key={rose.id}
            className="rose-confetti absolute flex items-center justify-center"
            style={{
              left:
                rose.side === "left"
                  ? "-45px"
                  : "calc(100% + 45px)",
              top: `${rose.top}%`,
              fontSize: `${rose.size}px`,
              opacity: rose.opacity,
              animationDuration: `${rose.duration}s`,
              animationDelay: `${rose.delay}s`,
              "--rose-travel": `${
                rose.side === "left"
                  ? rose.travel
                  : -rose.travel
              }px`,
              "--rose-fall": `${rose.fall}px`,
              "--rose-rotation": `${rose.rotate}deg`,
            }}
          >
            {rose.flower}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes roseConfetti {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0)
              rotate(var(--rose-rotation)) scale(0.3);
          }

          12% {
            opacity: 1;
          }

          45% {
            opacity: 1;
            transform: translate3d(
                calc(var(--rose-travel) * 0.65),
                calc(var(--rose-fall) * 0.4),
                0
              )
              rotate(calc(var(--rose-rotation) + 180deg))
              scale(1.15);
          }

          75% {
            opacity: 1;
            transform: translate3d(
                calc(var(--rose-travel) * 0.9),
                calc(var(--rose-fall) * 0.8),
                0
              )
              rotate(calc(var(--rose-rotation) + 360deg))
              scale(0.95);
          }

          100% {
            opacity: 0;
            transform: translate3d(
                var(--rose-travel),
                var(--rose-fall),
                0
              )
              rotate(calc(var(--rose-rotation) + 540deg))
              scale(0.65);
          }
        }

        .rose-confetti {
          animation-name: roseConfetti;
          animation-timing-function: cubic-bezier(0.15, 0.65, 0.35, 1);
          animation-fill-mode: both;
          will-change: transform, opacity;
          white-space: nowrap;
          filter: drop-shadow(
            0 3px 5px rgba(75, 16, 34, 0.2)
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .rose-confetti {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
