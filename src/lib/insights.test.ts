import { describe, expect, it } from 'vitest';
import { lessons } from '../content';
import { perfectAnswers } from '../test/perfectAnswers';
import { formatTime, lessonInsights, nextSteps } from './insights';
import { scoreLesson } from './scoring';

describe('feedback insights', () => {
  it('groups marks by question type, weakest first, and finds near misses and blanks', () => {
    const answers = perfectAnswers(0);
    answers['7'] = 'Aretsa';
    answers['14'] = 'A';
    answers['15'] = 'A';
    delete answers['16'];
    const r = lessonInsights(scoreLesson(lessons[0], answers));
    expect(r.weakKinds[0].kind).toBe('map');
    expect(r.weakKinds[0].correct).toBe(r.weakKinds[0].total - 3);
    expect(r.nearMisses.map((i) => i.id)).toEqual(['q7']);
    expect(r.unanswered.map((i) => i.id)).toEqual(['q16']);
    expect(r.change).toBeLessThan(0);
  });
});

describe('suggested next steps', () => {
  it('builds steps from weak question types, spelling and blanks', () => {
    const answers = perfectAnswers(0);
    answers['7'] = 'Aretsa';
    delete answers['16'];
    const result = scoreLesson(lessons[0], answers);
    const steps = nextSteps(lessonInsights(result), result);
    expect(steps.some((s) => s.includes('Arretsa'))).toBe(true);
    expect(steps.some((s) => s.startsWith('Always write'))).toBe(true);
  });

  it('gives one suggestion when everything is correct', () => {
    const result = scoreLesson(lessons[0], perfectAnswers(0));
    expect(nextSteps(lessonInsights(result), result)).toHaveLength(1);
  });
});

describe('formatTime', () => {
  it('formats seconds as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65.9)).toBe('1:05');
    expect(formatTime(-3)).toBe('0:00');
  });
});
