"use client";

import { motion } from "framer-motion";

const shapes = [
  { top: "20%", left: "15%", size: 40, color: "bg-blue-400" },
  { top: "60%", left: "70%", size: 60, color: "bg-pink-400" },
  { top: "40%", left: "80%", size: 30, color: "bg-yellow-300" },
];

export default function NotFoundFloatingBits() {
  return (
    <>
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${s.color}`}
          style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
          animate={{ y: [0, -20, 0], opacity: [0.8, 1, 0.8] }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}
