import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, EyeOff, Flag, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  OrthographyTask,
  PracticeGroup,
  Task10SubFilter,
  Task12SubFilter,
  Task9SubFilter,
  UserStats,
  WordEntry,
} from '../types/orthography';
import { getLocalDateKey } from '../utils/storage';
import {
  BoldVowelsText,
  WordGapDisplay,
  findStressIndex,
} from '../utils/vowelHighlight';

interface PracticeArenaProps {
  words: WordEntry[];
  mode: 'practice' | 'mistakes';
  practiceGroup: PracticeGroup;
  onChangePracticeGroup: (group: PracticeGroup) => void;
  selectedTasks: OrthographyTask[];
  onToggleTask: (task: OrthographyTask) => void;
  onSelectAllTasks: () => void;
  task9SubFilter: Task9SubFilter;
  onChangeTask9SubFilter: (sub: Task9SubFilter) => void;
  task10SubFilter: Task10SubFilter;
  onChangeTask10SubFilter: (sub: Task10SubFilter) => void;
  task12SubFilter: Task12SubFilter;
  onChangeTask12SubFilter: (sub: Task12SubFilter) => void;
  stats: UserStats;
  onRecordAnswer: (wordId: string, isCorrect: boolean) => void;
  onMarkRulePeek: (wordId: string) => void;
  onHideWord: (wordId: string) => void;
  onResetStats: () => void;
  onReportError?: (word: WordEntry, reason: string) => Promise<void>;
  onGoToAdd: () => void;
  onGoToPractice: () => void;
}

interface ShuffledOption {
  label: string;
  originalIndex: number;
}

interface SessionCard {
  word: WordEntry;
  shuffledOptions: ShuffledOption[];
  selectedOriginalIndex: number | null;
  questionNumber: number;
  rulePeekRecorded?: boolean;
}

interface SelectionContext {
  excludeId?: string;
  recentWordIds: string[];
  recentTasks: (number | undefined)[];
  recentRules: string[];
  recentOptionSignatures: string[];
  recentStems: string[];
}

function getRuleSignature(word: WordEntry): string {
  return (word.rule || word.subTopic || word.checkWord || '')
    .trim()
    .toLowerCase()
    .slice(0, 48);
}

function getOptionSignature(word: WordEntry): string {
  return word.options
    .map((o) => o.trim().toLowerCase())
    .sort()
    .join('|');
}

function getStemSignature(word: WordEntry): string {
  return word.fullWord
    .toLowerCase()
    .replace(/[^а-яё]/g, '')
    .slice(0, 4);
}

function buildSelectionContext(
  cards: SessionCard[],
  excludeId?: string
): SelectionContext {
  const last20 = cards.slice(-20);
  const last6 = cards.slice(-6);
  const last4 = cards.slice(-4);
  const last2 = cards.slice(-2);

  return {
    excludeId,
    recentWordIds: last20.map((c) => c.word.id),
    recentTasks: last6.map((c) => c.word.egeTask),
    recentRules: last4.map((c) => getRuleSignature(c.word)).filter(Boolean),
    recentOptionSignatures: last2.map((c) => getOptionSignature(c.word)),
    recentStems: last6
      .map((c) => getStemSignature(c.word))
      .filter((s) => s.length >= 3),
  };
}

function shuffleOptions(word: WordEntry): ShuffledOption[] {
  const mapped = word.options.map((label, originalIndex) => ({
    label,
    originalIndex,
  }));
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }
  return mapped;
}

function pickDiverseWord(
  pool: WordEntry[],
  stats: UserStats,
  ctx?: SelectionContext,
  avoidRecentSessionRepeats = false
): WordEntry {
  if (pool.length === 1) return pool[0];

  let workingPool = pool;
  if (avoidRecentSessionRepeats && ctx && ctx.recentWordIds.length > 0) {
    const recentFullSet = new Set(ctx.recentWordIds);
    const unseenInSession = pool.filter((w) => !recentFullSet.has(w.id));
    if (unseenInSession.length > 0) {
      workingPool = unseenInSession;
    } else if (pool.length > 2) {
      const keepTail = Math.max(1, pool.length - 1);
      const recentTail = new Set(ctx.recentWordIds.slice(-keepTail));
      const trimmed = pool.filter((w) => !recentTail.has(w.id));
      if (trimmed.length > 0) {
        workingPool = trimmed;
      }
    }
  }

  const taskCounts = new Map<number, number>();
  for (const w of workingPool) {
    const taskKey = w.egeTask ?? 9;
    taskCounts.set(taskKey, (taskCounts.get(taskKey) ?? 0) + 1);
  }
  const hasMultipleTasks = taskCounts.size > 1;

  const recentTasks = ctx?.recentTasks ?? [];
  const lastTask1 =
    recentTasks.length > 0 ? recentTasks[recentTasks.length - 1] : undefined;
  const lastTask2 =
    recentTasks.length > 1 ? recentTasks[recentTasks.length - 2] : undefined;
  const recentRules = ctx?.recentRules ?? [];
  const lastRule1 =
    recentRules.length > 0 ? recentRules[recentRules.length - 1] : '';
  const recentOptions = ctx?.recentOptionSignatures ?? [];
  const lastOpt1 =
    recentOptions.length > 0 ? recentOptions[recentOptions.length - 1] : '';
  const recentStems = ctx?.recentStems ?? [];

  const weights = workingPool.map((w) => {
    const perf = stats.byWordId[w.id];
    const cooldown = perf?.normalCooldownTurns ?? 0;

    let weight: number;
    if (cooldown > 0) {
      weight = 1;
    } else if (!perf || (perf.correct === 0 && perf.wrong === 0)) {
      weight = 140;
    } else if (perf.correct + perf.wrong <= 2) {
      weight = 85;
    } else {
      weight = 45;
    }

    if (hasMultipleTasks) {
      const taskKey = w.egeTask ?? 9;
      const taskCount = taskCounts.get(taskKey) ?? workingPool.length;
      weight *= 1 / Math.pow(Math.max(1, taskCount), 0.65);

      if (w.egeTask === lastTask1) {
        weight *= 0.06;
      } else if (w.egeTask === lastTask2) {
        weight *= 0.28;
      } else if (recentTasks.slice(-4).includes(w.egeTask)) {
        weight *= 0.55;
      }
    }

    const ruleSig = getRuleSignature(w);
    if (ruleSig) {
      if (ruleSig === lastRule1) {
        weight *= 0.08;
      } else if (recentRules.includes(ruleSig)) {
        weight *= 0.32;
      }
    }

    const optSig = getOptionSignature(w);
    if (optSig === lastOpt1) {
      weight *= 0.35;
    } else if (recentOptions.includes(optSig)) {
      weight *= 0.65;
    }

    const stemSig = getStemSignature(w);
    if (stemSig.length >= 3 && recentStems.includes(stemSig)) {
      weight *= 0.08;
    }

    return Math.max(weight, 0.001);
  });

  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (totalWeight <= 0) {
    return workingPool[Math.floor(Math.random() * workingPool.length)];
  }

  let threshold = Math.random() * totalWeight;
  for (let i = 0; i < workingPool.length; i++) {
    threshold -= weights[i];
    if (threshold <= 0) {
      return workingPool[i];
    }
  }
  return workingPool[workingPool.length - 1];
}

function pickNextWord(
  pool: WordEntry[],
  stats: UserStats,
  ctx?: SelectionContext
): WordEntry | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  const excludeId = ctx?.excludeId;
  const candidates = excludeId ? pool.filter((w) => w.id !== excludeId) : pool;
  const activePool = candidates.length > 0 ? candidates : pool;
  const todayKey = getLocalDateKey();

  const isWordInRecovery = (id: string) => {
    const perf = stats.byWordId[id];
    return Boolean(
      perf && (perf.inRecovery || (perf.wrong > 0 && perf.lastResult === 'wrong'))
    );
  };

  const getPriorityDue = (id: string): number | null => {
    const perf = stats.byWordId[id];
    if (!perf) return null;
    const recDue = isWordInRecovery(id) ? (perf.dueInTurns ?? 0) : Infinity;
    const ruleDue =
      typeof perf.ruleReviewDueInTurns === 'number'
        ? perf.ruleReviewDueInTurns
        : Infinity;
    const minDue = Math.min(recDue, ruleDue);
    return Number.isFinite(minDue) && minDue <= 0 ? minDue : null;
  };

  // 1. Prioritize error-recovery words (dueInTurns <= 0) AND rule-peeked words (ruleReviewDueInTurns <= 0)
  const duePriorityEntries = activePool
    .map((w) => ({ word: w, due: getPriorityDue(w.id) }))
    .filter((item): item is { word: WordEntry; due: number } => item.due !== null)
    .sort((a, b) => a.due - b.due);

  if (duePriorityEntries.length > 0) {
    const lowestDue = duePriorityEntries[0].due;
    const topDue = duePriorityEntries
      .filter((item) => item.due === lowestDue)
      .map((item) => item.word);
    return pickDiverseWord(topDue, stats, ctx, false);
  }

  // 2. Serve words scheduled for mandatory next-day verification once tomorrow (or later) arrives
  const dueNextDay = activePool.filter((w) => {
    const perf = stats.byWordId[w.id];
    return Boolean(
      perf &&
        !isWordInRecovery(w.id) &&
        perf.nextDayDueDate &&
        todayKey >= perf.nextDayDueDate
    );
  });

  if (dueNextDay.length > 0) {
    return pickDiverseWord(dueNextDay, stats, ctx, false);
  }

  // 3. Normal words with diverse task/rule/stem sampling and strong cooldown for recently mastered words
  const regularPool = activePool.filter((w) => {
    if (isWordInRecovery(w.id)) return false;
    const nextDay = stats.byWordId[w.id]?.nextDayDueDate;
    return !nextDay || todayKey >= nextDay;
  });

  if (regularPool.length > 0) {
    return pickDiverseWord(regularPool, stats, ctx, true);
  }

  const restingPool = activePool.filter((w) => !isWordInRecovery(w.id));
  if (restingPool.length > 0) {
    return pickDiverseWord(restingPool, stats, ctx, true);
  }

  // 4. Fallback when all remaining words are in recovery (e.g. "Ошибки" mode)
  const sortedRecovery = [...activePool].sort((a, b) => {
    const dueA = stats.byWordId[a.id]?.dueInTurns ?? 0;
    const dueB = stats.byWordId[b.id]?.dueInTurns ?? 0;
    return dueA - dueB;
  });
  return sortedRecovery[0];
}

function createInitialSession(
  pool: WordEntry[],
  stats: UserStats
): SessionCard[] {
  const first = pickNextWord(pool, stats);
  if (!first) return [];
  return [
    {
      word: first,
      shuffledOptions: shuffleOptions(first),
      selectedOriginalIndex: null,
      questionNumber: 1,
    },
  ];
}

function renderStressOptionLabel(
  label: string,
  isAnswered: boolean
): React.ReactNode {
  const chars = Array.from(label);
  return chars.map((ch, idx) => {
    const isStressedCandidate =
      ch !== ch.toLowerCase() && ch === ch.toUpperCase();
    if (!isStressedCandidate) {
      return <React.Fragment key={idx}>{ch}</React.Fragment>;
    }
    return (
      <span
        key={idx}
        className={
          isAnswered
            ? 'font-bold underline decoration-current/60 underline-offset-4'
            : 'font-bold text-sky-300'
        }
      >
        {ch}
      </span>
    );
  });
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  words,
  mode,
  practiceGroup,
  onChangePracticeGroup,
  selectedTasks,
  onToggleTask,
  onSelectAllTasks,
  task9SubFilter,
  onChangeTask9SubFilter,
  task10SubFilter,
  onChangeTask10SubFilter,
  task12SubFilter,
  onChangeTask12SubFilter,
  stats,
  onRecordAnswer,
  onMarkRulePeek,
  onHideWord,
  onResetStats,
  onReportError,
  onGoToAdd,
  onGoToPractice,
}) => {
  const has9Selected = selectedTasks.includes(9);
  const has10Selected = selectedTasks.includes(10);
  const has12Selected = selectedTasks.includes(12);
  const selectedTasksKey = useMemo(
    () => [...selectedTasks].sort((a, b) => a - b).join(','),
    [selectedTasks]
  );

  const filteredPool = useMemo(() => {
    let base = words;
    if (mode === 'practice') {
      if (practiceGroup === 'ege4') {
        base = base.filter((w) => w.egeTask === 4);
      } else {
        base = base.filter((w) => w.egeTask !== 4);
        if (selectedTasks.length > 0) {
          const allowedSet = new Set<number>(selectedTasks);
          base = base.filter((w) => {
            if (w.egeTask === undefined || !allowedSet.has(w.egeTask)) {
              return false;
            }
            if (w.egeTask === 9 && task9SubFilter === 'dictionary') {
              return w.subTopic === 'dictionary';
            }
            if (w.egeTask === 10 && task10SubFilter === 'pre_pri') {
              return w.subTopic === 'pre_pri';
            }
            if (w.egeTask === 12 && task12SubFilter === 'before_nn') {
              return w.subTopic === 'before_nn';
            }
            return true;
          });
        }
      }
    }
    if (mode === 'mistakes') {
      base = base.filter((w) => {
        const perf = stats.byWordId[w.id];
        return Boolean(
          perf && (perf.inRecovery || (perf.wrong > 0 && perf.lastResult === 'wrong'))
        );
      });
    }
    return base;
  }, [
    words,
    mode,
    practiceGroup,
    selectedTasks,
    task9SubFilter,
    task10SubFilter,
    task12SubFilter,
    stats.byWordId,
  ]);

  const [session, setSession] = useState<{
    cards: SessionCard[];
    cursor: number;
  }>(() => ({
    cards: createInitialSession(filteredPool, stats),
    cursor: 0,
  }));
  const [showExplanationManually, setShowExplanationManually] =
    useState<boolean>(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Неверный ответ');
  const [reportComment, setReportComment] = useState('');
  const [reportSending, setReportSending] = useState(false);
  const [reportStatus, setReportStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [reportedWordIds, setReportedWordIds] = useState<string[]>([]);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const statsRef = useRef(stats);
  statsRef.current = stats;
  const filteredPoolRef = useRef(filteredPool);
  filteredPoolRef.current = filteredPool;
  const prevContextRef = useRef({
    mode,
    practiceGroup: mode === 'practice' ? practiceGroup : 'mistakes',
    selectedTasksKey:
      mode === 'practice' && practiceGroup === 'ege9_12'
        ? selectedTasksKey
        : '',
    task9SubFilter:
      mode === 'practice' && practiceGroup === 'ege9_12' && has9Selected
        ? task9SubFilter
        : 'all',
    task10SubFilter:
      mode === 'practice' && practiceGroup === 'ege9_12' && has10Selected
        ? task10SubFilter
        : 'all',
    task12SubFilter:
      mode === 'practice' && practiceGroup === 'ege9_12' && has12Selected
        ? task12SubFilter
        : 'all',
  });

  const history = session.cards;
  const cursor = session.cursor;
  const currentCard = history[cursor] ?? null;
  const currentWord = currentCard?.word ?? null;
  const isRevisiting = cursor < history.length - 1;

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const goForwardOrNext = useCallback(() => {
    clearAutoAdvance();
    setShowExplanationManually(false);

    setSession((prev) => {
      if (prev.cursor < prev.cards.length - 1) {
        return { ...prev, cursor: prev.cursor + 1 };
      }

      const activeCard = prev.cards[prev.cursor];
      const latestPool = filteredPoolRef.current;
      const latestStats = statsRef.current;
      const selectionCtx = buildSelectionContext(prev.cards, activeCard?.word.id);
      const nextWord = pickNextWord(
        latestPool,
        latestStats,
        selectionCtx
      );

      if (!nextWord) {
        return { cards: [], cursor: 0 };
      }

      const nextNum =
        (prev.cards[prev.cards.length - 1]?.questionNumber ?? 0) + 1;
      const nextCard: SessionCard = {
        word: nextWord,
        shuffledOptions: shuffleOptions(nextWord),
        selectedOriginalIndex: null,
        questionNumber: nextNum,
      };
      const trimmed =
        prev.cards.length >= 40
          ? prev.cards.slice(prev.cards.length - 39)
          : prev.cards;
      const nextCards = [...trimmed, nextCard];
      return {
        cards: nextCards,
        cursor: nextCards.length - 1,
      };
    });
  }, [clearAutoAdvance]);

  const goBack = useCallback(() => {
    clearAutoAdvance();
    setShowExplanationManually(false);
    setSession((prev) =>
      prev.cursor > 0 ? { ...prev, cursor: prev.cursor - 1 } : prev
    );
  }, [clearAutoAdvance]);

  const handleHideCurrentWord = useCallback(() => {
    if (!currentWord) return;
    const hiddenId = currentWord.id;
    const remainingPool = filteredPool.filter((w) => w.id !== hiddenId);

    clearAutoAdvance();
    setShowExplanationManually(false);
    onHideWord(hiddenId);

    setSession((prev) => {
      const remainingCards = prev.cards.filter((c) => c.word.id !== hiddenId);
      if (remainingPool.length === 0) {
        return { cards: [], cursor: 0 };
      }
      const selectionCtx = buildSelectionContext(remainingCards, hiddenId);
      const nextWord = pickNextWord(remainingPool, statsRef.current, selectionCtx);
      if (!nextWord) {
        return { cards: [], cursor: 0 };
      }
      const lastNum = prev.cards[prev.cards.length - 1]?.questionNumber ?? 0;
      const nextCard: SessionCard = {
        word: nextWord,
        shuffledOptions: shuffleOptions(nextWord),
        selectedOriginalIndex: null,
        questionNumber: lastNum + 1,
      };
      const nextCards = [...remainingCards, nextCard].slice(-40);
      return {
        cards: nextCards,
        cursor: nextCards.length - 1,
      };
    });
  }, [currentWord, filteredPool, clearAutoAdvance, onHideWord]);

  // Reset / sync active card when group, task, subfilter or mode changes or current word was deleted/hidden/edited
  useEffect(() => {
    const nextContext = {
      mode,
      practiceGroup: mode === 'practice' ? practiceGroup : 'mistakes',
      selectedTasksKey:
        mode === 'practice' && practiceGroup === 'ege9_12'
          ? selectedTasksKey
          : '',
      task9SubFilter:
        mode === 'practice' && practiceGroup === 'ege9_12' && has9Selected
          ? task9SubFilter
          : 'all',
      task10SubFilter:
        mode === 'practice' && practiceGroup === 'ege9_12' && has10Selected
          ? task10SubFilter
          : 'all',
      task12SubFilter:
        mode === 'practice' && practiceGroup === 'ege9_12' && has12Selected
          ? task12SubFilter
          : 'all',
    };
    const contextChanged =
      prevContextRef.current.mode !== nextContext.mode ||
      prevContextRef.current.practiceGroup !== nextContext.practiceGroup ||
      prevContextRef.current.selectedTasksKey !== nextContext.selectedTasksKey ||
      prevContextRef.current.task9SubFilter !== nextContext.task9SubFilter ||
      prevContextRef.current.task10SubFilter !== nextContext.task10SubFilter ||
      prevContextRef.current.task12SubFilter !== nextContext.task12SubFilter;
    prevContextRef.current = nextContext;

    if (contextChanged) {
      clearAutoAdvance();
      setShowExplanationManually(false);
      setSession({
        cards: createInitialSession(filteredPool, statsRef.current),
        cursor: 0,
      });
      return;
    }

    if (filteredPool.length === 0) {
      if (
        (!currentCard && history.length > 0) ||
        (currentCard && currentCard.selectedOriginalIndex === null)
      ) {
        clearAutoAdvance();
        setSession({ cards: [], cursor: 0 });
      }
      return;
    }

    if (!currentWord) {
      clearAutoAdvance();
      setShowExplanationManually(false);
      setSession({
        cards: createInitialSession(filteredPool, statsRef.current),
        cursor: 0,
      });
      return;
    }

    const stillExistsInWords = words.some((w) => w.id === currentWord.id);
    const fitsCurrentFilter = filteredPool.some((w) => w.id === currentWord.id);
    if (
      !stillExistsInWords ||
      (currentCard.selectedOriginalIndex === null && !fitsCurrentFilter)
    ) {
      clearAutoAdvance();
      setShowExplanationManually(false);
      setSession({
        cards: createInitialSession(filteredPool, statsRef.current),
        cursor: 0,
      });
      return;
    }

    // Keep word text/rule synced if edited in dictionary or admin panel
    const latestWord = words.find((w) => w.id === currentWord.id);
    if (latestWord && latestWord !== currentWord) {
      setSession((prev) => ({
        ...prev,
        cards: prev.cards.map((entry) =>
          entry.word.id === latestWord.id
            ? {
                ...entry,
                word: latestWord,
                shuffledOptions:
                  entry.selectedOriginalIndex === null
                    ? shuffleOptions(latestWord)
                    : entry.shuffledOptions,
              }
            : entry
        ),
      }));
    }
  }, [
    words,
    filteredPool,
    currentCard,
    currentWord,
    history.length,
    mode,
    practiceGroup,
    selectedTasksKey,
    has9Selected,
    has10Selected,
    has12Selected,
    task9SubFilter,
    task10SubFilter,
    task12SubFilter,
    clearAutoAdvance,
  ]);

  useEffect(() => {
    return () => clearAutoAdvance();
  }, [clearAutoAdvance]);

  const selectedOriginalIndex = currentCard?.selectedOriginalIndex ?? null;
  const isAnswered = selectedOriginalIndex !== null;
  const isCorrect =
    isAnswered &&
    currentWord !== null &&
    selectedOriginalIndex === currentWord.correctOptionIndex;

  // If user answered right AND inspected the explanation/rule at the bottom (or went back to look at spelling),
  // schedule mandatory repetition of this word within the next <= 20 words.
  useEffect(() => {
    if (
      !currentCard ||
      !currentWord ||
      !isAnswered ||
      !isCorrect ||
      currentCard.rulePeekRecorded
    ) {
      return;
    }
    const userViewedRule = showExplanationManually || isRevisiting;
    if (!userViewedRule) return;

    onMarkRulePeek(currentWord.id);
    setSession((prev) => ({
      ...prev,
      cards: prev.cards.map((entry, idx) =>
        idx === prev.cursor ? { ...entry, rulePeekRecorded: true } : entry
      ),
    }));
  }, [
    currentCard,
    currentWord,
    isAnswered,
    isCorrect,
    showExplanationManually,
    isRevisiting,
    onMarkRulePeek,
  ]);

  const handleSelectOption = useCallback(
    (originalIndex: number) => {
      if (!currentCard || !currentWord || selectedOriginalIndex !== null) return;

      setSession((prev) => ({
        ...prev,
        cards: prev.cards.map((item, idx) =>
          idx === prev.cursor
            ? { ...item, selectedOriginalIndex: originalIndex }
            : item
        ),
      }));

      const correct = originalIndex === currentWord.correctOptionIndex;
      onRecordAnswer(currentWord.id, correct);

      if (correct && !isRevisiting) {
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          goForwardOrNext();
        }, 1400);
      }
    },
    [
      currentCard,
      currentWord,
      selectedOriginalIndex,
      onRecordAnswer,
      isRevisiting,
      goForwardOrNext,
    ]
  );

  const handleOpenExplanationNow = () => {
    clearAutoAdvance();
    setShowExplanationManually(true);
  };

  useEffect(() => {
    setReportOpen(false);
    setReportComment('');
    setReportStatus('idle');
  }, [currentWord?.id, cursor]);

  const handleToggleReport = () => {
    clearAutoAdvance();
    setReportOpen((prev) => !prev);
    setReportStatus('idle');
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentWord || !onReportError || reportSending) return;
    const trimmed = reportComment.trim();
    const fullReason = trimmed
      ? `${reportReason}: ${trimmed}`
      : reportReason;
    setReportSending(true);
    setReportStatus('idle');
    try {
      await onReportError(currentWord, fullReason.slice(0, 400));
      setReportStatus('sent');
      setReportComment('');
      setReportedWordIds((prev) =>
        prev.includes(currentWord.id) ? prev : [...prev, currentWord.id]
      );
      setReportOpen(false);
    } catch {
      setReportStatus('error');
    } finally {
      setReportSending(false);
    }
  };

  const handleResetStatsClick = () => {
    clearAutoAdvance();
    setShowExplanationManually(false);
    onResetStats();
    if (mode === 'mistakes') {
      setSession({ cards: [], cursor: 0 });
    }
  };

  // Keyboard shortcuts: 1-4 to pick an answer, Enter/Space to go forward, ArrowLeft to go back
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' && cursor > 0) {
        e.preventDefault();
        goBack();
        return;
      }

      if (!isAnswered && currentCard) {
        if (e.key === '1' && currentCard.shuffledOptions[0]) {
          e.preventDefault();
          handleSelectOption(currentCard.shuffledOptions[0].originalIndex);
        } else if (e.key === '2' && currentCard.shuffledOptions[1]) {
          e.preventDefault();
          handleSelectOption(currentCard.shuffledOptions[1].originalIndex);
        } else if (e.key === '3' && currentCard.shuffledOptions[2]) {
          e.preventDefault();
          handleSelectOption(currentCard.shuffledOptions[2].originalIndex);
        } else if (e.key === '4' && currentCard.shuffledOptions[3]) {
          e.preventDefault();
          handleSelectOption(currentCard.shuffledOptions[3].originalIndex);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        goForwardOrNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    cursor,
    goBack,
    isAnswered,
    currentCard,
    handleSelectOption,
    goForwardOrNext,
  ]);

  const groupButtons: { value: PracticeGroup; label: string }[] = [
    { value: 'ege9_12', label: 'Задания 9–15' },
    { value: 'ege4', label: 'Ударения (№ 4)' },
  ];

  const orthographyTaskButtons: { value: OrthographyTask; label: string }[] = [
    { value: 9, label: '№ 9' },
    { value: 10, label: '№ 10' },
    { value: 11, label: '№ 11' },
    { value: 12, label: '№ 12' },
    { value: 13, label: '№ 13' },
    { value: 14, label: '№ 14' },
    { value: 15, label: '№ 15' },
  ];

  const activeModeLabel =
    mode === 'practice'
      ? practiceGroup === 'ege4'
        ? 'Ударение'
        : selectedTasks.length === 1
          ? `Номер ${selectedTasks[0]}`
          : selectedTasks.length > 1
            ? `Задания ${selectedTasks.join(', ')}`
            : null
      : null;

  const correctLetter = currentWord
    ? currentWord.options[currentWord.correctOptionIndex]
    : undefined;

  const isStressCard = currentWord?.egeTask === 4;
  const maxOptionLength = currentCard
    ? Math.max(
        ...currentCard.shuffledOptions.map((o) => Array.from(o.label).length),
        1
      )
    : 1;
  const isLongTextOption = !isStressCard && maxOptionLength > 4;

  const shouldShowExplanationBox =
    isAnswered &&
    (!isCorrect || isRevisiting || showExplanationManually) &&
    Boolean(currentWord?.checkWord || currentWord?.rule);

  const optionGridClass = isStressCard
    ? maxOptionLength > 10
      ? 'grid-cols-1 sm:grid-cols-2'
      : currentCard && currentCard.shuffledOptions.length === 2
        ? 'mx-auto max-w-md grid-cols-2'
        : currentCard && currentCard.shuffledOptions.length === 4
          ? 'grid-cols-2 sm:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-3'
    : isLongTextOption
      ? currentCard && currentCard.shuffledOptions.length === 1
        ? 'mx-auto max-w-sm grid-cols-1'
        : currentCard && currentCard.shuffledOptions.length === 2
          ? 'mx-auto max-w-xl grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1 sm:grid-cols-2'
      : currentCard && currentCard.shuffledOptions.length === 1
        ? 'mx-auto max-w-xs grid-cols-1'
        : currentCard && currentCard.shuffledOptions.length === 2
          ? 'mx-auto max-w-md grid-cols-2'
          : currentCard && currentCard.shuffledOptions.length === 4
            ? 'grid-cols-2 sm:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-3';

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-12">
      {/* Workspace toolbar: Group / Task / Subtopic filters + inline stats */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {mode === 'practice' ? (
            <div
              role="group"
              aria-label="Раздел ЕГЭ"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
            >
              {groupButtons.map((btn) => {
                const active = practiceGroup === btn.value;
                return (
                  <button
                    key={btn.value}
                    type="button"
                    onClick={() => onChangePracticeGroup(btn.value)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      active
                        ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-xs font-medium text-slate-400">
              Режим закрепления ошибок
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
            <span className="font-mono-num">
              Верно <strong className="font-semibold text-emerald-400">{stats.totalCorrect}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">
              Ошибки <strong className="font-semibold text-rose-400">{stats.totalWrong}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">
              Серия <strong className="font-semibold text-slate-200">{stats.streak}</strong>
            </span>
            {activeModeLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-sky-300">{activeModeLabel}</span>
              </>
            )}
            {(stats.totalCorrect > 0 || stats.totalWrong > 0) && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleResetStatsClick}
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-slate-200 cursor-pointer"
                  title="Сбросить счётчик ответов"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Сброс</span>
                </button>
              </>
            )}
          </div>
        </div>

        {mode === 'practice' && practiceGroup === 'ege9_12' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Выбор заданий ЕГЭ 9–15"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
            >
              <button
                type="button"
                aria-pressed={selectedTasks.length === 0}
                onClick={onSelectAllTasks}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  selectedTasks.length === 0
                    ? 'bg-slate-800 text-slate-50 border border-transparent'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Все
              </button>
              {orthographyTaskButtons.map((btn) => {
                const active = selectedTasks.includes(btn.value);
                return (
                  <button
                    key={btn.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleTask(btn.value)}
                    title={
                      active
                        ? `Нажмите ещё раз, чтобы убрать задание ${btn.value}`
                        : `Добавить задание ${btn.value} в подборку`
                    }
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      active
                        ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {(has9Selected || has10Selected || has12Selected) && (
              <div className="flex flex-wrap items-center gap-2">
                {has9Selected && (
                  <div
                    role="group"
                    aria-label="Подтема задания 9"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeTask9SubFilter('all')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task9SubFilter === 'all'
                          ? 'bg-slate-800 text-slate-50'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Все корни
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeTask9SubFilter('dictionary')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task9SubFilter === 'dictionary'
                          ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      Словарные слова
                    </button>
                  </div>
                )}

                {has10Selected && (
                  <div
                    role="group"
                    aria-label="Подтема задания 10"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeTask10SubFilter('all')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task10SubFilter === 'all'
                          ? 'bg-slate-800 text-slate-50'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Все приставки
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeTask10SubFilter('pre_pri')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task10SubFilter === 'pre_pri'
                          ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      Только пре- и при-
                    </button>
                  </div>
                )}

                {has12Selected && (
                  <div
                    role="group"
                    aria-label="Подтема задания 12"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeTask12SubFilter('all')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task12SubFilter === 'all'
                          ? 'bg-slate-800 text-slate-50'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Все в № 12
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeTask12SubFilter('before_nn')}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        task12SubFilter === 'before_nn'
                          ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      Гласная перед Н / НН
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Empty state if no matching words */}
      {!currentCard || !currentWord ? (
        <div className="rounded-2xl border border-slate-800/80 bg-[#101622]/85 px-6 py-14 text-center backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
          <h1 className="font-display text-xl font-semibold text-slate-100 text-balance">
            {mode === 'mistakes'
              ? 'Ошибок для повторения пока нет'
              : 'В выбранной подборке пока нет слов'}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
            {mode === 'mistakes'
              ? 'Все слова, в которых встречались ошибки, уже отработаны или скрыты в корзину.'
              : 'Попробуйте выбрать другое задание, вернуть скрытые слова из корзины в словаре или добавить новое слово.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {mode === 'mistakes' ? (
              <button
                type="button"
                onClick={onGoToPractice}
                className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
              >
                Вернуться к тренировке
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToAdd}
                className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
              >
                Добавить слово
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Main Focus Card */
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentWord.id}-${currentCard.questionNumber}`}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-800/80 bg-[#101622]/85 p-6 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] sm:p-10"
          >
            {/* Unboxed metadata & back/hide/skip navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-num text-slate-400">
                  #{currentCard.questionNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>Задание {currentWord.egeTask ?? 9}</span>
                <span aria-hidden="true">·</span>
                <span>В подборке: {filteredPool.length}</span>
                {currentWord.isCustom && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-300">Моё слово</span>
                  </>
                )}
                {currentWord.isCommunity && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-300">Добавлено пользователями</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                {cursor > 0 && (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-sky-300 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Назад</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleHideCurrentWord}
                  title="Скрыть слово в корзину (больше не показывать)"
                  aria-label="Скрыть слово в корзину"
                  className="inline-flex items-center gap-1 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-slate-100 cursor-pointer"
                >
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={goForwardOrNext}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-slate-200 cursor-pointer"
                >
                  <span>{isRevisiting ? 'Вперёд' : 'Пропустить'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Focal Word Display */}
            <div className="my-10 flex flex-col items-center text-center sm:my-12">
              <motion.h1
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display font-semibold tracking-tight text-slate-100 text-balance leading-tight ${
                  currentWord.wordWithGap.includes(' ') &&
                  currentWord.wordWithGap.length > 22
                    ? 'text-2xl sm:text-4xl'
                    : 'text-3xl sm:text-5xl'
                }`}
              >
                {isStressCard ? (
                  <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                    {!isAnswered ? (
                      <span>{currentWord.wordWithGap}</span>
                    ) : (
                      <BoldVowelsText
                        text={currentWord.fullWord}
                        targetStart={findStressIndex(currentWord.fullWord)}
                        targetLength={1}
                        targetTone={isCorrect ? 'correct' : 'wrong'}
                      />
                    )}
                    {currentWord.parenthetical && (
                      <span className="font-normal text-slate-400 text-[0.72em]">
                        ({currentWord.parenthetical})
                      </span>
                    )}
                  </span>
                ) : (
                  <WordGapDisplay
                    wordWithGap={currentWord.wordWithGap}
                    parenthetical={currentWord.parenthetical}
                    revealedLetter={isAnswered ? correctLetter : undefined}
                    tone={
                      !isAnswered ? 'neutral' : isCorrect ? 'correct' : 'wrong'
                    }
                  />
                )}
              </motion.h1>
              <p className="mt-4 text-xs text-slate-400">
                {isStressCard
                  ? 'Выберите правильное ударение'
                  : currentWord.egeTask === 13
                    ? 'Выберите слитное или раздельное написание'
                    : currentWord.egeTask === 14
                      ? 'Выберите правильное написание'
                      : currentWord.egeTask === 15
                        ? 'Выберите Н или НН'
                        : 'Выберите правильную букву'}
              </p>
            </div>

            {/* Option Buttons (1 to 4 options) */}
            <div className={`grid gap-3 ${optionGridClass}`}>
              {currentCard.shuffledOptions.map((opt, btnIdx) => {
                const isChosen = selectedOriginalIndex === opt.originalIndex;
                const isOptionCorrect =
                  opt.originalIndex === currentWord.correctOptionIndex;

                let buttonClasses =
                  'border-slate-700/80 bg-[#0F141F] text-slate-100 hover:border-sky-400/60 hover:bg-slate-800/70';

                if (isAnswered) {
                  if (isOptionCorrect) {
                    buttonClasses =
                      'border-emerald-500/75 bg-emerald-500/20 text-emerald-200 shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)]';
                  } else if (isChosen && !isOptionCorrect) {
                    buttonClasses =
                      'border-rose-500/75 bg-rose-500/20 text-rose-200 shadow-[0_0_24px_-6px_rgba(244,63,94,0.45)]';
                  } else {
                    buttonClasses =
                      'border-slate-800/70 bg-[#0D121B] text-slate-500 opacity-50';
                  }
                }

                return (
                  <button
                    key={`${currentWord.id}-${opt.originalIndex}`}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(opt.originalIndex)}
                    className={`group relative flex min-h-[58px] items-center justify-center rounded-xl border py-3.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isStressCard || isLongTextOption ? 'pl-9 pr-4' : 'px-4'
                    } ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                    } ${buttonClasses}`}
                  >
                    <span className="font-mono-num absolute left-3.5 text-xs text-slate-500/80">
                      {btnIdx + 1}
                    </span>
                    {isStressCard ? (
                      <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                        {renderStressOptionLabel(opt.label, isAnswered)}
                      </span>
                    ) : (
                      <span
                        className={`font-display lowercase ${
                          isLongTextOption
                            ? 'text-lg sm:text-xl font-semibold tracking-tight'
                            : 'text-2xl font-bold'
                        }`}
                      >
                        {opt.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Explanation Section */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 border-t border-slate-800 pt-6"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    {isCorrect ? (
                      <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-300">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isRevisiting || showExplanationManually
                            ? 'Ответ был верным — разбор слова ниже'
                            : 'Верно — переходим к следующему слову'}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-sm font-semibold text-rose-300">
                          <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {isStressCard
                              ? 'Неверно — запомните ударение'
                              : 'Неверно — разберите написание'}
                          </span>
                        </div>
                        <p className="text-base text-slate-200">
                          Правильно:{' '}
                          <span className="font-display text-lg">
                            <BoldVowelsText
                              text={currentWord.fullWord}
                              targetStart={
                                isStressCard
                                  ? findStressIndex(currentWord.fullWord)
                                  : currentWord.wordWithGap.indexOf('_')
                              }
                              targetLength={
                                isStressCard
                                  ? 1
                                  : correctLetter
                                    ? Array.from(correctLetter).length
                                    : 1
                              }
                              targetTone="correct"
                            />
                          </span>
                          {currentWord.parenthetical && (
                            <span className="ml-2 text-slate-400">
                              ({currentWord.parenthetical})
                            </span>
                          )}
                        </p>
                      </div>
                    )}

                    {isCorrect &&
                      !isRevisiting &&
                      !showExplanationManually &&
                      (currentWord.checkWord || currentWord.rule) && (
                        <button
                          type="button"
                          onClick={handleOpenExplanationNow}
                          className="text-xs font-medium text-sky-300 underline underline-offset-4 hover:text-sky-200 cursor-pointer self-start sm:self-auto"
                        >
                          Посмотреть объяснение
                        </button>
                      )}
                  </div>

                  {shouldShowExplanationBox && (
                    <div className="grid gap-4 rounded-xl bg-[#0D121C] p-4 sm:p-5 border border-slate-800/80">
                      {currentWord.checkWord && (
                        <div>
                          <div className="text-xs font-medium text-slate-400">
                            Проверочное слово
                          </div>
                          <div className="mt-1 font-display text-lg text-slate-100">
                            {currentWord.checkWord}
                          </div>
                        </div>
                      )}

                      {currentWord.rule && (
                        <div>
                          <div className="text-xs font-medium text-slate-400">
                            Правило и объяснение
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">
                            {currentWord.rule}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      {cursor > 0 && (
                        <button
                          type="button"
                          onClick={goBack}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0D121C] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Предыдущее слово</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={goForwardOrNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                    >
                      <span>{isRevisiting ? 'Вперёд' : 'Следующее слово'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Subtle error report control */}
            {onReportError && (
              <div className="mt-6 flex flex-col items-end gap-2 pt-2">
                {reportStatus === 'sent' || reportedWordIds.includes(currentWord.id) ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400/90">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Спасибо, отправлено администратору</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleToggleReport}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] text-slate-500 transition-colors hover:text-rose-300 cursor-pointer touch-manipulation"
                  >
                    <Flag className="h-3 w-3" aria-hidden="true" />
                    <span>Сообщить об ошибке</span>
                  </button>
                )}

                {reportOpen && (
                  <form
                    onSubmit={handleSubmitReport}
                    className="w-full max-w-md rounded-xl border border-slate-800 bg-[#0B0F17]/95 p-3 text-left"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Неверный ответ',
                        'Ошибка в правиле',
                        'Опечатка в слове',
                        'Не то задание',
                      ].map((reason) => (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => setReportReason(reason)}
                          className={`rounded-lg px-2 py-1 text-[11px] transition-colors cursor-pointer ${
                            reportReason === reason
                              ? 'border border-rose-400/50 bg-rose-500/20 text-rose-200'
                              : 'border border-slate-800 bg-[#111827] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={reportComment}
                      onChange={(e) => setReportComment(e.target.value)}
                      maxLength={300}
                      placeholder="Короткий комментарий (необязательно)"
                      className="mt-2.5 w-full rounded-lg border border-slate-800 bg-[#101622] px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {reportStatus === 'error' && (
                      <p className="mt-1.5 text-[11px] text-rose-300">
                        Не удалось отправить. Проверьте интернет и попробуйте снова.
                      </p>
                    )}
                    <div className="mt-2.5 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReportOpen(false)}
                        className="px-2.5 py-1 text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Отмена
                      </button>
                      <button
                        type="submit"
                        disabled={reportSending}
                        className="rounded-lg bg-rose-500/85 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-400 cursor-pointer disabled:opacity-50"
                      >
                        {reportSending ? 'Отправка...' : 'Отправить'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
};
