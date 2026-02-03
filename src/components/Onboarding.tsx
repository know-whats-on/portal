import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, Shield, Heart, Zap, User, Users } from "lucide-react";

interface OnboardingProps {
  onComplete: (data: any) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    setupType: "partner", // partner | solo
    name: "",
    pronouns: "",
    partnerName: "",
    tone: "Warm",
    focusChips: [] as string[],
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const updateForm = (key: string, value: any) => {
    setFormData({ ...formData, [key]: value });
  };

  const toggleChip = (chip: string) => {
    if (formData.focusChips.includes(chip)) {
      updateForm("focusChips", formData.focusChips.filter(c => c !== chip));
    } else {
      updateForm("focusChips", [...formData.focusChips, chip]);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Ambient Background */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-900/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-purple-900/10 rounded-full blur-[100px]" />

        <div className="w-full max-w-md z-10 relative">
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <StepWrapper key="step1">
                        <div className="text-center mb-8">
                            <motion.div 
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                            >
                                <Sparkles className="text-indigo-300" />
                            </motion.div>
                            <h1 className="text-3xl font-serif text-stone-100 mb-2">Welcome to Portal</h1>
                            <p className="text-stone-400 text-sm leading-relaxed">
                                A quiet space for connection, clarity, and gentle repair.
                            </p>
                        </div>
                        
                        <div className="space-y-4">
                            <button 
                                onClick={() => { updateForm("setupType", "partner"); handleNext(); }}
                                className="w-full p-5 rounded-2xl bg-stone-900/50 border border-white/10 hover:bg-stone-800 hover:border-indigo-500/30 transition-all text-left group"
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <Users size={18} className="text-indigo-400" />
                                    <span className="font-medium text-stone-200">With Partner</span>
                                </div>
                                <p className="text-xs text-stone-500 pl-[30px]">Connect two spaces. Share signals & sparks.</p>
                            </button>
                            
                            <button 
                                onClick={() => { updateForm("setupType", "solo"); handleNext(); }}
                                className="w-full p-5 rounded-2xl bg-stone-900/50 border border-white/10 hover:bg-stone-800 hover:border-stone-600 transition-all text-left group"
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <User size={18} className="text-stone-400" />
                                    <span className="font-medium text-stone-200">Solo Setup</span>
                                </div>
                                <p className="text-xs text-stone-500 pl-[30px]">Just for me. Reflection & boundaries.</p>
                            </button>
                        </div>
                    </StepWrapper>
                )}

                {step === 2 && (
                    <StepWrapper key="step2">
                        <h2 className="text-2xl font-serif text-stone-100 mb-6">Basics</h2>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold tracking-widest text-stone-500 uppercase">My Name</label>
                                <input 
                                    type="text" 
                                    value={formData.name}
                                    onChange={(e) => updateForm("name", e.target.value)}
                                    className="w-full bg-stone-900 border-b border-white/20 p-3 text-lg text-stone-100 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-stone-700"
                                    placeholder="What should we call you?"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold tracking-widest text-stone-500 uppercase">My Pronouns</label>
                                <input 
                                    type="text" 
                                    value={formData.pronouns}
                                    onChange={(e) => updateForm("pronouns", e.target.value)}
                                    className="w-full bg-stone-900 border-b border-white/20 p-3 text-lg text-stone-100 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-stone-700"
                                    placeholder="e.g. they/them"
                                />
                            </div>
                            {formData.setupType === "partner" && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold tracking-widest text-stone-500 uppercase">Partner's Name</label>
                                    <input 
                                        type="text" 
                                        value={formData.partnerName}
                                        onChange={(e) => updateForm("partnerName", e.target.value)}
                                        className="w-full bg-stone-900 border-b border-white/20 p-3 text-lg text-stone-100 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-stone-700"
                                        placeholder="Who are you connecting with?"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="mt-10 flex justify-end">
                             <NextButton onClick={handleNext} disabled={!formData.name} />
                        </div>
                    </StepWrapper>
                )}

                {step === 3 && (
                    <StepWrapper key="step3">
                        <h2 className="text-2xl font-serif text-stone-100 mb-2">Tone & Privacy</h2>
                        <p className="text-stone-500 text-sm mb-8">How should Portal speak to you?</p>
                        
                        <div className="grid grid-cols-1 gap-3 mb-8">
                            {["Warm", "Direct", "Minimal"].map((t) => (
                                <button
                                    key={t}
                                    onClick={() => updateForm("tone", t)}
                                    className={`p-4 rounded-xl border text-left transition-all ${formData.tone === t ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-200" : "bg-white/5 border-white/5 text-stone-400 hover:bg-white/10"}`}
                                >
                                    <span className="font-medium">{t}</span>
                                    <span className="block text-xs opacity-60 mt-1">
                                        {t === "Warm" && "Gentle, encouraging, softer language."}
                                        {t === "Direct" && "Clear, concise, straight to the point."}
                                        {t === "Minimal" && "Just the prompts, no fluff."}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <div className="p-4 rounded-xl bg-stone-900/50 border border-white/10 flex items-start gap-3">
                            <Shield size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-sm font-medium text-stone-200">Local-First Privacy</h4>
                                <p className="text-xs text-stone-500 mt-1">Data stays on your device by default. You can enable sync later to connect with {formData.partnerName || "partner"}.</p>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-center">
                            <button onClick={handleBack} className="text-stone-500 text-sm hover:text-stone-300">Back</button>
                            <NextButton onClick={handleNext} />
                        </div>
                    </StepWrapper>
                )}

                {step === 4 && (
                    <StepWrapper key="step4">
                        <h2 className="text-2xl font-serif text-stone-100 mb-2">Focus Areas</h2>
                        <p className="text-stone-500 text-sm mb-6">Select a few things you want to nurture.</p>
                        
                        <div className="flex flex-wrap gap-3 mb-8">
                            {["Communication Timing", "Boundaries", "Appreciation", "Family Context", "Conflict Repair", "Daily Rituals", "Money", "Intimacy"].map(chip => (
                                <button
                                    key={chip}
                                    onClick={() => toggleChip(chip)}
                                    className={`px-4 py-2 rounded-full text-sm border transition-all ${formData.focusChips.includes(chip) ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300" : "bg-white/5 border-white/10 text-stone-400 hover:border-stone-500"}`}
                                >
                                    {chip}
                                </button>
                            ))}
                        </div>
                        
                         {formData.setupType === "partner" && (
                             <div className="mb-8 p-6 bg-white/5 rounded-2xl border border-dashed border-white/20 text-center">
                                 <p className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-2">Pairing Code</p>
                                 <div className="text-3xl font-mono text-stone-200 tracking-widest mb-2">8X2-9L</div>
                                 <p className="text-xs text-stone-600">Share this with {formData.partnerName || "partner"} to link portals.</p>
                             </div>
                         )}

                        <div className="flex justify-between items-center">
                            <button onClick={handleBack} className="text-stone-500 text-sm hover:text-stone-300">Back</button>
                            <button 
                                onClick={() => onComplete(formData)}
                                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all shadow-lg shadow-indigo-900/40 flex items-center gap-2"
                            >
                                Open Portal <ArrowRight size={16} />
                            </button>
                        </div>
                    </StepWrapper>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
};

const StepWrapper = ({ children }: { children: React.ReactNode }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
    >
        {children}
    </motion.div>
);

const NextButton = ({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) => (
    <button 
        onClick={onClick}
        disabled={disabled}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${disabled ? "bg-stone-800 text-stone-600 cursor-not-allowed" : "bg-white text-stone-900 hover:scale-105 shadow-lg shadow-white/10"}`}
    >
        <ArrowRight size={20} />
    </button>
);
