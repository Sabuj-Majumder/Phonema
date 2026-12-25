import { describe, expect, it } from 'vitest';
import { lessons } from '../content';
import { sampleAnswers } from './sampleAnswers';
import { scoreLesson, unansweredLabels } from './scoring';

describe('review-mode sample answers', () => {
  for (const lesson of lessons) {
    it(`${lesson.id}: answers every question, with a few mistakes`, () => {
      const answers = sampleAnswers(lesson);
      for (const a of lesson.activities) expect(unansweredLabels(a, answers)).toEqual([]);
      const r = scoreLesson(lesson, answers);
      expect(r.score).toBeGreaterThanOrEqual(15);
      expect(r.score).toBeLessThan(20);
    });
  }
});
