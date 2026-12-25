/**
 * Transcripts and answer times for the recordings. Kept apart from the lesson content so that
 * they are only downloaded with the results page, which is the only page that shows them.
 */
import timestampsJson from './timestamps.json';
import transcriptsJson from './transcripts.json';

export interface TranscriptLine {
  speaker?: string;
  text?: string;
  break?: boolean;
}

const transcripts = transcriptsJson as Record<string, Record<string, TranscriptLine[]>>;

/** Transcript of one listening part, shown only after the learner submits. */
export function getTranscript(lessonId: string, part: number): TranscriptLine[] {
  return transcripts[lessonId]?.[String(part)] ?? [];
}

/** Where in its recording a question's answer is given, in seconds. */
export interface AnswerTime {
  /** When the speaker starts the sentence that gives the answer. */
  quote: number;
  /** When the answer word itself is spoken, for written answers. */
  answer?: number;
}

const timestamps = timestampsJson as Record<string, Record<string, AnswerTime>>;

/** Answer time for one question number, worked out from the recording. */
export function getAnswerTime(lessonId: string, question: number): AnswerTime | undefined {
  return timestamps[lessonId]?.[String(question)];
}
