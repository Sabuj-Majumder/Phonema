/** The stages of every lesson, with suggested timings. Shown on the test introduction and in the teacher guide. */
export interface PlanStage {
  /** Short name, used in the teacher guide. */
  name: string;
  /** Fuller description for learners, used on the test introduction page. */
  learnerName: string;
  minutes: number;
  /** What the teacher does at this stage. */
  teacherNote: string;
  /** Colour used for this stage in the teacher guide timeline. */
  tone: 'sky' | 'indigo' | 'teal' | 'blue' | 'green' | 'mint';
}

export const lessonPlan: PlanStage[] = [
  {
    name: 'Introduction',
    learnerName: 'Introduction and objectives',
    minutes: 2,
    tone: 'sky',
    teacherNote: 'Introduce the topic, share the objectives and ask learners to predict what they may hear.',
  },
  {
    name: 'Listening 1',
    learnerName: 'First listening activity',
    minutes: 12,
    tone: 'indigo',
    teacherNote: 'Learners read the questions, listen and answer. Monitor, but do not confirm answers yet.',
  },
  {
    name: 'Vocabulary',
    learnerName: 'Vocabulary preparation and matching',
    minutes: 8,
    tone: 'teal',
    teacherNote: 'Go through the key words, model pronunciation, then let learners do the matching activity.',
  },
  {
    name: 'Listening 2',
    learnerName: 'Second listening activity',
    minutes: 12,
    tone: 'blue',
    teacherNote: 'Learners listen and answer. Ask them to notice the words from the vocabulary stage.',
  },
  {
    name: 'Results and feedback',
    learnerName: 'Results and feedback',
    minutes: 5,
    tone: 'green',
    teacherNote:
      'Learners submit, check their answers, read the explanations and replay the part of the recording where each answer is given.',
  },
  {
    name: 'Reflection and summary',
    learnerName: 'Reflection and learning summary',
    minutes: 3,
    tone: 'mint',
    teacherNote: 'Learners answer the reflection questions and save or print their summary.',
  },
];

/** Total suggested length of a lesson, in minutes. */
export const lessonMinutes = lessonPlan.reduce((sum, s) => sum + s.minutes, 0);
