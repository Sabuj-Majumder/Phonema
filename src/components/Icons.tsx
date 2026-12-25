/** Small line icons. Decorative unless a label is given. */

type IconName =
  | 'headphones'
  | 'book'
  | 'reflect'
  | 'clock'
  | 'list'
  | 'lock'
  | 'arrow'
  | 'teacher'
  | 'chat'
  | 'target'
  | 'printer'
  | 'star';

const paths: Record<IconName, JSX.Element> = {
  headphones: (
    <>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M9 7h7M9 11h5" />
    </>
  ),
  reflect: (
    <>
      <path d="M9 18h6M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  teacher: (
    <>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </>
  ),
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  printer: (
    <>
      <path d="M6 9V2h12v7" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </>
  ),
};

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

/** Decorative sound-wave illustration for the home page hero. */
export function HeroArt() {
  const bars = [18, 34, 52, 30, 64, 88, 56, 40, 72, 96, 70, 46, 82, 60, 36, 54, 28, 44, 20];
  return (
    <svg className="hero-art" viewBox="0 0 360 300" aria-hidden="true">
      <circle cx="180" cy="150" r="138" fill="#95CCDD" opacity="0.16" />
      <circle cx="180" cy="150" r="104" fill="#D0E7E6" opacity="0.16" />
      <g transform="translate(36 150)">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 15.5}
            y={-h / 2}
            width="8"
            height={h}
            rx="4"
            fill={i % 3 === 0 ? '#D0E7E6' : '#95CCDD'}
            opacity={0.55 + (i % 4) * 0.12}
          />
        ))}
      </g>
      <g transform="translate(180 150)">
        <circle r="44" fill="#ffffff" />
        <g
          transform="translate(-18 -18) scale(1.5)"
          fill="none"
          stroke="#293681"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
        </g>
      </g>
    </svg>
  );
}
