export type MomentType = 'spark' | 'signal' | 'repair' | 'debrief';
export type MomentStatus = 'local' | 'queued' | 'sent' | 'received';
export type Visibility = 'private' | 'shared';

export interface User {
  id: string;
  displayName?: string;
  pronouns?: string;
  partnerTerm: string;
  preferences: {
    hardDayModeDefault: boolean;
    enabledCategories: string[];
    notificationPrefs: {
      sparks: boolean;
      signals: boolean;
      repairs: boolean;
      quietHours: boolean;
    };
  };
}

export interface Pair {
  pairId: string;
  memberIds: [string, string];
  sharingEnabled: boolean;
  createdAt: number;
}

export interface SparkPayload {
  promptId: string;
  response: {
    mode: 'tap' | 'text' | 'voice';
    value: string; // text content, option ID, or voice ref
  };
  intentTag?: string;
  partnerAck: 'none' | 'received' | 'replied';
  partnerReply?: string;
}

export interface SignalPayload {
  level: 'green' | 'yellow' | 'red';
  meaningText?: string;
  helpsText?: string;
  partnerAck: 'none' | 'received' | 'can_do' | 'need_variant';
  variantChoice?: string;
}

export interface RepairPayload {
  style: 'silent' | 'talk_now' | 'schedule';
  consent: 'pending' | 'accepted' | 'not_now';
  prompts?: {
    a1: string; // my part
    a2: string; // what i needed
    a3: string; // next time
  };
  nextStep?: {
    type: string;
    detail?: string;
  };
  sealed: boolean;
}

export interface DebriefPayload {
  mood: string;
  response: string;
}

export interface Moment {
  momentId: string;
  type: MomentType;
  createdAt: number;
  authorId: string;
  visibility: Visibility;
  payload: SparkPayload | SignalPayload | RepairPayload | DebriefPayload;
  status: MomentStatus;
}

export interface Charm {
  charmId: string;
  sourcePromptId: string; // or sourceMomentId
  promptText: string;
  visibility: Visibility;
  pinnedToHome: boolean;
  createdAt: number;
  type: string; // added for UI compatibility (e.g. "spark")
}

export interface Agreement {
  agreementId: string;
  title: string;
  ruleSentence: string;
  whenBrokenPlan?: string;
  category: string;
  visibility: Visibility;
  createdAt: number;
}
