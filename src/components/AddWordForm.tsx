import React, { useMemo, useState } from 'react';
import { Check, Globe, Plus, Trash2, User } from 'lucide-react';
import {
  EGE_TASK_LABELS,
  OrthographyTask,
  SubTopic,
  WordEntry,
} from '../types/orthography';
import { SubmitCommunityWordPayload } from '../services/communityWords';
import { BoldVowelsText, WordGapDisplay } from '../utils/vowelHighlight';

interface AddWordFormProps {
  onAddPersonalWord: (word: WordEntry) => void;
  onSubmitCommunityWord: (payload: SubmitCommunityWordPayload) => Promise<void>;
  onGoToPractice: () => void;
}

type WordAudience = 'personal' | 'everyone';

export const AddWordForm: React.FC<AddWordFormProps> = ({
  onAddPersonalWord,
  onSubmitCommunityWord,
  onGoToPractice,
}) => {
  const [rawWord, setRawWord] = useState('');
  const [gapIndex, setGapIndex] = useState<number | null>(null);
  const [parenthetical, setParenthetical] = useState('');
  const [egeTask, setEgeTask] = useState<OrthographyTask>(9);
  const [subTopic, setSubTopic] = useState<SubTopic | undefined>(undefined);
  const [audience, setAudience] = useState<WordAudience>('personal');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [correctIndex, setCorrectIndex] = useState<number>(0);
  const [checkWord, setCheckWord] = useState('');
  const [rule, setRule] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState<{
    title: string;
    audience: WordAudience;
  } | null>(null);

  const cleanWord = rawWord.trim();
  const hasExplicitGap = cleanWord.includes('_');

  const letterList = useMemo(() => Array.from(cleanWord), [cleanWord]);

  const computedTemplates = useMemo(() => {
    if (!cleanWord) {
      return { wordWithGap: '', fullWord: '' };
    }

    const correctOpt = (options[correctIndex] || '').trim();

    if (hasExplicitGap) {
      return {
        wordWithGap: cleanWord,
        fullWord: correctOpt ? cleanWord.replace('_', correctOpt) : cleanWord,
      };
    }

    if (gapIndex !== null && gapIndex >= 0 && gapIndex < letterList.length) {
      const before = letterList.slice(0, gapIndex).join('');
      const after = letterList.slice(gapIndex + 1).join('');
      return {
        wordWithGap: `${before}_${after}`,
        fullWord: cleanWord,
      };
    }

    return {
      wordWithGap: cleanWord,
      fullWord: cleanWord,
    };
  }, [cleanWord, hasExplicitGap, gapIndex, letterList, options, correctIndex]);

  const handleSelectLetterForGap = (idx: number) => {
    const clickedChar = letterList[idx];
    if (!clickedChar || clickedChar === ' ') return;
    setGapIndex(idx);
    setOptions((prev) => {
      const next = [...prev];
      next[correctIndex] = clickedChar.toLowerCase();
      return next;
    });
    setErrorMsg(null);
  };

  const handleAddOption = () => {
    if (options.length >= 4) return;
    setOptions((prev) => [...prev, '']);
  };

  const handleRemoveOption = (idx: number) => {
    if (options.length <= 1) return;
    const next = options.filter((_, i) => i !== idx);
    setOptions(next);
    if (correctIndex === idx) {
      setCorrectIndex(0);
    } else if (correctIndex > idx) {
      setCorrectIndex(correctIndex - 1);
    }
  };

  const handleOptionChange = (idx: number, value: string) => {
    setOptions((prev) => prev.map((o, i) => (i === idx ? value : o)));
    setErrorMsg(null);
  };

  const handleWordInputChange = (value: string) => {
    setRawWord(value);
    setGapIndex(null);
    setErrorMsg(null);
    setSavedNotice(null);
  };

  const handleTaskChange = (task: OrthographyTask) => {
    setEgeTask(task);
    setSubTopic(undefined);
  };

  const handleSubmitWord = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!cleanWord) {
      setErrorMsg('Введите слово для тренировки.');
      return;
    }

    const trimmedOptions = options.map((o) => o.trim().toLowerCase());
    if (trimmedOptions.some((o) => o.length === 0)) {
      setErrorMsg(
        'Заполните все добавленные поля вариантов ответа или удалите пустые.'
      );
      return;
    }

    const uniqueCheck = new Set(trimmedOptions);
    if (uniqueCheck.size !== trimmedOptions.length) {
      setErrorMsg('Варианты ответа должны отличаться друг от друга.');
      return;
    }

    const gapCount = (computedTemplates.wordWithGap.match(/_/g) || []).length;
    if (gapCount !== 1) {
      setErrorMsg(
        gapCount === 0
          ? 'Нажмите на букву в слове ниже, чтобы сделать в ней пропуск, или поставьте символ _ прямо в тексте слова.'
          : 'В шаблоне слова должен быть ровно один символ пропуска _.'
      );
      return;
    }

    const correctOpt = trimmedOptions[correctIndex];
    const finalFullWord = computedTemplates.wordWithGap.replace('_', correctOpt);
    const resolvedSubTopic: SubTopic | undefined =
      egeTask === 9 && subTopic === 'dictionary'
        ? 'dictionary'
        : egeTask === 10 && subTopic === 'pre_pri'
          ? 'pre_pri'
          : egeTask === 12 && subTopic === 'before_nn'
            ? 'before_nn'
            : undefined;

    const titleText = parenthetical.trim()
      ? `${finalFullWord} (${parenthetical.trim()})`
      : finalFullWord;

    if (audience === 'everyone') {
      setIsSubmitting(true);
      try {
        await onSubmitCommunityWord({
          wordWithGap: computedTemplates.wordWithGap,
          fullWord: finalFullWord,
          parenthetical: parenthetical.trim() || undefined,
          options: trimmedOptions,
          correctOptionIndex: correctIndex,
          egeTask,
          subTopic: resolvedSubTopic,
          checkWord: checkWord.trim() || undefined,
          rule: rule.trim() || undefined,
        });
        setSavedNotice({
          title: titleText,
          audience: 'everyone',
        });
      } catch {
        setErrorMsg(
          'Не удалось отправить слово администратору. Попробуйте ещё раз.'
        );
        setIsSubmitting(false);
        return;
      }
      setIsSubmitting(false);
    } else {
      const newEntry: WordEntry = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        wordWithGap: computedTemplates.wordWithGap,
        fullWord: finalFullWord,
        parenthetical: parenthetical.trim() || undefined,
        options: trimmedOptions,
        correctOptionIndex: correctIndex,
        egeTask,
        subTopic: resolvedSubTopic,
        checkWord: checkWord.trim() || undefined,
        rule: rule.trim() || undefined,
        isCustom: true,
      };
      onAddPersonalWord(newEntry);
      setSavedNotice({
        title: titleText,
        audience: 'personal',
      });
    }

    setRawWord('');
    setGapIndex(null);
    setParenthetical('');
    setEgeTask(9);
    setSubTopic(undefined);
    setOptions(['', '']);
    setCorrectIndex(0);
    setCheckWord('');
    setRule('');
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-50 text-balance">
          Добавить новое слово
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Сохраните слово только для себя или предложите его в общую базу для всех.
        </p>
      </div>

      {savedNotice && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-sm text-emerald-200">
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {savedNotice.audience === 'everyone' ? (
                <>
                  Слово «<BoldVowelsText text={savedNotice.title} />» отправлено администратору на проверку.
                </>
              ) : (
                <>
                  Слово «<BoldVowelsText text={savedNotice.title} />» добавлено в ваш словарь.
                </>
              )}
            </span>
          </div>
          <button
            type="button"
            onClick={onGoToPractice}
            className="text-xs font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200 cursor-pointer self-start sm:self-auto"
          >
            Перейти к тренировке
          </button>
        </div>
      )}

      <form
        onSubmit={(e) => void handleSubmitWord(e)}
        className="flex flex-col gap-6 rounded-2xl border border-slate-800/80 bg-[#101622]/85 p-6 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] sm:p-8"
      >
          {/* Audience / Visibility choice */}
          <div>
            <span className="block text-sm font-medium text-slate-200">
              Кому будет доступно слово
            </span>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setAudience('personal')}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                  audience === 'personal'
                    ? 'border-sky-400 bg-sky-500/15 text-slate-50'
                    : 'border-slate-700 bg-[#0B0F17] text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <div>
                  <div className="text-sm font-medium">Только для меня</div>
                  <div className="text-xs text-slate-400">
                    Появится сразу в вашей тренировке
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAudience('everyone')}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                  audience === 'everyone'
                    ? 'border-sky-400 bg-sky-500/15 text-slate-50'
                    : 'border-slate-700 bg-[#0B0F17] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Globe className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <div>
                  <div className="text-sm font-medium">Для всех</div>
                  <div className="text-xs text-slate-400">
                    Отправится администратору на проверку
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Word + Parenthetical */}
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="word-input"
                className="block text-sm font-medium text-slate-200"
              >
                Слово
              </label>
              <input
                id="word-input"
                type="text"
                value={rawWord}
                onChange={(e) => handleWordInputChange(e.target.value)}
                placeholder="Например: привилегия или пр_вилегия"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-slate-400">
                Введите слово целиком и выберите букву для пропуска ниже (либо сразу впишите{' '}
                <code className="font-mono-num text-slate-300">_</code>).
              </p>
            </div>

            <div>
              <label
                htmlFor="parenthetical-input"
                className="block text-sm font-medium text-slate-200"
              >
                В скобках рядом
              </label>
              <input
                id="parenthetical-input"
                type="text"
                value={parenthetical}
                onChange={(e) => setParenthetical(e.target.value)}
                placeholder="невесты, веселью..."
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-slate-400">Контекст в скобках</p>
            </div>
          </div>

          {/* Interactive letter picker for gap when word has no explicit underscore */}
          {cleanWord.length > 0 && !hasExplicitGap && (
            <div>
              <div className="text-xs font-medium text-slate-300">
                Нажмите на букву, которую нужно скрыть в тесте:
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {letterList.map((ch, idx) => {
                  const isSelected = gapIndex === idx;
                  return (
                    <button
                      key={`${ch}-${idx}`}
                      type="button"
                      onClick={() => handleSelectLetterForGap(idx)}
                      className={`min-w-[36px] rounded-lg border px-2.5 py-1.5 font-display text-base transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-sky-400 bg-sky-500/20 font-bold text-sky-200'
                          : 'border-slate-700 bg-[#0B0F17] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* EGE Task selector */}
          <div>
            <span className="block text-sm font-medium text-slate-200">
              Задание ЕГЭ
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {([9, 10, 11, 12, 13, 14, 15] as OrthographyTask[]).map((task) => {
                const active = egeTask === task;
                return (
                  <button
                    key={task}
                    type="button"
                    onClick={() => handleTaskChange(task)}
                    title={EGE_TASK_LABELS[task]}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                        : 'border-slate-700 bg-[#0B0F17] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Задание {task}
                  </button>
                );
              })}
            </div>

            {egeTask === 9 && (
              <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={subTopic === 'dictionary'}
                  onChange={(e) =>
                    setSubTopic(e.target.checked ? 'dictionary' : undefined)
                  }
                  className="h-4 w-4 accent-sky-400"
                />
                <span>Это словарное слово (показывать в фильтре «Словарные слова»)</span>
              </label>
            )}

            {egeTask === 10 && (
              <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={subTopic === 'pre_pri'}
                  onChange={(e) =>
                    setSubTopic(e.target.checked ? 'pre_pri' : undefined)
                  }
                  className="h-4 w-4 accent-sky-400"
                />
                <span>Это слово на приставку пре-/при-</span>
              </label>
            )}

            {egeTask === 12 && (
              <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={subTopic === 'before_nn'}
                  onChange={(e) =>
                    setSubTopic(e.target.checked ? 'before_nn' : undefined)
                  }
                  className="h-4 w-4 accent-sky-400"
                />
                <span>Это слово на правило «гласная перед Н / НН»</span>
              </label>
            )}
          </div>

          {/* Answer Options (1 to 4, strictly 1 correct) */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="block text-sm font-medium text-slate-200">
                  Варианты ответа (от 1 до 4)
                </span>
                <span className="text-xs text-slate-400">
                  Отметьте кружком единственный верный вариант
                </span>
              </div>

              {options.length < 4 && (
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 cursor-pointer shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Добавить вариант</span>
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              {options.map((opt, idx) => {
                const isCorrectChoice = correctIndex === idx;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B0F17] px-3.5 py-2"
                  >
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer shrink-0">
                      <input
                        type="radio"
                        name="correct-option"
                        checked={isCorrectChoice}
                        onChange={() => setCorrectIndex(idx)}
                        className="h-4 w-4 accent-emerald-400 cursor-pointer"
                      />
                      <span className={isCorrectChoice ? 'text-emerald-300' : 'text-slate-400'}>
                        Верный
                      </span>
                    </label>

                    <input
                      type="text"
                      maxLength={40}
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      placeholder={`Вариант ${idx + 1} (напр. и, нн, чтобы)`}
                      className="w-full bg-transparent px-2 py-1 text-base font-semibold text-slate-100 placeholder:font-normal placeholder:text-slate-500 focus:outline-none"
                    />

                    {options.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(idx)}
                        aria-label={`Удалить вариант ${idx + 1}`}
                        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Check Word & Rule */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="check-word-input"
                className="block text-sm font-medium text-slate-200"
              >
                Проверочное слово (если есть)
              </label>
              <input
                id="check-word-input"
                type="text"
                value={checkWord}
                onChange={(e) => setCheckWord(e.target.value)}
                placeholder="Например: вопль, винт"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="rule-input"
                className="block text-sm font-medium text-slate-200"
              >
                Правило / объяснение (если есть)
              </label>
              <input
                id="rule-input"
                type="text"
                value={rule}
                onChange={(e) => setRule(e.target.value)}
                placeholder="Например: приставка ПРИ- в значении приближения"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Live Preview */}
          {computedTemplates.wordWithGap && (
            <div className="rounded-xl border border-slate-800/80 bg-[#0D121C] p-4">
              <div className="text-xs text-slate-400">Предпросмотр карточки</div>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                <div className="font-display text-2xl">
                  <WordGapDisplay
                    wordWithGap={computedTemplates.wordWithGap}
                    parenthetical={parenthetical.trim() || undefined}
                  />
                </div>
                {computedTemplates.wordWithGap.includes('_') &&
                  options[correctIndex]?.trim() && (
                    <div className="text-sm text-slate-300">
                      Ответ:{' '}
                      <BoldVowelsText
                        text={computedTemplates.wordWithGap.replace(
                          '_',
                          options[correctIndex].trim()
                        )}
                        targetStart={computedTemplates.wordWithGap.indexOf('_')}
                        targetLength={Array.from(options[correctIndex].trim()).length}
                        targetTone="correct"
                      />
                    </div>
                  )}
              </div>
            </div>
          )}

          {errorMsg && (
            <p role="alert" className="text-sm font-medium text-rose-400">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={onGoToPractice}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-100 cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {isSubmitting
                ? 'Отправка...'
                : audience === 'everyone'
                  ? 'Опубликовать для всех'
                  : 'Сохранить слово'}
            </button>
          </div>
        </form>
    </section>
  );
};
