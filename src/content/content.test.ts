import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { activityNumbers } from '../lib/scoring';
import { lessons } from '.';
import { getAnswerTime, getTranscript } from './recordings';
import { lessonMinutes } from './lessonPlan';

describe('lesson content', () => {
  for (const lesson of lessons) {
    describe(lesson.id, () => {
      it('has exactly 10 questions per activity, each with an answer key entry', () => {
        for (const a of lesson.activities) {
          const nums = activityNumbers(a);
          expect(nums).toHaveLength(10);
          expect(new Set(nums).size).toBe(10);
          for (const n of nums) expect(a.answers[n]?.accept.length).toBeGreaterThan(0);
          expect(
            Object.keys(a.answers)
              .map(Number)
              .sort((x, y) => x - y),
          ).toEqual([...nums].sort((x, y) => x - y));
        }
      });

      it('uses the source parts it declares and follows the lesson plan length', () => {
        expect(lesson.activities.map((a) => a.part)).toEqual(lesson.source.parts);
        expect(lesson.durationMinutes).toBe(lessonMinutes);
      });

      it('has audio and images that exist', () => {
        for (const a of lesson.activities) {
          expect(existsSync(resolve('public', a.audio)), a.audio).toBe(true);
          for (const g of a.groups) {
            if (g.kind === 'map') expect(existsSync(resolve('public', g.image)), g.image).toBe(true);
          }
        }
      });

      it('has a transcript for both recordings', () => {
        for (const a of lesson.activities) expect(getTranscript(lesson.id, a.part).length).toBeGreaterThan(3);
      });

      it('teaches vocabulary that is heard in the second recording', () => {
        const text = getTranscript(lesson.id, lesson.activities[1].part)
          .map((l) => l.text ?? '')
          .join(' ')
          .toLowerCase();
        for (const item of lesson.vocabulary.items) {
          const words = item.term
            .toLowerCase()
            .split(/\s+/)
            .filter((w) => w !== 'something');
          for (const w of words) expect(text.includes(w.slice(0, 5)), `${item.term} (${w})`).toBe(true);
          expect(item.meaning && item.example && item.synonym).toBeTruthy();
        }
      });

      it('has six key words and six everyday words, each with its own meaning', () => {
        const items = lesson.vocabulary.items;
        expect(items.filter((i) => i.level === 'key')).toHaveLength(6);
        expect(items.filter((i) => i.level === 'everyday')).toHaveLength(6);
        expect(new Set(items.map((i) => i.term)).size).toBe(items.length);
        expect(new Set(items.map((i) => i.meaning)).size).toBe(items.length);
      });

      it('has a time in the recording for every answer, in question order', () => {
        for (const activity of lesson.activities) {
          let last = -1;
          for (const n of activityNumbers(activity)) {
            const t = getAnswerTime(lesson.id, n);
            expect(t, `Q${n}`).toBeDefined();
            expect(t!.quote).toBeGreaterThan(0);
            expect(t!.quote).toBeLessThan(600);
            const inPair = activity.groups.some((g) => g.kind === 'multi' && g.numbers.includes(n));
            if (!inPair) {
              expect(t!.quote, `Q${n} order`).toBeGreaterThanOrEqual(last);
              last = t!.quote;
            }
          }
        }
      });
    });
  }
});
