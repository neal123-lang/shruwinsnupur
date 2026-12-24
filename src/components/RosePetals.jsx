
"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function RosePetals() {
  useEffect(() => {
    const colors = [
      "#C5A15C",
      "#E8D5A3",
      "#64172D",
      "#A83250",
      "#E8A5AD",
      "#FFF0D5",
    ];

    // Burst from the left
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 45,
      gravity: 0.9,
      origin: { x: 0, y: 0.6 },
      colors,
      ticks: 220,
      scalar: 1,
      disableForReducedMotion: true,
    });

    // Burst from the right
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 45,
      gravity: 0.9,
      origin: { x: 1, y: 0.6 },
      colors,
      ticks: 220,
      scalar: 1,
      disableForReducedMotion: true,
    });

  }, []);

  return null;
}
