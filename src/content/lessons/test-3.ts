import type { Lesson } from '../types';

const ABCDE = (a: string, b: string, c: string, d: string, e: string) => [
  { letter: 'A', text: a },
  { letter: 'B', text: b },
  { letter: 'C', text: c },
  { letter: 'D', text: d },
  { letter: 'E', text: e },
];

export const test3: Lesson = {
  id: 'test-3',
  number: 3,
  title: 'A university display and a farming programme',
  topic: 'Academic discussion and a lecture',
  description:
    'Two students plan a display about a famous novelist, then a speaker reports on a farming programme in a dry region of Mozambique.',
  source: { book: 'Cambridge IELTS 15', test: 'Test 2', parts: [3, 4] },
  durationMinutes: 42,
  objectives: [
    'Practise following a discussion where two speakers suggest, reject and agree on ideas.',
    'Learn to identify a speaker’s final decision, not only their first idea.',
    'Recognise useful words about farming, water and development.',
    'Practise completing notes while following a longer talk.',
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
      part: 3,
      title: 'Planning a display on Charles Dickens',
      context: 'Two students, Cathy and Graham, plan a display for their university’s open day.',
      audio: 'media/test-3-part-3.mp3',
      audioLength: '7 min 8 s',
      groups: [
        {
          kind: 'multi',
          instructions: ['Choose TWO letters, A–E.'],
          numbers: [21, 22],
          prompt: 'Which TWO groups of people is the display primarily intended for?',
          options: ABCDE(
            'students from the English department',
            'residents of the local area',
            'the university’s teaching staff',
            'potential new students',
            'students from other departments',
          ),
        },
        {
          kind: 'multi',
          instructions: ['Choose TWO letters, A–E.'],
          numbers: [23, 24],
          prompt: 'What are Cathy and Graham’s TWO reasons for choosing the novelist Charles Dickens?',
          options: ABCDE(
            'His speeches inspired others to try to improve society.',
            'He used his publications to draw attention to social problems.',
            'His novels are well-known now.',
            'He was consulted on a number of social issues.',
            'His reputation has changed in recent times.',
          ),
        },
        {
          kind: 'matching',
          title: 'What topic do Cathy and Graham choose to illustrate with each novel?',
          instructions: ['Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.'],
          boxTitle: 'Topics',
          options: [
            { letter: 'A', text: 'poverty' },
            { letter: 'B', text: 'education' },
            { letter: 'C', text: 'Dickens’s travels' },
            { letter: 'D', text: 'entertainment' },
            { letter: 'E', text: 'crime and the law' },
            { letter: 'F', text: 'wealth' },
            { letter: 'G', text: 'medicine' },
            { letter: 'H', text: 'a woman’s life' },
          ],
          itemsTitle: 'Novels by Dickens',
          items: [
            { number: 25, label: 'The Pickwick Papers' },
            { number: 26, label: 'Oliver Twist' },
            { number: 27, label: 'Nicholas Nickleby' },
            { number: 28, label: 'Martin Chuzzlewit' },
            { number: 29, label: 'Bleak House' },
            { number: 30, label: 'Little Dorrit' },
          ],
        },
      ],
      answers: {
        21: {
          accept: ['B', 'D'],
          explanation:
            '“It’ll be publicised in the city” (local residents) and “sent to people who are considering applying to study here” (potential students). They were told not to focus on current students and lecturers.',
        },
        22: {
          accept: ['B', 'D'],
          explanation:
            '“It’ll be publicised in the city” (local residents) and “sent to people who are considering applying to study here” (potential students). They were told not to focus on current students and lecturers.',
        },
        23: {
          accept: ['B', 'C'],
          explanation:
            '“Most people have heard of him” (well-known now) and “his novels show the awful conditions … he wanted to shock people” (publications). They decide to ignore his talks and campaigning.',
        },
        24: {
          accept: ['B', 'C'],
          explanation:
            '“Most people have heard of him” (well-known now) and “his novels show the awful conditions … he wanted to shock people” (publications). They decide to ignore his talks and campaigning.',
        },
        25: {
          accept: ['G'],
          explanation: 'A medical condition was named after the book: “why don’t we use that as the topic”.',
        },
        26: {
          accept: ['B'],
          explanation: 'Poverty is “too obvious”. They choose the fact that “very few children went to school”.',
        },
        27: { accept: ['D'], explanation: 'Not the cruel school, but “theatres and other amusements of the time”.' },
        28: {
          accept: ['C'],
          explanation:
            'Dickens went to the USA himself. Graham suggests social justice but says “let’s keep to your idea”.',
        },
        29: {
          accept: ['H'],
          explanation:
            'Graham mentions the legal system, but Cathy describes Esther’s life and Graham says “Yes, I like that”.',
        },
        30: {
          accept: ['F'],
          explanation: '“Mr Dorrit inherits a fortune, and he starts pretending he’s always been rich.”',
        },
      },
    },
    {
      part: 4,
      title: 'An agricultural programme in Mozambique',
      context: 'A speaker reports on a programme that helped farmers in a dry region of Mozambique.',
      audio: 'media/test-3-part-4.mp3',
      audioLength: '8 min 45 s',
      groups: [
        {
          kind: 'notes',
          title: 'Agricultural programme in Mozambique',
          instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
          sections: [
            {
              heading: 'How the programme was organised',
              style: 'bullet',
              lines: [
                { parts: ['It focused on a dry and arid region in Chicualacuala district, near the Limpopo River.'] },
                { parts: ['People depended on the forest to provide charcoal as a source of income.'] },
                { parts: [{ gap: 31 }, ' was seen as the main priority to ensure the supply of water.'] },
                { parts: ['Most of the work organised by farmers’ associations was done by ', { gap: 32 }, '.'] },
                { parts: ['Fenced areas created to keep animals away from crops.'] },
              ],
            },
            {
              heading: 'The programme provided',
              style: 'bullet',
              lines: [
                { parts: [{ gap: 33 }, ' for the fences'] },
                { parts: [{ gap: 34 }, ' for suitable crops'] },
                { parts: ['water pumps.'] },
              ],
            },
            {
              heading: 'The farmers provided',
              style: 'bullet',
              lines: [{ parts: ['labour'] }, { parts: [{ gap: 35 }, ' for the fences on their land.'] }],
            },
            {
              heading: 'Further developments',
              style: 'bullet',
              lines: [
                { parts: ['The marketing of produce was sometimes difficult due to lack of ', { gap: 36 }, '.'] },
                { parts: ['Training was therefore provided in methods of food ', { gap: 37 }, '.'] },
                { parts: ['Farmers made special places where ', { gap: 38 }, ' could be kept.'] },
                { parts: ['Local people later suggested keeping ', { gap: 39 }, '.'] },
              ],
            },
            {
              heading: 'Evaluation and lessons learned',
              style: 'bullet',
              lines: [
                { parts: ['Agricultural production increased, improving incomes and food security.'] },
                {
                  parts: [
                    'Enough time must be allowed, particularly for the ',
                    { gap: 40 },
                    ' phase of the programme.',
                  ],
                },
              ],
            },
          ],
        },
      ],
      answers: {
        31: {
          accept: ['irrigation'],
          explanation:
            '“The programme focused primarily on … setting up systems of irrigation.” Primarily = the main priority.',
        },
        32: { accept: ['women'], explanation: '“Women formed the majority of the workforce.” Majority = most.' },
        33: {
          accept: ['wire'],
          explanation: '“The programme provided the necessary wire for making them [the fences].”',
        },
        34: {
          accept: ['seeds', 'seed'],
          explanation:
            '“Vegetables and cereals appropriate to the climate … and the programme provided the necessary seeds.”',
        },
        35: {
          accept: ['posts'],
          explanation: 'Local people “provided and put up the posts that supported the fences”.',
        },
        36: { accept: ['transport'], explanation: '“The farmers did not have access to transport.”' },
        37: { accept: ['preservation'], explanation: '“The farmers needed to learn techniques for its preservation.”' },
        38: { accept: ['fish'], explanation: 'Farmers dug tanks and used them “for breeding fish”.' },
        39: { accept: ['bees'], explanation: 'Local people suggested “setting up colonies of bees”.' },
        40: {
          accept: ['design'],
          explanation: '“Set realistic timelines for each phase … especially for its design.”',
        },
      },
    },
  ],
  vocabulary: {
    topicIntro:
      'In the next recording, a speaker describes a programme that helped farmers grow food in a very dry area. These words will help you follow the talk.',
    matchingInstructions: 'Match each word or expression with its meaning.',
    items: [
      {
        term: 'arid',
        level: 'key',
        partOfSpeech: 'adjective',
        meaning: 'very dry, with little or no rain',
        example: 'Few plants can grow in such an arid climate.',
        synonym: 'dry',
      },
      {
        term: 'sustainable',
        level: 'key',
        partOfSpeech: 'adjective',
        meaning: 'able to continue for a long time without causing damage',
        example: 'Cutting down all the trees is not a sustainable way to earn money.',
        synonym: 'long-lasting',
      },
      {
        term: 'irrigation',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'bringing water to fields through pipes or channels so that crops can grow',
        example: 'Thanks to irrigation, the farmers can grow vegetables all year.',
        synonym: 'watering',
      },
      {
        term: 'livestock',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'animals such as cows, goats and sheep kept on a farm',
        example: 'The family sells milk from their livestock at the market.',
        synonym: 'farm animals',
      },
      {
        term: 'spoil',
        level: 'key',
        partOfSpeech: 'verb',
        meaning: '(of food) to become bad so that it cannot be eaten',
        example: 'Fresh fruit will spoil quickly if you leave it in the sun.',
        synonym: 'go bad',
      },
      {
        term: 'preservation',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'keeping food in good condition for a long time, e.g. by drying or salting it',
        example: 'Drying is one of the oldest methods of food preservation.',
        synonym: 'conservation',
      },
      {
        term: 'rural',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'connected with the countryside, not with towns or cities',
        example: 'Many young people leave rural areas to look for work in cities.',
        synonym: 'country',
      },
      {
        term: 'income',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'money that you receive from work or other activities',
        example: 'Selling vegetables at the market gives the family a small income.',
        synonym: 'earnings',
      },
      {
        term: 'crop',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'a plant such as wheat or rice that farmers grow for food',
        example: 'Heavy rain in spring is good for the crops.',
        synonym: 'harvest',
      },
      {
        term: 'reliable',
        level: 'everyday',
        partOfSpeech: 'adjective',
        meaning: 'that you can trust to work well or to be there when you need it',
        example: 'The village needs a reliable supply of clean water.',
        synonym: 'dependable',
      },
      {
        term: 'benefit',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to help someone or give them an advantage',
        example: 'The new road will benefit everyone in the village.',
        synonym: 'help',
      },
      {
        term: 'fence',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'a kind of wall made of wood or wire around a piece of land',
        example: 'They built a fence to keep the goats out of the garden.',
        synonym: 'barrier',
      },
    ],
  },
};
