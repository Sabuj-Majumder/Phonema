import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { formatTime } from '../lib/insights';

/** Seconds of the recording played before the moment the answer is given, so the learner hears the lead-in. */
const LEAD_IN = 4;

interface ClipState {
  id: string | null;
  playing: boolean;
  time: number;
}

interface ClipApi extends ClipState {
  play: (id: string, src: string, start: number) => void;
  pause: () => void;
  failed: string | null;
}

const ClipContext = createContext<ClipApi | null>(null);

/** One shared audio element for the page, so only one clip plays at a time. */
export function ClipPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<ClipState>({ id: null, playing: false, time: 0 });
  const [failed, setFailed] = useState<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const play = useCallback((id: string, src: string, start: number) => {
    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audio.preload = 'metadata';
      audio.addEventListener('timeupdate', () => setState((s) => ({ ...s, time: audio!.currentTime })));
      audio.addEventListener('pause', () => setState((s) => ({ ...s, playing: false })));
      audio.addEventListener('play', () => setState((s) => ({ ...s, playing: true })));
      audioRef.current = audio;
    }
    setFailed(null);
    setState({ id, playing: true, time: start });
    const target = new URL(src, document.baseURI).href;
    const current = audio.src.split('#')[0];
    if (current !== target) {
      // New recording. "#t=" asks the browser to start at that second; the metadata handler makes sure of it.
      audio.src = `${target}#t=${start}`;
      audio.addEventListener(
        'loadedmetadata',
        () => {
          if (Math.abs(audio!.currentTime - start) > 1) audio!.currentTime = start;
        },
        { once: true },
      );
      audio.onerror = () => setFailed(id);
    } else {
      audio.currentTime = start;
    }
    // play() must be called straight away, inside the tap, or iPhone and iPad browsers block it.
    audio.play().catch((e: DOMException) => {
      if (e.name !== 'AbortError') setFailed(id);
    });
  }, []);

  const pause = useCallback(() => audioRef.current?.pause(), []);

  return <ClipContext.Provider value={{ ...state, play, pause, failed }}>{children}</ClipContext.Provider>;
}

/** "Play from 1:39" button for one place in a recording. */
export function PlayFrom({ id, src, start, label }: { id: string; src: string; start: number; label: string }) {
  const clip = useContext(ClipContext);
  if (!clip) return null;
  const from = Math.max(0, start - LEAD_IN);
  const active = clip.id === id;
  const playing = active && clip.playing;

  return (
    <div className={`play-from${playing ? ' is-playing' : ''}`}>
      <button
        type="button"
        className="play-btn"
        onClick={() => (playing ? clip.pause() : clip.play(id, src, active && clip.time > from ? clip.time : from))}
      >
        <span className="play-icon" aria-hidden="true">
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          )}
        </span>
        <span>{playing ? 'Pause' : `Play from ${formatTime(from)}`}</span>
        <span className="visually-hidden"> – {label}</span>
      </button>
      {active && (
        <span className="play-time" aria-hidden="true">
          {formatTime(clip.time)}
        </span>
      )}
      {active && clip.time > from && !playing && (
        <button type="button" className="replay-btn" onClick={() => clip.play(id, src, from)}>
          Start again
        </button>
      )}
      {clip.failed === id && (
        <span className="play-error" role="alert">
          The recording could not be played.
        </span>
      )}
    </div>
  );
}
