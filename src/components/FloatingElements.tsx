"use client";

import { motion } from "framer-motion";

/** Decorative floating elements for the hero section — cherry blossoms, butterflies, etc. */
export default function FloatingElements() {
  const elements = [
    { emoji: "🌸", x: "10%", y: "20%", delay: 0, duration: 6 },
    { emoji: "🦋", x: "80%", y: "15%", delay: 1, duration: 7 },
    { emoji: "🌿", x: "70%", y: "70%", delay: 2, duration: 8 },
    { emoji: "💮", x: "20%", y: "75%", delay: 0.5, duration: 6.5 },
    { emoji: "🍃", x: "90%", y: "45%", delay: 1.5, duration: 7.5 },
    { emoji: "🪷", x: "5%", y: "50%", delay: 3, duration: 9 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {elements.map((el, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl sm:text-3xl opacity-30"
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -16, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {el.emoji}
        </motion.span>
      ))}
    </div>
  );
}
