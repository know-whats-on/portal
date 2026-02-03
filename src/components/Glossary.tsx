import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Plus, X, BookA, Smile, Ban } from "lucide-react";

interface GlossaryProps {
    onBack: () => void;
}

interface Term {
    id: string;
    word: string;
    note: string;
    type: "affirm" | "avoid";
}

export const Glossary: React.FC<GlossaryProps> = ({ onBack }) => {
    const [terms, setTerms] = useState<Term[]>([
        { id: "1", word: "Partner", note: "Preferred over 'boyfriend'", type: "affirm" },
        { id: "2", word: "They/Them", note: "My pronouns", type: "affirm" },
        { id: "3", word: "Crazy", note: "Please avoid this when I'm emotional", type: "avoid" }
    ]);
    const [isAdding, setIsAdding] = useState(false);
    const [newTerm, setNewTerm] = useState({ word: "", note: "", type: "affirm" as "affirm" | "avoid" });

    const addTerm = () => {
        if (!newTerm.word) return;
        setTerms([...terms, { ...newTerm, id: Math.random().toString() }]);
        setIsAdding(false);
        setNewTerm({ word: "", note: "", type: "affirm" });
    };

    const deleteTerm = (id: string) => {
        setTerms(terms.filter(t => t.id !== id));
    };

    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="flex flex-col h-full px-5 pt-12 pb-24"
        >
            <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-serif text-stone-100 tracking-tight">
                        Glossary
                    </h1>
                </div>
                <button 
                    onClick={() => setIsAdding(true)}
                    className="w-10 h-10 rounded-full bg-stone-800 border border-white/10 flex items-center justify-center text-stone-200 hover:bg-stone-700"
                >
                    <Plus size={20} />
                </button>
            </header>

            <div className="flex-1 overflow-y-auto space-y-6">
                {/* Affirming Terms */}
                <section>
                    <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Smile size={12} className="text-emerald-500" /> Affirming Terms
                    </h3>
                    <div className="space-y-3">
                        {terms.filter(t => t.type === "affirm").map(term => (
                            <TermCard key={term.id} term={term} onDelete={() => deleteTerm(term.id)} />
                        ))}
                        {terms.filter(t => t.type === "affirm").length === 0 && (
                            <div className="p-4 rounded-xl border border-dashed border-white/10 text-stone-600 text-sm text-center">
                                Add pronouns, pet names, or words that feel good.
                            </div>
                        )}
                    </div>
                </section>

                {/* Avoid List */}
                <section>
                    <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Ban size={12} className="text-rose-500" /> Words to Avoid
                    </h3>
                     <div className="space-y-3">
                        {terms.filter(t => t.type === "avoid").map(term => (
                            <TermCard key={term.id} term={term} onDelete={() => deleteTerm(term.id)} />
                        ))}
                         {terms.filter(t => t.type === "avoid").length === 0 && (
                            <div className="p-4 rounded-xl border border-dashed border-white/10 text-stone-600 text-sm text-center">
                                Add words that trigger or hurt (e.g. "calm down").
                            </div>
                        )}
                    </div>
                </section>
            </div>

            {/* Add Modal */}
            <AnimatePresence>
                {isAdding && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-6"
                    >
                        <motion.div 
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            className="w-full max-w-sm bg-stone-900 border border-white/10 rounded-2xl p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-medium text-stone-100">Add Term</h3>
                                <button onClick={() => setIsAdding(false)}><X size={20} className="text-stone-500" /></button>
                            </div>

                            <div className="flex bg-stone-950 rounded-lg p-1 mb-6 border border-white/5">
                                <button 
                                    onClick={() => setNewTerm({...newTerm, type: "affirm"})}
                                    className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors ${newTerm.type === "affirm" ? "bg-emerald-500/20 text-emerald-400" : "text-stone-500 hover:text-stone-300"}`}
                                >
                                    Affirming
                                </button>
                                <button 
                                    onClick={() => setNewTerm({...newTerm, type: "avoid"})}
                                    className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors ${newTerm.type === "avoid" ? "bg-rose-500/20 text-rose-400" : "text-stone-500 hover:text-stone-300"}`}
                                >
                                    Avoid
                                </button>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">Word / Phrase</label>
                                    <input 
                                        value={newTerm.word}
                                        onChange={(e) => setNewTerm({...newTerm, word: e.target.value})}
                                        className="w-full bg-stone-950 border border-white/10 p-3 rounded-xl text-stone-200 focus:border-indigo-500 outline-none"
                                        placeholder="e.g. They/Them"
                                        autoFocus
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-stone-500 uppercase tracking-wide block mb-1">Context (Optional)</label>
                                    <input 
                                        value={newTerm.note}
                                        onChange={(e) => setNewTerm({...newTerm, note: e.target.value})}
                                        className="w-full bg-stone-950 border border-white/10 p-3 rounded-xl text-stone-200 focus:border-indigo-500 outline-none"
                                        placeholder="e.g. Only use with family"
                                    />
                                </div>
                            </div>

                            <button 
                                onClick={addTerm}
                                disabled={!newTerm.word}
                                className={`w-full py-3 rounded-xl font-medium transition-all ${newTerm.word ? "bg-stone-100 text-stone-900 hover:bg-white" : "bg-stone-800 text-stone-600"}`}
                            >
                                Save Term
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const TermCard = ({ term, onDelete }: { term: Term; onDelete: () => void }) => (
    <div className="flex items-center justify-between p-4 bg-stone-900 border border-white/5 rounded-xl group">
        <div>
            <div className="text-stone-200 font-medium">{term.word}</div>
            {term.note && <div className="text-xs text-stone-500 mt-0.5">{term.note}</div>}
        </div>
        <button onClick={onDelete} className="p-2 text-stone-600 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
            <X size={16} />
        </button>
    </div>
);
