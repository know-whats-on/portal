import React from "react";
import { Sparkles, Radio, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: "portal" | "signals" | "library";
  setActiveTab: (tab: "portal" | "signals" | "library") => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative bg-stone-950 shadow-2xl overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[100px]" />
      </div>

      {/* Content Area */}
      <div className="flex-1 z-10 relative flex flex-col h-full overflow-hidden">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="z-20 absolute bottom-0 left-0 w-full bg-stone-950/80 backdrop-blur-xl border-t border-white/5 pb-safe pt-2">
        <div className="flex justify-around items-center h-16 px-4">
          <NavButton 
            isActive={activeTab === "portal"} 
            onClick={() => setActiveTab("portal")}
            icon={<Sparkles size={22} />}
            label="Portal"
          />
          <NavButton 
            isActive={activeTab === "signals"} 
            onClick={() => setActiveTab("signals")}
            icon={<Radio size={22} />}
            label="Signals"
          />
          <NavButton 
            isActive={activeTab === "library"} 
            onClick={() => setActiveTab("library")}
            icon={<BookOpen size={22} />}
            label="Library"
          />
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ isActive, onClick, icon, label }: { isActive: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center space-y-1 w-16 transition-all duration-300 ${isActive ? "text-indigo-300" : "text-stone-500 hover:text-stone-400"}`}
    >
      <div className={`relative p-1.5 rounded-xl transition-all duration-500 ${isActive ? "bg-white/5 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)]" : ""}`}>
        {icon}
        {isActive && (
          <motion.div 
            layoutId="nav-glow"
            className="absolute inset-0 rounded-xl bg-indigo-400/20 blur-sm"
            initial={false}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </div>
      <span className="text-[10px] font-medium tracking-wide opacity-90">{label}</span>
    </button>
  );
};
