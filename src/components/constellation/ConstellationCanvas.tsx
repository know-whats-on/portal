import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star } from "./layoutEngine";
import {
  BackgroundLayers,
  ThreadStyle,
  MotionTokens,
  getGlowOpacity,
} from "./designTokens";

interface ConstellationCanvasProps {
  myStars: Star[];
  partnerStars: Star[];
  viewMode: "my" | "partner" | "both";
  showThreads: boolean;
  onStarSelect: (star: Star) => void;
  prefersReducedMotion: boolean;
}

export const ConstellationCanvas: React.FC<ConstellationCanvasProps> = ({
  myStars,
  partnerStars,
  viewMode,
  showThreads,
  onStarSelect,
  prefersReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredStar, setHoveredStar] = useState<Star | null>(null);

  // Determine which stars to show based on view mode
  const displayStars = 
    viewMode === "my" 
      ? myStars 
      : viewMode === "partner" 
      ? partnerStars 
      : [...myStars, ...partnerStars];

  // Generate connection threads (chronological)
  const threads = React.useMemo(() => {
    if (!showThreads) return [];

    const sortedStars = [...displayStars].sort((a, b) => a.timestamp - b.timestamp);
    const connections = [];

    for (let i = 0; i < sortedStars.length - 1; i++) {
      // Connect to next star (chronological thread)
      connections.push({
        from: sortedStars[i],
        to: sortedStars[i + 1],
      });
    }

    return connections;
  }, [displayStars, showThreads]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center, ${BackgroundLayers.deepSpaceGradient.to} 0%, ${BackgroundLayers.deepSpaceGradient.via} 50%, ${BackgroundLayers.deepSpaceGradient.from} 100%)`,
      }}
    >
      {/* Nebula haze layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 40%, ${BackgroundLayers.nebulaHaze.color} 0%, transparent 50%), radial-gradient(circle at 70% 60%, ${BackgroundLayers.nebulaHaze.color} 0%, transparent 50%)`,
          filter: `blur(${BackgroundLayers.nebulaHaze.blur}px)`,
          opacity: 0.4,
        }}
      />

      {/* Dust particles (sparse) */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: MotionTokens.parallaxDrift.speed,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.3) 0.5px, transparent 0.5px)",
            backgroundSize: "80px 80px",
          }}
        />
      )}

      {/* Vignette frame */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, ${BackgroundLayers.vignette.color} 100%)`,
          opacity: BackgroundLayers.vignette.opacity,
        }}
      />

      {/* SVG for connection threads */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {threads.map((thread, index) => (
          <motion.line
            key={`${thread.from.id}-${thread.to.id}`}
            x1={`${thread.from.x}%`}
            y1={`${thread.from.y}%`}
            x2={`${thread.to.x}%`}
            y2={`${thread.to.y}%`}
            stroke={ThreadStyle.color}
            strokeWidth={ThreadStyle.strokeWidth}
            opacity={ThreadStyle.opacity}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: ThreadStyle.opacity }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: MotionTokens.defaultEasing,
            }}
          />
        ))}

        {/* Shimmer effect on threads (if not reduced motion) */}
        {!prefersReducedMotion && threads.length > 0 && threads.length < 20 && (
          <motion.circle
            r="2"
            fill="rgba(148, 163, 184, 0.6)"
            filter="blur(1px)"
            animate={{
              cx: threads.map((t) => [`${t.from.x}%`, `${t.to.x}%`]).flat(),
              cy: threads.map((t) => [`${t.from.y}%`, `${t.to.y}%`]).flat(),
            }}
            transition={{
              duration: Math.max(threads.length * 3, 15),
              repeat: Infinity,
              ease: "linear",
              repeatDelay: (MotionTokens.shimmerFrequency.min + MotionTokens.shimmerFrequency.max) / 2000,
            }}
          />
        )}
      </svg>

      {/* Star nodes */}
      {displayStars.map((star, index) => (
        <StarNode
          key={star.id}
          star={star}
          index={index}
          onSelect={onStarSelect}
          onHover={setHoveredStar}
          isHovered={hoveredStar?.id === star.id}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredStar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute pointer-events-none z-10"
            style={{
              left: `${hoveredStar.x}%`,
              top: `${hoveredStar.y}%`,
              transform: "translate(-50%, -120%)",
            }}
          >
            <div className="bg-stone-900/95 border border-white/20 rounded-lg px-3 py-2 backdrop-blur-md">
              <div className="text-xs font-medium text-stone-100">{hoveredStar.label}</div>
              <div className="text-[10px] text-stone-400">
                {hoveredStar.timestamp && !isNaN(hoveredStar.timestamp)
                  ? new Date(hoveredStar.timestamp).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  : "Unknown Date"}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Constellation Labels (if both view) */}
      {viewMode === "both" && (
        <>
          <div className="absolute top-8 left-8 text-stone-500 text-sm font-medium">Me</div>
          <div className="absolute top-8 right-8 text-stone-500 text-sm font-medium">Partner</div>
        </>
      )}
    </div>
  );
};

// Individual star node component
const StarNode: React.FC<{
  star: Star;
  index: number;
  onSelect: (star: Star) => void;
  onHover: (star: Star | null) => void;
  isHovered: boolean;
  prefersReducedMotion: boolean;
}> = ({ star, index, onSelect, onHover, isHovered, prefersReducedMotion }) => {
  // Calculate glow opacity based on acknowledgment level using design tokens
  const glowOpacity = getGlowOpacity(star.acknowledgment);

  return (
    <motion.div
      className="absolute cursor-pointer group"
      style={{
        left: `${star.x}%`,
        top: `${star.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: prefersReducedMotion
          ? glowOpacity
          : [glowOpacity * 0.85, glowOpacity, glowOpacity * 0.85],
      }}
      transition={{
        scale: {
          duration: prefersReducedMotion ? 0 : MotionTokens.sceneEnter / 1000,
          delay: prefersReducedMotion ? 0 : index * 0.05,
          ease: MotionTokens.defaultEasing,
        },
        opacity: {
          duration: prefersReducedMotion ? 0 : 3,
          delay: prefersReducedMotion ? 0 : index * 0.1,
          repeat: prefersReducedMotion ? 0 : Infinity,
          repeatType: "reverse",
        },
      }}
      whileHover={{ scale: 1.25 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => onSelect(star)}
      onMouseEnter={() => onHover(star)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Star core (white-biased) */}
      <div
        className="absolute inset-0 rounded-full bg-white"
        style={{
          width: star.size,
          height: star.size,
          opacity: 0.9,
          filter: "blur(0.5px)",
        }}
      />
      {/* Star halo (colored glow) */}
      <div
        className={`absolute inset-0 rounded-full ${star.color} ${star.glow} transition-all`}
        style={{
          width: star.size * 2,
          height: star.size * 2,
          transform: "translate(-25%, -25%)",
          opacity: glowOpacity,
          filter: isHovered ? "brightness(1.4)" : "brightness(1)",
        }}
      />

      {/* Glint effect for high acknowledgment (if not reduced motion) */}
      {!prefersReducedMotion && star.acknowledgment === "high" && (
        <motion.div
          className="absolute inset-0 rounded-full bg-white"
          style={{
            width: star.size * 1.5,
            height: star.size * 1.5,
            transform: "translate(-16.6%, -16.6%)",
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: (MotionTokens.glintFrequency.min + MotionTokens.glintFrequency.max) / 2000,
          }}
        />
      )}
    </motion.div>
  );
};
