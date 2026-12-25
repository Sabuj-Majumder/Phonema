import type { Lesson, QuestionGroup } from '../content/types';
import { groupNumbers, multiKey, type Answers } from './scoring';

/** Positions (0-based, within each recording) that get a wrong sample answer. */
const WRONG_POSITIONS = [2, 6];

function letterChoices(group: QuestionGroup): string[] {
  switch (group.kind) {
    case 'choice':
      return group.questions[0]?.options.map((o) => o.letter) ?? [];
    case 'multi':
    case 'matching':
      return group.options.map((o) => o.letter);
    case 'map':
      return group.letters;
    default:
      return [];
  }
}

/** A plausible mistake: a wrong number, or a small spelling error for a word. */
function misspell(word: string): string {
  if (/\d/.test(word)) return word.replace(/\d(?=\D*$)/, (d) => String((Number(d) + 5) % 10));
  return word.length > 3 ? word.slice(0, -2) + word.slice(-1) : `${word}s`;
}

/**
 * Review mode only. A complete set of answers, mostly correct with two mistakes in each
 * recording, so the check stage and the results pages can be seen without doing the lesson.
 */
export function sampleAnswers(lesson: Lesson): Answers {
  const answers: Answers = {};
  for (const activity of lesson.activities) {
    const wrong = new Set(activity.groups.flatMap(groupNumbers).filter((_, i) => WRONG_POSITIONS.includes(i)));
    for (const group of activity.groups) {
      const numbers = groupNumbers(group);
      const letters = letterChoices(group);
      if (group.kind === 'multi') {
        const right = activity.answers[numbers[0]].accept.slice(0, numbers.length);
        if (numbers.some((n) => wrong.has(n))) {
          const other = letters.find((l) => !right.includes(l));
          if (other) right[right.length - 1] = other;
        }
        answers[multiKey(numbers)] = right;
        continue;
      }
      for (const n of numbers) {
        const correct = activity.answers[n].accept[0];
        if (!wrong.has(n)) answers[String(n)] = correct;
        else if (group.kind === 'notes') answers[String(n)] = misspell(correct);
        else answers[String(n)] = letters.find((l) => l !== correct) ?? correct;
      }
    }
  }
  return answers;
}

/** Review mode only. Vocabulary matches with one mistake, so the feedback can be seen. */
export function sampleVocabMatches(lesson: Lesson): Record<string, string> {
  const items = lesson.vocabulary.items;
  const matches: Record<string, string> = {};
  for (const item of items) matches[item.term] = item.meaning;
  if (items.length > 1) matches[items[0].term] = items[1].meaning;
  return matches;
}
