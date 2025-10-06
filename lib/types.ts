export type EntryKind = 'water' | 'steps' | 'weight' | 'sleep' | 'mood';

export type BaseEntry = {
  id: string;
  kind: EntryKind;
  date: string; // ISO date
  notes?: string;
};

export type WaterEntry = BaseEntry & { kind: 'water'; ml: number };
export type StepsEntry = BaseEntry & { kind: 'steps'; steps: number };
export type WeightEntry = BaseEntry & { kind: 'weight'; kg: number };
export type SleepEntry = BaseEntry & { kind: 'sleep'; hours: number };
export type MoodEntry = BaseEntry & { kind: 'mood'; score: 1|2|3|4|5 };

export type AnyEntry = WaterEntry | StepsEntry | WeightEntry | SleepEntry | MoodEntry;

export type StoreState = {
  entries: AnyEntry[];
  addEntry: (e: AnyEntry) => void;
  updateEntry: (e: AnyEntry) => void;
  deleteEntry: (id: string) => void;
  load: () => Promise<void>;
  clearAll: () => Promise<void>;
};
