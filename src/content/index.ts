import type { Lesson } from './types';
import { test1 } from './lessons/test-1';
import { test2 } from './lessons/test-2';
import { test3 } from './lessons/test-3';
import { test4 } from './lessons/test-4';

/** Available lessons, in display order. Add a new lesson file here to publish it. */
export const lessons: Lesson[] = [test1, test2, test3, test4];

/** Premium lessons shown as locked cards on the home page. They cannot be opened. */
export const lockedLessonCount = 4;

export function getLesson(id: string | undefined): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}
