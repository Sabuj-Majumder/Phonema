import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../content';
import { lessonMinutes, lessonPlan } from '../content/lessonPlan';
import { Icon } from '../components/Icons';
import { JumpLink } from '../components/JumpLink';

/** The lesson plan with start and end minutes for the timeline. */
const outline = lessonPlan.map((stage, i) => {
  const from = lessonPlan.slice(0, i).reduce((sum, s) => sum + s.minutes, 0);
  return { ...stage, from, to: from + stage.minutes };
});

const cycle = ['Prepare', 'Listen', 'Build vocabulary', 'Listen again', 'Review', 'Reflect'];

const sections = [
  { id: 'phases', label: 'Before, during and after' },
  { id: 'outline', label: `${lessonMinutes}-minute lesson plan` },
  { id: 'discussion', label: 'Discussion questions' },
  { id: 'strategies', label: 'Listening strategy tips' },
  { id: 'modes', label: 'Ways to use it' },
  { id: 'lessons', label: 'The four lessons' },
];
const sectionIds = sections.map((s) => s.id);

const phases: {
  id: string;
  step: string;
  title: string;
  icon: 'target' | 'headphones' | 'reflect';
  items: ReactNode[];
}[] = [
  {
    id: 'before',
    step: '01',
    title: 'Before class',
    icon: 'target',
    items: [
      <>
        Choose a test that suits your learners’ level and lesson aims (see{' '}
        <JumpLink to="lessons">the four lessons</JumpLink>).
      </>,
      <>
        Introduce the general topic and activate learners’ background knowledge. For example: “Have you ever taken a
        cookery class?”
      </>,
      <>
        Ask learners to predict what they may hear: who is speaking, why, and what kind of information they will give.
      </>,
      <>
        Explain the learning objectives and how the lesson is organised: two recordings with a vocabulary stage in
        between.
      </>,
      <>Check that learners can open the website and play the audio. Headphones help in a shared room.</>,
    ],
  },
  {
    id: 'during',
    step: '02',
    title: 'During class',
    icon: 'headphones',
    items: [
      <>
        Let learners complete the first listening activity. Give them time to read the questions before they press play.
      </>,
      <>Ask learners what information they listened for and which parts were difficult – without confirming answers.</>,
      <>
        Use the vocabulary stage to introduce and practise key vocabulary for the second recording. Model the
        pronunciation and ask learners to say the words.
      </>,
      <>Encourage learners to notice how the vocabulary sounds in natural, connected speech.</>,
      <>Let learners complete the second listening activity.</>,
      <>Pause for short discussion when useful, but do not give away answers before learners attempt the task.</>,
    ],
  },
  {
    id: 'after',
    step: '03',
    title: 'After class',
    icon: 'reflect',
    items: [
      <>Ask learners to review the answers and explanations on the results page.</>,
      <>Look at the “What to work on” panel together: it shows which question types each learner found hardest.</>,
      <>
        Look for patterns – for example, difficulty recognising familiar words in speech, or understanding paraphrases.
      </>,
      <>Use learners’ reflections to agree what each person should practise next.</>,
      <>
        Encourage learners to save or print their learning summaries. Results are stored only in the learner’s browser,
        so a saved copy is the only lasting record.
      </>,
    ],
  },
];

const discussion = [
  'What did you listen for before the recording started? Did your predictions help?',
  'Which question was the hardest? What did the speaker say at that point?',
  'Did you hear any of the new vocabulary in the second recording? How did it sound?',
  'Find one place where the speaker used different words from the question. What were they?',
  'Find one place where the speaker changed or corrected information. How did you notice?',
];

const strategies = [
  {
    title: 'Read ahead',
    text: 'Underline the key words in each question and predict the type of answer (a number, a name, a place).',
  },
  { title: 'Listen for meaning, not matching words', text: 'Speakers often paraphrase the question.' },
  {
    title: 'Notice signals',
    text: 'Words like “actually”, “but”, “in fact” and “sorry, I mean” often come just before a correction.',
  },
  {
    title: 'Keep going',
    text: 'If you miss an answer, move on to the next question so you do not lose the next one too.',
  },
  {
    title: 'Check the word limit and spelling',
    text: 'Correct understanding can still lose a mark if the answer is written wrongly.',
  },
];

const modes = [
  {
    title: 'Individual',
    text: 'Learners work through a full lesson at their own pace in class or at home, then bring their learning summary to the next class.',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  },
  {
    title: 'Pairs',
    text: 'Learners listen individually, then compare their answers with a partner before submitting.',
    icon: (
      <>
        <circle cx="8.5" cy="8" r="3.5" />
        <circle cx="16.5" cy="9" r="3" />
        <path d="M2 20a6.5 6.5 0 0 1 13 0M14 14.2A6 6 0 0 1 22 20" />
      </>
    ),
  },
  {
    title: 'Whole class',
    text: 'Play the recording through the classroom speakers. Learners answer on their own devices or on paper, then discuss the explanations together.',
    icon: (
      <>
        <circle cx="12" cy="7" r="3" />
        <circle cx="5" cy="10" r="2.3" />
        <circle cx="19" cy="10" r="2.3" />
        <path d="M7 20a5 5 0 0 1 10 0M1.5 19a3.6 3.6 0 0 1 5.5-3M22.5 19a3.6 3.6 0 0 0-5.5-3" />
      </>
    ),
  },
];

/** The id of the guide section currently on screen, to highlight it in the side menu. */
function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export function TeacherGuidePage() {
  const active = useActiveSection(sectionIds);

  return (
    <div className="container page guide">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Tests</Link> <span aria-hidden="true">/</span> <span>Teacher guide</span>
      </nav>

      <header className="tg-hero">
        <div className="tg-hero-text">
          <p className="tg-eyebrow">
            <Icon name="teacher" size={18} /> For teachers
          </p>
          <h1>Teacher guide</h1>
          <p>
            Phonema gives adult learners (B1–B2) structured listening practice. It is designed to support your teaching,
            not replace it. You can use it in class, for homework or for independent practice.
          </p>
          <ul className="tg-facts" aria-label="At a glance">
            <li>
              <Icon name="clock" size={16} /> {lessonMinutes}-minute lessons
            </li>
            <li>
              <Icon name="star" size={16} /> Level B1–B2
            </li>
            <li>
              <Icon name="list" size={16} /> {lessons.length} lessons, 20 questions each
            </li>
          </ul>
        </div>
        <div className="tg-cycle">
          <p className="tg-cycle-title" id="cycle-h">
            The lesson cycle
          </p>
          <ol aria-labelledby="cycle-h">
            {cycle.map((c, i) => (
              <li key={c}>
                <span className="tg-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                {c}
              </li>
            ))}
          </ol>
        </div>
      </header>

      <div className="tg-layout">
        <nav className="tg-toc" aria-label="On this page">
          <p className="tg-toc-title">On this page</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <JumpLink to={s.id} className={active === s.id ? 'is-active' : undefined} current={active === s.id}>
                  {s.label}
                </JumpLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="tg-content">
          <section id="phases" aria-labelledby="phases-h" className="tg-section">
            <SectionHead id="phases-h" kicker="Step by step" title="Before, during and after class" />
            <div className="tg-phases">
              {phases.map((p) => (
                <article key={p.id} id={p.id} className={`tg-phase tg-phase-${p.id}`} aria-labelledby={`${p.id}-h`}>
                  <div className="tg-phase-head">
                    <span className="tg-phase-icon" aria-hidden="true">
                      <Icon name={p.icon} size={22} />
                    </span>
                    <div>
                      <p className="tg-phase-step">Phase {p.step}</p>
                      <h3 id={`${p.id}-h`}>{p.title}</h3>
                    </div>
                  </div>
                  <ul className="tg-checklist">
                    {p.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="outline" aria-labelledby="outline-h" className="tg-section">
            <SectionHead
              id="outline-h"
              kicker="Lesson plan"
              title={`Suggested ${lessonMinutes}-minute lesson`}
              intro="Adjust the timing to suit your class. The website has no countdown timer."
            />
            <div className="tg-timebar" aria-hidden="true">
              {outline.map((row) => (
                <span key={row.name} className={`tone-${row.tone}`} style={{ flexGrow: row.to - row.from }}>
                  {row.to - row.from >= 5 ? `${row.to - row.from} min` : ''}
                </span>
              ))}
            </div>
            <ol className="tg-timeline">
              {outline.map((row) => (
                <li key={row.name} className={`tone-${row.tone}`}>
                  <span className="tg-time">
                    {row.from}–{row.to}
                    <small> min</small>
                  </span>
                  <span className="tg-dot" aria-hidden="true" />
                  <div className="tg-timeline-body">
                    <h3>
                      {row.name} <span className="tg-duration">{row.to - row.from} min</span>
                    </h3>
                    <p>{row.teacherNote}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="discussion" aria-labelledby="discussion-h" className="tg-section">
            <SectionHead id="discussion-h" kicker="Talk about it" title="Short discussion questions" />
            <ol className="tg-questions">
              {discussion.map((q, i) => (
                <li key={q}>
                  <span className="tg-q-mark" aria-hidden="true">
                    Q{i + 1}
                  </span>
                  <p>{q}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="strategies" aria-labelledby="strategies-h" className="tg-section">
            <SectionHead id="strategies-h" kicker="Share with learners" title="Practical listening strategy tips" />
            <ol className="tg-tips">
              {strategies.map((s, i) => (
                <li key={s.title}>
                  <span className="tg-tip-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="modes" aria-labelledby="modes-h" className="tg-section">
            <SectionHead id="modes-h" kicker="Flexible" title="Individual, pair and whole-class use" />
            <ul className="tg-modes">
              {modes.map((m) => (
                <li key={m.title}>
                  <span className="tg-mode-icon" aria-hidden="true">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {m.icon}
                    </svg>
                  </span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="lessons" aria-labelledby="lessons-h" className="tg-section">
            <SectionHead
              id="lessons-h"
              kicker="Choose a lesson"
              title="The four lessons"
              intro="Tests 1 and 2 use everyday conversations and talks (a good starting point for B1). Tests 3 and 4 include an academic discussion and lecture, and are more demanding (B2)."
            />
            <ul className="tg-lessons">
              {lessons.map((l) => (
                <li key={l.id}>
                  <div className="tg-lesson-top">
                    <span className="tg-lesson-badge" aria-hidden="true">
                      {l.number}
                    </span>
                    <span className={`tg-level ${l.number <= 2 ? 'is-b1' : 'is-b2'}`}>
                      {l.number <= 2 ? 'Good start · B1' : 'More demanding · B2'}
                    </span>
                  </div>
                  <h3>
                    <Link to={`/tests/${l.id}`}>
                      Test {l.number}: {l.title}
                    </Link>
                  </h3>
                  <ul className="tg-recordings">
                    {l.activities.map((a, i) => (
                      <li key={a.part}>
                        <Icon name="headphones" size={15} /> Listening {i + 1}: {a.title}
                      </li>
                    ))}
                  </ul>
                  <p className="tg-source">
                    {l.source.book}, {l.source.test}, Parts {l.source.parts[0]} and {l.source.parts[1]}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ id, kicker, title, intro }: { id: string; kicker: string; title: string; intro?: string }) {
  return (
    <div className="tg-section-head">
      <p className="tg-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="tg-intro">{intro}</p>}
    </div>
  );
}
