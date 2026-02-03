import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, List, Info, Calendar, Zap } from "lucide-react";
import { Moment, Charm, Agreement } from "../data/schema";
import { ConstellationCanvas } from "./constellation/ConstellationCanvas";
import { ConstellationListView } from "./constellation/ConstellationListView";
import { StarDetailSheet } from "./constellation/StarDetailSheet";
import { generateConstellationLayout, Star } from "./constellation/layoutEngine";
import { format, startOfMonth, endOfMonth, subMonths, addMonths, isSameMonth } from "date-fns";
import { MotionTokens, ConstellationColors } from "./constellation/designTokens";

interface ConstellationMapViewProps {
  onBack: () => void;
  moments: Moment[];
  charms: Charm[];
  agreements: Agreement[];
  userId: string;
  isPaired: boolean;
  sharingEnabled: boolean;
}

type ViewMode = "my" | "partner" | "both";
type DisplayMode = "galaxy" | "list";

export const ConstellationMapView: React.FC<ConstellationMapViewProps> = ({
  onBack,
  moments,
  charms,
  agreements,
  userId,
  isPaired,
  sharingEnabled,
}) => {
  // State
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>("my");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("galaxy");
  const [showThreads, setShowThreads] = useState(true);
  const [selectedStar, setSelectedStar] = useState<Star | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<string>>(
    new Set(["spark", "signal", "repair", "charm", "agreement", "debrief"])
  );
  const [showLegend, setShowLegend] = useState(false);

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Filter moments by selected month
  const monthMoments = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth).getTime();
    const monthEnd = endOfMonth(selectedMonth).getTime();

    return moments.filter((m) => {
      const timestamp = m.createdAt;
      return timestamp >= monthStart && timestamp <= monthEnd;
    });
  }, [moments, selectedMonth]);

  const monthCharms = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth).getTime();
    const monthEnd = endOfMonth(selectedMonth).getTime();

    return charms.filter((c) => {
      return c.createdAt >= monthStart && c.createdAt <= monthEnd;
    });
  }, [charms, selectedMonth]);

  const monthAgreements = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth).getTime();
    const monthEnd = endOfMonth(selectedMonth).getTime();

    return agreements.filter((a) => {
      return a.createdAt >= monthStart && a.createdAt <= monthEnd;
    });
  }, [agreements, selectedMonth]);

  // Generate constellation layout
  const myStars = useMemo(() => {
    return generateConstellationLayout({
      moments: monthMoments,
      charms: monthCharms,
      agreements: monthAgreements,
      userId,
      month: format(selectedMonth, "yyyy-MM"),
      viewMode: "my",
      activeFilters,
    });
  }, [monthMoments, monthCharms, monthAgreements, userId, selectedMonth, activeFilters]);

  // Partner stars (empty for now, ready for pairing)
  const partnerStars = useMemo(() => {
    if (!isPaired) return [];
    return [];
  }, [isPaired, selectedMonth, activeFilters]);

  const goToPreviousMonth = () => {
    setSelectedMonth((prev) => subMonths(prev, 1));
  };

  const goToNextMonth = () => {
    setSelectedMonth((prev) => addMonths(prev, 1));
  };

  const isCurrentMonth = isSameMonth(selectedMonth, new Date());

  const toggleFilter = (filterType: string) => {
    setActiveFilters((prev) => {
      const newFilters = new Set(prev);
      if (newFilters.has(filterType)) {
        newFilters.delete(filterType);
      } else {
        newFilters.add(filterType);
      }
      return newFilters;
    });
  };

  const handleStarSelect = (star: Star) => {
    setSelectedStar(star);
  };

  const stats = useMemo(() => {
    return {
      sparks: myStars.filter((s) => s.type === "spark").length,
      signals: myStars.filter((s) => s.type === "signal").length,
      repairs: myStars.filter((s) => s.type === "repair").length,
      charms: myStars.filter((s) => s.type === "charm").length,
      agreements: myStars.filter((s) => s.type === "agreement").length,
      debriefs: myStars.filter((s) => s.type === "debrief").length,
      total: myStars.length,
    };
  }, [myStars]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-stone-950 z-50 flex flex-col"
    >
      {/* Top Bar */}
      <header className="relative z-20 px-5 pt-5 pb-3 bg-gradient-to-b from-stone-950 via-stone-950/95 to-transparent backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400 transition-colors"
          >
            <X size={24} />
          </button>

          <div className="text-center">
            <h1 className="text-lg font-serif text-stone-100 tracking-tight">Constellation Map</h1>
            <p className="text-[10px] text-stone-500 uppercase tracking-widest">
              {stats.total} moment{stats.total !== 1 ? "s" : ""} connected
            </p>
          </div>

          <button
            onClick={() => setShowLegend(!showLegend)}
            className="p-2 -mr-2 rounded-full hover:bg-white/10 text-stone-400 transition-colors"
          >
            <Info size={20} />
          </button>
        </div>

        {/* Month Selector */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <button
            onClick={goToPreviousMonth}
            className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2 px-4 py-2 bg-stone-900 border border-white/10 rounded-full">
            <Calendar size={14} className="text-stone-500" />
            <span className="text-sm font-medium text-stone-200 min-w-[100px] text-center">
              {format(selectedMonth, "MMMM yyyy")}
            </span>
          </div>

          <button
            onClick={goToNextMonth}
            disabled={isCurrentMonth}
            className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-stone-900 border border-white/10 rounded-full p-1">
            <button
              onClick={() => setViewMode("my")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                viewMode === "my"
                  ? "bg-indigo-500 text-white"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              My
            </button>
            {isPaired && (
              <>
                <button
                  onClick={() => setViewMode("partner")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    viewMode === "partner"
                      ? "bg-indigo-500 text-white"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  Partner
                </button>
                <button
                  onClick={() => setViewMode("both")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    viewMode === "both"
                      ? "bg-indigo-500 text-white"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  Both
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowThreads(!showThreads)}
              className={`p-2 rounded-full transition-colors ${showThreads ? "text-indigo-400 bg-indigo-500/10" : "text-stone-600 hover:text-stone-400"}`}
              title={showThreads ? "Hide Threads" : "Show Threads"}
            >
              <Zap size={18} />
            </button>
            <button
              onClick={() => setDisplayMode(displayMode === "galaxy" ? "list" : "galaxy")}
              className="p-2 rounded-full hover:bg-white/10 text-stone-400 transition-colors"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 relative overflow-hidden">
        {displayMode === "galaxy" ? (
          <ConstellationCanvas
            myStars={myStars}
            partnerStars={partnerStars}
            viewMode={viewMode}
            showThreads={showThreads}
            onStarSelect={handleStarSelect}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : (
          <ConstellationListView
            stars={myStars}
            onStarSelect={handleStarSelect}
            selectedStar={selectedStar}
          />
        )}
      </div>

      {/* Filter Chips */}
      <div className="relative z-20 px-5 pb-5 pt-3 bg-gradient-to-t from-stone-950 via-stone-950/95 to-transparent backdrop-blur-sm border-t border-white/5">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["spark", "signal", "repair", "charm", "agreement", "debrief"].map((filterType) => (
            <button
              key={filterType}
              onClick={() => toggleFilter(filterType)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeFilters.has(filterType)
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "bg-stone-900 text-stone-500 border border-white/10"
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Star Detail Sheet */}
      <AnimatePresence>
        {selectedStar && (
          <StarDetailSheet
            star={selectedStar}
            onClose={() => setSelectedStar(null)}
            moments={monthMoments}
            charms={monthCharms}
            agreements={monthAgreements}
          />
        )}
      </AnimatePresence>

      {/* Legend Overlay */}
      <AnimatePresence>
        {showLegend && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowLegend(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-stone-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-serif text-stone-100 mb-4">Legend</h2>
              <div className="space-y-3 mb-6">
                <LegendItem color={ConstellationColors.auric.className} glow={ConstellationColors.auric.glowClass} label="Auric" description="Daily Sparks" />
                <LegendItem color={ConstellationColors.tide.className} glow={ConstellationColors.tide.glowClass} label="Tide" description="Signals & Boundaries" />
                <LegendItem color={ConstellationColors.pearl.className} glow={ConstellationColors.pearl.glowClass} label="Pearl" description="Conflict Resolution" />
                <LegendItem color={ConstellationColors.lumen.className} glow={ConstellationColors.lumen.glowClass} label="Lumen" description="Charms & Agreements" />
              </div>
              <button
                onClick={() => setShowLegend(false)}
                className="w-full px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium text-stone-200 transition-colors"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const LegendItem: React.FC<{ color: string; glow: string; label: string; description: string; }> = ({ color, glow, label, description }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-4 h-4 flex-shrink-0">
        <div className="absolute inset-0 rounded-full bg-white opacity-90" style={{ width: 4, height: 4 }} />
        <div className={`absolute inset-0 rounded-full ${color} ${glow}`} style={{ width: 16, height: 16, transform: "translate(-37.5%, -37.5%)" }} />
      </div>
      <div>
        <div className="text-sm font-medium text-stone-200">{label}</div>
        <div className="text-xs text-stone-500">{description}</div>
      </div>
    </div>
  );
};
