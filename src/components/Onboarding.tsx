import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X, Sparkles, Signal, Wrench, Shield, Lock, Users, Copy, Check, CheckCircle2, Circle, Share2 } from "lucide-react";
import { Step1Banner } from "./onboarding/Step1Banner";
import { Step2Banner } from "./onboarding/Step2Banner";
import { Step3Banner } from "./onboarding/Step3Banner";

interface OnboardingProps {
  onComplete: (data: any) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [privacyMode, setPrivacyMode] = useState<"localOnly" | "shareLater">("localOnly");
  const [pairingChoice, setPairingChoice] = useState<"generate" | "enter" | "solo" | null>(null);
  const [pairingCode, setPairingCode] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [codeCopied, setCodeCopied] = useState(false);
  const [showSkipConfirm, setShowSkipConfirm] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showEnterModal, setShowEnterModal] = useState(false);
  const [pairingSuccess, setPairingSuccess] = useState(false);
  const [pairingError, setPairingError] = useState("");
  const [partnerLabel, setPartnerLabel] = useState("");
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      completeOnboarding();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSkip = () => {
    setShowSkipConfirm(true);
  };

  const confirmSkip = () => {
    setShowSkipConfirm(false);
    const data = {
      name: name || "You",
      pronouns: "",
      partnerName: "",
      tonePreference: "Warm",
      privacyMode: "localOnly",
      pairingCode: "",
      enteredCode: "",
      isPaired: false,
      showFirstSparkTooltip: true,
      skipped: true, // Flag to show skip card
    };
    
    localStorage.setItem("portal_onboardingComplete", "true");
    localStorage.setItem("portal_privacyMode", "localOnly");
    onComplete(data);
  };

  const cancelSkip = () => {
    setShowSkipConfirm(false);
  };

  const completeOnboarding = () => {
    const data = {
      name: name || "You",
      pronouns: "",
      partnerName: partnerLabel || "Partner",
      tonePreference: "Warm",
      privacyMode,
      pairingCode: pairingChoice === "generate" ? pairingCode : "",
      enteredCode: pairingChoice === "enter" ? enteredCode : "",
      isPaired: pairingSuccess || (pairingChoice === "generate" && pairingCode.length > 0),
      showFirstSparkTooltip: true, // Flag to show tooltip on first Spark
    };

    // Mark onboarding as complete
    localStorage.setItem("portal_onboardingComplete", "true");
    localStorage.setItem("portal_privacyMode", privacyMode);
    localStorage.setItem("portal_isPaired", String(data.isPaired));
    
    // Pass data to app - app will auto-focus on Spark card
    onComplete(data);
  };

  const generatePairingCode = () => {
    // Generate a simple 6-8 character code (format: ABC-DEF or ABC-D4)
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // excluding confusing letters
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const code =
      letters.charAt(Math.floor(Math.random() * letters.length)) +
      letters.charAt(Math.floor(Math.random() * letters.length)) +
      letters.charAt(Math.floor(Math.random() * letters.length)) +
      "-" +
      chars.charAt(Math.floor(Math.random() * chars.length)) +
      chars.charAt(Math.floor(Math.random() * chars.length)) +
      chars.charAt(Math.floor(Math.random() * chars.length));
    setPairingCode(code);
    setPairingChoice("generate");
    setShowGenerateModal(true);
  };

  const handleGenerateCode = () => {
    generatePairingCode();
  };

  const handleEnterCode = () => {
    setShowEnterModal(true);
    setPairingChoice("enter");
  };

  const handleSoloMode = () => {
    setPairingChoice("solo");
    completeOnboarding();
  };

  const handlePairConnect = () => {
    // Check if offline
    if (!isOnline) {
      setPairingError("You're offline. Try pairing when you're back online.");
      return;
    }
    
    // Simulate pairing validation (in real app, this would verify with backend)
    if (enteredCode.length >= 6) {
      setPairingSuccess(true);
      setPairingError("");
      // Wait for animation then proceed to complete
      setTimeout(() => {
        setShowEnterModal(false);
        // Complete onboarding - will navigate to app with first Spark
        completeOnboarding();
      }, 1800);
    } else {
      setPairingError("Couldn't connect. Try again or pair later.");
    }
  };

  const handleCompleteGenerate = () => {
    setShowGenerateModal(false);
    completeOnboarding();
  };

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(pairingCode);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Portal Pairing Code",
          text: `Join me on Portal: ${pairingCode}`,
        });
      } catch (err) {
        // User cancelled share or error occurred
        console.log("Share cancelled");
      }
    } else {
      // Fallback to copy
      copyCodeToClipboard();
    }
  };

  return (
    <div className="h-full bg-stone-950 flex flex-col relative overflow-hidden">
      {/* Background layers - galaxy aesthetic */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(139, 92, 246, 0.06) 0%, transparent 50%)",
        }}
      />

      {/* Constellation dots background */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-0.5 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      )}

      {/* Progress indicator - ALL STEPS */}
      <div className="w-full px-6 pt-6 pb-3 relative z-10">
        <div className="w-full max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  s <= step ? "bg-indigo-500" : "bg-stone-800"
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between">
            <span className="text-[10px] text-stone-600 uppercase tracking-widest">
              Step {step} of 3
            </span>
            {step < 3 && (
              <button
                onClick={handleSkip}
                className="text-[10px] text-stone-500 uppercase tracking-widest hover:text-stone-300 transition-colors"
              >
                Skip
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content - Fixed height, no scroll */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          {/* STEP 1: VALUE */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full flex flex-col"
            >
              {/* Banner - Fixed proportion */}
              <motion.div
                className="w-full relative flex-shrink-0"
                style={{ height: "35vh", minHeight: "200px", maxHeight: "300px" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                role="img"
                aria-label="Two constellations connected by a glowing thread in deep space"
              >
                <Step1Banner />
              </motion.div>

              {/* Content section */}
              <div className="flex-1 flex flex-col px-6 py-6 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <h1 className="text-2xl font-serif text-stone-100 text-center mb-2 leading-snug">
                    Open the Portal.
                  </h1>
                  <p className="text-stone-400 text-sm text-center leading-relaxed mb-6 max-w-xs mx-auto">
                    Daily micro-moments for clarity, closeness, and calm.
                  </p>
                </motion.div>

                {/* Three micro bullets */}
                <motion.div
                  className="flex justify-center gap-8 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <MicroBullet icon={<Sparkles size={16} className="text-amber-400" />} label="Daily prompt" />
                  <MicroBullet icon={<Signal size={16} className="text-cyan-400" />} label="Boundaries" />
                  <MicroBullet icon={<Wrench size={16} className="text-white" />} label="Reset gently" />
                </motion.div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action button - CONSISTENT PLACEMENT */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                >
                  <button
                    onClick={handleNext}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white rounded-full font-medium transition-all shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: PRIVACY */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full flex flex-col"
            >
              {/* Banner - Fixed proportion */}
              <motion.div
                className="w-full relative flex-shrink-0"
                style={{ height: "35vh", minHeight: "200px", maxHeight: "300px" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                role="img"
                aria-label="Sealed portal ring with elegant geometric lock pattern"
              >
                <Step2Banner />
              </motion.div>

              {/* Content section */}
              <div className="flex-1 flex flex-col px-6 py-6 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-serif text-stone-100 text-center mb-2 leading-snug">
                    A Portal you control.
                  </h2>
                  <p className="text-stone-400 text-sm text-center leading-relaxed mb-6 max-w-xs mx-auto">
                    Local-first. Share only what you choose.
                  </p>
                </motion.div>

                {/* Privacy mode choice */}
                <motion.div
                  className="space-y-3 mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  {/* Local-only (recommended) */}
                  <button
                    onClick={() => setPrivacyMode("localOnly")}
                    className={`w-full p-4 rounded-xl border transition-all text-left ${
                      privacyMode === "localOnly"
                        ? "bg-emerald-500/10 border-emerald-500/40"
                        : "bg-stone-900/50 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {privacyMode === "localOnly" ? (
                          <CheckCircle2 size={20} className="text-emerald-400" />
                        ) : (
                          <Circle size={20} className="text-stone-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-stone-200">
                            Local-only
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 uppercase tracking-wider">
                            Recommended
                          </span>
                        </div>
                        <p className="text-xs text-stone-500">Nothing leaves your device.</p>
                      </div>
                    </div>
                  </button>

                  {/* Enable sharing later */}
                  <button
                    onClick={() => setPrivacyMode("shareLater")}
                    className={`w-full p-4 rounded-xl border transition-all text-left ${
                      privacyMode === "shareLater"
                        ? "bg-indigo-500/10 border-indigo-500/40"
                        : "bg-stone-900/50 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {privacyMode === "shareLater" ? (
                          <CheckCircle2 size={20} className="text-indigo-400" />
                        ) : (
                          <Circle size={20} className="text-stone-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-stone-200 mb-1">
                          Enable sharing later
                        </div>
                        <p className="text-xs text-stone-500">You can pair when you're ready.</p>
                      </div>
                    </div>
                  </button>
                </motion.div>

                {/* Helper note */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                  className="mb-4"
                >
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={privacyMode}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-xs text-stone-500 text-center leading-relaxed"
                    >
                      {privacyMode === "localOnly" ? (
                        <>
                          Notifications hide content by default.{" "}
                          <span className="text-stone-400">
                            You can change this in Settings.
                          </span>
                        </>
                      ) : (
                        <>
                          Pairing happens in Step 3.{" "}
                          <span className="text-stone-400">
                            You can always skip and enable later.
                          </span>
                        </>
                      )}
                    </motion.p>
                  </AnimatePresence>
                </motion.div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action buttons - CONSISTENT PLACEMENT */}
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  <button
                    onClick={handleBack}
                    className="px-6 py-4 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-full font-medium transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white rounded-full font-medium transition-all shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PAIRING */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full flex flex-col"
            >
              {/* Banner - Fixed proportion - SAME AS STEP 1 */}
              <motion.div
                className="w-full relative flex-shrink-0"
                style={{ height: "35vh", minHeight: "200px", maxHeight: "300px" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                role="img"
                aria-label="Two constellations drifting closer with a forming connection thread"
              >
                <Step3Banner />
              </motion.div>

              {/* Content section */}
              <div className="flex-1 flex flex-col px-6 py-6 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-serif text-stone-100 text-center mb-2 leading-snug">
                    Link your constellations.
                  </h2>
                  <p className="text-stone-400 text-sm text-center leading-relaxed mb-6 max-w-xs mx-auto">
                    Pair with a code. Start solo anytime.
                  </p>
                </motion.div>

                {/* Two large action cards */}
                <motion.div
                  className="space-y-3 mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <button
                    onClick={handleGenerateCode}
                    className="w-full p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/30 hover:border-indigo-500/50 transition-all text-left group"
                    aria-label="Generate pairing code to share with your partner"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-9 h-9 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <Users size={16} className="text-indigo-400" />
                      </div>
                      <span className="font-medium text-stone-100">Generate code</span>
                    </div>
                    <p className="text-xs text-stone-500 pl-12">
                      Share a code with your partner.
                    </p>
                  </button>

                  <button
                    onClick={handleEnterCode}
                    className="w-full p-4 rounded-2xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/30 hover:border-violet-500/50 transition-all text-left group"
                    aria-label="Enter pairing code from your partner"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-9 h-9 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                        <Signal size={16} className="text-violet-400" />
                      </div>
                      <span className="font-medium text-stone-100">Enter code</span>
                    </div>
                    <p className="text-xs text-stone-500 pl-12">
                      Enter the code they send you.
                    </p>
                  </button>
                </motion.div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action buttons - CONSISTENT PLACEMENT */}
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  <button
                    onClick={handleBack}
                    className="px-6 py-4 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-full font-medium transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSoloMode}
                    className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white rounded-full font-medium transition-all shadow-lg shadow-indigo-900/40"
                  >
                    Use solo
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-4 text-center relative z-10">
        <p className="text-[10px] text-stone-600 uppercase tracking-widest">
          Portal • Privacy-First Connection
        </p>
      </div>

      {/* Generate Code Modal */}
      <AnimatePresence>
        {showGenerateModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGenerateModal(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal Sheet */}
            <motion.div
              className="relative bg-stone-900 border-t sm:border border-white/10 rounded-t-3xl sm:rounded-2xl p-6 w-full sm:max-w-md sm:w-full shadow-2xl"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drag handle (mobile) */}
              <div className="w-12 h-1 bg-stone-700 rounded-full mx-auto mb-6 sm:hidden" />

              <h3 className="text-lg font-serif text-stone-100 mb-2 text-center">
                Your pairing code
              </h3>
              <p className="text-xs text-stone-500 mb-6 text-center">
                Share this with your partner
              </p>

              {/* Code display */}
              <div className="p-6 bg-indigo-500/10 rounded-2xl border border-indigo-500/30 text-center mb-6">
                <div className="text-4xl font-mono text-stone-100 tracking-[0.3em] mb-1 select-all">
                  {pairingCode}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-4">
                <button
                  onClick={copyCodeToClipboard}
                  className="flex-1 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-full font-medium transition-all flex items-center justify-center gap-2"
                >
                  {codeCopied ? (
                    <>
                      <Check size={16} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy code
                    </>
                  )}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Share2 size={16} /> Share
                </button>
              </div>

              <p className="text-xs text-stone-500 text-center leading-relaxed mb-4">
                Pairing shares only what you choose.
              </p>

              <button
                onClick={handleCompleteGenerate}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all"
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enter Code Modal */}
      <AnimatePresence>
        {showEnterModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !pairingSuccess && setShowEnterModal(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal Sheet */}
            <motion.div
              className="relative bg-stone-900 border-t sm:border border-white/10 rounded-t-3xl sm:rounded-2xl p-6 w-full sm:max-w-md sm:w-full shadow-2xl"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drag handle (mobile) */}
              <div className="w-12 h-1 bg-stone-700 rounded-full mx-auto mb-6 sm:hidden" />

              {!pairingSuccess ? (
                <>
                  <h3 className="text-lg font-serif text-stone-100 mb-2 text-center">
                    Enter pairing code
                  </h3>
                  <p className="text-xs text-stone-500 mb-6 text-center">
                    Enter the code your partner shared
                  </p>

                  {/* Code input */}
                  <input
                    type="text"
                    value={enteredCode}
                    onChange={(e) => {
                      setEnteredCode(e.target.value.toUpperCase());
                      setPairingError("");
                    }}
                    placeholder="ABC-DEF"
                    className="w-full p-4 bg-stone-800 border border-white/10 rounded-xl text-stone-100 text-center text-2xl font-mono tracking-[0.2em] mb-4 focus:outline-none focus:border-indigo-500/50"
                    maxLength={7}
                  />

                  {pairingError && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-400 text-center mb-4"
                    >
                      {pairingError}
                    </motion.p>
                  )}

                  <p className="text-xs text-stone-500 text-center leading-relaxed mb-6">
                    You can pair later in Settings.
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowEnterModal(false)}
                      className="flex-1 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-full font-medium transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handlePairConnect}
                      disabled={enteredCode.length < 6}
                      className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-stone-800 disabled:text-stone-500 text-white rounded-full font-medium transition-all"
                    >
                      Connect
                    </button>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <CheckCircle2 size={32} className="text-emerald-400" />
                  </motion.div>
                  <h3 className="text-lg font-serif text-stone-100 mb-2">
                    Constellations linked!
                  </h3>
                  <p className="text-sm text-stone-400">
                    Opening your Portal...
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Confirmation Modal */}
      <AnimatePresence>
        {showSkipConfirm && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={cancelSkip} />

            {/* Modal */}
            <motion.div
              className="relative bg-stone-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <h3 className="text-lg font-serif text-stone-100 mb-2 text-center">
                Skip onboarding?
              </h3>
              <p className="text-sm text-stone-400 text-center mb-6 leading-relaxed">
                You can always set up pairing and privacy settings later.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={cancelSkip}
                  className="flex-1 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-full font-medium transition-all"
                >
                  Continue setup
                </button>
                <button
                  onClick={confirmSkip}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all"
                >
                  Skip
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Micro bullet component
const MicroBullet: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
      {icon}
    </div>
    <span className="text-[10px] text-stone-500 uppercase tracking-wider">{label}</span>
  </div>
);
