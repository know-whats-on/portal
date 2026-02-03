import React from "react";
import { motion } from "motion/react";
import { X, Lock, Unlock, Heart, Shield, Sparkles, AlertCircle, MessageCircle } from "lucide-react";
import { Star } from "./layoutEngine";
import { Moment, Charm, Agreement, SparkPayload, SignalPayload, RepairPayload, DebriefPayload } from "../../data/schema";
import { format } from "date-fns";
import { UIOverlays, MotionTokens } from "./designTokens";

interface StarDetailSheetProps {
  star: Star;
  onClose: () => void;
  moments: Moment[];
  charms: Charm[];
  agreements: Agreement[];
}

export const StarDetailSheet: React.FC<StarDetailSheetProps> = ({
  star,
  onClose,
  moments,
  charms,
  agreements,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 bg-stone-950/80 backdrop-blur-sm flex items-end md:items-center md:justify-center p-0 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{
          duration: MotionTokens.detailSheet / 1000,
          ease: MotionTokens.defaultEasing,
        }}
        className="rounded-t-3xl md:rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
        style={{
          background: UIOverlays.card.background,
          backdropFilter: UIOverlays.card.backdropBlur,
          border: `1px solid ${UIOverlays.card.border}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-full ${star.color} ${star.glow} flex-shrink-0`}
              style={{ width: star.size * 2.5, height: star.size * 2.5 }}
            />
            <div>
              <h2 className="text-lg font-medium text-stone-100">{star.label}</h2>
              <p className="text-xs text-stone-500">
                {star.timestamp && !isNaN(star.timestamp)
                  ? format(new Date(star.timestamp), "MMMM d, yyyy • h:mm a")
                  : "Unknown Date"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-full hover:bg-white/10 text-stone-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Visibility */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border flex items-center gap-1.5 ${
              star.visibility === "shared"
                ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300"
                : "bg-stone-800 border-white/10 text-stone-500"
            }`}
          >
            {star.visibility === "shared" ? <Unlock size={10} /> : <Lock size={10} />}
            {star.visibility}
          </div>

          {star.category && (
            <div className="px-2.5 py-1 rounded-full text-[10px] bg-stone-800 border border-white/10 text-stone-400">
              {star.category}
            </div>
          )}
        </div>

        <div className="h-px bg-white/5 my-4" />

        {/* Type-specific content */}
        {star.type === "spark" && <SparkDetails data={star.data as Moment} />}
        {star.type === "signal" && <SignalDetails data={star.data as Moment} />}
        {star.type === "repair" && <RepairDetails data={star.data as Moment} />}
        {star.type === "debrief" && <DebriefDetails data={star.data as Moment} />}
        {star.type === "charm" && <CharmDetails data={star.data as Charm} />}
        {star.type === "agreement" && <AgreementDetails data={star.data as Agreement} />}

        {/* Actions section */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <p className="text-[10px] text-stone-600 uppercase tracking-wider mb-2">Actions</p>
          <div className="flex gap-2">
            <button className="flex-1 px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2">
              <Heart size={12} />
              Save as Charm
            </button>
            <button className="flex-1 px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2">
              <Shield size={12} />
              Create Agreement
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Spark details
const SparkDetails: React.FC<{ data: Moment }> = ({ data }) => {
  const payload = data.payload as SparkPayload;

  if (!payload || !payload.response) {
    return (
      <div className="p-4 bg-stone-900 rounded-xl text-stone-500 text-sm italic">
        Moment details are currently unavailable.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <DetailSection label="Prompt Response" icon={<Sparkles size={14} />}>
        <p className="text-sm text-stone-300 leading-relaxed">
          {payload.response.mode === "text" ? payload.response.value : "(Tap or voice response)"}
        </p>
      </DetailSection>

      {payload.intentTag && (
        <DetailSection label="Intent Tag">
          <span className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-300 rounded-full">
            {payload.intentTag}
          </span>
        </DetailSection>
      )}

      <DetailSection label="Acknowledgment Status">
        <AcknowledgmentStatus status={payload.partnerAck} />
      </DetailSection>

      {payload.partnerReply && (
        <DetailSection label="Partner Reply" icon={<MessageCircle size={14} />}>
          <p className="text-sm text-stone-400 italic">{payload.partnerReply}</p>
        </DetailSection>
      )}
    </div>
  );
};

// Debrief details
const DebriefDetails: React.FC<{ data: Moment }> = ({ data }) => {
  const payload = data.payload as DebriefPayload;

  return (
    <div className="space-y-3">
      <DetailSection label="Current Mood" icon={<Heart size={14} />}>
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
                payload.mood === 'Calm' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' :
                payload.mood === 'Busy' ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]' :
                payload.mood === 'Tired' ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]' :
                'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.5)]'
            }`} />
            <span className="text-sm text-stone-200">{payload.mood}</span>
        </div>
      </DetailSection>

      <DetailSection label="Spark Thought" icon={<MessageCircle size={14} />}>
        <p className="text-sm text-stone-300 leading-relaxed italic">"{payload.response}"</p>
      </DetailSection>

      <DetailSection label="Status">
        <AcknowledgmentStatus status="Shared" />
      </DetailSection>
    </div>
  );
};

// Signal details
const SignalDetails: React.FC<{ data: Moment }> = ({ data }) => {
  const payload = data.payload as SignalPayload;

  const levelConfig = {
    green: { label: "Green • Available", color: "text-emerald-400", bg: "bg-emerald-500/10" },
    yellow: { label: "Yellow • Need care", color: "text-amber-400", bg: "bg-amber-500/10" },
    red: { label: "Red • At capacity", color: "text-rose-400", bg: "bg-rose-500/10" },
  };

  const config = levelConfig[payload.level];

  return (
    <div className="space-y-3">
      <DetailSection label="Signal Level" icon={<AlertCircle size={14} />}>
        <div className={`px-3 py-2 rounded-lg ${config.bg} border border-white/5`}>
          <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
        </div>
      </DetailSection>

      {payload.meaningText && (
        <DetailSection label="What it means for me">
          <p className="text-sm text-stone-300 leading-relaxed">{payload.meaningText}</p>
        </DetailSection>
      )}

      {payload.helpsText && (
        <DetailSection label="What helps">
          <p className="text-sm text-stone-300 leading-relaxed">{payload.helpsText}</p>
        </DetailSection>
      )}

      <DetailSection label="Acknowledgment Status">
        <AcknowledgmentStatus
          status={
            payload.partnerAck === "can_do"
              ? "Acknowledged"
              : payload.partnerAck === "need_variant"
              ? "Needs clarification"
              : payload.partnerAck === "received"
              ? "Received"
              : "Sent"
          }
        />
      </DetailSection>
    </div>
  );
};

// Repair details
const RepairDetails: React.FC<{ data: Moment }> = ({ data }) => {
  const payload = data.payload as RepairPayload;

  return (
    <div className="space-y-3">
      <DetailSection label="Repair Style">
        <span className="text-xs px-2 py-1 bg-stone-800 text-stone-300 rounded-full">
          {payload.style === "silent"
            ? "Silent / Parallel"
            : payload.style === "talk_now"
            ? "Talk Now"
            : "Schedule Later"}
        </span>
      </DetailSection>

      {payload.prompts && (
        <>
          {payload.prompts.a1 && (
            <DetailSection label="My part">
              <p className="text-sm text-stone-300 leading-relaxed">{payload.prompts.a1}</p>
            </DetailSection>
          )}

          {payload.prompts.a2 && (
            <DetailSection label="What I needed">
              <p className="text-sm text-stone-300 leading-relaxed">{payload.prompts.a2}</p>
            </DetailSection>
          )}

          {payload.prompts.a3 && (
            <DetailSection label="Next time">
              <p className="text-sm text-stone-300 leading-relaxed">{payload.prompts.a3}</p>
            </DetailSection>
          )}
        </>
      )}

      <DetailSection label="Status">
        <div
          className={`px-3 py-2 rounded-lg ${
            payload.sealed
              ? "bg-emerald-500/10 border border-emerald-500/30"
              : payload.consent === "accepted"
              ? "bg-amber-500/10 border border-amber-500/30"
              : "bg-stone-800 border border-white/10"
          }`}
        >
          <span
            className={`text-sm font-medium ${
              payload.sealed
                ? "text-emerald-400"
                : payload.consent === "accepted"
                ? "text-amber-400"
                : "text-stone-400"
            }`}
          >
            {payload.sealed
              ? "✓ Sealed"
              : payload.consent === "accepted"
              ? "Accepted"
              : payload.consent === "pending"
              ? "Pending"
              : "Not now"}
          </span>
        </div>
      </DetailSection>
    </div>
  );
};

// Charm details
const CharmDetails: React.FC<{ data: Charm }> = ({ data }) => {
  return (
    <div className="space-y-3">
      <DetailSection label="Saved Prompt" icon={<Heart size={14} />}>
        <p className="text-sm text-stone-300 leading-relaxed italic">"{data.promptText}"</p>
      </DetailSection>

      {data.pinnedToHome && (
        <div className="px-3 py-2 bg-rose-500/10 border border-rose-500/30 rounded-lg">
          <p className="text-xs text-rose-300">📌 Pinned to home</p>
        </div>
      )}
    </div>
  );
};

// Agreement details
const AgreementDetails: React.FC<{ data: Agreement }> = ({ data }) => {
  return (
    <div className="space-y-3">
      <DetailSection label="Agreement Title" icon={<Shield size={14} />}>
        <h3 className="text-base font-medium text-stone-100">{data.title}</h3>
      </DetailSection>

      <DetailSection label="Rule">
        <div className="px-3 py-2 bg-violet-500/5 border border-violet-500/20 rounded-lg">
          <p className="text-sm text-stone-300 leading-relaxed">"{data.ruleSentence}"</p>
        </div>
      </DetailSection>

      {data.whenBrokenPlan && (
        <DetailSection label="When broken">
          <p className="text-sm text-stone-400 leading-relaxed">{data.whenBrokenPlan}</p>
        </DetailSection>
      )}

      <DetailSection label="Category">
        <span className="text-xs px-2 py-1 bg-stone-800 text-stone-300 rounded-full">
          {data.category}
        </span>
      </DetailSection>
    </div>
  );
};

// Helper components
const DetailSection: React.FC<{
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}> = ({ label, icon, children }) => {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1.5">
        {icon && <span className="text-stone-500">{icon}</span>}
        <p className="text-[10px] text-stone-500 uppercase tracking-wider font-medium">{label}</p>
      </div>
      {children}
    </div>
  );
};

const AcknowledgmentStatus: React.FC<{ status: string }> = ({ status }) => {
  const statusConfig: Record<string, { color: string; bg: string }> = {
    none: { color: "text-stone-500", bg: "bg-stone-800/50" },
    received: { color: "text-amber-400", bg: "bg-amber-500/10" },
    replied: { color: "text-emerald-400", bg: "bg-emerald-500/10" },
    Acknowledged: { color: "text-emerald-400", bg: "bg-emerald-500/10" },
    "Needs clarification": { color: "text-amber-400", bg: "bg-amber-500/10" },
    Received: { color: "text-cyan-400", bg: "bg-cyan-500/10" },
    Sent: { color: "text-stone-500", bg: "bg-stone-800/50" },
  };

  const config = statusConfig[status] || statusConfig["none"];

  return (
    <div className={`inline-flex items-center px-2.5 py-1 rounded-full ${config.bg} border border-white/5`}>
      <span className={`text-xs font-medium ${config.color}`}>{status}</span>
    </div>
  );
};
