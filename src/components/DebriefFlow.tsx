import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, MessageCircle, Heart, ArrowRight, Clock, Shield, Sparkles, Send, Zap } from "lucide-react";

interface DebriefFlowProps {
  onClose: () => void;
  userState: any;
  onComplete: (summary: string) => void;
}

export const DebriefFlow: React.FC<DebriefFlowProps> = ({ onClose, userState, onComplete }) => {
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<string | null>(null);
  const [showTimer, setShowTimer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isReceived, setIsReceived] = useState(false);
  const [response, setResponse] = useState("");

  // Timer logic for the 10-second prompt
  useEffect(() => {
    let timer: any;
    if (showTimer && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && step === 2) {
      // Auto-send or nudge
    }
    return () => clearInterval(timer);
  }, [showTimer, timeLeft, step]);

  const handleStartPrompt = () => {
    setStep(2);
    setShowTimer(true);
  };

  const handleSend = () => {
    setShowTimer(false);
    setStep(3);
    // Simulate sending to partner
    setTimeout(() => {
      setIsReceived(true);
      onComplete({
        mood: mood || "Calm",
        response: response || "Received"
      });
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col bg-stone-950 text-stone-200 overflow-hidden"
    >
      {/* Background Mystic Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[100px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-indigo-500/10 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 flex justify-between items-center border-b border-white/5 bg-stone-950/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <MessageCircle size={16} />
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-tight">Quick Debrief</h2>
            <p className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">2 Minute Ritual</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 bg-white/5 rounded-full text-stone-400 hover:bg-white/10 transition-colors"
        >
          <X size={18} />
        </button>
      </header>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col px-6 py-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-serif text-stone-100 mb-3">Check-in with {userState.partnerName || "Partner"}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  A low-pressure way to share your current energy. No explanation needed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <MoodButton
                  mood="Calm"
                  icon={<div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />}
                  selected={mood === "Calm"}
                  onClick={() => setMood("Calm")}
                />
                <MoodButton
                  mood="Busy"
                  icon={<div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />}
                  selected={mood === "Busy"}
                  onClick={() => setMood("Busy")}
                />
                <MoodButton
                  mood="Tired"
                  icon={<div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]" />}
                  selected={mood === "Tired"}
                  onClick={() => setMood("Tired")}
                />
                <MoodButton
                  mood="Grateful"
                  icon={<div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.5)]" />}
                  selected={mood === "Grateful"}
                  onClick={() => setMood("Grateful")}
                />
              </div>

              <div className="mt-auto">
                <button
                  disabled={!mood}
                  onClick={handleStartPrompt}
                  className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all ${
                    mood
                      ? "bg-stone-100 text-stone-900 shadow-xl shadow-stone-900/20"
                      : "bg-stone-800 text-stone-500 opacity-50 cursor-not-allowed"
                  }`}
                >
                  Continue to Spark
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-500">Quick Spark</span>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${timeLeft <= 3 ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : "bg-white/5 border-white/10 text-stone-400"}`}>
                  <Clock size={12} className={timeLeft <= 3 ? "animate-pulse" : ""} />
                  <span className="text-xs font-mono">{timeLeft}s</span>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-serif text-stone-100 mb-4 leading-tight italic">
                  "Answer in 10 seconds. 'Received' is enough."
                </h3>
                <p className="text-stone-500 text-sm italic mb-8">
                  One thing that felt light or heavy today?
                </p>

                <textarea
                  autoFocus
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder="Just a few words..."
                  className="w-full h-32 bg-stone-900/40 border border-white/5 rounded-2xl p-5 text-stone-200 placeholder:text-stone-700 focus:outline-none focus:border-emerald-500/30 transition-all resize-none text-lg"
                />
              </div>

              <div className="mt-auto flex flex-col gap-4">
                <button
                  onClick={handleSend}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-medium shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 transition-all group"
                >
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Release into Portal
                </button>
                <button
                  onClick={() => { setResponse("Received"); handleSend(); }}
                  className="w-full py-3 text-stone-500 text-sm hover:text-stone-300 transition-colors"
                >
                  Send "Received" only
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center py-10"
            >
              <div className="relative mb-12">
                <div className="absolute inset-0 bg-emerald-500/20 blur-[60px] rounded-full animate-pulse" />
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative w-32 h-32 border border-white/10 rounded-full flex items-center justify-center"
                >
                  <div className="absolute inset-2 border border-emerald-500/20 rounded-full border-dashed" />
                  <div className="w-2 h-2 bg-emerald-400 rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_15px_rgba(52,211,153,1)]" />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {!isReceived ? (
                      <motion.div
                        key="syncing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center"
                      >
                        <Zap size={24} className="text-emerald-400 animate-pulse" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="confirmed"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center"
                      >
                        <Check size={32} className="text-emerald-400" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <h3 className="text-2xl font-serif text-stone-100 mb-3">
                {!isReceived ? "Opening Portal..." : "Shared"}
              </h3>
              <p className="text-stone-500 text-sm max-w-[240px] leading-relaxed mb-12">
                {!isReceived
                  ? "We're letting your partner know you've checked in."
                  : `Your debrief has been added to your shared constellation.`}
              </p>

              {isReceived && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="w-full space-y-4"
                >
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">Growth</div>
                      <div className="text-sm text-stone-300">+1 Thread Connected</div>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-full py-4 bg-stone-100 text-stone-900 rounded-2xl font-medium shadow-xl transition-all hover:bg-white"
                  >
                    Return Home
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Info */}
      <footer className="p-6 text-center">
        <div className="flex items-center justify-center gap-2 text-stone-600">
          <Shield size={12} />
          <span className="text-[10px] uppercase tracking-[0.15em] font-medium">End-to-End Encrypted Moment</span>
        </div>
      </footer>
    </motion.div>
  );
};

const MoodButton = ({ mood, icon, selected, onClick }: any) => (
  <button
    onClick={onClick}
    className={`p-5 rounded-2xl border transition-all flex flex-col items-center justify-center gap-3 active:scale-95 ${
      selected
        ? "bg-stone-100 border-stone-100 text-stone-900"
        : "bg-stone-900 border-white/5 text-stone-400 hover:border-white/20"
    }`}
  >
    <div className={`mb-1 transition-transform ${selected ? "scale-125" : ""}`}>
      {icon}
    </div>
    <span className="text-sm font-medium">{mood}</span>
  </button>
);
