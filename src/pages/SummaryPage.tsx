import { useMemo, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getLesson } from '../content';
import type { Lesson } from '../content/types';
import { reflectionPrompts } from '../lib/feedback';
import { lessonInsights, nextSteps } from '../lib/insights';
import { useProgress } from '../lib/progress';
import { scoreLesson } from '../lib/scoring';
import { summaryDocument } from '../lib/summaryExport';
import { NotFoundPage } from './NotFoundPage';

export function SummaryPage() {
  const { id } = useParams();
  const lesson = getLesson(id);
  if (!lesson) return <NotFoundPage />;
  return <Summary key={lesson.id} lesson={lesson} />;
}

function formatDate(iso?: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return '';
  }
}

function Summary({ lesson }: { lesson: Lesson }) {
  const { progress } = useProgress(lesson.id);
  const result = useMemo(() => scoreLesson(lesson, progress.answers), [lesson, progress.answers]);
  const docRef = useRef<HTMLElement>(null);

  if (!progress.submittedAt) return <Navigate to={`/tests/${lesson.id}/lesson`} replace />;

  const pct = Math.round((result.score / result.max) * 100);
  const incorrect = result.items.filter((i) => !i.isCorrect);
  const steps = nextSteps(lessonInsights(result), result);
  const date = formatDate(progress.submittedAt);

  const download = () => {
    if (!docRef.current) return;
    const html = summaryDocument(`Learning summary – Test ${lesson.number}`, docRef.current.innerHTML);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `listening-summary-test-${lesson.number}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="container narrow page">
      <nav aria-label="Breadcrumb" className="breadcrumb no-print">
        <Link to="/">Tests</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/tests/${lesson.id}`}>Test {lesson.number}</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/tests/${lesson.id}/results`}>Results</Link> <span aria-hidden="true">/</span> <span>Summary</span>
      </nav>

      <section className="card save-panel no-print" aria-labelledby="save-h">
        <h2 id="save-h">Keep a copy of your summary</h2>
        <p>
          Your results are saved in this browser only. They are not sent anywhere and will not appear on other devices.
          Print or save your summary before you close the page.
        </p>
        <div className="actions-row">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            Print summary
          </button>
          <button type="button" className="btn btn-secondary" onClick={download}>
            Save summary
          </button>
        </div>
        <ul className="hint save-help">
          <li>
            <strong>Print summary</strong> opens your browser’s print window. To make a PDF, choose “Save as PDF” as the
            printer.
          </li>
          <li>
            <strong>Save summary</strong> downloads the summary as a web page file that you can open later in any
            browser, even without the internet.
          </li>
        </ul>
      </section>

      <article ref={docRef} className="summary-doc" aria-labelledby="summary-title">
        <header className="summary-header">
          <p className="eyebrow">Phonema · Learning summary</p>
          <h1 id="summary-title">
            Test {lesson.number}: {lesson.title}
          </h1>
          <p className="summary-meta">
            Source: {lesson.source.book}, {lesson.source.test}, Parts {lesson.source.parts[0]} and{' '}
            {lesson.source.parts[1]}
            {date && (
              <>
                <br />
                Completed: {date}
              </>
            )}
          </p>
        </header>

        <section>
          <h2>Result</h2>
          <p className="summary-score">
            <strong>
              {result.score} / {result.max}
            </strong>{' '}
            ({pct}% accuracy)
          </p>
          <table className="simple-table">
            <thead>
              <tr>
                <th scope="col">Listening activity</th>
                <th scope="col" className="num">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {lesson.activities.map((a, i) => (
                <tr key={a.part}>
                  <td>
                    Listening {i + 1}: {a.title} (Part {a.part})
                  </td>
                  <td className="num">
                    {result.byActivity[i].score} / {result.byActivity[i].max}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2>Learning objectives</h2>
          <ul>
            {lesson.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Answers to review</h2>
          {incorrect.length === 0 ? (
            <p>All your answers were correct.</p>
          ) : (
            <div className="table-wrap">
              <table className="simple-table review-table">
                <thead>
                  <tr>
                    <th scope="col">Q</th>
                    <th scope="col">Your answer</th>
                    <th scope="col">Correct answer</th>
                  </tr>
                </thead>
                <tbody>
                  {incorrect.map((item) => (
                    <tr key={item.id}>
                      <td data-label="Question">{item.label}</td>
                      <td data-label="Your answer">{item.given || '(no answer)'}</td>
                      <td data-label="Correct answer">{item.correctAnswer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <h2>Suggested next steps</h2>
          <ul>
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Useful vocabulary</h2>
          <dl className="summary-vocab">
            {lesson.vocabulary.items.map((v) => (
              <div key={v.term}>
                <dt>
                  {v.term} <span className="vocab-pos">({v.partOfSpeech})</span>
                </dt>
                <dd>
                  {v.meaning}. <em>{v.example}</em> Synonym: {v.synonym}.
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>My reflection</h2>
          {reflectionPrompts.map((p) => (
            <div key={p.id} className="summary-reflection">
              <p className="summary-q">{p.question}</p>
              <p>{progress.reflections[p.id]?.trim() || <em className="muted">(no answer)</em>}</p>
            </div>
          ))}
        </section>
      </article>

      <div className="actions-row actions-main no-print">
        <Link to={`/tests/${lesson.id}/results`} className="btn btn-ghost">
          ← Back to results
        </Link>
        <Link to="/" className="btn btn-secondary">
          Choose another test
        </Link>
      </div>
    </div>
  );
}
