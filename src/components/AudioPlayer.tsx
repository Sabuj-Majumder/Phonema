import { useState } from 'react';

interface Props {
  src: string;
  label: string;
  length?: string;
}

/** The browser's own audio controls: play, pause, seek and volume, with keyboard and screen-reader support. */
export function AudioPlayer({ src, label, length }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="audio-player">
      <div className="audio-head">
        <span className="audio-icon" aria-hidden="true">
          <svg
            width="20"
            height="20"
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
        <div>
          <p className="audio-title">{label}</p>
          {length && <p className="audio-meta">Recording length: about {length}</p>}
        </div>
      </div>
      <audio controls preload="metadata" src={src} aria-label={`${label} recording`} onError={() => setFailed(true)}>
        Your browser cannot play this recording.
      </audio>
      {failed && (
        <p className="notice notice-warning" role="alert">
          The recording could not be loaded. Check your internet connection and reload the page.
        </p>
      )}
    </div>
  );
}
