import type { Lesson } from '../content/types';
import type { Progress } from '../lib/progress';
import { sampleAnswers, sampleVocabMatches } from '../lib/sampleAnswers';

/**
 * Shown only when REVIEW_MODE is on (src/config.ts): fills a lesson with sample answers so the
 * check stage and results pages can be reviewed without doing the whole lesson.
 */
export function ReviewTools({
  lesson,
  update,
}: {
  lesson: Lesson;
  update: (change: (p: Progress) => Progress) => void;
}) {
  return (
    <div className="review-tools" role="group" aria-label="Review tools">
      <p>
        <strong>Review tools</strong> – fill the lesson with sample answers (mostly right, two mistakes in each
        recording) to see the check and results pages.
      </p>
      <div className="review-tools-actions">
        <button
          type="button"
          className="btn btn-small btn-secondary"
          onClick={() =>
            update((p) => ({
              ...p,
              answers: sampleAnswers(lesson),
              vocabMatches: sampleVocabMatches(lesson),
              vocabChecked: true,
              stage: 4,
              furthest: 4,
            }))
          }
        >
          Fill sample answers and go to Stage 5
        </button>
        <button
          type="button"
          className="btn btn-small btn-ghost"
          onClick={() => update((p) => ({ ...p, answers: {}, vocabMatches: {}, vocabChecked: false }))}
        >
          Clear all answers
        </button>
      </div>
    </div>
  );
}
