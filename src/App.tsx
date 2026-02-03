import React, { useState, useEffect } from "react";
import { Layout } from "./components/Layout";
import { TabHome } from "./components/TabHome";
import { TabSignals } from "./components/TabSignals";
import { TabLibrary } from "./components/TabLibrary";
import { Onboarding } from "./components/Onboarding";
import { useContentEngine } from "./hooks/useContentEngine";
import { motion, AnimatePresence } from "motion/react";
import { EyeOff, WifiOff } from "lucide-react";

export default function App() {
  // Application State
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<"portal" | "signals" | "library">("portal");
  const [hideMode, setHideMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  // Hook into our Content Engine
  const engine = useContentEngine();

  // User Profile & Preferences
  const [userState, setUserState] = useState({
    name: "",
    pronouns: "",
    partnerName: "",
    tonePreference: "Warm",
    currentSignal: "green",
    sparkCompleted: false,
    threadCount: 12,
    pairingCode: "",
  });

  // Online/Offline Listener
  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleOnboardingComplete = (data: any) => {
    setUserState(prev => ({ ...prev, ...data }));
    setOnboardingComplete(true);
  };

  if (!onboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="bg-stone-950 min-h-screen text-stone-200 selection:bg-indigo-500/30 font-sans antialiased overflow-hidden relative">
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <main className="h-full w-full overflow-y-auto pb-24 scrollbar-hide relative">
           {/* Offline Indicator */}
           <AnimatePresence>
             {!isOnline && (
               <motion.div 
                 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                 className="absolute top-0 left-0 w-full bg-stone-800/90 backdrop-blur-sm text-stone-400 text-[10px] font-medium uppercase tracking-widest text-center py-2 z-50 flex items-center justify-center gap-2 border-b border-white/5"
               >
                 <WifiOff size={12} />
                 Offline Mode • Changes Queued
               </motion.div>
             )}
           </AnimatePresence>

          {activeTab === "portal" && (
            <TabHome 
                userState={userState} 
                setUserState={setUserState} 
                engine={engine}
                isOnline={isOnline}
            />
          )}
          {activeTab === "signals" && (
            <TabSignals 
                userState={userState} 
                setUserState={setUserState} 
            />
          )}
          {activeTab === "library" && (
            <TabLibrary 
                userState={userState} 
                engine={engine}
                onHideMode={() => setHideMode(true)}
            />
          )}
        </main>
      </Layout>

      {/* Hide Mode Overlay */}
      <AnimatePresence>
        {hideMode && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-950 flex flex-col items-center justify-center p-8 text-center"
            onClick={() => setHideMode(false)}
          >
             <div className="w-16 h-1 bg-stone-800 rounded-full mb-8" />
             <div className="opacity-30 flex flex-col items-center gap-4">
                <EyeOff size={48} />
                <h2 className="text-xl font-medium tracking-tight">Hidden</h2>
                <p className="text-sm">Tap anywhere to return</p>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
