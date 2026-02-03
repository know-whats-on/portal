import { useState, useMemo, useEffect } from 'react';
import { PROMPTS, Prompt, PromptCategory } from '../data/prompts';
import { Charm, Agreement, Moment, Visibility } from '../data/schema';

// Helper to check if a category is "Safe" for Hard Day Mode
const isHardDaySafeCategory = (cat: PromptCategory) => {
    return ["Soft Start", "Appreciation", "Lightness", "Signals"].includes(cat);
};

export const useContentEngine = () => {
  // Load from localStorage on init
  const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch {
      return defaultValue;
    }
  };

  const [hardDayMode, setHardDayMode] = useState(() => loadFromStorage('portal_hardDayMode', false));
  const [currentPromptId, setCurrentPromptId] = useState<string>(() => loadFromStorage('portal_currentPromptId', PROMPTS[0].id));
  
  // Persistence
  const [savedQueue, setSavedQueue] = useState<Prompt[]>(() => loadFromStorage('portal_savedQueue', []));
  const [charms, setCharms] = useState<Charm[]>(() => loadFromStorage('portal_charms', []));
  const [agreements, setAgreements] = useState<Agreement[]>(() => loadFromStorage('portal_agreements', []));
  const [moments, setMoments] = useState<Moment[]>(() => loadFromStorage('portal_moments', []));
  
  // Settings
  const [disabledCategories, setDisabledCategories] = useState<string[]>(() => loadFromStorage('portal_disabledCategories', []));
  const [blockedPromptIds, setBlockedPromptIds] = useState<string[]>(() => loadFromStorage('portal_blockedPromptIds', []));
  const [seenHistory, setSeenHistory] = useState<{id: string, timestamp: number}[]>(() => loadFromStorage('portal_seenHistory', []));
  const [aiGeneratedPrompts, setAiGeneratedPrompts] = useState<Prompt[]>(() => loadFromStorage('portal_aiPrompts', []));

  // 1. FILTER LOGIC
  const availablePrompts = useMemo(() => {
    // Combine base prompts with AI-generated ones
    const allPrompts = [...PROMPTS, ...aiGeneratedPrompts];
    
    return allPrompts.filter(p => {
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
  }, [hardDayMode, disabledCategories, blockedPromptIds, aiGeneratedPrompts]);

  // 2. SELECTION ALGORITHM
  const pickNewPrompt = (retryCount = 0): string => {
      if (availablePrompts.length === 0) return PROMPTS[0].id; // Fallback

      const candidates = availablePrompts.filter(p => {
          const lastSeen = seenHistory.find(h => h.id === p.id);
          if (!lastSeen) return true;
          // 21 days cooldown
          const cooldown = 1814400000; 
          return (Date.now() - lastSeen.timestamp) > cooldown;
      });

      const pool = candidates.length > 0 ? candidates : availablePrompts;
      const random = pool[Math.floor(Math.random() * pool.length)];
      return random.id;
  };

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('portal_hardDayMode', JSON.stringify(hardDayMode));
  }, [hardDayMode]);

  useEffect(() => {
    localStorage.setItem('portal_currentPromptId', JSON.stringify(currentPromptId));
  }, [currentPromptId]);

  useEffect(() => {
    localStorage.setItem('portal_savedQueue', JSON.stringify(savedQueue));
  }, [savedQueue]);

  useEffect(() => {
    localStorage.setItem('portal_charms', JSON.stringify(charms));
  }, [charms]);

  useEffect(() => {
    localStorage.setItem('portal_agreements', JSON.stringify(agreements));
  }, [agreements]);

  useEffect(() => {
    localStorage.setItem('portal_moments', JSON.stringify(moments));
  }, [moments]);

  useEffect(() => {
    localStorage.setItem('portal_disabledCategories', JSON.stringify(disabledCategories));
  }, [disabledCategories]);

  useEffect(() => {
    localStorage.setItem('portal_blockedPromptIds', JSON.stringify(blockedPromptIds));
  }, [blockedPromptIds]);

  useEffect(() => {
    localStorage.setItem('portal_seenHistory', JSON.stringify(seenHistory));
  }, [seenHistory]);

  useEffect(() => {
    localStorage.setItem('portal_aiPrompts', JSON.stringify(aiGeneratedPrompts));
  }, [aiGeneratedPrompts]);

  // Initial load
  useEffect(() => {
      if (!currentPromptId) {
          setCurrentPromptId(pickNewPrompt());
      }
  }, []);

  const currentPrompt = [...PROMPTS, ...aiGeneratedPrompts].find(p => p.id === currentPromptId) || PROMPTS[0];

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
      setBlockedPromptIds(prev => [...prev, promptId]);
      nextPrompt(); 
  };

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
  
  const logMoment = (type: Moment['type'], payload: Moment['payload'], visibility: Visibility = 'shared') => {
    const newMoment: Moment = {
      momentId: Math.random().toString(36).substr(2, 9),
      type,
      createdAt: Date.now(),
      authorId: 'user-solo',
      visibility,
      payload,
      status: 'sent'
    };
    setMoments(prev => [...prev, newMoment]);
  };

  const wipeAllData = () => {
    setHardDayMode(false);
    setCurrentPromptId(PROMPTS[0].id);
    setSavedQueue([]);
    setCharms([]);
    setAgreements([]);
    setMoments([]);
    setDisabledCategories([]);
    setBlockedPromptIds([]);
    setSeenHistory([]);
    setAiGeneratedPrompts([]);
    
    // Clear ALL portal-prefixed localStorage
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('portal_')) {
        localStorage.removeItem(key);
      }
    });
  };

  const exportData = () => {
    const data = {
      hardDayMode,
      currentPromptId,
      savedQueue,
      charms,
      agreements,
      moments,
      disabledCategories,
      blockedPromptIds,
      seenHistory,
      aiGeneratedPrompts,
      userState: {
        name: localStorage.getItem('portal_userName'),
        partnerName: localStorage.getItem('portal_partnerName'),
        onboardingComplete: localStorage.getItem('portal_onboardingComplete')
      }
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portal-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonData: string) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.hardDayMode !== undefined) setHardDayMode(data.hardDayMode);
      if (data.currentPromptId) setCurrentPromptId(data.currentPromptId);
      if (data.savedQueue) setSavedQueue(data.savedQueue);
      if (data.charms) setCharms(data.charms);
      if (data.agreements) setAgreements(data.agreements);
      if (data.moments) setMoments(data.moments);
      if (data.disabledCategories) setDisabledCategories(data.disabledCategories);
      if (data.blockedPromptIds) setBlockedPromptIds(data.blockedPromptIds);
      if (data.seenHistory) setSeenHistory(data.seenHistory);
      if (data.aiGeneratedPrompts) setAiGeneratedPrompts(data.aiGeneratedPrompts);
      
      if (data.userState) {
        if (data.userState.name) localStorage.setItem('portal_userName', data.userState.name);
        if (data.userState.partnerName) localStorage.setItem('portal_partnerName', data.userState.partnerName);
        if (data.userState.onboardingComplete) localStorage.setItem('portal_onboardingComplete', data.userState.onboardingComplete);
      }
      return true;
    } catch (e) {
      console.error("Import failed", e);
      return false;
    }
  };

  const stats = useMemo(() => {
    return {
      charms: charms.length,
      agreements: agreements.length,
      sparks: moments.filter(m => m.type === 'spark').length,
      debriefs: moments.filter(m => m.type === 'debrief').length,
      repairs: moments.filter(m => m.type === 'repair').length,
      signals: moments.filter(m => m.type === 'signal').length
    };
  }, [charms, agreements, moments]);

  const generateNewPrompt = async (): Promise<Prompt | null> => {
    try {
      const promptTemplates = {
        "Soft Start": [
          "For me, a gentle way to start the day together is...",
          "When I'm feeling vulnerable, I appreciate when you...",
          "One small ritual that makes me feel connected is...",
          "For me, feeling seen by you looks like...",
          "A quiet moment I cherish with you is...",
          "When I need reassurance, for me that sounds like...",
          "For me, comfort in hard times means...",
          "One way you help me feel grounded is..."
        ],
        "Translation": [
          "When I say I'm 'tired,' for me that usually means...",
          "For me, needing 'alone time' looks like...",
          "When I go quiet, for me it means...",
          "For me, showing love looks like...",
          "When I say 'I'm fine,' for me that actually means...",
          "For me, feeling heard means you...",
          "When I need support, for me that looks like...",
          "For me, expressing frustration sounds like..."
        ],
        "Culture Compass": [
          "For me, family gatherings feel most comfortable when...",
          "One tradition from my background I want to share is...",
          "For me, feeling culturally understood means...",
          "A cultural value I hold dear is...",
          "For me, celebrating special occasions looks like...",
          "One way my upbringing shapes how I show care is...",
          "For me, navigating differences in our backgrounds means...",
          "A cultural practice that brings me peace is..."
        ],
        "Tiny Traditions": [
          "One small ritual I'd love us to create is...",
          "For me, marking the end of the week could look like...",
          "A tiny celebration I wish we had is...",
          "For me, a perfect ordinary evening includes...",
          "One small tradition that would make me smile is...",
          "For me, a moment of connection each day could be...",
          "A simple ritual that would help me feel closer is...",
          "For me, creating our own tradition means..."
        ],
        "Two-Min Debrief": [
          "One thing from today I'm carrying with me is...",
          "For me, the hardest part of today was...",
          "Something I appreciated about today was...",
          "For me, what I need most right now is...",
          "One thing I'm looking forward to tomorrow is...",
          "For me, the best moment today was...",
          "Something on my mind lately is...",
          "For me, today felt..."
        ],
        "Signals": [
          "When I need space, for me the best signal would be...",
          "For me, showing I'm available to talk could look like...",
          "A gentle way to let you know I'm overwhelmed is...",
          "For me, signaling I need affection could be...",
          "When I'm at capacity, for me it helps if you...",
          "For me, a sign I'm ready to reconnect is...",
          "A way I could signal I need support is...",
          "For me, showing I'm listening looks like..."
        ],
        "Appreciation": [
          "One thing you do that makes my day easier is...",
          "For me, I feel most appreciated when you...",
          "A small gesture you make that means a lot is...",
          "For me, something you do that I don't say thank you for enough is...",
          "One way you show up for me is...",
          "For me, I feel loved when you...",
          "Something about you I'm grateful for today is...",
          "For me, you make life better by..."
        ],
        "Context": [
          "For me, understanding my day requires knowing...",
          "One thing about my past that shapes how I react is...",
          "For me, this situation is hard because...",
          "Something in my background that affects how I see this is...",
          "For me, what makes this sensitive is...",
          "One experience that influences how I feel about this is...",
          "For me, the bigger picture here is...",
          "Something I'm navigating right now is..."
        ],
        "Repair": [
          "For me, moving forward after a conflict means...",
          "When I'm hurt, for me healing looks like...",
          "One thing that would help me let this go is...",
          "For me, rebuilding trust means...",
          "A way we could repair this is...",
          "For me, what I need to hear right now is...",
          "One step toward resolution for me would be...",
          "For me, feeling okay again means..."
        ],
        "Lightness": [
          "One thing that never fails to make me laugh is...",
          "For me, a perfect silly moment with you would be...",
          "Something ridiculous that brings me joy is...",
          "For me, playfulness looks like...",
          "One way we could add more fun to our day is...",
          "For me, a moment of lightness I need is...",
          "Something that makes me smile about us is...",
          "For me, joy in ordinary moments means..."
        ]
      };

      const categories: PromptCategory[] = Object.keys(promptTemplates) as PromptCategory[];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      const templates = promptTemplates[randomCategory];
      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

      await new Promise(resolve => setTimeout(resolve, 1200));

      const newPrompt: Prompt = {
        id: `generated-${Date.now()}`,
        text: randomTemplate,
        category: randomCategory,
        allowAgreement: true,
        isHardDaySafe: randomCategory === 'Soft Start' || randomCategory === 'Appreciation' || randomCategory === 'Lightness'
      };

      setAiGeneratedPrompts(prev => [...prev, newPrompt]);
      setCurrentPromptId(newPrompt.id);
      return newPrompt;
    } catch (error) {
      console.error('Failed to generate prompt:', error);
      return null;
    }
  };

  const generateCraftMagic = async (mode: 'solo' | 'partner'): Promise<{ title: string; idea: string; category: string }[]> => {
    // Mocking AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const soloIdeas = [
      { title: "Sensory Grounding", idea: "Spend 5 minutes focusing on 3 specific textures in your room. Describe how they feel internally.", category: "Solo Magic" },
      { title: "Value Audit", idea: "List 3 things you value in a partnership that you've been embodying yourself lately.", category: "Solo Magic" },
      { title: "Future Letter", idea: "Write a 2-sentence note to yourself for the next time you feel a 'yellow' signal.", category: "Solo Magic" },
      { title: "Cultural Anchor", idea: "Find one song or poem from your background that makes you feel 'at home' and listen to it fully.", category: "Solo Magic" }
    ];

    const partnerIdeas = [
      { title: "Eye Gazing", idea: "Set a timer for 60 seconds and just look into each other's eyes without speaking. Notice what comes up.", category: "Partner Magic" },
      { title: "Parallel Play", idea: "Spend 30 minutes in the same room doing completely different things without the need to interact.", category: "Partner Magic" },
      { title: "Gratitude Swap", idea: "Tell each other one thing you noticed them do today that felt like 'care', no matter how small.", category: "Partner Magic" },
      { title: "Playlist Merge", idea: "Pick one song each that represents how you feel today and listen to them back-to-back.", category: "Partner Magic" }
    ];

    const pool = mode === 'solo' ? soloIdeas : partnerIdeas;
    // Return a random selection of 3
    return [...pool].sort(() => 0.5 - Math.random()).slice(0, 3);
  };

  const addMagicToAgreements = (magic: { title: string; idea: string; category: string }) => {
    addAgreement(magic.title, magic.idea, "Discuss if it feels restrictive", magic.category);
    logMoment('spark', {
        promptId: `magic-${Date.now()}`,
        response: { mode: 'text', value: `Magic Adopted: ${magic.title}` },
        partnerAck: 'received'
    });
  };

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
    reportPrompt,
    wipeAllData,
    exportData,
    importData,
    stats,
    generateNewPrompt,
    generateCraftMagic,
    addMagicToAgreements
  };
};
