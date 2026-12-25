import type { Lesson } from '../types';

const ABCDE = (a: string, b: string, c: string, d: string, e: string) => [
  { letter: 'A', text: a },
  { letter: 'B', text: b },
  { letter: 'C', text: c },
  { letter: 'D', text: d },
  { letter: 'E', text: e },
];

export const test4: Lesson = {
  id: 'test-4',
  number: 4,
  title: 'A new housing development and the history of pockets',
  topic: 'A public presentation and a student talk',
  description:
    'A manager presents plans for a new housing development, then a student gives a talk about how pockets in clothes developed over time.',
  source: { book: 'Cambridge IELTS 18', test: 'Test 2', parts: [2, 4] },
  durationMinutes: 42,
  objectives: [
    'Practise identifying the main reasons and opinions in a presentation.',
    'Learn to tell the difference between main points and extra details.',
    'Recognise useful words about clothes and fashion history.',
    'Practise completing notes while following a talk.',
  ],
  instructions: [
    'Read the questions before you press play.',
    'You can pause and replay the recording if you need to.',
    'Write or choose your answers as you listen. Check the word limit for each task.',
    'Your answers are saved as you go. You will see the correct answers after you submit.',
  ],
  answerKeyStatus: 'provisional',
  activities: [
    {
      part: 2,
      title: 'A new housing development',
      context: 'A manager talks to members of the public about plans for new housing near a town called Nunston.',
      audio: 'media/test-4-part-2.mp3',
      audioLength: '7 min 17 s',
      groups: [
        {
          kind: 'multi',
          instructions: ['Choose TWO letters, A–E.'],
          numbers: [11, 12],
          prompt: 'What are the TWO main reasons why this site has been chosen for the housing development?',
          options: ABCDE(
            'It has suitable geographical features.',
            'There is easy access to local facilities.',
            'It has good connections with the airport.',
            'The land is of little agricultural value.',
            'It will be convenient for workers.',
          ),
        },
        {
          kind: 'multi',
          instructions: ['Choose TWO letters, A–E.'],
          numbers: [13, 14],
          prompt: 'Which TWO aspects of the planned housing development have people given positive feedback about?',
          options: ABCDE(
            'the facilities for cyclists',
            'the impact on the environment',
            'the encouragement of good relations between residents',
            'the low cost of all the accommodation',
            'the rural location',
          ),
        },
        {
          kind: 'map',
          title: 'Proposed housing development',
          instructions: ['Label the map below.', 'Write the correct letter, A–I, next to Questions 15–20.'],
          image: 'media/test-4-q15-20-map.jpg',
          imageAlt:
            'Map of the planned housing development. London Road is on the west side, with the West Entrance, and the Main Road is on the south side, with the South Entrance. A road runs north from the South Entrance. There is a lake near the top, apartment blocks in the north-west, housing for the elderly in the north-east, and three trees near London Road. Letters A to I mark places on the map.',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
          items: [
            { number: 15, label: 'School' },
            { number: 16, label: 'Sports centre' },
            { number: 17, label: 'Clinic' },
            { number: 18, label: 'Community centre' },
            { number: 19, label: 'Supermarket' },
            { number: 20, label: 'Playground' },
          ],
        },
      ],
      answers: {
        11: {
          accept: ['B', 'E'],
          explanation:
            'There is “an excellent hospital just 15 kilometres away, and a large secondary school even closer” (local facilities), and housing is needed for employees who now “commute long distances” (workers). The airport “wasn’t one of our major criteria”.',
        },
        12: {
          accept: ['B', 'E'],
          explanation:
            'There is “an excellent hospital just 15 kilometres away, and a large secondary school even closer” (local facilities), and housing is needed for employees who now “commute long distances” (workers). The airport “wasn’t one of our major criteria”.',
        },
        13: {
          accept: ['B', 'C'],
          explanation:
            'People said it “blended in well with the natural features of the landscape … protecting trees and wildlife” (environment) and is a place “where people of all ages can live together happily” (good relations). People want more for cyclists, and prices vary.',
        },
        14: {
          accept: ['B', 'C'],
          explanation:
            'People said it “blended in well with the natural features of the landscape … protecting trees and wildlife” (environment) and is a place “where people of all ages can live together happily” (good relations). People want more for cyclists, and prices vary.',
        },
        15: {
          accept: ['G'],
          explanation: 'From the South Entrance, the school is “at the corner of the second turning to the left”.',
        },
        16: {
          accept: ['C'],
          explanation:
            '“On the western side of the development, just below the road that branches off from London Road.”',
        },
        17: {
          accept: ['D'],
          explanation: 'The clinic is “just below [the lake], to the right of a street of houses”.',
        },
        18: { accept: ['B'], explanation: 'It is next to the houses “for residents over 65” on the north-east side.' },
        19: {
          accept: ['H'],
          explanation: '“Between the two entrances … just to the south of [the three large trees].”',
        },
        20: {
          accept: ['A'],
          explanation:
            'The road “curves round to the left at the top, and the playground will be in that curve, with nice views of the lake”.',
        },
      },
    },
    {
      part: 4,
      title: 'The history of pockets',
      context: 'A student gives a talk about how pockets in men’s and women’s clothing developed.',
      audio: 'media/test-4-part-4.mp3',
      audioLength: '7 min 6 s',
      groups: [
        {
          kind: 'notes',
          title: 'Pockets',
          instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
          sections: [
            {
              heading: 'Reason for choice of subject',
              style: 'bullet',
              lines: [
                {
                  parts: [
                    'Pockets are more ',
                    { gap: 31 },
                    ' than bags or briefcases, but are often overlooked as a fashion item.',
                  ],
                },
              ],
            },
            {
              heading: 'Pockets in men’s clothes',
              style: 'bullet',
              lines: [
                { parts: ['Men started to wear ', { gap: 32 }, ' in the 18th century.'] },
                { parts: ['A ', { gap: 33 }, ' sewed pockets into the lining of the garments.'] },
                { parts: ['The wearer could use the pockets for small items.'] },
                {
                  parts: ['Bigger pockets might be made for men who belonged to a certain type of ', { gap: 34 }, '.'],
                },
              ],
            },
            {
              heading: 'Pockets in women’s clothes',
              style: 'bullet',
              lines: [
                { parts: ['Women’s pockets were less ', { gap: 35 }, ' than men’s.'] },
                { parts: ['Women were very concerned about pickpockets.'] },
                { parts: ['Pockets were produced in pairs using ', { gap: 36 }, ' to link them together.'] },
                { parts: ['Pockets hung from the women’s ', { gap: 37 }, ' under skirts and petticoats.'] },
                { parts: ['Items such as ', { gap: 38 }, ' could be reached through a gap in the material.'] },
                { parts: ['Pockets, of various sizes, stayed inside clothing for many decades.'] },
                {
                  parts: [
                    'When dresses changed shape, hidden pockets had a negative effect on the ',
                    { gap: 39 },
                    ' of women.',
                  ],
                },
                { parts: ['Bags called ‘pouches’ became popular, before women carried a ', { gap: 40 }, '.'] },
              ],
            },
          ],
        },
      ],
      answers: {
        31: {
          accept: ['convenient'],
          adapted: true,
          explanation:
            '“Even though we often carry bags or briefcases as well, nothing is quite as convenient as being able to pop your phone … into your pocket.”',
        },
        32: { accept: ['suits', 'suit'], explanation: '“That was the time when suits became popular.”' },
        33: {
          accept: ['tailor'],
          explanation: 'Pockets “were sewn into this cloth by whichever tailor the customer used”.',
        },
        34: {
          accept: ['profession'],
          explanation:
            'Pockets were “larger but plainer if the wearer was someone with a profession”, such as a doctor.',
        },
        35: { accept: ['visible'], explanation: '“They weren’t nearly as visible or as easy to reach as men’s.”' },
        36: { accept: ['string'], explanation: '“A pair of pockets … that were tied together with string.”' },
        37: {
          accept: ['waist', 'waists'],
          explanation: '“Women tied the pockets around their waist so that they hung beneath their clothes.”',
        },
        38: {
          accept: ['perfume', 'perfumes'],
          explanation: '“They could reach whatever they needed, like their perfume.”',
        },
        39: {
          accept: ['image'],
          explanation:
            'The pockets “stood out too much and detracted from the woman’s image”. Detract from = have a negative effect on.',
        },
        40: { accept: ['handbag'], explanation: 'Pouches “inevitably led on to the handbag of more modern times”.' },
      },
    },
  ],
  vocabulary: {
    topicIntro:
      'In the next recording, a student talks about the history of pockets in men’s and women’s clothes. These words will help you follow the talk.',
    matchingInstructions: 'Match each word or expression with its meaning.',
    items: [
      {
        term: 'overlook',
        level: 'key',
        partOfSpeech: 'verb',
        meaning: 'to fail to notice or think about something',
        example: 'Small details like buttons are often overlooked by shoppers.',
        synonym: 'ignore',
      },
      {
        term: 'garment',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a piece of clothing',
        example: 'Every garment in the shop is made by hand.',
        synonym: 'item of clothing',
      },
      {
        term: 'lining',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a layer of material covering the inside of a coat, jacket, etc.',
        example: 'My winter coat has a warm wool lining.',
        synonym: 'inner layer',
      },
      {
        term: 'tailor',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a person whose job is to make or repair clothes, especially suits',
        example: 'He asked a tailor to make his trousers shorter.',
        synonym: 'dressmaker',
      },
      {
        term: 'pickpocket',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a person who steals things from people’s pockets or bags',
        example: 'Watch your bag – there are pickpockets in this crowded market.',
        synonym: 'thief',
      },
      {
        term: 'bulky',
        level: 'key',
        partOfSpeech: 'adjective',
        meaning: 'large and taking up a lot of space',
        example: 'This jacket is too bulky to fit in my suitcase.',
        synonym: 'big',
      },
      {
        term: 'possessions',
        level: 'everyday',
        partOfSpeech: 'noun (plural)',
        meaning: 'the things that you own',
        example: 'She kept all her possessions in one small suitcase.',
        synonym: 'belongings',
      },
      {
        term: 'fabric',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'cloth used for making clothes, curtains and similar things',
        example: 'This dress is made from a light cotton fabric.',
        synonym: 'material',
      },
      {
        term: 'stylish',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'attractive and in a modern fashion',
        example: 'He always wears stylish jackets to work.',
        synonym: 'smart',
      },
      {
        term: 'theft',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'the crime of stealing something',
        example: 'Please report any theft to the police straight away.',
        synonym: 'stealing',
      },
      {
        term: 'decorative',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'made to look attractive, not only to be useful',
        example: 'The box has a decorative pattern on the lid.',
        synonym: 'ornamental',
      },
      {
        term: 'noticeable',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'easy to see or notice',
        example: 'There has been a noticeable change in the weather this week.',
        synonym: 'obvious',
      },
    ],
  },
};
