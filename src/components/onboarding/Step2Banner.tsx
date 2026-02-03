import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export const Step2Banner: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sealed portal ring dimensions
  const centerX = 50;
  const centerY = 50;
  const radius = 20;

  // Create elegant geometric lock pattern (hexagonal seal)
  const hexPoints = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return {
      x: centerX + radius * 0.6 * Math.cos(angle),
      y: centerY + radius * 0.6 * Math.sin(angle),
    };
  });

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Deep space gradient background with emerald tint */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(16, 185, 129, 0.08) 0%, rgba(6, 78, 59, 0.05) 30%, rgba(12, 10, 9, 1) 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />

      {/* Nebula haze layers */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(52, 211, 153, 0.06) 0%, transparent 40%)",
          filter: "blur(40px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: mounted ? 1 : 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      />

      {/* SVG for sealed portal ring and lock geometry */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Glow filter for seal */}
          <filter id="sealGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradient for seal ring */}
          <linearGradient id="sealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(167, 243, 208, 0.4)" />
            <stop offset="50%" stopColor="rgba(110, 231, 183, 0.6)" />
            <stop offset="100%" stopColor="rgba(167, 243, 208, 0.4)" />
          </linearGradient>
        </defs>

        {/* Outer seal ring */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r={radius}
          stroke="url(#sealGradient)"
          strokeWidth="0.4"
          fill="none"
          filter="url(#sealGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.3, delay: 0.2 }
              : { duration: 0.3, delay: 0.2, ease: "easeOut" }
          }
        />

        {/* Inner seal ring (subtle) */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r={radius * 0.85}
          stroke="rgba(167, 243, 208, 0.2)"
          strokeWidth="0.2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.3, delay: 0.3 }
              : { duration: 0.3, delay: 0.3, ease: "easeOut" }
          }
        />

        {/* Hexagonal lock pattern (elegant geometry) */}
        {hexPoints.map((point, i) => {
          const nextPoint = hexPoints[(i + 1) % hexPoints.length];
          return (
            <motion.line
              key={`hex-${i}`}
              x1={point.x}
              y1={point.y}
              x2={nextPoint.x}
              y2={nextPoint.y}
              stroke="rgba(167, 243, 208, 0.3)"
              strokeWidth="0.3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.3, delay: 0.4 + i * 0.03 }
                  : { duration: 0.3, delay: 0.4 + i * 0.03, ease: "easeOut" }
              }
            />
          );
        })}

        {/* Center lock dot */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r="1.2"
          fill="rgba(167, 243, 208, 0.6)"
          filter="url(#sealGlow)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.6 }}
        />

        {/* Radiating connection lines from center to hex vertices */}
        {hexPoints.map((point, i) => (
          <motion.line
            key={`ray-${i}`}
            x1={centerX}
            y1={centerY}
            x2={point.x}
            y2={point.y}
            stroke="rgba(167, 243, 208, 0.15)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.2, delay: 0.7 }
                : { duration: 0.2, delay: 0.7 + i * 0.02, ease: "easeOut" }
            }
          />
        ))}

        {/* Subtle rotating ambient effect (if motion enabled) */}
        {!prefersReducedMotion && (
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={radius * 1.2}
            stroke="rgba(167, 243, 208, 0.1)"
            strokeWidth="0.1"
            fill="none"
            strokeDasharray="2 4"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}
      </svg>

      {/* Bottom scrim for text legibility */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{
          background: "linear-gradient(to top, rgba(12, 10, 9, 0.9) 0%, transparent 100%)",
        }}
      />
    </div>
  );
};
