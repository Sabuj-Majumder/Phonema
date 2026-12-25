/**
 * Lesson content model.
 *
 * Every test is described entirely by data that matches these types, so lessons
 * can be added or corrected without touching the page components.
 */

export type Letter = string; // 'A', 'B', ...

export interface Option {
  letter: Letter;
  text: string;
}

/** A piece of a notes/form/table line: plain text, or a numbered gap. */
export type LinePart = string | { gap: number };

export interface NotesSection {
  heading?: string;
  /** 'bullet' shows the lines as a list; 'form' shows label/value rows. */
  style?: 'plain' | 'bullet' | 'form';
  lines: { label?: string; parts: LinePart[]; example?: boolean }[];
}

/** Note, form, table, sentence or flow-chart completion: typed answers. */
export interface NotesGroup {
  kind: 'notes';
  title?: string;
  instructions: string[];
  sections: NotesSection[];
}

/** One answer from A/B/C. */
export interface ChoiceGroup {
  kind: 'choice';
  title?: string;
  instructions: string[];
  questions: { number: number; prompt: string; options: Option[] }[];
}

/** Choose TWO (or more) letters; each correct letter earns one mark. */
export interface MultiGroup {
  kind: 'multi';
  title?: string;
  instructions: string[];
  numbers: number[];
  prompt: string;
  options: Option[];
}

/** Map or plan labelling: pick a letter for each place. */
export interface MapGroup {
  kind: 'map';
  title?: string;
  instructions: string[];
  image: string;
  imageAlt: string;
  letters: Letter[];
  items: { number: number; label: string }[];
}

/** Match each item to one option from a box. */
export interface MatchingGroup {
  kind: 'matching';
  title?: string;
  instructions: string[];
  boxTitle: string;
  options: Option[];
  itemsTitle: string;
  items: { number: number; label: string }[];
}

export type QuestionGroup = NotesGroup | ChoiceGroup | MultiGroup | MapGroup | MatchingGroup;

export interface AnswerKeyEntry {
  /** Accepted answers. Text answers are compared without case or spaces. */
  accept: string[];
  /** Short learner-facing explanation shown after submission. */
  explanation?: string;
  /** True when the question was written for this website (not the source original). */
  adapted?: boolean;
}

export interface ListeningActivity {
  /** Source part number, e.g. 1 for "Part 1". */
  part: number;
  title: string;
  /** Short context line shown before listening. */
  context: string;
  audio: string;
  /** Approximate length of the recording, e.g. "6 min 25 s". */
  audioLength: string;
  groups: QuestionGroup[];
  /** Keyed by question number. For multi groups, every number in the group holds the same entry. */
  answers: Record<number, AnswerKeyEntry>;
}

/** Key words are harder, topic words. Everyday words are common words that are still worth learning. */
export type VocabLevel = 'key' | 'everyday';

export interface VocabItem {
  term: string;
  level: VocabLevel;
  partOfSpeech: string;
  meaning: string;
  example: string;
  synonym: string;
  /** Optional recorded pronunciation. Without it, the browser's speech voice is offered. */
  audio?: string;
}

export interface VocabularyStage {
  topicIntro: string;
  items: VocabItem[];
  /** Words are matched with their meanings in the matching activity. */
  matchingInstructions: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  topic: string;
  description: string;
  source: { book: string; test: string; parts: [number, number] };
  durationMinutes: number;
  objectives: string[];
  instructions: string[];
  /** 'provisional' = answer key derived from transcripts and not yet checked against the official key. */
  answerKeyStatus: 'official' | 'provisional';
  activities: [ListeningActivity, ListeningActivity];
  vocabulary: VocabularyStage;
}
