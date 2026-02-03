import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X, RefreshCw, Plus, User, Users, Heart, Shield, Check } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface CraftMagicProps {
  onClose: () => void;
  engine: any;
}

export const CraftMagic: React.FC<CraftMagicProps> = ({ onClose, engine }) => {
  const [mode, setMode] = useState<'solo' | 'partner'>('solo');
  const [ideas, setIdeas] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const fetchIdeas = async (newMode?: 'solo' | 'partner') => {
    setIsGenerating(true);
    try {
      const result = await engine.generateCraftMagic(newMode || mode);
      setIdeas(result);
    } catch (error) {
      console.error("Failed to fetch magic:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const handleAdd = (idea: any, index: number) => {
    engine.addMagicToAgreements(idea);
    setAddedIds(prev => new Set(prev).add(`${index}`));
    toast.success("Added to Agreements & Constellation!");
  };

  const handleModeChange = (newMode: 'solo' | 'partner') => {
    setMode(newMode);
    setAddedIds(new Set());
    fetchIdeas(newMode);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-stone-950 flex flex-col"
    >
      <header className="px-6 pt-8 pb-4 flex justify-between items-center border-b border-white/5 bg-stone-950/50 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-serif text-stone-100 flex items-center gap-2">
            <Sparkles size={20} className="text-indigo-400" />
            Craft Magic
          </h2>
          <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">AI-Powered Intentions</p>
        </div>
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-stone-400 hover:text-stone-200"
        >
          <X size={20} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Mode Selector */}
        <div className="flex p-1 bg-stone-900 rounded-xl mb-8">
          <button
            onClick={() => handleModeChange('solo')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'solo' ? "bg-stone-800 text-stone-100 shadow-lg" : "text-stone-500 hover:text-stone-400"}`}
          >
            <User size={14} /> Solo
          </button>
          <button
            onClick={() => handleModeChange('partner')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'partner' ? "bg-stone-800 text-stone-100 shadow-lg" : "text-stone-500 hover:text-stone-400"}`}
          >
            <Users size={14} /> With Partner
          </button>
        </div>

        <div className="space-y-6 relative">
          {isGenerating && (
            <div className="absolute inset-0 z-10 bg-stone-950/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw size={24} className="text-indigo-400 animate-spin" />
                <span className="text-xs text-stone-400 tracking-widest uppercase">Consulting the Stars...</span>
              </div>
            </div>
          )}

          <AnimatePresence mode="popLayout">
            {ideas.map((idea, index) => (
              <motion.div
                key={`${index}-${mode}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-stone-900/50 border border-white/5 rounded-2xl p-6 relative group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                    <Heart size={10} />
                    {idea.category}
                  </div>
                  <button
                    disabled={addedIds.has(`${index}`)}
                    onClick={() => handleAdd(idea, index)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${addedIds.has(`${index}`) ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-white/5 text-stone-400 hover:bg-white/10 border border-transparent"}`}
                  >
                    {addedIds.has(`${index}`) ? (
                      <><Check size={10} /> Added</>
                    ) : (
                      <><Plus size={10} /> Add to Library</>
                    )}
                  </button>
                </div>
                <h3 className="text-lg font-medium text-stone-100 mb-2">{idea.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed italic">
                  "{idea.idea}"
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          <button
            onClick={() => fetchIdeas()}
            disabled={isGenerating}
            className="w-full py-4 mt-4 border border-white/5 bg-white/5 rounded-2xl flex items-center justify-center gap-3 text-stone-400 hover:bg-white/10 hover:text-stone-200 transition-all active:scale-[0.98]"
          >
            <RefreshCw size={18} className={isGenerating ? "animate-spin" : ""} />
            <span className="text-sm font-medium uppercase tracking-widest">Regenerate Magic</span>
          </button>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-indigo-400" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-indigo-300 mb-1">Make it an Agreement</h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              Adding a magical idea to your Agreements transforms it into a shared ritual. It will also be logged as a "Moment" in your Constellation map.
            </p>
          </div>
        </div>
        
        {/* Safe Area Spacer */}
        <div className="h-24" />
      </div>
    </motion.div>
  );
};
