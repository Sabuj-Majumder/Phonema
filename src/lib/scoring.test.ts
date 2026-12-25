import { describe, expect, it } from 'vitest';
import { lessons } from '../content';
import { perfectAnswers } from '../test/perfectAnswers';
import {
  countAnswered,
  isNearMiss,
  isTextCorrect,
  multiMarks,
  normalise,
  scoreLesson,
  unansweredLabels,
} from './scoring';

describe('text answer checking', () => {
  it('ignores capitals and extra spaces', () => {
    expect(isTextCorrect('  Vegetarian ', ['vegetarian'])).toBe(true);
    expect(isTextCorrect('ARRETSA', ['Arretsa'])).toBe(true);
    expect(isTextCorrect('219  442 9785', ['219 442 9785'])).toBe(true);
    expect(isTextCorrect('20 per cent', ['20%', '20 per cent'])).toBe(true);
  });

  it('accepts only supplied variants', () => {
    expect(isTextCorrect('vegetable', ['vegetarian'])).toBe(false);
    expect(isTextCorrect('arretza', ['Arretsa'])).toBe(false);
    expect(isTextCorrect('', ['knee'])).toBe(false);
  });

  it('ignores a trailing full stop and curly apostrophes', () => {
    expect(normalise('Knee.')).toBe('knee');
    expect(normalise('Dickens’s')).toBe("dickens's");
  });

  it('spots answers that are nearly right', () => {
    expect(isNearMiss('Aretsa', ['Arretsa'])).toBe(true);
    expect(isNearMiss('vegeterian', ['vegetarian'])).toBe(true);
    expect(isNearMiss('lecture', ['lecture'])).toBe(false);
    expect(isNearMiss('market', ['knife'])).toBe(false);
    expect(isNearMiss('25%', ['20%'])).toBe(false);
  });
});

describe('choose-two marking', () => {
  it('gives one mark per correct letter in any order', () => {
    expect(multiMarks(['D', 'B'], ['B', 'D'], 2)).toBe(2);
    expect(multiMarks(['B', 'A'], ['B', 'D'], 2)).toBe(1);
    expect(multiMarks([], ['B', 'D'], 2)).toBe(0);
  });

  it('gives no marks when too many letters are chosen', () => {
    expect(multiMarks(['B', 'D', 'A'], ['B', 'D'], 2)).toBe(0);
  });
});

describe('lesson scoring', () => {
  lessons.forEach((lesson, i) => {
    it(`${lesson.id}: a fully correct set scores 20/20`, () => {
      const r = scoreLesson(lesson, perfectAnswers(i));
      expect(r.max).toBe(20);
      expect(r.score).toBe(20);
      expect(r.byActivity).toEqual([
        { score: 10, max: 10 },
        { score: 10, max: 10 },
      ]);
      expect(r.items.every((x) => x.isCorrect)).toBe(true);
    });

    it(`${lesson.id}: an empty set scores 0 and lists every question as unanswered`, () => {
      const r = scoreLesson(lesson, {});
      expect(r.score).toBe(0);
      for (const a of lesson.activities) {
        expect(countAnswered(a, {})).toEqual({ answered: 0, total: 10 });
        expect(unansweredLabels(a, {}).length).toBeGreaterThan(0);
      }
    });
  });

  it('counts wrong answers correctly', () => {
    const answers = perfectAnswers(0);
    answers['7'] = 'Aretsa';
    answers['14'] = 'A';
    const r = scoreLesson(lessons[0], answers);
    expect(r.score).toBe(18);
    expect(r.byActivity[0].score).toBe(9);
    expect(r.items.filter((x) => !x.isCorrect).map((x) => x.id)).toEqual(['q7', 'q14']);
  });
});
