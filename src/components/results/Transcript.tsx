import { getTranscript } from '../../content/recordings';

export function Transcript({ lessonId, part, title }: { lessonId: string; part: number; title: string }) {
  const lines = getTranscript(lessonId, part);
  if (!lines.length) return null;
  return (
    <details className="transcript">
      <summary>Read the transcript: {title}</summary>
      <div className="transcript-body">
        {lines.map((l, i) =>
          l.break ? (
            <hr key={i} />
          ) : (
            <p key={i}>
              {l.speaker && <strong className="speaker">{l.speaker}: </strong>}
              {l.text}
            </p>
          ),
        )}
      </div>
    </details>
  );
}
