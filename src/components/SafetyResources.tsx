import React from "react";
import { motion } from "motion/react";
import { X, Phone, ExternalLink, ShieldAlert } from "lucide-react";

export const SafetyResources: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "100%" }}
            className="fixed inset-0 z-[60] bg-stone-950 flex flex-col"
        >
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-2 text-rose-400">
                    <ShieldAlert size={20} />
                    <h2 className="font-medium text-lg">Safety Resources</h2>
                </div>
                <button onClick={onClose} className="p-2 bg-stone-900 rounded-full hover:bg-stone-800">
                    <X size={20} className="text-stone-400" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <section>
                    <p className="text-stone-300 mb-6 leading-relaxed">
                        Portal is a communication tool, not a crisis service. If you feel unsafe, please prioritize your physical and emotional well-being.
                    </p>
                    
                    <div className="space-y-4">
                        <ResourceCard 
                            title="National Domestic Violence Hotline"
                            desc="24/7 confidential support."
                            action="Call 1-800-799-SAFE"
                            link="#"
                        />
                        <ResourceCard 
                            title="The Trevor Project"
                            desc="Crisis intervention for LGBTQ+ youth."
                            action="Text START to 678-678"
                            link="#"
                        />
                        <ResourceCard 
                            title="Crisis Text Line"
                            desc="Free 24/7 support at your fingertips."
                            action="Text HOME to 741741"
                            link="#"
                        />
                    </div>
                </section>

                <div className="p-4 bg-stone-900 border border-white/5 rounded-xl text-sm text-stone-500">
                    <h4 className="font-bold text-stone-400 uppercase tracking-widest mb-2 text-xs">Quick Exit</h4>
                    <p>
                        If you need to leave Portal quickly, enable <strong>Hide Mode</strong> in Settings or use the privacy toggle on the home screen.
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

const ResourceCard = ({ title, desc, action, link }: any) => (
    <a href={link} className="block p-5 bg-stone-900 border border-stone-800 rounded-xl hover:border-rose-500/30 transition-colors group">
        <div className="flex justify-between items-start mb-2">
            <h3 className="font-medium text-stone-200">{title}</h3>
            <ExternalLink size={16} className="text-stone-600 group-hover:text-stone-400" />
        </div>
        <p className="text-sm text-stone-500 mb-4">{desc}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 text-rose-400 rounded-lg text-xs font-bold uppercase tracking-wider">
            <Phone size={12} /> {action}
        </div>
    </a>
);
