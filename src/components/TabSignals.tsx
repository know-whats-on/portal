import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Info, Check, AlertCircle, X, ChevronRight } from "lucide-react";

interface TabSignalsProps {
    userState: any;
    setUserState: any;
    engine: any;
}

const SIGNAL_TYPES = [
    { id: "green", label: "Open / Sunny", description: "Ready to connect, chat, or hang out.", color: "bg-emerald-500", glow: "shadow-emerald-500/50", text: "text-emerald-500" },
    { id: "yellow", label: "Quiet / Cloud", description: "Need low energy or parallel play.", color: "bg-amber-400", glow: "shadow-amber-400/50", text: "text-amber-400" },
    { id: "red", label: "Solo / Storm", description: "Need space. Not about you.", color: "bg-rose-500", glow: "shadow-rose-500/50", text: "text-rose-500" },
];

export const TabSignals: React.FC<TabSignalsProps> = ({ userState, setUserState, engine }) => {
    const [sendingSignal, setSendingSignal] = useState<any>(null);
    const [editMode, setEditMode] = useState(false);
    const [customDefs, setCustomDefs] = useState<any>(() => {
        try {
            return JSON.parse(localStorage.getItem('portal_signalDefs') || '{}');
        } catch {
            return {};
        }
    });

    const getDefinition = (id: string, field: "meaning" | "needs") => {
        return customDefs[id]?.[field] || "";
    };

    const updateDefinition = (id: string, field: "meaning" | "needs", value: string) => {
        const newDefs = {
            ...customDefs,
            [id]: {
                ...customDefs[id],
                [field]: value
            }
        };
        setCustomDefs(newDefs);
        localStorage.setItem('portal_signalDefs', JSON.stringify(newDefs));
    };

    return (
        <div className="px-5 pt-12 pb-10 h-full flex flex-col relative overflow-y-auto">
             <header className="mb-8">
                <h1 className="text-2xl font-serif text-stone-100 tracking-tight mb-2">
                    Signals
                </h1>
                <p className="text-stone-500 text-sm">
                    Current emotional weather & boundaries.
                </p>
            </header>

            {/* My Status */}
            <section className="mb-10">
                <h3 className="text-xs font-bold tracking-widest uppercase text-stone-500 mb-4 ml-1">My Signal</h3>
                <div className="grid grid-cols-1 gap-4">
                    {SIGNAL_TYPES.map((type) => {
                        const isActive = userState.currentSignal === type.id;
                        return (
                            <button
                                key={type.id}
                                onClick={() => setSendingSignal(type)}
                                className={`relative overflow-hidden rounded-2xl p-1 transition-all duration-300 ${isActive ? "bg-white/10 ring-1 ring-white/20" : "opacity-60 hover:opacity-80"}`}
                            >
                                <div className={`relative z-10 flex items-center gap-4 p-4 rounded-xl bg-stone-900/80 backdrop-blur-sm border border-white/5 h-full`}>
                                    <div className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-500 ${isActive ? `${type.color} ${type.glow} shadow-lg scale-110` : "bg-stone-800"}`}>
                                        <div className={`w-4 h-4 rounded-full bg-white/20 ${isActive ? "opacity-100" : "opacity-0"}`} />
                                    </div>
                                    <div className="text-left flex-1">
                                        <div className={`font-medium text-lg ${isActive ? "text-stone-100" : "text-stone-400"}`}>{type.label}</div>
                                        <div className="text-xs text-stone-500 mt-0.5">{type.description}</div>
                                    </div>
                                    {isActive && (
                                        <motion.div 
                                            layoutId="active-signal-dot"
                                            className="absolute right-4 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]" 
                                        />
                                    )}
                                </div>
                                {isActive && (
                                     <div className={`absolute inset-0 z-0 opacity-20 ${type.color} blur-2xl`} />
                                )}
                            </button>
                        )
                    })}
                </div>
            </section>

             {/* Partner Status */}
             <section className="mb-8">
                <h3 className="text-xs font-bold tracking-widest uppercase text-stone-500 mb-4 ml-1">Partner's Signal</h3>
                <PartnerSignalCard name={userState.partnerName || "Jordan"} onAck={(payload) => engine.logMoment('signal', payload)} />
            </section>

             {/* Signal Dictionary / Legend */}
            <section>
                 <button 
                    onClick={() => setEditMode(true)}
                    className="w-full py-4 border-t border-b border-white/5 flex items-center justify-between text-stone-400 hover:text-stone-200 transition-colors"
                >
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <Info size={16} />
                        </div>
                        <span className="text-sm font-medium">Edit Signal Meanings</span>
                     </div>
                     <ChevronRight size={16} />
                 </button>
            </section>

            <AnimatePresence>
                {sendingSignal && (
                    <SendSignalModal 
                        signal={sendingSignal} 
                        onClose={() => setSendingSignal(null)}
                        initialNeeds={getDefinition(sendingSignal.id, "needs")}
                        onConfirm={(needs: string) => {
                            updateDefinition(sendingSignal.id, "needs", needs);
                            setUserState({...userState, currentSignal: sendingSignal.id});
                            engine.logMoment('signal', {
                                level: sendingSignal.id,
                                helpsText: needs,
                                partnerAck: 'none'
                            });
                            setSendingSignal(null);
                        }}
                    />
                )}
                {editMode && (
                    <EditDefinitionsModal 
                        onClose={() => setEditMode(false)} 
                        definitions={customDefs}
                        onSave={(newDefs: any) => {
                            setCustomDefs(newDefs);
                            localStorage.setItem('portal_signalDefs', JSON.stringify(newDefs));
                            setEditMode(false);
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

const PartnerSignalCard = ({ name, onAck }: { name: string, onAck: (payload: any) => void }) => {
    const [acknowledged, setAcknowledged] = useState(false);

    if (acknowledged) {
        return (
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                        <Check size={20} />
                    </div>
                    <div>
                        <div className="text-stone-200 font-medium">Acknowledged</div>
                        <div className="text-xs text-stone-500">You respected {name}'s space.</div>
                    </div>
                 </div>
                 <button onClick={() => setAcknowledged(false)} className="text-xs text-stone-600 underline">Undo</button>
            </div>
        );
    }

    return (
        <div className="rounded-2xl bg-stone-900 border border-amber-500/20 p-5 relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />
            <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.3)] flex items-center justify-center">
                            <div className="w-5 h-5 rounded-full bg-white/20" />
                    </div>
                </div>
                <div>
                    <div className="font-medium text-stone-200 text-lg">Quiet / Cloud</div>
                    <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Updated 2h ago</div>
                    <div className="inline-block px-2 py-1 rounded-md bg-white/5 text-[10px] text-stone-400 border border-white/5">
                        Needs: Low energy, parallel play
                    </div>
                </div>
            </div>
            <div className="space-y-2">
                <button 
                    onClick={() => {
                        setAcknowledged(true);
                        onAck({
                            level: 'yellow',
                            meaningText: 'Quiet / Cloud',
                            partnerAck: 'can_do'
                        });
                    }}
                    className="w-full py-2.5 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-200 text-sm font-medium rounded-xl transition-all"
                >
                    I can do that
                </button>
            </div>
        </div>
    );
};

const SendSignalModal = ({ signal, onClose, onConfirm, initialNeeds }: any) => {
    const [needs, setNeeds] = useState(initialNeeds || "");
    const toggleNeed = (tag: string) => {
        if(needs.includes(tag)) setNeeds(needs.replace(tag, "").trim());
        else setNeeds((needs + " " + tag).trim());
    };
    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-stone-950/90 backdrop-blur-sm sm:p-4"
        >
            <motion.div 
                initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-stone-900 border-t sm:border border-white/10 w-full max-w-sm sm:rounded-2xl rounded-t-2xl shadow-2xl p-6"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-serif text-stone-100">Update Signal</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 text-stone-500"><X size={20} /></button>
                </div>
                <div className="flex items-center gap-4 mb-6 p-4 rounded-xl bg-white/5">
                    <div className={`w-12 h-12 rounded-full flex-shrink-0 ${signal.color} ${signal.glow} shadow-lg`} />
                    <div>
                        <div className="text-stone-100 font-medium text-lg">{signal.label}</div>
                        <div className="text-sm text-stone-400">{signal.description}</div>
                    </div>
                </div>
                <div className="mb-8">
                    <label className="text-[10px] font-bold tracking-widest text-stone-500 uppercase mb-2 block">What helps me right now (Optional)</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {["Just listen", "Hugs", "Space", "Food", "Distraction"].map(tag => (
                            <button 
                                key={tag} 
                                onClick={() => toggleNeed(tag)}
                                className={`px-3 py-1.5 rounded-lg border text-xs transition-colors ${needs.includes(tag) ? "bg-white/20 border-white/40 text-white" : "border-white/10 text-stone-400 hover:text-stone-200"}`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                    <input 
                        value={needs}
                        onChange={(e) => setNeeds(e.target.value)}
                        className="w-full bg-stone-950 border border-white/10 p-3 rounded-xl text-stone-200 text-sm focus:border-white/30 outline-none"
                        placeholder="Or type custom need..."
                    />
                </div>
                <button 
                    onClick={() => onConfirm(needs)}
                    className={`w-full py-3.5 rounded-xl font-medium text-white shadow-lg ${signal.color} hover:brightness-110 transition-all`}
                >
                    Update Signal
                </button>
            </motion.div>
        </motion.div>
    );
};

const EditDefinitionsModal = ({ onClose, definitions, onSave }: any) => {
    const [localDefs, setLocalDefs] = useState(definitions);
    const handleChange = (id: string, field: string, val: string) => {
        setLocalDefs({
            ...localDefs,
            [id]: { ...localDefs[id], [field]: val }
        });
    };
    return (
         <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-[60] flex flex-col bg-stone-950"
        >
             <div className="p-4 border-b border-white/10 flex justify-between items-center bg-stone-900">
                <div className="flex items-center gap-2">
                    <Info size={18} className="text-stone-400" />
                    <h2 className="font-medium text-lg text-stone-200">Edit Meanings</h2>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="text-stone-500 hover:text-stone-300">Cancel</button>
                    <button onClick={() => onSave(localDefs)} className="px-4 py-2 bg-indigo-600 rounded-full text-sm font-medium text-white">Save</button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-8">
                {SIGNAL_TYPES.map(type => (
                    <div key={type.id} className="space-y-3">
                        <div className="flex items-center gap-3">
                             <div className={`w-3 h-3 rounded-full ${type.color}`} />
                             <h3 className={`font-medium ${type.text}`}>{type.label}</h3>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-wider text-stone-500">What this means for me</label>
                            <textarea 
                                value={localDefs[type.id]?.meaning || ""}
                                onChange={(e) => handleChange(type.id, "meaning", e.target.value)}
                                placeholder={`e.g. ${type.description}`}
                                className="w-full bg-stone-900 border border-white/10 rounded-xl p-3 text-sm text-stone-300 focus:border-white/30 outline-none h-20 resize-none"
                            />
                        </div>
                         <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-wider text-stone-500">What helps</label>
                            <input 
                                value={localDefs[type.id]?.needs || ""}
                                onChange={(e) => handleChange(type.id, "needs", e.target.value)}
                                placeholder="e.g. Space, Hugs, Tea"
                                className="w-full bg-stone-900 border border-white/10 rounded-xl p-3 text-sm text-stone-300 focus:border-white/30 outline-none"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};
