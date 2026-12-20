import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  EyeOff,
  Flag,
  Globe,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  CommunityWordEntry,
  CommunityWordStatus,
  EgeTask,
  GlobalDeletedWord,
  GlobalWordOverride,
  SubTopic,
  WordEntry,
  WordErrorReport,
} from '../types/orthography';
import {
  SubmitCommunityWordPayload,
  adminDeleteCommunityWord,
  adminDeleteGlobalWord,
  adminDeleteWordErrorReport,
  adminResetGlobalWordOverride,
  adminRestoreGlobalWord,
  adminSaveGlobalWordOverride,
  adminSetReportStatus,
  adminUpdateCommunityWord,
} from '../services/communityWords';
import { BoldVowelsText, findStressIndex } from '../utils/vowelHighlight';

interface AdminPanelProps {
  communityWords: CommunityWordEntry[];
  allGlobalWords: WordEntry[];
  globalDeletedWords: GlobalDeletedWord[];
  globalOverrides: Record<string, GlobalWordOverride>;
  errorReports: WordErrorReport[];
  adminEmail?: string | null;
  syncError?: string | null;
  onRefresh?: () => Promise<void>;
  onCloseAdmin: () => void;
}

type AdminTab = 'submissions' | 'catalog' | 'reports';

interface AdminEditDraft {
  id: string;
  source: AdminTab;
  isCommunity: boolean;
  wordWithGap: string;
  parenthetical: string;
  egeTask: EgeTask;
  subTopic?: SubTopic;
  options: string[];
  correctOptionIndex: number;
  checkWord: string;
  rule: string;
}

const STATUS_LABELS: Record<CommunityWordStatus, string> = {
  pending: 'Ожидает проверки',
  approved_hidden: 'Одобрено (без публикации)',
  published: 'Опубликовано для всех',
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  communityWords,
  allGlobalWords,
  globalDeletedWords,
  globalOverrides,
  errorReports,
  adminEmail,
  syncError,
  onRefresh,
  onCloseAdmin,
}) => {
  const [tab, setTab] = useState<AdminTab>('submissions');
  const [editing, setEditing] = useState<AdminEditDraft | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogTaskFilter, setCatalogTaskFilter] = useState<'all' | EgeTask>('all');
  const CATALOG_PAGE_SIZE = 40;
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [catalogVisibleCount, setCatalogVisibleCount] = useState(CATALOG_PAGE_SIZE);

  const handleManualRefresh = async () => {
    if (!onRefresh || isRefreshing) return;
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (!onRefresh) return;
    setIsRefreshing(true);
    void onRefresh().finally(() => {
      setIsRefreshing(false);
    });
  }, [onRefresh]);

  const pendingCount = useMemo(
    () => communityWords.filter((w) => w.status === 'pending').length,
    [communityWords]
  );

  const openReports = useMemo(
    () => errorReports.filter((r) => r.status === 'open'),
    [errorReports]
  );
  const openReportsCount = openReports.length;

  const handleToggleReportStatus = async (report: WordErrorReport) => {
    setBusyId(report.id);
    setActionNotice(null);
    const nextStatus = report.status === 'open' ? 'resolved' : 'open';
    try {
      await adminSetReportStatus(report.id, nextStatus);
      await onRefresh?.();
      setActionNotice(
        nextStatus === 'resolved'
          ? `Сообщение по слову «${report.fullWord}» отмечено исправленным.`
          : `Сообщение по слову «${report.fullWord}» возвращено в открытые.`
      );
    } catch {
      setActionNotice('Не удалось обновить статус сообщения.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteReport = async (report: WordErrorReport) => {
    setBusyId(report.id);
    setActionNotice(null);
    try {
      await adminDeleteWordErrorReport(report.id);
      await onRefresh?.();
      setActionNotice(`Сообщение по слову «${report.fullWord}» удалено.`);
    } catch {
      setActionNotice('Не удалось удалить сообщение.');
    } finally {
      setBusyId(null);
    }
  };

  const handleOpenWordFromReport = (report: WordErrorReport) => {
    const target =
      allGlobalWords.find((w) => w.id === report.wordId) ??
      allGlobalWords.find(
        (w) =>
          w.fullWord.toLowerCase() === report.fullWord.toLowerCase() &&
          (w.egeTask ?? 9) === report.egeTask
      );
    if (!target) {
      setCatalogSearch(report.fullWord);
      setCatalogTaskFilter('all');
      setTab('catalog');
      setActionNotice(
        `Слово «${report.fullWord}» не найдено автоматически — открыт поиск по базе.`
      );
      return;
    }
    setCatalogSearch(target.fullWord);
    setCatalogTaskFilter('all');
    setTab('catalog');
    startEdit(target, 'catalog');
  };

  const filteredCatalog = useMemo(() => {
    const query = catalogSearch.trim().toLowerCase();
    return allGlobalWords.filter((w) => {
      if (catalogTaskFilter !== 'all' && (w.egeTask ?? 9) !== catalogTaskFilter) {
        return false;
      }
      if (!query) return true;
      return (
        w.fullWord.toLowerCase().includes(query) ||
        w.wordWithGap.toLowerCase().includes(query) ||
        (w.parenthetical && w.parenthetical.toLowerCase().includes(query)) ||
        (w.checkWord && w.checkWord.toLowerCase().includes(query)) ||
        (w.rule && w.rule.toLowerCase().includes(query))
      );
    });
  }, [allGlobalWords, catalogSearch, catalogTaskFilter]);

  useEffect(() => {
    setCatalogVisibleCount(CATALOG_PAGE_SIZE);
  }, [catalogSearch, catalogTaskFilter]);

  const visibleCatalog = useMemo(
    () => filteredCatalog.slice(0, catalogVisibleCount),
    [filteredCatalog, catalogVisibleCount]
  );
  const catalogRemaining = Math.max(0, filteredCatalog.length - visibleCatalog.length);

  const switchTab = (nextTab: AdminTab) => {
    setTab(nextTab);
    setEditing(null);
    setEditError(null);
    setConfirmDeleteId(null);
  };

  const startEdit = (word: WordEntry, source: AdminTab) => {
    setEditError(null);
    setActionNotice(null);
    setConfirmDeleteId(null);
    const safeOptions = word.options.length > 0 ? [...word.options] : [''];
    const safeCorrectIdx =
      word.correctOptionIndex >= 0 && word.correctOptionIndex < safeOptions.length
        ? word.correctOptionIndex
        : 0;
    setEditing({
      id: word.id,
      source,
      isCommunity: Boolean(word.isCommunity),
      wordWithGap: word.wordWithGap,
      parenthetical: word.parenthetical ?? '',
      egeTask: word.egeTask ?? 9,
      subTopic: word.subTopic,
      options: safeOptions,
      correctOptionIndex: safeCorrectIdx,
      checkWord: word.checkWord ?? '',
      rule: word.rule ?? '',
    });
  };

  const handleSaveStatus = async (
    word: CommunityWordEntry,
    targetStatus: CommunityWordStatus
  ) => {
    setBusyId(word.id);
    setActionNotice(null);
    try {
      await adminUpdateCommunityWord(
        word.id,
        {
          wordWithGap: word.wordWithGap,
          fullWord: word.fullWord,
          parenthetical: word.parenthetical,
          options: word.options,
          correctOptionIndex: word.correctOptionIndex,
          egeTask: word.egeTask ?? 9,
          subTopic: word.subTopic,
          checkWord: word.checkWord,
          rule: word.rule,
        },
        targetStatus
      );
      await onRefresh?.();
      setActionNotice(
        targetStatus === 'published'
          ? `Слово «${word.fullWord}» опубликовано для всех.`
          : `Слово «${word.fullWord}» сохранено без публикации.`
      );
    } catch {
      setActionNotice('Не удалось обновить статус слова в базе.');
    } finally {
      setBusyId(null);
    }
  };

  const buildValidatedPayload = (): {
    payload: SubmitCommunityWordPayload;
    fullWord: string;
  } | null => {
    if (!editing) return null;

    const isStress = editing.egeTask === 4;
    const cleanGap = editing.wordWithGap.trim();

    if (!cleanGap) {
      setEditError('Заполните текст слова.');
      return null;
    }

    if (isStress && cleanGap.includes('_')) {
      setEditError('Для задания 4 (ударения) в слове не должно быть символа _.');
      return null;
    }

    if (!isStress && (cleanGap.match(/_/g) || []).length !== 1) {
      setEditError('В шаблоне слова должен быть ровно один символ пропуска _.');
      return null;
    }

    const trimmedOptions = editing.options.map((o) =>
      isStress ? o.trim() : o.trim().toLowerCase()
    );
    if (trimmedOptions.some((o) => o.length === 0)) {
      setEditError('Заполните все варианты ответа или удалите пустые.');
      return null;
    }
    if (new Set(trimmedOptions).size !== trimmedOptions.length) {
      setEditError('Варианты ответа не должны повторяться.');
      return null;
    }

    const safeCorrectIdx =
      editing.correctOptionIndex >= 0 &&
      editing.correctOptionIndex < trimmedOptions.length
        ? editing.correctOptionIndex
        : 0;
    const correctOpt = trimmedOptions[safeCorrectIdx];

    if (isStress && !/[АЕЁИОУЫЭЮЯ]/.test(correctOpt)) {
      setEditError(
        'В верном варианте для задания 4 выделите ударную гласную ЗАГЛАВНОЙ буквой (например: звонИт).'
      );
      return null;
    }

    const fullWord = isStress ? correctOpt : cleanGap.replace('_', correctOpt);
    const resolvedSubTopic: SubTopic | undefined =
      editing.egeTask === 9 && editing.subTopic === 'dictionary'
        ? 'dictionary'
        : editing.egeTask === 10 && editing.subTopic === 'pre_pri'
          ? 'pre_pri'
          : editing.egeTask === 12 && editing.subTopic === 'before_nn'
            ? 'before_nn'
            : undefined;

    return {
      fullWord,
      payload: {
        wordWithGap: cleanGap,
        fullWord,
        parenthetical: editing.parenthetical.trim() || undefined,
        options: trimmedOptions,
        correctOptionIndex: safeCorrectIdx,
        egeTask: editing.egeTask,
        subTopic: resolvedSubTopic,
        checkWord: editing.checkWord.trim() || undefined,
        rule: editing.rule.trim() || undefined,
      },
    };
  };

  const handleSubmitSubmissionEdit = async (targetStatus: CommunityWordStatus) => {
    if (!editing) return;
    setEditError(null);
    const validated = buildValidatedPayload();
    if (!validated) return;

    setBusyId(editing.id);
    try {
      await adminUpdateCommunityWord(editing.id, validated.payload, targetStatus);
      await onRefresh?.();
      setEditing(null);
      setActionNotice(
        targetStatus === 'published'
          ? `Слово «${validated.fullWord}» изменено и опубликовано для всех.`
          : `Слово «${validated.fullWord}» сохранено без публикации.`
      );
    } catch {
      setEditError('Не удалось сохранить изменения.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSubmitCatalogEdit = async (
    targetStatusForCommunity?: CommunityWordStatus
  ) => {
    if (!editing) return;
    setEditError(null);
    const validated = buildValidatedPayload();
    if (!validated) return;

    setBusyId(editing.id);
    try {
      if (editing.isCommunity) {
        const nextStatus = targetStatusForCommunity ?? 'published';
        await adminUpdateCommunityWord(editing.id, validated.payload, nextStatus);
        await onRefresh?.();
        setEditing(null);
        setActionNotice(
          nextStatus === 'published'
            ? `Слово «${validated.fullWord}» обновлено для всех пользователей.`
            : `Слово «${validated.fullWord}» снято с публикации.`
        );
      } else {
        await adminSaveGlobalWordOverride(editing.id, validated.payload);
        await onRefresh?.();
        setEditing(null);
        setActionNotice(
          `Правка слова «${validated.fullWord}» сохранена для всех пользователей.`
        );
      }
    } catch {
      setEditError('Не удалось сохранить глобальную правку в базе.');
    } finally {
      setBusyId(null);
    }
  };

  const handleResetStandardOverride = async (wordId: string, fullWord: string) => {
    setBusyId(wordId);
    setActionNotice(null);
    try {
      await adminResetGlobalWordOverride(wordId);
      await onRefresh?.();
      if (editing?.id === wordId) setEditing(null);
      setActionNotice(`Для слова «${fullWord}» возвращён исходный вариант.`);
    } catch {
      setActionNotice('Не удалось сбросить правку слова.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteSubmission = async (word: CommunityWordEntry) => {
    setBusyId(word.id);
    setActionNotice(null);
    try {
      await adminDeleteCommunityWord(word.id);
      await onRefresh?.();
      if (editing?.id === word.id) setEditing(null);
      setConfirmDeleteId(null);
      setActionNotice(`Заявка «${word.fullWord}» удалена.`);
    } catch {
      setActionNotice('Не удалось удалить заявку.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteGlobal = async (word: WordEntry) => {
    setBusyId(word.id);
    setActionNotice(null);
    try {
      if (word.isCommunity) {
        await adminDeleteCommunityWord(word.id);
      } else {
        await adminDeleteGlobalWord(word);
      }
      await onRefresh?.();
      if (editing?.id === word.id) setEditing(null);
      setConfirmDeleteId(null);
      setActionNotice(`Слово «${word.fullWord}» удалено для всех пользователей.`);
    } catch {
      setActionNotice('Не удалось удалить слово из общей базы.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRestoreGlobal = async (record: GlobalDeletedWord) => {
    setBusyId(record.wordId);
    setActionNotice(null);
    try {
      await adminRestoreGlobalWord(record.wordId);
      await onRefresh?.();
      setActionNotice(`Слово «${record.fullWord}» восстановлено для всех.`);
    } catch {
      setActionNotice('Не удалось восстановить слово.');
    } finally {
      setBusyId(null);
    }
  };

  const renderEditForm = (wordId: string) => {
    if (!editing || editing.id !== wordId) return null;
    const isBusy = busyId === wordId;
    const isStress = editing.egeTask === 4;
    const hasStandardOverride =
      !editing.isCommunity && Boolean(globalOverrides[wordId]);

    return (
      <div className="flex flex-col gap-4 bg-[#0D1320]/90 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-sky-300">
            {editing.source === 'submissions'
              ? 'Редактирование заявки перед решением'
              : editing.isCommunity
                ? 'Редактирование пользовательского слова для всех'
                : 'Редактирование стандартного слова для всех'}
          </span>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setEditError(null);
            }}
            className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            Закрыть
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-300">
              {isStress ? 'Слово в карточке (без ударения)' : 'Слово с пропуском (_)'}
            </label>
            <input
              type="text"
              value={editing.wordWithGap}
              onChange={(e) => {
                setEditError(null);
                setEditing({ ...editing, wordWithGap: e.target.value });
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              В скобках рядом
            </label>
            <input
              type="text"
              value={editing.parenthetical}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  parenthetical: e.target.value,
                })
              }
              placeholder="Необязательно"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className="block text-xs font-medium text-slate-300">
              Задание ЕГЭ
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {([9, 10, 11, 12, 13, 14, 15, 4] as EgeTask[]).map((task) => (
                <button
                  key={task}
                  type="button"
                  onClick={() => {
                    setEditError(null);
                    setEditing({
                      ...editing,
                      egeTask: task,
                      subTopic: undefined,
                    });
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    editing.egeTask === task
                      ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                      : 'border-slate-700 bg-[#070A11] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  № {task}
                </button>
              ))}
            </div>

            {editing.egeTask === 9 && (
              <label className="mt-3 flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.subTopic === 'dictionary'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      subTopic: e.target.checked ? 'dictionary' : undefined,
                    })
                  }
                  className="h-3.5 w-3.5 accent-sky-400"
                />
                <span>Словарное слово (фильтр № 9)</span>
              </label>
            )}

            {editing.egeTask === 10 && (
              <label className="mt-3 flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.subTopic === 'pre_pri'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      subTopic: e.target.checked ? 'pre_pri' : undefined,
                    })
                  }
                  className="h-3.5 w-3.5 accent-sky-400"
                />
                <span>Приставка пре-/при- (фильтр № 10)</span>
              </label>
            )}

            {editing.egeTask === 12 && (
              <label className="mt-3 flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.subTopic === 'before_nn'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      subTopic: e.target.checked ? 'before_nn' : undefined,
                    })
                  }
                  className="h-3.5 w-3.5 accent-sky-400"
                />
                <span>Гласная перед Н / НН (фильтр № 12)</span>
              </label>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-300">
                Варианты ответа (1–4)
              </span>
              {editing.options.length < 4 && (
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      options: [...editing.options, ''],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200 cursor-pointer"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Добавить вариант</span>
                </button>
              )}
            </div>

            <div className="mt-1.5 flex flex-col gap-1.5">
              {editing.options.map((opt, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#070A11] px-2.5 py-1"
                >
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer shrink-0">
                    <input
                      type="radio"
                      name={`admin-opt-${wordId}`}
                      checked={editing.correctOptionIndex === idx}
                      onChange={() =>
                        setEditing({
                          ...editing,
                          correctOptionIndex: idx,
                        })
                      }
                      className="h-3.5 w-3.5 accent-emerald-400 cursor-pointer"
                    />
                    <span>Верный</span>
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={opt}
                    onChange={(e) => {
                      setEditError(null);
                      setEditing({
                        ...editing,
                        options: editing.options.map((o, i) =>
                          i === idx ? e.target.value : o
                        ),
                      });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-slate-100 focus:outline-none"
                  />
                  {editing.options.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const nextOpts = editing.options.filter((_, i) => i !== idx);
                        let nextCorrect = editing.correctOptionIndex;
                        if (nextCorrect === idx) nextCorrect = 0;
                        else if (nextCorrect > idx) nextCorrect -= 1;
                        setEditing({
                          ...editing,
                          options: nextOpts,
                          correctOptionIndex: nextCorrect,
                        });
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-300">
              Проверочное слово
            </label>
            <input
              type="text"
              value={editing.checkWord}
              onChange={(e) =>
                setEditing({ ...editing, checkWord: e.target.value })
              }
              placeholder="Необязательно"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Правило и объяснение
            </label>
            <input
              type="text"
              value={editing.rule}
              onChange={(e) => setEditing({ ...editing, rule: e.target.value })}
              placeholder="Объяснение для учеников"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        {editError && (
          <p role="alert" className="text-xs font-medium text-rose-400">
            {editError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-800/80 pt-3">
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setEditError(null);
            }}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-slate-100 cursor-pointer"
          >
            Отмена
          </button>

          {editing.source === 'submissions' ? (
            <>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleSubmitSubmissionEdit('approved_hidden')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070A11] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer disabled:opacity-50"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Сохранить без публикации</span>
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleSubmitSubmissionEdit('published')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer disabled:opacity-50"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Опубликовать для всех</span>
              </button>
            </>
          ) : (
            <>
              {hasStandardOverride && (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() =>
                    void handleResetStandardOverride(wordId, editing.wordWithGap)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070A11] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Сбросить к стандартному</span>
                </button>
              )}
              {editing.isCommunity && (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleSubmitCatalogEdit('approved_hidden')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070A11] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer disabled:opacity-50"
                >
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Снять с публикации</span>
                </button>
              )}
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleSubmitCatalogEdit('published')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer disabled:opacity-50"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Сохранить для всех</span>
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-50 text-balance">
            Панель администратора
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Проверка предложенных слов, правка любых слов для всех и управление базой.
          </p>
          {adminEmail && (
            <p className="mt-1 text-xs text-sky-400/90">
              Вы вошли как {adminEmail}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {onRefresh && (
            <button
              type="button"
              disabled={isRefreshing}
              onClick={() => void handleManualRefresh()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#101622]/85 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isRefreshing ? 'Обновление...' : 'Обновить'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onCloseAdmin}
            className="rounded-xl border border-slate-700 bg-[#101622]/85 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 cursor-pointer whitespace-nowrap"
          >
            Выйти из админки
          </button>
        </div>
      </div>

      {syncError && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
          <span>{syncError}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Разделы администрирования"
          className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md sm:inline-flex sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'submissions'}
            onClick={() => switchTab('submissions')}
            className={`min-h-[40px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap sm:flex-none sm:px-3.5 cursor-pointer touch-manipulation ${
              tab === 'submissions'
                ? 'bg-slate-800 text-slate-50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Заявки ({pendingCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'catalog'}
            onClick={() => switchTab('catalog')}
            className={`min-h-[40px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap sm:flex-none sm:px-3.5 cursor-pointer touch-manipulation ${
              tab === 'catalog'
                ? 'bg-slate-800 text-slate-50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Вся база ({allGlobalWords.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'reports'}
            onClick={() => switchTab('reports')}
            className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap sm:flex-none sm:px-3.5 cursor-pointer touch-manipulation ${
              tab === 'reports'
                ? 'bg-slate-800 text-slate-50'
                : openReportsCount > 0
                  ? 'bg-rose-500/10 text-rose-200 hover:bg-rose-500/20'
                  : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Ошибки ({openReportsCount})</span>
          </button>
        </div>

        {actionNotice && (
          <p className="text-xs font-medium text-emerald-300">{actionNotice}</p>
        )}
      </div>

      {openReportsCount > 0 && tab !== 'reports' && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-rose-100">
            <Flag className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            <div className="leading-relaxed">
              <span className="font-semibold">
                Жалобы на слова ({openReportsCount}):
              </span>{' '}
              <span>
                {openReports
                  .slice(0, 5)
                  .map((r) => `«${r.fullWord || r.wordWithGap || r.wordId}»`)
                  .join(', ')}
                {openReports.length > 5
                  ? ` и ещё ${openReports.length - 5}`
                  : ''}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => switchTab('reports')}
            className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-lg bg-rose-500/85 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-400 cursor-pointer touch-manipulation"
          >
            Открыть
          </button>
        </div>
      )}

      {tab === 'submissions' ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800/80 bg-[#101622]/85 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
          {communityWords.length === 0 ? (
            <div className="px-6 py-14 text-center text-sm text-slate-400">
              Пользователи пока не отправляли слова на общую проверку.
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {communityWords.map((word) => {
                const isEditing =
                  editing?.id === word.id && editing.source === 'submissions';
                const isStress = word.egeTask === 4;
                const gapIdx = isStress
                  ? findStressIndex(word.fullWord) ?? -1
                  : word.wordWithGap.indexOf('_');
                const correctOpt = word.options[word.correctOptionIndex] || '';
                const isBusy = busyId === word.id;

                if (isEditing) {
                  return (
                    <React.Fragment key={word.id}>
                      {renderEditForm(word.id)}
                    </React.Fragment>
                  );
                }

                return (
                  <article
                    key={word.id}
                    className="flex flex-col gap-3 px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h2 className="font-display text-lg sm:text-xl">
                          <BoldVowelsText
                            text={word.fullWord}
                            targetStart={gapIdx >= 0 ? gapIdx : undefined}
                            targetLength={isStress ? 1 : Array.from(correctOpt).length}
                            targetTone="correct"
                          />
                        </h2>
                        {word.parenthetical && (
                          <span className="text-base text-slate-400">
                            ({word.parenthetical})
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>Задание {word.egeTask ?? 9}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            word.status === 'published'
                              ? 'text-emerald-300'
                              : word.status === 'pending'
                                ? 'text-sky-300'
                                : 'text-slate-300'
                          }
                        >
                          {STATUS_LABELS[word.status]}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span>Варианты: {word.options.join(' / ')}</span>
                      {word.checkWord && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Проверочное: {word.checkWord}</span>
                        </>
                      )}
                    </div>

                    {word.rule && (
                      <p className="text-sm leading-relaxed text-slate-300/90">
                        {word.rule}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => startEdit(word, 'submissions')}
                        className="rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 cursor-pointer"
                      >
                        Редактировать / доп. вариант
                      </button>

                      {word.status !== 'published' ? (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleSaveStatus(word, 'published')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Опубликовать</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleSaveStatus(word, 'approved_hidden')
                          }
                          className="rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-slate-100 cursor-pointer disabled:opacity-50"
                        >
                          Снять с публикации
                        </button>
                      )}

                      {confirmDeleteId === word.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDeleteSubmission(word)}
                            className="rounded-lg bg-rose-500/20 px-2.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/30 cursor-pointer"
                          >
                            Подтвердить удаление
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1.5 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                          >
                            Отмена
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(word.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Удалить</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Найти любое слово из всей базы..."
                className="w-full rounded-xl border border-slate-700/80 bg-[#101622]/90 py-2.5 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch('')}
                  aria-label="Очистить поиск"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-100 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1">
              {(['all', 9, 10, 11, 12, 13, 14, 15, 4] as const).map((task) => (
                <button
                  key={String(task)}
                  type="button"
                  onClick={() => {
                    setCatalogTaskFilter(task);
                    setEditing(null);
                    setEditError(null);
                    setConfirmDeleteId(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    catalogTaskFilter === task
                      ? 'bg-slate-800 text-slate-50'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {task === 'all' ? 'Все' : `№ ${task}`}
                </button>
              ))}
            </div>
          </div>

          {globalDeletedWords.length > 0 && (
            <div className="rounded-2xl border border-slate-800/80 bg-[#101622]/75 p-4 sm:p-5">
              <div className="text-xs font-semibold text-slate-300">
                Удалённые для всех стандартные слова ({globalDeletedWords.length})
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {globalDeletedWords.map((rec) => (
                  <button
                    key={rec.wordId}
                    type="button"
                    disabled={busyId === rec.wordId}
                    onClick={() => void handleRestoreGlobal(rec)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400/50 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3 text-sky-300" aria-hidden="true" />
                    <span>
                      {rec.fullWord} (№ {rec.egeTask})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#101622]/85 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
            {filteredCatalog.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-slate-400">
                Слова по вашему запросу не найдены.
              </div>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {visibleCatalog.map((word) => {
                  const isEditing =
                    editing?.id === word.id && editing.source === 'catalog';
                  const isStress = word.egeTask === 4;
                  const gapIdx = isStress
                    ? findStressIndex(word.fullWord) ?? -1
                    : word.wordWithGap.indexOf('_');
                  const correctOpt = word.options[word.correctOptionIndex] || '';
                  const isConfirming = confirmDeleteId === word.id;
                  const isBusy = busyId === word.id;
                  const hasOverride =
                    !word.isCommunity && Boolean(globalOverrides[word.id]);

                  if (isEditing) {
                    return (
                      <React.Fragment key={word.id}>
                        {renderEditForm(word.id)}
                      </React.Fragment>
                    );
                  }

                  return (
                    <div
                      key={word.id}
                      className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span className="font-display text-base sm:text-lg">
                            <BoldVowelsText
                              text={word.fullWord}
                              targetStart={gapIdx >= 0 ? gapIdx : undefined}
                              targetLength={
                                isStress ? 1 : Array.from(correctOpt).length
                              }
                              targetTone="correct"
                            />
                          </span>
                          {word.parenthetical && (
                            <span className="text-sm text-slate-400">
                              ({word.parenthetical})
                            </span>
                          )}
                          <span className="text-xs text-slate-500">
                            № {word.egeTask ?? 9} ·{' '}
                            {word.isCommunity ? 'Пользовательское' : 'Стандартное'}
                          </span>
                          {hasOverride && (
                            <span className="text-xs text-sky-300">
                              · Изменено админом
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                          <span>Варианты: {word.options.join(' / ')}</span>
                          {word.checkWord && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Проверочное: {word.checkWord}</span>
                            </>
                          )}
                        </div>
                        {word.rule && (
                          <p className="mt-0.5 truncate text-xs text-slate-400 max-w-2xl">
                            {word.rule}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {isConfirming ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDeleteGlobal(word)}
                              className="rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/30 cursor-pointer"
                            >
                              Удалить для всех
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                            >
                              Отмена
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => startEdit(word, 'catalog')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Исправить</span>
                            </button>

                            {hasOverride && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleResetStandardOverride(word.id, word.fullWord)
                                }
                                title="Вернуть исходный стандартный вариант"
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-600 cursor-pointer"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Сбросить</span>
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setEditing(null);
                                setConfirmDeleteId(word.id);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-1.5 text-xs text-rose-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Удалить</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {catalogRemaining > 0 && (
              <div className="flex flex-col items-center gap-2 border-t border-slate-800/80 px-5 py-4">
                <p className="text-xs text-slate-400">
                  Показано {visibleCatalog.length} из {filteredCatalog.length} слов
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setCatalogVisibleCount((prev) => prev + CATALOG_PAGE_SIZE)
                  }
                  className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-700 bg-[#0B0F17] px-5 py-2 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/50 cursor-pointer touch-manipulation"
                >
                  Показать ещё {Math.min(CATALOG_PAGE_SIZE, catalogRemaining)} (осталось {catalogRemaining})
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="mt-5 flex flex-col gap-3">
          {errorReports.length === 0 ? (
            <div className="rounded-2xl border border-slate-800/80 bg-[#101622]/75 px-6 py-12 text-center text-sm text-slate-400">
              Сообщений об ошибках пока нет.
            </div>
          ) : (
            errorReports.map((report) => {
              const isBusy = busyId === report.id;
              const isOpen = report.status === 'open';
              const displayWord =
                report.fullWord?.trim() || report.wordWithGap?.trim() || report.wordId;
              const showGapVariant =
                Boolean(report.wordWithGap?.trim()) &&
                report.wordWithGap.trim() !== displayWord;
              const matchedWord =
                allGlobalWords.find((w) => w.id === report.wordId) ??
                allGlobalWords.find(
                  (w) =>
                    w.fullWord.toLowerCase() === displayWord.toLowerCase() &&
                    (w.egeTask ?? 9) === report.egeTask
                );
              const correctAnswer =
                matchedWord && matchedWord.options[matchedWord.correctOptionIndex];
              const dateStr = report.createdAtMs
                ? new Date(report.createdAtMs).toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '';
              return (
                <div
                  key={report.id}
                  className={`rounded-2xl border px-4 py-4 sm:px-5 ${
                    isOpen
                      ? 'border-rose-500/35 bg-[#101622]/90'
                      : 'border-slate-800/70 bg-[#0D121C]/75 opacity-80'
                  }`}
                >
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-num rounded-md bg-slate-800/90 px-2 py-0.5 text-slate-200">
                          Задание № {report.egeTask}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 font-medium ${
                            isOpen
                              ? 'bg-rose-500/20 text-rose-200'
                              : 'bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          {isOpen ? 'Открыто' : 'Исправлено'}
                        </span>
                        {dateStr && (
                          <span className="text-slate-500">{dateStr}</span>
                        )}
                      </div>

                      <div className="mt-2.5 rounded-xl border border-slate-800/90 bg-[#070A11]/75 px-3.5 py-2.5">
                        <p className="text-[11px] font-medium text-slate-400">
                          Слово с ошибкой
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-xl font-bold text-slate-50 break-words">
                            {report.egeTask === 4 ? (
                              <BoldVowelsText
                                text={displayWord}
                                targetStart={findStressIndex(displayWord)}
                                targetLength={1}
                                targetTone="correct"
                              />
                            ) : (
                              displayWord
                            )}
                          </span>
                          {showGapVariant && (
                            <span className="text-xs text-sky-300">
                              в карточке: {report.wordWithGap}
                            </span>
                          )}
                          {matchedWord?.parenthetical && (
                            <span className="text-xs text-slate-400">
                              ({matchedWord.parenthetical})
                            </span>
                          )}
                        </div>
                        {correctAnswer && (
                          <p className="mt-1 text-xs text-slate-400">
                            Текущий ответ в базе:{' '}
                            <span className="font-semibold text-emerald-300">
                              {correctAnswer}
                            </span>
                          </p>
                        )}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                        <span className="text-slate-400">Причина: </span>
                        {report.reason}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleOpenWordFromReport(report)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer touch-manipulation disabled:opacity-50"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Исправить слово</span>
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleReportStatus(report)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/50 cursor-pointer touch-manipulation disabled:opacity-50"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isOpen ? 'Готово' : 'Открыть'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDeleteReport(report)}
                        title="Удалить сообщение"
                        aria-label="Удалить сообщение об ошибке"
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-800 bg-[#0B0F17] px-2.5 py-2 text-xs text-rose-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 cursor-pointer touch-manipulation disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
};
