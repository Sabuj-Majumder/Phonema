import type { LessonResult, QuestionKind, ReviewItem } from './scoring';

export const kindNames: Record<QuestionKind, string> = {
  notes: 'Note and form completion',
  choice: 'Multiple choice',
  multi: 'Choose TWO answers',
  map: 'Map and plan labelling',
  matching: 'Matching',
};

/** Short, practical advice for each question type, shown when the learner lost marks on it. */
export const kindTips: Record<QuestionKind, string> = {
  notes:
    'Before you listen, read the words around each gap and guess what kind of word is missing (a number, a name, a noun). Check your spelling and the word limit.',
  choice:
    'The speaker often mentions more than one option. Listen for words such as “but”, “actually” and “in the end” – the answer usually comes after them.',
  multi:
    'Read all the options first. You will usually hear several of them, but only two are true. Cross out options as soon as the speaker rules them out.',
  map: 'Find the starting point on the map before you listen. Follow the speaker with your finger and listen for direction words such as “opposite”, “next to” and “turn left”.',
  matching:
    'Read the list of options first and think of other ways to say each one. The speaker rarely uses the same words as the options.',
};

export interface KindStat {
  kind: QuestionKind;
  name: string;
  correct: number;
  total: number;
}

export interface Insights {
  /** One entry per question type in the lesson, weakest first. */
  byKind: KindStat[];
  /** Types where marks were lost, weakest first. */
  weakKinds: KindStat[];
  nearMisses: ReviewItem[];
  unanswered: ReviewItem[];
  /** Positive: the second recording went better than the first. */
  change: number;
}

export function lessonInsights(result: LessonResult): Insights {
  const map = new Map<QuestionKind, KindStat>();
  for (const item of result.items) {
    const s = map.get(item.kind) ?? { kind: item.kind, name: kindNames[item.kind], correct: 0, total: 0 };
    s.correct += item.marks;
    s.total += item.maxMarks;
    map.set(item.kind, s);
  }
  const byKind = [...map.values()].sort((a, b) => a.correct / a.total - b.correct / b.total);
  const [first, second] = result.byActivity.map((a) => (a.max ? a.score / a.max : 0));
  return {
    byKind,
    weakKinds: byKind.filter((k) => k.correct < k.total),
    nearMisses: result.items.filter((i) => i.nearMiss),
    unanswered: result.items.filter((i) => !i.given),
    change: Math.round((second - first) * 10),
  };
}

/** "1:05" from a number of seconds. */
export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Next steps for the learning summary, based on where the learner lost marks. */
export function nextSteps(insights: Insights, result: LessonResult): string[] {
  if (result.score === result.max) {
    return ['Try a lesson with a different topic, and listen once without pausing to build your confidence.'];
  }
  const steps = insights.weakKinds.slice(0, 2).map((k) => `${k.name}: ${kindTips[k.kind]}`);
  if (insights.nearMisses.length) {
    const words = insights.nearMisses.map((i) => i.correctAnswer).join(', ');
    steps.push(`Spelling: practise writing the words you nearly got right (${words}).`);
  }
  if (insights.unanswered.length) {
    steps.push('Always write an answer. If you miss one, keep going and write your best guess at the end.');
  }
  steps.push(
    'Listen again to the parts of the recording where you lost marks, using the Play buttons on the results page.',
  );
  return steps;
}
