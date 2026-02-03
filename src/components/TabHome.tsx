import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageCircle, RefreshCw, X, ArrowRight, Check, Mic, Type, Bookmark, Heart, Shield, RefreshCcw, ToggleLeft, ToggleRight, Feather, MousePointer2, MoreHorizontal, Flag, Edit2, Link, Lock, Unlock, AlertTriangle } from "lucide-react";
import { RepairFlow } from "./RepairFlow";

interface TabHomeProps {
  userState: any;
  setUserState: any;
  engine: any;
  isOnline: boolean;
}

export const TabHome: React.FC<TabHomeProps> = ({ userState, setUserState, engine, isOnline }) => {
  const [showSparkModal, setShowSparkModal] = useState(false);
  const [showRepairFlow, setShowRepairFlow] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  
  const { currentPrompt, hardDayMode, setHardDayMode, saveForLater, nextPrompt, isCharm, toggleCharm, addAgreement, reportPrompt } = engine;
  const [showPromptMenu, setShowPromptMenu] = useState(false);

  return (
    <div className={`px-5 pb-24 h-full flex flex-col ${!isOnline ? "pt-16" : "pt-12"}`}>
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

      {/* Unpaired Empty State (Edge Case) */}
      {!userState.partnerName && (
        <section className="mb-8">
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
                    <button className="flex-1 py-2 bg-white/5 text-stone-400 text-xs font-medium rounded-lg hover:bg-white/10">
                        Use Solo
                    </button>
                </div>
            </div>
        </section>
      )}

      {/* Today's Spark Card */}
      <section className="mb-10 relative group">
        <div className={`absolute -inset-0.5 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 ${hardDayMode ? "bg-stone-800" : "bg-gradient-to-br from-indigo-500/20 to-purple-500/20"}`}></div>
        <div className={`relative w-full text-left bg-stone-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl transition-all ${userState.sparkCompleted ? "opacity-80" : ""}`}>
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
             onClick={() => !userState.sparkCompleted && !showPromptMenu && setShowSparkModal(true)}
             className={`cursor-pointer ${userState.sparkCompleted ? "cursor-default" : ""}`}
             role="button"
             tabIndex={userState.sparkCompleted ? -1 : 0}
          >
            <div className="flex justify-between items-start mb-4 pr-8">
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold tracking-wider uppercase ${userState.sparkCompleted ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-300"}`}>
                <Sparkles size={10} />
                {currentPrompt.category}
                </div>
                {userState.sparkCompleted && (
                <div className="text-stone-500 text-xs flex items-center gap-1">
                    <Check size={12} />
                    {isOnline ? "Completed" : "Queued"}
                </div>
                )}
            </div>
            <h3 className={`text-xl leading-relaxed font-medium mb-6 ${userState.sparkCompleted ? "text-stone-400 line-through decoration-stone-600" : "text-stone-200"}`}>
                "{currentPrompt.text}"
            </h3>
            <div className="flex items-center justify-between text-stone-500 text-sm">
                <span>{userState.sparkCompleted ? "See thread" : "Tap to answer"}</span>
                <div className="flex items-center gap-3">
                    {isCharm(currentPrompt.id) && <Heart size={14} className="text-rose-500 fill-rose-500" aria-label="Favorited" />}
                    <ArrowRight size={16} className="opacity-50" aria-hidden="true" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4 mb-10">
        <QuickAction 
          icon={<MessageCircle size={18} aria-hidden="true" />} 
          label="Debrief" 
          sub="2 min check-in"
          color="bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
        />
        <QuickAction 
          icon={<RefreshCw size={18} aria-hidden="true" />} 
          label="Repair" 
          sub="Offer reset"
          color="bg-amber-500/10 text-amber-300 border-amber-500/20"
          onClick={() => setShowRepairFlow(true)}
        />
      </section>

      {/* Recent Activity / Later Queue */}
      <section>
        <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-medium text-stone-400">Later Queue</h4>
            <button className="text-xs text-stone-600 hover:text-stone-400 transition-colors">View all</button>
        </div>
        <div className="space-y-3">
            {engine.savedQueue.length > 0 ? (
                engine.savedQueue.map((p: any) => (
                    <QueueItem key={p.id} title={p.text} time="Saved recently" />
                ))
            ) : (
                // Empty State: Queue
                <div className="text-center py-6 border border-dashed border-white/5 rounded-xl bg-white/5">
                    <div className="text-stone-500 text-sm font-medium mb-1">All clear</div>
                    <div className="text-stone-600 text-xs">Nothing waiting. Come back when you want a quick moment.</div>
                </div>
            )}
        </div>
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
            onComplete={() => {
              setUserState({...userState, sparkCompleted: true, threadCount: userState.threadCount + 1});
              setShowSparkModal(false);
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
          />
        )}
        {showRepairFlow && (
            <RepairFlow onClose={() => setShowRepairFlow(false)} userState={userState} />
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

const QueueItem = ({ title, time }: any) => (
  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
    <span className="text-sm text-stone-300 truncate w-3/4">{title}</span>
    <span className="text-xs text-stone-600">{time}</span>
  </div>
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
    const [intent, setIntent] = useState("");
    // Default to 'tap' if choices exist, else 'text'
    const [inputType, setInputType] = useState<"text" | "voice" | "tap">(
        prompt.choices ? "tap" : "text"
    );
    const [isSending, setIsSending] = useState(false);
    
    // Privacy State
    const [isShared, setIsShared] = useState(true);
    
    // Agreement Creation State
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
        onComplete();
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md"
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
                                        <MousePointer2 size={12} /> Tap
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
                                            className={`w-full p-4 rounded-xl text-left text-sm border transition-all ${response === choice ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-100" : "bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-800"}`}
                                        >
                                            {choice}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-stone-600 uppercase mb-2 block">Intent Tag (Optional)</label>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {["Gentle", "Direct", "Playful", "Tired"].map(tag => (
                                        <button
                                            key={tag}
                                            onClick={() => setIntent(tag === intent ? "" : tag)}
                                            className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${intent === tag ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300" : "bg-stone-900 border-stone-800 text-stone-500 hover:border-stone-600"}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>

                                {/* Visibility Toggle */}
                                <div className="flex items-center gap-3 py-2">
                                    <button 
                                        onClick={() => setIsShared(!isShared)}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${isShared ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300" : "bg-stone-800 border-stone-700 text-stone-400"}`}
                                    >
                                        {isShared ? <Unlock size={12} /> : <Lock size={12} />}
                                        {isShared ? "Shared with Partner" : "Private (Only Me)"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-10 space-y-4">
                            <motion.div 
                                initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                            >
                                <Check size={32} className="text-white" />
                            </motion.div>
                            <h3 className="text-lg font-medium text-stone-200">
                                {isShared ? (isOnline ? "Sent to Partner" : "Queued for Sync") : "Saved Privately"}
                            </h3>
                            <p className="text-stone-500 text-sm">
                                {isShared ? (isOnline ? "No rush. You've added a thread." : "We'll send this when you're online.") : "This response is visible only to you."}
                            </p>
                            
                            {/* Agreement Upsell */}
                            {prompt.allowAgreement && (
                                <motion.button
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                                    onClick={() => setShowAgreementForm(true)}
                                    className="mt-6 mx-auto flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-left hover:bg-emerald-500/20 transition-colors group w-full"
                                >
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                                        <Shield size={18} />
                                    </div>
                                    <div>
                                        <div className="text-emerald-200 font-medium text-sm group-hover:underline">Turn into Agreement?</div>
                                        <div className="text-emerald-500/70 text-xs">Save this as a shared norm.</div>
                                    </div>
                                    <ArrowRight size={16} className="text-emerald-500 ml-auto opacity-50" />
                                </motion.button>
                            )}
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-white/5 bg-stone-900">
                    {step === 0 ? (
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={handleSend}
                                className={`w-full py-3 rounded-xl font-medium transition-all ${response.length > 0 || inputType === "voice" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 hover:bg-indigo-500" : "bg-stone-800 text-stone-500 cursor-not-allowed"}`}
                            >
                                {isShared ? (isOnline ? "Send Spark" : "Save & Queue") : "Save Privately"}
                            </button>
                            <div className="flex gap-3">
                                <button onClick={onPass} className="flex-1 py-2 text-xs text-stone-600 font-medium hover:text-stone-400 transition-colors">Pass / New Prompt</button>
                                <button onClick={onLater} className="flex-1 py-2 text-xs text-stone-600 font-medium hover:text-stone-400 transition-colors">Save for Later</button>
                            </div>
                        </div>
                    ) : (
                        <button onClick={onComplete} className="w-full py-3 bg-stone-800 text-stone-300 hover:bg-stone-700 rounded-xl font-medium transition-all">
                            Close
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};
