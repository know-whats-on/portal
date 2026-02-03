import React, { useState, useMemo } from "react";
import { Star, Book, Settings, Shield, ExternalLink, Heart, Sparkles, X, ArrowRight, BookA, Lock, Unlock, MessageCircle, RefreshCw, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SettingsView } from "./SettingsView";
import { Glossary } from "./Glossary";
import { ConstellationMapView } from "./ConstellationMapView";

export const TabLibrary: React.FC<{ userState: any, engine: any, onHideMode: () => void, onResetOnboarding: () => void }> = ({ userState, engine, onHideMode, onResetOnboarding }) => {
    const [view, setView] = useState<"main" | "charms" | "agreements" | "settings" | "glossary" | "constellation" | "stats">("main");

    // Generate mock constellation nodes for preview
    const stars = Array.from({ length: Math.max(engine.moments.length, 5) }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 80 + 10}%`,
        left: `${Math.random() * 80 + 10}%`,
        size: Math.random() * 3 + 2,
        delay: Math.random() * 2
    }));

    // Views Router
    if (view === "settings") return <SettingsView onBack={() => setView("main")} onHideMode={onHideMode} engine={engine} onResetOnboarding={onResetOnboarding} />;
    if (view === "glossary") return <Glossary onBack={() => setView("main")} />;
    if (view === "constellation") {
        return (
            <ConstellationMapView
                onBack={() => setView("main")}
                moments={engine.moments}
                charms={engine.charms}
                agreements={engine.agreements}
                userId="user-solo"
                isPaired={!!userState.partnerName}
                sharingEnabled={!!userState.partnerName}
            />
        );
    }

    return (
        <div className="px-5 pt-12 pb-10 h-full flex flex-col relative overflow-y-auto">
            <AnimatePresence mode="wait">
                {view === "main" ? (
                    <motion.div key="main" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <header className="mb-8">
                            <h1 className="text-2xl font-serif text-stone-100 tracking-tight mb-2">
                                Library
                            </h1>
                            <p className="text-stone-500 text-sm">
                                History, agreements, and settings.
                            </p>
                        </header>

                        {/* Constellation Teaser */}
                        <section className="mb-8">
                            <div className="rounded-2xl bg-stone-900 border border-white/5 p-6 relative overflow-hidden h-48 group">
                                <div className="absolute inset-0 bg-stone-900 z-0">
                                    {stars.map((star) => (
                                        <motion.div
                                            key={star.id}
                                            className="absolute bg-indigo-300 rounded-full shadow-[0_0_5px_white]"
                                            style={{ 
                                                top: star.top, 
                                                left: star.left, 
                                                width: star.size, 
                                                height: star.size 
                                            }}
                                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                                            transition={{ duration: 3, delay: star.delay, repeat: Infinity }}
                                        />
                                    ))}
                                    {stars.length > 1 && (
                                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                                            {stars.slice(0, -1).map((star, i) => (
                                                <line 
                                                    key={i} 
                                                    x1={star.left} y1={star.top} 
                                                    x2={stars[i+1].left} y2={stars[i+1].top} 
                                                    stroke="white" strokeWidth="1" 
                                                />
                                            ))}
                                        </svg>
                                    )}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent z-10" />
                                <div className="relative z-20 h-full flex flex-col justify-end items-start">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Sparkles size={16} className="text-indigo-400" />
                                        <h3 className="text-lg font-medium text-stone-100">Your Constellation</h3>
                                    </div>
                                    <p className="text-stone-400 text-xs mb-4">
                                        {engine.moments.length} moment{engine.moments.length !== 1 ? 's' : ''} connected.
                                    </p>
                                    <button 
                                        onClick={() => setView("constellation")}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-xs font-medium text-stone-200 transition-colors border border-white/10 flex items-center gap-2"
                                    >
                                        View Full Map <ExternalLink size={12} />
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Counts Section */}
                        <section className="mb-8 grid grid-cols-2 gap-3">
                            <StatCard icon={<Heart size={14} className="text-rose-500" />} label="Charms" value={engine.stats.charms} onClick={() => setView("charms")} />
                            <StatCard icon={<Shield size={14} className="text-emerald-500" />} label="Agreements" value={engine.stats.agreements} onClick={() => setView("agreements")} />
                            <StatCard icon={<Zap size={14} className="text-amber-500" />} label="Sparks" value={engine.stats.sparks} />
                            <StatCard icon={<MessageCircle size={14} className="text-indigo-500" />} label="Debriefs" value={engine.stats.debriefs} />
                            <StatCard icon={<RefreshCw size={14} className="text-orange-500" />} label="Repairs" value={engine.stats.repairs} />
                            <StatCard icon={<Zap size={14} className="text-blue-500" />} label="Signals" value={engine.stats.signals} />
                        </section>

                        <section className="space-y-4">
                            <MenuLink icon={<BookA size={18} />} label="Glossary" onClick={() => setView("glossary")} />
                            <div className="h-px bg-white/5 my-2" />
                            <MenuLink icon={<Settings size={18} />} label="Profile & Settings" onClick={() => setView("settings")} />
                        </section>

                         <div className="mt-auto pt-10 text-center">
                            <p className="text-[10px] text-stone-600 uppercase tracking-widest">Portal v1.2 • Local First</p>
                        </div>
                    </motion.div>
                ) : view === "charms" ? (
                    <SubView 
                        title="Charms" 
                        onBack={() => setView("main")}
                        icon={<Heart className="text-rose-500" />}
                        isEmpty={engine.charms.length === 0}
                        emptyTitle="No Charms yet"
                        emptyMsg="Save prompts that felt good. Private or shared—your choice."
                        emptyAction="Save today's Spark"
                        emptyActionFn={() => setView("main")}
                    >
                        <div className="space-y-4">
                            {engine.charms.map((charm: any) => (
                                <div key={charm.charmId} className="p-4 bg-stone-900 border border-white/5 rounded-xl relative group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold border flex items-center gap-1 ${charm.visibility === 'shared' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300' : 'bg-stone-800 border-white/10 text-stone-500'}`}>
                                                {charm.visibility === 'shared' ? <Unlock size={8} /> : <Lock size={8} />}
                                                {charm.visibility}
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => engine.toggleCharm({ id: charm.sourcePromptId })}
                                            className="text-stone-600 hover:text-rose-500"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                    <p className="text-stone-200 text-sm italic">"{charm.promptText}"</p>
                                </div>
                            ))}
                        </div>
                    </SubView>
                ) : (
                    <SubView 
                        title="Agreements" 
                        onBack={() => setView("main")}
                        icon={<Shield className="text-emerald-500" />}
                        isEmpty={engine.agreements.length === 0}
                        emptyTitle="No Agreements yet"
                        emptyMsg="Turn a prompt into a tiny 'for us' rule when it helps."
                        emptyAction="Create from Spark"
                        emptyActionFn={() => setView("main")}
                    >
                        <div className="space-y-4">
                            {engine.agreements.map((ag: any) => (
                                <div key={ag.agreementId} className="p-5 bg-stone-900 border border-emerald-500/20 rounded-xl relative">
                                    <div className="absolute top-4 right-4 text-emerald-500 opacity-20">
                                        <Shield size={40} />
                                    </div>
                                    <div className="flex items-center gap-2 mb-2">
                                         <div className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold border flex items-center gap-1 ${ag.visibility === 'shared' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-stone-800 border-white/10 text-stone-500'}`}>
                                            {ag.visibility === 'shared' ? <Unlock size={8} /> : <Lock size={8} />}
                                            {ag.visibility}
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-medium text-emerald-100 mb-1">{ag.title}</h3>
                                    <p className="text-stone-400 text-xs uppercase tracking-wide mb-4">{ag.category}</p>
                                    
                                    <div className="bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10 mb-2">
                                        <p className="text-stone-300 text-sm">"{ag.ruleSentence}"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SubView>
                )}
            </AnimatePresence>
        </div>
    );
};

const StatCard = ({ icon, label, value, onClick }: any) => (
    <button 
        onClick={onClick}
        className={`p-4 rounded-xl bg-stone-900 border border-white/5 flex flex-col items-start gap-1 text-left transition-colors ${onClick ? "hover:bg-stone-800" : "cursor-default"}`}
    >
        <div className="flex items-center gap-2 mb-1">
            {icon}
            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">{label}</span>
        </div>
        <div className="text-lg font-serif text-stone-200">{value}</div>
    </button>
);

const MenuLink = ({ icon, label, onClick, count }: any) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 rounded-xl bg-stone-900/50 border border-white/5 hover:bg-stone-800 transition-colors group"
    >
        <div className="flex items-center gap-4 text-stone-400 group-hover:text-stone-200">
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </div>
        <div className="flex items-center gap-3">
            {count !== undefined && count > 0 && (
                <span className="bg-white/10 px-2 py-0.5 rounded-full text-[10px] text-stone-300">{count}</span>
            )}
            <div className="text-stone-700 group-hover:text-stone-500">
                <ArrowRight size={16} />
            </div>
        </div>
    </button>
);

const SubView = ({ title, onBack, children, icon, isEmpty, emptyTitle, emptyMsg, emptyAction, emptyActionFn }: any) => {
    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col h-full">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                    <ArrowRight size={20} className="rotate-180" />
                </button>
                <h1 className="text-xl font-serif text-stone-100 tracking-tight flex items-center gap-2">
                    {icon} {title}
                </h1>
            </header>
            <div className="flex-1 overflow-y-auto">
                {isEmpty ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center opacity-80">
                        <div className="w-16 h-16 rounded-full bg-white/5 mb-6 flex items-center justify-center text-stone-600">
                            {icon}
                        </div>
                        <h3 className="text-lg font-medium text-stone-200 mb-2">{emptyTitle}</h3>
                        <p className="text-sm text-stone-500 max-w-[200px] mb-8">{emptyMsg}</p>
                        {emptyAction && (
                            <button onClick={emptyActionFn} className="px-5 py-2.5 bg-white/10 text-stone-200 rounded-xl text-sm font-medium hover:bg-white/20 transition-colors">
                                {emptyAction}
                            </button>
                        )}
                    </div>
                ) : children}
            </div>
        </motion.div>
    );
}
