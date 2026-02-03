import React from "react";
import { motion } from "motion/react";
import { Star } from "./layoutEngine";
import { format } from "date-fns";
import { Lock, Unlock } from "lucide-react";

interface ConstellationListViewProps {
  stars: Star[];
  onStarSelect: (star: Star) => void;
  selectedStar: Star | null;
}

export const ConstellationListView: React.FC<ConstellationListViewProps> = ({
  stars,
  onStarSelect,
  selectedStar,
}) => {
  // Sort stars by timestamp (most recent first)
  const sortedStars = [...stars].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="h-full overflow-y-auto px-5 pt-4 pb-8">
      {sortedStars.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-stone-400 text-sm mb-2">No moments this month</p>
          <p className="text-stone-600 text-xs">Start a spark to light up your constellation</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedStars.map((star, index) => (
            <motion.button
              key={star.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => onStarSelect(star)}
              className={`w-full p-4 rounded-xl border transition-all text-left ${
                selectedStar?.id === star.id
                  ? "bg-stone-800 border-white/20"
                  : "bg-stone-900/50 border-white/5 hover:bg-stone-800/70 hover:border-white/10"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Star indicator */}
                <div className="flex-shrink-0 pt-1">
                  <div
                    className={`rounded-full ${star.color} ${star.glow}`}
                    style={{
                      width: Math.max(star.size * 1.5, 8),
                      height: Math.max(star.size * 1.5, 8),
                    }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-stone-100">{star.label}</h3>
                    
                    {/* Visibility badge */}
                    <div
                      className={`px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold border flex items-center gap-1 ${
                        star.visibility === "shared"
                          ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300"
                          : "bg-stone-800 border-white/10 text-stone-500"
                      }`}
                    >
                      {star.visibility === "shared" ? <Unlock size={7} /> : <Lock size={7} />}
                      {star.visibility}
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-3 text-xs text-stone-400">
                    <span>
                      {star.timestamp && !isNaN(star.timestamp) 
                        ? format(new Date(star.timestamp), "MMM d, yyyy • h:mm a")
                        : "Unknown Date"}
                    </span>
                    {star.category && (
                      <>
                        <span className="text-stone-700">•</span>
                        <span className="text-stone-500">{star.category}</span>
                      </>
                    )}
                  </div>

                  {/* Acknowledgment indicator */}
                  {star.acknowledgment !== "none" && (
                    <div className="mt-2">
                      <AcknowledgmentBadge level={star.acknowledgment} />
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
};

// Acknowledgment badge
const AcknowledgmentBadge: React.FC<{ level: "low" | "medium" | "high" }> = ({ level }) => {
  const config = {
    low: { label: "Sent", color: "text-stone-500", bg: "bg-stone-800/50" },
    medium: { label: "Received", color: "text-amber-400", bg: "bg-amber-500/10" },
    high: { label: "Acknowledged", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  };

  const { label, color, bg } = config[level];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${color} ${bg} border border-white/5`}
    >
      {label}
    </span>
  );
};
