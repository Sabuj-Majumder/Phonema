import { REVIEW_MODE } from '../config';

interface Props {
  stages: string[];
  current: number;
  furthest: number;
  onSelect: (index: number) => void;
}

/** Lesson progress indicator. Stages already reached can be revisited (any stage in review mode). */
export function StageProgress({ stages, current, furthest, onSelect }: Props) {
  return (
    <nav className={`stage-progress${REVIEW_MODE ? ' is-review' : ''}`} aria-label="Lesson progress">
      <p className="stage-count">
        Stage {current + 1} of {stages.length}
        <span className="stage-count-name"> · {stages[current]}</span>
      </p>
      <div
        className="stage-bar"
        role="progressbar"
        aria-label="Lesson progress"
        aria-valuemin={1}
        aria-valuemax={stages.length}
        aria-valuenow={current + 1}
        aria-valuetext={`Stage ${current + 1} of ${stages.length}: ${stages[current]}`}
      >
        <span style={{ width: `${((current + 1) / stages.length) * 100}%` }} />
      </div>
      {REVIEW_MODE && (
        <p className="review-mode-note">Review mode: all stages are unlocked. Select any stage to open it.</p>
      )}
      <ol className="stage-list">
        {stages.map((name, i) => {
          const state = i === current ? 'current' : i < current || i <= furthest ? 'done' : 'todo';
          const reachable = (REVIEW_MODE || i <= furthest) && i !== current;
          return (
            <li key={name} className={`stage-item stage-${state}`}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                disabled={!reachable}
                aria-current={i === current ? 'step' : undefined}
              >
                <span className="stage-num" aria-hidden="true">
                  {i < current ? '✓' : i + 1}
                </span>
                <span className="stage-name">{name}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
