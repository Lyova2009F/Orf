import {
  DocumentData,
  QuerySnapshot,
  Timestamp,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDocs,
  getDocsFromServer,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  CommunityWordEntry,
  CommunityWordStatus,
  EgeTask,
  GlobalDeletedWord,
  GlobalWordOverride,
  SubTopic,
  WordErrorReport,
  WordErrorReportStatus,
} from '../types/orthography';

const COMMUNITY_WORDS_COLLECTION = 'communityWords';
const GLOBAL_DELETED_COLLECTION = 'globalDeletedWords';
const GLOBAL_OVERRIDES_COLLECTION = 'globalWordOverrides';
const WORD_ERROR_REPORTS_COLLECTION = 'wordErrorReports';

function timestampToMs(value: unknown): number | undefined {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return undefined;
}

function normalizeEgeTask(value: unknown): EgeTask {
  if (
    value === 4 ||
    value === 9 ||
    value === 10 ||
    value === 11 ||
    value === 12 ||
    value === 13 ||
    value === 14 ||
    value === 15
  ) {
    return value;
  }
  return 9;
}

function normalizeStatus(value: unknown): CommunityWordStatus {
  if (
    value === 'pending' ||
    value === 'approved_hidden' ||
    value === 'published'
  ) {
    return value;
  }
  return 'pending';
}

function normalizeSubTopic(value: unknown): SubTopic | undefined {
  if (
    value === 'dictionary' ||
    value === 'pre_pri' ||
    value === 'before_nn'
  ) {
    return value;
  }
  return undefined;
}

function logSnapshotError(
  error: Error,
  operation: OperationType,
  path: string,
  onError?: (err: Error) => void
) {
  if (onError) {
    onError(error);
  }
  try {
    handleFirestoreError(error, operation, path);
  } catch {
    // Already logged cleanly via handleFirestoreError
  }
}

function parseCommunitySnapshot(
  snapshot: QuerySnapshot<DocumentData>
): CommunityWordEntry[] {
  const items: CommunityWordEntry[] = [];
  for (const snap of snapshot.docs) {
    const data = snap.data();
    if (
      typeof data.wordWithGap !== 'string' ||
      typeof data.fullWord !== 'string' ||
      !Array.isArray(data.options) ||
      data.options.length === 0
    ) {
      continue;
    }
    const options = data.options.filter(
      (x): x is string => typeof x === 'string' && x.length > 0
    );
    if (options.length === 0) continue;
    const rawIdx =
      typeof data.correctOptionIndex === 'number' ? data.correctOptionIndex : 0;
    const safeIdx = rawIdx >= 0 && rawIdx < options.length ? rawIdx : 0;

    items.push({
      id: snap.id,
      wordWithGap: data.wordWithGap,
      fullWord: data.fullWord,
      parenthetical:
        typeof data.parenthetical === 'string' && data.parenthetical
          ? data.parenthetical
          : undefined,
      options,
      correctOptionIndex: safeIdx,
      egeTask: normalizeEgeTask(data.egeTask),
      subTopic: normalizeSubTopic(data.subTopic),
      checkWord:
        typeof data.checkWord === 'string' && data.checkWord
          ? data.checkWord
          : undefined,
      rule: typeof data.rule === 'string' && data.rule ? data.rule : undefined,
      status: normalizeStatus(data.status),
      isCommunity: true,
      createdAtMs: timestampToMs(data.createdAt),
      updatedAtMs: timestampToMs(data.updatedAt),
    });
  }
  const statusRank: Record<CommunityWordStatus, number> = {
    pending: 0,
    approved_hidden: 1,
    published: 2,
  };
  items.sort((a, b) => {
    const rankDiff = statusRank[a.status] - statusRank[b.status];
    if (rankDiff !== 0) return rankDiff;
    return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
  });
  return items;
}

function parseGlobalDeletedSnapshot(
  snapshot: QuerySnapshot<DocumentData>
): GlobalDeletedWord[] {
  const records: GlobalDeletedWord[] = [];
  for (const snap of snapshot.docs) {
    const data = snap.data();
    if (
      typeof data.wordId !== 'string' ||
      typeof data.fullWord !== 'string'
    ) {
      continue;
    }
    records.push({
      wordId: data.wordId,
      fullWord: data.fullWord,
      egeTask: normalizeEgeTask(data.egeTask),
      deletedAtMs: timestampToMs(data.deletedAt),
    });
  }
  records.sort((a, b) => (b.deletedAtMs ?? 0) - (a.deletedAtMs ?? 0));
  return records;
}

function parseGlobalOverridesSnapshot(
  snapshot: QuerySnapshot<DocumentData>
): Record<string, GlobalWordOverride> {
  const map: Record<string, GlobalWordOverride> = {};
  for (const snap of snapshot.docs) {
    const data = snap.data();
    if (
      typeof data.wordId !== 'string' ||
      typeof data.wordWithGap !== 'string' ||
      typeof data.fullWord !== 'string' ||
      !Array.isArray(data.options) ||
      data.options.length === 0
    ) {
      continue;
    }
    const options = data.options.filter(
      (x): x is string => typeof x === 'string' && x.length > 0
    );
    if (options.length === 0) continue;
    const rawIdx =
      typeof data.correctOptionIndex === 'number' ? data.correctOptionIndex : 0;
    const safeIdx = rawIdx >= 0 && rawIdx < options.length ? rawIdx : 0;

    map[data.wordId] = {
      id: data.wordId,
      wordWithGap: data.wordWithGap,
      fullWord: data.fullWord,
      parenthetical:
        typeof data.parenthetical === 'string' && data.parenthetical
          ? data.parenthetical
          : undefined,
      options,
      correctOptionIndex: safeIdx,
      egeTask: normalizeEgeTask(data.egeTask),
      subTopic: normalizeSubTopic(data.subTopic),
      checkWord:
        typeof data.checkWord === 'string' && data.checkWord
          ? data.checkWord
          : undefined,
      rule: typeof data.rule === 'string' && data.rule ? data.rule : undefined,
      updatedAtMs: timestampToMs(data.updatedAt),
    };
  }
  return map;
}

function buildCommunityWordsQuery(isAdmin: boolean) {
  const col = collection(db, COMMUNITY_WORDS_COLLECTION);
  return isAdmin ? col : query(col, where('status', '==', 'published'));
}

export async function fetchCommunityWordsOnce(
  isAdmin = false
): Promise<CommunityWordEntry[]> {
  const path = COMMUNITY_WORDS_COLLECTION;
  const q = buildCommunityWordsQuery(isAdmin);
  try {
    const snapshot = await getDocsFromServer(q);
    return parseCommunitySnapshot(snapshot);
  } catch (serverErr) {
    try {
      const fallback = await getDocs(q);
      return parseCommunitySnapshot(fallback);
    } catch {
      handleFirestoreError(serverErr, OperationType.LIST, path);
    }
  }
}

export async function fetchGlobalDeletedWordsOnce(): Promise<
  GlobalDeletedWord[]
> {
  const path = GLOBAL_DELETED_COLLECTION;
  try {
    const snapshot = await getDocsFromServer(collection(db, path));
    return parseGlobalDeletedSnapshot(snapshot);
  } catch (serverErr) {
    try {
      const fallback = await getDocs(collection(db, path));
      return parseGlobalDeletedSnapshot(fallback);
    } catch {
      handleFirestoreError(serverErr, OperationType.LIST, path);
    }
  }
}

export async function fetchGlobalWordOverridesOnce(): Promise<
  Record<string, GlobalWordOverride>
> {
  const path = GLOBAL_OVERRIDES_COLLECTION;
  try {
    const snapshot = await getDocsFromServer(collection(db, path));
    return parseGlobalOverridesSnapshot(snapshot);
  } catch (serverErr) {
    try {
      const fallback = await getDocs(collection(db, path));
      return parseGlobalOverridesSnapshot(fallback);
    } catch {
      handleFirestoreError(serverErr, OperationType.LIST, path);
    }
  }
}

export function subscribeCommunityWords(
  onUpdate: (words: CommunityWordEntry[]) => void,
  onError?: (err: Error) => void,
  isAdmin = false
): () => void {
  const q = buildCommunityWordsQuery(isAdmin);
  return onSnapshot(
    q,
    (snapshot) => {
      onUpdate(parseCommunitySnapshot(snapshot));
    },
    (error) => {
      logSnapshotError(
        error,
        OperationType.LIST,
        COMMUNITY_WORDS_COLLECTION,
        onError
      );
    }
  );
}

export function subscribeGlobalDeletedWords(
  onUpdate: (records: GlobalDeletedWord[]) => void,
  onError?: (err: Error) => void
): () => void {
  return onSnapshot(
    collection(db, GLOBAL_DELETED_COLLECTION),
    (snapshot) => {
      onUpdate(parseGlobalDeletedSnapshot(snapshot));
    },
    (error) => {
      logSnapshotError(
        error,
        OperationType.LIST,
        GLOBAL_DELETED_COLLECTION,
        onError
      );
    }
  );
}

export function subscribeGlobalWordOverrides(
  onUpdate: (overrides: Record<string, GlobalWordOverride>) => void,
  onError?: (err: Error) => void
): () => void {
  return onSnapshot(
    collection(db, GLOBAL_OVERRIDES_COLLECTION),
    (snapshot) => {
      onUpdate(parseGlobalOverridesSnapshot(snapshot));
    },
    (error) => {
      logSnapshotError(
        error,
        OperationType.LIST,
        GLOBAL_OVERRIDES_COLLECTION,
        onError
      );
    }
  );
}

export interface SubmitCommunityWordPayload {
  wordWithGap: string;
  fullWord: string;
  parenthetical?: string;
  options: string[];
  correctOptionIndex: number;
  egeTask: EgeTask;
  subTopic?: SubTopic;
  checkWord?: string;
  rule?: string;
}

function buildWritePayload(
  payload: SubmitCommunityWordPayload,
  useDeleteFieldForEmpty: boolean
): Record<string, unknown> {
  const cleanOptions = payload.options
    .map((o) => o.trim().slice(0, 100))
    .filter((o) => o.length > 0)
    .slice(0, 4);
  const safeCorrectIndex =
    cleanOptions.length > 0
      ? Math.max(
          0,
          Math.min(cleanOptions.length - 1, Math.trunc(payload.correctOptionIndex))
        )
      : 0;

  const docData: Record<string, unknown> = {
    wordWithGap: payload.wordWithGap.trim().slice(0, 100),
    fullWord: payload.fullWord.trim().slice(0, 100),
    options: cleanOptions,
    correctOptionIndex: safeCorrectIndex,
    egeTask: normalizeEgeTask(payload.egeTask),
  };

  if (payload.parenthetical?.trim()) {
    docData.parenthetical = payload.parenthetical.trim().slice(0, 120);
  } else if (useDeleteFieldForEmpty) {
    docData.parenthetical = deleteField();
  }

  if (payload.subTopic) {
    docData.subTopic = payload.subTopic;
  } else if (useDeleteFieldForEmpty) {
    docData.subTopic = deleteField();
  }

  if (payload.checkWord?.trim()) {
    docData.checkWord = payload.checkWord.trim().slice(0, 200);
  } else if (useDeleteFieldForEmpty) {
    docData.checkWord = deleteField();
  }

  if (payload.rule?.trim()) {
    docData.rule = payload.rule.trim().slice(0, 1000);
  } else if (useDeleteFieldForEmpty) {
    docData.rule = deleteField();
  }

  return docData;
}

export async function submitWordForAll(
  payload: SubmitCommunityWordPayload
): Promise<string> {
  const docId = `cw-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${COMMUNITY_WORDS_COLLECTION}/${docId}`;
  try {
    const docData = buildWritePayload(payload, false);
    await setDoc(doc(db, COMMUNITY_WORDS_COLLECTION, docId), {
      ...docData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminUpdateCommunityWord(
  wordId: string,
  payload: SubmitCommunityWordPayload,
  status: CommunityWordStatus
): Promise<void> {
  const path = `${COMMUNITY_WORDS_COLLECTION}/${wordId}`;
  try {
    const docData = buildWritePayload(payload, true);
    await updateDoc(doc(db, COMMUNITY_WORDS_COLLECTION, wordId), {
      ...docData,
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteCommunityWord(wordId: string): Promise<void> {
  const path = `${COMMUNITY_WORDS_COLLECTION}/${wordId}`;
  try {
    await deleteDoc(doc(db, COMMUNITY_WORDS_COLLECTION, wordId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveGlobalWordOverride(
  wordId: string,
  payload: SubmitCommunityWordPayload
): Promise<void> {
  const safeId = wordId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const path = `${GLOBAL_OVERRIDES_COLLECTION}/${safeId}`;
  try {
    const docData = buildWritePayload(payload, false);
    await setDoc(doc(db, GLOBAL_OVERRIDES_COLLECTION, safeId), {
      wordId: safeId,
      ...docData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminResetGlobalWordOverride(wordId: string): Promise<void> {
  const safeId = wordId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const path = `${GLOBAL_OVERRIDES_COLLECTION}/${safeId}`;
  try {
    await deleteDoc(doc(db, GLOBAL_OVERRIDES_COLLECTION, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminDeleteGlobalWord(word: {
  id: string;
  fullWord: string;
  egeTask?: EgeTask;
}): Promise<void> {
  const safeId = word.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const path = `${GLOBAL_DELETED_COLLECTION}/${safeId}`;
  try {
    await setDoc(doc(db, GLOBAL_DELETED_COLLECTION, safeId), {
      wordId: safeId,
      fullWord: word.fullWord.slice(0, 120),
      egeTask: normalizeEgeTask(word.egeTask),
      deletedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminRestoreGlobalWord(wordId: string): Promise<void> {
  const path = `${GLOBAL_DELETED_COLLECTION}/${wordId}`;
  try {
    await deleteDoc(doc(db, GLOBAL_DELETED_COLLECTION, wordId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function normalizeReportStatus(value: unknown): WordErrorReportStatus {
  return value === 'resolved' ? 'resolved' : 'open';
}

function parseWordErrorReportsSnapshot(
  snapshot: QuerySnapshot<DocumentData>
): WordErrorReport[] {
  const items: WordErrorReport[] = [];
  for (const snap of snapshot.docs) {
    const data = snap.data();
    const rawWordId = typeof data.wordId === 'string' ? data.wordId.trim() : '';
    const rawGap =
      typeof data.wordWithGap === 'string' ? data.wordWithGap.trim() : '';
    const rawFull =
      typeof data.fullWord === 'string' ? data.fullWord.trim() : '';
    const rawReason =
      typeof data.reason === 'string' ? data.reason.trim() : '';
    if (!rawWordId && !rawGap && !rawFull) {
      continue;
    }
    const safeFull = rawFull || rawGap || rawWordId;
    const safeGap = rawGap || rawFull || rawWordId;
    items.push({
      id: snap.id,
      wordId: rawWordId || snap.id,
      wordWithGap: safeGap,
      fullWord: safeFull,
      egeTask: normalizeEgeTask(data.egeTask),
      reason: rawReason || 'Неточность в карточке слова',
      status: normalizeReportStatus(data.status),
      createdAtMs: timestampToMs(data.createdAt),
      updatedAtMs: timestampToMs(data.updatedAt),
    });
  }
  items.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === 'open' ? -1 : 1;
    }
    return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
  });
  return items;
}

export async function fetchWordErrorReportsOnce(): Promise<WordErrorReport[]> {
  const path = WORD_ERROR_REPORTS_COLLECTION;
  const q = query(collection(db, path), limit(100));
  try {
    const snapshot = await getDocsFromServer(q);
    return parseWordErrorReportsSnapshot(snapshot);
  } catch (serverErr) {
    try {
      const fallback = await getDocs(q);
      return parseWordErrorReportsSnapshot(fallback);
    } catch {
      handleFirestoreError(serverErr, OperationType.LIST, path);
    }
  }
}

export function subscribeWordErrorReports(
  onUpdate: (reports: WordErrorReport[]) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(collection(db, WORD_ERROR_REPORTS_COLLECTION), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      onUpdate(parseWordErrorReportsSnapshot(snapshot));
    },
    (error) => {
      logSnapshotError(
        error,
        OperationType.LIST,
        WORD_ERROR_REPORTS_COLLECTION,
        onError
      );
    }
  );
}

export interface SubmitWordErrorReportPayload {
  wordId: string;
  wordWithGap: string;
  fullWord: string;
  egeTask?: EgeTask;
  reason: string;
}

export async function submitWordErrorReport(
  payload: SubmitWordErrorReportPayload
): Promise<string> {
  const docId = `wr-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${WORD_ERROR_REPORTS_COLLECTION}/${docId}`;
  const safeWordId =
    payload.wordId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128) || 'unknown';
  const safeWordWithGap = payload.wordWithGap.trim().slice(0, 100) || safeWordId;
  const safeFullWord = payload.fullWord.trim().slice(0, 100) || safeWordWithGap;
  const safeReason =
    payload.reason.trim().slice(0, 400) || 'Неточность в карточке слова';

  try {
    await setDoc(doc(db, WORD_ERROR_REPORTS_COLLECTION, docId), {
      wordId: safeWordId,
      wordWithGap: safeWordWithGap,
      fullWord: safeFullWord,
      egeTask: normalizeEgeTask(payload.egeTask),
      reason: safeReason,
      status: 'open',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminSetReportStatus(
  reportId: string,
  status: WordErrorReportStatus
): Promise<void> {
  const path = `${WORD_ERROR_REPORTS_COLLECTION}/${reportId}`;
  try {
    await updateDoc(doc(db, WORD_ERROR_REPORTS_COLLECTION, reportId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteWordErrorReport(reportId: string): Promise<void> {
  const path = `${WORD_ERROR_REPORTS_COLLECTION}/${reportId}`;
  try {
    await deleteDoc(doc(db, WORD_ERROR_REPORTS_COLLECTION, reportId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
