// Constellation Map Visual Design Tokens
// Based on PRD Section 6: Galaxy Look, Color, Motion Tokens

// ============================================
// COLOR SYSTEM (Category-based, not sentiment)
// ============================================

export const ConstellationColors = {
  // Category colors (glow + tint)
  auric: {
    // Soft Start / Appreciation (warm gold)
    core: "rgba(255, 235, 205, 1)",
    glow: "rgba(251, 191, 36, 0.6)",
    className: "bg-amber-200",
    glowClass: "shadow-[0_0_12px_rgba(251,191,36,0.6)]",
  },
  vesper: {
    // Culture Compass / Traditions (violet)
    core: "rgba(230, 220, 255, 1)",
    glow: "rgba(167, 139, 250, 0.6)",
    className: "bg-violet-200",
    glowClass: "shadow-[0_0_12px_rgba(167,139,250,0.6)]",
  },
  tide: {
    // Signals (teal)
    core: "rgba(204, 251, 241, 1)",
    glow: "rgba(20, 184, 166, 0.6)",
    className: "bg-teal-200",
    glowClass: "shadow-[0_0_12px_rgba(20,184,166,0.6)]",
  },
  pearl: {
    // Repair (cool white)
    core: "rgba(255, 255, 255, 1)",
    glow: "rgba(248, 250, 252, 0.7)",
    className: "bg-white",
    glowClass: "shadow-[0_0_14px_rgba(248,250,252,0.7)]",
  },
  lumen: {
    // Charms / Agreements (pale lavender)
    core: "rgba(243, 232, 255, 1)",
    glow: "rgba(196, 181, 253, 0.5)",
    className: "bg-purple-100",
    glowClass: "shadow-[0_0_12px_rgba(196,181,253,0.5)]",
  },
  slate: {
    // UI chrome, disabled states
    core: "rgba(148, 163, 184, 1)",
    glow: "rgba(100, 116, 139, 0.3)",
    className: "bg-slate-400",
    glowClass: "shadow-[0_0_8px_rgba(100,116,139,0.3)]",
  },
};

// Map moment types to color tokens
export const typeColorMap = {
  spark: "auric", // Most sparks are Soft Start / Appreciation
  signal: "tide",
  repair: "pearl",
  charm: "lumen",
  agreement: "lumen",
};

// Map categories to color tokens (for more precise mapping)
export const categoryColorMap: Record<string, keyof typeof ConstellationColors> = {
  "Soft Start": "auric",
  Appreciation: "auric",
  "Culture Compass": "vesper",
  "Tiny Traditions": "vesper",
  Signals: "tide",
  Repair: "pearl",
  Translation: "vesper",
  Context: "vesper",
  "Two-Min Debrief": "auric",
  Lightness: "auric",
};

// ============================================
// SIZE SCALE (Relative to base star size)
// ============================================

export const StarSizes = {
  base: 8, // Base size in pixels
  scales: {
    spark: 1.0, // 1x base
    signal: 1.2, // 1.2x base
    charm: 1.4, // 1.4x base
    agreement: 1.5, // 1.5x base
    repairNormal: 1.4, // 1.4x base
    repairSealed: 1.8, // 1.8x base (anchor)
  },
};

// ============================================
// GLOW SCALE (Acknowledgment states)
// ============================================

export const GlowIntensity = {
  sent: 0.3, // 30% halo
  received: 0.6, // 60% halo
  repliedSealed: 0.9, // 90% halo + brief glint
};

// ============================================
// MOTION TOKENS (Time + Easing)
// ============================================

export const MotionTokens = {
  // Durations (ms)
  microFade: 150,
  starSelect: 150,
  detailSheet: 250,
  sceneEnter: 350,
  monthTransition: 400,

  // Easing
  defaultEasing: "cubic-bezier(0.4, 0, 0.2, 1)", // ease-out

  // Ambient motion caps
  parallaxDrift: {
    enabled: true,
    speed: 60, // seconds for one cycle
    amplitude: 2, // px
  },
  glintFrequency: {
    min: 8000, // 8 seconds
    max: 12000, // 12 seconds
  },
  shimmerFrequency: {
    min: 10000, // 10 seconds
    max: 15000, // 15 seconds
  },
};

// ============================================
// THREAD STYLING
// ============================================

export const ThreadStyle = {
  strokeWidth: 0.5, // hairline
  opacity: 0.15, // 15% default
  opacityHover: 0.4, // 40% on interaction
  color: "rgba(148, 163, 184, 0.5)", // slate-based
};

// ============================================
// BACKGROUND LAYERS
// ============================================

export const BackgroundLayers = {
  deepSpaceGradient: {
    from: "rgba(12, 10, 9, 1)", // near-black
    via: "rgba(28, 25, 23, 1)", // charcoal
    to: "rgba(30, 27, 75, 0.15)", // faint indigo
  },
  nebulaHaze: {
    color: "rgba(99, 102, 241, 0.08)", // very subtle indigo
    blur: 80,
  },
  vignette: {
    opacity: 0.6,
    color: "rgba(0, 0, 0, 0.4)",
  },
};

// ============================================
// UI OVERLAYS (Contrast requirements)
// ============================================

export const UIOverlays = {
  card: {
    background: "rgba(28, 25, 23, 0.85)", // stone-900 with 85% opacity
    backdropBlur: "blur(16px)",
    border: "rgba(255, 255, 255, 0.1)",
  },
  text: {
    primary: "rgba(245, 245, 244, 1)", // stone-100
    secondary: "rgba(168, 162, 158, 1)", // stone-400
    tertiary: "rgba(87, 83, 78, 1)", // stone-600
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getColorForType(
  type: string,
  category?: string
): keyof typeof ConstellationColors {
  // Try category mapping first (more specific)
  if (category && categoryColorMap[category]) {
    return categoryColorMap[category];
  }

  // Fall back to type mapping
  return (typeColorMap[type as keyof typeof typeColorMap] ||
    "slate") as keyof typeof ConstellationColors;
}

export function getStarSize(
  type: string,
  isSealed: boolean = false,
  acknowledgment?: string
): number {
  const baseSize = StarSizes.base;

  if (type === "repair" && isSealed) {
    return baseSize * StarSizes.scales.repairSealed;
  }

  if (type === "repair") {
    return baseSize * StarSizes.scales.repairNormal;
  }

  const scale = StarSizes.scales[type as keyof typeof StarSizes.scales] || 1.0;
  return baseSize * scale;
}

export function getGlowOpacity(acknowledgment: string): number {
  if (acknowledgment === "high" || acknowledgment === "repliedSealed") {
    return GlowIntensity.repliedSealed;
  }
  if (acknowledgment === "medium" || acknowledgment === "received") {
    return GlowIntensity.received;
  }
  return GlowIntensity.sent;
}

export function getMotionDuration(type: "micro" | "select" | "sheet" | "scene" | "month"): number {
  switch (type) {
    case "micro":
      return MotionTokens.microFade;
    case "select":
      return MotionTokens.starSelect;
    case "sheet":
      return MotionTokens.detailSheet;
    case "scene":
      return MotionTokens.sceneEnter;
    case "month":
      return MotionTokens.monthTransition;
    default:
      return MotionTokens.microFade;
  }
}
