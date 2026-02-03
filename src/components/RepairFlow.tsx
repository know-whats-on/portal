import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, RefreshCw, X, ArrowRight, Check, Mic, Type, Circle, Calendar, Clock, Slash, Shield } from "lucide-react";

interface RepairFlowProps {
    onClose: () => void;
    userState: any;
    onComplete: (summary: string) => void;
}

export const RepairFlow: React.FC<RepairFlowProps> = ({ onClose, userState, onComplete }) => {
    const [step, setStep] = useState(1);
    const [style, setStyle] = useState<"silent" | "talk" | "schedule" | null>(null);
    const [promptAnswer, setPromptAnswer] = useState("");
    const [nextAction, setNextAction] = useState("");
    const [hardDayMode, setHardDayMode] = useState(false);

    // Mock "partner accepted" state
    const [partnerAccepted, setPartnerAccepted] = useState(false);

    // Simulate partner acceptance effect
    React.useEffect(() => {
        if (step === 2) {
            const timer = setTimeout(() => {
                setPartnerAccepted(true);
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [step]);

    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col bg-stone-950"
        >
             {/* Header */}
             <div className="p-4 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-2">
                    <RefreshCw size={16} className="text-amber-500" />
                    <span className="text-sm font-medium text-stone-300">Repair Mode</span>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setHardDayMode(!hardDayMode)}
                        className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all ${hardDayMode ? "bg-stone-200 text-stone-900 border-stone-200" : "bg-transparent text-stone-500 border-stone-700"}`}
                    >
                        Hard Day Mode
                    </button>
                    <button onClick={onClose} className="p-2 bg-white/5 rounded-full text-stone-400 hover:bg-white/10">
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div 
                            key="step1" 
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            className="w-full max-w-sm"
                        >
                            <h2 className="text-2xl font-serif text-stone-100 mb-2 text-center">Offer a Reset</h2>
                            <p className="text-stone-500 text-sm mb-8 text-center leading-relaxed">
                                Choose how you want to reconnect with {userState.partnerName || "partner"}.
                            </p>

                            <div className="space-y-3">
                                <RepairOption 
                                    icon={<Slash size={20} />}
                                    title="Silent Reset"
                                    desc="Just a token to say 'I want to be okay'."
                                    onClick={() => { setStyle("silent"); setStep(2); }}
                                />
                                <RepairOption 
                                    icon={<Sparkles size={20} />}
                                    title="Talk Now"
                                    desc="Answer 1 prompt each to clear the air."
                                    onClick={() => { setStyle("talk"); setStep(2); }}
                                />
                                <RepairOption 
                                    icon={<Calendar size={20} />}
                                    title="Schedule"
                                    desc="Pick a time to talk later when calm."
                                    onClick={() => { setStyle("schedule"); setStep(2); }}
                                />
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div 
                            key="step2"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="w-full max-w-sm text-center"
                        >
                            {!partnerAccepted ? (
                                <div className="flex flex-col items-center">
                                    <div className="relative w-24 h-24 mb-8">
                                        <div className="absolute inset-0 border-2 border-amber-500/20 rounded-full animate-ping" />
                                        <div className="absolute inset-0 border-2 border-amber-500/40 rounded-full" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-2 h-2 bg-amber-500 rounded-full" />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-medium text-stone-200 mb-2">Waiting for {userState.partnerName}...</h3>
                                    <p className="text-stone-500 text-sm">They can Accept or choose "Not Now".</p>
                                    <button onClick={onClose} className="mt-8 text-stone-600 hover:text-stone-400 text-sm">Cancel Request</button>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center">
                                    <motion.div 
                                        initial={{ scale: 0 }} animate={{ scale: 1 }} 
                                        className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6"
                                    >
                                        <Check size={32} />
                                    </motion.div>
                                    <h3 className="text-xl font-medium text-stone-200 mb-2">Accepted</h3>
                                    <p className="text-stone-500 text-sm mb-8">Let's move forward gently.</p>
                                    <button 
                                        onClick={() => setStep(3)}
                                        className="w-full py-4 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-medium transition-colors"
                                    >
                                        Continue
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {step === 3 && style === "talk" && (
                        <motion.div 
                             key="step3"
                             initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                             className="w-full max-w-sm"
                        >
                            <span className="text-xs font-bold tracking-widest text-amber-500 uppercase mb-4 block">Prompt</span>
                            <h3 className="text-xl leading-relaxed text-stone-200 font-medium mb-6">
                                {hardDayMode 
                                    ? "What is one thing you need just for yourself right now?"
                                    : "What was the intent behind your action vs. the impact?"}
                            </h3>
                            
                            <div className="space-y-3 mb-6">
                                {["My intent was care, but I was rushed.", "I was feeling defensive.", "I misunderstood the plan.", "I just need a hug."].map((opt) => (
                                    <button 
                                        key={opt}
                                        onClick={() => setPromptAnswer(opt)}
                                        className={`w-full p-4 rounded-xl text-left text-sm border transition-all ${promptAnswer === opt ? "bg-amber-500/20 border-amber-500/50 text-amber-100" : "bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-800"}`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                            
                            <textarea 
                                placeholder="Or type your own..."
                                className="w-full bg-stone-900/50 border border-white/10 rounded-xl p-4 text-stone-300 placeholder:text-stone-700 focus:outline-none focus:border-amber-500/50 resize-none text-sm h-24 mb-6"
                            />

                            <div className="flex gap-3">
                                <button className="flex-1 py-3 text-sm text-stone-500 font-medium hover:text-stone-400">Pass</button>
                                <button 
                                    onClick={() => setStep(4)}
                                    className="flex-1 py-3 bg-stone-100 text-stone-900 rounded-xl font-medium hover:bg-white"
                                >
                                    Share
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {(step === 3 && style !== "talk") || step === 4 ? (
                        <motion.div 
                            key="step4"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="w-full max-w-sm"
                        >
                            <h3 className="text-xl text-stone-200 font-medium mb-6 text-center">What's our next step?</h3>
                            <div className="space-y-3 mb-8">
                                {["Take 10 mins apart, then hug.", "Drop it and watch TV.", "Schedule a check-in for tomorrow.", "Make tea together."].map((action) => (
                                    <button 
                                        key={action}
                                        onClick={() => setNextAction(action)}
                                        className={`w-full p-4 rounded-xl text-left text-sm border transition-all ${nextAction === action ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-100" : "bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-800"}`}
                                    >
                                        {action}
                                    </button>
                                ))}
                            </div>
                             <button 
                                onClick={() => {
                                    onComplete({
                                        style: style === "talk" ? "talk_now" : style === "schedule" ? "schedule" : "silent",
                                        consent: "accepted",
                                        sealed: true,
                                        prompts: {
                                            a1: promptAnswer,
                                            a2: "",
                                            a3: nextAction
                                        }
                                    });
                                    setStep(5);
                                }}
                                disabled={!nextAction}
                                className={`w-full py-4 rounded-xl font-medium transition-all ${nextAction ? "bg-stone-100 text-stone-900 hover:bg-white" : "bg-stone-800 text-stone-600"}`}
                            >
                                Seal & Close
                            </button>
                        </motion.div>
                    ) : null}

                    {step === 5 && (
                         <motion.div 
                            key="step5"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="w-full max-w-sm flex flex-col items-center justify-center text-center py-10"
                        >
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1.2, opacity: 1 }}
                                transition={{ duration: 0.5, ease: "backOut" }}
                                className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-[0_0_50px_rgba(99,102,241,0.5)] flex items-center justify-center mb-8 relative"
                            >
                                <div className="absolute inset-0 rounded-full border border-white/30 animate-ping opacity-50" style={{ animationDuration: '3s' }} />
                                <Shield fill="currentColor" className="text-white" size={40} />
                            </motion.div>
                            <h2 className="text-2xl font-serif text-stone-100 mb-2">Repair Sealed</h2>
                            <p className="text-stone-500 text-sm mb-10">
                                You've added a repair charm to your constellation.
                            </p>
                            <button 
                                onClick={onClose}
                                className="text-stone-400 hover:text-stone-200 text-sm border-b border-transparent hover:border-stone-200 transition-colors"
                            >
                                Return Home
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            {/* Always Visible Footer Controls for Safety */}
            {step < 5 && (
                 <div className="p-4 border-t border-white/5 flex justify-between items-center text-xs font-medium text-stone-600 uppercase tracking-wider">
                    <button onClick={onClose} className="hover:text-stone-400">Pause for Later</button>
                    <span>Step {step} of {style === "talk" ? 4 : 3}</span>
                </div>
            )}
        </motion.div>
    );
};

const RepairOption = ({ icon, title, desc, onClick }: any) => (
    <button 
        onClick={onClick}
        className="w-full p-4 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/30 hover:bg-stone-800 transition-all text-left flex items-center gap-4 group"
    >
        <div className="w-10 h-10 rounded-full bg-stone-800 text-stone-400 flex items-center justify-center group-hover:text-amber-500 group-hover:bg-amber-500/10 transition-colors">
            {icon}
        </div>
        <div>
            <div className="text-stone-200 font-medium">{title}</div>
            <div className="text-xs text-stone-500">{desc}</div>
        </div>
        <ArrowRight className="ml-auto text-stone-700 group-hover:text-amber-500/50" size={16} />
    </button>
);
