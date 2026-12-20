import { DEFAULT_WORDS } from '../data/defaultWords';
import {
  CommunityWordEntry,
  UserStats,
  WordEntry,
} from '../types/orthography';

const CUSTOM_WORDS_KEY = 'orfografika_custom_words_v1';
const WORD_OVERRIDES_KEY = 'orfografika_word_overrides_v1';
const DELETED_IDS_KEY = 'orfografika_deleted_ids_v1';
const HIDDEN_IDS_KEY = 'orfografika_hidden_ids_v1';
const STATS_KEY = 'orfografika_stats_v1';

const EMPTY_STATS: UserStats = {
  totalCorrect: 0,
  totalWrong: 0,
  streak: 0,
  bestStreak: 0,
  byWordId: {},
};

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTomorrowDateKey(fromDate: Date = new Date()): string {
  const tomorrow = new Date(fromDate);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return getLocalDateKey(tomorrow);
}

export function loadCustomWords(): WordEntry[] {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WordEntry =>
        Boolean(
          item && typeof item.id === 'string' && typeof item.wordWithGap === 'string'
        )
    );
  } catch {
    return [];
  }
}

export function saveCustomWords(words: WordEntry[]): void {
  try {
    localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(words));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadWordOverrides(): Record<string, WordEntry> {
  try {
    const raw = localStorage.getItem(WORD_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, WordEntry>;
  } catch {
    return {};
  }
}

export function saveWordOverrides(overrides: Record<string, WordEntry>): void {
  try {
    localStorage.setItem(WORD_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDeletedIds(): string[] {
  try {
    const raw = localStorage.getItem(DELETED_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveDeletedIds(ids: string[]): void {
  try {
    localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadHiddenIds(): string[] {
  try {
    const raw = localStorage.getItem(HIDDEN_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveHiddenIds(ids: string[]): void {
  try {
    localStorage.setItem(HIDDEN_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildActiveWords(
  customWords: WordEntry[],
  overrides: Record<string, WordEntry>,
  localDeletedIds: string[],
  publishedCommunityWords: CommunityWordEntry[] = [],
  globalDeletedIds: string[] = [],
  globalOverrides: Record<string, WordEntry> = {}
): WordEntry[] {
  const deletedSet = new Set([...localDeletedIds, ...globalDeletedIds]);

  const builtIn = DEFAULT_WORDS.filter((w) => !deletedSet.has(w.id)).map(
    (w) => overrides[w.id] ?? globalOverrides[w.id] ?? w
  );

  const community = publishedCommunityWords
    .filter((w) => w.status === 'published' && !deletedSet.has(w.id))
    .map((w) => overrides[w.id] ?? w);

  const activeCustom = customWords
    .filter((w) => !deletedSet.has(w.id))
    .map((w) => overrides[w.id] ?? w);

  return [...activeCustom, ...community, ...builtIn];
}

export function loadStats(): UserStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return EMPTY_STATS;
    const parsed = JSON.parse(raw);
    const rawByWord =
      parsed.byWordId && typeof parsed.byWordId === 'object' ? parsed.byWordId : {};
    const byWordId: UserStats['byWordId'] = {};

    for (const [id, entry] of Object.entries(rawByWord)) {
      if (entry && typeof entry === 'object') {
        const perf = entry as Record<string, unknown>;
        byWordId[id] = {
          correct: Number(perf.correct) || 0,
          wrong: Number(perf.wrong) || 0,
          lastResult:
            perf.lastResult === 'correct' || perf.lastResult === 'wrong'
              ? perf.lastResult
              : undefined,
          inRecovery: Boolean(perf.inRecovery),
          recoveryStreak:
            typeof perf.recoveryStreak === 'number' ? perf.recoveryStreak : undefined,
          dueInTurns: typeof perf.dueInTurns === 'number' ? perf.dueInTurns : undefined,
          ruleReviewDueInTurns:
            typeof perf.ruleReviewDueInTurns === 'number'
              ? perf.ruleReviewDueInTurns
              : undefined,
          nextDayDueDate:
            typeof perf.nextDayDueDate === 'string' &&
            /^\d{4}-\d{2}-\d{2}$/.test(perf.nextDayDueDate)
              ? perf.nextDayDueDate
              : undefined,
          normalCooldownTurns:
            typeof perf.normalCooldownTurns === 'number' &&
            perf.normalCooldownTurns > 0
              ? perf.normalCooldownTurns
              : undefined,
        };
      }
    }

    return {
      totalCorrect: Number(parsed.totalCorrect) || 0,
      totalWrong: Number(parsed.totalWrong) || 0,
      streak: Number(parsed.streak) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
      byWordId,
    };
  } catch {
    return EMPTY_STATS;
  }
}

export function saveStats(stats: UserStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetStats(): UserStats {
  const fresh: UserStats = {
    totalCorrect: 0,
    totalWrong: 0,
    streak: 0,
    bestStreak: 0,
    byWordId: {},
  };
  saveStats(fresh);
  return fresh;
}

