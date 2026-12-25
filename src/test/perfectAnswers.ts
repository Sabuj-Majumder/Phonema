import { lessons } from '../content';
import { activityNumbers, multiKey, type Answers } from '../lib/scoring';

/** A fully correct answer set for a lesson, built from its answer key. For tests only. */
export function perfectAnswers(lessonIndex: number): Answers {
  const answers: Answers = {};
  for (const activity of lessons[lessonIndex].activities) {
    for (const group of activity.groups) {
      if (group.kind === 'multi') answers[multiKey(group.numbers)] = activity.answers[group.numbers[0]].accept;
    }
    for (const n of activityNumbers(activity)) {
      if (!(multiKey([n]) in answers)) answers[String(n)] = activity.answers[n].accept[0];
    }
  }
  return answers;
}
