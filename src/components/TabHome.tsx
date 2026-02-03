import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageCircle, RefreshCw, X, ArrowRight, Check, Mic, Type, Heart, Shield, RefreshCcw, Feather, MoreHorizontal, Flag, Link, Zap } from "lucide-react";
import { RepairFlow } from "./RepairFlow";
import { DebriefFlow } from "./DebriefFlow";

interface TabHomeProps {
  userState: any;
  setUserState: any;
  engine: any;
  isOnline: boolean;
  onboardingSkipped?: boolean;
  setOnboardingSkipped?: (value: boolean) => void;
  onShowCraftMagic: () => void;
}

export const TabHome: React.FC<TabHomeProps> = ({ 
  userState, 
  setUserState, 
  engine, 
  isOnline, 
  onboardingSkipped, 
  setOnboardingSkipped,
  onShowCraftMagic
}) => {
  const [showSparkModal, setShowSparkModal] = useState(false);
  const [showRepairFlow, setShowRepairFlow] = useState(false);
  const [showDebriefFlow, setShowDebriefFlow] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  
  const { currentPrompt, hardDayMode, setHardDayMode, saveForLater, nextPrompt, isCharm, toggleCharm, addAgreement, reportPrompt, generateNewPrompt, logMoment } = engine;
  const [showPromptMenu, setShowPromptMenu] = useState(false);

  return (
    <div className={`px-5 pb-10 h-full flex flex-col ${!isOnline ? "pt-16" : "pt-12"} overflow-y-auto`}>
      {/* Header / Date */}
      <header className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-stone-400 text-xs font-medium tracking-widest uppercase mb-1">Tuesday, Feb 3</h2>
          <h1 className="text-2xl font-serif text-stone-100 tracking-tight">
            Hi, {userState.name || "Alex"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
             {/* Hard Day Toggle */}
            <button 
                onClick={() => setHardDayMode(!hardDayMode)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${hardDayMode ? "bg-stone-200 text-stone-900 border-stone-200" : "bg-white/5 text-stone-500 border-white/5"}`}
                aria-label={hardDayMode ? "Turn Hard Day Mode Off" : "Turn Hard Day Mode On"}
            >
                <Feather size={12} className={hardDayMode ? "text-stone-900" : "text-stone-500"} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{hardDayMode ? "Hard Day On" : "Hard Day Off"}</span>
            </button>
        </div>
      </header>

      {/* Skip Onboarding Dismissible Card */}
      <AnimatePresence>
        {onboardingSkipped && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <div className="p-5 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/30 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles size={18} className="text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-stone-200 mb-1">Welcome to Portal</h3>
                  <p className="text-xs text-stone-400 mb-4 leading-relaxed">
                    Start with today's Spark, or pair with your partner to share moments.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const sparkCard = document.querySelector('[data-spark-card]');
                        sparkCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        setOnboardingSkipped?.(false);
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg transition-colors"
                    >
                      Start a Spark
                    </button>
                    <button
                      onClick={() => setOnboardingSkipped?.(false)}
                      className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium rounded-lg transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setOnboardingSkipped?.(false)}
                  className="w-6 h-6 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center flex-shrink-0 transition-colors"
                  aria-label="Dismiss"
                >
                  <X size={12} className="text-stone-500" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unpaired Empty State */}
      <AnimatePresence>
        {!userState.partnerName && (
          <motion.section 
            className="mb-8"
            initial={{ opacity: 0, height: "auto" }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
              <div className="p-5 bg-stone-900/50 border border-dashed border-white/10 rounded-2xl flex flex-col items-center text-center">
                  <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mb-3">
                      <Link size={18} />
                  </div>
                  <h3 className="text-sm font-medium text-stone-200 mb-1">Open a shared Portal</h3>
                  <p className="text-xs text-stone-500 mb-4 max-w-[240px]">
                      Pairing keeps your prompts and signals shared. No contacts needed.
                  </p>
                  <div className="flex gap-3 w-full">
                      <button className="flex-1 py-2 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-500">
                          Generate Code
                      </button>
                      <button 
                          onClick={() => setUserState({...userState, partnerName: "Solo"})}
                          className="flex-1 py-2 bg-white/5 text-stone-400 text-xs font-medium rounded-lg hover:bg-white/10"
                      >
                          Use Solo
                      </button>
                  </div>
              </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Today's Spark Card */}
      <section className="mb-8 relative group" data-spark-card>
        <div className={`absolute -inset-0.5 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 ${hardDayMode ? "bg-stone-800" : "bg-gradient-to-br from-indigo-500/20 to-purple-500/20"}`}></div>
        <div className={`relative w-full text-left bg-stone-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl transition-all ${isGeneratingPrompt ? "opacity-60" : ""}`}>
          {isGeneratingPrompt && (
            <div className="absolute inset-0 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm rounded-2xl z-10">
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-stone-400 tracking-wider">Crafting new prompt...</span>
              </div>
            </div>
          )}
           {/* Context Menu Trigger */}
            <div className="absolute top-4 right-4 z-20">
                <button 
                    onClick={(e) => { e.stopPropagation(); setShowPromptMenu(!showPromptMenu); }} 
                    className="text-stone-500 hover:text-stone-300 p-1"
                    aria-label="Spark options"
                >
                    <MoreHorizontal size={18} />
                </button>
                {showPromptMenu && (
                    <div className="absolute right-0 top-6 w-40 bg-stone-800 border border-white/10 rounded-xl shadow-xl overflow-hidden z-30 flex flex-col">
                        <button onClick={() => { nextPrompt(); setShowPromptMenu(false); }} className="flex items-center gap-2 px-3 py-2 text-xs text-stone-300 hover:bg-white/10 text-left">
                            <RefreshCcw size={12} /> Shuffle Prompt
                        </button>
                        <button onClick={() => { setShowReportModal(true); setShowPromptMenu(false); }} className="flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 text-left">
                            <Flag size={12} /> Report Issue
                        </button>
                    </div>
                )}
            </div>

          <div 
             onClick={() => !showPromptMenu && setShowSparkModal(true)}
             className="cursor-pointer"
             role="button"
             tabIndex={0}
          >
            <div className="flex justify-between items-start mb-4 pr-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold tracking-wider uppercase">
                <Sparkles size={10} />
                {currentPrompt.category}
                </div>
                {userState.sparkCompleted && (
                <div className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Check size={10} />
                    New Prompt Ready
                </div>
                )}
            </div>
            <h3 className="text-xl leading-relaxed font-medium mb-6 text-stone-200">
                "{currentPrompt.text}"
            </h3>
            <div className="flex items-center justify-between text-stone-500 text-sm">
                <span>Tap to answer</span>
                <div className="flex items-center gap-3">
                    {isCharm(currentPrompt.id) && <Heart size={14} className="text-rose-500 fill-rose-500" aria-label="Favorited" />}
                    <ArrowRight size={16} className="opacity-50" aria-hidden="true" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4 mb-8">
        <QuickAction 
          icon={<MessageCircle size={18} aria-hidden="true" />} 
          label="Debrief" 
          sub="10s check-in"
          color="bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
          onClick={() => setShowDebriefFlow(true)}
        />
        <QuickAction 
          icon={<RefreshCw size={18} aria-hidden="true" />} 
          label="Repair" 
          sub="Offer reset"
          color="bg-amber-500/10 text-amber-300 border-amber-500/20"
          onClick={() => setShowRepairFlow(true)}
        />
      </section>

      {/* Craft Magic Banner */}
      <section className="mb-10">
        <button 
          onClick={onShowCraftMagic}
          className="w-full p-6 bg-gradient-to-br from-indigo-600/20 to-violet-600/20 border border-indigo-500/30 rounded-2xl text-left relative overflow-hidden group transition-all active:scale-[0.98]"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-500/20 transition-colors" />
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <Zap size={24} fill="currentColor" className="opacity-80" />
            </div>
            <div>
              <h3 className="text-lg font-serif text-stone-100 mb-1">Craft magic</h3>
              <p className="text-xs text-stone-400 leading-relaxed max-w-[200px]">
                Generate AI ideas to spend quality time solo or with partner.
              </p>
            </div>
            <div className="ml-auto self-center">
              <ArrowRight size={20} className="text-indigo-400" />
            </div>
          </div>
        </button>
      </section>

      {/* Modals */}
      <AnimatePresence>
        {showReportModal && (
            <ReportModal 
                onClose={() => setShowReportModal(false)}
                onReport={(reason: string) => {
                    reportPrompt(currentPrompt.id, reason);
                    setShowReportModal(false);
                }}
            />
        )}
        {showSparkModal && (
          <SparkModal 
            onClose={() => setShowSparkModal(false)} 
            onComplete={async (response: string) => {
              logMoment('spark', { 
                promptId: currentPrompt.id, 
                response: { mode: 'text', value: response },
                partnerAck: 'none'
              });
              // Immediately refresh the prompt instead of showing strikethrough
              setUserState({...userState, sparkCompleted: true, threadCount: (userState.threadCount || 0) + 1});
              setShowSparkModal(false);
              
              setIsGeneratingPrompt(true);
              try {
                await generateNewPrompt();
              } catch (error) {
                console.error('AI generation failed, using next prompt:', error);
                nextPrompt();
              } finally {
                setIsGeneratingPrompt(false);
                // Clear the completed flag so the new one looks fresh
                setTimeout(() => setUserState((prev: any) => ({...prev, sparkCompleted: false})), 500);
              }
            }} 
            prompt={currentPrompt}
            onPass={() => {
                nextPrompt();
                setShowSparkModal(false);
            }}
            onLater={() => {
                saveForLater(currentPrompt);
                setShowSparkModal(false);
            }}
            isCharm={isCharm(currentPrompt.id)}
            toggleCharm={() => toggleCharm(currentPrompt)}
            addAgreement={addAgreement}
            isOnline={isOnline}
            isGeneratingNext={isGeneratingPrompt}
          />
        )}
        {showRepairFlow && (
            <RepairFlow 
                onClose={() => setShowRepairFlow(false)} 
                userState={userState} 
                onComplete={(payload: any) => logMoment('repair', payload)}
            />
        )}
        {showDebriefFlow && (
            <DebriefFlow 
                onClose={() => setShowDebriefFlow(false)} 
                userState={userState} 
                onComplete={(payload: any) => logMoment('debrief', payload)}
            />
        )}
      </AnimatePresence>
    </div>
  );
};

const QuickAction = ({ icon, label, sub, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-xl border flex flex-col gap-3 transition-all active:scale-95 ${color ? color : "bg-white/5 border-white/5 text-stone-300"}`}
  >
    <div className="opacity-80">{icon}</div>
    <div className="text-left">
      <div className="font-medium text-sm">{label}</div>
      <div className="text-[10px] opacity-60 uppercase tracking-wide">{sub}</div>
    </div>
  </button>
);

const ReportModal = ({ onClose, onReport }: any) => {
    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md"
        >
            <div className="bg-stone-900 border border-white/10 w-full max-w-sm rounded-2xl shadow-2xl p-6">
                <div className="flex items-center gap-2 mb-4 text-rose-400">
                    <Flag size={20} />
                    <h3 className="font-medium text-lg">Report Prompt</h3>
                </div>
                <p className="text-stone-500 text-sm mb-6">We'll remove this prompt from your rotation immediately.</p>
                
                <div className="space-y-2 mb-6">
                    {["Feels stereotyping / biased", "Feels unsafe / escalating", "Too intense for right now", "Not relevant to us"].map((reason) => (
                        <button 
                            key={reason}
                            onClick={() => onReport(reason)}
                            className="w-full text-left p-3 rounded-xl bg-stone-950 border border-white/5 hover:bg-stone-800 text-stone-300 text-sm transition-colors"
                        >
                            {reason}
                        </button>
                    ))}
                </div>
                <button onClick={onClose} className="w-full py-3 text-stone-500 text-sm hover:text-stone-300">Cancel</button>
            </div>
        </motion.div>
    );
}

const SparkModal = ({ onClose, onComplete, prompt, onPass, onLater, isCharm, toggleCharm, addAgreement, isOnline }: any) => {
    const [step, setStep] = useState(0);
    const [response, setResponse] = useState("");
    const [inputType, setInputType] = useState<"text" | "voice" | "tap">(
        prompt.choices ? "tap" : "text"
    );
    const [isSending, setIsSending] = useState(false);
    const [isShared, setIsShared] = useState(true);
    const [showAgreementForm, setShowAgreementForm] = useState(false);
    const [agreementTitle, setAgreementTitle] = useState("");
    const [agreementRule, setAgreementRule] = useState("");

    const handleSend = () => {
        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            setStep(1);
        }, 1500);
    };
    
    const handleCreateAgreement = () => {
        addAgreement(agreementTitle || "New Agreement", agreementRule || response, "", prompt.category);
        onComplete(response);
    };

    if (showAgreementForm) {
        return (
            <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md"
            >
                <div className="bg-stone-900 border border-white/10 w-full max-w-sm rounded-2xl shadow-2xl p-6">
                    <div className="flex items-center gap-2 mb-4 text-emerald-400">
                        <Shield size={20} />
                        <h3 className="font-medium text-lg">Create Agreement</h3>
                    </div>
                    <p className="text-stone-500 text-sm mb-6">Turn this moment into a shared norm.</p>
                    
                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">Title</label>
                            <input 
                                value={agreementTitle}
                                onChange={(e) => setAgreementTitle(e.target.value)}
                                placeholder="e.g. Quiet Time Rule"
                                className="w-full bg-stone-950 border border-white/10 p-3 rounded-xl text-stone-200 focus:border-emerald-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">The Agreement</label>
                            <textarea 
                                value={agreementRule}
                                onChange={(e) => setAgreementRule(e.target.value)}
                                placeholder="For us, this means..."
                                className="w-full h-24 bg-stone-950 border border-white/10 p-3 rounded-xl text-stone-200 focus:border-emerald-500 outline-none resize-none"
                            />
                        </div>
                    </div>

                    <button onClick={handleCreateAgreement} className="w-full py-3 bg-emerald-600 text-white rounded-xl font-medium mb-3">Save Agreement</button>
                    <button onClick={() => setShowAgreementForm(false)} className="w-full py-3 text-stone-500 text-sm">Cancel</button>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md"
        >
            <div className="bg-stone-900 border border-white/10 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] relative">
                
                {/* Sending Overlay Animation */}
                {isSending && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="absolute inset-0 z-50 bg-stone-950 flex flex-col items-center justify-center"
                    >
                         <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden w-64 mb-4">
                             <motion.div 
                                animate={{ x: ["-100%", "100%"] }} 
                                transition={{ repeat: Infinity, duration: 1 }}
                                className="w-full h-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent" 
                             />
                         </div>
                         <p className="text-xs tracking-widest uppercase text-stone-500">
                             {isShared ? (isOnline ? "Opening Portal..." : "Queueing...") : "Saving..."}
                         </p>
                    </motion.div>
                )}

                <div className="p-4 border-b border-white/5 flex justify-between items-center">
                    <span className="text-xs font-bold tracking-widest uppercase text-stone-500">{prompt.category}</span>
                    <div className="flex items-center gap-2">
                        <button onClick={toggleCharm} className={`p-2 rounded-full hover:bg-white/5 transition-colors ${isCharm ? "text-rose-500" : "text-stone-600"}`}>
                            <Heart size={18} fill={isCharm ? "currentColor" : "none"} />
                        </button>
                        <button onClick={onClose} className="text-stone-500 hover:text-stone-300"><X size={20} /></button>
                    </div>
                </div>
                
                <div className="p-6 flex-1 overflow-y-auto">
                    {step === 0 ? (
                        <div className="space-y-6">
                            <h3 className="text-xl font-medium text-stone-200 leading-relaxed">
                                "{prompt.text}"
                            </h3>
                            
                            {/* Input Type Toggle */}
                            <div className="flex gap-2 mb-2">
                                {prompt.choices && (
                                    <button 
                                        onClick={() => setInputType("tap")}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${inputType === "tap" ? "bg-white/10 border-white/20 text-stone-200" : "bg-transparent border-transparent text-stone-600 hover:text-stone-400"}`}
                                    >
                                        <Zap size={12} /> Tap
                                    </button>
                                )}
                                <button 
                                    onClick={() => setInputType("text")}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${inputType === "text" ? "bg-white/10 border-white/20 text-stone-200" : "bg-transparent border-transparent text-stone-600 hover:text-stone-400"}`}
                                >
                                    <Type size={12} /> Text
                                </button>
                                <button 
                                    onClick={() => setInputType("voice")}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${inputType === "voice" ? "bg-white/10 border-white/20 text-stone-200" : "bg-transparent border-transparent text-stone-600 hover:text-stone-400"}`}
                                >
                                    <Mic size={12} /> Voice
                                </button>
                            </div>

                            {/* Inputs */}
                            {inputType === "text" && (
                                <textarea 
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    placeholder="Type your thought here..."
                                    className="w-full h-24 bg-stone-950 border border-white/10 rounded-xl p-4 text-stone-300 placeholder:text-stone-700 focus:outline-none focus:border-indigo-500/50 resize-none text-base"
                                />
                            )}
                            
                            {inputType === "voice" && (
                                <div className="h-24 bg-stone-950 border border-white/10 rounded-xl flex items-center justify-center cursor-pointer hover:border-indigo-500/30 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                                        <Mic size={20} />
                                    </div>
                                    <span className="ml-3 text-sm text-stone-500">Tap to record (max 60s)</span>
                                </div>
                            )}

                            {inputType === "tap" && prompt.choices && (
                                <div className="flex flex-col gap-2">
                                    {prompt.choices.map((choice: string) => (
                                        <button 
                                            key={choice}
                                            onClick={() => setResponse(choice)}
                                            className={`w-full p-4 rounded-xl text-left text-sm border transition-all ${response === choice ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-100" : "bg-stone-950 border-white/5 text-stone-400 hover:bg-stone-800"}`}
                                        >
                                            {choice}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-center py-8">
                            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6">
                                <Check size={32} />
                            </div>
                            <h3 className="text-xl font-medium text-stone-200 mb-2">Released</h3>
                            <p className="text-stone-500 text-sm mb-8 italic">"Your thought is now a star in your shared sky."</p>
                            
                            <div className="w-full space-y-3">
                                <button 
                                    onClick={() => onComplete(response)}
                                    className="w-full py-4 bg-indigo-600 text-white rounded-xl font-medium"
                                >
                                    Done
                                </button>
                                {prompt.allowAgreement && (
                                    <button 
                                        onClick={() => setShowAgreementForm(true)}
                                        className="w-full py-4 bg-white/5 text-stone-300 rounded-xl font-medium flex items-center justify-center gap-2"
                                    >
                                        <Shield size={16} /> Make it an Agreement
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {step === 0 && (
                    <div className="p-6 border-t border-white/5 bg-stone-950/50">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer ${isShared ? "bg-indigo-600" : "bg-stone-800"}`} onClick={() => setIsShared(!isShared)}>
                                    <motion.div animate={{ x: isShared ? 16 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                                <span className="text-xs text-stone-500">{isShared ? "Shared Portal" : "Private Entry"}</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={onLater} className="px-3 py-1.5 text-xs text-stone-500 hover:text-stone-300">Later</button>
                                <button onClick={onPass} className="px-3 py-1.5 text-xs text-stone-500 hover:text-stone-300">Shuffle</button>
                            </div>
                        </div>
                        <button 
                            onClick={handleSend}
                            disabled={!response.trim() || isSending}
                            className="w-full py-4 bg-stone-100 disabled:bg-stone-800 text-stone-900 disabled:text-stone-600 rounded-xl font-bold uppercase tracking-widest text-sm transition-all active:scale-[0.98]"
                        >
                            Release
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
