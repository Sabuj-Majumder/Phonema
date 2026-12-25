import type { Lesson, LinePart, ListeningActivity, QuestionGroup } from '../content/types';

/** Learner answers: text or a letter per question number; letter arrays for multi groups. */
export type Answers = Record<string, string | string[]>;

/** Key under which a multi ("choose TWO") group's letters are stored. */
export function multiKey(numbers: number[]): string {
  return numbers.join('-');
}

/** Lower-case, unify quotes, drop a trailing full stop, and ignore all spaces. */
export function normalise(value: string): string {
  return value.toLowerCase().replace(/[‘’`]/g, "'").replace(/[“”]/g, '"').trim().replace(/\.$/, '').replace(/\s+/g, '');
}

/** Edit distance between two short strings. */
function editDistance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

/** True when a wrong written answer is very close to a correct one, e.g. "Aretsa" for "Arretsa". */
export function isNearMiss(given: string, accepted: string[]): boolean {
  const g = normalise(given);
  if (g.length < 3 || /\d/.test(g)) return false;
  return accepted.some((a) => {
    const n = normalise(a);
    const d = editDistance(g, n);
    return d > 0 && d <= (n.length >= 7 ? 2 : 1);
  });
}

export function isTextCorrect(given: string, accepted: string[]): boolean {
  const g = normalise(given);
  if (!g) return false;
  return accepted.some((a) => normalise(a) === g);
}

/** Marks for a multi group: one per correct letter chosen, up to the number of questions. */
export function multiMarks(given: string[], accepted: string[], max: number): number {
  const unique = Array.from(new Set(given.map((g) => g.toUpperCase())));
  if (unique.length > max) return 0;
  return Math.min(max, unique.filter((g) => accepted.includes(g)).length);
}

export type QuestionKind = QuestionGroup['kind'];

export interface ReviewItem {
  /** Stable id, e.g. "q7" or "q21-22". */
  id: string;
  activityIndex: 0 | 1;
  /** The question number(s) this item covers. */
  numbers: number[];
  kind: QuestionKind;
  /** A written answer that is one or two letters away from a correct one (probably a spelling slip). */
  nearMiss?: boolean;
  label: string;
  prompt: string;
  given: string;
  correctAnswer: string;
  marks: number;
  maxMarks: number;
  isCorrect: boolean;
  explanation?: string;
  adapted?: boolean;
}

function lineText(parts: LinePart[], target: number): string {
  return parts
    .map((p) => (typeof p === 'string' ? p : p.gap === target ? '______' : `(${p.gap})`))
    .join('')
    .trim();
}

/** Question numbers in the order they appear in a group. */
export function groupNumbers(group: QuestionGroup): number[] {
  switch (group.kind) {
    case 'notes':
      return group.sections.flatMap((s) =>
        s.lines.flatMap((l) => l.parts.flatMap((p) => (typeof p === 'string' ? [] : [p.gap]))),
      );
    case 'choice':
      return group.questions.map((q) => q.number);
    case 'multi':
      return group.numbers;
    case 'map':
    case 'matching':
      return group.items.map((i) => i.number);
  }
}

export function activityNumbers(activity: ListeningActivity): number[] {
  return activity.groups.flatMap(groupNumbers);
}

export function rangeLabel(numbers: number[]): string {
  if (numbers.length === 0) return '';
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  return min === max ? `${min}` : `${min}–${max}`;
}

function optionText(group: { options: { letter: string; text: string }[] }, letter: string): string {
  const o = group.options.find((x) => x.letter === letter);
  return o ? `${letter} – ${o.text.replace(/\.$/, '')}` : letter;
}

/** Build one review item per scoring unit (one question, or one "choose TWO" group). */
function reviewActivity(activity: ListeningActivity, index: 0 | 1, answers: Answers): ReviewItem[] {
  const items: ReviewItem[] = [];
  for (const group of activity.groups) {
    if (group.kind === 'multi') {
      const key = activity.answers[group.numbers[0]];
      const raw = answers[multiKey(group.numbers)];
      const given = Array.isArray(raw) ? raw : [];
      const marks = multiMarks(given, key.accept, group.numbers.length);
      items.push({
        id: `q${multiKey(group.numbers)}`,
        activityIndex: index,
        numbers: group.numbers,
        kind: group.kind,
        label: rangeLabel(group.numbers),
        prompt: group.prompt,
        given: given.length
          ? [...given]
              .sort()
              .map((l) => optionText(group, l))
              .join('; ')
          : '',
        correctAnswer: key.accept.map((l) => optionText(group, l)).join('; '),
        marks,
        maxMarks: group.numbers.length,
        isCorrect: marks === group.numbers.length,
        explanation: key.explanation,
        adapted: key.adapted,
      });
      continue;
    }

    for (const n of groupNumbers(group)) {
      const key = activity.answers[n];
      const raw = answers[String(n)];
      const given = typeof raw === 'string' ? raw : '';
      let prompt = '';
      let correctAnswer = key.accept[0];
      let givenDisplay = given;
      let isCorrect: boolean;

      if (group.kind === 'notes') {
        const line = group.sections
          .flatMap((s) => s.lines)
          .find((l) => l.parts.some((p) => typeof p !== 'string' && p.gap === n));
        prompt = line ? `${line.label ? `${line.label}: ` : ''}${lineText(line.parts, n)}` : '';
        isCorrect = isTextCorrect(given, key.accept);
      } else {
        isCorrect = given.toUpperCase() === key.accept[0].toUpperCase();
        if (group.kind === 'choice') {
          const q = group.questions.find((x) => x.number === n)!;
          prompt = q.prompt;
          correctAnswer = optionText(q, key.accept[0]);
          givenDisplay = given ? optionText(q, given) : '';
        } else if (group.kind === 'matching') {
          prompt = group.items.find((x) => x.number === n)!.label;
          correctAnswer = optionText(group, key.accept[0]);
          givenDisplay = given ? optionText(group, given) : '';
        } else {
          prompt = group.items.find((x) => x.number === n)!.label;
        }
      }

      items.push({
        id: `q${n}`,
        activityIndex: index,
        numbers: [n],
        kind: group.kind,
        nearMiss: group.kind === 'notes' && !isCorrect && isNearMiss(given, key.accept),
        label: String(n),
        prompt,
        given: givenDisplay,
        correctAnswer,
        marks: isCorrect ? 1 : 0,
        maxMarks: 1,
        isCorrect,
        explanation: key.explanation,
        adapted: key.adapted,
      });
    }
  }
  return items;
}

export interface LessonResult {
  items: ReviewItem[];
  score: number;
  max: number;
  byActivity: { score: number; max: number }[];
}

export function scoreLesson(lesson: Lesson, answers: Answers): LessonResult {
  const items = lesson.activities.flatMap((a, i) => reviewActivity(a, i as 0 | 1, answers));
  const byActivity = [0, 1].map((i) => {
    const list = items.filter((x) => x.activityIndex === i);
    return { score: list.reduce((s, x) => s + x.marks, 0), max: list.reduce((s, x) => s + x.maxMarks, 0) };
  });
  return {
    items,
    score: byActivity[0].score + byActivity[1].score,
    max: byActivity[0].max + byActivity[1].max,
    byActivity,
  };
}

/** How many questions in an activity have an answer (multi groups count each chosen letter). */
export function countAnswered(activity: ListeningActivity, answers: Answers): { answered: number; total: number } {
  let answered = 0;
  let total = 0;
  for (const group of activity.groups) {
    if (group.kind === 'multi') {
      const raw = answers[multiKey(group.numbers)];
      answered += Math.min(group.numbers.length, Array.isArray(raw) ? raw.length : 0);
      total += group.numbers.length;
    } else {
      for (const n of groupNumbers(group)) {
        total += 1;
        const v = answers[String(n)];
        if (typeof v === 'string' && v.trim()) answered += 1;
      }
    }
  }
  return { answered, total };
}

/** Question labels that still have no answer, e.g. ["3", "21–22"]. */
export function unansweredLabels(activity: ListeningActivity, answers: Answers): string[] {
  const out: string[] = [];
  for (const group of activity.groups) {
    if (group.kind === 'multi') {
      const raw = answers[multiKey(group.numbers)];
      if (!Array.isArray(raw) || raw.length < group.numbers.length) out.push(rangeLabel(group.numbers));
    } else {
      for (const n of groupNumbers(group)) {
        const v = answers[String(n)];
        if (!(typeof v === 'string' && v.trim())) out.push(String(n));
      }
    }
  }
  return out;
}
