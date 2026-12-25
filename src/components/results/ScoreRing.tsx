export function ScoreRing({ pct }: { pct: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg className="score-ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={r} className="score-ring-track" />
      <circle
        cx="50"
        cy="50"
        r={r}
        className="score-ring-value"
        strokeDasharray={`${(pct / 100) * c} ${c}`}
        transform="rotate(-90 50 50)"
      />
      <text x="50" y="55" textAnchor="middle" className="score-ring-text">
        {pct}%
      </text>
    </svg>
  );
}
