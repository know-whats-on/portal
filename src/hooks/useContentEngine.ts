import { useState, useMemo, useEffect } from 'react';
import { PROMPTS, Prompt, PromptCategory } from '../data/prompts';
import { Charm, Agreement, Moment } from '../data/schema';

// Helper to check if a category is "Safe" for Hard Day Mode
const isHardDaySafeCategory = (cat: PromptCategory) => {
    return ["Soft Start", "Appreciation", "Lightness", "Signals"].includes(cat);
};

export const useContentEngine = () => {
  const [hardDayMode, setHardDayMode] = useState(false);
  const [currentPromptId, setCurrentPromptId] = useState<string>(PROMPTS[0].id);
  
  // Persistence
  const [savedQueue, setSavedQueue] = useState<Prompt[]>([]);
  const [charms, setCharms] = useState<Charm[]>([]);
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);
  
  // Settings
  const [disabledCategories, setDisabledCategories] = useState<string[]>([]);
  const [blockedPromptIds, setBlockedPromptIds] = useState<string[]>([]);
  const [seenHistory, setSeenHistory] = useState<{id: string, timestamp: number}[]>([]);

  // 1. FILTER LOGIC
  const availablePrompts = useMemo(() => {
    return PROMPTS.filter(p => {
        // Blocked?
        if (blockedPromptIds.includes(p.id)) return false;
        
        // Disabled Category?
        if (disabledCategories.includes(p.category)) return false;

        // Hard Day Mode?
        if (hardDayMode) {
            // Must be flagged safe OR be in a safe category
            return p.isHardDaySafe || isHardDaySafeCategory(p.category);
        }

        return true;
    });
  }, [hardDayMode, disabledCategories, blockedPromptIds]);

  // 2. SELECTION ALGORITHM
  const pickNewPrompt = (retryCount = 0): string => {
      if (availablePrompts.length === 0) return PROMPTS[0].id; // Fallback

      // Simple randomization for MVP, weighted by "not recently seen"
      // In a real app, this would check the 'seenHistory' 21-day cooldown
      const candidates = availablePrompts.filter(p => {
          const lastSeen = seenHistory.find(h => h.id === p.id);
          if (!lastSeen) return true;
          // 21 days in ms = 1814400000
          const cooldown = 1814400000; 
          return (Date.now() - lastSeen.timestamp) > cooldown;
      });

      const pool = candidates.length > 0 ? candidates : availablePrompts;
      const random = pool[Math.floor(Math.random() * pool.length)];
      return random.id;
  };

  // Initial load
  useEffect(() => {
      if (!currentPromptId) {
          setCurrentPromptId(pickNewPrompt());
      }
  }, []);

  const currentPrompt = PROMPTS.find(p => p.id === currentPromptId) || PROMPTS[0];

  const nextPrompt = () => {
    const newId = pickNewPrompt();
    setCurrentPromptId(newId);
    setSeenHistory(prev => [...prev, { id: newId, timestamp: Date.now() }]);
  };

  const toggleCategory = (category: string) => {
    if (disabledCategories.includes(category)) {
      setDisabledCategories(prev => prev.filter(c => c !== category));
    } else {
      setDisabledCategories(prev => [...prev, category]);
    }
  };

  const reportPrompt = (promptId: string, reason: string) => {
      console.log(`Reported prompt ${promptId}: ${reason}`);
      setBlockedPromptIds(prev => [...prev, promptId]);
      nextPrompt(); // Immediately switch
  };

  // Standard Actions
  const isCategoryEnabled = (category: string) => !disabledCategories.includes(category);

  const saveForLater = (prompt: Prompt) => {
    if (!savedQueue.find(p => p.id === prompt.id)) {
      setSavedQueue(prev => [...prev, prompt]);
    }
    nextPrompt();
  };

  const toggleCharm = (prompt: Prompt, type: "private" | "shared" = "private") => {
    const exists = charms.find(c => c.sourcePromptId === prompt.id);
    if (exists) {
      setCharms(prev => prev.filter(c => c.sourcePromptId !== prompt.id));
    } else {
      const newCharm: Charm = {
        charmId: Math.random().toString(36).substr(2, 9),
        sourcePromptId: prompt.id,
        promptText: prompt.text,
        visibility: type,
        pinnedToHome: false,
        createdAt: Date.now(),
        type: "spark"
      };
      setCharms(prev => [...prev, newCharm]);
    }
  };

  const addAgreement = (title: string, rule: string, breakProtocol: string, category: any) => {
    const newAgreement: Agreement = {
        agreementId: Math.random().toString(36).substr(2, 9),
        title,
        ruleSentence: rule,
        whenBrokenPlan: breakProtocol,
        category,
        visibility: 'shared',
        createdAt: Date.now()
    };
    setAgreements(prev => [...prev, newAgreement]);
  };

  const isCharm = (promptId: string) => !!charms.find(c => c.sourcePromptId === promptId);
  const logMoment = (moment: Moment) => setMoments(prev => [...prev, moment]);

  return {
    hardDayMode,
    setHardDayMode,
    currentPrompt,
    nextPrompt,
    saveForLater,
    savedQueue,
    charms,
    toggleCharm,
    isCharm,
    agreements,
    addAgreement,
    moments,
    logMoment,
    toggleCategory,
    isCategoryEnabled,
    reportPrompt
  };
};
