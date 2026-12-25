import { describe, expect, it } from 'vitest';
import { lessons } from '../content';
import { findTerm } from './findTerm';

describe('vocabulary example highlighting', () => {
  it('finds the taught word in every example sentence', () => {
    for (const lesson of lessons) {
      for (const item of lesson.vocabulary.items) {
        expect(findTerm(item.example, item.term), `${lesson.id}: ${item.term}`).not.toBeNull();
      }
    }
  });

  it('matches other word forms', () => {
    const t = 'Small details are often overlooked.';
    const r = findTerm(t, 'overlook')!;
    expect(t.slice(r[0], r[1])).toBe('overlooked');
  });
});
