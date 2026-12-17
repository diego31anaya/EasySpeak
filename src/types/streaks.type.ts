export type Streak = {
  current: number; 
  longest: number;
  lastActiveDate: string | null; // 'YYYY-MM-DD' or null (never practiced)
};

export type StreakState =
  | { kind: 'new' } // never practiced
  | { kind: 'lapsedTrivial' } // lapsed and the best was only 1 day (treat like new)
  | { kind: 'lapsed'; longest: number } // lapsed with a real best to show
  | { kind: 'atRisk'; current: number; longest: number; isRecord: boolean } // last = yesterday
  | { kind: 'doneToday'; current: number; longest: number; isRecord: boolean; isDayOne: boolean };