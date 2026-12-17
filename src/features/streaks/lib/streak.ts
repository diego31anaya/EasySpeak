import { Streak, StreakState } from "@/types/streaks.type";

export function previousLocalDay(localDay: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(localDay);

  if (!match) {
    throw new Error(`Invalid local day: ${localDay}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day, 12));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`Invalid local day: ${localDay}`);
  }

  date.setUTCDate(date.getUTCDate() - 1);

  return date.toISOString().slice(0, 10);
}

export function streakState(streak: Streak, localDay: string): StreakState {
  const last = streak.lastActiveDate;

  if (!last) {
    return { kind: 'new' };
  }

  const previousDay = previousLocalDay(localDay);

  if (last === localDay) {
    return {
      kind: 'doneToday',
      current: streak.current,
      longest: streak.longest,
      isRecord:
        streak.current > 1 &&
        streak.current === streak.longest,
      isDayOne: streak.current === 1,
    };
  }

  if (last === previousDay) {
    return {
      kind: 'atRisk',
      current: streak.current,
      longest: streak.longest,
      isRecord:
        streak.current > 1 &&
        streak.current === streak.longest,
    };
  }

  if (streak.longest <= 1) {
    return { kind: 'lapsedTrivial' };
  }

  return {
    kind: 'lapsed',
    longest: streak.longest,
  };
}