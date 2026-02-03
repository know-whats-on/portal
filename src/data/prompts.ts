export type PromptCategory = 
  | "Soft Start" 
  | "Culture Compass" 
  | "Tiny Traditions" 
  | "Public vs Private" 
  | "Repair" 
  | "Appreciation" 
  | "Lightness"
  | "Signals"
  | "Translation";

export interface Prompt {
  id: string;
  text: string;
  category: PromptCategory;
  pack: "Soft Start" | "Culture Compass" | "Tiny Traditions" | "Public vs Private" | "Repair" | "Core";
  isHardDaySafe: boolean;
  choices?: string[]; // For 'tap' interactions
  allowAgreement?: boolean; // Can be turned into a rule
}

export const PROMPTS: Prompt[] = [
  // PACK 1: SOFT START (Connection, gentle, low effort)
  {
    id: "ss-001",
    text: "What is one thing that felt heavy for you today?",
    category: "Soft Start",
    pack: "Soft Start",
    isHardDaySafe: true,
    choices: ["Work stress", "Family noise", "Low energy", "Anxiety", "Nothing specific"]
  },
  {
    id: "ss-002",
    text: "How much social battery do you have left for this evening?",
    category: "Soft Start",
    pack: "Soft Start",
    isHardDaySafe: true,
    choices: ["Full charge", "Low power mode", "Need silence", "Only for you"]
  },
  {
    id: "ss-003",
    text: "What’s the kindest thing you did for yourself today?",
    category: "Soft Start",
    pack: "Soft Start",
    isHardDaySafe: true
  },
  {
    id: "ss-004",
    text: "If we have 15 minutes together tonight, how should we use it?",
    category: "Soft Start",
    pack: "Soft Start",
    isHardDaySafe: true,
    choices: ["Quiet cuddling", "Quick walk", "Tea/Drink", "Venting"]
  },
  {
    id: "app-001",
    text: "I felt really seen by you when you...",
    category: "Appreciation",
    pack: "Soft Start",
    isHardDaySafe: true
  },

  // PACK 2: CULTURE COMPASS (Norms, expectations)
  {
    id: "cc-001",
    text: "When I'm sick, my family usually showed care by...",
    category: "Culture Compass",
    pack: "Culture Compass",
    isHardDaySafe: false,
    allowAgreement: true
  },
  {
    id: "cc-002",
    text: "For me, 'being on time' actually means:",
    category: "Culture Compass",
    pack: "Culture Compass",
    isHardDaySafe: false,
    choices: ["Early is on time", "Exact time", "Within 15 mins", "When the vibe is right"],
    allowAgreement: true
  },
  {
    id: "cc-003",
    text: "A sound or volume level that instantly stresses me out is...",
    category: "Culture Compass",
    pack: "Culture Compass",
    isHardDaySafe: false,
    allowAgreement: true
  },
  {
    id: "cc-004",
    text: "In my childhood home, big emotions were handled by...",
    category: "Culture Compass",
    pack: "Culture Compass",
    isHardDaySafe: false
  },
  {
    id: "trans-001",
    text: "A word in my language/culture that I wish we had in English is...",
    category: "Translation",
    pack: "Culture Compass",
    isHardDaySafe: true
  },

  // PACK 3: TINY TRADITIONS (Rituals, values)
  {
    id: "tt-001",
    text: "A small daily ritual I miss or want to start is...",
    category: "Tiny Traditions",
    pack: "Tiny Traditions",
    isHardDaySafe: true,
    allowAgreement: true
  },
  {
    id: "tt-002",
    text: "Sunday mornings feel best to me when we...",
    category: "Tiny Traditions",
    pack: "Tiny Traditions",
    isHardDaySafe: true,
    allowAgreement: true
  },
  {
    id: "tt-003",
    text: "One food that instantly makes me feel at home is...",
    category: "Tiny Traditions",
    pack: "Tiny Traditions",
    isHardDaySafe: true
  },
  {
    id: "light-001",
    text: "If we were a fictional duo, who would we be?",
    category: "Lightness",
    pack: "Tiny Traditions",
    isHardDaySafe: true
  },

  // PACK 4: PUBLIC VS PRIVATE (Context, safety)
  {
    id: "pp-001",
    text: "When we are around my family, I need you to...",
    category: "Public vs Private",
    pack: "Public vs Private",
    isHardDaySafe: false,
    allowAgreement: true
  },
  {
    id: "pp-002",
    text: "If I squeeze your hand three times in public, it means...",
    category: "Public vs Private",
    pack: "Public vs Private",
    isHardDaySafe: true,
    choices: ["I love you", "Get me out of here", "I'm anxious", "Look at that"]
  },
  {
    id: "pp-003",
    text: "How visible do we want to be as a couple at the upcoming event?",
    category: "Public vs Private",
    pack: "Public vs Private",
    isHardDaySafe: false,
    choices: ["Subtle/Low key", "Normal PDA", "Very visible", "Roommates mode"]
  },

  // PACK 5: REPAIR (Reset, accountability)
  {
    id: "rep-001",
    text: "The story I'm telling myself about what happened is...",
    category: "Repair",
    pack: "Repair",
    isHardDaySafe: false
  },
  {
    id: "rep-002",
    text: "I am ready to listen, but I need...",
    category: "Repair",
    pack: "Repair",
    isHardDaySafe: false,
    choices: ["A softer tone", "To hold hands", "To sit down", "5 mins of silence first"]
  },
  {
    id: "rep-003",
    text: "One thing I can own in this situation is...",
    category: "Repair",
    pack: "Repair",
    isHardDaySafe: false
  },
  {
    id: "rep-004",
    text: "Can we try a 'do-over' for the last 5 minutes?",
    category: "Repair",
    pack: "Repair",
    isHardDaySafe: true
  }
];
