import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { getLesson } from '../content';
import type { Lesson, ListeningActivity } from '../content/types';
import { AudioPlayer } from '../components/AudioPlayer';
import { QuestionGroupView } from '../components/QuestionGroupView';
import { StageProgress } from '../components/StageProgress';
import { VocabularyStage } from '../components/VocabularyStage';
import { useProgress, type Progress } from '../lib/progress';
import { countAnswered, unansweredLabels, type Answers } from '../lib/scoring';
import { NotFoundPage } from './NotFoundPage';
import { REVIEW_MODE } from '../config';
import { ReviewTools } from '../components/ReviewTools';

const STAGES = ['Welcome', 'Listening 1', 'Vocabulary', 'Listening 2', 'Check and submit'];

export function LessonPage() {
  const { id } = useParams();
  const lesson = getLesson(id);
  if (!lesson) return <NotFoundPage />;
  return <LessonFlow key={lesson.id} lesson={lesson} />;
}

function LessonFlow({ lesson }: { lesson: Lesson }) {
  const { progress, update } = useProgress(lesson.id);
  const navigate = useNavigate();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const stage = Math.min(progress.stage, STAGES.length - 1);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [stage]);

  if (progress.submittedAt) return <Navigate to={`/tests/${lesson.id}/results`} replace />;

  const goTo = (next: number) => update((p) => ({ ...p, stage: next, furthest: Math.max(p.furthest, next) }));

  const setAnswer = (key: string, value: string | string[]) =>
    update((p) => ({ ...p, answers: { ...p.answers, [key]: value } }));

  const submit = () => {
    update((p) => ({ ...p, submittedAt: new Date().toISOString() }));
    navigate(`/tests/${lesson.id}/results`);
  };

  return (
    <div className="container lesson page">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Tests</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/tests/${lesson.id}`}>Test {lesson.number}</Link> <span aria-hidden="true">/</span>{' '}
        <span>Lesson</span>
      </nav>

      <h1 className="visually-hidden">
        Test {lesson.number}: {lesson.title}
      </h1>

      <StageProgress stages={STAGES} current={stage} furthest={progress.furthest} onSelect={goTo} />

      {REVIEW_MODE && <ReviewTools lesson={lesson} update={update} />}

      <div className="stage-body">
        {stage === 0 && <WelcomeStage lesson={lesson} headingRef={headingRef} onNext={() => goTo(1)} />}

        {(stage === 1 || stage === 3) && (
          <ListeningStage
            lesson={lesson}
            index={stage === 1 ? 0 : 1}
            answers={progress.answers}
            onAnswer={setAnswer}
            headingRef={headingRef}
            onBack={() => goTo(stage - 1)}
            onNext={() => goTo(stage + 1)}
          />
        )}

        {stage === 2 && (
          <>
            <StageHeader
              headingRef={headingRef}
              eyebrow="Stage 3 · Before the second recording"
              title="Vocabulary for the next recording"
              intro="All of these words come up in the next recording. Study the key words and the everyday words, listen to each one, then try the two matching rounds."
            />
            <VocabularyStage
              vocab={lesson.vocabulary}
              matches={progress.vocabMatches}
              checked={progress.vocabChecked}
              onMatch={(term, meaning) =>
                update((p) => ({ ...p, vocabMatches: { ...p.vocabMatches, [term]: meaning }, vocabChecked: false }))
              }
              onCheck={() => update((p) => ({ ...p, vocabChecked: true }))}
              known={progress.vocabKnown}
              onToggleKnown={(term) =>
                update((p) => ({
                  ...p,
                  vocabKnown: p.vocabKnown.includes(term)
                    ? p.vocabKnown.filter((t) => t !== term)
                    : [...p.vocabKnown, term],
                }))
              }
            />
            <StageNav onBack={() => goTo(1)} onNext={() => goTo(3)} nextLabel="Continue to Listening 2" />
          </>
        )}

        {stage === 4 && (
          <CheckStage lesson={lesson} progress={progress} headingRef={headingRef} onGoTo={goTo} onSubmit={submit} />
        )}
      </div>
    </div>
  );
}

type HeadingRef = React.RefObject<HTMLHeadingElement>;

function StageHeader({
  headingRef,
  eyebrow,
  title,
  intro,
}: {
  headingRef: HeadingRef;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="stage-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2 ref={headingRef} tabIndex={-1}>
        {title}
      </h2>
      {intro && <p className="lead-small">{intro}</p>}
    </header>
  );
}

function StageNav({
  onBack,
  onNext,
  nextLabel,
  status,
}: {
  onBack?: () => void;
  onNext: () => void;
  nextLabel: string;
  status?: string;
}) {
  return (
    <div className="stage-nav">
      {status && <p className="stage-nav-status">{status}</p>}
      <div className="stage-nav-buttons">
        {onBack && (
          <button type="button" className="btn btn-ghost" onClick={onBack}>
            ← Back
          </button>
        )}
        <button type="button" className="btn btn-primary" onClick={onNext}>
          {nextLabel} →
        </button>
      </div>
    </div>
  );
}

function WelcomeStage({ lesson, headingRef, onNext }: { lesson: Lesson; headingRef: HeadingRef; onNext: () => void }) {
  const [a1, a2] = lesson.activities;
  return (
    <>
      <StageHeader
        headingRef={headingRef}
        eyebrow={`Test ${lesson.number} · Stage 1`}
        title="Welcome"
        intro={`In this lesson you will complete two listening activities, with a vocabulary stage in between to prepare you for the second recording.`}
      />
      <section className="card">
        <h3>What you will practise</h3>
        <ul className="check-list">
          {lesson.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h3>The lesson</h3>
        <ol className="stage-overview">
          <li>
            <strong>Listening 1:</strong> {a1.title}
          </li>
          <li>
            <strong>Vocabulary:</strong> key words for the second recording
          </li>
          <li>
            <strong>Listening 2:</strong> {a2.title}
          </li>
          <li>
            <strong>Check and submit:</strong> review your answers, then see your results
          </li>
        </ol>
      </section>
      <section className="card">
        <h3>Instructions</h3>
        <ul className="plain-list">
          {lesson.instructions.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>
      <StageNav onNext={onNext} nextLabel="Start Listening 1" />
    </>
  );
}

function ListeningStage({
  lesson,
  index,
  answers,
  onAnswer,
  headingRef,
  onBack,
  onNext,
}: {
  lesson: Lesson;
  index: 0 | 1;
  answers: Answers;
  onAnswer: (key: string, value: string | string[]) => void;
  headingRef: HeadingRef;
  onBack: () => void;
  onNext: () => void;
}) {
  const activity: ListeningActivity = lesson.activities[index];
  const { answered, total } = countAnswered(activity, answers);

  return (
    <>
      <StageHeader
        headingRef={headingRef}
        eyebrow={`Stage ${index === 0 ? 2 : 4} · Listening ${index + 1} · Part ${activity.part}`}
        title={activity.title}
        intro={activity.context}
      />

      <div className="notice notice-info">
        <p>
          <strong>Before you listen:</strong> read Questions {rangeOf(activity)} first. Then press play and answer as
          you listen.
        </p>
      </div>

      {index === 1 && (
        <div className="notice notice-neutral vocab-reminder">
          <p>
            <strong>Listen for the words you learned:</strong>{' '}
            {lesson.vocabulary.items.map((v, i) => (
              <span key={v.term}>
                <span className={`word-chip level-${v.level}`}>{v.term}</span>
                {i < lesson.vocabulary.items.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>
      )}

      <div className="sticky-audio">
        <AudioPlayer
          src={activity.audio}
          label={`Listening ${index + 1}: ${activity.title}`}
          length={activity.audioLength}
        />
      </div>

      {activity.groups.map((group, gi) => (
        <QuestionGroupView key={gi} group={group} answers={answers} onAnswer={onAnswer} />
      ))}

      <StageNav
        status={`${answered} of ${total} questions answered`}
        onBack={onBack}
        onNext={onNext}
        nextLabel={index === 0 ? 'Continue to vocabulary' : 'Continue to check and submit'}
      />
    </>
  );
}

function rangeOf(activity: ListeningActivity): string {
  const nums = Object.keys(activity.answers).map(Number);
  return `${Math.min(...nums)}–${Math.max(...nums)}`;
}

function CheckStage({
  lesson,
  progress,
  headingRef,
  onGoTo,
  onSubmit,
}: {
  lesson: Lesson;
  progress: Progress;
  headingRef: HeadingRef;
  onGoTo: (stage: number) => void;
  onSubmit: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const rows = lesson.activities.map((activity, i) => ({
    activity,
    stage: i === 0 ? 1 : 3,
    ...countAnswered(activity, progress.answers),
    missing: unansweredLabels(activity, progress.answers),
  }));
  const totalMissing = rows.reduce((s, r) => s + (r.total - r.answered), 0);

  return (
    <>
      <StageHeader
        headingRef={headingRef}
        eyebrow="Stage 5 · Completion"
        title="You have finished both listening tasks"
        intro="Check your answers before you submit. After you submit, you will see your score, the correct answers and explanations."
      />

      {rows.map((r, i) => (
        <section key={i} className="card check-card">
          <div className="check-card-head">
            <h3>
              Listening {i + 1}: {r.activity.title}
            </h3>
            <p className={`answered-count ${r.missing.length ? 'has-missing' : 'is-complete'}`}>
              {r.missing.length ? '' : '✓ '}
              {r.answered} of {r.total} answered
            </p>
          </div>
          {r.missing.length > 0 ? (
            <p>
              <strong>Not answered yet:</strong> Question{r.missing.length > 1 ? 's' : ''} {r.missing.join(', ')}
            </p>
          ) : (
            <p>All questions have an answer.</p>
          )}
          <button type="button" className="btn btn-secondary btn-small" onClick={() => onGoTo(r.stage)}>
            Review Listening {i + 1} answers
          </button>
        </section>
      ))}

      {totalMissing > 0 && (
        <p className="notice notice-warning">
          You have {totalMissing} unanswered question{totalMissing > 1 ? 's' : ''}. You can still submit – unanswered
          questions will be marked as incorrect.
        </p>
      )}

      {!confirming ? (
        <div className="stage-nav">
          <div className="stage-nav-buttons">
            <button type="button" className="btn btn-ghost" onClick={() => onGoTo(3)}>
              ← Back
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setConfirming(true)}>
              Check answers
            </button>
          </div>
        </div>
      ) : (
        <div
          className="notice notice-info confirm"
          role="alertdialog"
          aria-labelledby="submit-h"
          aria-describedby="submit-d"
        >
          <p id="submit-h">
            <strong>Submit your answers?</strong>
          </p>
          <p id="submit-d">You will not be able to change your answers after you submit.</p>
          <div className="actions-row">
            <button type="button" className="btn btn-primary" onClick={onSubmit} autoFocus>
              Yes, submit my answers
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
              Not yet
            </button>
          </div>
        </div>
      )}
    </>
  );
}
