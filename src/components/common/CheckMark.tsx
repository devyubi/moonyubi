"use client";
import { motion } from "framer-motion";

export default function CheckMark() {
  const pathVariants = {
    hidden: { pathLength: 0 },
    visible: {
      pathLength: 1,
      transition: { duration: 0.6, ease: "easeInOut" as const },
    },
  };

  return (
    <svg
      width="60"
      height="60"
      viewBox="0 0 52 52"
      className="mx-auto mb-4 text-green-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
    >
      <motion.path
        d="M14 27 L22 35 L38 19"
        variants={pathVariants}
        initial="hidden"
        animate="visible"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
