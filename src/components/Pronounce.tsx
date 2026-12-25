import { useRef } from 'react';

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang === 'en-GB') ?? voices.find((v) => v.lang.startsWith('en'));
}

/**
 * Plays a recorded pronunciation when one is supplied. Otherwise it uses the
 * browser's built-in English voice. If neither is available, nothing is shown.
 */
export function Pronounce({ term, audio }: { term: string; audio?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (!audio && !canSpeak) return null;

  const play = () => {
    if (audio) {
      audioRef.current ??= new Audio(audio);
      audioRef.current.currentTime = 0;
      void audioRef.current.play();
      return;
    }
    const u = new SpeechSynthesisUtterance(term);
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? 'en-GB';
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  return (
    <button type="button" className="btn btn-small btn-ghost pronounce" onClick={play}>
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a10 10 0 0 1 0 14" />
      </svg>{' '}
      Hear it<span className="visually-hidden">: {term}</span>
    </button>
  );
}
