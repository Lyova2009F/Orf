import React from 'react';

interface BoldVowelsTextProps {
  text: string;
  /** Индекс буквы или диапазона, который нужно выделить как проверяемую орфограмму */
  targetStart?: number;
  targetLength?: number;
  targetTone?: 'default' | 'correct' | 'wrong';
  className?: string;
}

/**
 * Рендерит текст без выделения всех гласных жирным,
 * подчёркивая только проверяемую орфограмму при необходимости.
 */
export const BoldVowelsText: React.FC<BoldVowelsTextProps> = ({
  text,
  targetStart,
  targetLength = 1,
  targetTone = 'default',
  className = '',
}) => {
  if (typeof targetStart !== 'number' || targetStart < 0) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);
  const before = chars.slice(0, targetStart).join('');
  const target = chars.slice(targetStart, targetStart + targetLength).join('');
  const after = chars.slice(targetStart + targetLength).join('');

  const toneClass =
    targetTone === 'correct'
      ? 'text-emerald-300 underline decoration-emerald-400 decoration-2 underline-offset-4'
      : targetTone === 'wrong'
        ? 'text-sky-300 underline decoration-sky-400 decoration-2 underline-offset-4'
        : 'text-sky-300 underline decoration-sky-400/80 decoration-2 underline-offset-4';

  return (
    <span className={className}>
      <span>{before}</span>
      <span className={`font-bold ${toneClass}`}>{target}</span>
      <span>{after}</span>
    </span>
  );
};

interface WordGapDisplayProps {
  wordWithGap: string;
  parenthetical?: string;
  revealedLetter?: string;
  tone?: 'neutral' | 'correct' | 'wrong';
}

/**
 * Отображает слово на карточке: до ответа — с пропуском,
 * после ответа — с подставленной правильной буквой.
 */
export const WordGapDisplay: React.FC<WordGapDisplayProps> = ({
  wordWithGap,
  parenthetical,
  revealedLetter,
  tone = 'neutral',
}) => {
  const gapIdx = wordWithGap.indexOf('_');

  if (gapIdx === -1) {
    return (
      <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <span>{wordWithGap}</span>
        {parenthetical && (
          <span className="font-normal text-slate-400 text-[0.72em]">
            ({parenthetical})
          </span>
        )}
      </span>
    );
  }

  const before = wordWithGap.slice(0, gapIdx);
  const after = wordWithGap.slice(gapIdx + 1);

  if (revealedLetter) {
    const full = `${before}${revealedLetter}${after}`;
    return (
      <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <BoldVowelsText
          text={full}
          targetStart={gapIdx}
          targetLength={Array.from(revealedLetter).length}
          targetTone={tone === 'correct' ? 'correct' : 'wrong'}
        />
        {parenthetical && (
          <span className="font-normal text-slate-400 text-[0.72em]">
            ({parenthetical})
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
      <span
        className={
          before.includes(' ') || after.includes(' ')
            ? 'inline'
            : 'inline-flex items-baseline'
        }
      >
        <span>{before}</span>
        <span
          aria-label="пропущенная буква"
          className="mx-1 inline-flex min-w-[1.45em] items-center justify-center rounded-md border border-sky-400/50 bg-sky-500/10 px-1.5 py-0.5 text-center font-semibold text-sky-300"
        >
          ?
        </span>
        <span>{after}</span>
      </span>
      {parenthetical && (
        <span className="font-normal text-slate-400 text-[0.72em]">
          ({parenthetical})
        </span>
      )}
    </span>
  );
};

export function findStressIndex(word: string): number | undefined {
  const chars = Array.from(word);
  const idx = chars.findIndex((ch) => ch !== ch.toLowerCase() && ch === ch.toUpperCase());
  return idx >= 0 ? idx : undefined;
}
