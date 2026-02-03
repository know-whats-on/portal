import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export const Step1Banner: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Floating particles around portal
  const particles = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    startX: 50 + (Math.random() - 0.5) * 35,
    startY: 45 + (Math.random() - 0.5) * 35,
    endX: 50 + (Math.random() - 0.5) * 40,
    endY: 45 + (Math.random() - 0.5) * 40,
    size: 0.3 + Math.random() * 0.7,
    duration: 3 + Math.random() * 3,
    delay: Math.random() * 4,
    color: Math.random() > 0.5 ? "rgba(251, 146, 60, 0.9)" : "rgba(196, 181, 253, 0.9)", // orange or purple
  }));

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Deep space gradient background - warm orange to purple */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(251, 146, 60, 0.12) 0%, rgba(168, 85, 247, 0.10) 40%, rgba(12, 10, 9, 1) 75%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Portal glow layers - warm and inviting */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.25) 0%, rgba(236, 72, 153, 0.20) 20%, rgba(168, 85, 247, 0.15) 35%, transparent 50%)",
          filter: "blur(80px)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: mounted ? [0.8, 1, 0.8] : 0,
          scale: mounted ? [0.95, 1.05, 0.95] : 0.8,
        }}
        transition={{
          opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      {/* SLOW MOVING SKY - passage of time */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.3) 0.5px, transparent 0.5px)",
              backgroundSize: "50px 50px",
              opacity: 0.15,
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
              opacity: 0.1,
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

      {/* SVG for portal and particles */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          {/* Smooth glow filter with extended region */}
          <filter id="portalGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Particle glow */}
          <filter id="particleGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Bright Orange to Purple gradient for ring */}
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(251, 146, 60)" />
            <stop offset="50%" stopColor="rgb(236, 72, 153)" />
            <stop offset="100%" stopColor="rgb(168, 85, 247)" />
          </linearGradient>

          {/* Inner glow gradient - warm center */}
          <radialGradient id="innerGlow">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
            <stop offset="30%" stopColor="rgba(251, 146, 60, 0.25)" />
            <stop offset="60%" stopColor="rgba(236, 72, 153, 0.15)" />
            <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
          </radialGradient>
        </defs>

        {/* Inner glow fill */}
        <motion.circle
          cx="50"
          cy="45"
          r="14"
          fill="url(#innerGlow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: mounted ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        {/* Bright single portal ring */}
        <motion.circle
          cx="50"
          cy="45"
          r="16"
          fill="none"
          stroke="url(#ringGradient)"
          strokeWidth="1.2"
          filter="url(#portalGlow)"
          style={{ vectorEffect: "non-scaling-stroke" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: [1, 0.9, 1],
                  scale: [1, 1.02, 1],
                }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.8, delay: 0.3 }
              : {
                  duration: 3.5,
                  delay: 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />

        {/* Bright accent overlay on ring */}
        <motion.circle
          cx="50"
          cy="45"
          r="16"
          fill="none"
          stroke="rgba(255, 255, 255, 0.7)"
          strokeWidth="0.4"
          filter="url(#portalGlow)"
          style={{ vectorEffect: "non-scaling-stroke" }}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: mounted ? 0.9 : 0,
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.5 
          }}
        />

        {/* Floating particles around portal */}
        {!prefersReducedMotion && particles.map((particle) => (
          <motion.circle
            key={`particle-${particle.id}`}
            r={particle.size}
            fill={particle.color}
            filter="url(#particleGlow)"
            initial={{ 
              cx: particle.startX, 
              cy: particle.startY, 
              opacity: 0 
            }}
            animate={{
              cx: [particle.startX, particle.endX, particle.startX],
              cy: [particle.startY, particle.endY, particle.startY],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Gentle energy wisps radiating outward */}
        {!prefersReducedMotion && [30, 90, 150, 210, 270, 330].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const startR = 16;
          const endR = 24;
          return (
            <motion.line
              key={`wisp-${i}`}
              x1={50 + Math.cos(rad) * startR}
              y1={45 + Math.sin(rad) * startR}
              x2={50 + Math.cos(rad) * endR}
              y2={45 + Math.sin(rad) * endR}
              stroke={i % 2 === 0 ? "rgba(251, 146, 60, 0.6)" : "rgba(196, 181, 253, 0.6)"}
              strokeWidth="0.3"
              strokeLinecap="round"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{
                opacity: [0, 0.7, 0],
                pathLength: [0, 1, 1],
              }}
              transition={{
                duration: 2.5,
                delay: 1 + i * 0.15,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeOut",
              }}
            />
          );
        })}

        {/* Orbiting sparkles */}
        {!prefersReducedMotion && [0, 120, 240].map((startAngle, i) => (
          <motion.circle
            key={`orbit-${i}`}
            r="0.7"
            fill={i % 2 === 0 ? "rgba(251, 146, 60, 1)" : "rgba(196, 181, 253, 1)"}
            filter="url(#particleGlow)"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0.8, 1, 0],
            }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="rotate"
              from={`${startAngle} 50 45`}
              to={`${startAngle + 360} 50 45`}
              dur="6s"
              repeatCount="indefinite"
            />
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin={`${i * 0.5}s`}
              path={`M ${50 + Math.cos((startAngle * Math.PI) / 180) * 20} ${45 + Math.sin((startAngle * Math.PI) / 180) * 20} 
                      A 20 20 0 1 1 ${50 + Math.cos(((startAngle + 180) * Math.PI) / 180) * 20} ${45 + Math.sin(((startAngle + 180) * Math.PI) / 180) * 20}
                      A 20 20 0 1 1 ${50 + Math.cos((startAngle * Math.PI) / 180) * 20} ${45 + Math.sin((startAngle * Math.PI) / 180) * 20}`}
            />
          </motion.circle>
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
