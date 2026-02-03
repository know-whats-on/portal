import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export const Step3Banner: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setMounted(true);
  }, []);

  // CENTER: Andromeda constellation - authentic pattern
  // Based on the actual star positions in Andromeda
  const constellation = [
    { x: 50, y: 18, key: true, name: "Alpheratz" },     // 0 - brightest, head
    { x: 42, y: 28, key: false },                        // 1 - left upper
    { x: 35, y: 38, key: false },                        // 2 - left arm extension
    { x: 45, y: 35, key: true, name: "Mirach" },        // 3 - bright star, body
    { x: 55, y: 30, key: false },                        // 4 - right upper
    { x: 62, y: 38, key: false },                        // 5 - right arm
    { x: 68, y: 45, key: false },                        // 6 - right arm end
    { x: 45, y: 50, key: false },                        // 7 - lower body
    { x: 48, y: 65, key: true, name: "Almach" },        // 8 - bright star, leg
    { x: 40, y: 78, key: false },                        // 9 - left leg
    { x: 54, y: 76, key: false },                        // 10 - right leg
  ];

  // Authentic Andromeda connections - the actual constellation shape
  const connections = [
    [0, 1],   // head to left upper
    [1, 2],   // left arm extension
    [1, 3],   // connect to body
    [0, 4],   // head to right upper
    [4, 5],   // right arm
    [5, 6],   // right arm extension
    [4, 3],   // connect to body center
    [3, 7],   // body to lower
    [7, 8],   // lower to bright leg star
    [8, 9],   // left leg
    [8, 10],  // right leg
  ];

  // FREQUENT comets
  const comets = [
    { delay: 2.5, duration: 3.8, startX: 10, startY: 8, endX: 38, endY: 25 },
    { delay: 5.5, duration: 4.2, startX: 90, startY: 12, endX: 62, endY: 30 },
    { delay: 8.5, duration: 3.6, startX: 18, startY: 62, endX: 42, endY: 78 },
    { delay: 11.5, duration: 4, startX: 82, startY: 68, endX: 55, endY: 84 },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Deep space gradient background - IDENTICAL TO STEP 1 */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.12) 30%, rgba(12, 10, 9, 1) 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Nebula haze layers - IDENTICAL TO STEP 1 */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(129, 140, 248, 0.12) 0%, transparent 40%)",
          filter: "blur(40px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: mounted ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      />

      {/* SLOW MOVING SKY - passage of time */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.3) 0.5px, transparent 0.5px)",
              backgroundSize: "50px 50px",
              opacity: 0.2,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.25) 0.4px, transparent 0.4px)",
              backgroundSize: "80px 80px",
              opacity: 0.15,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "-100% -100%"],
            }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </>
      )}

      {/* SVG for constellation */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          {/* Clean spherical glow */}
          <filter id="starGlow3">
            <feGaussianBlur stdDeviation="1.8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Enhanced glow for key stars */}
          <filter id="keyStarGlow3">
            <feGaussianBlur stdDeviation="2.5" result="bigBlur" />
            <feMerge>
              <feMergeNode in="bigBlur" />
              <feMergeNode in="bigBlur" />
              <feMergeNode in="bigBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Line glow */}
          <filter id="lineGlow3">
            <feGaussianBlur stdDeviation="0.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Comet trail gradient */}
          <linearGradient id="cometGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="50%" stopColor="rgba(196, 181, 253, 0.5)" />
            <stop offset="100%" stopColor="rgba(196, 181, 253, 1)" />
          </linearGradient>
        </defs>

        {/* Andromeda constellation - centered */}
        <g>
          {/* Connection lines - AUTHENTIC ANDROMEDA PATTERN */}
          {connections.map(([startIdx, endIdx], i) => (
            <motion.line
              key={`line-${i}`}
              x1={constellation[startIdx].x}
              y1={constellation[startIdx].y}
              x2={constellation[endIdx].x}
              y2={constellation[endIdx].y}
              stroke="rgba(129, 140, 248, 0.4)"
              strokeWidth="0.18"
              filter="url(#lineGlow3)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? { pathLength: 1, opacity: 0.4 }
                  : {
                      pathLength: 1,
                      opacity: [0.4, 0.55, 0.4],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.7, delay: 0.3 + i * 0.1 }
                  : {
                      pathLength: { duration: 0.7, delay: 0.3 + i * 0.1 },
                      opacity: {
                        duration: 2.8 + i * 0.2,
                        delay: 1 + i * 0.15,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      },
                    }
              }
            />
          ))}

          {/* Stars with TWINKLING */}
          {constellation.map((point, i) => (
            <g key={`star-${i}`}>
              <motion.circle
                cx={point.x}
                cy={point.y}
                r={point.key ? "0.9" : "0.6"}
                fill="rgba(199, 210, 254, 1)"
                filter={point.key ? "url(#keyStarGlow3)" : "url(#starGlow3)"}
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { scale: 1, opacity: 1 }
                    : {
                        scale: [1, 1.35, 1],
                        opacity: [1, 0.55, 1],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4, delay: 0.5 + i * 0.08 }
                    : {
                        scale: {
                          duration: 1.8 + i * 0.25,
                          delay: 0.5 + i * 0.08,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        opacity: {
                          duration: 1.8 + i * 0.25,
                          delay: 0.5 + i * 0.08,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
              />
            </g>
          ))}
        </g>

        {/* FREQUENT COMETS - 4 comets with 4.5s repeat delay */}
        {!prefersReducedMotion && comets.map((comet, idx) => (
          <g key={`comet-${idx}`}>
            {/* Comet trail */}
            <motion.line
              x1={comet.startX}
              y1={comet.startY}
              x2={comet.startX}
              y2={comet.startY}
              stroke="url(#cometGradient3)"
              strokeWidth="0.35"
              strokeLinecap="round"
              initial={{ x1: comet.startX, y1: comet.startY, x2: comet.startX, y2: comet.startY, opacity: 0 }}
              animate={{
                x1: comet.endX,
                y1: comet.endY,
                x2: comet.startX,
                y2: comet.startY,
                opacity: [0, 0.85, 0.85, 0],
              }}
              transition={{
                duration: comet.duration,
                delay: comet.delay,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: "easeInOut",
              }}
            />
            {/* Comet head */}
            <motion.circle
              r="0.45"
              fill="rgba(255, 255, 255, 1)"
              filter="url(#starGlow3)"
              initial={{ cx: comet.startX, cy: comet.startY, opacity: 0 }}
              animate={{
                cx: comet.endX,
                cy: comet.endY,
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: comet.duration,
                delay: comet.delay,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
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
