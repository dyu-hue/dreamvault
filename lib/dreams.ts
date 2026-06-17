import type { Dream } from "@/lib/types";

const dayMs = 24 * 60 * 60 * 1000;

function dayKey(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toISOString().slice(0, 10);
}

function dayNumber(value: string) {
  return Math.floor(new Date(`${value}T00:00:00.000Z`).getTime() / dayMs);
}

export function calculateDreamStats(dreams: Pick<Dream, "created_at">[]) {
  const uniqueDays = new Set(dreams.map((dream) => dayKey(dream.created_at)));
  const sortedDays = Array.from(uniqueDays).sort();
  const total = dreams.length;

  if (sortedDays.length === 0) {
    return { total, currentStreak: 0, longestStreak: 0 };
  }

  let longestStreak = 1;
  let runningStreak = 1;

  for (let index = 1; index < sortedDays.length; index += 1) {
    if (dayNumber(sortedDays[index]) - dayNumber(sortedDays[index - 1]) === 1) {
      runningStreak += 1;
      longestStreak = Math.max(longestStreak, runningStreak);
    } else {
      runningStreak = 1;
    }
  }

  const today = dayKey(new Date());
  const yesterday = dayKey(new Date(Date.now() - dayMs));
  let currentStreak = 0;

  if (uniqueDays.has(today) || uniqueDays.has(yesterday)) {
    const sortedDesc = [...sortedDays].sort().reverse();
    const anchor = uniqueDays.has(today) ? today : yesterday;
    const anchorIndex = sortedDesc.indexOf(anchor);
    currentStreak = 1;

    for (let index = anchorIndex + 1; index < sortedDesc.length; index += 1) {
      if (dayNumber(sortedDesc[index - 1]) - dayNumber(sortedDesc[index]) === 1) currentStreak += 1;
      else break;
    }
  }

  return { total, currentStreak, longestStreak };
}
