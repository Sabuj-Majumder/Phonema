import { useCallback, useEffect, useState } from 'react';
import type { Answers } from './scoring';

/** Everything a learner does in one lesson. Stored in this browser only. */
export interface Progress {
  /** Index of the current lesson stage. */
  stage: number;
  /** Furthest stage reached, so earlier stages can be revisited. */
  furthest: number;
  answers: Answers;
  /** Vocabulary matching: term → chosen meaning. */
  vocabMatches: Record<string, string>;
  vocabChecked: boolean;
  /** Words the learner has marked as known. */
  vocabKnown: string[];
  submittedAt?: string;
  /** Reflection prompt id → learner's text. */
  reflections: Record<string, string>;
}

const emptyProgress = (): Progress => ({
  stage: 0,
  furthest: 0,
  answers: {},
  vocabMatches: {},
  vocabChecked: false,
  vocabKnown: [],
  reflections: {},
});

const storageKey = (lessonId: string) => `phonema:lesson:${lessonId}`;

function loadProgress(lessonId: string): Progress | null {
  try {
    const raw = localStorage.getItem(storageKey(lessonId));
    if (!raw) return null;
    return { ...emptyProgress(), ...(JSON.parse(raw) as Partial<Progress>) };
  } catch {
    return null;
  }
}

function saveProgress(lessonId: string, progress: Progress) {
  try {
    localStorage.setItem(storageKey(lessonId), JSON.stringify(progress));
  } catch {
    // Storage may be full or disabled (e.g. private browsing). The lesson still works for this visit.
  }
}

export function clearProgress(lessonId: string) {
  try {
    localStorage.removeItem(storageKey(lessonId));
  } catch {
    /* ignore */
  }
}

/** Lesson progress that is saved to this browser after every change. */
export function useProgress(lessonId: string) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress(lessonId) ?? emptyProgress());

  useEffect(() => {
    setProgress(loadProgress(lessonId) ?? emptyProgress());
  }, [lessonId]);

  const update = useCallback(
    (change: (p: Progress) => Progress) => {
      setProgress((prev) => {
        const next = change(prev);
        saveProgress(lessonId, next);
        return next;
      });
    },
    [lessonId],
  );

  const reset = useCallback(() => {
    clearProgress(lessonId);
    setProgress(emptyProgress());
  }, [lessonId]);

  return { progress, update, reset };
}

export type LessonStatus = 'not-started' | 'in-progress' | 'completed';

export function lessonStatus(lessonId: string): LessonStatus {
  const p = loadProgress(lessonId);
  if (!p) return 'not-started';
  if (p.submittedAt) return 'completed';
  const touched = p.stage > 0 || Object.keys(p.answers).length > 0;
  return touched ? 'in-progress' : 'not-started';
}
