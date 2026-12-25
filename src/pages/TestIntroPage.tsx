import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getLesson } from '../content';
import { clearProgress, lessonStatus } from '../lib/progress';
import { NotFoundPage } from './NotFoundPage';
import { lessonPlan } from '../content/lessonPlan';

export function TestIntroPage() {
  const { id } = useParams();
  const lesson = getLesson(id);
  const navigate = useNavigate();
  const [confirmRestart, setConfirmRestart] = useState(false);

  if (!lesson) return <NotFoundPage />;
  const status = lessonStatus(lesson.id);
  const [a1, a2] = lesson.activities;

  const restart = () => {
    clearProgress(lesson.id);
    navigate(`/tests/${lesson.id}/lesson`);
  };

  return (
    <div className="container narrow page">
      <nav aria-label="Breadcrumb" className="breadcrumb no-print">
        <Link to="/">Tests</Link> <span aria-hidden="true">/</span> <span>Test {lesson.number}</span>
      </nav>

      <header className="page-head intro-head">
        <span className="test-badge large" aria-hidden="true">
          {lesson.number}
        </span>
        <p className="eyebrow">Test {lesson.number}</p>
        <h1>{lesson.title}</h1>
        <p className="test-source">
          Source: {lesson.source.book}, {lesson.source.test}, Parts {lesson.source.parts[0]} and{' '}
          {lesson.source.parts[1]}
        </p>
        <p className="lead-small">{lesson.description}</p>
        <ul className="meta-pills">
          <li>About {lesson.durationMinutes} minutes</li>
          <li>Topic: {lesson.topic}</li>
          <li>Level: B1–B2</li>
        </ul>
      </header>

      <section className="card" aria-labelledby="objectives-h">
        <h2 id="objectives-h">In this lesson, you will</h2>
        <ul className="check-list">
          {lesson.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      <section className="card" aria-labelledby="stages-h">
        <h2 id="stages-h">How the lesson works</h2>
        <ol className="stage-overview">
          <li>
            <strong>Listening 1</strong> – {a1.title} (Part {a1.part}, 10 questions)
          </li>
          <li>
            <strong>Vocabulary</strong> – learn key words for the second recording, then match them with their meanings
          </li>
          <li>
            <strong>Listening 2</strong> – {a2.title} (Part {a2.part}, 10 questions)
          </li>
          <li>
            <strong>Results</strong> – check your answers, read the explanations and think about your mistakes
          </li>
          <li>
            <strong>Reflection and summary</strong> – answer three short questions and save or print your summary
          </li>
        </ol>
        <details className="timing-details">
          <summary>Suggested timing (about {lesson.durationMinutes} minutes)</summary>
          <table className="simple-table">
            <tbody>
              {lessonPlan.map((t) => (
                <tr key={t.name}>
                  <td>{t.learnerName}</td>
                  <td className="num">{t.minutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="hint">This is only a guide. There is no timer – take the time you need.</p>
        </details>
      </section>

      <section className="card" aria-labelledby="instructions-h">
        <h2 id="instructions-h">How to listen and answer</h2>
        <ul className="plain-list">
          {lesson.instructions.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="hint">Use headphones if you can, and check that your sound is on before you start.</p>
      </section>

      <div className="actions-row actions-main">
        {status === 'completed' ? (
          <>
            <Link to={`/tests/${lesson.id}/results`} className="btn btn-primary btn-large">
              View your results
            </Link>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmRestart(true)}>
              Start the lesson again
            </button>
          </>
        ) : status === 'in-progress' ? (
          <>
            <Link to={`/tests/${lesson.id}/lesson`} className="btn btn-primary btn-large">
              Continue lesson
            </Link>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmRestart(true)}>
              Start again
            </button>
          </>
        ) : (
          <Link to={`/tests/${lesson.id}/lesson`} className="btn btn-primary btn-large">
            Start lesson
          </Link>
        )}
      </div>

      {confirmRestart && (
        <div
          className="notice notice-warning confirm"
          role="alertdialog"
          aria-labelledby="restart-h"
          aria-describedby="restart-d"
        >
          <p id="restart-h">
            <strong>Start this lesson again?</strong>
          </p>
          <p id="restart-d">
            Your saved answers, results and reflections for this test will be deleted from this browser.
          </p>
          <div className="actions-row">
            <button type="button" className="btn btn-primary" onClick={restart} autoFocus>
              Yes, start again
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmRestart(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
