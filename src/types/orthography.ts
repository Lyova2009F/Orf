export type EgeTask = 4 | 9 | 10 | 11 | 12 | 13 | 14 | 15;

export type OrthographyTask = 9 | 10 | 11 | 12 | 13 | 14 | 15;

export type SubTopic = 'dictionary' | 'pre_pri' | 'before_nn';

export type PracticeGroup = 'ege9_12' | 'ege4';

export type Task9SubFilter = 'all' | 'dictionary';

export type Task10SubFilter = 'all' | 'pre_pri';

export type Task12SubFilter = 'all' | 'before_nn';

export type AppView =
  | 'practice'
  | 'mistakes'
  | 'dictionary'
  | 'add'
  | 'admin';

export type CommunityWordStatus = 'pending' | 'approved_hidden' | 'published';

export interface WordEntry {
  id: string;
  /** Слово с символом пропуска `_` на месте орфограммы (или нейтральная строчная форма без ё для задания 4) */
  wordWithGap: string;
  /** Полное правильное написание (для задания 4 — с ударной прописной гласной, например «звонИт») */
  fullWord: string;
  /** Контекстное слово в скобках рядом со словом (например, «невесты», «посла») */
  parenthetical?: string;
  /** Варианты ответа (1–3 для обычных слов, 4 для задания 12, 2–4 для ударений) */
  options: string[];
  /** Индекс единственного правильного варианта */
  correctOptionIndex: number;
  /** Номер задания ЕГЭ (4 — ударения; 9–15 — орфография) */
  egeTask?: EgeTask;
  /** Уточнённая подтема: 'dictionary' (№ 9), 'pre_pri' (№ 10), 'before_nn' (№ 12) */
  subTopic?: SubTopic;
  /** Устаревшее внутреннее поле; в интерфейсе не используется */
  difficulty?: 'easy' | 'medium' | 'hard';
  /** Проверочное или родственное опорное слово (если есть) */
  checkWord?: string;
  /** Правило или объяснение (если есть) */
  rule?: string;
  /** Признак личного слова, добавленного пользователем локально */
  isCustom?: boolean;
  /** Признак общего слова, опубликованного через модерацию */
  isCommunity?: boolean;
}

export interface CommunityWordEntry extends WordEntry {
  status: CommunityWordStatus;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface GlobalDeletedWord {
  wordId: string;
  fullWord: string;
  egeTask: EgeTask;
  deletedAtMs?: number;
}

export interface GlobalWordOverride extends WordEntry {
  updatedAtMs?: number;
}

export type WordErrorReportStatus = 'open' | 'resolved';

export interface WordErrorReport {
  id: string;
  wordId: string;
  wordWithGap: string;
  fullWord: string;
  egeTask: EgeTask;
  reason: string;
  status: WordErrorReportStatus;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface WordPerformance {
  correct: number;
  wrong: number;
  lastResult?: 'correct' | 'wrong';
  /** Находится ли слово на обязательном 3-кратном закреплении после ошибки */
  inRecovery?: boolean;
  /** Счётчик верных ответов подряд в режиме отработки (0..2; на 3-м слово переходит к проверке на следующий день) */
  recoveryStreak?: number;
  /** Через сколько отвеченных слов слово должно выпасть (в пределах следующих 25 слов) */
  dueInTurns?: number;
  /** Через сколько отвеченных слов слово обязательно попадётся повторно после просмотра правила (<= 20 слов) */
  ruleReviewDueInTurns?: number;
  /** Локальная дата (YYYY-MM-DD), с которой слово должно ещё раз выпасть на следующий день */
  nextDayDueDate?: string;
  /** Временное охлаждение на 30 слов после верного ответа на обычное слово */
  normalCooldownTurns?: number;
}

export interface UserStats {
  totalCorrect: number;
  totalWrong: number;
  streak: number;
  bestStreak: number;
  byWordId: Record<string, WordPerformance>;
}

export const EGE_TASK_LABELS: Record<EgeTask, string> = {
  4: 'Задание 4 (Ударения)',
  9: 'Задание 9 (Корни)',
  10: 'Задание 10 (Приставки)',
  11: 'Задание 11 (Суффиксы)',
  12: 'Задание 12 (Окончания и причастия)',
  13: 'Задание 13 (НЕ и НИ)',
  14: 'Задание 14 (Слитное, раздельное и дефисное написание)',
  15: 'Задание 15 (Н и НН в разных частях речи)',
};
