import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { EgeTask, SubTopic, WordEntry } from '../types/orthography';
import { BoldVowelsText, findStressIndex } from '../utils/vowelHighlight';

interface DictionaryViewProps {
  words: WordEntry[];
  hiddenWords: WordEntry[];
  hasModifications: boolean;
  onHideWord: (id: string) => void;
  onRestoreHiddenWord: (id: string) => void;
  onRestoreAllHidden: () => void;
  onUpdateWord: (updated: WordEntry) => void;
  onDeleteWord: (id: string) => void;
  onRestoreDefaults: () => void;
  onGoToAdd: () => void;
}

type DictionaryTab = 'active' | 'hidden';
type DictionaryScopeFilter = 'all' | 'custom';
type DictionaryTaskFilter = 'all' | EgeTask;

interface EditDraft {
  id: string;
  wordWithGap: string;
  parenthetical: string;
  egeTask?: EgeTask;
  subTopic?: SubTopic;
  options: string[];
  correctOptionIndex: number;
  maxOptions: number;
  checkWord: string;
  rule: string;
  isCustom?: boolean;
  isCommunity?: boolean;
}

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  words,
  hiddenWords,
  hasModifications,
  onHideWord,
  onRestoreHiddenWord,
  onRestoreAllHidden,
  onUpdateWord,
  onDeleteWord,
  onRestoreDefaults,
  onGoToAdd,
}) => {
  const [activeTab, setActiveTab] = useState<DictionaryTab>('active');
  const [search, setSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState<DictionaryScopeFilter>('all');
  const [taskFilter, setTaskFilter] = useState<DictionaryTaskFilter>('all');
  const [editingDraft, setEditingDraft] = useState<EditDraft | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  const PAGE_SIZE = 40;
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const sourceList = activeTab === 'active' ? words : hiddenWords;

  const filteredWords = useMemo(() => {
    const query = search.trim().toLowerCase();
    return sourceList.filter((w) => {
      if (taskFilter !== 'all' && (w.egeTask ?? 9) !== taskFilter) return false;
      if (activeTab === 'active' && scopeFilter === 'custom' && !w.isCustom) {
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
  }, [sourceList, search, scopeFilter, taskFilter, activeTab]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, scopeFilter, taskFilter, activeTab]);

  const visibleWords = useMemo(
    () => filteredWords.slice(0, visibleCount),
    [filteredWords, visibleCount]
  );

  const remainingCount = Math.max(0, filteredWords.length - visibleWords.length);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || remainingCount <= 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) => prev + PAGE_SIZE);
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [remainingCount]);

  const taskFilterButtons: { value: DictionaryTaskFilter; label: string }[] = [
    { value: 'all', label: 'Все задания' },
    { value: 9, label: '№ 9' },
    { value: 10, label: '№ 10' },
    { value: 11, label: '№ 11' },
    { value: 12, label: '№ 12' },
    { value: 13, label: '№ 13' },
    { value: 14, label: '№ 14' },
    { value: 15, label: '№ 15' },
    { value: 4, label: '№ 4 Ударения' },
  ];

  const startEditing = (word: WordEntry) => {
    setConfirmDeleteId(null);
    setEditError(null);
    setEditingDraft({
      id: word.id,
      wordWithGap: word.wordWithGap,
      parenthetical: word.parenthetical ?? '',
      egeTask: word.egeTask,
      subTopic: word.subTopic,
      options: [...word.options],
      correctOptionIndex: word.correctOptionIndex,
      maxOptions: Math.max(4, word.options.length),
      checkWord: word.checkWord ?? '',
      rule: word.rule ?? '',
      isCustom: word.isCustom,
      isCommunity: word.isCommunity,
    });
  };

  const cancelEditing = () => {
    setEditingDraft(null);
    setEditError(null);
  };

  const handleDraftOptionChange = (idx: number, val: string) => {
    if (!editingDraft) return;
    setEditError(null);
    setEditingDraft({
      ...editingDraft,
      options: editingDraft.options.map((o, i) => (i === idx ? val : o)),
    });
  };

  const handleAddDraftOption = () => {
    if (!editingDraft || editingDraft.options.length >= editingDraft.maxOptions) {
      return;
    }
    setEditingDraft({
      ...editingDraft,
      options: [...editingDraft.options, ''],
    });
  };

  const handleRemoveDraftOption = (idx: number) => {
    if (!editingDraft || editingDraft.options.length <= 1) return;
    const nextOptions = editingDraft.options.filter((_, i) => i !== idx);
    let nextCorrect = editingDraft.correctOptionIndex;
    if (nextCorrect === idx) nextCorrect = 0;
    else if (nextCorrect > idx) nextCorrect -= 1;

    setEditingDraft({
      ...editingDraft,
      options: nextOptions,
      correctOptionIndex: nextCorrect,
    });
  };

  const handleSelectGapLetterInDraft = (idx: number) => {
    if (!editingDraft) return;
    const chars = Array.from(
      editingDraft.wordWithGap.replace(
        '_',
        editingDraft.options[editingDraft.correctOptionIndex] || ''
      )
    );
    const clicked = chars[idx];
    if (!clicked || clicked === ' ') return;

    const before = chars.slice(0, idx).join('');
    const after = chars.slice(idx + 1).join('');
    const nextOptions = [...editingDraft.options];
    nextOptions[editingDraft.correctOptionIndex] = clicked.toLowerCase();

    setEditError(null);
    setEditingDraft({
      ...editingDraft,
      wordWithGap: `${before}_${after}`,
      options: nextOptions,
    });
  };

  const saveEditing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft) return;

    const isStressDraft = editingDraft.egeTask === 4;
    const cleanGap = editingDraft.wordWithGap.trim();

    if (isStressDraft) {
      if (!cleanGap) {
        setEditError('Введите форму слова для отображения в карточке.');
        return;
      }

      const trimmedOptions = editingDraft.options.map((o) => o.trim());
      if (trimmedOptions.some((o) => o.length === 0)) {
        setEditError('Заполните все варианты ударения или удалите пустые.');
        return;
      }

      if (new Set(trimmedOptions).size !== trimmedOptions.length) {
        setEditError('Варианты ответа должны различаться.');
        return;
      }

      const fullWord = trimmedOptions[editingDraft.correctOptionIndex];
      onUpdateWord({
        id: editingDraft.id,
        wordWithGap: cleanGap,
        fullWord,
        parenthetical: editingDraft.parenthetical.trim() || undefined,
        options: trimmedOptions,
        correctOptionIndex: editingDraft.correctOptionIndex,
        egeTask: editingDraft.egeTask,
        subTopic: editingDraft.subTopic,
        checkWord: editingDraft.checkWord.trim() || undefined,
        rule: editingDraft.rule.trim() || undefined,
        isCustom: editingDraft.isCustom,
        isCommunity: editingDraft.isCommunity,
      });

      setEditingDraft(null);
      setEditError(null);
      return;
    }

    if (!cleanGap || (cleanGap.match(/_/g) || []).length !== 1) {
      setEditError('В шаблоне слова должен быть ровно один символ пропуска _.');
      return;
    }

    const trimmedOptions = editingDraft.options.map((o) => o.trim().toLowerCase());
    if (trimmedOptions.some((o) => o.length === 0)) {
      setEditError('Заполните все варианты ответа или удалите пустые.');
      return;
    }

    if (new Set(trimmedOptions).size !== trimmedOptions.length) {
      setEditError('Варианты ответа должны различаться.');
      return;
    }

    const correctOpt = trimmedOptions[editingDraft.correctOptionIndex];
    const fullWord = cleanGap.replace('_', correctOpt);

    onUpdateWord({
      id: editingDraft.id,
      wordWithGap: cleanGap,
      fullWord,
      parenthetical: editingDraft.parenthetical.trim() || undefined,
      options: trimmedOptions,
      correctOptionIndex: editingDraft.correctOptionIndex,
      egeTask: editingDraft.egeTask,
      subTopic: editingDraft.subTopic,
      checkWord: editingDraft.checkWord.trim() || undefined,
      rule: editingDraft.rule.trim() || undefined,
      isCustom: editingDraft.isCustom,
      isCommunity: editingDraft.isCommunity,
    });

    setEditingDraft(null);
    setEditError(null);
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-50 text-balance">
            Словарь и корзина скрытых
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            В тренировке: <span className="font-mono-num text-slate-200">{words.length}</span> · в
            корзине: <span className="font-mono-num text-slate-200">{hiddenWords.length}</span> ·
            проверяемая буква подчёркнута
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {activeTab === 'hidden' && hiddenWords.length > 0 && (
            <button
              type="button"
              onClick={onRestoreAllHidden}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#101622]/85 px-3.5 py-2 text-xs font-medium text-sky-300 transition-colors hover:border-sky-400/50 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Вернуть все слова</span>
            </button>
          )}
          {activeTab === 'active' && hasModifications && (
            <button
              type="button"
              onClick={onRestoreDefaults}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#101622]/85 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Восстановить стандартные</span>
            </button>
          )}
          <button
            type="button"
            onClick={onGoToAdd}
            className="rounded-xl border border-slate-700 bg-[#101622]/85 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200 cursor-pointer"
          >
            Добавить слово
          </button>
        </div>
      </div>

      {/* Dictionary Tabs: Active vs Hidden Basket (Eye icon) */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Разделы словаря"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'active'}
            onClick={() => {
              setActiveTab('active');
              setEditingDraft(null);
              setEditError(null);
              setConfirmDeleteId(null);
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'active'
                ? 'bg-slate-800 text-slate-50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Все слова ({words.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hidden'}
            onClick={() => {
              setActiveTab('hidden');
              setEditingDraft(null);
              setEditError(null);
              setConfirmDeleteId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'hidden'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Корзина ({hiddenWords.length})</span>
          </button>
        </div>

        {activeTab === 'active' && (
          <div
            role="group"
            aria-label="Источник слов"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setScopeFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scopeFilter === 'all'
                  ? 'bg-slate-800 text-slate-50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Все
            </button>
            <button
              type="button"
              onClick={() => setScopeFilter('custom')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scopeFilter === 'custom'
                  ? 'bg-slate-800 text-slate-50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Мои слова
            </button>
          </div>
        )}
      </div>

      {/* Dedicated Search & Task Filter */}
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти слово, проверочное или правило..."
            aria-label="Поиск слова в словаре"
            className="w-full rounded-xl border border-slate-700/80 bg-[#101622]/90 py-2.5 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 backdrop-blur-md focus:border-sky-400 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Очистить поиск"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Фильтр словаря по заданиям ЕГЭ"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#101622]/85 p-1 backdrop-blur-md self-start"
        >
          {taskFilterButtons.map((btn) => {
            const active = taskFilter === btn.value;
            return (
              <button
                key={String(btn.value)}
                type="button"
                onClick={() => setTaskFilter(btn.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
      </div>

      {/* Word List */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800/80 bg-[#101622]/85 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
        {filteredWords.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-400">
            {activeTab === 'hidden'
              ? hiddenWords.length === 0
                ? 'Корзина скрытых слов пуста. Нажмите на перечёркнутый глаз на любой карточке во время тренировки, чтобы убрать её сюда.'
                : 'В корзине по вашему запросу слова не найдены.'
              : 'По вашему запросу слова не найдены.'}
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {visibleWords.map((word) => {
              const isEditing = editingDraft?.id === word.id;
              const isConfirmingDelete = confirmDeleteId === word.id;
              const isStressWord = word.egeTask === 4;
              const gapIdx = isStressWord
                ? findStressIndex(word.fullWord) ?? -1
                : word.wordWithGap.indexOf('_');
              const correctOpt = word.options[word.correctOptionIndex] || '';

              if (activeTab === 'active' && isEditing && editingDraft) {
                const isStressDraft = editingDraft.egeTask === 4;
                const draftFullChars = isStressDraft
                  ? []
                  : Array.from(
                      editingDraft.wordWithGap.replace(
                        '_',
                        editingDraft.options[editingDraft.correctOptionIndex] || ''
                      )
                    );

                return (
                  <form
                    key={word.id}
                    onSubmit={saveEditing}
                    className="flex flex-col gap-4 bg-[#0D1320]/90 p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-sky-300">
                        Редактирование карточки
                      </span>
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        Закрыть
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-300">
                          {isStressDraft
                            ? 'Нейтральная форма слова (для карточки)'
                            : 'Слово с пропуском (_)'}
                        </label>
                        <input
                          type="text"
                          value={editingDraft.wordWithGap}
                          onChange={(e) => {
                            setEditError(null);
                            setEditingDraft({
                              ...editingDraft,
                              wordWithGap: e.target.value,
                            });
                          }}
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                        />
                        {draftFullChars.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-1">
                            <span className="mr-1 text-[11px] text-slate-400">
                              Кликните букву для пропуска:
                            </span>
                            {draftFullChars.map((ch, idx) => {
                              const isGap = editingDraft.wordWithGap.indexOf('_') === idx;
                              return (
                                <button
                                  key={`${ch}-${idx}`}
                                  type="button"
                                  onClick={() => handleSelectGapLetterInDraft(idx)}
                                  className={`min-w-[28px] rounded-md border px-1.5 py-0.5 text-xs transition-colors cursor-pointer ${
                                    isGap
                                      ? 'border-sky-400 bg-sky-500/20 font-bold text-sky-200'
                                      : 'border-slate-700 bg-[#070A11] text-slate-300 hover:border-slate-500'
                                  }`}
                                >
                                  {ch}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          В скобках рядом
                        </label>
                        <input
                          type="text"
                          value={editingDraft.parenthetical}
                          onChange={(e) =>
                            setEditingDraft({
                              ...editingDraft,
                              parenthetical: e.target.value,
                            })
                          }
                          placeholder="невесты, тигра..."
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-300">
                          Варианты ответа (1–{editingDraft.maxOptions})
                        </span>
                        {editingDraft.options.length < editingDraft.maxOptions && (
                          <button
                            type="button"
                            onClick={handleAddDraftOption}
                            className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                            <span>Вариант</span>
                          </button>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-col gap-1.5">
                        {editingDraft.options.map((opt, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#070A11] px-2.5 py-1"
                          >
                            <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer shrink-0">
                              <input
                                type="radio"
                                name={`edit-correct-${word.id}`}
                                checked={editingDraft.correctOptionIndex === idx}
                                onChange={() =>
                                  setEditingDraft({
                                    ...editingDraft,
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
                              onChange={(e) => handleDraftOptionChange(idx, e.target.value)}
                              className="w-full bg-transparent text-sm font-semibold text-slate-100 focus:outline-none"
                            />
                            {editingDraft.options.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveDraftOption(idx)}
                                className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          Проверочное слово
                        </label>
                        <input
                          type="text"
                          value={editingDraft.checkWord}
                          onChange={(e) =>
                            setEditingDraft({
                              ...editingDraft,
                              checkWord: e.target.value,
                            })
                          }
                          placeholder="Необязательно"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          Правило или объяснение
                        </label>
                        <input
                          type="text"
                          value={editingDraft.rule}
                          onChange={(e) =>
                            setEditingDraft({
                              ...editingDraft,
                              rule: e.target.value,
                            })
                          }
                          placeholder="Необязательно"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070A11] px-3.5 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    {editError && (
                      <p role="alert" className="text-xs font-medium text-rose-400">
                        {editError}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-2.5 border-t border-slate-800/80 pt-3">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="rounded-lg px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-slate-100 cursor-pointer"
                      >
                        Отмена
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Сохранить изменения</span>
                      </button>
                    </div>
                  </form>
                );
              }

              return (
                <article
                  key={word.id}
                  className="flex flex-col gap-2 px-5 py-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h2 className="font-display text-lg sm:text-xl">
                        <BoldVowelsText
                          text={word.fullWord}
                          targetStart={gapIdx >= 0 ? gapIdx : undefined}
                          targetLength={
                            isStressWord ? 1 : Array.from(correctOpt).length
                          }
                          targetTone="correct"
                        />
                      </h2>
                      {word.parenthetical && (
                        <span className="text-base text-slate-400">
                          (<BoldVowelsText text={word.parenthetical} />)
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 text-xs text-slate-400">
                      <span className="mr-1 whitespace-nowrap">
                        Задание {word.egeTask ?? 9}
                      </span>

                      {activeTab === 'hidden' ? (
                        <button
                          type="button"
                          onClick={() => onRestoreHiddenWord(word.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:border-sky-400/50 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Вернуть</span>
                        </button>
                      ) : isConfirmingDelete ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteWord(word.id);
                              setConfirmDeleteId(null);
                            }}
                            className="rounded-md bg-rose-500/20 px-2 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/30 cursor-pointer"
                          >
                            Удалить
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-md px-2 py-1 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                          >
                            Отмена
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onHideWord(word.id)}
                            aria-label={`Скрыть слово ${word.fullWord} в корзину`}
                            title="Скрыть в корзину"
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
                          >
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => startEditing(word)}
                            aria-label={`Исправить слово ${word.fullWord}`}
                            title="Исправить слово"
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-sky-300 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingDraft(null);
                              setConfirmDeleteId(word.id);
                            }}
                            aria-label={`Удалить слово ${word.fullWord}`}
                            title="Удалить слово"
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Metadata & Check Word */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                    <span>Варианты: {word.options.join(' / ')}</span>
                    {word.checkWord && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          Проверочное:{' '}
                          <span className="text-slate-200">
                            <BoldVowelsText text={word.checkWord} />
                          </span>
                        </span>
                      </>
                    )}
                    {word.isCustom && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-sky-300">Добавлено вами</span>
                      </>
                    )}
                    {word.isCommunity && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-sky-300">Добавлено пользователями</span>
                      </>
                    )}
                  </div>

                  {word.rule && (
                    <p className="text-sm leading-relaxed text-slate-300/90">
                      <BoldVowelsText text={word.rule} />
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {remainingCount > 0 && (
          <div
            ref={loadMoreRef}
            className="flex flex-col items-center gap-2 border-t border-slate-800/80 px-5 py-5"
          >
            <p className="text-xs text-slate-400">
              Показано {visibleWords.length} из {filteredWords.length} слов
            </p>
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-700 bg-[#0B0F17] px-5 py-2 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/50 hover:text-sky-200 cursor-pointer touch-manipulation"
            >
              Показать ещё {Math.min(PAGE_SIZE, remainingCount)} (осталось {remainingCount})
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
