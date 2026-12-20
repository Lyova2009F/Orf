/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { AddWordForm } from './components/AddWordForm';
import { AdminPanel } from './components/AdminPanel';
import { AdminPinModal } from './components/AdminPinModal';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { DictionaryView } from './components/DictionaryView';
import { PracticeArena } from './components/PracticeArena';
import { TopBar } from './components/TopBar';
import { auth, isAdminUser } from './firebase';
import {
  fetchCommunityWordsOnce,
  fetchGlobalDeletedWordsOnce,
  fetchGlobalWordOverridesOnce,
  fetchWordErrorReportsOnce,
  submitWordErrorReport,
  submitWordForAll,
  subscribeCommunityWords,
  subscribeGlobalDeletedWords,
  subscribeGlobalWordOverrides,
  subscribeWordErrorReports,
} from './services/communityWords';
import {
  AppView,
  CommunityWordEntry,
  GlobalDeletedWord,
  GlobalWordOverride,
  OrthographyTask,
  PracticeGroup,
  Task10SubFilter,
  Task12SubFilter,
  Task9SubFilter,
  UserStats,
  WordEntry,
  WordErrorReport,
} from './types/orthography';
import {
  buildActiveWords,
  getLocalDateKey,
  getTomorrowDateKey,
  loadCustomWords,
  loadDeletedIds,
  loadHiddenIds,
  loadStats,
  loadWordOverrides,
  resetStats,
  saveCustomWords,
  saveDeletedIds,
  saveHiddenIds,
  saveStats,
  saveWordOverrides,
} from './utils/storage';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('practice');
  const [practiceGroup, setPracticeGroup] =
    useState<PracticeGroup>('ege9_12');
  const [selectedTasks, setSelectedTasks] = useState<OrthographyTask[]>([]);
  const [task9SubFilter, setTask9SubFilter] =
    useState<Task9SubFilter>('all');
  const [task10SubFilter, setTask10SubFilter] =
    useState<Task10SubFilter>('all');
  const [task12SubFilter, setTask12SubFilter] =
    useState<Task12SubFilter>('all');

  const [customWords, setCustomWords] = useState<WordEntry[]>(() =>
    loadCustomWords()
  );
  const [overrides, setOverrides] = useState<Record<string, WordEntry>>(() =>
    loadWordOverrides()
  );
  const [deletedIds, setDeletedIds] = useState<string[]>(() =>
    loadDeletedIds()
  );
  const [hiddenIds, setHiddenIds] = useState<string[]>(() => loadHiddenIds());
  const [stats, setStats] = useState<UserStats>(() => loadStats());

  const [communityWords, setCommunityWords] = useState<CommunityWordEntry[]>(
    []
  );
  const [globalDeletedWords, setGlobalDeletedWords] = useState<
    GlobalDeletedWord[]
  >([]);
  const [globalOverrides, setGlobalOverrides] = useState<
    Record<string, GlobalWordOverride>
  >({});
  const [errorReports, setErrorReports] = useState<WordErrorReport[]>([]);

  const [syncError, setSyncError] = useState<string | null>(null);

  const [isAdminPinOpen, setIsAdminPinOpen] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const isAdmin = useMemo(() => isAdminUser(currentUser), [currentUser]);
  const brandClickCountRef = useRef(0);
  const brandClickTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return () => {
      unsubAuth();
    };
  }, []);

  useEffect(() => {
    if (authReady && !isAdmin && activeView === 'admin') {
      setActiveView('practice');
    }
  }, [authReady, isAdmin, activeView]);

  const refreshCloudData = useCallback(async () => {
    try {
      const [community, deleted, overridesMap, reports] = await Promise.all([
        fetchCommunityWordsOnce(isAdmin),
        fetchGlobalDeletedWordsOnce(),
        fetchGlobalWordOverridesOnce(),
        isAdmin ? fetchWordErrorReportsOnce() : Promise.resolve([]),
      ]);
      setCommunityWords(community);
      setGlobalDeletedWords(deleted);
      setGlobalOverrides(overridesMap);
      setErrorReports(reports);
      setSyncError(null);
    } catch {
      setSyncError(
        'Не удалось загрузить предложенные материалы из облачной базы. Проверьте подключение.'
      );
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authReady) return;
    const unsubCommunity = subscribeCommunityWords(
      (items) => {
        setCommunityWords(items);
        setSyncError(null);
      },
      () => {
        setSyncError(
          'Не удалось загрузить предложенные слова из облачной базы. Проверьте подключение.'
        );
      },
      isAdmin
    );
    const unsubDeleted = subscribeGlobalDeletedWords(
      setGlobalDeletedWords,
      () => {
        setSyncError('Не удалось синхронизировать удалённые слова.');
      }
    );
    const unsubOverrides = subscribeGlobalWordOverrides(
      setGlobalOverrides,
      () => {
        setSyncError('Не удалось синхронизировать глобальные правки слов.');
      }
    );

    return () => {
      unsubCommunity();
      unsubDeleted();
      unsubOverrides();
    };
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (!authReady || !isAdmin) {
      setErrorReports([]);
      return;
    }
    const unsubReports = subscribeWordErrorReports(
      setErrorReports,
      () => {
        setSyncError('Не удалось загрузить сообщения об ошибках.');
      }
    );
    return () => {
      unsubReports();
    };
  }, [authReady, isAdmin]);

  const handleReportError = useCallback(
    async (word: WordEntry, reason: string) => {
      await submitWordErrorReport({
        wordId: word.id,
        wordWithGap: word.wordWithGap,
        fullWord: word.fullWord,
        egeTask: word.egeTask,
        reason,
      });
    },
    []
  );

  useEffect(() => {
    return () => {
      if (brandClickTimerRef.current !== null) {
        window.clearTimeout(brandClickTimerRef.current);
      }
    };
  }, []);

  const globalDeletedIdList = useMemo(
    () => globalDeletedWords.map((d) => d.wordId),
    [globalDeletedWords]
  );

  const allWords = useMemo(
    () =>
      buildActiveWords(
        customWords,
        overrides,
        deletedIds,
        communityWords,
        globalDeletedIdList,
        globalOverrides
      ),
    [
      customWords,
      overrides,
      deletedIds,
      communityWords,
      globalDeletedIdList,
      globalOverrides,
    ]
  );

  const allGlobalManageableWords = useMemo(
    () =>
      buildActiveWords(
        [],
        {},
        [],
        communityWords,
        globalDeletedIdList,
        globalOverrides
      ),
    [communityWords, globalDeletedIdList, globalOverrides]
  );

  const hiddenIdSet = useMemo(() => new Set(hiddenIds), [hiddenIds]);

  const activeWords = useMemo(
    () => allWords.filter((w) => !hiddenIdSet.has(w.id)),
    [allWords, hiddenIdSet]
  );

  const hiddenWords = useMemo(
    () => allWords.filter((w) => hiddenIdSet.has(w.id)),
    [allWords, hiddenIdSet]
  );

  const hasModifications =
    Object.keys(overrides).length > 0 || deletedIds.length > 0;

  const mistakeCount = useMemo(() => {
    return activeWords.filter((w) => {
      const perf = stats.byWordId[w.id];
      return Boolean(
        perf && (perf.inRecovery || (perf.wrong > 0 && perf.lastResult === 'wrong'))
      );
    }).length;
  }, [activeWords, stats.byWordId]);

  const handleBrandClick = useCallback(() => {
    brandClickCountRef.current += 1;

    if (brandClickTimerRef.current !== null) {
      window.clearTimeout(brandClickTimerRef.current);
    }

    if (brandClickCountRef.current >= 4) {
      brandClickCountRef.current = 0;
      brandClickTimerRef.current = null;
      if (isAdmin) {
        setActiveView('admin');
        void refreshCloudData();
      } else {
        setIsAdminPinOpen(true);
      }
      return;
    }

    brandClickTimerRef.current = window.setTimeout(() => {
      brandClickCountRef.current = 0;
      brandClickTimerRef.current = null;
    }, 3000);

    setActiveView('practice');
  }, [isAdmin, refreshCloudData]);

  const handleToggleTask = useCallback((task: OrthographyTask) => {
    setSelectedTasks((prev) => {
      if (prev.includes(task)) {
        return prev.filter((t) => t !== task);
      }
      return [...prev, task].sort((a, b) => a - b);
    });
  }, []);

  const handleSelectAllTasks = useCallback(() => {
    setSelectedTasks([]);
  }, []);

  const handleRecordAnswer = useCallback((wordId: string, isCorrect: boolean) => {
    const todayKey = getLocalDateKey();
    const tomorrowKey = getTomorrowDateKey();

    setStats((prev) => {
      const nextByWordId: UserStats['byWordId'] = {};

      for (const [id, perf] of Object.entries(prev.byWordId)) {
        if (id === wordId) continue;
        const nextDueInTurns = perf.inRecovery
          ? Math.max(-100, (perf.dueInTurns ?? 1) - 1)
          : perf.dueInTurns;
        const nextRuleReviewDueInTurns =
          typeof perf.ruleReviewDueInTurns === 'number'
            ? Math.max(-100, perf.ruleReviewDueInTurns - 1)
            : undefined;
        const nextCooldown =
          typeof perf.normalCooldownTurns === 'number' &&
          perf.normalCooldownTurns > 1
            ? perf.normalCooldownTurns - 1
            : undefined;

        if (
          nextDueInTurns !== perf.dueInTurns ||
          nextRuleReviewDueInTurns !== perf.ruleReviewDueInTurns ||
          nextCooldown !== perf.normalCooldownTurns
        ) {
          nextByWordId[id] = {
            ...perf,
            dueInTurns: nextDueInTurns,
            ruleReviewDueInTurns: nextRuleReviewDueInTurns,
            normalCooldownTurns: nextCooldown,
          };
        } else {
          nextByWordId[id] = perf;
        }
      }

      const prevPerf = prev.byWordId[wordId] || { correct: 0, wrong: 0 };
      const wasInRecovery =
        Boolean(prevPerf.inRecovery) ||
        (prevPerf.wrong > 0 && prevPerf.lastResult === 'wrong');

      let inRecovery = false;
      let recoveryStreak = 0;
      let dueInTurns: number | undefined;
      let nextDayDueDate: string | undefined = prevPerf.nextDayDueDate;
      let normalCooldownTurns: number | undefined;

      if (!isCorrect) {
        inRecovery = true;
        recoveryStreak = 0;
        dueInTurns = randomInt(1, 24);
        nextDayDueDate = undefined;
        normalCooldownTurns = undefined;
      } else if (wasInRecovery) {
        const nextRecoveryStreak = (prevPerf.recoveryStreak ?? 0) + 1;
        if (nextRecoveryStreak >= 3) {
          inRecovery = false;
          recoveryStreak = 0;
          dueInTurns = undefined;
          nextDayDueDate = tomorrowKey;
          normalCooldownTurns = undefined;
        } else {
          inRecovery = true;
          recoveryStreak = nextRecoveryStreak;
          dueInTurns = randomInt(1, 24);
          nextDayDueDate = undefined;
          normalCooldownTurns = undefined;
        }
      } else {
        if (nextDayDueDate && todayKey >= nextDayDueDate) {
          nextDayDueDate = undefined;
        }
        normalCooldownTurns = 30;
      }

      nextByWordId[wordId] = {
        correct: prevPerf.correct + (isCorrect ? 1 : 0),
        wrong: prevPerf.wrong + (isCorrect ? 0 : 1),
        lastResult: isCorrect ? 'correct' : 'wrong',
        inRecovery,
        recoveryStreak,
        dueInTurns,
        ruleReviewDueInTurns: undefined,
        nextDayDueDate,
        normalCooldownTurns,
      };

      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      const next: UserStats = {
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        totalWrong: prev.totalWrong + (isCorrect ? 0 : 1),
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        byWordId: nextByWordId,
      };
      saveStats(next);
      return next;
    });
  }, []);

  const handleMarkRulePeek = useCallback((wordId: string) => {
    setStats((prev) => {
      const prevPerf = prev.byWordId[wordId] || { correct: 1, wrong: 0 };
      if (
        typeof prevPerf.ruleReviewDueInTurns === 'number' &&
        prevPerf.ruleReviewDueInTurns > 0
      ) {
        return prev;
      }
      const next: UserStats = {
        ...prev,
        byWordId: {
          ...prev.byWordId,
          [wordId]: {
            ...prevPerf,
            ruleReviewDueInTurns: randomInt(3, 17),
            normalCooldownTurns: undefined,
          },
        },
      };
      saveStats(next);
      return next;
    });
  }, []);

  const handleResetStats = useCallback(() => {
    setStats(resetStats());
  }, []);

  const handleHideWord = useCallback((wordId: string) => {
    setHiddenIds((prev) => {
      if (prev.includes(wordId)) return prev;
      const next = [wordId, ...prev];
      saveHiddenIds(next);
      return next;
    });
  }, []);

  const handleRestoreHiddenWord = useCallback((wordId: string) => {
    setHiddenIds((prev) => {
      if (!prev.includes(wordId)) return prev;
      const next = prev.filter((id) => id !== wordId);
      saveHiddenIds(next);
      return next;
    });
  }, []);

  const handleRestoreAllHidden = useCallback(() => {
    setHiddenIds([]);
    saveHiddenIds([]);
  }, []);

  const handleAddPersonalWord = useCallback((newWord: WordEntry) => {
    setCustomWords((prev) => {
      const next = [newWord, ...prev];
      saveCustomWords(next);
      return next;
    });
  }, []);

  const handleSubmitCommunityWord = useCallback(
    async (payload: Parameters<typeof submitWordForAll>[0]) => {
      await submitWordForAll(payload);
      void refreshCloudData();
    },
    [refreshCloudData]
  );

  const handleUpdateWord = useCallback((updated: WordEntry) => {
    if (updated.isCustom) {
      setCustomWords((prev) => {
        const next = prev.map((w) => (w.id === updated.id ? updated : w));
        saveCustomWords(next);
        return next;
      });
    } else {
      setOverrides((prev) => {
        const next = { ...prev, [updated.id]: updated };
        saveWordOverrides(next);
        return next;
      });
    }
  }, []);

  const handleDeleteWord = useCallback((id: string) => {
    if (id.startsWith('custom-')) {
      setCustomWords((prev) => {
        if (!prev.some((w) => w.id === id)) return prev;
        const next = prev.filter((w) => w.id !== id);
        saveCustomWords(next);
        return next;
      });
      return;
    }

    setDeletedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveDeletedIds(next);
      return next;
    });
  }, []);

  const handleRestoreDefaults = useCallback(() => {
    setOverrides({});
    setDeletedIds([]);
    saveWordOverrides({});
    saveDeletedIds([]);
  }, []);

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060911] text-slate-100 flex flex-col">
      <AmbientBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <TopBar
          activeView={activeView}
          onNavigate={handleNavigate}
          mistakeCount={mistakeCount}
          onBrandClick={handleBrandClick}
        />

        <main className="flex-1">
          {(activeView === 'practice' || activeView === 'mistakes') && (
            <PracticeArena
              words={activeWords}
              mode={activeView}
              practiceGroup={practiceGroup}
              onChangePracticeGroup={setPracticeGroup}
              selectedTasks={selectedTasks}
              onToggleTask={handleToggleTask}
              onSelectAllTasks={handleSelectAllTasks}
              task9SubFilter={task9SubFilter}
              onChangeTask9SubFilter={setTask9SubFilter}
              task10SubFilter={task10SubFilter}
              onChangeTask10SubFilter={setTask10SubFilter}
              task12SubFilter={task12SubFilter}
              onChangeTask12SubFilter={setTask12SubFilter}
              stats={stats}
              onRecordAnswer={handleRecordAnswer}
              onMarkRulePeek={handleMarkRulePeek}
              onHideWord={handleHideWord}
              onResetStats={handleResetStats}
              onReportError={handleReportError}
              onGoToAdd={() => setActiveView('add')}
              onGoToPractice={() => setActiveView('practice')}
            />
          )}

          {activeView === 'dictionary' && (
            <DictionaryView
              words={activeWords}
              hiddenWords={hiddenWords}
              hasModifications={hasModifications}
              onHideWord={handleHideWord}
              onRestoreHiddenWord={handleRestoreHiddenWord}
              onRestoreAllHidden={handleRestoreAllHidden}
              onUpdateWord={handleUpdateWord}
              onDeleteWord={handleDeleteWord}
              onRestoreDefaults={handleRestoreDefaults}
              onGoToAdd={() => setActiveView('add')}
            />
          )}

          {activeView === 'add' && (
            <AddWordForm
              onAddPersonalWord={handleAddPersonalWord}
              onSubmitCommunityWord={handleSubmitCommunityWord}
              onGoToPractice={() => setActiveView('practice')}
            />
          )}

          {activeView === 'admin' && isAdmin && (
            <AdminPanel
              communityWords={communityWords}
              allGlobalWords={allGlobalManageableWords}
              globalDeletedWords={globalDeletedWords}
              globalOverrides={globalOverrides}
              errorReports={errorReports}
              adminEmail={currentUser?.email}
              syncError={syncError}
              onRefresh={refreshCloudData}
              onCloseAdmin={() => {
                setErrorReports([]);
                setActiveView('practice');
                void signOut(auth);
              }}
            />
          )}
        </main>
      </div>

      <AdminPinModal
        isOpen={isAdminPinOpen}
        onClose={() => setIsAdminPinOpen(false)}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onUnlock={() => {
          setIsAdminPinOpen(false);
          setActiveView('admin');
        }}
        onSignOut={async () => {
          setErrorReports([]);
        }}
      />
    </div>
  );
}
