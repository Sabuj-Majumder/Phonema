import type { ReviewItem } from '../../lib/scoring';
import { kindNames } from '../../lib/insights';
import { ListenAgain } from './ListenAgain';

export function ReviewCard({
  item,
  lessonId,
  audio,
  listening,
}: {
  item: ReviewItem;
  lessonId: string;
  audio: string;
  listening: number;
}) {
  const partial = !item.isCorrect && item.marks > 0;
  const listen = <ListenAgain item={item} lessonId={lessonId} audio={audio} listening={listening} />;
  return (
    <li
      id={`review-${item.id}`}
      tabIndex={-1}
      className={`review-card ${item.isCorrect ? 'is-correct' : 'is-incorrect'}`}
    >
      <div className="review-card-head">
        <p className="review-q">
          Question {item.label} <span className="kind-tag">{kindNames[item.kind]}</span>
        </p>
        <p className={`result-tag ${item.isCorrect ? 'tag-correct' : 'tag-incorrect'}`}>
          <span aria-hidden="true">{item.isCorrect ? '✓' : '✗'}</span>{' '}
          {item.isCorrect ? 'Correct' : partial ? `Partly correct (${item.marks} of ${item.maxMarks})` : 'Incorrect'}
        </p>
      </div>
      <p className="review-prompt">{item.prompt}</p>
      {item.isCorrect ? (
        <p className="answer-line">
          <span className="answer-label">Your answer:</span> <strong>{item.given}</strong>
        </p>
      ) : (
        <dl className="answer-compare">
          <div className={`answer-box ${item.given ? 'is-yours' : 'is-empty'}`}>
            <dt>
              <span className="answer-icon" aria-hidden="true">
                {item.given ? '✗' : '–'}
              </span>
              Your answer
            </dt>
            <dd>{item.given ? item.given : <em>No answer</em>}</dd>
          </div>
          <div className="answer-box is-right">
            <dt>
              <span className="answer-icon" aria-hidden="true">
                ✓
              </span>
              Correct answer
            </dt>
            <dd>{item.correctAnswer}</dd>
          </div>
        </dl>
      )}
      {item.nearMiss && (
        <p className="near-miss">
          <strong>Very close!</strong> Your answer is only a letter or two away from the correct one. Check the spelling
          – in the exam, a spelling mistake loses the mark.
        </p>
      )}
      {!item.isCorrect && !item.given && (
        <p className="near-miss is-blank">
          <strong>No answer.</strong> In the exam, always write something – a sensible guess can still get a mark.
        </p>
      )}
      {item.isCorrect ? (
        <details className="explanation-toggle">
          <summary>Why this is correct</summary>
          {item.explanation && <p className="explanation">{item.explanation}</p>}
          {listen}
        </details>
      ) : (
        <>
          {listen}
          {item.explanation && (
            <p className="explanation">
              <strong>Why:</strong> {item.explanation}
            </p>
          )}
        </>
      )}
      {item.adapted && <p className="hint small">This question was written for this website.</p>}
    </li>
  );
}
