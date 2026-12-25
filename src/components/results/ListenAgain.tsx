import { getAnswerTime } from '../../content/recordings';
import { formatTime } from '../../lib/insights';
import type { ReviewItem } from '../../lib/scoring';
import { PlayFrom } from '../ClipPlayer';

/** Plays the part of the recording where the answer is given. */
export function ListenAgain({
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
  const times = item.numbers
    .map((n) => ({ n, t: getAnswerTime(lessonId, n) }))
    .filter((x): x is { n: number; t: NonNullable<typeof x.t> } => Boolean(x.t))
    .sort((a, b) => a.t.quote - b.t.quote)
    // A "choose TWO" pair can be answered in one sentence: show it once.
    .filter((x, i, all) => all.findIndex((y) => Math.abs(y.t.quote - x.t.quote) < 3) === i);
  if (!times.length) return null;
  const many = times.length > 1;

  return (
    <div className="listen-again">
      <p className="listen-again-title">
        <span className="listen-again-icon" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
          </svg>
        </span>
        {item.isCorrect ? 'Hear it again' : 'Listen again'}
      </p>
      <ul className="listen-again-list">
        {times.map(({ n, t }, i) => (
          <li key={n}>
            <p className="listen-again-text">
              {many ? `Answer ${i + 1}` : 'The answer'} is given at about{' '}
              <strong>{formatTime(t.answer ?? t.quote)}</strong> in the Listening {listening} recording.
            </p>
            <PlayFrom id={`${item.id}-${n}`} src={audio} start={t.quote} label={`Question ${item.label}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
