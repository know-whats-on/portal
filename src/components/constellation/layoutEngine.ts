import { Moment, Charm, Agreement, SparkPayload, SignalPayload, RepairPayload } from "../../data/schema";
import {
  ConstellationColors,
  getColorForType,
  getStarSize,
  getGlowOpacity,
} from "./designTokens";

export interface Star {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // 2-10
  color: string;
  glow: string;
  type: "spark" | "signal" | "repair" | "charm" | "agreement" | "debrief";
  timestamp: number;
  label: string;
  category?: string;
  visibility: "private" | "shared";
  acknowledgment: "none" | "low" | "medium" | "high";
  data: Moment | Charm | Agreement; // Store original data for detail view
}

interface LayoutParams {
  moments: Moment[];
  charms: Charm[];
  agreements: Agreement[];
  userId: string;
  month: string; // Format: "YYYY-MM"
  viewMode: "my" | "partner" | "both";
  activeFilters: Set<string>;
}

// Seeded random number generator (deterministic)
function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  
  const x = Math.sin(hash++) * 10000;
  return x - Math.floor(x);
}

// Generate deterministic position based on seed
function generatePosition(seed: string, index: number, category: string): { x: number; y: number } {
  const baseSeed = `${seed}-${index}`;
  const xRandom = seededRandom(`${baseSeed}-x`);
  const yRandom = seededRandom(`${baseSeed}-y`);

  const categoryOffsets: Record<string, { xBase: number; yBase: number; spread: number }> = {
    "Soft Start": { xBase: 20, yBase: 25, spread: 25 },
    "Appreciation": { xBase: 25, yBase: 70, spread: 25 },
    "Translation": { xBase: 50, yBase: 20, spread: 20 },
    "Culture Compass": { xBase: 75, yBase: 30, spread: 25 },
    "Tiny Traditions": { xBase: 70, yBase: 65, spread: 25 },
    "Two-Min Debrief": { xBase: 45, yBase: 75, spread: 20 },
    "Signals": { xBase: 50, yBase: 50, spread: 30 },
    "Repair": { xBase: 50, yBase: 45, spread: 20 },
    "debrief": { xBase: 40, yBase: 80, spread: 20 },
    "Context": { xBase: 30, yBase: 50, spread: 25 },
    "Lightness": { xBase: 15, yBase: 60, spread: 25 },
    "charm": { xBase: 80, yBase: 50, spread: 15 },
    "agreement": { xBase: 50, yBase: 55, spread: 15 },
  };

  const offset = categoryOffsets[category] || { xBase: 50, yBase: 50, spread: 30 };
  const x = Math.max(10, Math.min(90, offset.xBase + (xRandom - 0.5) * offset.spread));
  const y = Math.max(10, Math.min(90, offset.yBase + (yRandom - 0.5) * offset.spread));

  return { x, y };
}

function getMomentWeight(moment: Moment): number {
  const { type, payload } = moment;

  if (type === "repair") {
    const repairPayload = payload as RepairPayload;
    return getStarSize("repair", repairPayload?.sealed);
  }

  if (type === "signal") return getStarSize("signal");
  if (type === "spark") return getStarSize("spark");
  if (type === "debrief") return getStarSize("spark") * 1.2;

  return getStarSize("spark");
}

function getAcknowledgment(moment: Moment): "none" | "low" | "medium" | "high" {
  const { type, payload } = moment;

  if (type === "spark") {
    const sparkPayload = payload as SparkPayload;
    if (sparkPayload?.partnerAck === "replied") return "high";
    if (sparkPayload?.partnerAck === "received") return "medium";
    return "low";
  }

  if (type === "signal") {
    const signalPayload = payload as SignalPayload;
    if (signalPayload?.partnerAck === "can_do") return "high";
    if (signalPayload?.partnerAck === "received") return "medium";
    return "low";
  }

  if (type === "repair") {
    const repairPayload = payload as RepairPayload;
    if (repairPayload?.sealed) return "high";
    if (repairPayload?.consent === "accepted") return "medium";
    return "low";
  }

  if (type === "debrief") return "medium";

  return "none";
}

function getColorMapping(type: string, category?: string): { color: string; glow: string } {
  const colorKey = getColorForType(type, category);
  const colorToken = ConstellationColors[colorKey] || ConstellationColors.slate;

  return {
    color: colorToken.className,
    glow: colorToken.glowClass,
  };
}

export function generateConstellationLayout(params: LayoutParams): Star[] {
  const { moments, charms, agreements, userId, month, viewMode, activeFilters } = params;
  const stars: Star[] = [];

  moments.forEach((moment, index) => {
    if (moment.visibility === "private" && viewMode === "partner") return;
    if (!activeFilters.has(moment.type)) return;

    const seed = `${userId}-${month}-${moment.momentId}`;
    const category = getCategoryFromMoment(moment);
    const position = generatePosition(seed, index, category || moment.type);
    const size = getMomentWeight(moment);
    const acknowledgment = getAcknowledgment(moment);
    const { color, glow } = getColorMapping(moment.type, category);

    stars.push({
      id: moment.momentId,
      x: position.x,
      y: position.y,
      size,
      color,
      glow,
      type: moment.type as any,
      timestamp: moment.createdAt,
      label: `${moment.type.charAt(0).toUpperCase() + moment.type.slice(1)}`,
      category,
      visibility: moment.visibility || "shared",
      acknowledgment,
      data: moment,
    });
  });

  charms.forEach((charm, index) => {
    if (charm.visibility === "private" && viewMode === "partner") return;
    if (!activeFilters.has("charm")) return;

    const seed = `${userId}-${month}-${charm.charmId}`;
    const position = generatePosition(seed, moments.length + index, "charm");
    const { color, glow } = getColorMapping("charm");
    const size = getStarSize("charm");

    stars.push({
      id: charm.charmId,
      x: position.x,
      y: position.y,
      size,
      color,
      glow,
      type: "charm",
      timestamp: charm.createdAt,
      label: "Charm",
      visibility: charm.visibility,
      acknowledgment: "medium",
      data: charm,
    });
  });

  agreements.forEach((agreement, index) => {
    if (agreement.visibility === "private" && viewMode === "partner") return;
    if (!activeFilters.has("agreement")) return;

    const seed = `${userId}-${month}-${agreement.agreementId}`;
    const position = generatePosition(seed, moments.length + charms.length + index, "agreement");
    const { color, glow } = getColorMapping("agreement", agreement.category);
    const size = getStarSize("agreement");

    stars.push({
      id: agreement.agreementId,
      x: position.x,
      y: position.y,
      size,
      color,
      glow,
      type: "agreement",
      timestamp: agreement.createdAt,
      label: "Agreement",
      category: agreement.category,
      visibility: agreement.visibility,
      acknowledgment: "high",
      data: agreement,
    });
  });

  return stars.sort((a, b) => a.timestamp - b.timestamp);
}

function getCategoryFromMoment(moment: Moment): string | undefined {
  if (moment.type === 'spark' && (moment.payload as SparkPayload)?.promptId) {
      // Try to find category from metadata if possible, but schema doesn't have metadata anymore
      // It's in the promptId ref, but we don't have prompt data here. 
      // For now we'll just return undefined and let getColorMapping handle default.
  }
  return undefined;
}
