import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Lock, Star, Zap, MessageSquare, Map, Heart, PenTool, Layout, Calendar } from "lucide-react";

interface PortalPlusStoreProps {
    onBack: () => void;
}

const MODULES = [
    { title: "Tone Tuner", desc: "Intent tags & opener templates.", icon: <Zap size={18} />, type: "Spark" },
    { title: "Micro-Repair Cards", desc: "Scripts for restarting after friction.", icon: <MessageSquare size={18} />, type: "Repair" },
    { title: "Family Context Map", desc: "Plan for stress points & exit strategies.", icon: <Map size={18} />, type: "Library" },
    { title: "Compliment Ledger", desc: "Private appreciation notes.", icon: <Heart size={18} />, type: "Library" },
    { title: "Weekend Alignment", desc: "Need/Want/Can planning board.", icon: <Layout size={18} />, type: "Spark" },
    { title: "Tiny Traditions", desc: "Build a mosaic of shared habits.", icon: <Star size={18} />, type: "Pack" },
    { title: "Love in Translation", desc: "Intent-based phrasing templates.", icon: <PenTool size={18} />, type: "Pack" },
    { title: "Repair Scheduler", desc: "Tickets with calm time windows.", icon: <Calendar size={18} />, type: "Repair" },
];

export const PortalPlusStore: React.FC<PortalPlusStoreProps> = ({ onBack }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="flex flex-col h-full px-5 pt-12 pb-24"
        >
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-xl font-serif text-stone-100 tracking-tight flex items-center gap-2">
                        Portal <span className="text-[10px] font-sans font-bold bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/30">PLUS</span>
                    </h1>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto">
                {/* Hero Banner */}
                <div className="rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 p-6 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full" />
                    <h2 className="text-lg font-medium text-white mb-2 relative z-10">Expand Your Portal</h2>
                    <p className="text-sm text-indigo-200 mb-6 relative z-10 max-w-[260px]">
                        Deepen connection with specialized modules, prompt packs, and advanced tools.
                    </p>
                    <button className="px-5 py-2.5 bg-white text-indigo-950 rounded-xl font-medium text-sm shadow-xl hover:scale-105 transition-transform">
                        Subscribe for $4.99/mo
                    </button>
                </div>

                <div className="space-y-8">
                    <Section title="Expansion Modules">
                        <div className="grid grid-cols-2 gap-3">
                            {MODULES.slice(0, 4).map((mod, i) => (
                                <ModuleCard key={i} mod={mod} />
                            ))}
                        </div>
                    </Section>

                    <Section title="Prompt Packs">
                        <div className="grid grid-cols-2 gap-3">
                             {MODULES.slice(4).map((mod, i) => (
                                <ModuleCard key={i} mod={mod} />
                            ))}
                        </div>
                    </Section>
                </div>
            </div>
        </motion.div>
    );
};

const Section = ({ title, children }: any) => (
    <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-4 ml-1">{title}</h3>
        {children}
    </div>
);

const ModuleCard = ({ mod }: any) => (
    <div className="p-4 bg-stone-900/50 border border-white/5 rounded-2xl relative group overflow-hidden">
        <div className="absolute top-3 right-3 text-stone-600">
            <Lock size={14} />
        </div>
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-stone-400 mb-3 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors">
            {mod.icon}
        </div>
        <h4 className="text-sm font-medium text-stone-200 mb-1 leading-tight">{mod.title}</h4>
        <p className="text-[10px] text-stone-500 leading-snug">{mod.desc}</p>
        
        {/* Type Badge */}
        <div className="absolute bottom-3 right-3 text-[9px] uppercase tracking-wider font-bold text-stone-700 opacity-50">
            {mod.type}
        </div>
    </div>
);
