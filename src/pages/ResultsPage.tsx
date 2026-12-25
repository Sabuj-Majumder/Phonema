import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getLesson } from '../content';
import type { Lesson } from '../content/types';
import { ClipPlayerProvider } from '../components/ClipPlayer';
import { AnswerOverview } from '../components/results/AnswerOverview';
import { FocusPanel } from '../components/results/FocusPanel';
import { ReviewCard } from '../components/results/ReviewCard';
import { ScoreRing } from '../components/results/ScoreRing';
import { Transcript } from '../components/results/Transcript';
import { reflectionPrompts } from '../lib/feedback';
import { lessonInsights } from '../lib/insights';
import { useProgress } from '../lib/progress';
import { scoreLesson } from '../lib/scoring';
import { NotFoundPage } from './NotFoundPage';

export function ResultsPage() {
  const { id } = useParams();
  const lesson = getLesson(id);
  if (!lesson) return <NotFoundPage />;
  return <Results key={lesson.id} lesson={lesson} />;
}

function completionMessage(pct: number): string {
  if (pct >= 80) return 'You have completed the lesson and understood most of the key information.';
  if (pct >= 50) return 'You have completed the lesson. Review the questions you missed to see what to practise next.';
  return 'You have completed the lesson. These recordings were challenging – the explanations below will help you see what to practise next.';
}

function Results({ lesson }: { lesson: Lesson }) {
  const { progress, update } = useProgress(lesson.id);
  const result = useMemo(() => scoreLesson(lesson, progress.answers), [lesson, progress.answers]);
  const [filter, setFilter] = useState<'all' | 'incorrect'>('all');
  const insights = useMemo(() => lessonInsights(result), [result]);

  /** Scroll to a question's feedback card, showing all questions first if it is hidden. */
  const jumpTo = (itemId: string) => {
    if (filter === 'incorrect' && result.items.find((i) => i.id === itemId)?.isCorrect) setFilter('all');
    requestAnimationFrame(() => {
      const el = document.getElementById(`review-${itemId}`);
      if (!el) return;
      el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
      el.focus({ preventScroll: true });
    });
  };

  if (!progress.submittedAt) return <Navigate to={`/tests/${lesson.id}/lesson`} replace />;

  const pct = Math.round((result.score / result.max) * 100);
  const incorrect = result.items.filter((i) => !i.isCorrect);

  return (
    <ClipPlayerProvider>
      <div className="container narrow page">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link to="/">Tests</Link> <span aria-hidden="true">/</span>{' '}
          <Link to={`/tests/${lesson.id}`}>Test {lesson.number}</Link> <span aria-hidden="true">/</span>{' '}
          <span>Results</span>
        </nav>

        <header className="page-head">
          <p className="eyebrow">Test {lesson.number} · Results and feedback</p>
          <h1>{lesson.title}</h1>
        </header>

        <section className="card score-card" aria-labelledby="score-h">
          <h2 id="score-h" className="visually-hidden">
            Your score
          </h2>
          <div className="score-main">
            <ScoreRing pct={pct} />
            <div>
              <p className="score-big">
                {result.score}
                <span> / {result.max}</span>
              </p>
              <p className="score-sub">
                {result.score} correct answers · {pct}% accuracy
              </p>
            </div>
          </div>
          <p className="score-message">{completionMessage(pct)}</p>
          <ul className="activity-scores">
            {lesson.activities.map((a, i) => (
              <li key={a.part}>
                <span className="activity-name">
                  Listening {i + 1}: {a.title}
                </span>
                <span className="activity-score">
                  {result.byActivity[i].score} / {result.byActivity[i].max}
                </span>
                <span className="mini-bar" aria-hidden="true">
                  <span style={{ width: `${(result.byActivity[i].score / result.byActivity[i].max) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {lesson.answerKeyStatus === 'provisional' && (
          <p className="notice notice-neutral small">
            <strong>Note:</strong> the answers for this lesson are provisional and are still being checked against the
            official answer key. If you think an answer is wrong, please tell your teacher.
          </p>
        )}

        <AnswerOverview lesson={lesson} result={result} onJump={jumpTo} />

        <FocusPanel insights={insights} result={result} onJump={jumpTo} />

        <section aria-labelledby="review-h" className="review">
          <div className="review-head">
            <h2 id="review-h">Review your answers</h2>
            <div className="segmented" role="group" aria-label="Show questions">
              <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                All ({result.items.length})
              </button>
              <button type="button" aria-pressed={filter === 'incorrect'} onClick={() => setFilter('incorrect')}>
                Incorrect ({incorrect.length})
              </button>
            </div>
          </div>
          {incorrect.length > 0 && (
            <p className="hint">
              For each incorrect answer, compare your answer with the correct one, play the part of the recording where
              the answer is given, and read why it is correct.
            </p>
          )}

          {lesson.activities.map((activity, ai) => {
            const items = result.items.filter((x) => x.activityIndex === ai && (filter === 'all' || !x.isCorrect));
            return (
              <section key={activity.part} className="review-activity" aria-labelledby={`act-${ai}`}>
                <h3 id={`act-${ai}`}>
                  Listening {ai + 1}: {activity.title}
                </h3>
                {items.length === 0 && <p className="hint">All answers in this activity are correct.</p>}
                <ol className="review-list">
                  {items.map((item) => (
                    <ReviewCard
                      key={item.id}
                      item={item}
                      lessonId={lesson.id}
                      audio={activity.audio}
                      listening={ai + 1}
                    />
                  ))}
                </ol>
                <Transcript lessonId={lesson.id} part={activity.part} title={activity.title} />
              </section>
            );
          })}
        </section>

        <section className="card reflection" aria-labelledby="reflect-h">
          <h2 id="reflect-h">Reflect on the lesson</h2>
          <p className="hint">
            Your answers will appear in your learning summary. They are saved in this browser only.
          </p>
          {reflectionPrompts.map((p) => (
            <div key={p.id} className="field">
              <label htmlFor={`reflect-${p.id}`}>{p.question}</label>
              <textarea
                id={`reflect-${p.id}`}
                rows={3}
                value={progress.reflections[p.id] ?? ''}
                onChange={(e) =>
                  update((prev) => ({ ...prev, reflections: { ...prev.reflections, [p.id]: e.target.value } }))
                }
              />
            </div>
          ))}
        </section>

        <div className="actions-row actions-main">
          <Link to={`/tests/${lesson.id}/summary`} className="btn btn-primary btn-large">
            View learning summary
          </Link>
          <Link to="/" className="btn btn-ghost">
            Back to all tests
          </Link>
        </div>
      </div>
    </ClipPlayerProvider>
  );
}
