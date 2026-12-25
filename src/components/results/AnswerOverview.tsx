import type { Lesson } from '../../content/types';
import type { LessonResult } from '../../lib/scoring';

/** Every question as a tile: green for correct, red for wrong, grey for no answer. Tiles jump to the feedback. */
export function AnswerOverview({
  lesson,
  result,
  onJump,
}: {
  lesson: Lesson;
  result: LessonResult;
  onJump: (itemId: string) => void;
}) {
  return (
    <section className="card overview" aria-labelledby="overview-h">
      <div className="overview-head">
        <h2 id="overview-h">Your answers at a glance</h2>
        <ul className="overview-legend" aria-label="Key">
          <li>
            <span className="tile-dot is-right" aria-hidden="true" /> Correct
          </li>
          <li>
            <span className="tile-dot is-wrong" aria-hidden="true" /> Incorrect
          </li>
          <li>
            <span className="tile-dot is-blank" aria-hidden="true" /> No answer
          </li>
        </ul>
      </div>
      <p className="hint">Select a question number to see its feedback.</p>
      {lesson.activities.map((activity, ai) => {
        const items = result.items.filter((x) => x.activityIndex === ai);
        return (
          <div key={activity.part} className="overview-row">
            <h3>
              Listening {ai + 1}: {activity.title}{' '}
              <span className="overview-score">
                {result.byActivity[ai].score} / {result.byActivity[ai].max}
              </span>
            </h3>
            <ul className="tiles">
              {items.flatMap((item) =>
                item.numbers.map((n, k) => {
                  const right = k < item.marks;
                  const state = right ? 'is-right' : item.given ? 'is-wrong' : 'is-blank';
                  const word = right ? 'correct' : item.given ? 'incorrect' : 'no answer';
                  return (
                    <li key={n}>
                      <button type="button" className={`tile ${state}`} onClick={() => onJump(item.id)}>
                        <span className="tile-num">{n}</span>
                        <span className="tile-mark" aria-hidden="true">
                          {right ? '✓' : item.given ? '✗' : '–'}
                        </span>
                        <span className="visually-hidden">
                          Question {n}: {word}
                        </span>
                      </button>
                    </li>
                  );
                }),
              )}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
