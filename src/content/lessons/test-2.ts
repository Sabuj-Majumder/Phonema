import type { Lesson } from '../types';

const ABC = (a: string, b: string, c: string) => [
  { letter: 'A', text: a },
  { letter: 'B', text: b },
  { letter: 'C', text: c },
];

export const test2: Lesson = {
  id: 'test-2',
  number: 2,
  title: 'A clinic visit and a castle tour',
  topic: 'Personal details and a guided visit',
  description:
    'A doctor takes a new patient’s details at a health clinic, then a tour guide introduces the history and layout of a castle.',
  source: { book: 'Cambridge IELTS 14', test: 'Test 2', parts: [1, 2] },
  durationMinutes: 42,
  objectives: [
    'Practise catching personal details such as numbers, names and dates.',
    'Learn to notice when a speaker corrects information.',
    'Recognise useful words about history, buildings and visits.',
    'Practise following spoken directions on a plan.',
  ],
  instructions: [
    'Read the questions before you press play.',
    'You can pause and replay the recording if you need to.',
    'Write your answers as you listen. Check the word limit for each task.',
    'Your answers are saved as you go. You will see the correct answers after you submit.',
  ],
  answerKeyStatus: 'provisional',
  activities: [
    {
      part: 1,
      title: 'Total Health Clinic',
      context: 'A doctor at a health clinic asks a new patient some questions.',
      audio: 'media/test-2-part-1.mp3',
      audioLength: '6 min 55 s',
      groups: [
        {
          kind: 'notes',
          title: 'Total Health Clinic – Patient details',
          instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
          sections: [
            {
              heading: 'Personal information',
              style: 'form',
              lines: [
                { label: 'Name', parts: ['Julie Anne Garcia'], example: true },
                { label: 'Contact phone', parts: [{ gap: 1 }] },
                { label: 'Date of birth', parts: ['10th ', { gap: 2 }, ', 1992'] },
                { label: 'Occupation', parts: ['works as a ', { gap: 3 }] },
                { label: 'Insurance company', parts: [{ gap: 4 }, ' Life Insurance'] },
              ],
            },
            {
              heading: 'Details of the problem',
              style: 'form',
              lines: [
                { label: 'Type of problem', parts: ['pain in her left ', { gap: 5 }] },
                { label: 'When it began', parts: ['three weeks ago'] },
                { label: 'Action already taken', parts: ['has taken painkillers and applied ', { gap: 6 }] },
              ],
            },
            {
              heading: 'Other information',
              style: 'form',
              lines: [
                { label: 'Sports played', parts: ['belongs to a ', { gap: 7 }, ' club'] },
                { label: '', parts: ['goes ', { gap: 8 }, ' regularly'] },
                { label: 'Medical history', parts: ['injured her ', { gap: 9 }, ' last year'] },
                { label: '', parts: ['no allergies'] },
                { label: '', parts: ['no regular medication apart from ', { gap: 10 }] },
              ],
            },
          ],
        },
      ],
      answers: {
        1: { accept: ['219 442 9785', '2194429785', '219-442-9785'], explanation: 'Julie says: “It’s 219 442 9785.”' },
        2: {
          accept: ['October', 'Oct'],
          adapted: true,
          explanation: '“October tenth, 1992.” The doctor had 1991 – that was his mistake, and he corrects it.',
        },
        3: {
          accept: ['manager'],
          explanation:
            '“I started off as a waitress there a few years ago and I’m a manager now.” Waitress was her old job.',
        },
        4: { accept: ['Cawley'], explanation: 'The name is spelled out: “C-A-W-L-E-Y”.' },
        5: { accept: ['knee'], explanation: '“I’ve been getting a pain in my knee, the left one.”' },
        6: {
          accept: ['ice'],
          adapted: true,
          explanation: 'The doctor asks about heat, but she says: “No, but I have been using ice on it.”',
        },
        7: { accept: ['tennis'], explanation: '“I play a lot of tennis. I belong to a club.”' },
        8: {
          accept: ['running'],
          explanation:
            '“Normally I go running a few times a week.” She only swims on holiday, so swimming is not regular.',
        },
        9: {
          accept: ['shoulder'],
          explanation: '“I did have an accident last year when I slipped and hurt my shoulder.” Injured = hurt.',
        },
        10: {
          accept: ['vitamins', 'vitamin'],
          explanation: '“I take vitamins but that’s all.” Painkillers are not regular medication.',
        },
      },
    },
    {
      part: 2,
      title: 'Visit to Branley Castle',
      context: 'A tour guide on a coach tells a group about a castle they are about to visit.',
      audio: 'media/test-2-part-2.m4a',
      audioLength: '7 min 23 s',
      groups: [
        {
          kind: 'choice',
          title: 'Visit to Branley Castle',
          instructions: ['Choose the correct letter, A, B or C.'],
          questions: [
            {
              number: 11,
              prompt: 'Before Queen Elizabeth I visited the castle in 1576,',
              options: ABC(
                'repairs were carried out to the guest rooms.',
                'a new building was constructed for her.',
                'a fire damaged part of the main hall.',
              ),
            },
            {
              number: 12,
              prompt: 'In 1982, the castle was sold to',
              options: ABC('the government.', 'the Fenys family.', 'an entertainment company.'),
            },
            {
              number: 13,
              prompt: 'In some of the rooms, visitors can',
              options: ABC(
                'speak to experts on the history of the castle.',
                'interact with actors dressed as famous characters.',
                'see models of historical figures moving and talking.',
              ),
            },
            {
              number: 14,
              prompt: 'In the castle park, visitors can',
              options: ABC('see an 800-year-old tree.', 'go to an art exhibition.', 'visit a small zoo.'),
            },
            {
              number: 15,
              prompt: 'At the end of the visit, the group will have',
              options: ABC(
                'afternoon tea in the conservatory.',
                'the chance to meet the castle’s owners.',
                'a photograph together on the Great Staircase.',
              ),
            },
          ],
        },
        {
          kind: 'map',
          title: 'Branley Castle',
          instructions: ['Label the plan below.', 'Write the correct letter, A–H, next to Questions 16–20.'],
          image: 'media/test-2-q16-20-plan.jpg',
          imageAlt:
            'Plan of Branley Castle. A round wall joins four towers, with the Great Hall in the north-west, a north gate and a south gate. A river curves around the north and west sides, with one bridge in the north-east and one in the west. Paths lead from the main entrance in the south. Letters A to H mark places on the plan.',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          items: [
            { number: 16, label: 'Starting point for walking the walls' },
            { number: 17, label: 'Bow and arrow display' },
            { number: 18, label: 'Hunting birds display' },
            { number: 19, label: 'Traditional dancing' },
            { number: 20, label: 'Shop' },
          ],
        },
      ],
      answers: {
        11: {
          accept: ['B'],
          explanation:
            '“Rather than repair the guest rooms, they’d make a new house for her out of wood.” The fire came a few years later.',
        },
        12: {
          accept: ['C'],
          explanation:
            'It was “taken over by a company who owned a number of amusement parks” – an entertainment company.',
        },
        13: {
          accept: ['C'],
          explanation: '“Life-like moving wax models … which even carry on conversations together.”',
        },
        14: {
          accept: ['B'],
          explanation:
            '“The old zoo buildings are used for public displays of painting and sculpture.” The zoo has closed and the oldest tree blew down.',
        },
        15: {
          accept: ['A'],
          explanation:
            'The photographs show tea in the conservatory, and “we’ll then take you to the same place, where afternoon tea will be served”.',
        },
        16: {
          accept: ['H'],
          explanation: '“Walk straight down the path until you get to the south gate, and it’s just there.”',
        },
        17: {
          accept: ['D'],
          explanation:
            '“Take the first left after the main entrance and follow the path past the bridge … you’ll see it in front of you at the end.”',
        },
        18: {
          accept: ['F'],
          explanation:
            'Go towards the south gate but “turn right before you get there … you’ll see it on your right past the first tower”.',
        },
        19: {
          accept: ['A'],
          explanation: 'The stage is “right at the other side of the castle from the entrance, and over the bridge”.',
        },
        20: {
          accept: ['E'],
          explanation:
            'The shop is “inside one of the towers … take the first left after the main entrance, go down the path and take the first right”.',
        },
      },
    },
  ],
  vocabulary: {
    topicIntro:
      'In the next recording, a tour guide describes the history of an old castle and what visitors can see there. These words will help you follow the guide.',
    matchingInstructions: 'Match each word or expression with its meaning.',
    items: [
      {
        term: 'run down',
        level: 'key',
        partOfSpeech: 'adjective',
        meaning: 'in poor condition because nobody has looked after it',
        example: 'The old cinema was run down, so the town decided to repair it.',
        synonym: 'neglected',
      },
      {
        term: 'put something on the market',
        level: 'key',
        partOfSpeech: 'phrase',
        meaning: 'to offer something, especially a building, for sale',
        example: 'They put their house on the market last spring.',
        synonym: 'sell',
      },
      {
        term: 'amusement park',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a large outdoor place with rides and games for entertainment',
        example: 'The children spent the whole day at the amusement park.',
        synonym: 'theme park',
      },
      {
        term: 'life-like',
        level: 'key',
        partOfSpeech: 'adjective',
        meaning: 'looking very much like a real person or thing',
        example: 'The museum has life-like models of famous scientists.',
        synonym: 'realistic',
      },
      {
        term: 'conservatory',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a room with glass walls and roof, attached to a house',
        example: 'We had breakfast in the conservatory because it was sunny.',
        synonym: 'sunroom',
      },
      {
        term: 'archer',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a person who shoots arrows with a bow',
        example: 'The archer hit the centre of the target three times.',
        synonym: 'bowman',
      },
      {
        term: 'wealthy',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'having a lot of money or property',
        example: 'A wealthy family bought the house in 1850.',
        synonym: 'rich',
      },
      {
        term: 'afford',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to have enough money to pay for something',
        example: 'We can’t afford a holiday abroad this year.',
        synonym: 'pay for',
      },
      {
        term: 'maintain',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to keep something in good condition by checking and repairing it',
        example: 'It costs a lot of money to maintain an old building.',
        synonym: 'look after',
      },
      {
        term: 'luxurious',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'very comfortable and expensive',
        example: 'The hotel rooms were large and luxurious.',
        synonym: 'grand',
      },
      {
        term: 'wander around',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to walk slowly around a place without a fixed plan',
        example: 'After lunch we wandered around the old town.',
        synonym: 'stroll',
      },
      {
        term: 'souvenir',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'something you buy to remember a place you have visited',
        example: 'I bought a small mug as a souvenir of my trip.',
        synonym: 'keepsake',
      },
    ],
  },
};
