import { kindTips, type Insights } from '../../lib/insights';
import type { LessonResult } from '../../lib/scoring';

/** What the learner should practise next, worked out from their own answers. */
export function FocusPanel({
  insights,
  result,
  onJump,
}: {
  insights: Insights;
  result: LessonResult;
  onJump: (itemId: string) => void;
}) {
  const perfect = result.score === result.max;
  const tips = insights.weakKinds.slice(0, 2);
  const [first, second] = result.byActivity;

  return (
    <section className="card focus-panel" aria-labelledby="focus-h">
      <h2 id="focus-h">What to work on</h2>

      <div className="focus-grid">
        <div>
          <h3>By question type</h3>
          <ul className="kind-stats">
            {insights.byKind.map((k) => (
              <li key={k.kind}>
                <div className="kind-stat-label">
                  <span>{k.name}</span>
                  <strong>
                    {k.correct} / {k.total}
                  </strong>
                </div>
                <span className="kind-bar" aria-hidden="true">
                  <span
                    className={k.correct === k.total ? 'is-full' : k.correct / k.total < 0.5 ? 'is-low' : ''}
                    style={{ width: `${(k.correct / k.total) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="focus-points">
          <h3>{perfect ? 'Well done' : 'Your main points'}</h3>
          <ul className="focus-list">
            {perfect && (
              <li className="focus-good">
                Every answer is correct. Try the next lesson, or listen again without the questions and note any phrases
                you did not know.
              </li>
            )}
            {tips.map((k) => (
              <li key={k.kind}>
                <strong>
                  {k.name} ({k.total - k.correct} lost):
                </strong>{' '}
                {kindTips[k.kind]}
              </li>
            ))}
            {insights.nearMisses.length > 0 && (
              <li>
                <strong>Spelling:</strong>{' '}
                {insights.nearMisses.length === 1 ? 'one answer was' : `${insights.nearMisses.length} answers were`}{' '}
                nearly right (
                {insights.nearMisses.map((i, k) => (
                  <span key={i.id}>
                    {k > 0 && ', '}
                    <button type="button" className="link-btn" onClick={() => onJump(i.id)}>
                      Question {i.label}
                    </button>
                  </span>
                ))}
                ). You understood the word – practise writing it correctly.
              </li>
            )}
            {insights.unanswered.length > 0 && (
              <li>
                <strong>Blank answers:</strong> you left {insights.unanswered.length} question
                {insights.unanswered.length > 1 ? 's' : ''} empty. If you miss an answer, keep going and write your best
                guess at the end.
              </li>
            )}
            {!perfect && (
              <li>
                <strong>Listening 1 and 2:</strong>{' '}
                {insights.change > 0
                  ? `you scored ${first.score} and then ${second.score}. You did better after the vocabulary stage – keep learning topic words before you listen.`
                  : insights.change < 0
                    ? `you scored ${first.score} and then ${second.score}. The second recording was harder for you. Look at the words you missed and add them to your vocabulary list.`
                    : `you scored ${first.score} in both recordings.`}
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
