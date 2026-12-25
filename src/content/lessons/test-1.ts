import type { Lesson } from '../types';

const ABC = (a: string, b: string, c: string) => [
  { letter: 'A', text: a },
  { letter: 'B', text: b },
  { letter: 'C', text: c },
];

export const test1: Lesson = {
  id: 'test-1',
  number: 1,
  title: 'Cookery classes and traffic changes',
  topic: 'Everyday enquiries and a public meeting',
  description:
    'A phone call to a tourist information centre about cookery classes, then a talk about new traffic and parking plans for a town.',
  source: { book: 'Cambridge IELTS 13', test: 'Test 1', parts: [1, 2] },
  durationMinutes: 42,
  objectives: [
    'Practise listening for names, numbers and specific details in a phone conversation.',
    'Learn to notice when a speaker gives information you do not need.',
    'Recognise useful words about roads, traffic and town planning.',
    'Practise following directions and locations on a map.',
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
      title: 'Cookery classes',
      context: 'A woman phones a tourist information centre to ask about cookery classes.',
      audio: 'media/test-1-part-1.mp3',
      audioLength: '6 min 24 s',
      groups: [
        {
          kind: 'notes',
          title: 'Cookery classes',
          instructions: ['Complete the table below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
          sections: [
            {
              style: 'form',
              lines: [
                { label: 'Cookery class', parts: ['The Food Studio'], example: true },
                { label: 'Focus', parts: ['how to ', { gap: 1 }, ' and cook with seasonal products'] },
                { label: 'Other information', parts: ['small classes'] },
                { label: '', parts: ['also offers ', { gap: 2 }, ' classes'] },
                { label: '', parts: ['clients who return get a ', { gap: 3 }, ' discount'] },
              ],
            },
            {
              style: 'form',
              lines: [
                { label: 'Cookery class', parts: ['Bond’s Cookery School'] },
                { label: 'Focus', parts: ['food that is ', { gap: 4 }] },
                { label: '', parts: ['includes recipes to strengthen your ', { gap: 5 }] },
                { label: 'Other information', parts: ['they have a free ', { gap: 6 }, ' every Thursday'] },
              ],
            },
            {
              style: 'form',
              lines: [
                { label: 'Cookery class', parts: ['The ', { gap: 7 }, ' Centre'] },
                { label: 'Focus', parts: ['mainly ', { gap: 8 }, ' food'] },
                { label: 'Other information', parts: ['located near the ', { gap: 9 }] },
                { label: '', parts: ['a special course in skills with a ', { gap: 10 }, ' is sometimes available'] },
              ],
            },
          ],
        },
      ],
      answers: {
        1: {
          accept: ['choose'],
          explanation: 'The official says they “show you how to choose them” – the seasonal products.',
        },
        2: {
          accept: ['private'],
          explanation: 'She asks “could I get a private lesson there?” and he says “yes, they do offer those”.',
        },
        3: {
          accept: ['20%', '20 percent', '20 per cent', 'twenty percent', 'twenty per cent'],
          explanation: 'They “offer a discount of 20 percent if you return for a further class”.',
        },
        4: {
          accept: ['healthy'],
          explanation: '“They concentrate on teaching you to prepare healthy food.” It is not about low-calorie diets.',
        },
        5: {
          accept: ['bones'],
          explanation:
            'Recipes include “ingredients that will help build up your bones and make them stronger”. Strengthen = make stronger.',
        },
        6: {
          accept: ['lecture'],
          explanation: '“Every Thursday evening they have a lecture at the school. It’s free.”',
        },
        7: { accept: ['Arretsa'], explanation: 'The name is spelled out: “A-R-R-E-T-S-A”. Spelling must be correct.' },
        8: {
          accept: ['vegetarian'],
          explanation:
            '“They do a bit of meat and fish cookery but they mostly specialise in vegetarian dishes.” Mostly = mainly.',
        },
        9: { accept: ['market'], explanation: '“Is it just by the market?” – “That’s right.” Just by = near.' },
        10: {
          accept: ['knife'],
          explanation: '“A special two-hour course in how to use a knife … you’d need to check it was available.”',
        },
      },
    },
    {
      part: 2,
      title: 'Traffic changes in Granford',
      context: 'The chairman of a local committee explains new traffic and parking plans at a public meeting.',
      audio: 'media/test-1-part-2.mp3',
      audioLength: '6 min 46 s',
      groups: [
        {
          kind: 'choice',
          title: 'Traffic changes in Granford',
          instructions: ['Choose the correct letter, A, B or C.'],
          questions: [
            {
              number: 11,
              prompt: 'Why are changes needed to traffic systems in Granford?',
              options: ABC(
                'The number of traffic accidents has risen.',
                'The amount of traffic on the roads has increased.',
                'The types of vehicles on the roads have changed.',
              ),
            },
            {
              number: 12,
              prompt: 'In a survey, local residents particularly complained about',
              options: ABC(
                'dangerous driving by parents.',
                'pollution from trucks and lorries.',
                'inconvenience from parked cars.',
              ),
            },
            {
              number: 13,
              prompt: 'According to the speaker, one problem with the new regulations will be',
              options: ABC(
                'raising money to pay for them.',
                'finding a way to make people follow them.',
                'getting the support of the police.',
              ),
            },
          ],
        },
        {
          kind: 'map',
          title: 'Proposed traffic changes in Granford',
          instructions: ['Label the map below.', 'Write the correct letter, A–I, next to Questions 14–20.'],
          image: 'media/test-1-q14-20-map.jpg',
          imageAlt:
            'Map of central Granford. High Street runs from Station Road in the west to School Road in the east, with a library and a supermarket on its south side, and a bank and a chemist on its north side. School Road curves north past a school, with a second supermarket further south. Letters A to I mark places on the roads.',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
          items: [
            { number: 14, label: 'New traffic lights' },
            { number: 15, label: 'Pedestrian crossing' },
            { number: 16, label: 'Parking allowed' },
            { number: 17, label: 'New ‘No Parking’ sign' },
            { number: 18, label: 'New disabled parking spaces' },
            { number: 19, label: 'Widened pavement' },
            { number: 20, label: 'Lorry loading/unloading restrictions' },
          ],
        },
      ],
      answers: {
        11: {
          accept: ['B'],
          explanation:
            '“It’s the overall rise in the volume of traffic of all kinds that’s concerning us.” There has not been an increase in accidents (A).',
        },
        12: {
          accept: ['C'],
          explanation:
            'People were “very concerned about the lack of visibility … due to cars parked along the sides of the roads”. Parents and lorries were mentioned, but they were not top of the list.',
        },
        13: {
          accept: ['B'],
          explanation:
            '“It’s no good introducing new regulations if we don’t have a way of making sure that everyone obeys them.” The money is already in the budget (A).',
        },
        14: {
          accept: ['E'],
          explanation:
            'There are already lights at Station Road (A). The new set is “at the other end, at the School Road junction”.',
        },
        15: {
          accept: ['D'],
          explanation:
            'The crossing will be “on the High Street, crossing the road in front of the supermarket”. School Road was considered but rejected.',
        },
        16: { accept: ['B'], explanation: 'Parking will be allowed “on the High Street outside the library”.' },
        17: { accept: ['G'], explanation: 'The new sign is “on School Road, just by the entrance to the school”.' },
        18: { accept: ['C'], explanation: 'The new disabled spaces are “on the side road up towards the bank”.' },
        19: {
          accept: ['H'],
          explanation:
            'The pavement will be wider “on the bend just before you get to the school, on the same side of the road”.',
        },
        20: {
          accept: ['I'],
          explanation:
            'The new loading rules are for “the supermarket on School Road”, not the High Street supermarket.',
        },
      },
    },
  ],
  vocabulary: {
    topicIntro:
      'In the next recording, a man speaks at a public meeting about plans to change the roads and parking in a town centre. These words will help you follow what he says.',
    matchingInstructions: 'Match each word or expression with its meaning.',
    items: [
      {
        term: 'regulations',
        level: 'key',
        partOfSpeech: 'noun (plural)',
        meaning: 'official rules made by a government or organisation',
        example: 'The council has introduced new regulations about where people can park.',
        synonym: 'rules',
      },
      {
        term: 'congestion',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a situation where there is too much traffic and vehicles move slowly',
        example: 'There is always congestion near the station at 8 a.m.',
        synonym: 'traffic jam',
      },
      {
        term: 'visibility',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'how far or how clearly you can see',
        example: 'Parked lorries reduce visibility for drivers at the corner.',
        synonym: 'view',
      },
      {
        term: 'junction',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a place where two or more roads meet',
        example: 'Turn left at the junction with Park Lane.',
        synonym: 'crossroads',
      },
      {
        term: 'pedestrian crossing',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'a marked place where people on foot can safely cross a road',
        example: 'Please use the pedestrian crossing outside the bank.',
        synonym: 'zebra crossing',
      },
      {
        term: 'pavement',
        level: 'key',
        partOfSpeech: 'noun',
        meaning: 'the path at the side of a road for people to walk on',
        example: 'The pavement here is too narrow for two people to pass.',
        synonym: 'footpath',
      },
      {
        term: 'survey',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'a set of questions that many people answer, to find out what they think',
        example: 'The council did a survey to find out what local people want.',
        synonym: 'questionnaire',
      },
      {
        term: 'resident',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'a person who lives in a particular place',
        example: 'Residents of this street can park outside their homes for free.',
        synonym: 'local',
      },
      {
        term: 'complaint',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'something you say or write to show you are unhappy about something',
        example: 'We received a lot of complaints about the noise from the building site.',
        synonym: 'objection',
      },
      {
        term: 'budget',
        level: 'everyday',
        partOfSpeech: 'noun',
        meaning: 'the amount of money you have to spend on something',
        example: 'The new cycle lanes must be built within the budget.',
        synonym: 'funds',
      },
      {
        term: 'propose',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to suggest a plan or idea for other people to consider',
        example: 'The council is proposing a new car park behind the library.',
        synonym: 'suggest',
      },
      {
        term: 'widen',
        level: 'everyday',
        partOfSpeech: 'verb',
        meaning: 'to make something wider',
        example: 'They plan to widen the road near the station next year.',
        synonym: 'broaden',
      },
    ],
  },
};
