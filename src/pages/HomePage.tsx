import { Link } from 'react-router-dom';
import { JumpLink } from '../components/JumpLink';
import { HeroArt, Icon } from '../components/Icons';
import { lessons, lockedLessonCount } from '../content';
import { lessonMinutes } from '../content/lessonPlan';
import { lessonStatus, type LessonStatus } from '../lib/progress';

const statusText: Record<LessonStatus, string> = {
  'not-started': '',
  'in-progress': 'In progress',
  completed: 'Completed',
};

const actionText: Record<LessonStatus, string> = {
  'not-started': 'Start test',
  'in-progress': 'Continue test',
  completed: 'View test',
};

const steps = [
  {
    icon: 'headphones' as const,
    title: 'Listen',
    text: 'Follow real conversations, talks and discussions, and find the information you need.',
  },
  {
    icon: 'book' as const,
    title: 'Understand',
    text: 'Learn key vocabulary before the second recording, then read why each answer is correct.',
  },
  {
    icon: 'reflect' as const,
    title: 'Reflect',
    text: 'See which question types you found hardest, replay the moment each answer was given, and plan your next step.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">English listening practice · B1–B2</p>
            <h1>Listen with confidence. Understand more.</h1>
            <p className="lead">
              Practise real-world spoken English, build useful vocabulary, and learn from your listening mistakes.
            </p>
            <div className="hero-actions">
              <JumpLink to="tests" className="btn btn-light btn-large">
                Explore listening tests <Icon name="arrow" size={18} />
              </JumpLink>
              <Link to="/teacher-guide" className="btn btn-outline-light btn-large">
                Teacher guide
              </Link>
            </div>
            <ul className="hero-facts">
              <li>
                <Icon name="clock" size={16} /> {lessonMinutes}-minute lessons
              </li>
              <li>
                <Icon name="list" size={16} /> 4 complete tests
              </li>
              <li>
                <Icon name="lock" size={16} /> No account needed
              </li>
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="container section" aria-labelledby="about-heading">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2 id="about-heading">Listen. Understand. Reflect.</h2>
          <p className="section-intro">
            Each lesson has two listening activities, with a short vocabulary stage in between. You get more than a
            score: you see why each answer is correct and decide what to work on next.
          </p>
        </div>
        <ol className="feature-grid">
          {steps.map((s, i) => (
            <li key={s.title} className="feature-card">
              <span className="feature-icon">
                <Icon name={s.icon} size={24} />
              </span>
              <p className="feature-step">Step {i + 1}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="objectives-panel">
          <div className="objectives-panel-head">
            <span className="feature-icon small">
              <Icon name="target" size={20} />
            </span>
            <h3>What you will practise</h3>
          </div>
          <ul className="check-list objectives-columns">
            <li>Recognise important words and expressions in spoken English.</li>
            <li>Find specific information while listening.</li>
            <li>Understand common listening challenges.</li>
            <li>Build vocabulary connected to different topics.</li>
            <li>Reflect on your performance and plan the next step.</li>
          </ul>
        </div>
      </section>

      <section id="tests" className="tests-section" aria-labelledby="tests-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Choose a lesson</p>
            <h2 id="tests-heading">Listening tests</h2>
            <p className="section-intro">
              Each test is a complete lesson of about {lessonMinutes} minutes, with two recordings and 20 questions.
            </p>
          </div>
          <ul className="test-grid">
            {lessons.map((lesson) => {
              const status = lessonStatus(lesson.id);
              return (
                <li key={lesson.id} className="test-card">
                  <div className="test-card-band">
                    <span className="test-badge" aria-hidden="true">
                      {lesson.number}
                    </span>
                    <div>
                      <p className="test-number">Test {lesson.number}</p>
                      <p className="test-source">
                        {lesson.source.book} · {lesson.source.test} · Parts {lesson.source.parts[0]} and{' '}
                        {lesson.source.parts[1]}
                      </p>
                    </div>
                    {statusText[status] && <span className={`status-tag status-${status}`}>{statusText[status]}</span>}
                  </div>
                  <div className="test-card-body">
                    <h3>{lesson.title}</h3>
                    <p className="test-desc">{lesson.description}</p>
                    <ul className="test-meta">
                      <li>
                        <Icon name="clock" size={16} /> About {lesson.durationMinutes} minutes
                      </li>
                      <li>
                        <Icon name="headphones" size={16} /> 2 recordings · 20 questions
                      </li>
                    </ul>
                    <Link
                      to={`/tests/${lesson.id}`}
                      className="btn btn-primary"
                      aria-label={`${actionText[status]} ${lesson.number}: ${lesson.title}`}
                    >
                      {actionText[status]} <Icon name="arrow" size={18} />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="premium-panel">
            <div className="premium-head">
              <span className="premium-badge">
                <Icon name="star" size={14} /> Premium
              </span>
              <h3>More advanced lessons with Premium</h3>
              <p>
                Get Premium to unlock these lessons, with more challenging recordings and new topics to take your
                listening further.
              </p>
            </div>
            <ul className="locked-grid">
              {Array.from({ length: lockedLessonCount }, (_, i) => (
                <li
                  key={`locked-${i}`}
                  className="locked-card"
                  aria-label={`Test ${lessons.length + i + 1}: Premium lesson, locked`}
                >
                  <span className="locked-icon" aria-hidden="true">
                    <Icon name="lock" size={18} />
                  </span>
                  <div>
                    <p className="locked-title">Test {lessons.length + i + 1}</p>
                    <p className="locked-text">Premium lesson</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="teacher-heading">
        <div className="teacher-banner">
          <span className="teacher-icon" aria-hidden="true">
            <Icon name="teacher" size={28} />
          </span>
          <div className="teacher-copy">
            <h2 id="teacher-heading">Teaching with Phonema?</h2>
            <p>
              Ideas for using these lessons before, during and after class, with a suggested {lessonMinutes}-minute
              lesson plan.
            </p>
          </div>
          <Link to="/teacher-guide" className="btn btn-light">
            Read the teacher guide <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
